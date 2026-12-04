import type { Question } from '../types';

// Local-first progress store. Everything works without a backend; Supabase is
// an optional sync layer. Keys are namespaced under "ch_".

const PREFIX = 'ch_';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* quota / private mode — ignore */
  }
}

export interface TestAttempt {
  id: string;
  title: string;
  course: string;
  subject: string;
  totalMarks: number;
  scored: number;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  durationMin: number;
  date: string;
  weakChapters: string[];
}

export const progress = {
  bookmarks: () => read<string[]>('bookmarks', []),
  toggleBookmark: (id: string) => {
    const b = progress.bookmarks();
    const next = b.includes(id) ? b.filter((x) => x !== id) : [...b, id];
    write('bookmarks', next);
    return next;
  },
  notes: () => read<Record<string, string>>('notes', {}),
  setNote: (id: string, text: string) => {
    const n = progress.notes();
    n[id] = text;
    write('notes', n);
  },
  attempts: () => read<TestAttempt[]>('attempts', []),
  addAttempt: (a: TestAttempt) => {
    const list = progress.attempts();
    write('attempts', [a, ...list].slice(0, 50));
  },
  chapterDone: () => read<Record<string, number>>('chapterDone', {}),
  setChapterDone: (id: string, pct: number) => {
    const m = progress.chapterDone();
    m[id] = pct;
    write('chapterDone', m);
  },
  currentAttempt: () => read<string>('attempt', 'May 2027'),
  setCurrentAttempt: (a: string) => write('attempt', a),
  revisionPlan: () => read<{ id: string; title: string; days: number; done: boolean }[]>('revision', []),
  setRevisionPlan: (p: { id: string; title: string; days: number; done: boolean }[]) =>
    write('revision', p),
};

export function attachLocal(questions: Question[]): Question[] {
  const b = new Set(progress.bookmarks());
  const n = progress.notes();
  return questions.map((q) => ({ ...q, bookmarked: b.has(q.id), note: n[q.id] }));
}
