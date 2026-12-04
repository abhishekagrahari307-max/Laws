import { MODULES, MODULE_CATEGORIES } from '../data/catalog';
import { Icon } from './icons';
import { BRAND } from '../lib/brand';
import { clsx } from '../lib/format';
import type { ModuleDef } from '../types';

export function Sidebar({
  active,
  onNavigate,
  open,
  onClose,
}: {
  active: string;
  onNavigate: (id: string) => void;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={onClose} />}
      <aside
        className={clsx(
          'fixed z-50 flex h-full w-72 flex-col border-r border-[var(--border-subtle)] bg-[var(--bg-secondary)] transition-transform md:static md:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-4">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] font-black text-[#0b1220]">
            CH
          </div>
          <div>
            <div className="text-base font-extrabold leading-tight text-[var(--text-primary)]">{BRAND.name}</div>
            <div className="text-[10px] text-[var(--text-muted)]">{BRAND.subtitle}</div>
          </div>
        </div>

        <nav className="flex-1 space-y-4 overflow-y-auto px-3 py-4">
          {MODULE_CATEGORIES.map((cat) => {
            const items = MODULES.filter((m) => m.category === cat.id);
            if (!items.length) return null;
            return (
              <div key={cat.id}>
                <div className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  {cat.label}
                </div>
                <div className="space-y-0.5">
                  {items.map((m) => (
                    <SideItem key={m.id} m={m} active={active === m.id} onClick={() => onNavigate(m.id)} />
                  ))}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="px-3 py-2">
          <div className="mb-1 px-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Legal
          </div>
          <div className="space-y-0.5">
            {[
              { id: 'privacy-policy', label: 'Privacy Policy' },
              { id: 'disclaimer', label: 'Disclaimer' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact Us' },
            ].map((l) => (
              <button
                key={l.id}
                onClick={() => onNavigate(l.id)}
                className={clsx(
                  'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition',
                  active === l.id
                    ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                    : 'text-[var(--text-secondary)] hover:bg-white/5'
                )}
              >
                <Icon name="ShieldCheck" size={17} className={active === l.id ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'} />
                <span className="flex-1 truncate">{l.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] p-3 text-[11px] text-[var(--text-muted)]">
          <div className="flex items-center gap-2 rounded-lg bg-white/5 p-2">
            <Icon name="Bot" className="text-[var(--accent2)]" />
            <span>Auto Content Engine active · links to ICAI BoS</span>
          </div>
        </div>
      </aside>
    </>
  );
}

function SideItem({ m, active, onClick }: { m: ModuleDef; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm transition',
        active ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-white/5'
      )}
    >
      <Icon name={m.icon} size={17} className={active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'} />
      <span className="flex-1 truncate">{m.label}</span>
      {m.badge && (
        <span className="rounded-full bg-[var(--accent2)] px-1.5 py-0.5 text-[9px] font-bold text-[#04201d]">{m.badge}</span>
      )}
    </button>
  );
}
