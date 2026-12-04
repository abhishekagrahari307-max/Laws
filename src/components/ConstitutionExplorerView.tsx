import { useHandoff } from '../hooks/useHandoff';
import { CONSTITUTION_TABS, type ConstitutionTab } from '../data/homeData';
import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Compass, ScrollText, Search } from 'lucide-react';
import {
  CONSTITUTION_AMENDMENTS,
  CONSTITUTION_PARTS,
  CONSTITUTION_PREAMBLE,
  CONSTITUTION_SCHEDULES,
} from '../data';
import { AppView, BareActUnit, LanguageMode, StatuteId } from '../types/legal';
import { loadConstitutionBareAct, searchBareActsSync } from '../utils/lawSearch';

interface ConstitutionExplorerViewProps {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
}

export const ConstitutionExplorerView: React.FC<ConstitutionExplorerViewProps> = ({
  lang,
  onNavigate,
}) => {
  const wantedTab = useHandoff('constitution-tab');
  const [tab, setTab] = useState<
    'preamble' | 'articles-json' | 'parts' | 'schedules' | 'amendments'
  >(() =>
    wantedTab && (CONSTITUTION_TABS as readonly string[]).includes(wantedTab) ? (wantedTab as ConstitutionTab) : 'preamble'
  );
  const [allArticles, setAllArticles] = useState<BareActUnit[]>([]);
  const [artQuery, setArtQuery] = useState('');
  const [expandedArtId, setExpandedArtId] = useState<string | null>('coi-art-21');

  useEffect(() => {
    if (tab === 'articles-json' && allArticles.length === 0) {
      loadConstitutionBareAct().then(setAllArticles).catch(() => {});
    }
  }, [tab, allArticles.length]);

  const filteredArticles = useMemo(() => {
    if (allArticles.length === 0) return [];
    if (!artQuery.trim()) return allArticles.slice(0, 80);
    return searchBareActsSync(allArticles, artQuery, { actFilter: 'COI', limit: 80 });
  }, [allArticles, artQuery]);

  return (
    <div className="space-y-6 pb-16">
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-gold)]">
            <Compass className="w-4 h-4" />
            <span>26 Nov 1949 Adopted · 26 Jan 1950 Enforced</span>
          </div>
          <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {lang === 'hi'
              ? 'भारत का संविधान — प्रस्तावना, 25 भाग, 12 अनुसूचियाँ व संशोधन'
              : lang === 'en'
              ? 'Constitution of India Architecture Explorer'
              : 'Constitution Explorer · संविधान संरचना (प्रस्तावना, भाग व अनुसूचियाँ)'}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('reader', 'constitution')}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-semibold shrink-0 cursor-pointer"
        >
          <BookOpen className="w-4 h-4" />
          <span>{lang === 'hi' ? 'प्रमुख अनुच्छेद पढ़ें' : 'Read Landmark Articles'}</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'preamble', en: 'The Preamble', hi: 'उद्देशिका (प्रस्तावना)' },
            { id: 'articles-json', en: 'All 465 Articles (Bare Text)', hi: 'सभी 465 अनुच्छेद (मूल पाठ)' },
            { id: 'parts', en: '25 Parts (I–XXII)', hi: 'सभी 25 भाग' },
            { id: 'schedules', en: '12 Schedules', hi: '12 अनुसूचियाँ' },
            { id: 'amendments', en: 'Key Amendments', hi: 'प्रमुख संविधान संशोधन' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
              tab === item.id
                ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
                : 'glass-card text-[var(--text-secondary)]'
            }`}
          >
            {lang === 'hi' ? item.hi : lang === 'en' ? item.en : `${item.en} · ${item.hi}`}
          </button>
        ))}
      </div>

      {/* TAB 1: PREAMBLE */}
      {tab === 'preamble' && (
        <div className="grid lg:grid-cols-2 gap-6">
          {lang !== 'hi' && (
            <div className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-[var(--accent-gold)]/30 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-[var(--accent-gold)]">
                <ScrollText className="w-4 h-4" />
                <span>The Constitution of India — Preamble</span>
              </div>
              <p className="font-legal-serif text-lg sm:text-xl text-[var(--text-primary)] leading-relaxed">
                {CONSTITUTION_PREAMBLE.opening}
              </p>
              <div className="font-legal-serif text-xl sm:text-2xl font-bold tracking-wide text-[var(--accent-teal)] py-2 border-y border-[var(--border-subtle)]">
                {CONSTITUTION_PREAMBLE.sovereignLine}
              </div>
              <div className="space-y-2.5 pl-3 border-l-2 border-[var(--accent-gold)]">
                {CONSTITUTION_PREAMBLE.pillars.map((p) => (
                  <p key={p.label} className="font-legal-serif text-base sm:text-lg text-[var(--text-primary)]">
                    <strong className="text-[var(--accent-gold)] tracking-wide">{p.label}</strong>,{' '}
                    {p.detail}
                  </p>
                ))}
              </div>
              <p className="font-legal-serif italic text-base text-[var(--text-secondary)] pt-2">
                {CONSTITUTION_PREAMBLE.closing}
              </p>
              <p className="text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                {CONSTITUTION_PREAMBLE.note}
              </p>
            </div>
          )}

          {(lang === 'hi' || lang === 'bilingual' || lang === 'en') && (
            <div className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-[var(--border-strong)] space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-widest text-[var(--accent-teal)]">
                <ScrollText className="w-4 h-4" />
                <span>भारत का संविधान — उद्देशिका (अधिकृत हिंदी पाठ)</span>
              </div>
              <p className="font-hindi text-base sm:text-lg text-[var(--text-primary)] leading-relaxed">
                <strong>हम, भारत के लोग</strong>, भारत को एक
              </p>
              <div className="font-hindi text-lg sm:text-xl font-bold text-[var(--accent-gold)] py-2 border-y border-[var(--border-subtle)]">
                संपूर्ण प्रभुत्व-संपन्न समाजवादी पंथनिरपेक्ष लोकतंत्रात्मक गणराज्य
              </div>
              <div className="space-y-2.5 pl-3 border-l-2 border-[var(--accent-teal)] font-hindi text-sm sm:text-base text-[var(--text-primary)]">
                <p>बनाने के लिए, तथा उसके समस्त नागरिकों को:</p>
                <p>
                  <strong className="text-[var(--accent-teal)]">न्याय</strong> — सामाजिक, आर्थिक और राजनीतिक;
                </p>
                <p>
                  <strong className="text-[var(--accent-teal)]">विचार, अभिव्यक्ति, विश्वास, धर्म और उपासना की स्वतंत्रता</strong>;
                </p>
                <p>
                  <strong className="text-[var(--accent-teal)]">प्रतिष्ठा और अवसर की समता</strong> प्राप्त कराने के लिए, तथा उन सब में
                </p>
                <p>
                  व्यक्ति की गरिमा और राष्ट्र की एकता और अखंडता सुनिश्चित करने वाली{' '}
                  <strong className="text-[var(--accent-teal)]">बंधुता</strong> बढ़ाने के लिए
                </p>
              </div>
              <p className="font-hindi text-sm sm:text-base text-[var(--text-secondary)] pt-2">
                दृढ़संकल्प होकर अपनी इस संविधान सभा में आज तारीख 26 नवंबर, 1949 ई. (मिति मार्गशीर्ष शुक्ला सप्तमी, संवत् दो हजार छह विक्रमी) को एतद्द्वारा इस संविधान को अंगीकृत, अधिनियमित और आत्मार्पित करते हैं।
              </p>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: 25 PARTS */}
      {tab === 'parts' && (
        <div className="grid md:grid-cols-2 gap-4">
          {CONSTITUTION_PARTS.map((pt) => (
            <div key={pt.partNumber} className="glass-card rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                  {pt.partNumber}
                </span>
                <span className="font-mono-code text-xs text-[var(--accent-gold)]">
                  {pt.articlesRange}
                </span>
              </div>
              <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                {pt.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{pt.keyTopics}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: 12 SCHEDULES */}
      {tab === 'schedules' && (
        <div className="grid md:grid-cols-2 gap-4">
          {CONSTITUTION_SCHEDULES.map((sch) => (
            <div key={sch.number} className="glass-card rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]">
                  Schedule {sch.number} · अनुसूची {sch.number}
                </span>
                <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                  {sch.articlesLinked}
                </span>
              </div>
              <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                {sch.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {sch.keyDetails}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: LANDMARK AMENDMENTS */}
      {tab === 'amendments' && (
        <div className="space-y-3">
          {CONSTITUTION_AMENDMENTS.map((am) => (
            <div key={am.number} className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                    {am.number} ({am.year})
                  </span>
                  <span className="text-xs font-semibold text-[var(--accent-gold)]">
                    {am.knownAs}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {am.keyChanges}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 5: ALL 465 ARTICLES BARE-ACT JSON DIRECTORY */}
      {tab === 'articles-json' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-legal-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                  {lang === 'hi'
                    ? 'पूर्ण भारतीय संविधान डेटाबेस — सभी 465 अनुच्छेद (Open JSON)'
                    : 'Complete Constitution of India Bare-Act Directory — All 465 Articles'}
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Search any Article number (e.g. 14, 19, 21A, 32, 44, 51A, 243, 279A, 300A, 356, 368) or keyword to inspect verbatim text.
                </p>
              </div>
              <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                {allArticles.length || 465} Articles Indexed
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[var(--accent-teal)] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Search all 465 Constitutional Articles"
                value={artQuery}
                onChange={(e) => setArtQuery(e.target.value)}
                placeholder="Type Article number (14, 21, 21A, 32, 243, 279A, 300A, 368) or keyword (Panchayat, GST, Writ, President)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['14', '19', '21', '21A', '32', '44', '51A', '72', '124', '226', '243', '279A', '300A', '352', '368'].map(
                (num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setArtQuery(artQuery === num ? '' : num)}
                    className={`font-mono-code text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer transition ${
                      artQuery === num
                        ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                        : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    Art. {num}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredArticles.map((art) => {
              const expanded = expandedArtId === art.id;
              return (
                <div key={art.id} className="glass-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setExpandedArtId(expanded ? null : art.id)}
                    className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[var(--bg-card-hover)] transition cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                      <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] shrink-0">
                        {art.label}
                      </span>
                      <span className="font-legal-serif text-sm sm:text-base font-bold text-[var(--text-primary)]">
                        {art.title}
                      </span>
                    </div>
                    {expanded ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>
                  {expanded && (
                    <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]/50">
                      <p className="whitespace-pre-wrap text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {art.text}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
