// ════════════════════════════════════════════════════════════════════════════
// Commerce Helper — AI client
//
// Cloudflare $0-stack design: the browser never talks to a raw AI provider.
// It calls our Cloudflare Worker at /api/ai, which routes the request to a
// FREE model (Groq / Gemini / Cloudflare Workers AI) with the API key kept
// server-side. This keeps secrets out of the client bundle entirely.
//
// If the Worker is unreachable (e.g. running fully offline), a built-in
// deterministic assistant answers using the platform catalog so the app
// always works.
// ════════════════════════════════════════════════════════════════════════════

import { AI_ASSISTANTS } from '../data/catalog';

export interface AiMessage {
  role: 'user' | 'assistant';
  content: string;
}

// The Worker endpoint. In dev, Vite proxies /api → wrangler dev (localhost:8787).
const AI_ENDPOINT = '/api/ai';

export const aiConfigured = true; // the Worker is the default provider

const DISCLAIMER =
  '\n\n— Educational aid only. Verify against the latest ICAI study material & applicable Finance Act.';

async function callWorker(history: AiMessage[], system: string): Promise<string> {
  const res = await fetch(AI_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages: [{ role: 'system', content: system }, ...history] }),
  });
  if (!res.ok) throw new Error(`AI Worker returned ${res.status}`);
  const data = await res.json();
  return data?.reply ?? 'No response.';
}

function localAssistant(assistantId: string, query: string): string {
  const a = AI_ASSISTANTS.find((x) => x.id === assistantId);
  const name = a?.name ?? 'Commerce Helper AI';
  const q = query.trim();
  const lower = q.toLowerCase();

  // Lightweight, deterministic responses referencing attempt / Finance Act.
  if (lower.includes('capital gain') || lower.includes('54f')) {
    return `${name}: For Long-Term Capital Gains on a residential house, Section 54F exempts the *proportion* of LTCG where net sale consideration is reinvested in a new residential house within the prescribed period. From Finance Act 2023, the exemption is limited to investment up to ₹10 crore and only one residential house may be claimed. Applicable for AY 2024-25 onwards (e.g. Nov 2026 attempt).${DISCLAIMER}`;
  }
  if (lower.includes('gst') || lower.includes('itc') || lower.includes('17(5)')) {
    return `${name}: Section 17(5) of the CGST Act lists "blocked credits" — no ITC on personal use, exempt supplies, most motor vehicles, and construction of immovable property (with exceptions). GST on inter-State supply is IGST; intra-State is CGST + SGST. Cite the relevant Finance Act amendment for the attempt you are preparing.${DISCLAIMER}`;
  }
  if (lower.includes('depreciation') || lower.includes('slm') || lower.includes('wdv')) {
    return `${name}: Straight Line Method charges an equal amount each year: (Cost − Salvage)/Useful life. Written Down Value method applies a constant rate on a reducing balance (higher charge early). For companies, Ind AS 16 (or AS 6 for non-Ind AS) governs.${DISCLAIMER}`;
  }
  if (lower.includes('contract') || lower.includes('offer') || lower.includes('acceptance')) {
    return `${name}: A valid contract (Indian Contract Act, 1872, s.10) needs offer + acceptance + lawful consideration + capacity + free consent + lawful object. An offer must be definite and communicated (Carlill v Carbolic Smoke Ball).${DISCLAIMER}`;
  }
  if (lower.includes('ind as 109') || lower.includes('spii') || lower.includes('financial instrument')) {
    return `${name}: Ind AS 109 classifies financial assets using the Business Model test AND the SPPI (Solely Payments of Principal & Interest) test. A guaranteed minimum return (e.g. a deeply in-the-money put) fails SPPI, so the instrument is measured at FVTPL.${DISCLAIMER}`;
  }
  if (lower.includes('npv') || lower.includes('irr') || lower.includes('capital budgeting')) {
    return `${name}: NPV = Σ CFₜ/(1+r)ᵗ − Initial outlay. Accept if NPV > 0 at the cost of capital. IRR is the discount rate making NPV = 0; accept if IRR > cost of capital.${DISCLAIMER}`;
  }
  if (lower.includes('audit') || lower.includes('sa 300') || lower.includes('standard on auditing')) {
    return `${name}: SA 300 requires an overall audit strategy and audit plan — understanding the entity, materiality, risk assessment (SA 315), and designing responses (SA 330). Planning is continuous and fully documented.${DISCLAIMER}`;
  }
  if (lower.includes('companies act') || lower.includes('section 149') || lower.includes('director')) {
    return `${name}: Section 149(3) requires a minimum of 3 directors in a public company, 2 in a private company, and 1 in a One Person Company. A women director is mandatory for certain classes of companies.${DISCLAIMER}`;
  }
  return `${name}: Great question. ${q.slice(0, 240) || 'Ask me anything about CA Foundation, Intermediate or Final.'} — I can explain concepts, solve problems, generate MCQs, draft revision notes and build tests. (Configure a free AI model in the Cloudflare Worker for full generative answers.)${DISCLAIMER}`;
}

export async function askAssistant(
  assistantId: string,
  history: AiMessage[]
): Promise<string> {
  const a = AI_ASSISTANTS.find((x) => x.id === assistantId);
  const system =
    (a?.prompt ?? 'You are Commerce Helper, an AI tutor for Indian CA students.') +
    ' Always mention the applicable exam attempt, Finance Act, amendment and study-material edition where relevant. Keep answers clear and exam-focused.';
  const last = history[history.length - 1]?.content ?? '';
  try {
    return (await callWorker(history, system)) + DISCLAIMER;
  } catch {
    // Worker offline / not deployed — fall back to the deterministic assistant
    await new Promise((r) => setTimeout(r, 450));
    return localAssistant(assistantId, last);
  }
}

export const AI_SUGGESTIONS: Record<string, string[]> = {
  'ca-tutor': ['Explain Goodwill in accounting', 'What is Marginal Costing?', 'Difference between SLM and WDV'],
  'law-assistant': ['Explain Section 149 Companies Act', 'Essentials of a valid contract', 'Section 138 NI Act procedure'],
  'tax-assistant': ['Compute exemption u/s 54F', 'Blocked credits u/s 17(5)', 'Old vs New tax regime'],
  'accounts-solver': ['Amalgamation journal entry', 'GST accounting entries', 'Branch accounting'],
  'audit-tutor': ['SA 300 audit planning', 'Audit risk model', 'CARO applicability'],
  'mcq-generator': ['Generate 5 MCQs on Depreciation', 'MCQs on Capital Gains', 'MCQs on GST ITC'],
  'notes-maker': ['Notes on Ind AS 109', 'Revision notes on Contract Act', 'Summary of Financial Management'],
  'revision-assistant': ['Quick recap: Capital Gains', 'Memory tricks for GST', 'One-page Audit revision'],
  'test-generator': ['Test on Inter Taxation', 'Foundation Accounting test', 'Final FR case studies'],
  'doubt-solver': ['Why does SPPI fail here?', 'How to compute purchase consideration?', 'TDS rate confusion'],
  'case-study-tutor': ['Walk through an FR consolidation', 'Integrated Business Solutions example'],
  'study-planner': ['3-month Inter Group 1 plan', '30-day Foundation crash plan'],
};
