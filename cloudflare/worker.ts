// ════════════════════════════════════════════════════════════════════════════
// Commerce Helper — Cloudflare Worker (back-end for the $0/month stack)
//
// Replaces Supabase Postgres/Auth/Storage + paid AI API with:
//   • Cloudflare Pages   → front-end (static build)
//   • Cloudflare Workers → this back-end API
//   • Cloudflare D1      → SQL database (port of the ch_* schema)
//   • Cloudflare R2      → object storage for PDFs / assets
//   • Free AI models     → Groq · Gemini · Cloudflare Workers AI (see routes)
//
// API surface (all under /api):
//   GET  /api/health           → liveness + which AI provider is active
//   POST /api/ai              → chat completion routed to a FREE AI model
//   GET  /api/content/questions?course=&subject=&type=&attempt=
//   POST /api/content/questions (admin) → add a question
//   GET  /api/content/materials?course=&type=
//   GET  /api/search?q=        → D1 FTS5 full-text search
//   POST /api/storage/:key     → upload a file to R2
//   GET  /api/storage/:key     → download a file from R2
//
// AI provider selection is by env var CF_AI_PROVIDER:
//   'groq' | 'gemini' | 'cloudflare' | 'openai'   (falls back in that order)
// API keys live ONLY here in the Worker — never exposed to the browser.
// ════════════════════════════════════════════════════════════════════════════

export interface Env {
  // Database & storage bindings (from wrangler.toml)
  CH_DB: D1Database;
  CH_STORAGE: R2Bucket;
  // Workers AI binding (optional; enables @cf/* free models)
  AI?: Ai;
  // Free AI provider selection + keys (set as Cloudflare secrets / env vars)
  CF_AI_PROVIDER?: 'groq' | 'gemini' | 'cloudflare' | 'openai';
  GROQ_API_KEY?: string;
  GEMINI_API_KEY?: string;
  OPENAI_API_KEY?: string;
  CF_AI_MODEL?: string; // e.g. @cf/meta/llama-3.3-70b-instruct-fp8-fast
  // Admin token (simple bearer gate for write routes; replace with real auth in prod)
  ADMIN_TOKEN?: string;
}

// ── Helpers ──────────────────────────────────────────────────────────────────
function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      ...headers,
    },
  });
}

function uuid(): string {
  // Workers runtime has crypto.randomUUID()
  return crypto.randomUUID();
}

function nowIso(): string {
  return new Date().toISOString();
}

async function requireAdmin(req: Request, env: Env): Promise<boolean> {
  const auth = req.headers.get('Authorization') ?? '';
  const token = auth.replace(/^Bearer\s+/i, '');
  // If no ADMIN_TOKEN is configured, dev mode: allow writes (never in production)
  if (!env.ADMIN_TOKEN) return true;
  return token === env.ADMIN_TOKEN;
}

async function readJson<T>(req: Request): Promise<T> {
  return await req.json() as T;
}

// ── AI proxy: route to a FREE model, keys stay server-side ───────────────────
interface ChatMsg { role: 'system' | 'user' | 'assistant'; content: string; }

async function callGroq(messages: ChatMsg[], model: string, key: string): Promise<string> {
  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, messages, temperature: 0.4 }),
  });
  if (!res.ok) throw new Error(`Groq ${res.status}: ${await res.text()}`);
  const d = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return d?.choices?.[0]?.message?.content ?? 'No response.';
}

