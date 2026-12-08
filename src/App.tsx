import { Suspense, lazy, useEffect, useState, useCallback } from 'react';
import { Sidebar } from './ca/components/Sidebar';
import { Topbar } from './ca/components/Topbar';
import { AdSlot, loadAdScript } from './ca/components/AdSlot';
import { PrivacyPolicy, Disclaimer, AboutUs, ContactUs } from './pages/LegalPages';
import { MODULES } from './ca/data/catalog';
import { BRAND } from './ca/lib/brand';
import { NOTIFICATIONS } from './ca/data/seed';

/**
 * Commerce Helper — App shell + hash router.
 * Mounts all 24 CA/Commerce module views. The VidhiSanhita legal-app shell has
 * been superseded; its Law Library content is surfaced inside the Commerce Helper
 * via the LawLibrary module (linked, not re-hosted).
 */

// Lazy-loaded feature views (keeps the initial bundle small)
const Dashboard = lazy(() => import('./ca/components/Dashboard').then((m) => ({ default: m.Dashboard })));
const CourseView = lazy(() => import('./ca/components/CourseView').then((m) => ({ default: m.CourseView })));
const QuestionVault = lazy(() => import('./ca/components/QuestionVault').then((m) => ({ default: m.QuestionVault })));
const LawLibrary = lazy(() => import('./ca/components/LawLibrary').then((m) => ({ default: m.LawLibrary })));
const Tools = lazy(() => import('./ca/components/Tools').then((m) => ({ default: m.Tools })));
const AiTutor = lazy(() => import('./ca/components/AiTutor').then((m) => ({ default: m.AiTutor })));
const MockTests = lazy(() => import('./ca/components/MockTests').then((m) => ({ default: m.MockTests })));
const Performance = lazy(() => import('./ca/components/Performance').then((m) => ({ default: m.Performance })));
const AdminPanel = lazy(() => import('./ca/components/AdminPanel').then((m) => ({ default: m.AdminPanel })));
const AutomationDashboard = lazy(() => import('./ca/components/AutomationDashboard').then((m) => ({ default: m.AutomationDashboard })));
const ModuleRouter = lazy(() => import('./ca/components/Modules').then((m) => ({ default: m.default })));
// ── Business Law 2.0 — Bharat Business Law Academy ──
const BusinessLawHub = lazy(() => import('./ca/components/bl/BlHub').then((m) => ({ default: m.BusinessLawHub })));
const BlQuestionBank = lazy(() => import('./ca/components/bl/BlQuestionBank').then((m) => ({ default: m.BlQuestionBank })));
const BlExamSimulator = lazy(() => import('./ca/components/bl/BlQuestionBank').then((m) => ({ default: m.BlExamSimulator })));
const BlMistakeIntelligence = lazy(() => import('./ca/components/bl/BlQuestionBank').then((m) => ({ default: m.BlMistakeIntelligence })));
const BlAiTutor = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlAiTutor })));
const BlRevision = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlRevision })));
const BlDashboard = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlDashboard })));
const BlSectionMap = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlSectionMap })));
const BlLawVisualStudio = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlLawVisualStudio })));
const BlCaseLawIntel = lazy(() => import('./ca/components/bl/BlIntelligence').then((m) => ({ default: m.BlCaseLawIntel })));

type Route = string; // module id

