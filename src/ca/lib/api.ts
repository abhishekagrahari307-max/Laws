// ════════════════════════════════════════════════════════════════════════════
// Commerce Helper — Backend API client
// Talks to the Cloudflare Worker at /api/* (Pages Function / Worker origin).
// Every call degrades gracefully to local seed data so the app is always
// usable, even before the back-end is deployed or while offline.
// ════════════════════════════════════════════════════════════════════════════

import type { Question } from '../types';
import { ALL_QUESTIONS } from '../data/questions';

const BASE = '/api';

let _backendOnline: boolean | null = null;

/** Probe the Worker health endpoint. Returns true if the back-end is reachable. */
export async function backendOnline(): Promise<boolean> {
  if (_backendOnline !== null) return _backendOnline;
  try {
    const res = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(3000) });
    _backendOnline = res.ok;
  } catch {
    _backendOnline = false;
  }
  return _backendOnline;
}

/** Mark the back-end as (manually) offline — used after a failed call. */
export function markBackendOffline() {
  _backendOnline = false;
}

// ── Question bank ───────────────────────────────────────────────────────────
interface ApiQuestionRow {
  id: string;
  q_type: string;
  statement: string;
  marks: number;
  difficulty: string;
  exam_attempt: string | null;
  applicable_finance_act: string | null;
  assessment_year: string | null;
  course_id: string | null;
  subject_id: string | null;
  tags: string;
}

function mapRow(r: ApiQuestionRow): Question | null {
  if (!r.statement) return null;
  return {
    id: r.id,
    course: (r.course_id as Question['course']) ?? 'foundation',
    group: 'none',
    subjectId: r.subject_id ?? '',
    chapterId: '',
    type: (r.q_type as Question['type']) ?? 'mcq',
    difficulty: (r.difficulty as Question['difficulty']) ?? 'medium',
    marks: r.marks ?? 1,
    source: 'pyq',
    attempt: (r.exam_attempt as Question['attempt']) ?? 'Nov 2026',
    year: Number(r.assessment_year) || 2026,
    question: r.statement,
    options: [],
    suggestedAnswer: '',
    explanation: '',
    applicability: r.applicable_finance_act ?? '',
    tags: r.tags ? JSON.parse(r.tags) : [],
  };
}

export interface QuestionFilters {
  course?: string;
  subject?: string;
  type?: string;
  attempt?: string;
}

/** Fetch questions from the Worker; falls back to local seed if unavailable. */
export async function fetchQuestions(filters: QuestionFilters = {}): Promise<{ items: Question[]; live: boolean }> {
  if (await backendOnline()) {
    try {
      const params = new URLSearchParams();
      if (filters.course) params.set('course', filters.course);
      if (filters.subject) params.set('subject', filters.subject);
      if (filters.type) params.set('type', filters.type);
      if (filters.attempt) params.set('attempt', filters.attempt);
      const res = await fetch(`${BASE}/content/questions?${params}`);
      if (res.ok) {
        const data = (await res.json()) as { items?: ApiQuestionRow[] };
        const items = (data.items ?? []).map(mapRow).filter((q): q is Question => q !== null);
        return { items, live: true };
      }
      markBackendOffline();
    } catch {
      markBackendOffline();
    }
  }
  // Fallback: local seed, filtered
  let items = [...ALL_QUESTIONS];
  if (filters.course) items = items.filter((q) => q.course === filters.course);
  if (filters.type) items = items.filter((q) => q.type === filters.type);
  if (filters.attempt) items = items.filter((q) => q.attempt === filters.attempt);
  return { items, live: false };
}

/** Search questions via the Worker's D1 FTS5 endpoint; falls back to local. */
export async function searchQuestions(query: string): Promise<{ items: Question[]; live: boolean }> {
  if (await backendOnline()) {
    try {
      const res = await fetch(`${BASE}/search?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        const items = (data.items ?? []).map((r: ApiQuestionRow) => mapRow(r)).filter((q: Question | null): q is Question => q !== null);
        return { items, live: true };
      }
      markBackendOffline();
    } catch {
      markBackendOffline();
    }
  }
  // Fallback: local substring search
  const q = query.toLowerCase();
  const items = ALL_QUESTIONS.filter(
    (x) =>
      x.question.toLowerCase().includes(q) ||
      (x.tags ?? []).some((t) => t.toLowerCase().includes(q))
  );
  return { items, live: false };
}

// ── Study materials ─────────────────────────────────────────────────────────
export interface MaterialRow {
  id: string;
  content_type: string;
  title: string;
  course_id: string | null;
  exam_attempt: string | null;
  official_source_url: string | null;
  verification_status: string;
  last_updated: string;
}

export async function fetchMaterials(filters: { course?: string; type?: string } = {}): Promise<{ items: MaterialRow[]; live: boolean }> {
  if (await backendOnline()) {
    try {
      const params = new URLSearchParams();
      if (filters.course) params.set('course', filters.course);
      if (filters.type) params.set('type', filters.type);
      const res = await fetch(`${BASE}/content/materials?${params}`);
      if (res.ok) {
        const data = await res.json();
        return { items: data.items ?? [], live: true };
      }
      markBackendOffline();
    } catch {
      markBackendOffline();
    }
  }
  return { items: [], live: false };
}

// ── AI (already wired in ai.ts, re-exported for convenience) ────────────────
export { askAssistant, aiConfigured } from './ai';
export type { AiMessage } from './ai';
