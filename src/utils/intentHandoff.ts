/**
 * One-shot hand-off of a UI intent between screens (e.g. the homepage opening the Drafting Studio
 * on the "Tax & GST" category, or VidhiAI with a question already asked).
 *
 * Kept out of the URL on purpose: the hash router stays small and shareable, and a prompt typed
 * by the user never lands in browser history or server logs. Stored in sessionStorage so it
 * survives the lazy-load of the target screen but not a new tab; consumed on first read.
 */
export type HandoffKey = 'ai-prompt' | 'draft-category' | 'constitution-tab';

const PREFIX = 'vidhi:handoff:';

function store(): Storage | null {
  try {
    return typeof window !== 'undefined' && window.sessionStorage ? window.sessionStorage : null;
  } catch {
    return null;
  }
}

export function setHandoff(key: HandoffKey, value: string): void {
  const s = store();
  if (!s) return;
  try {
    s.setItem(PREFIX + key, value.slice(0, 500));
  } catch {
    /* storage full / blocked — the target screen simply opens in its default state */
  }
}

/** Returns the pending value (if any) and clears it, so it applies exactly once. */
export function takeHandoff(key: HandoffKey): string | null {
  const s = store();
  if (!s) return null;
  try {
    const v = s.getItem(PREFIX + key);
    if (v !== null) s.removeItem(PREFIX + key);
    return v;
  } catch {
    return null;
  }
}

/** Reads the pending value without clearing it (safe inside React state initialisers). */
export function peekHandoff(key: HandoffKey): string | null {
  const s = store();
  if (!s) return null;
  try {
    return s.getItem(PREFIX + key);
  } catch {
    return null;
  }
}

export function clearHandoff(key: HandoffKey): void {
  const s = store();
  if (!s) return;
  try {
    s.removeItem(PREFIX + key);
  } catch {
    /* ignore */
  }
}
