import type { ReactNode } from 'react';
import { clsx } from '../lib/format';

// ── Card ──────────────────────────────────────────────────────────────────────
export function Card({
  children,
  className,
  onClick,
  hover = true,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  hover?: boolean;
}) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 shadow-[var(--shadow-elevated)]',
        hover && 'transition hover:border-[var(--border-strong)] hover:bg-[var(--bg-card-hover)]',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  title,
  subtitle,
  icon,
  right,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  right?: ReactNode;
}) {
  return (
    <div className="mb-3 flex items-end justify-between gap-3">
      <div className="flex items-center gap-3">
        {icon && <div className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">{icon}</div>}
        <div>
          <h2 className="text-lg font-bold text-[var(--text-primary)]">{title}</h2>
          {subtitle && <p className="text-xs text-[var(--text-muted)]">{subtitle}</p>}
        </div>
      </div>
      {right}
    </div>
  );
}

// ── Button ──────────────────────────────────────────────────────────────────
export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  disabled,
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit';
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed';
  const sizes = { sm: 'px-3 py-1.5 text-xs', md: 'px-4 py-2 text-sm', lg: 'px-5 py-2.5 text-base' };
  const variants = {
    primary: 'bg-[var(--accent)] text-[#0b1220] hover:brightness-110',
    accent: 'bg-[var(--accent2)] text-[#04201d] hover:brightness-110',
    outline: 'border border-[var(--border-strong)] text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)]',
    ghost: 'text-[var(--text-secondary)] hover:bg-[var(--bg-card-hover)]',
  };
  return (
    <button type={type} disabled={disabled} onClick={onClick} className={clsx(base, sizes[size], variants[variant], className)}>
      {children}
    </button>
  );
}

// ── Badge ──────────────────────────────────────────────────────────────────
export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: 'neutral' | 'gold' | 'teal' | 'sky' | 'rose' | 'violet' | 'green';
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: 'bg-white/5 text-[var(--text-secondary)] border-white/10',
    gold: 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]/30',
    teal: 'bg-[var(--accent2-soft)] text-[var(--accent2)] border-[var(--accent2)]/30',
    sky: 'bg-[var(--accent3-soft)] text-[var(--accent3)] border-[var(--accent3)]/30',
    rose: 'bg-[var(--accent-rose-soft)] text-[var(--accent-rose)] border-[var(--accent-rose)]/30',
    violet: 'bg-[#a78bfa]/15 text-[#a78bfa] border-[#a78bfa]/30',
    green: 'bg-[#34d399]/15 text-[#34d399] border-[#34d399]/30',
  };
  return (
    <span className={clsx('inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold', tones[tone], className)}>
      {children}
    </span>
  );
}

// ── Progress ─────────────────────────────────────────────────────────────────
export function Progress({ value, color = 'var(--accent)' }: { value: number; color?: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full transition-all" style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }} />
    </div>
  );
}

// ── Stat ─────────────────────────────────────────────────────────────────────
export function Stat({ label, value, hint, accent = 'var(--accent)' }: { label: string; value: ReactNode; hint?: string; accent?: string }) {
  return (
    <Card hover={false} className="p-4">
      <div className="text-xs text-[var(--text-muted)]">{label}</div>
      <div className="mt-1 text-2xl font-bold" style={{ color: accent }}>{value}</div>
      {hint && <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{hint}</div>}
    </Card>
  );
}

// ── Tabs ─────────────────────────────────────────────────────────────────────
export function Tabs<T extends string>({
  tabs,
  active,
  onChange,
}: {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1 rounded-xl bg-white/5 p-1">
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={clsx(
            'rounded-lg px-3 py-1.5 text-xs font-semibold transition',
            active === t.id ? 'bg-[var(--accent)] text-[#0b1220]' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ── Empty state ──────────────────────────────────────────────────────────────
export function Empty({ icon, title, body }: { icon?: ReactNode; title: string; body?: string }) {
  return (
    <div className="grid place-items-center rounded-2xl border border-dashed border-[var(--border-subtle)] p-10 text-center">
      {icon && <div className="mb-3 text-[var(--text-muted)]">{icon}</div>}
      <div className="font-semibold text-[var(--text-secondary)]">{title}</div>
      {body && <div className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">{body}</div>}
    </div>
  );
}

// ── Modal ────────────────────────────────────────────────────────────────────
export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={clsx('max-h-[88vh] w-full overflow-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-2xl', wide ? 'max-w-3xl' : 'max-w-lg')}
      >
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} className="rounded-lg px-2 py-1 text-[var(--text-muted)] hover:bg-white/10">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}
