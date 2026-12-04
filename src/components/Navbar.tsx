import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  ChevronDown,
  GraduationCap,
  Languages,
  Moon,
  Rocket,
  Scale,
  Search,
  Sun,
  UserCheck,
} from 'lucide-react';
import {
  GET_STARTED_INTENTS,
  NavGroup,
  NavTarget,
  PRIMARY_NAV,
  StartIntent,
  activeGroupId,
  navLabel,
} from '../data/navigation';
import { AppView, CitizenHubTab, LanguageMode, StatuteId, UserMode } from '../types/legal';

interface NavbarProps {
  scrollProgress: number;
  lang: LanguageMode;
  onChangeLang: (lang: LanguageMode) => void;
  userMode: UserMode;
  onUserModeChange: (mode: UserMode) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  bookmarksCount: number;
  currentView: AppView;
  currentSection?: CitizenHubTab;
  currentStatute?: StatuteId | 'all';
  onNavigateTo: (target: NavTarget) => void;
}

const LANG_OPTIONS = [
  { id: 'en' as const, label: 'EN', title: 'English Only' },
  { id: 'hi' as const, label: 'हिंदी', title: 'केवल हिंदी (Hindi)' },
  { id: 'bilingual' as const, label: 'EN+हिं', title: 'Bilingual (English + हिंदी)' },
];

const GET_STARTED_ID = '__get-started__';
const HOVER_OPEN_MS = 70;
const HOVER_CLOSE_MS = 160;

const fmt = (n: number) => n.toLocaleString('en-IN');

