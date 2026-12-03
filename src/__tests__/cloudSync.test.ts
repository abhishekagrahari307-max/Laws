import { describe, expect, it } from 'vitest';
import {
  applyDocPlan,
  CloudStudyState,
  decideStateSync,
  mergeStudyStates,
  planDocSync,
  sanitizeCloudState,
  stateFingerprint,
} from '../utils/cloudSyncMerge';
import { DraftDoc, normalizeDoc } from '../utils/draftStorage';
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/supabaseConfig';
import configSrc from '../lib/supabaseConfig.ts?raw';
import vercelJson from '../../vercel.json?raw';
import schemaSql from '../../supabase/migrations/20261203000000_vidhi_schema.sql?raw';
import quotasSql from '../../supabase/migrations/20261203000100_vidhi_quotas.sql?raw';

const doc = (id: string, updatedAt: string, title = id): DraftDoc =>
  normalizeDoc({ id, title, text: `text of ${id}`, versions: [], updatedAt, createdAt: updatedAt }) as DraftDoc;

const empty: CloudStudyState = {
  bookmarks: [],
  studiedIds: [],
  masteredFlashcards: [],
  wrongMcqIds: [],
  bestQuizScore: 0,
  notes: {},
  revisionPlan: [],
  recentSearches: [],
};

describe('Cloud Sync — study state', () => {
  it('fingerprint ignores list order and recent searches', () => {
    const a = { ...empty, bookmarks: ['x', 'y'], recentSearches: ['rti'] };
    const b = { ...empty, bookmarks: ['y', 'x'], recentSearches: ['bail'] };
    expect(stateFingerprint(a)).toBe(stateFingerprint(b));
    expect(stateFingerprint(a)).not.toBe(stateFingerprint({ ...a, bookmarks: ['x'] }));
  });

  it('three-way decision', () => {
    const base = { hasRemote: true, localFingerprint: 'a', lastFingerprint: 'a', remoteAt: 't1', lastRemoteAt: 't1' };
    expect(decideStateSync({ ...base, hasRemote: false })).toBe('push');
    expect(decideStateSync({ ...base, lastFingerprint: null, lastRemoteAt: null })).toBe('merge');
    expect(decideStateSync(base)).toBe('none');
    expect(decideStateSync({ ...base, localFingerprint: 'b' })).toBe('push');
    expect(decideStateSync({ ...base, remoteAt: 't2' })).toBe('pull');
    expect(decideStateSync({ ...base, localFingerprint: 'b', remoteAt: 't2' })).toBe('merge');
  });

  it('merge keeps both sides, local wins conflicting notes, best score is max', () => {
    const local = { ...empty, bookmarks: ['a'], notes: { n1: 'local', n2: 'only-local' }, bestQuizScore: 40 };
    const remote = { ...empty, bookmarks: ['b', 'a'], notes: { n1: 'remote', n3: 'only-remote' }, bestQuizScore: 70 };
    const m = mergeStudyStates(local, remote);
    expect(m.bookmarks).toEqual(['a', 'b']);
    expect(m.notes).toEqual({ n1: 'local', n2: 'only-local', n3: 'only-remote' });
    expect(m.bestQuizScore).toBe(70);
  });

  it('sanitizes hostile cloud payloads', () => {
    const s = sanitizeCloudState({
      bookmarks: ['ok', 5, null, 'x'.repeat(500), 'ok'],
      notes: { a: 'fine', b: 42, c: '   ' },
      bestQuizScore: 1e9,
      revisionPlan: [{ id: 'p1', statuteId: 'bns', topicTitle: 'T', stage: 'Bogus' }, { nope: true }],
      __proto__: { polluted: true },
    });
    expect(s.bookmarks).toEqual(['ok']);
    expect(s.notes).toEqual({ a: 'fine' });
    expect(s.bestQuizScore).toBe(100);
    expect(s.revisionPlan).toHaveLength(1);
    expect(s.revisionPlan[0].stage).toBe('Day 1');
    expect(sanitizeCloudState(null)).toEqual(empty);
    expect(sanitizeCloudState('junk')).toEqual(empty);
  });
});

