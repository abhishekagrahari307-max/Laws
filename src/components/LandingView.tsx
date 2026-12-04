import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Bot,
  Building2,
  CheckCircle2,
  Columns,
  Compass,
  FileSignature,
  Gavel,
  History,
  Landmark,
  Layers,
  MapPin,
  PenTool,
  Scale,
  ScrollText,
  Search,
  ShieldAlert,
  Sparkles,
  Train,
} from 'lucide-react';
import { ALL_STATUTES, CATALOG_COUNTS } from '../data/catalogMeta';
import { handleCardTiltLeave, handleCardTiltMove } from '../hooks/useEffects';
import { AppView, DraftTemplateId, LanguageMode, StatuteId, UserMode } from '../types/legal';
import {
  loadRecentSearches,
  POPULAR_SEARCHES,
  RECENT_SEARCHES_EVENT,
} from '../utils/recentSearches';

interface LandingViewProps {
  lang: LanguageMode;
  userMode?: UserMode;
  onNavigate: (
    view: AppView,
    statute?: StatuteId | 'all',
    draftTemplate?: DraftTemplateId
  ) => void;
  onOpenSearch: (query?: string) => void;
  studiedIds: string[];
  masteredFlashcards: string[];
  bookmarksCount?: number;
}

export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  userMode = 'student',
  onNavigate,
  onOpenSearch,
  studiedIds,
  masteredFlashcards,
  bookmarksCount = 0,
}) => {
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

  const dashboardStats: {
    id: string;
    value: string;
    en: string;
    hi: string;
    view: AppView;
    icon: React.ReactNode;
  }[] = [
    { id: 'acts', value: `${CATALOG_COUNTS.statutes}`, en: 'Central & Sectoral Acts', hi: 'केंद्रीय व विभागीय अधिनियम', view: 'reader', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'sections', value: CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN'), en: 'Bare Act Sections', hi: 'अधिनियम धाराएँ', view: 'reader', icon: <ScrollText className="w-4 h-4" /> },
    { id: 'articles', value: `${CATALOG_COUNTS.constitutionArticles}`, en: 'Constitution Articles', hi: 'संविधान अनुच्छेद', view: 'constitution-explorer', icon: <Compass className="w-4 h-4" /> },
    { id: 'states', value: `${CATALOG_COUNTS.statesAndUts}`, en: 'States & UTs', hi: 'राज्य व संघ राज्य क्षेत्र', view: 'citizen-gov-hub', icon: <MapPin className="w-4 h-4" /> },
    { id: 'hc', value: `SC + ${CATALOG_COUNTS.highCourts}`, en: 'Supreme & High Courts', hi: 'सर्वोच्च व उच्च न्यायालय', view: 'judiciary', icon: <Landmark className="w-4 h-4" /> },
    { id: 'forums', value: `${CATALOG_COUNTS.courtForums}`, en: 'Courts, Commissions & Tribunals', hi: 'न्यायालय, आयोग व अधिकरण', view: 'judiciary', icon: <Gavel className="w-4 h-4" /> },
    { id: 'templates', value: `${CATALOG_COUNTS.draftTemplates}`, en: 'Drafting Templates', hi: 'प्रारूप टेम्पलेट', view: 'draft-studio', icon: <PenTool className="w-4 h-4" /> },
    { id: 'depts', value: `${CATALOG_COUNTS.departments}`, en: 'Ministries & Departments', hi: 'मंत्रालय व विभाग', view: 'citizen-gov-hub', icon: <Building2 className="w-4 h-4" /> },
    { id: 'rights', value: `${CATALOG_COUNTS.rightsModules}`, en: 'Citizen Rights Modules', hi: 'नागरिक अधिकार मॉड्यूल', view: 'citizen-gov-hub', icon: <ShieldAlert className="w-4 h-4" /> },
    { id: 'portals', value: `${CATALOG_COUNTS.openPortals}`, en: 'Official Portals', hi: 'आधिकारिक पोर्टल', view: 'citizen-gov-hub', icon: <CheckCircle2 className="w-4 h-4" /> },
  ];

  const accentBadgeMap: Record<string, string> = {
    amber: 'bg-amber-500/12 text-amber-400 border-amber-500/30',
    teal: 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--border-strong)]',
    rose: 'bg-rose-500/12 text-rose-400 border-rose-500/30',
    sky: 'bg-sky-500/12 text-sky-400 border-sky-500/30',
    emerald: 'bg-emerald-500/12 text-emerald-400 border-emerald-500/30',
    indigo: 'bg-indigo-500/12 text-indigo-400 border-indigo-500/30',
  };

  return (
    <div className="space-y-8 sm:space-y-12 pb-16 max-w-full">
      {/* ================= HERO SECTION WITH FLOATING ORBS & 3D TILT ================= */}
      <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4 sm:p-8 lg:p-12">
        {/* Atmospheric Floating Orbs */}
        <div
          className="float-orb w-72 h-72 -top-16 -left-12"
          style={{ background: 'var(--orb-1)' }}
        />
        <div
          className="float-orb float-orb-delayed w-80 h-80 -bottom-24 right-8"
          style={{ background: 'var(--orb-2)' }}
        />
        <div
          className="float-orb float-orb-slow w-64 h-64 top-16 right-1/3"
          style={{ background: 'var(--orb-3)' }}
        />
        <div className="absolute inset-0 legal-grid-bg opacity-45 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5">
            <div className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-[11px] sm:text-xs font-semibold text-[var(--accent-teal)]">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">
                {lang === 'hi'
                  ? 'संपूर्ण भारतीय विधि संहिता · 2024–2026 अद्यतन (BNSS · BNS · BSA)'
                  : lang === 'en'
                  ? 'Complete Indian Legal Compendium · Updated with BNSS, BNS & BSA'
                  : 'Complete Indian Laws Compendium · संपूर्ण भारतीय विधि संहिता'}
              </span>
            </div>

            <h1 className="font-legal-serif text-2xl sm:text-4xl lg:text-5xl font-bold leading-[1.18] sm:leading-[1.12] tracking-tight text-[var(--text-primary)]">
              {lang === 'hi' ? (
                <>
                  संपूर्ण <span className="text-[var(--accent-teal)]">भारतीय कानून एवं संविधान</span> विश्वकोश
                </>
              ) : lang === 'en' ? (
                <>
                  Complete <span className="text-[var(--accent-teal)]">Indian Laws &amp; Citizen Rights</span> Encyclopedia
                </>
              ) : (
                <>
                  Complete <span className="text-[var(--accent-teal)]">Indian Laws &amp; Citizen Rights</span> Hub
                  <span className="block text-base sm:text-xl font-hindi font-semibold text-[var(--accent-gold)] mt-1.5 leading-snug">
                    संविधान · BNSS/BNS 2023 · रेलवे व परिवहन · नागरिक अधिकार
                  </span>
                </>
              )}
            </h1>

            <p className="text-xs sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {lang === 'hi'
                ? 'विधि छात्रों (LLB), न्यायिक सेवा (Judiciary), CA/CS, UPSC और नागरिकों के लिए सभी 21 कानून, ऑफलाइन अध्ययन सहायक, स्टिकी नोट्स, रेलवे/परिवहन नियम, 3D फ्लैशकार्ड और MCQ मंच — English, हिंदी और Bilingual तीनों मोड में।'
                : lang === 'en'
                ? 'Authoritative 4-Level statutory encyclopedia covering Constitution, BNSS/BNS/BSA 2023, Contract, Railway, Parivahan, Banking, Property, Family, Cyber & Labour Laws — with 100% offline study tools.'
                : '21 Central & Sectoral Laws, Offline Smart Study Assistant, 15 Visual Sticky-Note Posters, Railway & Parivahan Rules, Legal Calculators, 3D Flashcards & PYQ Mock Tests — in English, हिंदी & Bilingual.'}
            </p>

            {/* Instant Search Bar Trigger */}
            <button
              type="button"
              onClick={() => onOpenSearch()}
              className="w-full max-w-xl flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-strong)] shadow-lg active:scale-[0.99] sm:hover:scale-[1.01] transition cursor-pointer text-left min-w-0"
            >
              <span className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] truncate min-w-0 flex-1">
                <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? 'खोजें: "अनुच्छेद 21", "BNSS 173", "रेलवे रिफंड", "धारा 138"...'
                    : 'Try "Article 21", "BNSS 173", "Railway Refund", "Sec 138"...'}
                </span>
              </span>
              <span className="hidden sm:inline-block font-mono-code text-xs px-2 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] shrink-0">
                Ctrl+K
              </span>
            </button>

            {/* Primary CTA Buttons — Full-width clean grid on small phones, wrap on tablet/desktop */}
            <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('ai-assistant')}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] hover:opacity-95 text-[var(--text-on-accent)] font-semibold text-xs sm:text-sm shadow-md transition cursor-pointer"
              >
                <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">
                  {lang === 'hi'
                    ? 'स्मार्ट अध्ययन सहायक (ऑफलाइन)'
                    : 'Smart Study Assistant (Offline)'}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('smart-study')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/40 text-xs sm:text-sm font-semibold text-[var(--accent-gold)] cursor-pointer transition"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? '15 विज़ुअल स्टिकी नोट्स + 10 ट्रिक्स'
                    : '15 Visual Sticky Posters + 10 Tricks'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('railway-parivahan')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-card text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <Train className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? 'रेलवे व परिवहन (Parivahan)'
                    : 'Railway & Parivahan Explorer'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('citizen-gov-hub')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-card text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? 'नागरिक सेवाएँ व विधिक कैलकुलेटर'
                    : 'Citizen Hub, Forms & Calculators'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('draft-studio')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-xs sm:text-sm font-semibold text-[var(--accent-gold)] cursor-pointer transition"
              >
                <FileSignature className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi' ? `विधिक प्रारूपण स्टूडियो (${CATALOG_COUNTS.draftTemplates} टेम्पलेट)` : `Legal Drafting Studio (${CATALOG_COUNTS.draftTemplates} templates)`}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('drafts', 'all', 'rti')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-xs sm:text-sm font-semibold text-emerald-400 cursor-pointer transition"
              >
                <FileSignature className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? 'ऑटो ड्राफ्ट जनरेटर (RTI / धारा 138 / 1930)'
                    : 'Legal Draft Generator (RTI / Sec. 138 / 1930)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('reader', 'all')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass-card text-xs sm:text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
                <span className="truncate">
                  {lang === 'hi'
                    ? '21 कानून + 2,396 मूल धाराएँ'
                    : '21 Laws + 2,396 Bare Act JSON Secs'}
                </span>
              </button>
            </div>
          </div>

          {/* Right 3D Perspective Showcase Card */}
          <div className="lg:col-span-5 min-w-0">
            <div
              onMouseMove={handleCardTiltMove}
              onMouseLeave={handleCardTiltLeave}
              className="tilt-card glass-card rounded-2xl p-4 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <Scale className="w-5 h-5 text-[var(--accent-gold)]" />
                  <div>
                    <h2 className="text-sm font-bold text-[var(--text-primary)]">
                      {lang === 'hi' ? 'संहिता सांख्यिकी एवं कवरेज' : 'Compendium Coverage'}
                    </h2>
                    <p className="text-[11px] text-[var(--text-muted)]">
                      {lang === 'hi'
                        ? 'तीनों भाषा मोड: EN · हिंदी · Bilingual'
                        : '3-Way Live Language Switch: EN · हिंदी · Bilingual'}
                    </p>
                  </div>
                </div>
                <span className="font-mono-code text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 font-semibold">
                  LIVE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    value: `${CATALOG_COUNTS.statutes}`,
                    en: 'Major Acts & Codes',
                    hi: 'प्रमुख अधिनियम व संहिताएँ',
                  },
                  {
                    value: `${CATALOG_COUNTS.bareActUnits.toLocaleString()}`,
                    en: 'Verbatim Bare-Act JSON Secs',
                    hi: 'पूर्ण मूल बेयर-एक्ट धाराएँ',
                  },
                  {
                    value: `${CATALOG_COUNTS.criminalMappings + CATALOG_COUNTS.gazetteIpcBnsMappings}`,
                    en: 'Old ↔ New Law Maps',
                    hi: 'पुरानी ↔ नई धारा मैपिंग',
                  },
                  {
                    value: `${CATALOG_COUNTS.mcqs + CATALOG_COUNTS.flashcards}`,
                    en: 'MCQs & 3D Flashcards',
                    hi: 'MCQ एवं 3D फ्लैशकार्ड',
                  },
                ].map((stat, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
                  >
                    <div className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--accent-teal)]">
                      {stat.value}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {lang === 'hi' ? stat.hi : lang === 'en' ? stat.en : `${stat.en} · ${stat.hi}`}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 space-y-1.5">
                <div className="text-xs font-bold text-[var(--accent-gold)]">
                  {lang === 'hi'
                    ? 'त्वरित धारा रूपांतरण झलक (1 जुलाई 2024 से प्रभावी)'
                    : 'Key 2023 Sanhita Shifts (Effective 1 July 2024)'}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5 font-mono-code text-[11px] text-[var(--text-primary)]">
                  <span>FIR: CrPC 154 → BNSS 173</span>
                  <span>Murder: IPC 302 → BNS 103</span>
                  <span>Cheating: IPC 420 → BNS 318(4)</span>
                  <span>e-Cert: IEA 65B → BSA 63</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] pt-1">
                {studiedIds.length === 0 ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('reader', 'constitution')}
                    className="flex items-center gap-1.5 text-[var(--accent-teal)] hover:underline font-semibold cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    {lang === 'hi'
                      ? 'पहला कानून खोलें → 1% प्रगति शुरू करें'
                      : 'Open first statute → start 1% mastery'}
                  </button>
                ) : (
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    {studiedIds.length} {lang === 'hi' ? 'धाराएँ पढ़ी गईं' : 'provisions studied'}
                  </span>
                )}
                <span>
                  {masteredFlashcards.length}/{CATALOG_COUNTS.flashcards}{' '}
                  {lang === 'hi' ? 'कार्ड सिद्ध' : 'cards mastered'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PERSONA-AWARE QUICK ACTION BAR (STUDENT vs CITIZEN HELP) ================= */}
      {userMode === 'citizen' ? (
        <section className="glass-card rounded-2xl p-4 sm:p-5 border border-emerald-500/35 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-400">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'hi'
                  ? '👤 नागरिक त्वरित सहायता व ऑटो-ड्राफ्ट केंद्र (Citizen Quick-Action & Emergency Workflows)'
                  : '👤 Citizen Help Active — Emergency Workflows, Auto-Drafts & Statutory Calculators'}
              </span>
            </div>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              NALSA Free Legal Aid: 15100 · Cyber Fraud: 1930
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('drafts', 'all', 'cyber1930')}
              className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 hover:border-rose-400 text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-rose-400">
                🚨 1930 CYBER FRAUD
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                First 2-Hour Freeze &amp; RBI Zero-Liability Notice
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('drafts', 'all', 'rti')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-[var(--accent-gold)]">
                📄 RTI SEC. 6(1)
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Auto-Fill RTI Application (हिंदी &amp; English PDF/.DOC)
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('drafts', 'all', 'cheque138')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-[var(--accent-teal)]">
                ⚖️ NI ACT SEC. 138
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Cheque Bounce Demand Notice + 30-Day Calculator
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('drafts', 'all', 'fir')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-emerald-400 text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-emerald-400">
                🚓 BNSS SEC. 173
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Zero FIR Police Complaint &amp; Consumer Notice
              </div>
            </button>
          </div>
        </section>
      ) : (
        <section className="glass-card rounded-2xl p-4 sm:p-5 border border-[var(--accent-gold)]/30 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                {lang === 'hi'
                  ? '🎓 विद्यार्थी एवं ज्यूडिशियरी मोड — 2,396 मूल बेयर एक्ट धाराएँ, 465 अनुच्छेद व 86 गजट IPC→BNS टेबल'
                  : '🎓 Student & Judiciary Exam Mode — 2,396 Verbatim Bare-Act JSON Secs, 465 Articles & PYQ Suite'}
              </span>
            </div>
            <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
              Switch to &quot;Citizen Help&quot; in top bar for Emergency &amp; Draft tools
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('constitution-explorer')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-[var(--accent-gold)]">
                465 ARTICLES JSON
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Complete Constitution Bare-Act Directory
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mapper')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-[var(--accent-teal)]">
                126+ REFORM MAPS
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                CrPC/IPC/IEA → BNSS/BNS/BSA + Gazette Table
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-[var(--accent-teal)]">
                OFFLINE RAG ENGINE
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Grounded Bare-Act Section &amp; Case Explainer
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('draft-studio')}
              className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-emerald-400 text-left space-y-1 cursor-pointer transition"
            >
              <div className="font-mono-code text-[11px] font-bold text-emerald-400">
                {CATALOG_COUNTS.draftTemplates} LEGAL DRAFTS
              </div>
              <div className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                Court, Notice, Property, Govt, Tax &amp; State (UP + 5) Templates
              </div>
            </button>
          </div>
        </section>
      )}

      {/* ================= VIDHISANHITA 2.0 DASHBOARD: STATS, RECENT & POPULAR SEARCHES ================= */}
      <section className="space-y-4" aria-labelledby="dashboard-heading">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-teal)]">
              VidhiSanhita 2.0 · {lang === 'hi' ? 'डैशबोर्ड' : 'Dashboard'}
            </span>
            <h2 id="dashboard-heading" className="font-legal-serif text-xl sm:text-3xl font-bold text-[var(--text-primary)]">
              {lang === 'hi' ? 'एक नज़र में संपूर्ण विधि मंच' : lang === 'en' ? 'The whole legal platform at a glance' : 'Platform at a glance · एक नज़र में'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('workspace')}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
            {lang === 'hi' ? `बुकमार्क ${bookmarksCount} · पढ़े ${studiedIds.length}` : `${bookmarksCount} bookmarks · ${studiedIds.length} studied`}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
          {dashboardStats.map((st) => (
            <button
              key={st.id}
              type="button"
              onClick={() => onNavigate(st.view)}
              className="glass-card rounded-2xl p-3 sm:p-4 text-left border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] transition cursor-pointer min-w-0"
            >
              <span className="flex items-center gap-1.5 text-[var(--accent-teal)]">{st.icon}</span>
              <span className="block font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] mt-1">
                {st.value}
              </span>
              <span className="block text-[11px] sm:text-xs text-[var(--text-secondary)] leading-snug font-hindi">
                {lang === 'hi' ? st.hi : st.en}
              </span>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-[11px] font-mono-code uppercase text-[var(--accent-teal)] font-bold">
              <History className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'हाल की खोजें' : 'Recent searches'}
            </div>
            {recentSearches.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'hi'
                  ? 'अभी कोई खोज नहीं। आपकी खोजें केवल इसी डिवाइस पर सहेजी जाती हैं।'
                  : 'No searches yet. Your searches are saved only on this device.'}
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
              <Search className="w-3.5 h-3.5" />
              {lang === 'hi' ? 'लोकप्रिय खोजें' : 'Popular searches'}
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

      {/* ================= ALL 10 STATUTES / SUBJECTS MATRIX ================= */}
      <section className="reveal space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-teal)]">
              {lang === 'hi' ? 'विषयवार संहिता पुस्तकालय' : 'Core Legal Subjects & Bare Acts'}
            </span>
            <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
              {lang === 'hi'
                ? 'सभी 21 केंद्रीय व विभागीय कानून (Level 1 से Level 4)'
                : lang === 'en'
                ? 'Complete 21-Law & 12-Sector Encyclopedia (Levels 1–4)'
                : 'Complete 21-Law Encyclopedia · सभी 21 अधिनियम व विभागीय कानून (Levels 1–4)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reader', 'all')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer"
          >
            <span>{lang === 'hi' ? 'सभी धाराएँ एक साथ देखें' : 'View Unified Section Directory'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {ALL_STATUTES.map((st) => {
            const highlights =
              lang === 'hi' && st.hindiHighlights ? st.hindiHighlights : st.keyHighlights;

            return (
              <div
                key={st.id}
                onMouseMove={handleCardTiltMove}
                onMouseLeave={handleCardTiltLeave}
                onClick={() => onNavigate('reader', st.id)}
                className="tilt-card glass-card rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`font-mono-code text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${
                        accentBadgeMap[st.accentColor] || accentBadgeMap.teal
                      }`}
                    >
                      L{st.level || 2} · {st.category}
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)] shrink-0">
                      L{st.level || 2} Act
                    </span>
                  </div>

                  <div>
                    {lang !== 'hi' && (
                      <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] transition">
                        {st.title}
                      </h3>
                    )}
                    {(lang === 'hi' || lang === 'bilingual') && (
                      <p
                        className={`font-hindi font-semibold ${
                          lang === 'hi'
                            ? 'text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-teal)]'
                            : 'text-xs text-[var(--accent-gold)] mt-0.5'
                        }`}
                      >
                        {st.hindiTitle}
                      </p>
                    )}
                    <p className="font-mono-code text-[11px] text-[var(--text-muted)] mt-1">
                      {st.actNumber} · {st.totalUnitsLabel}
                    </p>
                  </div>

                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {lang === 'hi' && st.hindiTagline
                      ? st.hindiTagline
                      : lang === 'bilingual' && st.hindiTagline
                      ? `${st.tagline} (${st.hindiTagline})`
                      : st.tagline}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {highlights.slice(0, 3).map((hl, i) => (
                      <li
                        key={i}
                        className="text-xs text-[var(--text-secondary)] flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)] mt-1.5 shrink-0" />
                        <span className="line-clamp-2">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-semibold text-[var(--accent-teal)]">
                  <span>
                    {lang === 'hi'
                      ? 'अधिनियम व धाराएँ खोलें'
                      : lang === 'en'
                      ? 'Open Bare Act & Notes'
                      : 'Open Statute · अधिनियम खोलें'}
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= INTERACTIVE LEGAL TOOLS & PRACTICE GRID ================= */}
      <section className="reveal space-y-5">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-gold)]">
            {lang === 'hi' ? 'इंटरैक्टिव अध्ययन एवं परीक्षा टूल्स' : 'Interactive Study & Practice Suite'}
          </span>
          <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            {lang === 'hi'
              ? 'धारा रूपांतरण, संविधान दर्पण, निर्णय, सूत्र, फ्लैशकार्ड व MCQ'
              : lang === 'en'
              ? 'Master Indian Law with Interactive Tools'
              : 'Interactive Legal Tools · अभ्यास एवं संदर्भ उपकरण'}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              view: 'smart-study' as AppView,
              icon: <Sparkles className="w-5 h-5 text-[var(--accent-gold)]" />,
              stat: '6 Sticky Notes · 10 Tricks',
              enTitle: 'Visual Sticky-Notes Poster, Hinglish & 10 Tricks',
              hiTitle: 'विज़ुअल स्टिकी नोट्स + आसान Hinglish + 10 परीक्षा ट्रिक्स',
              enDesc: '1-Image downloadable 6-Sticky-Notes chapter sheet, 12-yr student Hinglish story with real-life example & 10 exam memory tricks.',
              hiDesc: 'एक ही फ्रेम में 6 स्टिकी नोट्स (PNG डाउनलोड), 12 साल के विद्यार्थी स्तर की Hinglish कहानी और 10 याद रखने की ट्रिक्स।',
            },
            {
              view: 'mapper' as AppView,
              icon: <ArrowLeftRight className="w-5 h-5 text-[var(--accent-teal)]" />,
              stat: `${CATALOG_COUNTS.criminalMappings} Mappings`,
              enTitle: 'Old ↔ New Criminal Law Mapper',
              hiTitle: 'CrPC/IPC/IEA ↔ BNSS/BNS/BSA कन्वर्टर',
              enDesc: 'Instant cross-reference between old CrPC, IPC & Evidence Act sections and new 2023 Sanhitas with reform impact.',
              hiDesc: 'पुरानी धाराओं (154, 438, 302, 420, 65B) और नई 2023 संहिताओं की त्वरित तुलना व सुधार विश्लेषण।',
            },
            {
              view: 'constitution-explorer' as AppView,
              icon: <Compass className="w-5 h-5 text-[var(--accent-gold)]" />,
              stat: '25 Parts · 12 Schedules',
              enTitle: 'Constitution Architecture Explorer',
              hiTitle: 'भारतीय संविधान दर्पण (प्रस्तावना, भाग, अनुसूचियाँ)',
              enDesc: 'Complete Preamble text, Parts I–XXII breakdown, 12 Schedules, and landmark Constitutional Amendments.',
              hiDesc: 'मूल प्रस्तावना, सभी 25 भाग, 12 अनुसूचियाँ और प्रमुख संविधान संशोधनों का सुव्यवस्थित संकलन।',
            },
            {
              view: 'cases' as AppView,
              icon: <Gavel className="w-5 h-5 text-rose-400" />,
              stat: `${CATALOG_COUNTS.landmarkCases} Judgments`,
              enTitle: 'Landmark Supreme Court & Privy Council Cases',
              hiTitle: 'ऐतिहासिक न्यायिक निर्णय (Case Laws)',
              enDesc: 'Kesavananda Bharati, Maneka Gandhi, Lalita Kumari, Mohori Bibee, Carlill, Hadley v. Baxendale, Priest v. Last & more.',
              hiDesc: 'तथ्य, विधिक प्रश्न, निर्णय का सिद्धांत (Ratio Decidendi) और संबंधित धाराओं का सीधा लिंक।',
            },
            {
              view: 'comparisons' as AppView,
              icon: <Columns className="w-5 h-5 text-sky-400" />,
              stat: `${CATALOG_COUNTS.comparisons} Tables`,
              enTitle: 'Side-by-Side Legal Distinctions',
              hiTitle: 'प्रमुख विधिक अंतर (तुलनात्मक सारणियाँ)',
              enDesc: 'Sale vs Agreement to Sell, Condition vs Warranty, Indemnity vs Guarantee, Bailment vs Pledge, FIR vs Complaint & more.',
              hiDesc: 'परीक्षाओं में बार-बार पूछे जाने वाले विधिक अंतरों की स्पष्ट तुलनात्मक सारणियाँ।',
            },
            {
              view: 'maxims' as AppView,
              icon: <ScrollText className="w-5 h-5 text-amber-400" />,
              stat: `${CATALOG_COUNTS.maxims} Maxims`,
              enTitle: 'Latin Legal Maxims Vault',
              hiTitle: 'प्रमुख लैटिन विधिक सूत्र (Legal Maxims)',
              enDesc: 'Caveat emptor, Nemo dat quod non habet, Consensus ad idem, Audi alteram partem, Ubi jus ibi remedium with examples.',
              hiDesc: 'शाब्दिक अर्थ, भारतीय अधिनियमों में अनुप्रयोग और व्यावहारिक उदाहरणों सहित लैटिन सूत्र।',
            },
            {
              view: 'flashcards' as AppView,
              icon: <Layers className="w-5 h-5 text-emerald-400" />,
              stat: `${CATALOG_COUNTS.flashcards} Cards + ${CATALOG_COUNTS.mcqs} MCQs`,
              enTitle: '3D Flip Flashcards & MCQ Exam Engine',
              hiTitle: '3D फ्लैशकार्ड एवं MCQ परीक्षा इंजन',
              enDesc: 'Active-recall 3D flip deck with mastery tracking plus instant-explanation MCQs for Judiciary, LLB, CA & UPSC.',
              hiDesc: 'त्वरित रिवीजन हेतु 3D फ्लैशकार्ड और विस्तृत व्याख्या सहित बहुविकल्पीय प्रश्नोत्तरी।',
            },
          ].map((tool) => (
            <button
              key={tool.view}
              type="button"
              onMouseMove={handleCardTiltMove}
              onMouseLeave={handleCardTiltLeave}
              onClick={() => onNavigate(tool.view)}
              className="tilt-card glass-card rounded-2xl p-5 text-left flex flex-col justify-between gap-3 cursor-pointer group"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="p-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                    {tool.icon}
                  </div>
                  <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                    {tool.stat}
                  </span>
                </div>
                <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] transition">
                  {lang === 'hi'
                    ? tool.hiTitle
                    : lang === 'en'
                    ? tool.enTitle
                    : `${tool.enTitle} · ${tool.hiTitle}`}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'hi' ? tool.hiDesc : lang === 'en' ? tool.enDesc : `${tool.enDesc} ${tool.hiDesc}`}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] pt-1">
                {lang === 'hi' ? 'अभी खोलें' : 'Launch Module'} <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
