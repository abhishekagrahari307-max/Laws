import React, { useMemo, useState } from 'react';
import { ScrollText, Search } from 'lucide-react';
import { LEGAL_MAXIMS } from '../data';
import { LanguageMode } from '../types/legal';

interface MaximsViewProps {
  lang: LanguageMode;
}

export const MaximsView: React.FC<MaximsViewProps> = ({ lang }) => {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return LEGAL_MAXIMS;
    return LEGAL_MAXIMS.filter((m) =>
      [
        m.latin,
        m.literalMeaning,
        m.hindiMeaning,
        m.subject,
        m.linkedProvision,
        m.explanation,
        m.hindiExplanation,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [query]);

  return (
    <div className="space-y-6 pb-16">
      <div className="glass-card rounded-2xl p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-gold)]">
          <ScrollText className="w-4 h-4" />
          <span>Latin Legal Maxims &amp; Indian Statutory Application</span>
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'प्रमुख लैटिन विधिक सूत्र (Legal Maxims)'
            : lang === 'en'
            ? 'Essential Legal Maxims Dictionary'
            : 'Legal Maxims · प्रमुख विधिक सूत्र'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'लैटिन सूत्रों का शाब्दिक अर्थ, भारतीय अधिनियमों की धाराओं से संबंध और व्यावहारिक उदाहरण।'
            : 'Core Latin maxims explained with literal translation, linked Indian statutory provisions, and practical illustrations.'}
        </p>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-[var(--accent-teal)] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={
            lang === 'hi'
              ? 'सूत्र या अर्थ खोजें (जैसे Caveat emptor, Nemo dat, Audi alteram, क्रेता सावधान)...'
              : 'Search Latin maxim, meaning, or section (e.g., Caveat emptor, Nemo dat, Audi alteram)...'
          }
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-sm text-[var(--text-primary)]"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((m) => (
          <div key={m.id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
                {m.subject}
              </span>
              <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                {m.linkedProvision}
              </span>
            </div>

            <h3 className="font-legal-serif italic text-xl sm:text-2xl font-bold text-[var(--accent-gold)]">
              “{m.latin}”
            </h3>

            <div className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1">
              {lang !== 'hi' && (
                <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {m.literalMeaning}
                </p>
              )}
              {(lang === 'hi' || lang === 'bilingual') && (
                <p className="text-xs sm:text-sm font-hindi font-semibold text-[var(--accent-teal)]">
                  {m.hindiMeaning}
                </p>
              )}
            </div>

            {lang !== 'hi' && (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {m.explanation}
              </p>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <p className="text-xs sm:text-sm font-hindi text-[var(--text-secondary)] leading-relaxed">
                {m.hindiExplanation}
              </p>
            )}

            {lang !== 'hi' && (
              <p className="text-xs text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)]">
                <strong className="text-[var(--text-primary)]">Illustration: </strong>
                {m.example}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
