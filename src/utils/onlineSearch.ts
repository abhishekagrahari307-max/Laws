/**
 * Public online search over the VidhiSanhita reference index (Supabase RPC
 * `vidhi_search`). Read-only, no account, no SDK — one small fetch with the
 * public publishable key. Any failure (offline, blocked, slow) returns [] so the
 * offline search keeps working on its own.
 */
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabaseConfig';

export type OnlineKind =
  | 'statute'
  | 'provision'
  | 'state'
  | 'high_court'
  | 'court_forum'
  | 'court_term'
  | 'department'
  | 'rights_card'
  | 'portal'
  | 'law_ref'
  | 'draft_template'
  | 'clause';

export interface OnlineSearchHit {
  kind: OnlineKind;
  refId: string;
  titleEn: string;
  titleHi: string;
  snippet: string;
  route: string;
  url: string | null;
}

export const ONLINE_KIND_LABELS: Record<OnlineKind, { en: string; hi: string }> = {
  statute: { en: 'Act', hi: 'अधिनियम' },
  provision: { en: 'Section', hi: 'धारा' },
  state: { en: 'State/UT', hi: 'राज्य/UT' },
  high_court: { en: 'High Court', hi: 'उच्च न्यायालय' },
  court_forum: { en: 'Court/Tribunal', hi: 'न्यायालय/अधिकरण' },
  court_term: { en: 'Court term', hi: 'न्यायिक शब्द' },
  department: { en: 'Department', hi: 'विभाग' },
  rights_card: { en: 'Citizen right', hi: 'नागरिक अधिकार' },
  portal: { en: 'Official portal', hi: 'आधिकारिक पोर्टल' },
  law_ref: { en: 'Law reference', hi: 'विधि संदर्भ' },
  draft_template: { en: 'Draft template', hi: 'ड्राफ़्ट टेम्पलेट' },
  clause: { en: 'Clause', hi: 'खंड' },
};

const KINDS = new Set(Object.keys(ONLINE_KIND_LABELS));
const ROUTE_RE = /^#\/[a-z0-9-]+(\/[a-z0-9-]+){0,2}$/i;

function str(x: unknown, max: number): string {
  return typeof x === 'string' ? x.slice(0, max) : '';
}

/** ts_headline wraps matches in <b>…</b>; we render plain text only. */
export function stripHighlight(s: string): string {
  return s.replace(/<\/?b>/gi, '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

/** Validates untrusted RPC rows: known kinds, internal hash routes only, https links only. */
export function sanitizeOnlineHits(rows: unknown): OnlineSearchHit[] {
  if (!Array.isArray(rows)) return [];
  const out: OnlineSearchHit[] = [];
  for (const r of rows.slice(0, 50)) {
    if (!r || typeof r !== 'object') continue;
    const o = r as Record<string, unknown>;
    const kind = str(o.kind, 40);
    const route = str(o.route, 200);
    const titleEn = str(o.title_en, 300);
    if (!KINDS.has(kind) || !ROUTE_RE.test(route) || !titleEn) continue;
    const url = str(o.url, 500);
    out.push({
      kind: kind as OnlineKind,
      refId: str(o.ref_id, 160),
      titleEn,
      titleHi: str(o.title_hi, 300),
      snippet: stripHighlight(str(o.snippet, 1000)).slice(0, 240),
      route,
      url: /^https:\/\/[^\s"'<>]+$/i.test(url) ? url : null,
    });
  }
  return out;
}

const cache = new Map<string, OnlineSearchHit[]>();

export async function searchOnline(
  query: string,
  opts: { signal?: AbortSignal; max?: number; timeoutMs?: number } = {}
): Promise<OnlineSearchHit[]> {
  const q = query.trim().replace(/\s+/g, ' ').slice(0, 200);
  if (q.length < 2) return [];
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return [];
  const max = Math.min(Math.max(opts.max ?? 12, 1), 50);
  const key = `${q.toLowerCase()}|${max}`;
  const hit = cache.get(key);
  if (hit) return hit;

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), opts.timeoutMs ?? 6000);
  const onAbort = () => ctrl.abort();
  opts.signal?.addEventListener('abort', onAbort);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/vidhi_search`, {
      method: 'POST',
      headers: { apikey: SUPABASE_PUBLISHABLE_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ q, max_results: max }),
      signal: ctrl.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (!res.ok) return [];
    const hits = sanitizeOnlineHits(await res.json());
    if (cache.size > 100) cache.clear();
    cache.set(key, hits);
    return hits;
  } catch {
    return [];
  } finally {
    clearTimeout(timer);
    opts.signal?.removeEventListener('abort', onAbort);
  }
}
