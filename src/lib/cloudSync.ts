/**
 * VidhiSanhita Cloud Sync service — optional, sign-in required.
 * Drafts → public.vidhi_user_documents, study state → public.vidhi_user_state.
 * Both tables are owner-only via RLS, so a user can only ever touch their own rows.
 */
import type { Session, SupabaseClient } from '@supabase/supabase-js';
import {
  DRAFT_LIBRARY_EVENT,
  DraftDoc,
  loadDocs,
  loadTombstones,
  normalizeDoc,
  persistDocs,
  saveTombstones,
} from '../utils/draftStorage';
import {
  applyDocPlan,
  CloudStudyState,
  decideStateSync,
  mergeStudyStates,
  planDocSync,
  RemoteDocMeta,
  sanitizeCloudState,
  stateFingerprint,
  StateDecision,
} from '../utils/cloudSyncMerge';
import { authRedirectUrl } from './supabaseConfig';

export const CLOUD_SYNC_META_KEY = 'laws_cloud_sync_meta';

export async function loadSupabase(): Promise<SupabaseClient> {
  const mod = await import('./supabaseClient');
  return mod.getSupabase();
}

interface SyncMeta {
  userId: string;
  stateFingerprint: string | null;
  stateRemoteAt: string | null;
  lastSyncAt: string | null;
}

function readMeta(userId: string): SyncMeta {
  try {
    const m = JSON.parse(localStorage.getItem(CLOUD_SYNC_META_KEY) || 'null') as SyncMeta | null;
    if (m && m.userId === userId) return m;
  } catch {
    /* ignore */
  }
  return { userId, stateFingerprint: null, stateRemoteAt: null, lastSyncAt: null };
}

function writeMeta(m: SyncMeta): void {
  try {
    localStorage.setItem(CLOUD_SYNC_META_KEY, JSON.stringify(m));
  } catch {
    /* ignore */
  }
}

export function lastSyncAt(userId: string): string | null {
  return readMeta(userId).lastSyncAt;
}

export interface SyncReport {
  docsUploaded: number;
  docsDownloaded: number;
  docsDeleted: number;
  state: StateDecision;
  errors: string[];
  at: string;
}

function errText(e: unknown): string {
  if (e && typeof e === 'object' && 'message' in e) return String((e as { message: unknown }).message).slice(0, 200);
  return String(e).slice(0, 200);
}

async function syncDocs(sb: SupabaseClient, userId: string, report: SyncReport): Promise<void> {
  const { data: metaRows, error } = await sb
    .from('vidhi_user_documents')
    .select('local_id, client_updated_at, deleted')
    .limit(1000);
  if (error) throw error;
  const remote = (metaRows ?? []) as RemoteDocMeta[];
  const local = loadDocs();
  const tombstones = loadTombstones();
  const plan = planDocSync(local, tombstones, remote);

  // Upload newer local docs one by one so one oversize draft cannot block the rest.
  for (const doc of plan.push) {
    const { error: e } = await sb.from('vidhi_user_documents').upsert(
      {
        user_id: userId,
        local_id: doc.id,
        title: doc.title.slice(0, 300),
        template_id: doc.templateId ? doc.templateId.slice(0, 120) : null,
        status: doc.status,
        doc,
        deleted: false,
        client_updated_at: doc.updatedAt,
      },
      { onConflict: 'user_id,local_id' }
    );
    if (e) report.errors.push(`“${doc.title.slice(0, 40)}”: ${errText(e)}`);
    else report.docsUploaded++;
  }

  for (const del of plan.pushDeletes) {
    const { error: e } = await sb
      .from('vidhi_user_documents')
      .update({ deleted: true, doc: {}, title: '', client_updated_at: del.at })
      .eq('local_id', del.id);
    if (e) report.errors.push(errText(e));
    else report.docsDeleted++;
  }

  const pulled: DraftDoc[] = [];
  for (let i = 0; i < plan.pull.length; i += 20) {
    const ids = plan.pull.slice(i, i + 20);
    const { data, error: e } = await sb.from('vidhi_user_documents').select('local_id, doc').in('local_id', ids);
    if (e) {
      report.errors.push(errText(e));
      continue;
    }
    for (const row of (data ?? []) as { local_id: string; doc: unknown }[]) {
      const d = normalizeDoc(row.doc);
      if (d && d.id === row.local_id) pulled.push(d);
    }
  }

  if (pulled.length || plan.removeLocal.length) {
    persistDocs(applyDocPlan(loadDocs(), pulled, plan.removeLocal));
    window.dispatchEvent(new Event(DRAFT_LIBRARY_EVENT));
  }
  report.docsDownloaded = pulled.length;
  report.docsDeleted += plan.removeLocal.length;

  if (plan.clearTombstones.length) {
    const t = loadTombstones();
    for (const id of plan.clearTombstones) delete t[id];
    saveTombstones(t);
  }
}

