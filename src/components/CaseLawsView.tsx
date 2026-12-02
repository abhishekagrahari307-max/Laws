import React, { useMemo, useState } from 'react';
import { ArrowRight, Gavel, Search } from 'lucide-react';
import { ALL_STATUTES, LANDMARK_CASES, STATUTE_BY_ID } from '../data';
import { AppView, LanguageMode, StatuteId } from '../types/legal';

interface CaseLawsViewProps {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
}

export const CaseLawsView: React.FC<CaseLawsViewProps> = ({ lang, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState<StatuteId | 'all'>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANDMARK_CASES.filter((c) => {
      if (subject !== 'all' && c.statuteId !== subject) return false;
      if (!q) return true;
      return [
        c.name,
        c.citation,
        c.subjectTag,
        c.linkedProvision,
        c.held,
        c.hindiHeld || '',
        c.facts,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, subject]);

  return (
    <div className="space-y-6 pb-16">
      <div className="glass-card rounded-2xl p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-gold)]">
          <Gavel className="w-4 h-4" />
          <span>Supreme Court · Privy Council · Common Law Precedents</span>
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'ऐतिहासिक न्यायिक निर्णय (Landmark Judgments)'
            : lang === 'en'
            ? 'Landmark Judgments & Leading Case Laws'
            : 'Landmark Judgments · प्रमुख न्यायिक निर्णय'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'संविधान, BNSS/आपराधिक विधि, संविदा, माल विक्रय, भागीदारी एवं कंपनी विधि के निर्णायक केस लॉ।'
            : 'Authoritative case briefs detailing Facts, Legal Issue, Ratio Decidendi (Held), and Statutory Linkage.'}
        </p>
      </div>

      {/* Search & Subject Filter */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--accent-teal)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'केस का नाम, सिद्धांत या धारा खोजें (जैसे Kesavananda, Mohori Bibee, Carlill, 173)...'
                : 'Search case name, citation, principle or section (e.g., Kesavananda, Mohori Bibee, Hadley)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-sm text-[var(--text-primary)]"
          />
        </div>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value as StatuteId | 'all')}
          className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none"
        >
          <option value="all">
            {lang === 'hi' ? 'सभी विषय' : 'All Subjects'}
          </option>
          {ALL_STATUTES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.shortName}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map((c) => {
          const st = STATUTE_BY_ID[c.statuteId];
          return (
            <article key={c.id} className="glass-card rounded-2xl p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold">
                    {c.subjectTag}
                  </span>
                  <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {c.linkedProvision}
                  </span>
                </div>
                <span className="font-mono-code text-xs text-[var(--text-muted)]">
                  {c.citation} · {c.court}
                </span>
              </div>

              <h3 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {c.name} ({c.year})
              </h3>

              {lang !== 'hi' && (
                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <div className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                    <strong className="block text-[11px] font-mono-code uppercase text-[var(--text-muted)] mb-1">
                      Facts
                    </strong>
                    {c.facts}
                  </div>
                  <div className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                    <strong className="block text-[11px] font-mono-code uppercase text-[var(--text-muted)] mb-1">
                      Legal Issue
                    </strong>
                    {c.issue}
                  </div>
                </div>
              )}

              <div className="p-4 rounded-xl bg-[var(--accent-teal-soft)] border-l-4 border-[var(--accent-teal)] space-y-2">
                <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-teal)] font-bold">
                  {lang === 'hi'
                    ? 'निर्णय का सिद्धांत (Ratio Decidendi)'
                    : 'Held / Ratio Decidendi'}
                </div>
                {lang !== 'hi' && (
                  <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                    {c.held}
                  </p>
                )}
                {(lang === 'hi' || lang === 'bilingual') && c.hindiHeld && (
                  <p className="text-xs sm:text-sm font-hindi text-[var(--text-primary)] leading-relaxed">
                    {c.hindiHeld}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--text-muted)]">
                <span>
                  <strong className="text-[var(--text-secondary)]">
                    {lang === 'hi' ? 'महत्व: ' : 'Significance: '}
                  </strong>
                  {lang === 'hi' && c.hindiSignificance ? c.hindiSignificance : c.significance}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('reader', st.id)}
                  className="inline-flex items-center gap-1 font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer shrink-0"
                >
                  <span>{st.shortName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
