import React, { useState } from 'react';
import {
  ArrowLeftRight,
  Award,
  BookMarked,
  BookmarkCheck,
  BookOpen,
  Bot,
  Building2,
  CheckSquare,
  Columns,
  Compass,
  Gavel,
  Home,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  ScrollText,
  Sparkles,
  Train,
  X,
} from 'lucide-react';
import { ALL_PROVISIONS, ALL_STATUTES } from '../data';
import { AppView, LanguageMode, LawLevel, StatuteId } from '../types/legal';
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

const LEVEL_LABELS: Record<LawLevel, { en: string; hi: string }> = {
  1: { en: 'L1 · Constitution & Fundamental', hi: 'स्तर 1 · संविधान एवं मूल कानून' },
  2: { en: 'L2 · Criminal, Civil & Commercial', hi: 'स्तर 2 · आपराधिक, दीवानी व व्यापार' },
  3: { en: 'L3 · Departmental (Rail/RTO/Bank...)', hi: 'स्तर 3 · विभागीय कानून (रेलवे/परिवहन...)' },
  4: { en: 'L4 · Citizen, Cyber, Health & Labour', hi: 'स्तर 4 · नागरिक, साइबर, स्वास्थ्य व श्रम' },
};

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  selectedStatute,
  lang,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  studiedIds,
}) => {
  const [collapsed, setCollapsed] = useState(false);

  const navItems: { view: AppView; icon: React.ReactNode; badge?: string }[] = [
    { view: 'landing', icon: <Home className="w-4 h-4" /> },
    { view: 'ai-assistant', icon: <Bot className="w-4 h-4" />, badge: 'AI' },
    { view: 'smart-study', icon: <Sparkles className="w-4 h-4" />, badge: '15' },
    { view: 'railway-parivahan', icon: <Train className="w-4 h-4" />, badge: 'NEW' },
    { view: 'citizen-gov-hub', icon: <Building2 className="w-4 h-4" />, badge: '6-IN-1' },
    { view: 'reader', icon: <BookOpen className="w-4 h-4" />, badge: `${ALL_PROVISIONS.length}` },
    { view: 'mapper', icon: <ArrowLeftRight className="w-4 h-4" /> },
    { view: 'constitution-explorer', icon: <Compass className="w-4 h-4" /> },
    { view: 'cases', icon: <Gavel className="w-4 h-4" /> },
    { view: 'comparisons', icon: <Columns className="w-4 h-4" /> },
    { view: 'dictionary', icon: <BookMarked className="w-4 h-4" /> },
    { view: 'maxims', icon: <ScrollText className="w-4 h-4" /> },
    { view: 'flashcards', icon: <Layers className="w-4 h-4" /> },
    { view: 'mcq', icon: <CheckSquare className="w-4 h-4" /> },
    { view: 'workspace', icon: <BookmarkCheck className="w-4 h-4" /> },
  ];

  const completionPct = Math.round(
    (studiedIds.length / Math.max(1, ALL_PROVISIONS.length)) * 100
  );

  const renderContent = (isDesktopCollapsed: boolean) => (
    <div className="flex flex-col h-full py-3 px-2.5 overflow-y-auto">
      {/* Desktop Collapse Toggle */}
      <div className="hidden lg:flex items-center justify-between px-2 mb-2">
        {!isDesktopCollapsed && (
          <span className="text-[10px] font-mono-code uppercase tracking-wider text-[var(--text-muted)]">
            {lang === 'hi' ? '15 मॉड्यूल · 4 स्तर' : '15 Modules · 4 Levels'}
          </span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          title={isDesktopCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] cursor-pointer mx-auto lg:mx-0"
        >
          {isDesktopCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <PanelLeftClose className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation Modules */}
      <div className="mb-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active =
              currentView === item.view &&
              (item.view !== 'reader' || selectedStatute === 'all');
            return (
              <button
                key={item.view}
                type="button"
                title={labelOf(item.view, lang)}
                onClick={() => {
                  onNavigate(item.view, item.view === 'reader' ? 'all' : undefined);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border border-[var(--border-strong)] font-semibold'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-card-hover)] border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span
                    className={
                      active ? 'text-[var(--accent-teal)]' : 'text-[var(--text-muted)]'
                    }
                  >
                    {item.icon}
                  </span>
                  {!isDesktopCollapsed && (
                    <span className="truncate">{labelOf(item.view, lang)}</span>
                  )}
                </span>
                {!isDesktopCollapsed && item.badge && (
                  <span className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-input)] text-[var(--accent-gold)] shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* 4-Level Organized Statutes */}
      {!isDesktopCollapsed && (
        <div className="space-y-4 mb-5">
          {([1, 2, 3, 4] as LawLevel[]).map((lvl) => {
            const levelStatutes = ALL_STATUTES.filter((s) => (s.level || 2) === lvl);
            if (levelStatutes.length === 0) return null;
            return (
              <div key={lvl}>
                <div className="px-2 mb-1.5 text-[10px] font-mono-code uppercase tracking-wider text-[var(--accent-gold)] font-bold">
                  {lang === 'hi' ? LEVEL_LABELS[lvl].hi : LEVEL_LABELS[lvl].en}
                </div>
                <div className="space-y-0.5">
                  {levelStatutes.map((st) => {
                    const count = ALL_PROVISIONS.filter(
                      (p) => p.statuteId === st.id
                    ).length;
                    const active = currentView === 'reader' && selectedStatute === st.id;
                    const label =
                      lang === 'bilingual'
                        ? `${st.shortName} · ${st.hindiShortName || st.hindiTitle}`
                        : primaryText(
                            lang,
                            st.shortName,
                            st.hindiShortName || st.hindiTitle
                          );
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          onNavigate('reader', st.id);
                          onCloseMobile();
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs transition cursor-pointer ${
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
            );
          })}
        </div>
      )}

      {/* Mastery Tracker */}
      {!isDesktopCollapsed && (
        <div className="mt-auto pt-2">
          <div className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Award className="w-4 h-4 text-[var(--accent-gold)]" />
                {lang === 'hi' ? 'अध्ययन प्रगति' : 'Study Mastery'}
              </span>
              <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                {completionPct}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden mb-1">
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
      )}
    </div>
  );

  return (
    <>
      <aside
        className={`hidden lg:block shrink-0 glass-sidebar sticky top-16 h-[calc(100vh-4rem)] transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-72'
        }`}
      >
        {renderContent(collapsed)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <aside className="relative w-76 max-w-[86vw] h-full bg-[var(--bg-secondary)] border-r border-[var(--border-subtle)] z-10 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-4 h-14 border-b border-[var(--border-subtle)] shrink-0">
              <span className="font-legal-serif font-bold text-base text-[var(--text-primary)]">
                VidhiSanhita · {lang === 'hi' ? 'मेनू' : 'Navigation'}
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close menu"
                className="w-8 h-8 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 min-h-0">{renderContent(false)}</div>
          </aside>
        </div>
      )}
    </>
  );
};
