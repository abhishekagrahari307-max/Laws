import React, { useCallback, useEffect, useState } from 'react';
import { CaseLawsView } from './components/CaseLawsView';
import { ComparisonsView } from './components/ComparisonsView';
import { ConstitutionExplorerView } from './components/ConstitutionExplorerView';
import { CriminalMapperView } from './components/CriminalMapperView';
import { FlashcardsView } from './components/FlashcardsView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { LandingView } from './components/LandingView';
import { MaximsView } from './components/MaximsView';
import { McqQuizView } from './components/McqQuizView';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { SmartStudyView } from './components/SmartStudyView';
import { StatuteReaderView } from './components/StatuteReaderView';
import { WorkspaceView } from './components/WorkspaceView';
import { useScrollProgress, useScrollReveal } from './hooks/useEffects';
import { useLocalStorage } from './hooks/useLocalStorage';
import { AppView, LanguageMode, StatuteId } from './types/legal';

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
    }, 120);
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

      <div className="flex flex-1 max-w-[1600px] w-full mx-auto">
        <Sidebar
          currentView={currentView}
          selectedStatute={selectedStatute}
          lang={lang}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={handleNavigate}
          studiedIds={studiedIds}
        />

        <main className="flex-1 min-w-0 px-4 sm:px-6 lg:px-8 pt-6">
          {currentView === 'landing' && (
            <LandingView
              lang={lang}
              onNavigate={handleNavigate}
              onOpenSearch={() => setSearchOpen(true)}
              studiedIds={studiedIds}
              masteredFlashcards={masteredFlashcards}
            />
          )}

          {currentView === 'smart-study' && (
            <SmartStudyView lang={lang} onNavigate={handleNavigate} />
          )}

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
            />
          )}

          {currentView === 'workspace' && (
            <WorkspaceView
              lang={lang}
              bookmarks={bookmarks}
              onToggleBookmark={(id) => toggleIdInList(setBookmarks, id)}
              studiedIds={studiedIds}
              notes={notes}
              onSaveNote={handleSaveNote}
              onJumpToProvision={handleJumpToProvision}
            />
          )}

          {/* Editorial Legal Disclaimer Footer */}
          <footer className="mt-8 py-6 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <div>
              <strong className="text-[var(--text-secondary)]">VidhiSanhita</strong> — Indian Laws, Acts, Constitution Articles, BNSS 2023, Indian Contract Act &amp; Sale of Goods Act.
            </div>
            <div>
              Educational &amp; Statutory Reference Portal · Switchable EN / हिंदी / Bilingual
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
