/**
 * Pure merge logic for optional VidhiSanhita Cloud Sync (no network, no SDK —
 * unit-testable). Local data always stays the source of truth on the device;
 * the cloud copy is a per-user mirror protected by Supabase RLS.
 */
import type { RevisionPlanItem } from '../types/legal';
import type { DraftDoc } from './draftStorage';

/* ------------------------------------------------------------------ */
/* Study state (bookmarks, notes, progress, planner, recent searches)  */
/* ------------------------------------------------------------------ */

export interface CloudStudyState {
  bookmarks: string[];
  studiedIds: string[];
  masteredFlashcards: string[];
  wrongMcqIds: string[];
  bestQuizScore: number;
  notes: Record<string, string>;
  revisionPlan: RevisionPlanItem[];
  recentSearches: string[];
}

const MAX_LIST = 2000;
const MAX_NOTE = 20000;

function strList(x: unknown, max = MAX_LIST): string[] {
  if (!Array.isArray(x)) return [];
  const out: string[] = [];
  for (const v of x) {
    if (typeof v === 'string' && v.length > 0 && v.length <= 200 && !out.includes(v)) out.push(v);
    if (out.length >= max) break;
  }
  return out;
}

const STAGES = new Set(['Day 1', 'Day 3', 'Day 7', 'Day 21', 'Completed']);

/** Validates an untrusted payload coming back from the cloud. */
export function sanitizeCloudState(raw: unknown): CloudStudyState {
  const r = raw && typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
  const notes: Record<string, string> = {};
  if (r.notes && typeof r.notes === 'object' && !Array.isArray(r.notes)) {
    for (const [k, v] of Object.entries(r.notes as Record<string, unknown>).slice(0, MAX_LIST)) {
      if (typeof v === 'string' && v.trim() && k.length <= 200) notes[k] = v.slice(0, MAX_NOTE);
    }
  }
  const plan: RevisionPlanItem[] = [];
  if (Array.isArray(r.revisionPlan)) {
    for (const p of r.revisionPlan.slice(0, 500)) {
      if (!p || typeof p !== 'object') continue;
      const it = p as Record<string, unknown>;
      if (typeof it.id !== 'string' || typeof it.statuteId !== 'string' || typeof it.topicTitle !== 'string') continue;
      plan.push({
        id: it.id.slice(0, 120),
        statuteId: it.statuteId as RevisionPlanItem['statuteId'],
        topicTitle: it.topicTitle.slice(0, 300),
        targetDate: typeof it.targetDate === 'string' ? it.targetDate.slice(0, 40) : '',
        stage: (typeof it.stage === 'string' && STAGES.has(it.stage) ? it.stage : 'Day 1') as RevisionPlanItem['stage'],
        completed: it.completed === true,
      });
    }
  }
  const score = typeof r.bestQuizScore === 'number' && Number.isFinite(r.bestQuizScore) ? r.bestQuizScore : 0;
  return {
    bookmarks: strList(r.bookmarks),
    studiedIds: strList(r.studiedIds),
    masteredFlashcards: strList(r.masteredFlashcards),
    wrongMcqIds: strList(r.wrongMcqIds),
    bestQuizScore: Math.max(0, Math.min(100, Math.round(score))),
    notes,
    revisionPlan: plan,
    recentSearches: strList(r.recentSearches, 8),
  };
}

function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(',')}]`;
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    return `{${Object.keys(o)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stable(o[k])}`)
      .join(',')}}`;
  }
  return JSON.stringify(v);
}