describe('Cloud Sync — drafts (last-write-wins + tombstones)', () => {
  const T1 = '2026-12-01T10:00:00.000Z';
  const T2 = '2026-12-02T10:00:00.000Z';

  it('uploads new/newer local docs and downloads new/newer cloud docs', () => {
    const plan = planDocSync(
      [doc('only-local', T1), doc('newer-here', T2), doc('newer-there', T1), doc('same', T1)],
      {},
      [
        { local_id: 'newer-here', client_updated_at: T1, deleted: false },
        { local_id: 'newer-there', client_updated_at: T2, deleted: false },
        { local_id: 'same', client_updated_at: T1, deleted: false },
        { local_id: 'only-cloud', client_updated_at: T1, deleted: false },
      ]
    );
    expect(plan.push.map((d) => d.id).sort()).toEqual(['newer-here', 'only-local']);
    expect(plan.pull.sort()).toEqual(['newer-there', 'only-cloud']);
    expect(plan.removeLocal).toEqual([]);
  });

  it('propagates deletions both ways without resurrecting drafts', () => {
    const plan = planDocSync([doc('deleted-elsewhere', T1)], { 'deleted-here': T2, 'never-synced': T2 }, [
      { local_id: 'deleted-elsewhere', client_updated_at: T2, deleted: true },
      { local_id: 'deleted-here', client_updated_at: T1, deleted: false },
      { local_id: 'old-tombstone', client_updated_at: T1, deleted: true },
    ]);
    expect(plan.removeLocal).toEqual(['deleted-elsewhere']);
    expect(plan.pushDeletes).toEqual([{ id: 'deleted-here', at: T2 }]);
    expect(plan.pull).toEqual([]);
    expect(plan.clearTombstones.sort()).toEqual(['deleted-here', 'never-synced']);
  });

  it('a newer edit on another device beats an older local delete', () => {
    const plan = planDocSync([], { d: T1 }, [{ local_id: 'd', client_updated_at: T2, deleted: false }]);
    expect(plan.pull).toEqual(['d']);
    expect(plan.pushDeletes).toEqual([]);
  });

  it('applyDocPlan replaces pulled docs, drops removed ones and sorts newest first', () => {
    const out = applyDocPlan([doc('a', T1, 'old'), doc('b', T1), doc('c', T1)], [doc('a', T2, 'new')], ['b']);
    expect(out.map((d) => d.id)).toEqual(['a', 'c']);
    expect(out[0].title).toBe('new');
  });

  it('normalizeDoc rejects malformed cloud documents', () => {
    expect(normalizeDoc({ id: 'x' })).toBeNull();
    expect(normalizeDoc(null)).toBeNull();
    const d = normalizeDoc({ id: 'x', title: 't', text: '', versions: [], status: 'weird' });
    expect(d?.status).toBe('draft');
    expect(d?.updatedAt).toBeTruthy();
  });
});

describe('Cloud Sync — configuration safety', () => {
  it('ships only the public publishable key, never a secret / service_role key', () => {
    expect(SUPABASE_URL).toMatch(/^https:\/\/[a-z0-9]+\.supabase\.co$/);
    expect(SUPABASE_PUBLISHABLE_KEY.startsWith('sb_publishable_')).toBe(true);
    expect(configSrc).not.toMatch(/sb_secret_|service_role"|eyJhbGciOi/);
  });

  it('CSP allows the Supabase origin and nothing broader', () => {
    const vercel = JSON.parse(vercelJson) as {
      headers: { headers: { key: string; value: string }[] }[];
    };
    const csp = vercel.headers.flatMap((h) => h.headers).find((h) => h.key === 'Content-Security-Policy')?.value ?? '';
    const connect = csp.split(';').find((d) => d.trim().startsWith('connect-src')) ?? '';
    expect(connect).toContain(SUPABASE_URL);
    expect(connect).not.toMatch(/\*|https:(\s|$)/);
  });

  it('migrations enable RLS on every vidhi_ user table', () => {
    const sql = schemaSql;
    for (const t of ['vidhi_profiles', 'vidhi_user_documents', 'vidhi_user_state', 'vidhi_feedback']) {
      expect(sql).toContain(`'${t}'`);
    }
    expect(sql).toMatch(/enable row level security/);
    expect(sql).toMatch(/\(select auth\.uid\(\)\) = user_id/);
    expect(quotasSql).toMatch(/150 \* 1024 \* 1024/);
  });
});
