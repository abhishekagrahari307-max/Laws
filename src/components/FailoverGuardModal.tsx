import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ExternalLink,
  GitBranch,
  RefreshCw,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { LanguageMode } from '../types/legal';
import {
  FailoverEventDetail,
  GITHUB_PAGES_MIRROR,
  GITHUB_REPO_FALLBACK,
  HealthStatusSnapshot,
  checkVercelHealth,
  detectHostKind,
  dispatchFailoverRedirect,
  resolveBestGitHubDestination,
} from '../utils/failoverSystem';

interface FailoverGuardProps {
  lang: LanguageMode;
}

export const FailoverStatusControl: React.FC<FailoverGuardProps> = ({ lang }) => {
  const [panelOpen, setPanelOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<HealthStatusSnapshot>({
    hostKind: detectHostKind(),
    healthy: true,
    latencyMs: 42,
    reason: 'healthy',
    lastCheckedAt: 'Just now',
  });
  const [activeFailover, setActiveFailover] = useState<FailoverEventDetail | null>(null);
  const [countdown, setCountdown] = useState<number>(4);
  const [resolvedUrl, setResolvedUrl] = useState<string>(GITHUB_REPO_FALLBACK);
  const [resolvedType, setResolvedType] = useState<'github-pages' | 'github-repo'>('github-repo');
  const consecutiveFailuresRef = useRef(0);

  // Resolve best live GitHub destination upfront and on failover
  useEffect(() => {
    resolveBestGitHubDestination('health-init').then((res) => {
      setResolvedUrl(res.url);
      setResolvedType(res.targetType);
    });
  }, []);

  // Listen for global failover events (from chunk error, pre-boot, health check, or test button)
  useEffect(() => {
    const onFailover = (e: Event) => {
      const custom = e as CustomEvent<FailoverEventDetail>;
      if (!custom.detail) return;
      setActiveFailover(custom.detail);
      setCountdown(custom.detail.autoRedirectSeconds || 4);
      resolveBestGitHubDestination(custom.detail.reason).then((res) => {
        setResolvedUrl(res.url);
        setResolvedType(res.targetType);
      });
    };

    window.addEventListener('vidhisanhita:failover', onFailover);
    return () => window.removeEventListener('vidhisanhita:failover', onFailover);
  }, []);

  // Check URL query param `?simulate_failover=1` for instant verification
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('simulate_failover') === '1') {
      dispatchFailoverRedirect({
        reason: 'simulated_test',
        messageEn:
          'High Traffic / Server Overload Detected on Vercel! Automatically redirecting you to GitHub Backup Server...',
        messageHi:
          'Vercel पर अत्यधिक यूज़र्स / सर्वर समस्या का पता चला है! आपको स्वतः सुरक्षित GitHub सर्वर पर भेजा जा रहा है...',
        autoRedirectSeconds: 5,
      });
    }
  }, []);

  // Background Health & Surge Monitor (runs automatically on Vercel & updates badge everywhere)
  useEffect(() => {
    let mounted = true;

    const runProbe = async () => {
      const res = await checkVercelHealth(false);
      if (!mounted) return;
      setSnapshot(res);

      if (!res.healthy && res.hostKind === 'vercel') {
        consecutiveFailuresRef.current += 1;
        // Immediate redirect on HTTP 429 (High Traffic Surge) or 2 consecutive 5xx/timeout errors
        if (res.reason === 'high_traffic_429' || consecutiveFailuresRef.current >= 2) {
          dispatchFailoverRedirect({
            reason:
              res.reason === 'high_traffic_429'
                ? 'high_traffic_429'
                : res.reason.startsWith('vercel_server')
                ? 'vercel_server_5xx'
                : 'high_latency_timeout',
            messageEn:
              res.reason === 'high_traffic_429'
                ? 'High user traffic detected on Vercel! Auto-redirecting to GitHub Mirror...'
                : 'Vercel server issue or slow response detected! Auto-redirecting to GitHub...',
            messageHi:
              res.reason === 'high_traffic_429'
                ? 'Vercel पर यूज़र्स का ट्रैफिक अधिक हो गया है! आपको स्वतः GitHub पर रीडायरेक्ट किया जा रहा है...'
                : 'Vercel सर्वर में समस्या या धीमा रिस्पॉन्स मिला है! आपको स्वतः GitHub पर भेजा जा रहा है...',
            autoRedirectSeconds: 4,
          });
        }
      } else {
        consecutiveFailuresRef.current = 0;
      }
    };

    runProbe();
    const interval = window.setInterval(runProbe, 30_000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, []);

  // Countdown & Automatic Redirect Execution
  useEffect(() => {
    if (!activeFailover) return;
    if (countdown <= 0) {
      window.location.replace(resolvedUrl);
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [activeFailover, countdown, resolvedUrl]);

  const handleTriggerSimulation = async () => {
    setPanelOpen(false);
    const sim = await checkVercelHealth(true);
    setSnapshot(sim);
    dispatchFailoverRedirect({
      reason: 'simulated_test',
      messageEn:
        'High User Load / Vercel Server Overload Simulated! Redirecting automatically to GitHub...',
      messageHi:
        'Vercel हाई-ट्रैफिक / सर्वर समस्या सिमुलेशन सक्रिय! आपको स्वतः GitHub पर रीडायरेक्ट किया जा रहा है...',
      autoRedirectSeconds: 5,
    });
  };

  const handleDirectGitHubSwitch = async () => {
    const best = await resolveBestGitHubDestination('manual-switch');
    window.location.href = best.url;
  };

  return (
    <>
      {/* Navbar Compact Auto-Failover Shield Pill */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          title="Vercel → GitHub Auto-Failover & High-Traffic Guard"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-2.5 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] bg-[var(--bg-input)] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              snapshot.healthy ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400 animate-ping'
            }`}
          />
          <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0" />
          <span className="hidden xl:inline font-mono-code text-[11px]">
            {snapshot.hostKind === 'github'
              ? 'GitHub Mirror'
              : `Failover Ready · ${snapshot.latencyMs}ms`}
          </span>
        </button>

        {/* Status & Manual Control Popover (Mobile-safe centered sheet, Desktop right-aligned) */}
        {panelOpen && (
          <div className="fixed left-3 right-3 top-[6.25rem] sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 rounded-2xl glass-card border border-[var(--border-strong)] shadow-2xl p-4 z-50 space-y-3 text-left">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-[var(--accent-teal)]" />
                <span className="font-bold text-xs sm:text-sm text-[var(--text-primary)]">
                  {lang === 'hi'
                    ? 'Vercel → GitHub ऑटो-रीडायरेक्ट सुरक्षा'
                    : 'Vercel → GitHub Auto-Failover System'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Active Server:</span>
                <span className="font-mono-code font-bold text-[var(--accent-teal)] uppercase">
                  {snapshot.hostKind} ({snapshot.healthy ? 'ONLINE' : 'OVERLOADED'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Health Latency:</span>
                <span className="font-mono-code text-[var(--text-primary)]">
                  {snapshot.latencyMs} ms · Checked {snapshot.lastCheckedAt}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-muted)]">Backup Target:</span>
                <span className="font-mono-code text-[var(--accent-gold)]">
                  {resolvedType === 'github-pages' ? 'GitHub Pages Live' : 'GitHub Repo Live'}
                </span>
              </div>
            </div>

            <p className="font-hindi text-[11px] text-[var(--text-secondary)] leading-relaxed">
              {lang === 'hi'
                ? 'यदि Vercel पर यूज़र्स बहुत अधिक हो जाएँ (HTTP 429), सर्वर डाउन हो (500/502/503/504), या मॉड्यूल लोड रुके — यह सिस्टम यूज़र को अपने-आप GitHub पर रीडायरेक्ट कर देता है।'
                : 'Automatically redirects visitors from Vercel to GitHub whenever high user surge (HTTP 429), server outage (5xx), boot hang, or chunk failure occurs.'}
            </p>

            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="button"
                onClick={handleDirectGitHubSwitch}
                className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs font-bold cursor-pointer"
              >
                <GitBranch className="w-3.5 h-3.5" />
                <span>
                  {lang === 'hi'
                    ? 'अभी GitHub सर्वर पर जाएँ (Switch Now)'
                    : 'Switch to GitHub Mirror Now'}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={handleTriggerSimulation}
                className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/40 text-[var(--accent-gold)] text-xs font-bold cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>
                  {lang === 'hi'
                    ? 'हाई-ट्रैफिक ऑटो-रीडायरेक्ट टेस्ट करें (5s)'
                    : 'Test High-Traffic Auto-Redirect (5s)'}
                </span>
              </button>
            </div>

            <div className="text-[10px] font-mono-code text-[var(--text-muted)] truncate">
              Mirror: {resolvedType === 'github-pages' ? GITHUB_PAGES_MIRROR : GITHUB_REPO_FALLBACK}
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Auto-Redirect Countdown Modal when Surge / Server Problem Occurs */}
      {activeFailover && (
        <div className="fixed inset-0 z-[100] bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl max-w-lg w-full p-6 sm:p-8 border-2 border-[var(--accent-gold)] shadow-2xl space-y-5 text-center">
            <div className="w-14 h-14 rounded-2xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <span className="font-mono-code text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 font-bold">
                Auto-Failover Protection Active · {activeFailover.reason}
              </span>
              <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] pt-1">
                {lang === 'hi'
                  ? 'Vercel व्यस्त है — GitHub पर रीडायरेक्ट हो रहा है'
                  : 'Vercel Busy / Overload — Redirecting to GitHub'}
              </h2>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'hi' ? activeFailover.messageHi : activeFailover.messageEn}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-2">
              <div className="flex items-center justify-center gap-2 font-mono-code text-2xl font-extrabold text-[var(--accent-teal)]">
                <RefreshCw className="w-5 h-5 animate-spin" />
                <span>Redirecting in {countdown}s...</span>
              </div>
              <div className="text-[11px] font-mono-code text-[var(--text-muted)] break-all">
                Target: {resolvedUrl}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
              <a
                href={resolvedUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs sm:text-sm font-bold shadow-lg"
              >
                <GitBranch className="w-4 h-4" />
                <span>
                  {lang === 'hi' ? 'तुरंत GitHub खोलें →' : 'Redirect to GitHub Now →'}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setActiveFailover(null)}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <span>
                  {lang === 'hi'
                    ? 'यहीं ऑफलाइन कैश में रहें (Cancel)'
                    : 'Stay Here in Offline Mode (Cancel)'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
