import { LanguageMode, RevisionPlanItem } from '../types/legal';

export interface VidhiSanhitaBackupPayload {
  version: '2.0';
  exportedAt: string;
  lang: LanguageMode;
  theme: 'dark' | 'light';
  bookmarks: string[];
  studiedIds: string[];
  notes: Record<string, string>;
  masteredFlashcards: string[];
  wrongMcqIds: string[];
  bestQuizScore: number;
  revisionPlan: RevisionPlanItem[];
}

function sanitizeStringArray(input: unknown, maxItems = 1000): string[] {
  if (!Array.isArray(input)) return [];
  return input
    .filter((x): x is string => typeof x === 'string' && x.length > 0 && x.length <= 120)
    .slice(0, maxItems);
}

function sanitizeNotesRecord(input: unknown): Record<string, string> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return {};
  const clean: Record<string, string> = {};
  const entries = Object.entries(input as Record<string, unknown>).slice(0, 500);
  for (const [key, val] of entries) {
    if (
      key === '__proto__' ||
      key === 'constructor' ||
      key === 'prototype' ||
      key.length > 120
    ) {
      continue;
    }
    if (typeof val === 'string' && val.trim().length > 0) {
      clean[key] = val.slice(0, 8000);
    }
  }
  return clean;
}

function sanitizeRevisionPlan(input: unknown): RevisionPlanItem[] {
  if (!Array.isArray(input)) return [];
  const validStages = new Set(['Day 1', 'Day 3', 'Day 7', 'Day 21', 'Completed']);
  const out: RevisionPlanItem[] = [];
  for (const item of input.slice(0, 200)) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    if (
      typeof rec.id === 'string' &&
      typeof rec.statuteId === 'string' &&
      typeof rec.topicTitle === 'string' &&
      typeof rec.targetDate === 'string' &&
      typeof rec.stage === 'string' &&
      validStages.has(rec.stage)
    ) {
      out.push({
        id: rec.id.slice(0, 80),
        statuteId: rec.statuteId as RevisionPlanItem['statuteId'],
        topicTitle: rec.topicTitle.slice(0, 200),
        targetDate: rec.targetDate.slice(0, 20),
        stage: rec.stage as RevisionPlanItem['stage'],
        completed: Boolean(rec.completed),
      });
    }
  }
  return out;
}

export function validateBackupJson(rawText: string): {
  valid: boolean;
  data?: VidhiSanhitaBackupPayload;
  error?: string;
} {
  try {
    if (rawText.length > 2_000_000) {
      return { valid: false, error: 'Backup file exceeds 2 MB safety limit.' };
    }
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { valid: false, error: 'Invalid JSON backup object.' };
    }

    const lang: LanguageMode =
      parsed.lang === 'en' || parsed.lang === 'hi' || parsed.lang === 'bilingual'
        ? parsed.lang
        : 'bilingual';
    const theme: 'dark' | 'light' = parsed.theme === 'light' ? 'light' : 'dark';
    const bestQuizScore =
      typeof parsed.bestQuizScore === 'number' &&
      Number.isFinite(parsed.bestQuizScore) &&
      parsed.bestQuizScore >= 0 &&
      parsed.bestQuizScore <= 100
        ? Math.round(parsed.bestQuizScore)
        : 0;

    return {
      valid: true,
      data: {
        version: '2.0',
        exportedAt:
          typeof parsed.exportedAt === 'string'
            ? parsed.exportedAt.slice(0, 40)
            : new Date().toISOString(),
        lang,
        theme,
        bookmarks: sanitizeStringArray(parsed.bookmarks),
        studiedIds: sanitizeStringArray(parsed.studiedIds),
        notes: sanitizeNotesRecord(parsed.notes),
        masteredFlashcards: sanitizeStringArray(parsed.masteredFlashcards),
        wrongMcqIds: sanitizeStringArray(parsed.wrongMcqIds),
        bestQuizScore,
        revisionPlan: sanitizeRevisionPlan(parsed.revisionPlan),
      },
    };
  } catch {
    return { valid: false, error: 'Could not parse JSON file. Ensure it is a valid VidhiSanhita backup.' };
  }
}
