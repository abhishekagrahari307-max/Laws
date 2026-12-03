import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Cloud, CloudOff, KeyRound, Loader2, LogOut, Mail, RefreshCw, ShieldCheck, Trash2 } from 'lucide-react';
import { useStudyContext } from '../context/StudyContext';
import { LanguageMode } from '../types/legal';
import { CLOUD_AUTH_STORAGE_KEY } from '../lib/supabaseConfig';
import { CloudStudyState } from '../utils/cloudSyncMerge';
import { loadRecentSearches, replaceRecentSearches } from '../utils/recentSearches';
import { BTN_CLS, BTN_PRIMARY, formatWhen, INPUT_CLS, makeTx } from './draftStudio/StudioShared';

type CloudModule = typeof import('../lib/cloudSync');

const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

function hasStoredSession(): boolean {
  try {
    return !!localStorage.getItem(CLOUD_AUTH_STORAGE_KEY);
  } catch {
    return false;
  }
}

/**
 * Optional Cloud Sync: sign in to back up VidhiDraft documents and study data
 * (bookmarks, notes, progress, planner, recent searches) to your own private
 * cloud space. The app stays fully usable offline and signed-out.
 */
export const CloudSyncPanel: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const tx = makeTx(lang);
  const study = useStudyContext();
  const [mod, setMod] = useState<CloudModule | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(hasStoredSession());
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err' | 'info'; text: string } | null>(null);
  const [lastSync, setLastSync] = useState<string | null>(null);
  const autoSynced = useRef(false);
  const subscribed = useRef<(() => void) | null>(null);
  const studyRef = useRef(study);
  studyRef.current = study;

  useEffect(
    () => () => {
      subscribed.current?.();
      subscribed.current = null;
    },
    []
  );

  const ensureModule = useCallback(async (): Promise<CloudModule> => {
    if (mod) return mod;
    const m = await import('../lib/cloudSync');
    setMod(m);
    return m;
  }, [mod]);

  // Restore an existing session (only loads the SDK when the user signed in before).
  useEffect(() => {
    if (!hasStoredSession()) return;
    let alive = true;
    (async () => {
      try {
        const m = await ensureModule();
        const sb = await m.loadSupabase();
        const { data } = await sb.auth.getSession();
        if (!alive) return;
        setSession(data.session);
        if (data.session) setLastSync(m.lastSyncAt(data.session.user.id));
        if (!subscribed.current) {
          const sub = sb.auth.onAuthStateChange((_e, s) => setSession(s));
          subscribed.current = () => sub.data.subscription.unsubscribe();
        }
      } catch {
        if (alive) setMsg({ kind: 'err', text: tx('Cloud unavailable — working offline.', 'क्लाउड उपलब्ध नहीं — ऑफ़लाइन काम जारी।') });
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentState = (): CloudStudyState => {
    const s = studyRef.current;
    return {
      bookmarks: s.bookmarks,
      studiedIds: s.studiedIds,
      masteredFlashcards: s.masteredFlashcards,
      wrongMcqIds: s.wrongMcqIds,
      bestQuizScore: s.bestQuizScore,
      notes: s.notes,
      revisionPlan: s.revisionPlan,
      recentSearches: loadRecentSearches(),
    };
  };

  const applyState = (st: CloudStudyState) => {
    const s = studyRef.current;
    s.restoreBackup({
      version: '2.0',
      exportedAt: new Date().toISOString(),
      lang: s.lang,
      theme: s.theme,
      bookmarks: st.bookmarks,
      studiedIds: st.studiedIds,
      masteredFlashcards: st.masteredFlashcards,
      wrongMcqIds: st.wrongMcqIds,
      bestQuizScore: st.bestQuizScore,
      notes: st.notes,
      revisionPlan: st.revisionPlan,
    });
    replaceRecentSearches(st.recentSearches);
  };

  const syncNow = useCallback(
    async (s: Session) => {
      setBusy(true);
      setMsg({ kind: 'info', text: tx('Syncing…', 'सिंक हो रहा है…') });
      try {
        const m = await ensureModule();
        const r = await m.runCloudSync(s, currentState(), applyState);
        if (r.errors.includes('offline')) {
          setMsg({ kind: 'err', text: tx('You are offline — will sync when back online.', 'आप ऑफ़लाइन हैं — ऑनलाइन होने पर सिंक करें।') });
        } else if (r.errors.length) {
          setMsg({ kind: 'err', text: `${tx('Partly synced', 'आंशिक सिंक')}: ${r.errors.slice(0, 2).join(' · ')}` });
        } else {
          setLastSync(r.at);
          setMsg({
            kind: 'ok',
            text: tx(
              `Synced ✓ — ${r.docsUploaded} draft(s) up, ${r.docsDownloaded} down${r.docsDeleted ? `, ${r.docsDeleted} removed` : ''}; study data: ${r.state}.`,
              `सिंक पूर्ण ✓ — ${r.docsUploaded} ड्राफ़्ट अपलोड, ${r.docsDownloaded} डाउनलोड; अध्ययन डेटा: ${r.state}।`
            ),
          });
        }
      } catch {
        setMsg({ kind: 'err', text: tx('Sync failed — your data is still safe on this device.', 'सिंक विफल — आपका डेटा इस डिवाइस पर सुरक्षित है।') });
      } finally {
        setBusy(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [ensureModule, lang]
  );

  // Auto-sync once per visit after sign-in / session restore.
  useEffect(() => {
    if (session && !autoSynced.current) {
      autoSynced.current = true;
      void syncNow(session);
    }
    if (!session) autoSynced.current = false;
  }, [session, syncNow]);

  const validEmail = EMAIL_RE.test(email.trim());

  const withAuth = async (fn: (m: CloudModule) => Promise<string | null>, okText: string) => {
    if (!validEmail) {
      setMsg({ kind: 'err', text: tx('Enter a valid e-mail address.', 'मान्य ई-मेल दर्ज करें।') });
      return;
    }
    setBusy(true);
    try {
      const m = await ensureModule();
      const err = await fn(m);
      if (err) {
        setMsg({ kind: 'err', text: err });
        return;
      }
      const sb = await m.loadSupabase();
      const { data } = await sb.auth.getSession();
      setSession(data.session);
      if (!subscribed.current) {
        const sub = sb.auth.onAuthStateChange((_e, s) => setSession(s));
        subscribed.current = () => sub.data.subscription.unsubscribe();
      }
      setMsg({ kind: 'ok', text: okText });
      setPassword('');
    } catch {
      setMsg({ kind: 'err', text: tx('Cannot reach the cloud — check your connection.', 'क्लाउड से संपर्क नहीं हो सका — इंटरनेट जाँचें।') });
    } finally {
      setBusy(false);
    }
  };

  const signOut = async () => {
    setBusy(true);
    try {
      const m = await ensureModule();
      await m.signOutCloud();
    } finally {
      setSession(null);
      setLastSync(null);
      setBusy(false);
      setMsg({ kind: 'info', text: tx('Signed out. Local data kept on this device.', 'साइन-आउट हुआ। स्थानीय डेटा इस डिवाइस पर सुरक्षित है।') });
    }
  };

  const deleteCloud = async () => {
    if (!window.confirm(tx('Delete your cloud copy? Data on this device is not affected.', 'क्लाउड कॉपी हटाएँ? इस डिवाइस का डेटा नहीं हटेगा।'))) return;
    setBusy(true);
    try {
      const m = await ensureModule();
      const err = await m.deleteCloudData();
      setLastSync(null);
      setMsg(err ? { kind: 'err', text: err } : { kind: 'ok', text: tx('Cloud copy deleted.', 'क्लाउड कॉपी हटा दी गई।') });
    } finally {
      setBusy(false);
    }
  };

  const msgCls =
    msg?.kind === 'err' ? 'text-rose-400' : msg?.kind === 'ok' ? 'text-emerald-400' : 'text-[var(--text-secondary)]';

  return (
    <section className="glass-card rounded-2xl p-5 space-y-3" aria-labelledby="cloud-sync-title" data-testid="cloud-sync-panel">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id="cloud-sync-title" className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2">
          {session ? <Cloud className="w-5 h-5 text-[var(--accent-teal)]" /> : <CloudOff className="w-5 h-5 text-[var(--text-secondary)]" />}
          {tx('Cloud Sync (optional)', 'क्लाउड सिंक (वैकल्पिक)')}
        </h3>
        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          {tx('Private to your account (RLS)', 'केवल आपके खाते के लिए निजी (RLS)')}
        </span>
      </div>

      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
        {tx(
          'Sign in to back up your VidhiDraft documents, bookmarks, notes, progress and planner, and use them on other devices. Without signing in everything keeps working offline on this device.',
          'साइन-इन करके अपने VidhiDraft दस्तावेज़, बुकमार्क, नोट्स, प्रगति व प्लानर का बैकअप लें और दूसरे डिवाइस पर उपयोग करें। साइन-इन के बिना सब कुछ इस डिवाइस पर ऑफ़लाइन चलता रहेगा।'
        )}
      </p>

      {loading ? (
        <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Loader2 className="w-4 h-4 animate-spin" /> {tx('Checking sign-in…', 'साइन-इन जाँच…')}
        </div>
      ) : session ? (
        <div className="space-y-3">
          <div className="text-xs text-[var(--text-primary)]">
            {tx('Signed in as', 'साइन-इन')}: <strong>{session.user.email}</strong>
            <span className="text-[var(--text-secondary)]">
              {' · '}
              {lastSync ? `${tx('Last sync', 'पिछला सिंक')}: ${formatWhen(lastSync, lang)}` : tx('Not synced yet', 'अभी सिंक नहीं हुआ')}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={BTN_PRIMARY} disabled={busy} onClick={() => void syncNow(session)}>
              {busy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
              {tx('Sync now', 'अभी सिंक करें')}
            </button>
            <button type="button" className={BTN_CLS} disabled={busy} onClick={() => void signOut()}>
              <LogOut className="w-3.5 h-3.5" /> {tx('Sign out', 'साइन-आउट')}
            </button>
            <button type="button" className={BTN_CLS} disabled={busy} onClick={() => void deleteCloud()}>
              <Trash2 className="w-3.5 h-3.5 text-rose-400" /> {tx('Delete cloud copy', 'क्लाउड कॉपी हटाएँ')}
            </button>
          </div>
        </div>
      ) : (
        <form
          className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]"
          onSubmit={(e) => {
            e.preventDefault();
            void withAuth((m) => m.signInWithPassword(email.trim(), password), tx('Signed in ✓', 'साइन-इन सफल ✓'));
          }}
        >
          <label className="sr-only" htmlFor="cloud-email">E-mail</label>
          <input
            id="cloud-email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder={tx('E-mail', 'ई-मेल')}
            className={INPUT_CLS}
            value={email}
            maxLength={254}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="sr-only" htmlFor="cloud-password">Password</label>
          <input
            id="cloud-password"
            type="password"
            autoComplete="current-password"
            placeholder={tx('Password (min 8)', 'पासवर्ड (कम से कम 8)')}
            className={INPUT_CLS}
            value={password}
            maxLength={72}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className={BTN_PRIMARY} disabled={busy || !validEmail || password.length < 8}>
            <KeyRound className="w-3.5 h-3.5" /> {tx('Sign in', 'साइन-इन')}
          </button>
          <div className="sm:col-span-3 flex flex-wrap gap-2">
            <button
              type="button"
              className={BTN_CLS}
              disabled={busy || !validEmail || password.length < 8}
              onClick={() =>
                void withAuth((m) => m.signUpWithPassword(email.trim(), password), tx('Account created & signed in ✓', 'खाता बना व साइन-इन ✓'))
              }
            >
              {tx('Create account', 'नया खाता बनाएँ')}
            </button>
            <button
              type="button"
              className={BTN_CLS}
              disabled={busy || !validEmail}
              onClick={() =>
                void withAuth(
                  (m) => m.sendMagicLink(email.trim()),
                  tx('Check your inbox for the sign-in link (it may take a minute).', 'साइन-इन लिंक के लिए अपना ई-मेल देखें (एक मिनट लग सकता है)।')
                )
              }
            >
              <Mail className="w-3.5 h-3.5" /> {tx('E-mail me a sign-in link', 'ई-मेल पर साइन-इन लिंक भेजें')}
            </button>
          </div>
        </form>
      )}

      {msg && (
        <p role="status" aria-live="polite" className={`text-xs font-mono-code ${msgCls}`}>
          {msg.text}
        </p>
      )}
    </section>
  );
};

export default CloudSyncPanel;