function parseHash(): Route {
  const raw = typeof window !== 'undefined' ? window.location.hash.replace(/^#\/?/, '') : '';
  return raw || 'dashboard';
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseHash());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('ch-theme') : null;
    return saved === 'dark' || (!saved && (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches)) ? 'dark' : 'light';
  });
  const [attempt, setAttempt] = useState<'Nov 2026' | 'May 2027'>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('ch-attempt') : null;
    return saved === 'Nov 2026' ? 'Nov 2026' : 'May 2027';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onHash = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHash);
    loadAdScript();
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('ch-theme', theme);
  }, [theme]);
  useEffect(() => { window.localStorage.setItem('ch-attempt', attempt); }, [attempt]);

  const navigate = useCallback((id: string) => {
    setRoute(id);
    setSidebarOpen(false);
    window.location.hash = `/${id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Tools launcher: a module can hand a specific tool to the Tools module
  const [toolLaunch, setToolLaunch] = useState<string | null>(null);
  const openTool = useCallback((toolId: string) => {
    setToolLaunch(toolId);
    navigate('tools');
  }, [navigate]);

  const current = MODULES.find((m) => m.id === route) || MODULES[0];
  const View = viewFor(current.id);

  // Tools-launch modules take a toolLaunch prop; secondary modules route through ModuleRouter
  const toolProps = View === Tools
    ? { toolLaunch }
    : View === ModuleRouter
      ? { route: current.id, onTools: openTool }
      : { onNavigate: navigate };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Header + sidebar shell */}
      <div className="flex">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} active={route} onNavigate={navigate} />
        {/* Desktop sidebar ad slot */}
        <aside className="hidden lg:block w-60 shrink-0 px-3 py-5">
          <AdSlot slotId="SIDEBAR_SLOT_ID" placementName="CommerceHelper_Sidebar" format="sidebar" />
        </aside>
        <div className="flex-1 min-w-0 flex flex-col">
          <Topbar
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            attempt={attempt}
            onAttempt={(a) => setAttempt(a as 'Nov 2026' | 'May 2027')}
            onSearch={() => navigate('question-bank')}
            onOpenNotifications={() => navigate('exam-updates')}
            notifCount={NOTIFICATIONS.length}
            onMenu={() => setSidebarOpen(true)}
          />
          <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 px-4 py-5 sm:px-6 lg:px-8">
            <Suspense fallback={<div className="flex h-64 items-center justify-center text-sm text-[var(--text-muted)]">Loading module…</div>}>
              <div key={current.id} className="animate-[fadeIn_.3s_ease]">
                {View && <View {...(toolProps as any)} />}
              </div>
            </Suspense>
          </main>
        </div>
      </div>

      {/* Banner ad above footer */}
      <div className="px-4 sm:px-6 lg:px-8">
        <AdSlot slotId="FOOTER_SLOT_ID" placementName="CommerceHelper_Footer" format="banner" />
      </div>

      <footer className="border-t border-[var(--border-subtle)] px-6 py-4 text-center text-[11px] text-[var(--text-muted)]">
        <strong className="text-[var(--accent)]">{BRAND.name}</strong> — {BRAND.subtitle} · {BRAND.tagline}<br />
        Educational reference only — always confirm with the latest ICAI study material & applicable Finance Act. · © {new Date().getFullYear()}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <button onClick={() => navigate('privacy-policy')} className="hover:text-[var(--accent)]">Privacy Policy</button>
          <button onClick={() => navigate('disclaimer')} className="hover:text-[var(--accent)]">Disclaimer</button>
          <button onClick={() => navigate('about')} className="hover:text-[var(--accent)]">About</button>
          <button onClick={() => navigate('contact')} className="hover:text-[var(--accent)]">Contact</button>
        </div>
      </footer>
    </div>
  );
}

function viewFor(id: string) {
  switch (id) {
    case 'dashboard': return Dashboard;
    case 'foundation':
    case 'intermediate':
    case 'final': return CourseView;
    case 'question-bank': return QuestionVault;
    case 'law-library': return LawLibrary;
    case 'tools': return Tools;
    case 'ai-tutor': return AiTutor;
    case 'mock-tests': return MockTests;
    case 'performance': return Performance;
    case 'automation': return AutomationDashboard;
    case 'admin': return AdminPanel;
    // ── Business Law 2.0 — Bharat Business Law Academy ──
    case 'bl-dashboard': return BlDashboard;
    case 'bl-hub': return BusinessLawHub;
    case 'bl-questions': return BlQuestionBank;
    case 'bl-exam': return BlExamSimulator;
    case 'bl-ai': return BlAiTutor;
    case 'bl-revision': return BlRevision;
    case 'bl-mistakes': return BlMistakeIntelligence;
    case 'bl-section-map': return BlSectionMap;
    case 'bl-caselaws': return BlCaseLawIntel;
    case 'bl-visuals': return BlLawVisualStudio;
    // Legal / AdSense compliance pages
    case 'privacy-policy': return PrivacyPolicy;
    case 'disclaimer': return Disclaimer;
    case 'about': return AboutUs;
    case 'contact': return ContactUs;
    // All secondary modules render via the single ModuleRouter
    case 'study':
    case 'notes':
    case 'previous-papers':
    case 'rtp':
    case 'mtp':
    case 'mcq':
    case 'revision':
    case 'exam-updates':
    case 'community':
    case 'tax-library':
    case 'accounts':
    case 'audit':
      return ModuleRouter;
    default: return Dashboard;
  }
}
