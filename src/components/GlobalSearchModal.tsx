import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  Gavel,
  ScrollText,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_CRIMINAL_MAPPINGS,
  ALL_PROVISIONS,
  LANDMARK_CASES,
  LEGAL_DICTIONARY,
  LEGAL_MAXIMS,
  STATUTE_BY_ID,
} from '../data';
import { AppView, LanguageMode, StatuteId } from '../types/legal';

interface GlobalSearchModalProps {
  open: boolean;
  lang: LanguageMode;
  onClose: () => void;
  onJumpToProvision: (statuteId: StatuteId, provisionId: string) => void;
  onNavigate: (view: AppView) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  lang,
  onClose,
  onJumpToProvision,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        provisions: ALL_PROVISIONS.slice(0, 6),
        mappings: ALL_CRIMINAL_MAPPINGS.slice(0, 3),
        cases: LANDMARK_CASES.slice(0, 3),
        maxims: LEGAL_MAXIMS.slice(0, 2),
        dictionary: LEGAL_DICTIONARY.slice(0, 3),
      };
    }

    return {
      provisions: ALL_PROVISIONS.filter((p) =>
        [
          p.sectionLabel,
          p.hindiSectionLabel || '',
          p.title,
          p.hindiTitle || '',
          p.formerProvision || '',
          p.statutoryText,
          p.hindiText || '',
          ...p.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 8),
      mappings: ALL_CRIMINAL_MAPPINGS.filter((m) =>
        [m.oldSection, m.newSection, m.topic, m.hindiTopic || '', m.summaryOfChange]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 4),
      cases: LANDMARK_CASES.filter((c) =>
        [c.name, c.subjectTag, c.linkedProvision, c.held].join(' ').toLowerCase().includes(q)
      ).slice(0, 4),
      maxims: LEGAL_MAXIMS.filter((m) =>
        [m.latin, m.literalMeaning, m.hindiMeaning].join(' ').toLowerCase().includes(q)
      ).slice(0, 4),
      dictionary: LEGAL_DICTIONARY.filter((d) =>
        [d.term, d.hindiTerm, d.definition, d.linkedSection]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 4),
    };
  }, [query]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4">
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-strong)] shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-5 h-5 text-[var(--accent-teal)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'अनुच्छेद, BNSS/BNS धारा, संविदा, माल विक्रय, केस लॉ या सूत्र टाइप करें...'
                : 'Search Articles, BNSS/BNS Sections, Contract, Sale of Goods, Cases, Maxims...'
            }
            className="flex-1 bg-transparent text-sm sm:text-base text-[var(--text-primary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[68vh] overflow-y-auto p-3 space-y-4">
          {results.provisions.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                Statutory Sections &amp; Articles
              </div>
              {results.provisions.map((p) => {
                const st = STATUTE_BY_ID[p.statuteId];
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      onJumpToProvision(p.statuteId, p.id);
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[var(--accent-teal)] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                          {p.sectionLabel}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          {st.shortName}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                        {lang === 'hi' && p.hindiTitle ? p.hindiTitle : p.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {results.mappings.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                Old ↔ New Criminal Law Mappings
              </div>
              {results.mappings.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onNavigate('mapper');
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                >
                  <ArrowLeftRight className="w-4 h-4 text-[var(--accent-gold)] mt-0.5 shrink-0" />
                  <div>
                    <div className="font-mono-code text-xs text-[var(--accent-gold)]">
                      {m.oldAct} {m.oldSection} → {m.newAct} {m.newSection}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">{m.topic}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.cases.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                Landmark Case Laws
              </div>
              {results.cases.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onNavigate('cases');
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                >
                  <Gavel className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {c.name} ({c.year})
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">
                      {c.subjectTag} · {c.linkedProvision}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.maxims.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                Latin Legal Maxims
              </div>
              {results.maxims.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    onNavigate('maxims');
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                >
                  <ScrollText className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold italic text-[var(--accent-gold)]">
                      {m.latin}
                    </div>
                    <p className="text-xs text-[var(--text-secondary)]">
                      {m.literalMeaning} · {m.hindiMeaning}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {results.dictionary.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                Legal Dictionary Terms
              </div>
              {results.dictionary.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onNavigate('dictionary');
                    onClose();
                  }}
                  className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[var(--accent-teal)] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                      {d.term} ({d.hindiTerm})
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">{d.linkedSection}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
