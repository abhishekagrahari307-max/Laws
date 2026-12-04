import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Fingerprint,
  Gavel,
  GraduationCap,
  HardHat,
  Handshake,
  History,
  House,
  Landmark,
  Leaf,
  MapPin,
  PenTool,
  Receipt,
  ScrollText,
  Search,
  ShieldAlert,
  Siren,
  Sparkles,
  Users,
} from 'lucide-react';
import { ALL_STATUTES, CATALOG_COUNTS, STATUTE_BY_ID, STATUTE_VERIFICATION } from '../../data/catalogMeta';
import { CONSTITUTION_AMENDMENTS, CONSTITUTION_PARTS, CONSTITUTION_SCHEDULES } from '../../data/constitutionData';
import { CONSTITUTION_FACTS, ConstitutionTab, LAW_CATEGORIES, LawCategoryId } from '../../data/homeData';
import { OFFICIAL_SOURCE } from '../../data/siteMeta';
import { handleCardTiltLeave, handleCardTiltMove } from '../../hooks/useEffects';
import type { AppView, LanguageMode, UserMode } from '../../types/legal';
import { setHandoff } from '../../utils/intentHandoff';
import { loadRecentSearches, POPULAR_SEARCHES, RECENT_SEARCHES_EVENT } from '../../utils/recentSearches';
import { HomeNavigate, pick, pickBoth, SectionHeader, SourceLine, StatTile } from './HomeShared';

/* ───────────── 02 · Live dashboard ───────────── */

interface DashboardProps {
  lang: LanguageMode;
  userMode: UserMode;
  onNavigate: HomeNavigate;
  onOpenSearch: (query?: string) => void;
  studiedCount: number;
  masteredCount: number;
  bookmarksCount: number;
}

