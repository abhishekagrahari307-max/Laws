import { Bell, Sun, Moon, Menu, Search, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { clsx } from '../lib/format';

const ATTEMPTS = ['Nov 2026', 'May 2027', 'Nov 2027', 'May 2028'];

export function Topbar({
  theme,
  onToggleTheme,
  attempt,
  onAttempt,
  onSearch,
  onOpenNotifications,
  notifCount,
  onMenu,
}: {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  attempt: string;
  onAttempt: (a: string) => void;
  onSearch: () => void;
  onOpenNotifications: () => void;
  notifCount: number;
  onMenu: () => void;
}) {
  const [pick, setPick] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-header)] px-3 py-3 backdrop-blur md:px-5">
      <button onClick={onMenu} className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-white/10 md:hidden">
        <Menu size={20} />
      </button>

      <button onClick={onSearch} className="hidden flex-1 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-muted)] hover:border-[var(--border-strong)] sm:flex md:max-w-md">
        <Search size={16} /> Search syllabus, questions, acts…
      </button>

      <div className="flex-1 sm:hidden" />

      <div className="relative">
        <button
          onClick={() => setPick((p) => !p)}
          className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm font-semibold text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
        >
          <span className="h-2 w-2 rounded-full bg-[var(--accent2)]" />
          Attempt: {attempt}
          <ChevronDown size={14} />
        </button>
        {pick && (
          <div className="absolute right-0 z-40 mt-2 w-40 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-2xl">
            {ATTEMPTS.map((a) => (
              <button
                key={a}
                onClick={() => {
                  onAttempt(a);
                  setPick(false);
                }}
                className={clsx('block w-full px-3 py-2 text-left text-sm hover:bg-white/10', a === attempt ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]')}
              >
                {a}
              </button>
            ))}
          </div>
        )}
      </div>

      <button onClick={onToggleTheme} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)]">
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <button onClick={onOpenNotifications} className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-2 text-[var(--text-secondary)] hover:border-[var(--border-strong)]">
        <Bell size={18} />
        {notifCount > 0 && <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-[var(--accent)] text-[10px] font-bold text-[#0b1220]">{notifCount}</span>}
      </button>

      <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-2 py-1.5">
        <div className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-xs font-bold text-[#0b1220]">
          AK
        </div>
        <div className="hidden leading-tight sm:block">
          <div className="text-xs font-semibold text-[var(--text-primary)]">Aarav Kumar</div>
          <div className="text-[10px] text-[var(--text-muted)]">Inter · Grp 1</div>
        </div>
      </div>
    </header>
  );
}
