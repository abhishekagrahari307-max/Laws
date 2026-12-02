import React from 'react';
import {
  Bookmark,
  GraduationCap,
  Languages,
  Menu,
  Moon,
  Scale,
  Search,
  Sun,
  UserCheck,
  X,
} from 'lucide-react';
import { AppView, LanguageMode, UserMode } from '../types/legal';
import { UI_LABELS } from '../utils/i18n';

interface NavbarProps {
  scrollProgress: number;
  lang: LanguageMode;
  onChangeLang: (lang: LanguageMode) => void;
  userMode: UserMode;
  onUserModeChange: (mode: UserMode) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  bookmarksCount: number;
  onNavigate: (view: AppView) => void;
}

const LANG_OPTIONS = [
  { id: 'en' as const, label: 'EN', title: 'English Only' },
  { id: 'hi' as const, label: 'हिंदी', title: 'केवल हिंदी (Hindi)' },
  { id: 'bilingual' as const, label: 'EN+हिं', title: 'Bilingual (English + हिंदी)' },
];

export const Navbar: React.FC<NavbarProps> = ({
  scrollProgress,
  lang,
  onChangeLang,
  userMode,
  onUserModeChange,
  theme,
  onToggleTheme,
  onOpenSearch,
  mobileMenuOpen,
  onToggleMobileMenu,
  bookmarksCount,
  onNavigate,
}) => {
  return (
    <>
      <div id="scrollProgress" style={{ width: `${scrollProgress}%` }} aria-hidden="true" />
      <header className="glass-header sticky top-0 z-40 w-full">
        {/* Row 1: Primary Bar */}
        <div className="h-14 sm:h-16 px-3 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-3">
          {/* Left: Mobile Drawer Button + Full Brand Logo */}
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 sm:flex-initial">
            <button
              type="button"
              onClick={onToggleMobileMenu}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('landing')}
              aria-label="VidhiSanhita Home"
              className="flex items-center gap-2 sm:gap-2.5 text-left group cursor-pointer min-w-0"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                <Scale className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--accent-teal)]" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="font-legal-serif font-bold text-[17px] sm:text-xl tracking-tight text-[var(--text-primary)] leading-none truncate">
                    VidhiSanhita
                  </span>
                  <span className="hidden md:inline-block text-[11px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-medium shrink-0">
                    विधि संहिता
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-muted)] truncate hidden 2xl:block mt-0.5 max-w-[230px]">
                  {UI_LABELS.brandSub[lang]}
                </p>
              </div>
            </button>
          </div>

          {/* Center: Universal Search Launcher (Ctrl+K across 2,396 Bare Acts + Quick Actions) */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global legal search (Ctrl+K)"
            className="hidden sm:flex items-center justify-between gap-3 flex-1 max-w-md px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left text-xs text-[var(--text-muted)] transition cursor-pointer min-w-0"
          >
            <span className="flex items-center gap-2 truncate min-w-0">
              <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'hi'
                  ? 'IPC 420, BNS, अनुच्छेद, RTI, नोटिस, 2,396 धाराएँ खोजें...'
                  : 'Search IPC 420, BNS, RTI, Notice, 2,396 Bare Acts...'}
              </span>
            </span>
            <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0 hidden md:inline-block">
              Ctrl K
            </kbd>
          </button>

          {/* Right: Dual-Persona Mode Switcher + Lang + Bookmarks + Theme */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Dual-Persona Mode Switcher (Student Mode vs Citizen Help) */}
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
                    ? 'bg-[var(--accent-gold)] text-slate-950 shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'विद्यार्थी' : 'Student'}</span>
              </button>
              <button
                type="button"
                onClick={() => onUserModeChange('citizen')}
                aria-pressed={userMode === 'citizen'}
                title="Citizen Rights, Emergency & Legal Draft Mode"
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  userMode === 'citizen'
                    ? 'bg-emerald-500 text-slate-950 shadow-xs'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'hi' ? 'नागरिक सेवा' : 'Citizen Help'}</span>
              </button>
            </div>

            {/* Desktop/Tablet 3-Mode Language Selector */}
            <div
              role="group"
              aria-label="Language Mode"
              className="hidden sm:flex items-center p-0.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
            >
              <Languages
                className="w-3.5 h-3.5 text-[var(--accent-teal)] ml-2 mr-1 hidden xl:block"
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
                        ? 'bg-[var(--accent-teal-strong)] text-white shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Saved Bookmarks */}
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              aria-label={`Saved Provisions & Study Notes (${bookmarksCount} saved)`}
              title="Saved Provisions & Study Notes"
              className="relative w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer shrink-0"
            >
              <Bookmark className="w-4 h-4" aria-hidden="true" />
              {bookmarksCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[var(--accent-gold)] text-slate-950 font-mono-code text-[10px] font-bold flex items-center justify-center">
                  {bookmarksCount}
                </span>
              )}
            </button>

            {/* Dark / Cream Light Theme Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to Sovereign Cream Light Mode'
                  : 'Switch to Obsidian Teal Dark Mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to Sovereign Cream Light Mode'
                  : 'Switch to Obsidian Teal Dark Mode'
              }
              className="w-9 h-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition cursor-pointer shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Row 2 (Mobile Only <640px): Search Pill + Student/Citizen Toggle + Language Switch */}
        <div className="flex sm:hidden items-center gap-1.5 px-3 pb-2.5 pt-0.5">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open global legal search"
            className="flex-1 min-w-0 h-9 px-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] flex items-center gap-1.5 text-left text-xs text-[var(--text-muted)] active:scale-[0.99] transition cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
            <span className="truncate">
              {lang === 'hi' ? '420, RTI, धारा खोजें...' : 'Search 420, RTI, Act...'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUserModeChange(userMode === 'student' ? 'citizen' : 'student')}
            aria-label="Switch Student or Citizen Mode"
            className={`h-9 px-2.5 rounded-xl border text-[11px] font-bold shrink-0 cursor-pointer transition ${
              userMode === 'citizen'
                ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
            }`}
          >
            {userMode === 'citizen' ? '👤 Citizen' : '🎓 Student'}
          </button>

          <div
            role="group"
            aria-label="Mobile Language Mode"
            className="flex items-center p-0.5 h-9 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] shrink-0"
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
                  className={`px-1.5 h-7 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-teal-strong)] text-white shadow-xs'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>
    </>
  );
};
