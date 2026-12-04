import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { LanguageMode } from '../../types/legal';
import { DRAFT_TEMPLATE_BY_ID, DraftTemplate } from '../../data/draftStudio/templates';
import { composeBilingual, composeDraft, defaultValues, DraftValues, parseDraftText } from '../../utils/draftComposer';
import { DEFAULT_PAGE_SETTINGS, DraftPageSettings } from '../../utils/draftExport';
import { DocLang, DraftDoc, newId } from '../../utils/draftStorage';
import { isAllowedExternalUrl } from '../../utils/pdfAdoptedHelpers';

export type Tx = (en: string, hi: string) => string;

export function makeTx(lang: LanguageMode): Tx {
  return (en, hi) => (lang === 'hi' ? hi : lang === 'en' ? en : `${en} · ${hi}`);
}

/** Long sentences: bilingual mode shows English only to avoid clutter. */
export function makeTxLong(lang: LanguageMode): Tx {
  return (en, hi) => (lang === 'hi' ? hi : en);
}

export const INPUT_CLS =
  'w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]';
export const BTN_CLS =
  'inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border-[var(--accent-teal)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
export const BTN_PRIMARY =
  'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] hover:opacity-90 cursor-pointer disabled:opacity-50';
export const BTN_GOLD =
  'inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] hover:opacity-90 cursor-pointer';

export function composeForLang(t: DraftTemplate, values: DraftValues, lang: DocLang, courtId?: string): string {
  return lang === 'bilingual' ? composeBilingual(t, values, { courtId }) : composeDraft(t, values, { lang, courtId });
}

export function defaultDocLang(lang: LanguageMode): DocLang {
  return lang === 'hi' ? 'hi' : 'en';
}

export function createDocFromTemplate(t: DraftTemplate, lang: DocLang, values?: DraftValues, courtId?: string): DraftDoc {
  const vals = { ...defaultValues(t, lang === 'hi' ? 'hi' : 'en'), ...(values ?? {}) };
  const court = courtId ?? t.courts?.[0];
  const now = new Date().toISOString();
  return {
    id: newId(),
    title: lang === 'hi' ? t.hi : t.en,
    templateId: t.id,
    lang,
    courtId: court,
    values: vals,
    text: composeForLang(t, vals, lang, court),
    settings: { ...DEFAULT_PAGE_SETTINGS, lineSpacing: t.courts ? 2 : 1.5 },
    status: 'draft',
    versions: [],
    createdAt: now,
    updatedAt: now,
    autoSync: true,
  };
}

export function templateOf(doc: DraftDoc | undefined): DraftTemplate | undefined {
  return doc?.templateId ? DRAFT_TEMPLATE_BY_ID[doc.templateId] : undefined;
}

export const SafeLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({ href, children, className }) => {
  if (!isAllowedExternalUrl(href)) return <span className={className}>{children}</span>;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className ?? 'inline-flex items-center gap-1 text-[var(--accent-teal)] hover:underline'}
    >
      {children}
      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
    </a>
  );
};

