import React, { useMemo, useState } from 'react';
import {
  Landmark,
  ArrowLeftRight,
  Award,
  BookMarked,
  BookmarkCheck,
  BookOpen,
  Bot,
  Building2,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Columns,
  Compass,
  FileSignature,
  PenTool,
  Gavel,
  Home,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  ScrollText,
  Search,
  Sparkles,
  Train,
  X,
} from 'lucide-react';
import { ALL_STATUTES, CATALOG_COUNTS } from '../data/catalogMeta';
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
  3: { en: 'L3 · Departmental (Rail/RTO/Bank)', hi: 'स्तर 3 · विभागीय कानून (रेलवे/परिवहन)' },
  4: { en: 'L4 · Citizen, Cyber, Health & Labour', hi: 'स्तर 4 · नागरिक, साइबर व श्रम' },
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
  const [filterQuery, setFilterQuery] = useState('');
  const [openLevels, setOpenLevels] = useState<Record<LawLevel, boolean>>({
    1: true,
    2: true,
    3: false,
    4: false,
  });

  const navItems: { view: AppView; icon: React.ReactNode; badge?: string }[] = [
    { view: 'landing', icon: <Home className="w-4 h-4" /> },
    { view: 'ai-assistant', icon: <Bot className="w-4 h-4" />, badge: 'OFFLINE' },
    { view: 'smart-study', icon: <Sparkles className="w-4 h-4" />, badge: '15' },
    { view: 'railway-parivahan', icon: <Train className="w-4 h-4" />, badge: 'NEW' },
    { view: 'citizen-gov-hub', icon: <Building2 className="w-4 h-4" />, badge: '6-IN-1' },
    { view: 'judiciary', icon: <Landmark className="w-4 h-4" />, badge: '25 HC' },
    { view: 'draft-studio', icon: <PenTool className="w-4 h-4" />, badge: 'STUDIO' },
    { view: 'drafts', icon: <FileSignature className="w-4 h-4" />, badge: 'QUICK' },
    {
      view: 'reader',
      icon: <BookOpen className="w-4 h-4" />,
      badge: '2.4K',
    },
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
    (studiedIds.length / Math.max(1, CATALOG_COUNTS.provisions)) * 100
  );

  const normalizedFilter = filterQuery.trim().toLowerCase();

  const filteredNavItems = useMemo(() => {
    if (!normalizedFilter) return navItems;
    return navItems.filter((item) =>
      labelOf(item.view, 'bilingual').toLowerCase().includes(normalizedFilter)
    );
  }, [normalizedFilter]);

  const toggleLevel = (lvl: LawLevel) => {
    setOpenLevels((prev) => ({ ...prev, [lvl]: !prev[lvl] }));
  };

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
          aria-label={isDesktopCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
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

      {/* Quick Sidebar Filter Search */}
      {!isDesktopCollapsed && (
        <div className="px-1 mb-2.5">
          <label htmlFor="sidebar-quick-filter" className="sr-only">
            Filter modules and statutes
          </label>
          <div className="relative">
            <Search
              className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="sidebar-quick-filter"
              type="search"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={lang === 'hi' ? 'मॉड्यूल या कानून छानें...' : 'Filter modules or laws...'}
              className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--border-strong)]"
            />
          </div>
        </div>
      )}

      {/* Navigation Modules */}
      <div className="mb-3">
        <nav aria-label="Primary modules" className="space-y-0.5">
          {filteredNavItems.map((item) => {
            const active =
              currentView === item.view &&
              (item.view !== 'reader' || selectedStatute === 'all');
            return (
              <button
                key={item.view}
                type="button"
                title={labelOf(item.view, lang)}
                aria-current={active ? 'page' : undefined}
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
                    aria-hidden="true"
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

      {/* Collapsible 4-Level Organized Statutes */}
      {!isDesktopCollapsed && (
        <div className="space-y-2 mb-4">
          {([1, 2, 3, 4] as LawLevel[]).map((lvl) => {
            const levelStatutes = ALL_STATUTES.filter((s) => {
              if ((s.level || 2) !== lvl) return false;
              if (!normalizedFilter) return true;
              const hay = `${s.shortName} ${s.title} ${s.hindiTitle} ${
                s.hindiShortName || ''
              }`.toLowerCase();
              return hay.includes(normalizedFilter);
            });
            if (levelStatutes.length === 0) return null;

            const hasSelectedInLevel = levelStatutes.some(
              (s) => currentView === 'reader' && selectedStatute === s.id
            );
            const isExpanded = Boolean(
              normalizedFilter || hasSelectedInLevel || openLevels[lvl]
            );

            return (
              <div key={lvl} className="rounded-xl border border-[var(--border-subtle)]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => toggleLevel(lvl)}
                  aria-expanded={isExpanded}
                  className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[var(--bg-input)]/60 hover:bg-[var(--bg-card-hover)] text-[10px] font-mono-code uppercase tracking-wider text-[var(--accent-gold)] font-bold cursor-pointer"
                >
                  <span className="truncate text-left">
                    {lang === 'hi' ? LEVEL_LABELS[lvl].hi : LEVEL_LABELS[lvl].en}
                  </span>
                  <span className="flex items-center gap-1 shrink-0">
                    <span className="text-[var(--text-muted)]">({levelStatutes.length})</span>
                    {isExpanded ? (
                      <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isExpanded && (
                  <div className="p-1 space-y-0.5">
                    {levelStatutes.map((st) => {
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
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Mastery Tracker with Motivating Onboarding Hint */}
      {!isDesktopCollapsed && (
        <div className="mt-auto pt-2">
          <div className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
                <Award className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                {lang === 'hi' ? 'अध्ययन प्रगति' : 'Study Mastery'}
              </span>
              <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                {completionPct}%
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden mb-1.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#c9a227] to-[#ff9f43] transition-all duration-300"
                style={{ width: `${Math.max(studiedIds.length > 0 ? 2 : 0, completionPct)}%` }}
              />
            </div>
            {studiedIds.length === 0 ? (
              <button
                type="button"
                onClick={() => {
                  onNavigate('reader', 'constitution');
                  onCloseMobile();
                }}
                className="text-[11px] text-[var(--accent-teal)] hover:underline text-left font-medium cursor-pointer"
              >
                {lang === 'hi'
                  ? 'पहली धारा खोलें → 1% प्रगति शुरू करें →'
                  : 'Open first statute → start 1% mastery →'}
              </button>
            ) : (
              <p className="text-[11px] text-[var(--text-muted)]">
                {studiedIds.length} / {CATALOG_COUNTS.provisions}{' '}
                {lang === 'hi' ? 'धाराएँ पूर्ण' : 'provisions studied'}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside
        aria-label="Sidebar navigation"
        className={`hidden lg:block shrink-0 glass-sidebar sticky top-[7rem] h-[calc(100vh-7rem)] transition-all duration-200 ${
          collapsed ? 'w-16' : 'w-72'
        }`}
      >
        {renderContent(collapsed)}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true">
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
                aria-label="Close navigation drawer"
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