export const Navbar: React.FC<NavbarProps> = ({
  scrollProgress,
  lang,
  onChangeLang,
  userMode,
  onUserModeChange,
  theme,
  onToggleTheme,
  onOpenSearch,
  bookmarksCount,
  currentView,
  currentSection,
  currentStatute,
  onNavigateTo,
}) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverTimer = useRef<number | null>(null);
  const panelId = useId();
  const activeGroup = activeGroupId(currentView, currentSection, currentStatute);
  const hi = lang === 'hi';

  const clearHover = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };
  const scheduleOpen = (id: string) => {
    clearHover();
    hoverTimer.current = window.setTimeout(() => setOpenId(id), HOVER_OPEN_MS);
  };
  const scheduleClose = () => {
    clearHover();
    hoverTimer.current = window.setTimeout(() => setOpenId(null), HOVER_CLOSE_MS);
  };

  const close = useCallback((returnFocusTo?: string | null) => {
    setOpenId(null);
    if (returnFocusTo) triggerRefs.current[returnFocusTo]?.focus();
  }, []);

  // Escape closes (and returns focus); a click / tap outside the header closes.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close(openId);
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenId(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [openId, close]);

  // Close any open panel when the screen changes (e.g. Back button).
  useEffect(() => {
    setOpenId(null);
  }, [currentView, currentSection]);

  useEffect(() => clearHover, []);

  const go = (target: NavTarget) => {
    clearHover();
    setOpenId(null);
    onNavigateTo(target);
  };

  const runIntent = (intent: StartIntent) => {
    setOpenId(null);
    if (intent.action === 'search') onOpenSearch();
    else if (intent.target) onNavigateTo(intent.target);
  };

  const focusFirstInPanel = () => {
    window.setTimeout(() => {
      headerRef.current
        ?.querySelector<HTMLElement>('[data-mega-panel] button, [data-mega-panel] a')
        ?.focus();
    }, 20);
  };

  const openGroup = openId ? PRIMARY_NAV.find((g) => g.id === openId) : undefined;

  const iconBtn =
    'relative w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer shrink-0';

  return (
    <>
      <div id="scrollProgress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <header
        ref={headerRef}
        className="glass-header sticky top-0 z-40 w-full"
        onPointerLeave={(e) => {
          if (e.pointerType === 'mouse' && openId && openId !== GET_STARTED_ID) scheduleClose();
        }}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') clearHover();
        }}
      >
        {/* Row 1: brand · search · utilities */}
        <div className="h-14 sm:h-16 px-3 sm:px-4 lg:px-6 max-w-[1640px] mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => go({ view: 'landing' })}
            aria-label="VidhiSanhita Home"
            className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer min-w-0"
          >
            <span className="brand-mark w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Scale className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="flex items-baseline gap-1.5 sm:gap-2">
                <span className="font-display font-bold text-[18px] sm:text-[21px] tracking-tight text-[var(--text-primary)] leading-none truncate">
                  Vidhi<span className="text-gold-gradient">Sanhita</span>
                </span>
                <span className="hidden md:inline-block font-display text-[12px] text-[var(--accent-gold)] font-semibold shrink-0">
                  विधि संहिता
                </span>
              </span>
              <span className="text-[10.5px] text-[var(--text-muted)] truncate hidden xl:block mt-1 max-w-[260px] tracking-wide">
                {hi ? 'एक राष्ट्र · एक विधिक ज्ञान मंच' : 'One Nation. One Legal Knowledge Platform.'}
              </span>
            </span>
          </button>

          {/* Universal search launcher (Ctrl+K) */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global legal search (Ctrl+K)"
            className="hidden sm:flex items-center justify-between gap-3 flex-1 max-w-md px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left text-xs text-[var(--text-muted)] transition cursor-pointer min-w-0"
          >
            <span className="flex items-center gap-2 truncate min-w-0">
              <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {hi
                  ? 'IPC 420, BNS, अनुच्छेद, RTI, नोटिस, 2,396 धाराएँ खोजें...'
                  : 'Search IPC 420, BNS, RTI, Notice, 2,396 Bare Acts...'}
              </span>
            </span>
            <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0 hidden md:inline-block">
              Ctrl K
            </kbd>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Persona switch */}
            <div
              role="group"
              aria-label="Persona Mode Switcher"
              className="hidden md:flex items-center p-0.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
            >
              <button
                type="button"
                onClick={() => onUserModeChange('student')}
                aria-pressed={userMode === 'student'}
                title="Student & Judiciary Exam Mode"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  userMode === 'student'
                    ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">{hi ? 'विद्यार्थी' : 'Student'}</span>
              </button>
              <button
                type="button"
                onClick={() => onUserModeChange('citizen')}
                aria-pressed={userMode === 'citizen'}
                title="Citizen Rights, Emergency & Legal Draft Mode"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  userMode === 'citizen'
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">{hi ? 'नागरिक' : 'Citizen'}</span>
              </button>
            </div>

            {/* 3-mode language switch */}
            <div
              role="group"
              aria-label="Language Mode"
              className="hidden sm:flex items-center p-0.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
            >
              <Languages
                className="w-3.5 h-3.5 text-[var(--accent-teal)] ml-2 mr-1 hidden 2xl:block"
                aria-hidden="true"
              />
              {LANG_OPTIONS.map((opt) => {
                const active = lang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    title={opt.title}
                    aria-label={opt.title}
                    aria-pressed={active}
                    onClick={() => onChangeLang(opt.id)}
                    className={`px-2 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => go({ view: 'workspace' })}
              aria-label={`Saved Provisions & Study Notes (${bookmarksCount} saved)`}
              title="Saved Provisions & Study Notes"
              className={iconBtn}
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] font-mono-code text-[10px] font-bold flex items-center justify-center">
                  {bookmarksCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to navy dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to navy dark theme'}
              className={`${iconBtn} hover:!text-[var(--accent-teal)]`}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Get Started — intent launcher (every option routes somewhere real) */}
            <div className="relative hidden lg:block">
              <button
                ref={(el) => {
                  triggerRefs.current[GET_STARTED_ID] = el;
                }}
                type="button"
                aria-expanded={openId === GET_STARTED_ID}
                aria-controls={`${panelId}-start`}
                onClick={() => {
                  clearHover();
                  setOpenId((v) => (v === GET_STARTED_ID ? null : GET_STARTED_ID));
                }}
                className="btn-3d h-9 px-4 text-[13px]"
              >
                <Rocket className="w-4 h-4" aria-hidden="true" />
                {hi ? 'शुरू करें' : 'Get Started'}
              </button>
              {openId === GET_STARTED_ID && (
                <div
                  id={`${panelId}-start`}
                  data-mega-panel
                  className="mega-panel absolute right-0 top-[calc(100%+3.75rem)] w-[min(92vw,560px)] rounded-2xl p-4"
                >
                  <p className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {hi ? 'आप क्या करना चाहते हैं?' : 'What would you like to do?'}
                  </p>
                  <p className="text-xs text-[var(--text-muted)] mb-3">
                    {hi
                      ? 'एक विकल्प चुनें — हम सीधे सही टूल खोल देंगे।'
                      : 'Pick an intent — we open the right tool straight away.'}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {GET_STARTED_INTENTS.map((intent) => {
                      const Icon = intent.icon;
                      return (
                        <button
                          key={intent.id}
                          type="button"
                          onClick={() => runIntent(intent)}
                          className="mega-link flex items-start gap-3 p-3 rounded-xl border border-transparent text-left cursor-pointer"
                        >
                          <span className="w-9 h-9 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] flex items-center justify-center shrink-0">
                            <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-semibold text-[var(--text-primary)]">
                              {navLabel(lang, intent)}
                            </span>
                            <span className="block text-[11.5px] text-[var(--text-muted)] leading-snug">
                              {hi ? intent.descHi : intent.descEn}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Row 2 (phones): search + persona + language */}
        <div className="flex sm:hidden items-center gap-1.5 px-3 pb-2.5 pt-0.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global legal search"
            className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] flex items-center gap-2 text-left text-xs text-[var(--text-muted)] active:scale-[0.99] transition cursor-pointer"
          >
            <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
            <span className="truncate">{hi ? '420, RTI, धारा खोजें...' : 'Search 420, RTI, Act...'}</span>
          </button>

          <button
            type="button"
            onClick={() => onUserModeChange(userMode === 'student' ? 'citizen' : 'student')}
            aria-label={`Switch persona (currently ${userMode})`}
            className={`h-10 w-10 rounded-xl border shrink-0 cursor-pointer transition flex items-center justify-center ${
              userMode === 'citizen'
                ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--border-strong)]'
                : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
            }`}
          >
            {userMode === 'citizen' ? (
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <GraduationCap className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <div
            role="group"
            aria-label="Mobile Language Mode"
            className="flex items-center p-0.5 h-10 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] shrink-0"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-label={opt.title}
                  aria-pressed={active}
                  onClick={() => onChangeLang(opt.id)}
                  className={`px-2 h-8 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2 (desktop): primary navigation with mega menus */}
        <nav
          aria-label={hi ? 'मुख्य नेविगेशन' : 'Primary'}
          className="hidden lg:block border-t border-[var(--border-subtle)]"
        >
          <ul className="h-12 px-4 xl:px-6 max-w-[1640px] mx-auto flex items-center gap-0.5 xl:gap-1">
            {PRIMARY_NAV.map((group) => (
              <li key={group.id}>
                <NavItem
                  group={group}
                  lang={lang}
                  active={activeGroup === group.id}
                  open={openId === group.id}
                  panelId={`${panelId}-${group.id}`}
                  registerRef={(el) => {
                    triggerRefs.current[group.id] = el;
                  }}
                  onActivate={() => {
                    if (group.target) {
                      go(group.target);
                    } else {
                      clearHover();
                      setOpenId((v) => (v === group.id ? null : group.id));
                    }
                  }}
                  onHover={() => {
                    if (group.links) scheduleOpen(group.id);
                    else scheduleClose();
                  }}
                  onArrowDown={() => {
                    if (!group.links) return;
                    setOpenId(group.id);
                    focusFirstInPanel();
                  }}
                />
              </li>
            ))}
          </ul>
        </nav>

        {openGroup?.links && (
          <MegaPanel
            id={`${panelId}-${openGroup.id}`}
            group={openGroup}
            lang={lang}
            onGo={go}
            onPointerEnter={clearHover}
          />
        )}
      </header>
    </>
  );
};