async function syncState(
  sb: SupabaseClient,
  userId: string,
  local: CloudStudyState,
  apply: (s: CloudStudyState) => void,
  report: SyncReport
): Promise<void> {
  const meta = readMeta(userId);
  const { data, error } = await sb.from('vidhi_user_state').select('payload, client_updated_at').maybeSingle();
  if (error) throw error;
  const remoteRow = data as { payload: unknown; client_updated_at: string } | null;
  const localFp = stateFingerprint(local);
  const decision = decideStateSync({
    hasRemote: !!remoteRow,
    localFingerprint: localFp,
    lastFingerprint: meta.stateFingerprint,
    remoteAt: remoteRow?.client_updated_at ?? null,
    lastRemoteAt: meta.stateRemoteAt,
  });
  report.state = decision;

  let finalState = local;
  if (decision === 'pull' && remoteRow) finalState = sanitizeCloudState(remoteRow.payload);
  if (decision === 'merge' && remoteRow) finalState = mergeStudyStates(local, sanitizeCloudState(remoteRow.payload));
  if (decision === 'pull' || decision === 'merge') apply(finalState);

  let remoteAt = remoteRow?.client_updated_at ?? null;
  if (decision === 'push' || decision === 'merge') {
    const at = new Date().toISOString();
    const { error: e } = await sb
      .from('vidhi_user_state')
      .upsert({ user_id: userId, payload: finalState, client_updated_at: at }, { onConflict: 'user_id' });
    if (e) throw e;
    remoteAt = at;
  }
  writeMeta({ ...readMeta(userId), stateFingerprint: stateFingerprint(finalState), stateRemoteAt: remoteAt });
}

/** Runs a full two-way sync. Never throws — problems are reported in `errors`. */
export async function runCloudSync(
  session: Session,
  localState: CloudStudyState,
  applyState: (s: CloudStudyState) => void
): Promise<SyncReport> {
  const report: SyncReport = {
    docsUploaded: 0,
    docsDownloaded: 0,
    docsDeleted: 0,
    state: 'none',
    errors: [],
    at: new Date().toISOString(),
  };
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    report.errors.push('offline');
    return report;
  }
  const sb = await loadSupabase();
  const userId = session.user.id;
  try {
    await syncDocs(sb, userId, report);
  } catch (e) {
    report.errors.push(errText(e));
  }
  try {
    await syncState(sb, userId, localState, applyState, report);
  } catch (e) {
    report.errors.push(errText(e));
  }
  if (!report.errors.length) writeMeta({ ...readMeta(userId), lastSyncAt: report.at });
  return report;
}

export async function sendMagicLink(email: string): Promise<string | null> {
  const sb = await loadSupabase();
  const { error } = await sb.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: authRedirectUrl(), shouldCreateUser: true },
  });
  return error ? errText(error) : null;
}

export async function signInWithPassword(email: string, password: string): Promise<string | null> {
  const sb = await loadSupabase();
  const { error } = await sb.auth.signInWithPassword({ email, password });
  return error ? errText(error) : null;
}

export async function signUpWithPassword(email: string, password: string): Promise<string | null> {
  const sb = await loadSupabase();
  const { error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: authRedirectUrl() } });
  return error ? errText(error) : null;
}

export async function signOutCloud(): Promise<void> {
  const sb = await loadSupabase();
  await sb.auth.signOut({ scope: 'local' });
  try {
    localStorage.removeItem(CLOUD_SYNC_META_KEY);
  } catch {
    /* ignore */
  }
}

/** Permanently removes this account's cloud copy (local data on the device is untouched). */
export async function deleteCloudData(): Promise<string | null> {
  const sb = await loadSupabase();
  const a = await sb.from('vidhi_user_documents').delete().not('local_id', 'is', null);
  const b = await sb.from('vidhi_user_state').delete().not('user_id', 'is', null);
  try {
    localStorage.removeItem(CLOUD_SYNC_META_KEY);
  } catch {
    /* ignore */
  }
  return a.error ? errText(a.error) : b.error ? errText(b.error) : null;
}

/**
 * Finishes a magic-link sign-in (`/?code=…`): exchanges the PKCE code for a
 * session, strips the code from the address bar and opens the Workspace.
 */
export async function completeAuthRedirect(): Promise<void> {
  try {
    const sb = await loadSupabase();
    await sb.auth.getSession();
  } finally {
    window.history.replaceState(null, '', `${window.location.pathname}#/workspace`);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}
