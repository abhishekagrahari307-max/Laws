import React, { useMemo, useState } from 'react';
import { BookMarked, Copy, Search } from 'lucide-react';
import { LEGAL_DICTIONARY } from '../data';
import { LanguageMode } from '../types/legal';

interface LegalDictionaryViewProps {
  lang: LanguageMode;
}

export const LegalDictionaryView: React.FC<LegalDictionaryViewProps> = ({ lang }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = [
    'ALL',
    'Constitutional',
    'Criminal & Evidence',
    'Civil & Contract',
    'Property & Family',
    'Banking & Corporate',
    'Latin & Procedural',
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEGAL_DICTIONARY.filter((d) => {
      if (category !== 'ALL' && d.category !== category) return false;
      if (!q) return true;
      return `${d.term} ${d.hindiTerm} ${d.definition} ${d.hindiDefinition} ${d.hinglishExplain} ${d.linkedSection}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, category]);

  return (
    <div className="space-y-6 pb-16">
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-teal)] font-bold">
          <BookMarked className="w-4 h-4" />
          <span>Bilingual Statutory Lexicon · EN + हिंदी + Hinglish</span>
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'विधिक शब्दकोश (Indian Legal Dictionary)'
            : 'Indian Legal & Statutory Dictionary'}
        </h1>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'कानूनी शब्द खोजें: जैसे Zero FIR, Habeas Corpus, NPA, Coparcener, Lis Pendens...'
                  : 'Search term: Zero FIR, Habeas Corpus, Coparcener, NPA, Caveat Emptor...'
              }
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                category === cat
                  ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                  : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((item) => (
          <div key={item.id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
                  {item.category}
                </span>
                <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)] mt-1.5">
                  {item.term}
                </h2>
                <div className="font-hindi text-sm font-semibold text-[var(--accent-gold)]">
                  {item.hindiTerm}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(
                    `${item.term} (${item.hindiTerm}) [${item.linkedSection}]: ${item.definition}`
                  );
                  setCopiedId(item.id);
                  setTimeout(() => setCopiedId(null), 1500);
                }}
                className="p-2 rounded-xl bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                title="Copy Citation & Definition"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedId === item.id && <span className="sr-only">Copied</span>}
              </button>
            </div>

            {lang !== 'hi' && (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.definition}
              </p>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                {item.hindiDefinition}
              </p>
            )}

            <div className="p-3 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 font-hindi text-xs text-[var(--accent-gold)]">
              <strong>Hinglish में समझें:</strong> {item.hinglishExplain}
            </div>

            <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
              Governing Law: {item.linkedSection}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
