import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookMarked,
  ExternalLink,
  Gavel,
  Landmark,
  Link2,
  MapPin,
  PenTool,
  Scale,
  Search,
} from 'lucide-react';
import {
  COURT_FORUMS,
  COURT_TERMINOLOGY,
  CourtForum,
  HIGH_COURTS,
  JUDICIARY_QUICK_LINKS,
  JUDICIARY_STATS,
  SUPREME_COURT,
} from '../data/judiciaryData';
import { STATE_LAWS_EXPLORER } from '../data/citizenAndGovData';
import { AppView, LanguageMode } from '../types/legal';
import { t } from '../utils/i18n';

interface JudiciaryExplorerViewProps {
  lang: LanguageMode;
  onNavigate?: (view: AppView) => void;
}

type JudiciaryTab = 'sc' | 'hc' | 'forums' | 'status' | 'terms';

const FORUM_CATEGORIES: (CourtForum['category'] | 'ALL')[] = [
  'ALL',
  'Subordinate Courts',
  'Consumer Commissions',
  'Tribunals',
  'ADR & Legal Aid',
];

const FORUM_CATEGORY_HI: Record<CourtForum['category'] | 'ALL', string> = {
  ALL: 'सभी',
  'Subordinate Courts': 'अधीनस्थ न्यायालय',
  'Consumer Commissions': 'उपभोक्ता आयोग',
  Tribunals: 'अधिकरण',
  'ADR & Legal Aid': 'ADR एवं विधिक सहायता',
};

const STATE_NAME_BY_CODE: Record<string, { en: string; hi: string }> = Object.fromEntries(
  STATE_LAWS_EXPLORER.map((s) => [s.stateCode, { en: s.stateNameEn, hi: s.stateNameHi }])
);

/** High Court(s) having jurisdiction over a State / UT code. */
export function highCourtsForState(code: string) {
  return HIGH_COURTS.filter((hc) => hc.jurisdiction.includes(code));
}

const norm = (s: string) => s.toLowerCase().normalize('NFC');

