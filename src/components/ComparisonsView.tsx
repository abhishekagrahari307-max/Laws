import React, { useState } from 'react';
import { Columns } from 'lucide-react';
import { LEGAL_COMPARISONS } from '../data';
import { LanguageMode } from '../types/legal';

interface ComparisonsViewProps {
  lang: LanguageMode;
}

export const ComparisonsView: React.FC<ComparisonsViewProps> = ({ lang }) => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleTables =
    selectedId === 'all'
      ? LEGAL_COMPARISONS
      : LEGAL_COMPARISONS.filter((c) => c.id === selectedId);

  return (
    <div className="space-y-6 pb-16">
      <div className="glass-card rounded-2xl p-6 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono-code text-sky-400">
          <Columns className="w-4 h-4" />
          <span>High-Yield Exam Distinctions</span>
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'प्रमुख विधिक अंतर एवं तुलनात्मक सारणियाँ'
            : lang === 'en'
            ? 'Side-by-Side Legal Distinctions & Comparisons'
            : 'Legal Distinctions · प्रमुख विधिक अंतर'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'विक्रय बनाम विक्रय का करार, शर्त बनाम वारंटी, क्षतिपूर्ति बनाम गारंटी, उपनिधान बनाम गिरवी, FIR बनाम परिवाद आदि।'
            : 'Structured tabular distinctions frequently tested in Judiciary, LLB, CA Foundation, CS & UPSC Law examinations.'}
        </p>
      </div>

      {/* Topic Selector Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setSelectedId('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
            selectedId === 'all'
              ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
              : 'glass-card text-[var(--text-secondary)]'
          }`}
        >
          {lang === 'hi' ? `सभी अंतर (${LEGAL_COMPARISONS.length})` : `All Tables (${LEGAL_COMPARISONS.length})`}
        </button>
        {LEGAL_COMPARISONS.map((comp) => (
          <button
            key={comp.id}
            type="button"
            onClick={() => setSelectedId(comp.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
              selectedId === comp.id
                ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                : 'glass-card text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'hi' ? comp.hindiTitle : comp.title}
          </button>
        ))}
      </div>

      {/* Comparison Tables */}
      <div className="space-y-6">
        {visibleTables.map((comp) => (
          <div key={comp.id} className="glass-card rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
              <div>
                {lang !== 'hi' && (
                  <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                    {comp.title}
                  </h2>
                )}
                {(lang === 'hi' || lang === 'bilingual') && (
                  <p
                    className={`font-hindi font-bold ${
                      lang === 'hi'
                        ? 'text-xl text-[var(--text-primary)]'
                        : 'text-sm text-[var(--accent-gold)]'
                    }`}
                  >
                    {comp.hindiTitle}
                  </p>
                )}
              </div>
              <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-muted)]">
                {comp.subject}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[var(--bg-input)] border-b border-[var(--border-subtle)] text-xs font-bold">
                    <th className="p-3.5 w-1/5 text-[var(--text-muted)]">
                      {lang === 'hi' ? 'अंतर का आधार' : 'Basis of Distinction'}
                    </th>
                    <th className="p-3.5 w-2/5 text-[var(--accent-teal)]">{comp.leftHeading}</th>
                    <th className="p-3.5 w-2/5 text-[var(--accent-gold)]">{comp.rightHeading}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-xs sm:text-sm">
                  {comp.rows.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-card-hover)] transition">
                      <td className="p-3.5 font-semibold text-[var(--text-primary)] align-top">
                        {row.basis}
                      </td>
                      <td className="p-3.5 text-[var(--text-secondary)] align-top space-y-1">
                        {lang !== 'hi' && <p>{row.left}</p>}
                        {(lang === 'hi' || lang === 'bilingual') && row.hindiLeft && (
                          <p className="font-hindi text-[var(--text-primary)]">{row.hindiLeft}</p>
                        )}
                      </td>
                      <td className="p-3.5 text-[var(--text-secondary)] align-top space-y-1">
                        {lang !== 'hi' && <p>{row.right}</p>}
                        {(lang === 'hi' || lang === 'bilingual') && row.hindiRight && (
                          <p className="font-hindi text-[var(--text-primary)]">{row.hindiRight}</p>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
