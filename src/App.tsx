import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LandingView } from './components/LandingView';
import { MobileBottomNav, VidhiAiFab } from './components/MobileNav';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { useStudyContext } from './context/StudyContext';
import { buildErrorReportUrl, CATALOG_COUNTS } from './data/catalogMeta';
import { NavTarget } from './data/navigation';
import { BHARAT_GST_BILLING } from './data/relatedApps';
import { CONTENT_LAST_REVIEWED, formatReviewedDate, SITE_INFO_LINKS, SITE_TAGLINE } from './data/siteMeta';
import { hasAdSlot, loadAdsenseScript, viewAllowsAds } from './lib/ads';
import { useScrollProgress, useScrollReveal } from './hooks/useEffects';
import { AppView, CitizenHubTab, DraftTemplateId, StatuteId } from './types/legal';
import { buildHashRoute, parseHashRoute, syncDocumentMeta } from './utils/router';

// Lazy-loaded feature views & search modal (keeps initial landing bundle ultra-fast)
const GlobalSearchModal = lazy(() =>
  import('./components/GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);
const AiAssistantView = lazy(() =>
  import('./components/AiAssistantView').then((m) => ({ default: m.AiAssistantView }))
);
const SmartStudyView = lazy(() =>
  import('./components/SmartStudyView').then((m) => ({ default: m.SmartStudyView }))
);
const RailwayParivahanView = lazy(() =>
  import('./components/RailwayParivahanView').then((m) => ({ default: m.RailwayParivahanView }))
);
const CitizenGovHubView = lazy(() =>
  import('./components/CitizenGovHubView').then((m) => ({ default: m.CitizenGovHubView }))
);
const LegalDraftGeneratorView = lazy(() =>
  import('./components/LegalDraftGeneratorView').then((m) => ({
    default: m.LegalDraftGeneratorView,
  }))
);
const JudiciaryExplorerView = lazy(() =>
  import('./components/JudiciaryExplorerView').then((m) => ({ default: m.JudiciaryExplorerView }))
);
const DraftStudioView = lazy(() =>
  import('./components/draftStudio/DraftStudioView').then((m) => ({ default: m.DraftStudioView }))
);
const StatuteReaderView = lazy(() =>
  import('./components/StatuteReaderView').then((m) => ({ default: m.StatuteReaderView }))
);
const CriminalMapperView = lazy(() =>
  import('./components/CriminalMapperView').then((m) => ({ default: m.CriminalMapperView }))
);
const ConstitutionExplorerView = lazy(() =>
  import('./components/ConstitutionExplorerView').then((m) => ({
    default: m.ConstitutionExplorerView,
  }))
);
const CaseLawsView = lazy(() =>
  import('./components/CaseLawsView').then((m) => ({ default: m.CaseLawsView }))
);
const ComparisonsView = lazy(() =>
  import('./components/ComparisonsView').then((m) => ({ default: m.ComparisonsView }))
);
const LegalDictionaryView = lazy(() =>
  import('./components/LegalDictionaryView').then((m) => ({ default: m.LegalDictionaryView }))
);
const MaximsView = lazy(() =>
  import('./components/MaximsView').then((m) => ({ default: m.MaximsView }))
);
const FlashcardsView = lazy(() =>
  import('./components/FlashcardsView').then((m) => ({ default: m.FlashcardsView }))
);
const McqQuizView = lazy(() =>
  import('./components/McqQuizView').then((m) => ({ default: m.McqQuizView }))
);
const WorkspaceView = lazy(() =>
  import('./components/WorkspaceView').then((m) => ({ default: m.WorkspaceView }))
);

export function App() {
  const initialRoute = parseHashRoute(typeof window !== 'undefined' ? window.location.hash : '');
  const [currentView, setCurrentView] = useState<AppView>(initialRoute.view);
  const [selectedStatute, setSelectedStatute] = useState<StatuteId | 'all'>(initialRoute.statute);
  const [highlightedProvisionId, setHighlightedProvisionId] = useState<string | null>(
    initialRoute.provisionId
  );
  const [activeDraftTemplate, setActiveDraftTemplate] = useState<DraftTemplateId | undefined>(
    initialRoute.draftTemplate
  );
  const [hubSection, setHubSection] = useState<CitizenHubTab | undefined>(initialRoute.section);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchSeed, setSearchSeed] = useState('');
  const openSearch = useCallback((query?: string) => {
    setSearchSeed(typeof query === 'string' ? query : '');
    setSearchOpen(true);
  }, []);

  const {
    lang,
    setLang,
    userMode,
    setUserMode,
    theme,
    toggleTheme,
    bookmarks,
    toggleBookmark,
    studiedIds,
    toggleStudied,
    notes,
    saveNote,
    masteredFlashcards,
    toggleMasteredFlashcard,
    bestQuizScore,
    setBestQuizScore,
    wrongMcqIds,
    recordWrongMcq,
    resolveWrongMcq,
    revisionPlan,
    setRevisionPlan,
    restoreBackup,
  } = useStudyContext();

  const scrollProgress = useScrollProgress();
  useScrollReveal(`${currentView}-${selectedStatute}-${lang}-${userMode}`);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Sync route state with URL hash (supports Refresh, Back/Forward & Deep Links)
  useEffect(() => {
    syncDocumentMeta({
      view: currentView,
      statute: selectedStatute,
      provisionId: highlightedProvisionId,
      draftTemplate: activeDraftTemplate,
      section: hubSection,
    });
  }, [currentView, selectedStatute, highlightedProvisionId, activeDraftTemplate, hubSection]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute(window.location.hash);
      setCurrentView(parsed.view);
      setSelectedStatute(parsed.statute);
      setHighlightedProvisionId(parsed.provisionId);
      setActiveDraftTemplate(parsed.draftTemplate);
      setHubSection(parsed.section);
      setMobileMenuOpen(false);
      if (parsed.provisionId) {
        setTimeout(() => {
          const el = document.getElementById(parsed.provisionId!);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 220);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    if (initialRoute.provisionId) {
      setTimeout(() => {
        const el = document.getElementById(initialRoute.provisionId!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 300);
    }
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchSeed('');
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const showAdRail = currentView !== 'landing' && viewAllowsAds(currentView) && hasAdSlot('sidebar');

  // Google AdSense: loads only when VITE_ADSENSE_CLIENT is configured (see src/lib/ads.ts).
  useEffect(() => {
    loadAdsenseScript();
  }, []);

  const pushRoute = useCallback(
    (
      view: AppView,
      statute: StatuteId | 'all',
      provisionId?: string | null,
      draftTemplate?: DraftTemplateId,
      section?: CitizenHubTab
    ) => {
      const targetHash = buildHashRoute(view, statute, provisionId, draftTemplate, section);
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    },
    []
  );

  const handleNavigate = useCallback(
    (
      view: AppView,
      statute?: StatuteId | 'all',
      draftTemplate?: DraftTemplateId,
      section?: CitizenHubTab
    ) => {
      const nextStatute = statute !== undefined ? statute : selectedStatute;
      setCurrentView(view);
      setHubSection(view === 'citizen-gov-hub' ? section : undefined);
      setMobileMenuOpen(false);
      if (statute !== undefined) {
        setSelectedStatute(statute);
      }
      if (draftTemplate !== undefined) {
        setActiveDraftTemplate(draftTemplate);
      }
      setHighlightedProvisionId(null);
      pushRoute(view, view === 'reader' ? nextStatute : 'all', null, draftTemplate, section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushRoute, selectedStatute]
  );

  /** 3.0 navigation entry point (mega menu, bottom bar, Get Started, FAB). */
  const navigateTo = useCallback(
    (target: NavTarget) =>
      handleNavigate(target.view, target.statute, target.draftTemplate, target.section),
    [handleNavigate]
  );

  const handleHubTabChange = useCallback((tab: CitizenHubTab) => {
    setHubSection(tab);
    const targetHash = buildHashRoute('citizen-gov-hub', 'all', null, undefined, tab);
    if (window.location.hash !== targetHash) window.history.replaceState(null, '', targetHash);
  }, []);

  const handleSelectStatute = useCallback(
    (statute: StatuteId | 'all') => {
      setSelectedStatute(statute);
      setHighlightedProvisionId(null);
      pushRoute('reader', statute, null);
    },
    [pushRoute]
  );

  const handleJumpToProvision = useCallback(
    (statuteId: StatuteId, provisionId: string) => {
      setCurrentView('reader');
      setSelectedStatute(statuteId);
      setHighlightedProvisionId(provisionId);
      pushRoute('reader', statuteId, provisionId);
      setTimeout(() => {
        const el = document.getElementById(provisionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
    },
    [pushRoute]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* Keyboard Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-[var(--accent-teal-strong)] focus:text-[var(--text-on-accent)] focus:font-bold focus:text-xs"
      >
        Skip to main content
      </a>

      <Navbar
        scrollProgress={scrollProgress}
        lang={lang}
        onChangeLang={setLang}
        userMode={userMode}
        onUserModeChange={setUserMode}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => openSearch()}
        bookmarksCount={bookmarks.length}
        currentView={currentView}
        currentSection={hubSection}
        currentStatute={selectedStatute}
        onNavigateTo={navigateTo}
      />

      <div className="flex flex-1 max-w-[1640px] w-full mx-auto">
        <Sidebar
          currentView={currentView}
          selectedStatute={selectedStatute}
          lang={lang}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={handleNavigate}
          studiedIds={studiedIds}
        />

        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 min-w-0 w-full max-w-full overflow-x-clip px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6 pb-bottom-nav focus:outline-none"
        >
          <ErrorBoundary>
            <Suspense
              fallback={
                <div className="glass-card rounded-3xl p-10 text-center text-sm font-mono-code text-[var(--accent-teal)]">
                  Loading Legal Module...
                </div>
              }
            >
              {currentView === 'landing' && (
                <LandingView
                  lang={lang}
                  userMode={userMode}
                  onNavigate={handleNavigate}
                  onOpenSearch={openSearch}
                  studiedIds={studiedIds}
                  masteredFlashcards={masteredFlashcards}
                  bookmarksCount={bookmarks.length}
                />
              )}

              {currentView === 'ai-assistant' && <AiAssistantView lang={lang} />}
              {currentView === 'smart-study' && <SmartStudyView lang={lang} />}
              {currentView === 'railway-parivahan' && (
                <RailwayParivahanView lang={lang} onNavigate={handleNavigate} />
              )}
              {currentView === 'citizen-gov-hub' && (
                <CitizenGovHubView
                  lang={lang}
                  onNavigate={handleNavigate}
                  initialTab={hubSection}
                  onTabChange={handleHubTabChange}
                />
              )}
              {currentView === 'judiciary' && <JudiciaryExplorerView lang={lang} onNavigate={handleNavigate} />}
              {currentView === 'draft-studio' && <DraftStudioView lang={lang} onNavigate={handleNavigate} />}
              {currentView === 'drafts' && (
                <LegalDraftGeneratorView lang={lang} initialTemplate={activeDraftTemplate} />
              )}

              {currentView === 'reader' && (
                <StatuteReaderView
                  lang={lang}
                  selectedStatute={selectedStatute}
                  onSelectStatute={handleSelectStatute}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmark}
                  studiedIds={studiedIds}
                  onToggleStudied={toggleStudied}
                  notes={notes}
                  onSaveNote={saveNote}
                  highlightedProvisionId={highlightedProvisionId}
                />
              )}

              {currentView === 'mapper' && (
                <CriminalMapperView lang={lang} onNavigate={handleNavigate} />
              )}
              {currentView === 'constitution-explorer' && (
                <ConstitutionExplorerView lang={lang} onNavigate={handleNavigate} />
              )}
              {currentView === 'cases' && (
                <CaseLawsView lang={lang} onNavigate={handleNavigate} />
              )}
              {currentView === 'comparisons' && <ComparisonsView lang={lang} />}
              {currentView === 'dictionary' && <LegalDictionaryView lang={lang} />}
              {currentView === 'maxims' && <MaximsView lang={lang} />}

              {currentView === 'flashcards' && (
                <FlashcardsView
                  lang={lang}
                  masteredIds={masteredFlashcards}
                  onToggleMastered={toggleMasteredFlashcard}
                  onJumpToProvision={handleJumpToProvision}
                />
              )}

              {currentView === 'mcq' && (
                <McqQuizView
                  lang={lang}
                  bestScorePct={bestQuizScore}
                  onUpdateBestScore={setBestQuizScore}
                  wrongMcqIds={wrongMcqIds}
                  onRecordWrongMcq={recordWrongMcq}
                  onResolveWrongMcq={resolveWrongMcq}
                />
              )}

              {currentView === 'workspace' && (
                <WorkspaceView
                  lang={lang}
                  theme={theme}
                  bookmarks={bookmarks}
                  onToggleBookmark={toggleBookmark}
                  studiedIds={studiedIds}
                  masteredCardIds={masteredFlashcards}
                  bestQuizScore={bestQuizScore}
                  wrongMcqIds={wrongMcqIds}
                  notes={notes}
                  onSaveNote={saveNote}
                  revisionPlan={revisionPlan}
                  onUpdateRevisionPlan={setRevisionPlan}
                  onRestoreBackup={restoreBackup}
                  onJumpToProvision={handleJumpToProvision}
                />
              )}
            </Suspense>
          </ErrorBoundary>

          {currentView !== 'landing' && viewAllowsAds(currentView) && <AdSlot key={currentView} placement="content" lang={lang} />}

          {/* 3.0 footer: brand, explore, verify & policies — with statutory disclaimer */}
          <footer className="mt-10 pt-8 pb-6 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)] space-y-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-2 sm:col-span-2 lg:col-span-1">
                <div className="font-legal-serif text-lg font-bold text-gold-gradient">VidhiSanhita</div>
                <p className="text-[var(--text-secondary)] italic font-legal-serif">{SITE_TAGLINE}</p>
                <p>
                  {CATALOG_COUNTS.statutes} Indian laws · {CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN')} bare-act sections · {CATALOG_COUNTS.constitutionArticles} Constitution article entries · {CATALOG_COUNTS.draftTemplates} drafting templates.
                </p>
              </div>
              <nav aria-label="Explore" className="space-y-2">
                <div className="font-mono-code uppercase tracking-wider text-[var(--accent-teal)] text-[11px]">{lang === 'hi' ? 'देखें' : 'Explore'}</div>
                <ul className="space-y-1.5">
                  {(
                    [
                      ['reader', 'Indian Laws', 'भारतीय कानून'],
                      ['constitution-explorer', 'Constitution', 'संविधान'],
                      ['ai-assistant', 'VidhiAI', 'विधि AI'],
                      ['draft-studio', 'Drafting Studio', 'प्रारूपण स्टूडियो'],
                      ['judiciary', 'Judiciary', 'न्यायपालिका'],
                      ['citizen-gov-hub', 'Citizen Services', 'नागरिक सेवाएँ'],
                    ] as [AppView, string, string][]
                  ).map(([view, en, hi]) => (
                    <li key={view}>
                      <button
                        type="button"
                        onClick={() => handleNavigate(view, view === 'reader' ? 'all' : undefined)}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-teal)] cursor-pointer"
                      >
                        {lang === 'hi' ? hi : en}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-2">
                <div className="font-mono-code uppercase tracking-wider text-[var(--accent-teal)] text-[11px]">{lang === 'hi' ? 'सत्यापन' : 'Verify'}</div>
                <ul className="space-y-1.5">
                  <li>
                    <a href="https://www.indiacode.nic.in/" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--accent-teal)]">
                      Verify on India Code ↗
                    </a>
                  </li>
                  <li>
                    <a href={buildErrorReportUrl('General Statutory Feedback')} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-gold)] hover:underline underline-offset-4">
                      Report Error / Amendment ↗
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/abhishekagrahari307-max/Laws" target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                      GitHub Source ↗
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-mono-code uppercase tracking-wider text-[var(--accent-teal)] text-[11px]">{lang === 'hi' ? 'नीतियाँ व ऐप' : 'Policies & apps'}</div>
                <ul className="space-y-1.5">
                  {SITE_INFO_LINKS.map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="text-[var(--text-secondary)] hover:text-[var(--accent-teal)]">
                        {lang === 'hi' ? l.hi : l.en}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={BHARAT_GST_BILLING.primaryUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-teal)] hover:underline underline-offset-4">
                      {BHARAT_GST_BILLING.en} ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href={BHARAT_GST_BILLING.mirrorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-secondary)] hover:text-[var(--accent-teal)]"
                      aria-label={`${BHARAT_GST_BILLING.en} — GitHub Pages mirror`}
                    >
                      GST Billing (GitHub) ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            {viewAllowsAds(currentView) && <AdSlot key={`footer-${currentView}`} placement="footer" lang={lang} className="!my-0" />}
            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col md:flex-row md:items-center justify-between gap-2">
              <div>
                Educational Reference Only (Not Legal Advice) · Free Legal Aid: <strong className="text-[var(--text-secondary)]">NALSA 15100</strong>
              </div>
              <div>
                Last Updated:{' '}
                <time dateTime={CONTENT_LAST_REVIEWED} className="font-mono-code text-[var(--accent-teal)]">
                  {formatReviewedDate(CONTENT_LAST_REVIEWED)}
                </time>
              </div>
            </div>
          </footer>
        </main>

        {/* CommerceHelper_Sidebar: wide screens only, reading pages only, rendered only when configured */}
        {showAdRail && (
          <aside className="hidden xl:block w-[300px] shrink-0 pr-6 pt-6" aria-label={lang === 'hi' ? 'विज्ञापन' : 'Advertisement'}>
            <div className="sticky top-[7.5rem]">
              <AdSlot key={`rail-${currentView}`} placement="sidebar" lang={lang} className="!mt-0" />
            </div>
          </aside>
        )}
      </div>

      <MobileBottomNav
        lang={lang}
        currentView={currentView}
        moreOpen={mobileMenuOpen}
        onNavigateTo={navigateTo}
        onOpenMore={() => setMobileMenuOpen((v) => !v)}
      />
      {currentView !== 'ai-assistant' && !mobileMenuOpen && !searchOpen && (
        <VidhiAiFab lang={lang} onOpen={() => navigateTo({ view: 'ai-assistant' })} />
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal
            open={searchOpen}
            lang={lang}
            initialQuery={searchSeed}
            onClose={() => setSearchOpen(false)}
            onJumpToProvision={handleJumpToProvision}
            onNavigate={handleNavigate}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
