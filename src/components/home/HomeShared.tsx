import React from 'react';
import { ExternalLink } from 'lucide-react';
import type { AppView, CitizenHubTab, DraftTemplateId, LanguageMode, StatuteId } from '../../types/legal';
import { CONTENT_LAST_REVIEWED, formatReviewedDate } from '../../data/siteMeta';

export type HomeNavigate = (
  view: AppView,
  statute?: StatuteId | 'all',
  draftTemplate?: DraftTemplateId,
  section?: CitizenHubTab
) => void;

/** Hindi in Hindi mode, English otherwise (bilingual headings add the Hindi line separately). */
export const pick = (lang: LanguageMode, en: string, hi: string): string => (lang === 'hi' ? hi : en);

/** English · हिंदी in bilingual mode, otherwise one language. */
export const pickBoth = (lang: LanguageMode, en: string, hi: string): string =>
  lang === 'hi' ? hi : lang === 'bilingual' ? `${en} · ${hi}` : en;

export const scrollToSection = (id: string) => {
  if (typeof document === 'undefined') return;
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
};

interface SectionHeaderProps {
  lang: LanguageMode;
  index: number;
  headingId: string;
  eyebrowEn: string;
  eyebrowHi: string;
  titleEn: string;
  titleHi: string;
  descEn?: string;
  descHi?: string;
  action?: React.ReactNode;
}

/** Numbered section header used by all 10 homepage sections (one visual language). */
export const SectionHeader: React.FC<SectionHeaderProps> = ({
  lang,
  index,
  headingId,
  eyebrowEn,
  eyebrowHi,
  titleEn,
  titleHi,
  descEn,
  descHi,
  action,
}) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
    <div className="min-w-0 space-y-1.5 max-w-3xl">
      <span className="inline-flex items-center gap-2 font-mono-code text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[var(--accent-teal)]">
        <span className="home-index" aria-hidden="true">
          {String(index).padStart(2, '0')}
        </span>
        {pick(lang, eyebrowEn, eyebrowHi)}
      </span>
      <h2
        id={headingId}
        className={`text-xl sm:text-3xl font-bold leading-tight text-[var(--text-primary)] ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}
      >
        {pick(lang, titleEn, titleHi)}
      </h2>
      {lang === 'bilingual' && <p className="font-hindi text-sm sm:text-base font-semibold text-[var(--accent-gold)]">{titleHi}</p>}
      {descEn && descHi && (
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">{pick(lang, descEn, descHi)}</p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </div>
);

interface SourceLineProps {
  lang: LanguageMode;
  sourceName: string;
  sourceUrl: string;
  reviewed?: string;
}

/** Design rule 4: every block of legal information names its official source and review date. */
export const SourceLine: React.FC<SourceLineProps> = ({ lang, sourceName, sourceUrl, reviewed = CONTENT_LAST_REVIEWED }) => (
  <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[var(--text-muted)]">
    <span>{lang === 'hi' ? 'आधिकारिक स्रोत:' : 'Official source:'}</span>
    <a
      href={sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal)] hover:underline underline-offset-4"
    >
      {sourceName}
      <ExternalLink className="w-3 h-3" aria-hidden="true" />
    </a>
    <span aria-hidden="true">·</span>
    <span>
      {lang === 'hi' ? 'अंतिम समीक्षा:' : 'Last updated:'}{' '}
      <time dateTime={reviewed} className="font-mono-code text-[var(--text-secondary)]">
        {formatReviewedDate(reviewed, lang === 'hi' ? 'hi' : 'en')}
      </time>
    </span>
  </p>
);

interface StatTileProps {
  value: string;
  label: string;
  sub?: string;
  icon?: React.ReactNode;
  onClick?: () => void;
}

/** Real-number tile; a button when it leads somewhere. */
export const StatTile: React.FC<StatTileProps> = ({ value, label, sub, icon, onClick }) => {
  const body = (
    <>
      {icon && <span className="flex items-center text-[var(--accent-teal)]">{icon}</span>}
      <span className="block font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1 tabular-nums">{value}</span>
      <span className="block text-[11px] sm:text-xs text-[var(--text-secondary)] leading-snug font-hindi">{label}</span>
      {sub && <span className="block text-[10px] sm:text-[11px] text-[var(--text-muted)] mt-0.5">{sub}</span>}
    </>
  );
  const cls = 'glass-card rounded-2xl p-3 sm:p-4 text-left border border-[var(--border-subtle)] min-w-0';
  return onClick ? (
    <button type="button" onClick={onClick} className={`${cls} hover:border-[var(--accent-teal)] transition cursor-pointer`}>
      {body}
    </button>
  ) : (
    <div className={cls}>{body}</div>
  );
};