async function callOpenAICompatible(messages: ChatMsg[], model: string, key: string, base: string): Promise<string> {
  const res = await fetch(`${base.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, messages, temperature: 0.4 }),
  });
  if (!res.ok) throw new Error(`OpenAI-compatible ${res.status}: ${await res.text()}`);
  const d = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
  return d?.choices?.[0]?.message?.content ?? 'No response.';
}

async function callGemini(messages: ChatMsg[], model: string, key: string): Promise<string> {
  const contents = messages
    .filter((m) => m.role !== 'system')
    .map((m) => ({ role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: m.content }] }));
  const system = messages.find((m) => m.role === 'system')?.content;
  const body: Record<string, unknown> = { contents, generationConfig: { temperature: 0.4 } };
  if (system) body.systemInstruction = { parts: [{ text: system }] };
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
  );
  if (!res.ok) throw new Error(`Gemini ${res.status}: ${await res.text()}`);
  const d = (await res.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  return d?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response.';
}

async function callCloudflareAI(messages: ChatMsg[], model: string, binding: Ai): Promise<string> {
  const res = await binding.run(model, { messages }) as { response?: { choices?: Array<{ message?: { content?: string } }> } };
  return res?.response?.choices?.[0]?.message?.content ?? 'No response.';
}

const DISCLAIMER =
  '\n\n— Educational aid only. Verify against the latest ICAI study material & applicable Finance Act.';

async function routeAi(env: Env, messages: ChatMsg[]): Promise<string> {
  const provider = env.CF_AI_PROVIDER ?? 'groq';
  const fallbacks: Array<'groq' | 'gemini' | 'cloudflare' | 'openai'> = [
    'groq', 'gemini', 'cloudflare', 'openai',
  ];
  const order: Array<'groq' | 'gemini' | 'cloudflare' | 'openai'> =
    [provider, ...fallbacks.filter((p) => p !== provider)];

  for (const p of order) {
    try {
      if (p === 'groq' && env.GROQ_API_KEY) {
        const m = env.CF_AI_MODEL || 'llama-3.3-70b-versatile';
        return (await callGroq(messages, m, env.GROQ_API_KEY)) + DISCLAIMER;
      }
      if (p === 'gemini' && env.GEMINI_API_KEY) {
        const m = env.CF_AI_MODEL || 'gemini-2.0-flash';
        return (await callGemini(messages, m, env.GEMINI_API_KEY)) + DISCLAIMER;
      }
      if (p === 'cloudflare' && env.AI) {
        const m = env.CF_AI_MODEL || '@cf/meta/llama-3.3-70b-instruct-fp8-fast';
        return (await callCloudflareAI(messages, m, env.AI)) + DISCLAIMER;
      }
      if (p === 'openai' && env.OPENAI_API_KEY) {
        const m = env.CF_AI_MODEL || 'gpt-4o-mini';
        return (await callOpenAICompatible(messages, m, env.OPENAI_API_KEY, 'https://api.openai.com/v1')) + DISCLAIMER;
      }
    } catch {
      // fall through to the next provider
    }
  }
  throw new Error('No free AI provider available — set CF_AI_PROVIDER + a provider key.');
}

// ── Route handler ─────────────────────────────────────────────────────────────
export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const path = url.pathname;

    if (req.method === 'OPTIONS') return json({ ok: true });

    try {
      // Health
      if (path === '/api/health' && req.method === 'GET') {
        return json({
          ok: true,
          service: 'Commerce Helper',
          aiProvider: env.CF_AI_PROVIDER ?? 'none',
          aiConfigured: Boolean(env.GROQ_API_KEY || env.GEMINI_API_KEY || env.OPENAI_API_KEY || env.AI),
          d1: true,
          r2: true,
        });
      }

      // AI chat — the only route the browser needs for generative answers
      if (path === '/api/ai' && req.method === 'POST') {
        const { messages } = await readJson<{ messages: ChatMsg[] }>(req);
        const reply = await routeAi(env, messages);
        return json({ reply });
      }

      // ── Content API (D1) ──────────────────────────────────────────────────
      if (path === '/api/content/questions' && req.method === 'GET') {
        const course = url.searchParams.get('course');
        const subject = url.searchParams.get('subject');
        const qtype = url.searchParams.get('type');
        const attempt = url.searchParams.get('attempt');
        let sql = `SELECT * FROM ch_questions`;
        const conds: string[] = [];
        const args: string[] = [];
        if (course) { conds.push('course_id = ?'); args.push(course); }
        if (subject) { conds.push('subject_id = ?'); args.push(subject); }
        if (qtype) { conds.push('q_type = ?'); args.push(qtype); }
        if (attempt) { conds.push('exam_attempt = ?'); args.push(attempt); }
        if (conds.length) sql += ' WHERE ' + conds.join(' AND ');
        sql += ' ORDER BY created_at DESC LIMIT 500';
        const r = await env.CH_DB.prepare(sql).bind(...args).all();
        return json({ items: r.results });
      }

      if (path === '/api/content/questions' && req.method === 'POST') {
        if (!(await requireAdmin(req, env))) return json({ error: 'Unauthorized' }, 401);
        const b = await readJson<any>(req);
        const id = uuid();
        await env.CH_DB.prepare(
          `INSERT INTO ch_questions (id, subject_id, course_id, q_type, statement, marks, difficulty, exam_attempt, applicable_finance_act, assessment_year, scheme_version, verification_status, tags, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(id, b.subject_id ?? null, b.course_id ?? null, b.q_type ?? 'mcq', b.statement, b.marks ?? 1, b.difficulty ?? 'medium', b.exam_attempt ?? null, b.applicable_finance_act ?? null, b.assessment_year ?? null, b.scheme_version ?? '2023', 'unverified', JSON.stringify(b.tags ?? []), nowIso(), nowIso()).run();
        return json({ id });
      }

      if (path === '/api/content/materials' && req.method === 'GET') {
        const course = url.searchParams.get('course');
        const type = url.searchParams.get('type');
        let sql = `SELECT * FROM ch_study_materials`;
        const conds: string[] = [];
        const args: string[] = [];
        if (course) { conds.push('course_id = ?'); args.push(course); }
        if (type) { conds.push('content_type = ?'); args.push(type); }
        if (conds.length) sql += ' WHERE ' + conds.join(' AND ');
        sql += ' ORDER BY last_updated DESC LIMIT 500';
        const r = await env.CH_DB.prepare(sql).bind(...args).all();
        return json({ items: r.results });
      }

      // Full-text search (D1 FTS5)
      if (path === '/api/search' && req.method === 'GET') {
        const q = url.searchParams.get('q') ?? '';
        if (!q.trim()) return json({ items: [] });
        // escape the FTS query
        const fts = q.split(/\s+/).map((t) => `"${t.replace(/"/g, '""')}"`).join(' ');
        const r = await env.CH_DB.prepare(
          `SELECT q.id, q.statement, q.q_type, q.course_id, q.subject_id, s.name AS subject_name,
                  bm25(ch_questions_fts) AS rank
           FROM ch_questions_fts
           JOIN ch_questions q ON q.id = ch_questions_fts.rowid
           LEFT JOIN ch_subjects s ON s.id = q.subject_id
           WHERE ch_questions_fts MATCH ?
           ORDER BY rank LIMIT 50`
        ).bind(fts).all();
        return json({ items: r.results });
      }

      // ── Storage API (R2) ──────────────────────────────────────────────────
      if (path.startsWith('/api/storage/') && req.method === 'POST') {
        if (!(await requireAdmin(req, env))) return json({ error: 'Unauthorized' }, 401);
        const key = path.slice('/api/storage/'.length).replace(/^\//, '');
        if (!key) return json({ error: 'Missing key' }, 400);
        const blob = await req.arrayBuffer();
        const meta = { contentType: req.headers.get('Content-Type') ?? 'application/octet-stream' };
        await env.CH_STORAGE.put(key, blob, { httpMetadata: meta });
        return json({ key, size: blob.byteLength });
      }

      if (path.startsWith('/api/storage/') && req.method === 'GET') {
        const key = path.slice('/api/storage/'.length).replace(/^\//, '');
        const obj = await env.CH_STORAGE.get(key);
        if (!obj) return json({ error: 'Not found' }, 404);
        return new Response(obj.body, {
          headers: { 'Content-Type': obj.httpMetadata?.contentType ?? 'application/octet-stream' },
        });
      }

      return json({ error: 'Not found', path }, 404);
    } catch (e: any) {
      return json({ error: e?.message ?? 'Internal error' }, 500);
    }
  },
} satisfies ExportedHandler<Env>;
