import React from 'react';
import {
  ArrowLeftRight,
  Award,
  BookmarkCheck,
  BookOpen,
  CheckSquare,
  Columns,
  Compass,
  Gavel,
  Home,
  Layers,
  ScrollText,
  Sparkles,
} from 'lucide-react';
import { ALL_PROVISIONS, ALL_STATUTES } from '../data';
import { AppView, LanguageMode, StatuteId } from '../types/legal';
import { labelOf, primaryText } from '../utils/i18n';

interface SidebarProps {
  currentView: AppView;
  selectedStatute: StatuteId | 'all';
  lang: LanguageMode;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
  studiedIds: string[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  selectedStatute,
  lang,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  studiedIds,
}) => {
  const navItems: { view: AppView; icon: React.ReactNode; badge?: string }[] = [
    { view: 'landing', icon: <Home className="w-4 h-4" /> },
    { view: 'smart-study', icon: <Sparkles className="w-4 h-4" />, badge: 'NEW' },
    { view: 'reader', icon: <BookOpen className="w-4 h-4" />, badge: `${ALL_PROVISIONS.length}` },
    { view: 'mapper', icon: <ArrowLeftRight className="w-4 h-4" />, badge: '2023' },
    { view: 'constitution-explorer', icon: <Compass className="w-4 h-4" /> },
    { view: 'cases', icon: <Gavel className="w-4 h-4" /> },
    { view: 'comparisons', icon: <Columns className="w-4 h-4" /> },
    { view: 'maxims', icon: <ScrollText className="w-4 h-4" /> },
    { view: 'flashcards', icon: <Layers className="w-4 h-4" /> },
    { view: 'mcq', icon: <CheckSquare className="w-4 h-4" /> },
    { view: 'workspace', icon: <BookmarkCheck className="w-4 h-4" /> },
  ];

  const completionPct = Math.round((studiedIds.length / ALL_PROVISIONS.length) * 100);

  const content = (
    <div className="flex flex-col h-full py-4 px-3 overflow-y-auto">
      {/* Navigation Modules */}
      <div className="mb-5">
        <div className="px-2.5 mb-2 text-[10px] font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
          {lang === 'hi' ? 'मुख्य मॉड्यूल' : lang === 'en' ? 'Platform Modules' : 'Modules · मॉड्यूल'}
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = currentView === item.view && (item.view !== 'reader' || selectedStatute === 'all');
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => {
                  onNavigate(item.view, item.view === 'reader' ? 'all' : undefined);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border border-[var(--border-strong)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span className={active ? 'text-[var(--accent-teal)]' : 'text-[var(--text-muted)]'}>
                    {item.icon}
                  </span>
                  <span className="truncate">{labelOf(item.view, lang)}</span>
                </span>
                {item.badge && (
                  <span className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-input)] text-[var(--text-muted)] shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Direct Statute / Subject Shortcuts */}
      <div className="mb-5">
        <div className="px-2.5 mb-2 text-[10px] font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
          {lang === 'hi' ? 'प्रमुख अधिनियम व विषय (10)' : lang === 'en' ? 'Subjects & Bare Acts (10)' : 'Subjects · सभी अधिनियम (10)'}
        </div>
        <div className="space-y-1">
          {ALL_STATUTES.map((st) => {
            const count = ALL_PROVISIONS.filter((p) => p.statuteId === st.id).length;
            const active = currentView === 'reader' && selectedStatute === st.id;
            const label =
              lang === 'bilingual'
                ? `${st.shortName} · ${st.hindiShortName || st.hindiTitle}`
                : primaryText(lang, st.shortName, st.hindiShortName || st.hindiTitle);

            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  onNavigate('reader', st.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg text-xs transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]/30 font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)]'
                }`}
              >
                <span className="truncate text-left">{label}</span>
                <span className="font-mono-code text-[10px] text-[var(--text-muted)] shrink-0">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Mastery Tracker Card */}
      <div className="mt-auto pt-3">
        <div className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
              <Award className="w-4 h-4 text-[var(--accent-gold)]" />
              {lang === 'hi' ? 'अध्ययन प्रगति' : lang === 'en' ? 'Study Mastery' : 'Progress · प्रगति'}
            </span>
            <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
              {completionPct}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden mb-1.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-500 to-amber-400 transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
          <p className="text-[11px] text-[var(--text-muted)]">
            {studiedIds.length} / {ALL_PROVISIONS.length}{' '}
            {lang === 'hi' ? 'धाराएँ पूर्ण' : 'provisions studied'}
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 glass-sidebar sticky top-16 h-[calc(100vh-4rem)]">
        {content}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[85vw] h-full bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] z-10 shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
};