interface NavItemProps {
  group: NavGroup;
  lang: LanguageMode;
  active: boolean;
  open: boolean;
  panelId: string;
  registerRef: (el: HTMLButtonElement | null) => void;
  onActivate: () => void;
  onHover: () => void;
  onArrowDown: () => void;
}

const NavItem: React.FC<NavItemProps> = ({
  group,
  lang,
  active,
  open,
  panelId,
  registerRef,
  onActivate,
  onHover,
  onArrowDown,
}) => {
  const Icon = group.icon;
  const hasMenu = !!group.links;
  return (
    <button
      ref={registerRef}
      type="button"
      className="nav-link"
      data-active={active}
      aria-current={active ? 'page' : undefined}
      aria-expanded={hasMenu ? open : undefined}
      aria-controls={hasMenu ? panelId : undefined}
      title={lang === 'bilingual' ? group.hi : undefined}
      onClick={onActivate}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onHover();
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          onArrowDown();
        }
      }}
    >
      <Icon className="w-4 h-4 opacity-80 hidden xl:block" aria-hidden="true" />
      <span>{navLabel(lang, group)}</span>
      {hasMenu && (
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-60 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      )}
    </button>
  );
};

interface MegaPanelProps {
  id: string;
  group: NavGroup;
  lang: LanguageMode;
  onGo: (target: NavTarget) => void;
  onPointerEnter: () => void;
}

