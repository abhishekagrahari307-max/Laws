import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { LandingView } from './components/LandingView';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { useScrollProgress, useScrollReveal } from './hooks/useEffects';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AppView, LanguageMode, RevisionPlanItem, StatuteId } from './types/legal';
import { lazyWithFailover } from './utils/failoverSystem';
import { VidhiSanhitaBackupPayload } from './utils/storageValidator';

// Code-split views via lazyWithFailover (auto-retries & redirects to GitHub on Vercel overload)
const AiAssistantView = lazyWithFailover(() =>
  import('./components/AiAssistantView').then((m) => ({ default: m.AiAssistantView }))
);
const SmartStudyView = lazyWithFailover(() =>
  import('./components/SmartStudyView').then((m) => ({ default: m.SmartStudyView }))
);
const RailwayParivahanView = lazyWithFailover(() =>
  import('./components/RailwayParivahanView').then((m) => ({ default: m.RailwayParivahanView }))
);
const CitizenGovHubView = lazyWithFailover(() =>
  import('./components/CitizenGovHubView').then((m) => ({ default: m.CitizenGovHubView }))
);
const StatuteReaderView = lazyWithFailover(() =>
  import('./components/StatuteReaderView').then((m) => ({ default: m.StatuteReaderView }))
);
const CriminalMapperView = lazyWithFailover(() =>
  import('./components/CriminalMapperView').then((m) => ({ default: m.CriminalMapperView }))
);
const ConstitutionExplorerView = lazyWithFailover(() =>
  import('./components/ConstitutionExplorerView').then((m) => ({
    default: m.ConstitutionExplorerView,
  }))
);
const CaseLawsView = lazyWithFailover(() =>
  import('./components/CaseLawsView').then((m) => ({ default: m.CaseLawsView }))
);
const ComparisonsView = lazyWithFailover(() =>
  import('./components/ComparisonsView').then((m) => ({ default: m.ComparisonsView }))
);
const LegalDictionaryView = lazyWithFailover(() =>
  import('./components/LegalDictionaryView').then((m) => ({ default: m.LegalDictionaryView }))
);
const MaximsView = lazyWithFailover(() =>
  import('./components/MaximsView').then((m) => ({ default: m.MaximsView }))
);
const FlashcardsView = lazyWithFailover(() =>
  import('./components/FlashcardsView').then((m) => ({ default: m.FlashcardsView }))
);
const McqQuizView = lazyWithFailover(() =>
  import('./components/McqQuizView').then((m) => ({ default: m.McqQuizView }))
);
const WorkspaceView = lazyWithFailover(() =>
  import('./components/WorkspaceView').then((m) => ({ default: m.WorkspaceView }))
);

