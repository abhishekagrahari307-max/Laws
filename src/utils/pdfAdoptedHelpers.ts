/**
 * Clean, zero-dependency TypeScript utilities adapted from the attached reference codebase:
 * 1. `isAllowedExternalUrl` — strict protocol allowlist for official portal links
 * 2. `normalizeSearchQuery` — bounded query sanitizer (400 chars max)
 * 3. `normalizeCueUserOptions` — trims, deduplicates & bounds follow-up study cues (2..4)
 * 4. `formatGroundedSourcesAsContext` — formats bare-act sources into clean RAG context
 * 5. `runClearOfflineCache` — structured PWA CacheStorage + ServiceWorker refresh without deleting user notes
 * 6. `emitQuizReviewed` / `onQuizReviewed` — lightweight typed event emitter for graded quizzes
 */

const ALLOWED_PROTOCOLS = new Set(['http:', 'https:', 'mailto:']);

export function isAllowedExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ALLOWED_PROTOCOLS.has(parsed.protocol.toLowerCase());
  } catch {
    return false;
  }
}

export const MAX_SEARCH_QUERY_LENGTH = 400;

export function normalizeSearchQuery(query: string): string {
  return query.trim().slice(0, MAX_SEARCH_QUERY_LENGTH);
}

/** Trim, deduplicate and bound suggested follow-up study prompts (2 to 4 options). */
export function normalizeCueUserOptions(options?: string[]): string[] | undefined {
  const seen = new Set<string>();
  const normalized = options
    ?.flatMap((option) => {
      if (typeof option !== 'string') return [];
      const label = option.trim().slice(0, 68);
      if (!label || seen.has(label)) return [];
      seen.add(label);
      return [label];
    })
    .slice(0, 4);
  return normalized && normalized.length >= 2 ? normalized : undefined;
}

export interface GroundedSourceSnippet {
  title: string;
  url: string;
  content: string;
}

export function formatGroundedSourcesAsContext(
  answer: string | undefined,
  sources: GroundedSourceSnippet[]
): string {
  if (!answer && sources.length === 0) return '';
  const lines: string[] = [];
  if (answer) {
    lines.push(answer, '');
  }
  if (sources.length > 0) {
    lines.push('Verified Sources:');
    for (const src of sources) {
      const safeUrl = isAllowedExternalUrl(src.url) ? src.url : 'https://www.indiacode.nic.in/';
      lines.push(`- [${src.title}](${safeUrl}): ${src.content.slice(0, 220)}`);
    }
  }
  return lines.join('\n');
}

export interface ClearOfflineCacheSteps {
  clearServiceWorkerCaches: () => Promise<void>;
  unregisterServiceWorkers: () => Promise<void>;
  clearSessionStorage: () => void;
}

/**
 * Refreshes browser Service Worker & CacheStorage assets while keeping
 * the learner's durable bookmarks, notes, and revision plan intact.
 */
export async function runClearOfflineCache(
  steps?: Partial<ClearOfflineCacheSteps>
): Promise<void> {
  const defaultSteps: ClearOfflineCacheSteps = {
    async clearServiceWorkerCaches() {
      if (typeof window !== 'undefined' && 'caches' in window) {
        const keys = await window.caches.keys();
        await Promise.all(keys.map((k) => window.caches.delete(k)));
      }
    },
    async unregisterServiceWorkers() {
      if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    },
    clearSessionStorage() {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.clear();
      }
    },
  };

  const merged = { ...defaultSteps, ...steps };
  await merged.clearServiceWorkerCaches();
  await merged.unregisterServiceWorkers();
  merged.clearSessionStorage();
}

type QuizReviewedListener = (quizSessionId: string, scorePct: number) => void;
const quizListeners = new Set<QuizReviewedListener>();

export function emitQuizReviewed(quizSessionId: string, scorePct: number): void {
  for (const listener of quizListeners) {
    listener(quizSessionId, scorePct);
  }
}

export function onQuizReviewed(listener: QuizReviewedListener): () => void {
  quizListeners.add(listener);
  return () => {
    quizListeners.delete(listener);
  };
}