/** Order-insensitive fingerprint (FNV-1a) used to detect local changes since the last sync. */
export function stateFingerprint(s: CloudStudyState): string {
  const norm = {
    ...s,
    bookmarks: [...s.bookmarks].sort(),
    studiedIds: [...s.studiedIds].sort(),
    masteredFlashcards: [...s.masteredFlashcards].sort(),
    wrongMcqIds: [...s.wrongMcqIds].sort(),
    revisionPlan: [...s.revisionPlan].sort((a, b) => a.id.localeCompare(b.id)),
    recentSearches: [], // recency list is not worth a sync on its own
  };
  const str = stable(norm);
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function union(a: string[], b: string[]): string[] {
  return [...a, ...b.filter((x) => !a.includes(x))].slice(0, MAX_LIST);
}

/** Both sides changed: keep everything (local wins on conflicting notes / planner items). */
export function mergeStudyStates(local: CloudStudyState, remote: CloudStudyState): CloudStudyState {
  const planIds = new Set(local.revisionPlan.map((p) => p.id));
  return {
    bookmarks: union(local.bookmarks, remote.bookmarks),
    studiedIds: union(local.studiedIds, remote.studiedIds),
    masteredFlashcards: union(local.masteredFlashcards, remote.masteredFlashcards),
    wrongMcqIds: union(local.wrongMcqIds, remote.wrongMcqIds),
    bestQuizScore: Math.max(local.bestQuizScore, remote.bestQuizScore),
    notes: { ...remote.notes, ...local.notes },
    revisionPlan: [...local.revisionPlan, ...remote.revisionPlan.filter((p) => !planIds.has(p.id))],
    recentSearches: union(local.recentSearches, remote.recentSearches).slice(0, 8),
  };
}

export type StateDecision = 'none' | 'push' | 'pull' | 'merge';

/**
 * Three-way decision:
 *  - localChanged  = local fingerprint differs from the one recorded at the last sync
 *  - remoteChanged = cloud row timestamp differs from the one recorded at the last sync
 */
export function decideStateSync(opts: {
  hasRemote: boolean;
  localFingerprint: string;
  lastFingerprint: string | null;
  remoteAt: string | null;
  lastRemoteAt: string | null;
}): StateDecision {
  const { hasRemote, localFingerprint, lastFingerprint, remoteAt, lastRemoteAt } = opts;
  if (!hasRemote) return 'push';
  if (lastFingerprint === null || lastRemoteAt === null) return 'merge'; // first sync on this device
  const localChanged = localFingerprint !== lastFingerprint;
  const remoteChanged = remoteAt !== lastRemoteAt;
  if (localChanged && remoteChanged) return 'merge';
  if (localChanged) return 'push';
  if (remoteChanged) return 'pull';
  return 'none';
}

/* ------------------------------------------------------------------ */
/* Draft documents — per-document last-write-wins with tombstones      */
/* ------------------------------------------------------------------ */

export interface RemoteDocMeta {
  local_id: string;
  client_updated_at: string;
  deleted: boolean;
}

export interface DocSyncPlan {
  /** Local docs to upload (newer here, or missing in the cloud). */
  push: DraftDoc[];
  /** Locally deleted ids to mark deleted in the cloud, with deletion time. */
  pushDeletes: { id: string; at: string }[];
  /** Ids whose newer cloud copy must be downloaded. */
  pull: string[];
  /** Ids deleted in the cloud more recently than the local edit. */
  removeLocal: string[];
  /** Tombstones that can be forgotten after this sync. */
  clearTombstones: string[];
}

function ts(x: string | undefined | null): number {
  const n = x ? Date.parse(x) : NaN;
  return Number.isNaN(n) ? 0 : n;
}

export function planDocSync(
  local: DraftDoc[],
  tombstones: Record<string, string>,
  remote: RemoteDocMeta[]
): DocSyncPlan {
  const plan: DocSyncPlan = { push: [], pushDeletes: [], pull: [], removeLocal: [], clearTombstones: [] };
  const remoteById = new Map(remote.map((r) => [r.local_id, r]));
  const localById = new Map(local.map((d) => [d.id, d]));

  for (const doc of local) {
    const r = remoteById.get(doc.id);
    if (!r) {
      plan.push.push(doc);
      continue;
    }
    const lt = ts(doc.updatedAt);
    const rt = ts(r.client_updated_at);
    if (lt > rt) plan.push.push(doc);
    else if (rt > lt) {
      if (r.deleted) plan.removeLocal.push(doc.id);
      else plan.pull.push(doc.id);
    }
  }

  for (const [id, at] of Object.entries(tombstones)) {
    if (localById.has(id)) {
      plan.clearTombstones.push(id); // re-created locally; the doc itself wins
      continue;
    }
    const r = remoteById.get(id);
    if (r && !r.deleted && ts(r.client_updated_at) > ts(at)) {
      plan.pull.push(id); // edited on another device after we deleted it → keep the newer edit
      plan.clearTombstones.push(id);
      continue;
    }
    if (r && !r.deleted) plan.pushDeletes.push({ id, at });
    plan.clearTombstones.push(id);
  }

  for (const r of remote) {
    if (!r.deleted && !localById.has(r.local_id) && !(r.local_id in tombstones)) plan.pull.push(r.local_id);
  }
  plan.pull = [...new Set(plan.pull)];
  return plan;
}

/** Applies downloaded docs / cloud deletions to the local library (newest first). */
export function applyDocPlan(local: DraftDoc[], pulled: DraftDoc[], removeLocal: string[]): DraftDoc[] {
  const drop = new Set([...removeLocal, ...pulled.map((d) => d.id)]);
  return [...pulled, ...local.filter((d) => !drop.has(d.id))].sort((a, b) => ts(b.updatedAt) - ts(a.updatedAt));
}