export const HomeDashboard: React.FC<DashboardProps> = ({ lang, userMode, onNavigate, onOpenSearch, studiedCount, masteredCount, bookmarksCount }) => {
  const [recentSearches, setRecentSearches] = useState<string[]>(() => loadRecentSearches());
  useEffect(() => {
    const refresh = () => setRecentSearches(loadRecentSearches());
    window.addEventListener(RECENT_SEARCHES_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(RECENT_SEARCHES_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const stats: { id: string; value: string; en: string; hi: string; view: AppView; icon: React.ReactNode }[] = [
    { id: 'acts', value: `${CATALOG_COUNTS.statutes}`, en: 'Central & sectoral Acts', hi: 'केंद्रीय व विभागीय अधिनियम', view: 'reader', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'sections', value: CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN'), en: 'Bare-act sections', hi: 'अधिनियम धाराएँ', view: 'reader', icon: <ScrollText className="w-4 h-4" /> },
    { id: 'articles', value: `${CATALOG_COUNTS.constitutionArticles}`, en: 'Constitution article entries', hi: 'संविधान अनुच्छेद प्रविष्टियाँ', view: 'constitution-explorer', icon: <Compass className="w-4 h-4" /> },
    { id: 'states', value: `${CATALOG_COUNTS.statesAndUts}`, en: 'States & UTs', hi: 'राज्य व संघ राज्य क्षेत्र', view: 'citizen-gov-hub', icon: <MapPin className="w-4 h-4" /> },
    { id: 'hc', value: `SC + ${CATALOG_COUNTS.highCourts}`, en: 'Supreme & High Courts', hi: 'सर्वोच्च व उच्च न्यायालय', view: 'judiciary', icon: <Landmark className="w-4 h-4" /> },
    { id: 'forums', value: `${CATALOG_COUNTS.courtForums}`, en: 'Courts, commissions & tribunals', hi: 'न्यायालय, आयोग व अधिकरण', view: 'judiciary', icon: <Gavel className="w-4 h-4" /> },
    { id: 'templates', value: `${CATALOG_COUNTS.draftTemplates}`, en: 'Drafting templates', hi: 'प्रारूप टेम्पलेट', view: 'draft-studio', icon: <PenTool className="w-4 h-4" /> },
    { id: 'depts', value: `${CATALOG_COUNTS.departments}`, en: 'Ministries & departments', hi: 'मंत्रालय व विभाग', view: 'citizen-gov-hub', icon: <Building2 className="w-4 h-4" /> },
    { id: 'rights', value: `${CATALOG_COUNTS.rightsModules}`, en: 'Citizen-rights modules', hi: 'नागरिक अधिकार मॉड्यूल', view: 'citizen-gov-hub', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'portals', value: `${CATALOG_COUNTS.openPortals}`, en: 'Official portals', hi: 'आधिकारिक पोर्टल', view: 'citizen-gov-hub', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  const citizenActions = [
    { id: 'cyber', tag: '1930 · CYBER FRAUD', en: 'Report cyber fraud fast — bank & 1930 complaint draft', hi: 'साइबर ठगी तुरंत रिपोर्ट करें — बैंक व 1930 शिकायत प्रारूप', go: () => onNavigate('drafts', 'all', 'cyber1930'), tone: 'text-rose-400' },
    { id: 'rti', tag: 'RTI · SEC. 6(1)', en: 'Auto-fill an RTI application (Hindi & English)', hi: 'RTI आवेदन ऑटो-फ़िल करें (हिंदी व English)', go: () => onNavigate('drafts', 'all', 'rti'), tone: 'text-[var(--accent-gold)]' },
    { id: 'cheque', tag: 'NI ACT · SEC. 138', en: 'Cheque-bounce demand notice + deadline calculator', hi: 'चेक बाउंस मांग नोटिस + समय-सीमा कैलकुलेटर', go: () => onNavigate('drafts', 'all', 'cheque138'), tone: 'text-[var(--accent-teal)]' },
    { id: 'fir', tag: 'BNSS · SEC. 173', en: 'Zero FIR police complaint', hi: 'ज़ीरो FIR पुलिस शिकायत', go: () => onNavigate('drafts', 'all', 'fir'), tone: 'text-emerald-400' },
  ];
  const studentActions = [
    { id: 'coi', tag: `${CATALOG_COUNTS.constitutionArticles} ARTICLES`, en: 'Full Constitution article directory', hi: 'संपूर्ण संविधान अनुच्छेद निर्देशिका', go: () => onNavigate('constitution-explorer'), tone: 'text-[var(--accent-gold)]' },
    { id: 'mapper', tag: `${CATALOG_COUNTS.criminalMappings + CATALOG_COUNTS.gazetteIpcBnsMappings} MAPS`, en: 'CrPC / IPC / IEA → BNSS / BNS / BSA', hi: 'CrPC / IPC / IEA → BNSS / BNS / BSA', go: () => onNavigate('mapper'), tone: 'text-[var(--accent-teal)]' },
    { id: 'ai', tag: 'OFFLINE · VIDHIAI', en: 'Section & case explainer grounded in bare acts', hi: 'मूल अधिनियमों पर आधारित धारा व निर्णय व्याख्या', go: () => onNavigate('ai-assistant'), tone: 'text-[var(--accent-teal)]' },
    { id: 'mcq', tag: `${CATALOG_COUNTS.mcqs} MCQs`, en: 'Judiciary, LLB & UPSC practice quiz', hi: 'न्यायिक सेवा, LLB व UPSC अभ्यास प्रश्नोत्तरी', go: () => onNavigate('mcq'), tone: 'text-emerald-400' },
  ];
  const actions = userMode === 'citizen' ? citizenActions : studentActions;

  return (
    <section id="home-dashboard" aria-labelledby="home-dashboard-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={2}
        headingId="home-dashboard-title"
        eyebrowEn="Live dashboard"
        eyebrowHi="लाइव डैशबोर्ड"
        titleEn="The whole legal platform at a glance"
        titleHi="एक नज़र में संपूर्ण विधि मंच"
        descEn="Every figure is counted from the data inside the app — tap any tile to open it."
        descHi="हर आँकड़ा ऐप के अपने डेटा से गिना गया है — किसी भी टाइल पर टैप कर खोलें।"
        action={
          <button type="button" onClick={() => onNavigate('workspace')} className="btn-glass px-3 py-2 text-xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
            {pick(lang, `${bookmarksCount} bookmarks · ${studiedCount} studied · ${masteredCount} cards`, `बुकमार्क ${bookmarksCount} · पढ़े ${studiedCount} · कार्ड ${masteredCount}`)}
          </button>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
        {stats.map((st) => (
          <StatTile key={st.id} value={st.value} label={pick(lang, st.en, st.hi)} icon={st.icon} onClick={() => onNavigate(st.view)} />
        ))}
      </div>

      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
            <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
            {userMode === 'citizen'
              ? pick(lang, 'Citizen quick actions', 'नागरिक त्वरित सहायता')
              : pick(lang, 'Student & exam quick actions', 'विद्यार्थी व परीक्षा त्वरित कार्य')}
          </div>
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            {userMode === 'citizen'
              ? 'NALSA 15100 · Cyber 1930'
              : pick(lang, 'Switch to “Citizen” in the top bar for help tools', 'सहायता टूल्स के लिए ऊपर “नागरिक” चुनें')}
          </span>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {actions.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={a.go}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-left space-y-1 cursor-pointer transition"
            >
              <span className={`block font-mono-code text-[11px] font-bold ${a.tone}`}>{a.tag}</span>
              <span className="block text-xs sm:text-sm font-bold text-[var(--text-primary)]">{pick(lang, a.en, a.hi)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-3">
        <div className="glass-card rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase text-[var(--accent-teal)] font-bold">
            <History className="w-3.5 h-3.5" aria-hidden="true" />
            {pick(lang, 'Recent searches', 'हाल की खोजें')}
          </div>
          {recentSearches.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              {pick(lang, 'No searches yet. Your searches are saved only on this device.', 'अभी कोई खोज नहीं। आपकी खोजें केवल इसी डिवाइस पर सहेजी जाती हैं।')}
            </p>
          ) : (
            <div className="flex flex-wrap gap-1.5">
              {recentSearches.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => onOpenSearch(q)}
                  className="px-2.5 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] hover:border-[var(--accent-teal)] cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="glass-card rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase text-[var(--accent-gold)] font-bold">
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            {pick(lang, 'Popular searches', 'लोकप्रिय खोजें')}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_SEARCHES.map((p) => (
              <button
                key={p.q}
                type="button"
                onClick={() => onOpenSearch(p.q)}
                className="px-2.5 py-1 rounded-lg bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-semibold cursor-pointer"
              >
                {lang === 'hi' ? p.hi : p.q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ───────────── 03 · Constitution explorer ───────────── */

export const HomeConstitution: React.FC<{ lang: LanguageMode; onNavigate: HomeNavigate }> = ({ lang, onNavigate }) => {
  const openTab = (tab: ConstitutionTab) => {
    setHandoff('constitution-tab', tab);
    onNavigate('constitution-explorer');
  };
  const verify = STATUTE_VERIFICATION.constitution;
  const tabs: { tab: ConstitutionTab; en: string; hi: string }[] = [
    { tab: 'preamble', en: 'Preamble', hi: 'प्रस्तावना' },
    { tab: 'parts', en: `${CONSTITUTION_PARTS.length} Parts`, hi: `${CONSTITUTION_PARTS.length} भाग` },
    { tab: 'schedules', en: `${CONSTITUTION_SCHEDULES.length} Schedules`, hi: `${CONSTITUTION_SCHEDULES.length} अनुसूचियाँ` },
    { tab: 'amendments', en: 'Amendments', hi: 'संशोधन' },
    { tab: 'articles-json', en: 'Search all articles', hi: 'सभी अनुच्छेद खोजें' },
  ];

  return (
    <section id="home-constitution" aria-labelledby="home-constitution-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={3}
        headingId="home-constitution-title"
        eyebrowEn="Constitution explorer"
        eyebrowHi="संविधान एक्सप्लोरर"
        titleEn="The Constitution of India, Part by Part"
        titleHi="भारत का संविधान — भाग-दर-भाग"
        descEn={`Adopted ${CONSTITUTION_FACTS.adopted} and in force from ${CONSTITUTION_FACTS.commenced}. Read the Preamble, every Part and Schedule, and the amendments that shaped it.`}
        descHi={`${CONSTITUTION_FACTS.adoptedHi} को अंगीकृत, ${CONSTITUTION_FACTS.commencedHi} से प्रवृत्त। प्रस्तावना, सभी भाग, अनुसूचियाँ और प्रमुख संशोधन पढ़ें।`}
        action={
          <button type="button" onClick={() => onNavigate('reader', 'constitution')} className="btn-3d px-4 py-2.5 text-xs sm:text-sm">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            {pick(lang, 'Read the Constitution', 'संविधान पढ़ें')}
          </button>
        }
      />

      <div className="grid lg:grid-cols-12 gap-3 sm:gap-4">
        <div className="lg:col-span-5 grid grid-cols-2 gap-2.5 sm:gap-3 content-start">
          <StatTile
            value={`${CONSTITUTION_FACTS.originalArticles}`}
            label={pick(lang, 'Articles as originally adopted', 'मूल रूप से अंगीकृत अनुच्छेद')}
            sub={pick(lang, `${CATALOG_COUNTS.constitutionArticles} article entries here, incl. inserted ones (21A, 51A…)`, `यहाँ ${CATALOG_COUNTS.constitutionArticles} अनुच्छेद प्रविष्टियाँ, जोड़े गए अनुच्छेदों (21A, 51A…) सहित`)}
            onClick={() => openTab('articles-json')}
          />
          <StatTile
            value={`${CONSTITUTION_FACTS.originalParts} → ${CONSTITUTION_PARTS.length}`}
            label={pick(lang, 'Parts: original → today', 'भाग: मूल → वर्तमान')}
            sub={pick(lang, 'IVA, IXA, IXB, XIVA inserted; VII repealed', 'IVA, IXA, IXB, XIVA जोड़े गए; VII निरसित')}
            onClick={() => openTab('parts')}
          />
          <StatTile
            value={`${CONSTITUTION_FACTS.originalSchedules} → ${CONSTITUTION_SCHEDULES.length}`}
            label={pick(lang, 'Schedules: original → today', 'अनुसूचियाँ: मूल → वर्तमान')}
            onClick={() => openTab('schedules')}
          />
          <StatTile
            value={`${CONSTITUTION_AMENDMENTS.length}`}
            label={pick(lang, 'Landmark amendments explained', 'प्रमुख संशोधनों की व्याख्या')}
            onClick={() => openTab('amendments')}
          />
        </div>

        <div className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-5 space-y-4 min-w-0">
          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button key={t.tab} type="button" onClick={() => openTab(t.tab)} className="btn-glass px-3 py-2 text-xs">
                {pick(lang, t.en, t.hi)}
                <ArrowRight className="w-3.5 h-3.5 text-[var(--accent-teal)]" aria-hidden="true" />
              </button>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-gold)] mb-2">
              {pick(lang, 'Amendment timeline', 'संशोधन समयरेखा')}
            </h3>
            <ol className="flex gap-2 overflow-x-auto no-scrollbar pb-1 snap-x">
              {CONSTITUTION_AMENDMENTS.map((a) => (
                <li key={a.number} className="snap-start shrink-0 w-[11.5rem]">
                  <button
                    type="button"
                    onClick={() => openTab('amendments')}
                    className="w-full h-full text-left p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] transition cursor-pointer"
                  >
                    <span className="block font-mono-code text-[11px] font-bold text-[var(--accent-teal)]">{a.year}</span>
                    <span className="block text-xs font-bold text-[var(--text-primary)] mt-0.5">{a.number}</span>
                    <span className="block text-[11px] text-[var(--text-secondary)] leading-snug line-clamp-2 mt-0.5">{a.knownAs}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <SourceLine lang={lang} sourceName={verify.officialPortalName} sourceUrl={verify.officialUrl} />
        </div>
      </div>
    </section>
  );
};

/* ───────────── 04 · 10 law categories ───────────── */

const CATEGORY_ICONS: Record<LawCategoryId, React.ReactNode> = {
  criminal: <Siren className="w-5 h-5" aria-hidden="true" />,
  civil: <Handshake className="w-5 h-5" aria-hidden="true" />,
  corporate: <Briefcase className="w-5 h-5" aria-hidden="true" />,
  tax: <Receipt className="w-5 h-5" aria-hidden="true" />,
  property: <House className="w-5 h-5" aria-hidden="true" />,
  cyber: <Fingerprint className="w-5 h-5" aria-hidden="true" />,
  family: <Users className="w-5 h-5" aria-hidden="true" />,
  labour: <HardHat className="w-5 h-5" aria-hidden="true" />,
  education: <GraduationCap className="w-5 h-5" aria-hidden="true" />,
  environmental: <Leaf className="w-5 h-5" aria-hidden="true" />,
};

const stripEmoji = (s: string) => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();

export const HomeLawCategories: React.FC<{ lang: LanguageMode; onNavigate: HomeNavigate }> = ({ lang, onNavigate }) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section id="home-categories" aria-labelledby="home-categories-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={4}
        headingId="home-categories-title"
        eyebrowEn="Law categories"
        eyebrowHi="विधि श्रेणियाँ"
        titleEn="10 areas of Indian law"
        titleHi="भारतीय विधि के 10 क्षेत्र"
        descEn={`Start from the problem, not the Act. Each area links to the Acts that cover it among the ${CATALOG_COUNTS.statutes} in the reader.`}
        descHi={`अधिनियम नहीं, अपनी समस्या से शुरू करें। हर क्षेत्र रीडर के ${CATALOG_COUNTS.statutes} अधिनियमों में से संबंधित अधिनियमों से जुड़ा है।`}
      />

      <div className="grid sm:grid-cols-2 xl:grid-cols-5 gap-3">
        {LAW_CATEGORIES.map((c) => {
          const first = STATUTE_BY_ID[c.statutes[0]];
          return (
            <article
              key={c.id}
              onMouseMove={handleCardTiltMove}
              onMouseLeave={handleCardTiltLeave}
              className="tilt-card glass-card rounded-2xl p-4 flex flex-col gap-3 min-w-0"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="home-cat-icon">{CATEGORY_ICONS[c.id]}</span>
                <span className="font-mono-code text-[10px] text-[var(--text-muted)] text-right">
                  {c.statutes.length} {pick(lang, c.statutes.length === 1 ? 'Act group' : 'Act groups', 'अधिनियम समूह')}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className={`text-base font-bold text-[var(--text-primary)] leading-snug ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}>
                  {pick(lang, c.en, c.hi)}
                </h3>
                {lang === 'bilingual' && <p className="font-hindi text-xs font-semibold text-[var(--accent-gold)]">{c.hi}</p>}
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{pick(lang, c.descEn, c.descHi)}</p>
              </div>
              <ul className="space-y-1">
                {(lang === 'hi' ? c.keyPointsHi : c.keyPointsEn).map((k) => (
                  <li key={k} className="flex items-start gap-1.5 text-[11px] font-mono-code text-[var(--text-primary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)] mt-1.5 shrink-0" aria-hidden="true" />
                    {k}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {c.statutes.map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onNavigate('reader', id)}
                    className="px-2 py-0.5 rounded-md bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-[10.5px] font-semibold text-[var(--text-secondary)] cursor-pointer"
                  >
                    {stripEmoji(lang === 'hi' && STATUTE_BY_ID[id].hindiShortName ? STATUTE_BY_ID[id].hindiShortName! : STATUTE_BY_ID[id].shortName)}
                  </button>
                ))}
              </div>
              <div className="mt-auto pt-2 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (c.primary.view === 'draft-studio' && c.draftCategory) setHandoff('draft-category', c.draftCategory);
                    onNavigate(c.primary.view, c.primary.statute);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer"
                >
                  {pick(lang, c.primaryEn, c.primaryHi)}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                {c.draftCategory && c.primary.view !== 'draft-studio' && (
                  <button
                    type="button"
                    onClick={() => {
                      setHandoff('draft-category', c.draftCategory!);
                      onNavigate('draft-studio');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer"
                  >
                    <PenTool className="w-3 h-3" aria-hidden="true" />
                    {pick(lang, 'Drafts', 'प्रारूप')}
                  </button>
                )}
              </div>
              {first && (
                <span className="sr-only">
                  {pick(lang, 'Official source', 'आधिकारिक स्रोत')}: {STATUTE_VERIFICATION[first.id].officialPortalName}
                </span>
              )}
            </article>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <SourceLine lang={lang} sourceName={OFFICIAL_SOURCE.name} sourceUrl={OFFICIAL_SOURCE.url} />
        <button type="button" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} aria-controls="home-all-acts" className="btn-glass px-4 py-2.5 text-xs self-start sm:self-auto">
          {showAll ? <ChevronUp className="w-4 h-4" aria-hidden="true" /> : <ChevronDown className="w-4 h-4" aria-hidden="true" />}
          {showAll
            ? pick(lang, 'Hide the full list of Acts', 'अधिनियमों की पूरी सूची छिपाएँ')
            : pick(lang, `Show all ${CATALOG_COUNTS.statutes} Acts`, `सभी ${CATALOG_COUNTS.statutes} अधिनियम दिखाएँ`)}
        </button>
      </div>

      {showAll && <AllStatutesGrid lang={lang} onNavigate={onNavigate} />}
    </section>
  );
};

const accentBadgeMap: Record<string, string> = {
  amber: 'bg-amber-500/12 text-amber-400 border-amber-500/30',
  teal: 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--border-strong)]',
  rose: 'bg-rose-500/12 text-rose-400 border-rose-500/30',
  sky: 'bg-sky-500/12 text-sky-400 border-sky-500/30',
  emerald: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
  indigo: 'bg-indigo-500/12 text-indigo-400 border-indigo-500/30',
};

/** The complete Act directory (kept from 2.x so no feature is lost). */
const AllStatutesGrid: React.FC<{ lang: LanguageMode; onNavigate: HomeNavigate }> = ({ lang, onNavigate }) => (
  <div id="home-all-acts" className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
    {ALL_STATUTES.map((st) => {
      const highlights = lang === 'hi' && st.hindiHighlights ? st.hindiHighlights : st.keyHighlights;
      return (
        <button
          key={st.id}
          type="button"
          onClick={() => onNavigate('reader', st.id)}
          className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer group text-left"
        >
          <span className="space-y-3 block">
            <span className={`inline-block font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${accentBadgeMap[st.accentColor] || accentBadgeMap.teal}`}>
              L{st.level || 2} · {st.category}
            </span>
            <span className="block">
              <span className={`block text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] transition ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}>
                {lang === 'hi' ? st.hindiTitle : st.title}
              </span>
              {lang === 'bilingual' && <span className="block font-hindi text-xs font-semibold text-[var(--accent-gold)] mt-0.5">{st.hindiTitle}</span>}
              <span className="block font-mono-code text-[11px] text-[var(--text-muted)] mt-1">
                {st.actNumber} · {st.totalUnitsLabel}
              </span>
            </span>
            <span className="block text-xs text-[var(--text-secondary)] leading-relaxed">
              {lang === 'hi' && st.hindiTagline ? st.hindiTagline : st.tagline}
            </span>
            <span className="block space-y-1.5 pt-1">
              {highlights.slice(0, 3).map((hl) => (
                <span key={hl} className="text-xs text-[var(--text-secondary)] flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)] mt-1.5 shrink-0" aria-hidden="true" />
                  <span className="line-clamp-2">{hl}</span>
                </span>
              ))}
            </span>
          </span>
          <span className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--accent-teal)]">
            <span>{pickBoth(lang, 'Open bare act & notes', 'अधिनियम व धाराएँ खोलें')}</span>
            <span className="text-[10px] font-mono-code text-[var(--text-muted)]">{STATUTE_VERIFICATION[st.id].lastVerified}</span>
          </span>
        </button>
      );
    })}
  </div>
);
