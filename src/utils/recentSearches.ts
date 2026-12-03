/**
 * Recent-search history (local only — never sent to any server).
 * Stored in localStorage under `laws_recent_searches`, newest first, de-duplicated
 * case-insensitively and capped at MAX_RECENT_SEARCHES entries.
 */

export const RECENT_SEARCHES_KEY = 'laws_recent_searches';
export const MAX_RECENT_SEARCHES = 8;
export const RECENT_SEARCHES_EVENT = 'laws-recent-searches-changed';

/** Popular starter queries shown on the dashboard and in the empty search box. */
export const POPULAR_SEARCHES: { q: string; hi: string }[] = [
  { q: 'Article 21', hi: 'अनुच्छेद 21' },
  { q: '138', hi: 'चेक बाउंस 138' },
  { q: 'Zero FIR', hi: 'ज़ीरो FIR' },
  { q: 'RTI', hi: 'सूचना का अधिकार' },
  { q: 'anticipatory bail', hi: 'अग्रिम जमानत' },
  { q: '1930', hi: 'साइबर ठगी 1930' },
  { q: 'BNS 318', hi: 'धोखाधड़ी BNS 318' },
  { q: 'consumer', hi: 'उपभोक्ता शिकायत' },
];

function getStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' && window.localStorage ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function sanitizeQuery(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 80);
}

/** Pure helper — returns the updated list without touching storage. */
export function pushRecent(list: string[], raw: string, max = MAX_RECENT_SEARCHES): string[] {
  const q = sanitizeQuery(raw);
  if (q.length < 2) return list.slice(0, max);
  const lower = q.toLowerCase();
  return [q, ...list.filter((x) => x.toLowerCase() !== lower)].slice(0, max);
}

export function loadRecentSearches(): string[] {
  const store = getStorage();
  if (!store) return [];
  try {
    const parsed = JSON.parse(store.getItem(RECENT_SEARCHES_KEY) || '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((x): x is string => typeof x === 'string')
      .map(sanitizeQuery)
      .filter((x) => x.length >= 2)
      .slice(0, MAX_RECENT_SEARCHES);
  } catch {
    return [];
  }
}

function persist(list: string[]): void {
  const store = getStorage();
  if (!store) return;
  try {
    store.setItem(RECENT_SEARCHES_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event(RECENT_SEARCHES_EVENT));
  } catch {
    /* quota / private mode — ignore */
  }
}

export function recordRecentSearch(raw: string): string[] {
  const next = pushRecent(loadRecentSearches(), raw);
  persist(next);
  return next;
}

export function removeRecentSearch(raw: string): string[] {
  const lower = raw.toLowerCase();
  const next = loadRecentSearches().filter((x) => x.toLowerCase() !== lower);
  persist(next);
  return next;
}

export function clearRecentSearches(): void {
  persist([]);
}

/** Replaces the whole list (used by Cloud Sync after merging devices). */
export function replaceRecentSearches(list: string[]): void {
  persist(
    list
      .map(sanitizeQuery)
      .filter((x) => x.length >= 2)
      .slice(0, MAX_RECENT_SEARCHES)
  );
}