export const Pill: React.FC<{ children: React.ReactNode; tone?: 'teal' | 'gold' | 'rose' | 'muted' | 'violet' }> = ({ children, tone = 'muted' }) => {
  const map = {
    teal: 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--border-strong)]',
    gold: 'bg-amber-500/10 text-[var(--accent-gold)] border-amber-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
    violet: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    muted: 'bg-[var(--bg-secondary)] text-[var(--text-muted)] border-[var(--border-subtle)]',
  } as const;
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${map[tone]}`}>{children}</span>;
};

/** A4-like on-screen preview of the draft markup. */
export const DraftPaper: React.FC<{
  text: string;
  settings: DraftPageSettings;
  signature?: string;
  disclaimer?: string;
}> = ({ text, settings, signature, disclaimer }) => {
  const blocks = parseDraftText(text);
  const fs = Math.max(11, Math.min(16, settings.fontSize + 1));
  return (
    <div className="overflow-x-auto rounded-2xl bg-slate-200/60 dark:bg-slate-900/40 p-3 sm:p-5">
      <article
        className="mx-auto bg-white text-black shadow-lg rounded-sm px-6 sm:px-12 py-8 sm:py-12 max-w-[820px] min-h-[600px]"
        style={{ fontFamily: '"Times New Roman", "Noto Serif Devanagari", Mangal, serif', fontSize: `${fs}px`, lineHeight: settings.lineSpacing }}
        aria-label="Document preview"
      >
        {settings.header && <div className="text-center text-[11px] text-gray-500 border-b border-gray-200 pb-1 mb-4">{settings.header}</div>}
        {blocks.map((b, i) => {
          switch (b.type) {
            case 'title':
              return (
                <h1 key={i} className="text-center font-bold underline mb-2" style={{ fontSize: `${fs + 4}px` }}>
                  {b.text}
                </h1>
              );
            case 'heading':
              return (
                <h2 key={i} className="font-bold underline mt-3 mb-1" style={{ fontSize: `${fs + 1}px` }}>
                  {b.text}
                </h2>
              );
            case 'center':
              return (
                <p key={i} className="text-center mb-1 whitespace-pre-wrap">
                  {b.text}
                </p>
              );
            case 'right':
              return (
                <p key={i} className="text-right mb-1 whitespace-pre-wrap">
                  {b.text}
                </p>
              );
            case 'numbered':
              return (
                <p key={i} className="mb-1.5 text-justify whitespace-pre-wrap" style={{ paddingLeft: '2.2em', textIndent: '-2.2em' }}>
                  <span className="inline-block" style={{ width: '2.2em', textIndent: 0 }}>
                    {b.n}.
                  </span>
                  {b.text}
                </p>
              );
            case 'pagebreak':
              return (
                <div key={i} className="my-6 border-t-2 border-dashed border-gray-300 text-center text-[10px] text-gray-400" role="separator">
                  — page break —
                </div>
              );
            case 'blank':
              return <div key={i} className="h-3" />;
            default:
              return (
                <p key={i} className="mb-1.5 text-justify whitespace-pre-wrap">
                  {b.text}
                </p>
              );
          }
        })}
        {signature && (
          <p className="text-right">
            <img src={signature} alt="Signature" className="inline-block h-14" />
          </p>
        )}
        {disclaimer && <p className="mt-6 pt-2 border-t border-gray-300 text-[10px] text-gray-500 font-sans">{disclaimer}</p>}
        {settings.footer && <div className="text-center text-[11px] text-gray-500 border-t border-gray-200 pt-1 mt-6">{settings.footer}</div>}
      </article>
    </div>
  );
};

/** Simple drawn-signature pad (image only — not a legal digital signature). */
export const SignaturePad: React.FC<{ value?: string; onChange: (v?: string) => void; tx: Tx }> = ({ value, onChange, tx }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const dirty = useRef(false);

  useEffect(() => {
    const c = ref.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    if (value) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0, c.width, c.height);
      img.src = value;
    }
  }, [value]);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = ref.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };

  return (
    <div className="space-y-2">
      <canvas
        ref={ref}
        width={480}
        height={140}
        className="w-full h-28 rounded-xl bg-white border border-[var(--border-subtle)] touch-none cursor-crosshair"
        aria-label={tx('Signature drawing area', 'हस्ताक्षर क्षेत्र')}
        onPointerDown={(e) => {
          const ctx = ref.current?.getContext('2d');
          if (!ctx) return;
          drawing.current = true;
          dirty.current = true;
          (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
          const p = pos(e);
          ctx.strokeStyle = '#0b1f4d';
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
        }}
        onPointerMove={(e) => {
          if (!drawing.current) return;
          const ctx = ref.current?.getContext('2d');
          if (!ctx) return;
          const p = pos(e);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }}
        onPointerUp={() => {
          drawing.current = false;
          if (dirty.current && ref.current) onChange(ref.current.toDataURL('image/png'));
          dirty.current = false;
        }}
      />
      <div className="flex gap-2">
        <button type="button" className={BTN_CLS} onClick={() => onChange(undefined)}>
          {tx('Clear signature', 'हस्ताक्षर मिटाएँ')}
        </button>
      </div>
    </div>
  );
};

export function formatWhen(iso: string, lang: LanguageMode): string {
  try {
    return new Date(iso).toLocaleString(lang === 'hi' ? 'hi-IN' : 'en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  } catch {
    return iso;
  }
}