export function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [selectedStatute, setSelectedStatute] = useState<StatuteId | 'all'>('all');
  const [highlightedProvisionId, setHighlightedProvisionId] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Persistent Preferences & Study Progress
  const [lang, setLang] = useLocalStorage<LanguageMode>('laws_lang_mode', 'bilingual');
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('laws_theme', 'dark');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('laws_bookmarks', []);
  const [studiedIds, setStudiedIds] = useLocalStorage<string[]>('laws_studied_ids', []);
  const [notes, setNotes] = useLocalStorage<Record<string, string>>('laws_notes', {});
  const [masteredFlashcards, setMasteredFlashcards] = useLocalStorage<string[]>(
    'laws_mastered_fc',
    []
  );
  const [bestQuizScore, setBestQuizScore] = useLocalStorage<number>('laws_best_mcq', 0);
  const [wrongMcqIds, setWrongMcqIds] = useLocalStorage<string[]>('laws_wrong_mcqs', []);
  const [revisionPlan, setRevisionPlan] = useLocalStorage<RevisionPlanItem[]>(
    'laws_revision_plan',
    []
  );

  const scrollProgress = useScrollProgress();
  useScrollReveal(`${currentView}-${selectedStatute}-${lang}`);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleNavigate = useCallback((view: AppView, statute?: StatuteId | 'all') => {
    setCurrentView(view);
    if (statute !== undefined) {
      setSelectedStatute(statute);
    }
    setHighlightedProvisionId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleJumpToProvision = useCallback((statuteId: StatuteId, provisionId: string) => {
    setCurrentView('reader');
    setSelectedStatute(statuteId);
    setHighlightedProvisionId(provisionId);
    setTimeout(() => {
      const el = document.getElementById(provisionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 150);
  }, []);

  const toggleIdInList = (
    setter: (val: string[] | ((prev: string[]) => string[])) => void,
    id: string
  ) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSaveNote = (id: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (!text) {
        delete next[id];
      } else {
        next[id] = text;
      }
      return next;
    });
  };

  const handleRestoreBackup = (data: VidhiSanhitaBackupPayload) => {
    setLang(data.lang);
    setTheme(data.theme);
    setBookmarks(data.bookmarks);
    setStudiedIds(data.studiedIds);
    setMasteredFlashcards(data.masteredFlashcards);
    setBestQuizScore(data.bestQuizScore);
    setWrongMcqIds(data.wrongMcqIds);
    setNotes(data.notes);
    setRevisionPlan(data.revisionPlan);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <Navbar
        scrollProgress={scrollProgress}
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        bookmarksCount={bookmarks.length}
        onNavigate={(v) => handleNavigate(v)}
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

        <main className="flex-1 min-w-0 w-full max-w-full overflow-x-hidden px-3 sm:px-6 lg:px-8 pt-4 sm:pt-6">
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
                  onNavigate={handleNavigate}
                  onOpenSearch={() => setSearchOpen(true)}
                  studiedIds={studiedIds}
                  masteredFlashcards={masteredFlashcards}
                />
              )}

              {currentView === 'ai-assistant' && <AiAssistantView lang={lang} />}

              {currentView === 'smart-study' && <SmartStudyView lang={lang} />}

              {currentView === 'railway-parivahan' && (
                <RailwayParivahanView lang={lang} onNavigate={handleNavigate} />
              )}

              {currentView === 'citizen-gov-hub' && <CitizenGovHubView lang={lang} />}

              {currentView === 'reader' && (
                <StatuteReaderView
                  lang={lang}
                  selectedStatute={selectedStatute}
                  onSelectStatute={setSelectedStatute}
                  bookmarks={bookmarks}
                  onToggleBookmark={(id) => toggleIdInList(setBookmarks, id)}
                  studiedIds={studiedIds}
                  onToggleStudied={(id) => toggleIdInList(setStudiedIds, id)}
                  notes={notes}
                  onSaveNote={handleSaveNote}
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
                  onToggleMastered={(id) => toggleIdInList(setMasteredFlashcards, id)}
                />
              )}

              {currentView === 'mcq' && (
                <McqQuizView
                  lang={lang}
                  bestScorePct={bestQuizScore}
                  onUpdateBestScore={setBestQuizScore}
                  wrongMcqIds={wrongMcqIds}
                  onRecordWrongMcq={(id) =>
                    setWrongMcqIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
                  }
                  onResolveWrongMcq={(id) =>
                    setWrongMcqIds((prev) => prev.filter((x) => x !== id))
                  }
                />
              )}

              {currentView === 'workspace' && (
                <WorkspaceView
                  lang={lang}
                  theme={theme}
                  bookmarks={bookmarks}
                  onToggleBookmark={(id) => toggleIdInList(setBookmarks, id)}
                  studiedIds={studiedIds}
                  masteredCardIds={masteredFlashcards}
                  bestQuizScore={bestQuizScore}
                  wrongMcqIds={wrongMcqIds}
                  notes={notes}
                  onSaveNote={handleSaveNote}
                  revisionPlan={revisionPlan}
                  onUpdateRevisionPlan={setRevisionPlan}
                  onRestoreBackup={handleRestoreBackup}
                  onJumpToProvision={handleJumpToProvision}
                />
              )}
            </Suspense>
          </ErrorBoundary>

          {/* Academic & Statutory Disclaimer Footer */}
          <footer className="mt-8 py-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <div>
              <strong className="text-[var(--text-secondary)]">VidhiSanhita 2.0</strong> — AI-Powered Indian Laws, Railway &amp; Parivahan, Citizen Services &amp; Complete 4-Level Statutory Encyclopedia.
            </div>
            <div>
              Educational Reference Only (Not Personal Legal Advice) · Offline PWA Ready · EN / हिंदी / Bilingual
            </div>
          </footer>
        </main>
      </div>

      <GlobalSearchModal
        open={searchOpen}
        lang={lang}
        onClose={() => setSearchOpen(false)}
        onJumpToProvision={handleJumpToProvision}
        onNavigate={(v) => handleNavigate(v)}
      />
    </div>
  );
}

export default App;