const MegaPanel: React.FC<MegaPanelProps> = ({ id, group, lang, onGo, onPointerEnter }) => {
  const hi = lang === 'hi';
  const links = group.links ?? [];
  const Icon = group.icon;
  const primary = links[0];
  return (
    <div
      id={id}
      data-mega-panel
      onPointerEnter={onPointerEnter}
      className="hidden lg:block absolute left-0 right-0 top-full px-4 xl:px-6 pt-2"
    >
      <div className="mega-panel max-w-[1240px] mx-auto rounded-2xl p-5 grid grid-cols-[1fr_300px] gap-5">
        <ul className={`grid content-start gap-1.5 ${links.length > 4 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {links.map((link) => {
            const LIcon = link.icon;
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onGo(link.target)}
                  className="mega-link w-full h-full flex items-start gap-3 p-3 rounded-xl border border-transparent text-left cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] flex items-center justify-center shrink-0">
                    <LIcon className="w-[18px] h-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] font-semibold text-[var(--text-primary)]">
                      {navLabel(lang, link)}
                    </span>
                    {lang === 'bilingual' && (
                      <span className="block font-hindi text-[11.5px] text-[var(--accent-gold)] leading-snug">
                        {link.hi}
                      </span>
                    )}
                    <span className="block text-[12px] text-[var(--text-muted)] leading-snug mt-0.5">
                      {hi ? link.descHi : link.descEn}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <aside className="rounded-xl p-4 border border-[var(--border-strong)] bg-[var(--accent-teal-soft)] flex flex-col">
          <div className="flex items-center gap-2.5">
            <span className="brand-mark w-9 h-9 rounded-lg flex items-center justify-center">
              <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
            </span>
            <span className="font-display text-lg font-bold text-[var(--text-primary)] leading-tight">
              {navLabel(lang, group)}
            </span>
          </div>
          {(group.blurbEn || group.blurbHi) && (
            <p className="text-[12.5px] text-[var(--text-secondary)] leading-relaxed mt-2.5">
              {hi ? group.blurbHi : group.blurbEn}
            </p>
          )}
          {group.stats && group.stats.length > 0 && (
            <dl className="grid grid-cols-2 gap-2 mt-3">
              {group.stats.map((s) => (
                <div
                  key={s.en}
                  className="rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] px-2.5 py-2"
                >
                  <dt className="text-[10.5px] text-[var(--text-muted)] leading-tight">{hi ? s.hi : s.en}</dt>
                  <dd className="font-display text-xl font-bold text-[var(--accent-teal)] leading-tight">
                    {fmt(s.value)}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {primary && (
            <button
              type="button"
              onClick={() => onGo(primary.target)}
              className="btn-3d mt-4 h-9 px-3 text-[12.5px] self-start"
            >
              {hi ? `${primary.hi} खोलें` : `Open ${primary.en}`}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
          <p className="text-[10.5px] text-[var(--text-muted)] mt-2.5">
            {hi
              ? 'संख्याएँ इस ऐप के सत्यापित कैटलॉग से · आधिकारिक स्रोत: India Code'
              : 'Counts from this app’s verified catalogue · Official source: India Code'}
          </p>
        </aside>
      </div>
    </div>
  );
};
