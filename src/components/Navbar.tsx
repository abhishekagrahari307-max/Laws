import React from 'react';
import {
  Bookmark,
  Languages,
  Menu,
  Moon,
  Scale,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { AppView, LanguageMode } from '../types/legal';
import { UI_LABELS } from '../utils/i18n';
import { FailoverStatusControl } from './FailoverGuardModal';

interface NavbarProps {
  scrollProgress: number;
  lang: LanguageMode;
  onChangeLang: (lang: LanguageMode) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  bookmarksCount: number;
  onNavigate: (view: AppView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  scrollProgress,
  lang,
  onChangeLang,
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
      <div id="scrollProgress" style={{ width: `${scrollProgress}%` }} />
      <header className="glass-header sticky top-0 z-40 h-16 px-4 lg:px-6 flex items-center justify-between gap-3">
        {/* Left: Mobile toggle + Brand */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] flex items-center justify-center shrink-0 group-hover:scale-105 transition">
              <Scale className="w-5 h-5 text-[var(--accent-teal)]" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-legal-serif font-bold text-lg sm:text-xl tracking-tight text-[var(--text-primary)] leading-none">
                  VidhiSanhita
                </span>
                <span className="hidden sm:inline-block text-[11px] font-mono-code px-1.5 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-medium">
                  विधि संहिता
                </span>
              </div>
              <p className="text-[11px] text-[var(--text-muted)] truncate hidden md:block mt-0.5">
                {UI_LABELS.brandSub[lang]}
              </p>
            </div>
          </button>
        </div>

        {/* Center: Global Search Launcher */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="hidden sm:flex items-center justify-between gap-3 flex-1 max-w-md px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left text-xs text-[var(--text-muted)] transition cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
            <span className="truncate">{UI_LABELS.searchPlaceholder[lang]}</span>
          </span>
          <kbd className="font-mono-code text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
            Ctrl K
          </kbd>
        </button>

        {/* Right: Failover Shield + 3-Mode Language Switcher + Bookmarks + Theme */}
        <div className="flex items-center gap-2 shrink-0">
          <FailoverStatusControl lang={lang} />

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search Laws"
            className="sm:hidden p-2 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-teal)] cursor-pointer"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* 3-Mode Language Selector: EN | हिंदी | Bilingual */}
          <div
            role="group"
            aria-label="Language Mode"
            className="flex items-center p-0.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
          >
            <Languages className="w-3.5 h-3.5 text-[var(--accent-teal)] ml-2 mr-1 hidden xl:block" />
            {(
              [
                { id: 'en', label: 'EN', title: 'English Only' },
                { id: 'hi', label: 'हिंदी', title: 'केवल हिंदी (Hindi)' },
                { id: 'bilingual', label: 'EN+हिं', title: 'Bilingual (English + हिंदी)' },
              ] as const
            ).map((opt) => {
              const active = lang === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  title={opt.title}
                  onClick={() => onChangeLang(opt.id)}
                  className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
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
            title="Saved Provisions & Study Notes"
            className="relative p-2 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
          >
            <Bookmark className="w-4 h-4" />
            {bookmarksCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--accent-gold)] text-slate-950 font-mono-code text-[10px] font-bold flex items-center justify-center">
                {bookmarksCount}
              </span>
            )}
          </button>

          {/* Dark / Cream Light Theme Switcher */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={theme === 'dark' ? 'Switch to Sovereign Cream Light Mode' : 'Switch to Obsidian Teal Dark Mode'}
            className="p-2 rounded-xl border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] transition cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>
    </>
  );
};
