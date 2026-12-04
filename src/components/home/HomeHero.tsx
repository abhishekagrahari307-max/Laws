import React from 'react';
import {
  ArrowDown,
  BookOpen,
  Bot,
  Building2,
  CheckCircle2,
  FileSignature,
  PenTool,
  Scale,
  Search,
  Sparkles,
  Train,
} from 'lucide-react';
import { CATALOG_COUNTS } from '../../data/catalogMeta';
import { HOME_SECTIONS } from '../../data/homeData';
import { CONTENT_LAST_REVIEWED, formatReviewedDate, SITE_TAGLINE, SITE_TAGLINE_HI } from '../../data/siteMeta';
import { handleCardTiltLeave, handleCardTiltMove } from '../../hooks/useEffects';
import type { LanguageMode } from '../../types/legal';
import { HomeNavigate, pick, scrollToSection } from './HomeShared';

interface HomeHeroProps {
  lang: LanguageMode;
  onNavigate: HomeNavigate;
  onOpenSearch: (query?: string) => void;
  studiedCount: number;
  masteredCount: number;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ lang, onNavigate, onOpenSearch, studiedCount, masteredCount }) => {
  const quickLinks = [
    { id: 'smart', icon: <Sparkles className="w-3.5 h-3.5" />, en: 'Smart study notes', hi: 'स्मार्ट अध्ययन नोट्स', go: () => onNavigate('smart-study') },
    { id: 'mapper', icon: <Scale className="w-3.5 h-3.5" />, en: 'IPC → BNS mapper', hi: 'IPC → BNS मैपर', go: () => onNavigate('mapper') },
    { id: 'rail', icon: <Train className="w-3.5 h-3.5" />, en: 'Railway & Parivahan', hi: 'रेलवे व परिवहन', go: () => onNavigate('railway-parivahan') },
    { id: 'hub', icon: <Building2 className="w-3.5 h-3.5" />, en: 'Citizen hub & calculators', hi: 'नागरिक सेवाएँ व कैलकुलेटर', go: () => onNavigate('citizen-gov-hub') },
    { id: 'auto', icon: <FileSignature className="w-3.5 h-3.5" />, en: 'Auto drafts: RTI · 138 · 1930', hi: 'ऑटो ड्राफ्ट: RTI · 138 · 1930', go: () => onNavigate('drafts', 'all', 'rti') },
  ];

  return (
    <section id="home-hero" aria-labelledby="home-hero-title" className="home-hero relative rounded-2xl sm:rounded-3xl overflow-hidden border border-[var(--border-subtle)] p-4 sm:p-8 lg:p-12">
      <div className="float-orb w-72 h-72 -top-16 -left-12" style={{ background: 'var(--orb-1)' }} aria-hidden="true" />
      <div className="float-orb float-orb-delayed w-80 h-80 -bottom-24 right-8" style={{ background: 'var(--orb-2)' }} aria-hidden="true" />
      <div className="absolute inset-0 legal-grid-bg opacity-40 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div className="lg:col-span-7 min-w-0 space-y-4 sm:space-y-5">
          <div className="inline-flex max-w-full items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-[11px] sm:text-xs font-semibold text-[var(--accent-teal)]">
            <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              VidhiSanhita 3.0 · {lang === 'hi' ? 'BNS · BNSS · BSA 2023 सहित · अद्यतन' : 'Updated with BNS · BNSS · BSA 2023 ·'}{' '}
              <time dateTime={CONTENT_LAST_REVIEWED}>{formatReviewedDate(CONTENT_LAST_REVIEWED, lang === 'hi' ? 'hi' : 'en')}</time>
            </span>
          </div>

          <h1
            id="home-hero-title"
            className={`text-[1.65rem] sm:text-4xl lg:text-[3.1rem] font-bold leading-[1.16] sm:leading-[1.1] tracking-tight text-[var(--text-primary)] ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}
          >
            {lang === 'hi' ? (
              <>
                भारत का अगली पीढ़ी का <span className="text-gold-gradient">विधिक ज्ञान</span> एवं डिजिटल न्याय मंच
              </>
            ) : (
              <>
                India’s Next-Generation <span className="text-gold-gradient">Legal Intelligence</span> &amp; Digital Justice Platform
              </>
            )}
          </h1>

          <p className={`text-base sm:text-xl font-semibold text-[var(--accent-gold)] ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif italic'}`}>
            {lang === 'hi' ? SITE_TAGLINE_HI : SITE_TAGLINE}
            {lang === 'bilingual' && <span className="block font-hindi not-italic text-sm sm:text-base mt-1">{SITE_TAGLINE_HI}</span>}
          </p>

          <p className="text-xs sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            {pick(
              lang,
              `Free, bilingual reference to ${CATALOG_COUNTS.statutes} Indian Acts and ${CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN')} bare-act sections, the Constitution, courts and citizen services — with an offline study assistant and a ${CATALOG_COUNTS.draftTemplates}-template drafting studio. For students, citizens and professionals.`,
              `${CATALOG_COUNTS.statutes} भारतीय अधिनियम, ${CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN')} मूल धाराएँ, संविधान, न्यायालय और नागरिक सेवाएँ — ऑफलाइन अध्ययन सहायक व ${CATALOG_COUNTS.draftTemplates} टेम्पलेट वाले प्रारूपण स्टूडियो के साथ, निःशुल्क और द्विभाषी। विद्यार्थियों, नागरिकों और विधि-पेशेवरों के लिए।`
            )}
          </p>

          <button
            type="button"
            onClick={() => onOpenSearch()}
            className="w-full max-w-xl flex items-center justify-between gap-2 sm:gap-3 px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-strong)] shadow-lg active:scale-[0.99] sm:hover:scale-[1.01] transition cursor-pointer text-left min-w-0"
          >
            <span className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--text-secondary)] min-w-0 flex-1">
              <Search className="w-4 h-4 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'hi' ? 'खोजें: "अनुच्छेद 21", "BNSS 173", "रेलवे रिफंड", "धारा 138"...' : 'Try "Article 21", "BNSS 173", "Railway Refund", "Sec 138"...'}
              </span>
            </span>
            <span className="hidden sm:inline-block font-mono-code text-xs px-2 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] shrink-0">Ctrl+K</span>
          </button>

          {/* The three primary journeys */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 pt-1 max-w-2xl">
            <button type="button" onClick={() => onNavigate('reader', 'all')} className="btn-3d px-4 py-3 text-sm">
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{pick(lang, 'Explore Indian Laws', 'भारतीय कानून देखें')}</span>
            </button>
            <button type="button" onClick={() => onNavigate('ai-assistant')} className="btn-3d-saffron px-4 py-3 text-sm">
              <Bot className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{pick(lang, 'AI Legal Assistant', 'AI विधिक सहायक')}</span>
            </button>
            <button type="button" onClick={() => onNavigate('draft-studio')} className="btn-glass px-4 py-3 text-sm">
              <PenTool className="w-4 h-4 shrink-0 text-[var(--accent-teal)]" aria-hidden="true" />
              <span className="truncate">{pick(lang, 'Legal Drafting Studio', 'विधिक प्रारूपण स्टूडियो')}</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2" aria-label={pick(lang, 'Quick links', 'त्वरित लिंक')}>
            {quickLinks.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={q.go}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-[11px] sm:text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
              >
                <span className="text-[var(--accent-teal)]">{q.icon}</span>
                {pick(lang, q.en, q.hi)}
              </button>
            ))}
          </div>
        </div>

        {/* Coverage card (3D Constitution book arrives in Step C) */}
        <div className="lg:col-span-5 min-w-0">
          <div onMouseMove={handleCardTiltMove} onMouseLeave={handleCardTiltLeave} className="tilt-card glass-card rounded-2xl p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <Scale className="w-5 h-5 text-[var(--accent-teal)]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-bold text-[var(--text-primary)]">{pick(lang, 'Platform coverage', 'मंच कवरेज')}</h2>
                  <p className="text-[11px] text-[var(--text-muted)]">{pick(lang, 'English · हिंदी · Bilingual', 'English · हिंदी · द्विभाषी')}</p>
                </div>
              </div>
              <span className="font-mono-code text-[11px] px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-400 font-semibold">LIVE</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { value: `${CATALOG_COUNTS.statutes}`, en: 'Acts & codes', hi: 'अधिनियम व संहिताएँ', go: () => onNavigate('reader', 'all') },
                { value: CATALOG_COUNTS.bareActUnits.toLocaleString('en-IN'), en: 'Bare-act sections', hi: 'मूल धाराएँ', go: () => onNavigate('reader', 'all') },
                { value: `${CATALOG_COUNTS.criminalMappings + CATALOG_COUNTS.gazetteIpcBnsMappings}`, en: 'Old ↔ new law maps', hi: 'पुरानी ↔ नई धारा मैपिंग', go: () => onNavigate('mapper') },
                { value: `${CATALOG_COUNTS.mcqs + CATALOG_COUNTS.flashcards}`, en: 'MCQs & flashcards', hi: 'MCQ व फ्लैशकार्ड', go: () => onNavigate('flashcards') },
              ].map((stat) => (
                <button
                  key={stat.en}
                  type="button"
                  onClick={stat.go}
                  className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-left transition cursor-pointer"
                >
                  <span className="block font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--accent-teal)] tabular-nums">{stat.value}</span>
                  <span className="block text-xs text-[var(--text-secondary)] mt-0.5">{pick(lang, stat.en, stat.hi)}</span>
                </button>
              ))}
            </div>

            <div className="p-3 sm:p-3.5 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 space-y-1.5">
              <div className="text-xs font-bold text-[var(--accent-gold)]">
                {pick(lang, 'Key 2023 code shifts (in force from 1 July 2024)', 'प्रमुख धारा परिवर्तन (1 जुलाई 2024 से प्रभावी)')}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 sm:gap-1.5 font-mono-code text-[11px] text-[var(--text-primary)]">
                <span>FIR: CrPC 154 → BNSS 173</span>
                <span>Murder: IPC 302 → BNS 103</span>
                <span>Cheating: IPC 420 → BNS 318(4)</span>
                <span>e-Cert: IEA 65B → BSA 63</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)] pt-1">
              {studiedCount === 0 ? (
                <button
                  type="button"
                  onClick={() => onNavigate('reader', 'constitution')}
                  className="flex items-center gap-1.5 text-[var(--accent-teal)] hover:underline font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  {pick(lang, 'Open your first Act → start tracking progress', 'पहला अधिनियम खोलें → प्रगति ट्रैक करें')}
                </button>
              ) : (
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                  {studiedCount} {pick(lang, 'provisions studied', 'धाराएँ पढ़ी गईं')}
                </span>
              )}
              <span>
                {masteredCount}/{CATALOG_COUNTS.flashcards} {pick(lang, 'cards mastered', 'कार्ड सिद्ध')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* On this page — jump to any of the 10 sections */}
      <nav aria-label={pick(lang, 'On this page', 'इस पृष्ठ पर')} className="relative z-10 mt-6 sm:mt-8 -mx-1 overflow-x-auto no-scrollbar">
        <ol className="flex gap-1.5 sm:gap-2 px-1 w-max">
          {HOME_SECTIONS.slice(1).map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => scrollToSection(s.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--accent-teal)] text-[11px] sm:text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer whitespace-nowrap"
              >
                <span className="font-mono-code text-[var(--accent-teal)]">{String(i + 2).padStart(2, '0')}</span>
                {pick(lang, s.en, s.hi)}
                <ArrowDown className="w-3 h-3 opacity-60" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      </nav>
    </section>
  );
};