const ExtLink: React.FC<{ href: string; children: React.ReactNode; className?: string }> = ({
  href,
  children,
  className = '',
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal)] hover:underline ${className}`}
  >
    <span>{children}</span>
    <ExternalLink className="w-3 h-3 shrink-0" />
  </a>
);

export const JudiciaryExplorerView: React.FC<JudiciaryExplorerViewProps> = ({ lang, onNavigate }) => {
  const [tab, setTab] = useState<JudiciaryTab>('hc');
  const [hcQuery, setHcQuery] = useState('');
  const [hcState, setHcState] = useState<string>('ALL');
  const [forumCat, setForumCat] = useState<CourtForum['category'] | 'ALL'>('ALL');
  const [forumQuery, setForumQuery] = useState('');
  const [termQuery, setTermQuery] = useState('');

  const isHi = lang === 'hi';

  const filteredHighCourts = useMemo(() => {
    const q = norm(hcQuery.trim());
    return HIGH_COURTS.filter((hc) => {
      if (hcState !== 'ALL' && !hc.jurisdiction.includes(hcState)) return false;
      if (!q) return true;
      const hay = [
        hc.nameEn,
        hc.nameHi,
        hc.principalSeat,
        ...hc.benches,
        ...hc.jurisdiction,
        ...hc.jurisdiction.map((c) => STATE_NAME_BY_CODE[c]?.en || ''),
        ...hc.jurisdiction.map((c) => STATE_NAME_BY_CODE[c]?.hi || ''),
      ].join(' ');
      return norm(hay).includes(q);
    }).sort((a, b) => a.nameEn.localeCompare(b.nameEn));
  }, [hcQuery, hcState]);

  const filteredForums = useMemo(() => {
    const q = norm(forumQuery.trim());
    return COURT_FORUMS.filter((f) => {
      if (forumCat !== 'ALL' && f.category !== forumCat) return false;
      if (!q) return true;
      return norm([f.nameEn, f.nameHi, f.law, f.hierarchy, f.appealTo].join(' ')).includes(q);
    });
  }, [forumCat, forumQuery]);

  const filteredTerms = useMemo(() => {
    const q = norm(termQuery.trim());
    if (!q) return COURT_TERMINOLOGY;
    return COURT_TERMINOLOGY.filter((term) =>
      norm([term.term, term.hi, term.meaningEn, term.meaningHi].join(' ')).includes(q)
    );
  }, [termQuery]);

  const tabs: { id: JudiciaryTab; icon: React.ReactNode; en: string; hi: string; count?: number }[] = [
    { id: 'sc', icon: <Landmark className="w-4 h-4" />, en: 'Supreme Court', hi: 'सर्वोच्च न्यायालय' },
    { id: 'hc', icon: <Scale className="w-4 h-4" />, en: 'High Courts', hi: 'उच्च न्यायालय', count: JUDICIARY_STATS.highCourts },
    { id: 'forums', icon: <Gavel className="w-4 h-4" />, en: 'Courts & Tribunals', hi: 'न्यायालय एवं अधिकरण', count: JUDICIARY_STATS.forums },
    { id: 'status', icon: <Link2 className="w-4 h-4" />, en: 'Case Status & e-Courts', hi: 'केस स्टेटस व ई-कोर्ट्स' },
    { id: 'terms', icon: <BookMarked className="w-4 h-4" />, en: 'Court Terminology', hi: 'न्यायालयी शब्दावली', count: COURT_TERMINOLOGY.length },
  ];

  const inputCls =
    'w-full pl-9 pr-3 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]';
  const chipCls = (active: boolean) =>
    `px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer whitespace-nowrap ${
      active
        ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
        : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
    }`;

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-code text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
            {t(lang, 'Judiciary Explorer', 'न्यायपालिका दर्पण')} · SC · {JUDICIARY_STATS.highCourts} HCs ·{' '}
            {JUDICIARY_STATS.tribunals} {t(lang, 'Tribunals', 'अधिकरण')}
          </span>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('draft-studio')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold shadow-sm cursor-pointer"
            >
              <PenTool className="w-4 h-4" />
              <span>{isHi ? 'न्यायालय-वार प्रारूप (ड्राफ्टिंग स्टूडियो) →' : 'Court-wise drafts in Drafting Studio →'}</span>
            </button>
          )}
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {isHi
            ? 'भारतीय न्यायपालिका — सर्वोच्च न्यायालय, 25 उच्च न्यायालय, अधीनस्थ न्यायालय एवं अधिकरण'
            : 'Indian Judiciary — Supreme Court, 25 High Courts, Subordinate Courts & Tribunals'}
        </h1>
        <div className="flex items-start gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="font-hindi">
            {isHi
              ? 'पीठ (बेंच), क्षेत्राधिकार, आर्थिक सीमाएँ और वेबसाइट समय-समय पर बदलती हैं। कोई भी मामला दायर करने से पहले संबंधित न्यायालय की आधिकारिक वेबसाइट / ecourts.gov.in पर वर्तमान नियम अवश्य जाँचें। यह विधिक सलाह नहीं है।'
              : 'Benches, jurisdiction, pecuniary limits and websites are revised from time to time. Always verify current rules on the court’s official website / ecourts.gov.in before filing. This is not legal advice.'}
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
          {tabs.map((tItem) => {
            const active = tab === tItem.id;
            return (
              <button
                key={tItem.id}
                type="button"
                onClick={() => setTab(tItem.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  active
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-md'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tItem.icon}
                <span>{isHi ? tItem.hi : tItem.en}</span>
                {typeof tItem.count === 'number' && (
                  <span className="font-mono-code text-[10px] px-1.5 rounded bg-black/20">{tItem.count}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUPREME COURT */}
      {tab === 'sc' && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border border-[var(--border-strong)]">
          <div className="border-b border-[var(--border-subtle)] pb-4 space-y-1">
            <span className="font-mono-code text-xs text-[var(--accent-gold)] font-bold">
              {SUPREME_COURT.constitutionalBasis} · {t(lang, 'Est.', 'स्थापना')} {SUPREME_COURT.established}
            </span>
            <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {lang === 'bilingual'
                ? `${SUPREME_COURT.nameEn} (${SUPREME_COURT.nameHi})`
                : isHi
                ? SUPREME_COURT.nameHi
                : SUPREME_COURT.nameEn}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              <MapPin className="inline w-3.5 h-3.5 mr-1" />
              {SUPREME_COURT.seat} · {SUPREME_COURT.sanctionedStrength}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-mono-code uppercase text-[var(--text-muted)] font-bold mb-2">
              {t(lang, 'Jurisdiction', 'क्षेत्राधिकार')}
            </h3>
            <ul className="space-y-2 list-disc pl-5 text-sm text-[var(--text-primary)] font-hindi">
              {(isHi ? SUPREME_COURT.jurisdictionHi : SUPREME_COURT.jurisdictionEn).map((j, i) => (
                <li key={i}>
                  {j}
                  {lang === 'bilingual' && (
                    <div className="text-xs text-[var(--text-muted)]">{SUPREME_COURT.jurisdictionHi[i]}</div>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SUPREME_COURT.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-xs font-semibold text-[var(--accent-teal)]"
              >
                <span>{l.label}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* HIGH COURTS */}
      {tab === 'hc' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 grid sm:grid-cols-[1fr_auto] gap-3 items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={hcQuery}
                onChange={(e) => setHcQuery(e.target.value)}
                aria-label={t(lang, 'Search High Courts', 'उच्च न्यायालय खोजें')}
                placeholder={isHi ? 'न्यायालय, शहर, बेंच या राज्य खोजें (जैसे लखनऊ, Nagpur)…' : 'Search court, city, bench or state (e.g. Lucknow, Nagpur)…'}
                className={inputCls}
              />
            </div>
            <select
              value={hcState}
              onChange={(e) => setHcState(e.target.value)}
              aria-label={t(lang, 'Filter by State / UT', 'राज्य / संघ राज्य क्षेत्र से फ़िल्टर')}
              className="px-3 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
            >
              <option value="ALL">{t(lang, 'All States & UTs (36)', 'सभी राज्य व संघ राज्य क्षेत्र (36)')}</option>
              {STATE_LAWS_EXPLORER.map((s) => (
                <option key={s.stateCode} value={s.stateCode}>
                  {s.stateCode} · {isHi ? s.stateNameHi : s.stateNameEn}
                  {s.kind === 'ut' ? ' (UT)' : ''}
                </option>
              ))}
            </select>
          </div>
          <p className="text-xs text-[var(--text-muted)] font-mono-code">
            {filteredHighCourts.length} / {HIGH_COURTS.length} {t(lang, 'High Courts', 'उच्च न्यायालय')}
          </p>
          {filteredHighCourts.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
              {t(lang, 'No High Court matches your search.', 'कोई उच्च न्यायालय नहीं मिला।')}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredHighCourts.map((hc) => (
                <div key={hc.id} className="glass-card rounded-2xl p-5 space-y-3 border-l-4 border-[var(--accent-teal)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-code text-[11px] text-[var(--accent-gold)] font-bold">
                      {t(lang, 'Est.', 'स्थापना')} {hc.established}
                    </span>
                    <span className="font-mono-code text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                      {hc.jurisdiction.join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)] leading-snug">
                    {isHi ? hc.nameHi : hc.nameEn}
                    {lang === 'bilingual' && (
                      <span className="block text-sm font-hindi text-[var(--text-secondary)]">{hc.nameHi}</span>
                    )}
                  </h3>
                  <dl className="text-xs space-y-1.5 text-[var(--text-secondary)]">
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">{t(lang, 'Principal seat', 'प्रधान पीठ')}: </dt>
                      <dd className="inline">{hc.principalSeat}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">{t(lang, 'Benches', 'पीठ')}: </dt>
                      <dd className="inline">{hc.benches.length ? hc.benches.join(', ') : '—'}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[var(--text-primary)]">{t(lang, 'Jurisdiction', 'क्षेत्राधिकार')}: </dt>
                      <dd className="inline font-hindi">
                        {hc.jurisdiction
                          .map((c) => (isHi ? STATE_NAME_BY_CODE[c]?.hi : STATE_NAME_BY_CODE[c]?.en) || c)
                          .join(', ')}
                      </dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    <ExtLink href={hc.website}>{t(lang, 'Official website', 'आधिकारिक वेबसाइट')}</ExtLink>
                    <ExtLink href="https://hcservices.ecourts.gov.in/">{t(lang, 'Case status', 'केस स्टेटस')}</ExtLink>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* COURTS, COMMISSIONS & TRIBUNALS */}
      {tab === 'forums' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={forumQuery}
                onChange={(e) => setForumQuery(e.target.value)}
                aria-label={t(lang, 'Search courts and tribunals', 'न्यायालय व अधिकरण खोजें')}
                placeholder={isHi ? 'जैसे NCLT, उपभोक्ता, GST, रेलवे, मोटर दुर्घटना…' : 'e.g. NCLT, consumer, GST, railway, motor accident…'}
                className={inputCls}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {FORUM_CATEGORIES.map((cat) => (
                <button key={cat} type="button" onClick={() => setForumCat(cat)} className={chipCls(forumCat === cat)}>
                  {isHi ? FORUM_CATEGORY_HI[cat] : cat === 'ALL' ? 'All' : cat}
                  <span className="ml-1 opacity-70">
                    {cat === 'ALL' ? COURT_FORUMS.length : COURT_FORUMS.filter((f) => f.category === cat).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {filteredForums.length === 0 ? (
            <div className="glass-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
              {t(lang, 'No forum matches your search.', 'कोई मंच नहीं मिला।')}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {filteredForums.map((f) => (
                <div key={f.id} className="glass-card rounded-2xl p-5 space-y-2">
                  <span className="font-mono-code text-[10px] px-2 py-0.5 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
                    {isHi ? FORUM_CATEGORY_HI[f.category] : f.category}
                  </span>
                  <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                    {isHi ? f.nameHi : f.nameEn}
                    {lang === 'bilingual' && (
                      <span className="block text-sm font-hindi text-[var(--text-secondary)]">{f.nameHi}</span>
                    )}
                  </h3>
                  <div className="text-[11px] font-mono-code text-[var(--accent-teal)]">{f.law}</div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{f.hierarchy}</p>
                  <p className="text-xs">
                    <span className="font-semibold text-[var(--text-primary)]">{t(lang, 'Appeal to', 'अपील')}: </span>
                    <span className="text-[var(--text-secondary)]">{f.appealTo}</span>
                  </p>
                  <ExtLink href={f.website}>{t(lang, 'Official portal', 'आधिकारिक पोर्टल')}</ExtLink>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* CASE STATUS & e-COURTS */}
      {tab === 'status' && (
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...JUDICIARY_QUICK_LINKS, { id: 'q-sc-status', en: 'Supreme Court Case Status', hi: 'सुप्रीम कोर्ट केस स्टेटस', url: 'https://www.sci.gov.in/case-status-case-no/' }].map((q) => (
              <a
                key={q.id}
                href={q.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card rounded-2xl p-5 flex flex-col gap-2 hover:border-[var(--accent-teal)] border border-transparent transition"
              >
                <span className="font-legal-serif text-base font-bold text-[var(--text-primary)]">
                  {isHi ? q.hi : q.en}
                </span>
                {lang === 'bilingual' && <span className="text-xs font-hindi text-[var(--text-secondary)]">{q.hi}</span>}
                <span className="inline-flex items-center gap-1 text-xs font-mono-code text-[var(--accent-teal)] break-all">
                  {q.url.replace(/^https:\/\//, '')}
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </span>
              </a>
            ))}
          </div>
          <div className="glass-card rounded-2xl p-5 text-xs text-[var(--text-secondary)] space-y-1.5 font-hindi">
            <p className="font-semibold text-[var(--text-primary)]">{t(lang, 'How to track a case', 'केस कैसे ट्रैक करें')}</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li>{t(lang, 'District courts: enter the 16-character CNR number on services.ecourts.gov.in or the eCourts Services app.', 'जिला न्यायालय: services.ecourts.gov.in या eCourts Services ऐप पर 16-अंकीय CNR नंबर डालें।')}</li>
              <li>{t(lang, 'High Courts: choose the court and bench on hcservices.ecourts.gov.in, then search by case number, party name or advocate.', 'उच्च न्यायालय: hcservices.ecourts.gov.in पर न्यायालय व पीठ चुनें, फिर केस नंबर, पक्षकार या अधिवक्ता के नाम से खोजें।')}</li>
              <li>{t(lang, 'Supreme Court: use the case-status page on sci.gov.in (diary number or case number).', 'सुप्रीम कोर्ट: sci.gov.in पर डायरी नंबर या केस नंबर से स्टेटस देखें।')}</li>
            </ol>
          </div>
        </div>
      )}

      {/* TERMINOLOGY */}
      {tab === 'terms' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={termQuery}
                onChange={(e) => setTermQuery(e.target.value)}
                aria-label={t(lang, 'Search court terms', 'न्यायालयी शब्द खोजें')}
                placeholder={isHi ? 'जैसे CNR, कैविएट, जमानत…' : 'e.g. CNR, caveat, bail…'}
                className={inputCls}
              />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {filteredTerms.map((term) => (
              <div key={term.term} className="glass-card rounded-2xl p-5 space-y-1.5">
                <h3 className="font-legal-serif text-base font-bold text-[var(--text-primary)]">
                  {term.term} <span className="font-hindi text-sm text-[var(--accent-gold)]">· {term.hi}</span>
                </h3>
                {!isHi && <p className="text-xs text-[var(--text-secondary)]">{term.meaningEn}</p>}
                {lang !== 'en' && <p className="text-xs font-hindi text-[var(--text-secondary)]">{term.meaningHi}</p>}
              </div>
            ))}
            {filteredTerms.length === 0 && (
              <div className="glass-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)] md:col-span-2">
                {t(lang, 'No term found.', 'कोई शब्द नहीं मिला।')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default JudiciaryExplorerView;
