import React, { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BadgeCheck,
  Bot,
  Columns,
  Compass,
  Download,
  ExternalLink,
  FileSignature,
  Gavel,
  Languages,
  Layers,
  ListOrdered,
  Lock,
  Mic,
  PenLine,
  Phone,
  Printer,
  Save,
  ScrollText,
  Send,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { buildErrorReportUrl, CATALOG_COUNTS } from '../../data/catalogMeta';
import {
  DRAFT_CATEGORY_COUNTS,
  DRAFT_CATEGORY_LABELS,
  DRAFT_STUDIO_COUNTS,
  NATIONAL_HELPLINES,
  OFFICIAL_SOURCES,
  SERVICE_TILES,
  VIDHI_AI_SAMPLE_PROMPTS,
} from '../../data/homeData';
import { JUDICIARY_QUICK_LINKS, SUPREME_COURT } from '../../data/judiciaryData';
import { BHARAT_GST_BILLING } from '../../data/relatedApps';
import { CONTENT_LAST_REVIEWED, formatReviewedDate } from '../../data/siteMeta';
import { handleCardTiltLeave, handleCardTiltMove } from '../../hooks/useEffects';
import type { AppView, LanguageMode } from '../../types/legal';
import { setHandoff } from '../../utils/intentHandoff';
import { HomeNavigate, pick, SectionHeader, SourceLine, StatTile } from './HomeShared';

interface Props {
  lang: LanguageMode;
  onNavigate: HomeNavigate;
}

/* ───────────── 05 · VidhiAI ───────────── */

export const HomeVidhiAi: React.FC<Props> = ({ lang, onNavigate }) => {
  const [q, setQ] = useState('');
  const ask = (prompt: string) => {
    const p = prompt.trim();
    if (p) setHandoff('ai-prompt', p);
    onNavigate('ai-assistant');
  };
  const features = [
    { icon: <WifiOff className="w-4 h-4" />, en: 'Runs offline in your browser', hi: 'आपके ब्राउज़र में ऑफलाइन चलता है' },
    { icon: <Lock className="w-4 h-4" />, en: 'Questions never leave your device', hi: 'प्रश्न आपके डिवाइस से बाहर नहीं जाते' },
    { icon: <BadgeCheck className="w-4 h-4" />, en: `Answers cite sections from ${CATALOG_COUNTS.statutes} Acts`, hi: `उत्तर ${CATALOG_COUNTS.statutes} अधिनियमों की धाराओं का हवाला देते हैं` },
    { icon: <Mic className="w-4 h-4" />, en: 'Voice input & read-aloud', hi: 'आवाज़ से प्रश्न व सुनकर पढ़ें' },
    { icon: <Languages className="w-4 h-4" />, en: 'English, हिंदी & Hinglish', hi: 'English, हिंदी व Hinglish' },
  ];

  return (
    <section id="home-vidhiai" aria-labelledby="home-vidhiai-title" className="home-section">
      <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-[var(--border-strong)] space-y-5">
        <SectionHeader
          lang={lang}
          index={5}
          headingId="home-vidhiai-title"
          eyebrowEn="VidhiAI"
          eyebrowHi="विधि AI"
          titleEn="Ask a legal question in plain words"
          titleHi="अपना विधिक प्रश्न सरल शब्दों में पूछें"
          descEn="VidhiAI is a private study assistant that answers from VidhiSanhita’s own verified bare-act content — not a chatbot that guesses."
          descHi="विधि AI एक निजी अध्ययन सहायक है जो VidhiSanhita के अपने सत्यापित अधिनियम-पाठ से उत्तर देता है — अनुमान लगाने वाला चैटबॉट नहीं।"
        />

        <div className="grid lg:grid-cols-12 gap-4">
          <div className="lg:col-span-7 space-y-3 min-w-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(q);
              }}
              className="flex flex-col sm:flex-row gap-2"
            >
              <label htmlFor="home-ai-input" className="sr-only">
                {pick(lang, 'Your legal question', 'आपका विधिक प्रश्न')}
              </label>
              <input
                id="home-ai-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                maxLength={300}
                placeholder={pick(lang, 'e.g. What is the punishment for cheating under BNS?', 'जैसे: BNS में धोखाधड़ी की सज़ा क्या है?')}
                className="flex-1 min-w-0 px-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-teal)]"
              />
              <button type="submit" className="btn-3d-saffron px-5 py-3 text-sm">
                <Send className="w-4 h-4" aria-hidden="true" />
                {pick(lang, 'Ask VidhiAI', 'विधि AI से पूछें')}
              </button>
            </form>
            <div className="flex flex-wrap gap-1.5">
              {VIDHI_AI_SAMPLE_PROMPTS.map((p) => (
                <button
                  key={p.en}
                  type="button"
                  onClick={() => ask(lang === 'hi' ? p.hi : p.en)}
                  className="px-2.5 py-1.5 rounded-lg bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-[11px] sm:text-xs font-semibold text-[var(--accent-teal)] cursor-pointer text-left"
                >
                  {pick(lang, p.en, p.hi)}
                </button>
              ))}
            </div>
            <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">
              {pick(
                lang,
                'Educational aid, not legal advice. For your own case, consult an advocate or call NALSA free legal aid at 15100.',
                'शैक्षणिक सहायता, कानूनी सलाह नहीं। अपने मामले के लिए अधिवक्ता से परामर्श करें या NALSA नि:शुल्क विधिक सहायता 15100 पर कॉल करें।'
              )}
            </p>
          </div>
          <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
            {features.map((f) => (
              <li key={f.en} className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]">
                <span className="text-[var(--accent-teal)] shrink-0" aria-hidden="true">
                  {f.icon}
                </span>
                {pick(lang, f.en, f.hi)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ───────────── 06 · VidhiDraft ───────────── */

export const HomeVidhiDraft: React.FC<Props> = ({ lang, onNavigate }) => {
  const openCategory = (id: string) => {
    setHandoff('draft-category', id);
    onNavigate('draft-studio');
  };
  const features = [
    { icon: <PenLine className="w-4 h-4" />, en: 'Guided form with live preview', hi: 'लाइव प्रीव्यू सहित निर्देशित फ़ॉर्म' },
    { icon: <ListOrdered className="w-4 h-4" />, en: `${DRAFT_STUDIO_COUNTS.clauses}-clause library & auto-numbering`, hi: `${DRAFT_STUDIO_COUNTS.clauses} क्लॉज़ लाइब्रेरी व स्वतः क्रमांकन` },
    { icon: <BadgeCheck className="w-4 h-4" />, en: `Each template cites its law (${DRAFT_STUDIO_COUNTS.lawRefs} references)`, hi: `हर टेम्पलेट में संबंधित कानून (${DRAFT_STUDIO_COUNTS.lawRefs} संदर्भ)` },
    { icon: <Download className="w-4 h-4" />, en: 'Export PDF & DOCX', hi: 'PDF व DOCX निर्यात' },
    { icon: <Printer className="w-4 h-4" />, en: 'Court-ready print layout', hi: 'न्यायालय हेतु प्रिंट लेआउट' },
    { icon: <Save className="w-4 h-4" />, en: 'Drafts saved on your device', hi: 'प्रारूप आपके डिवाइस पर सहेजे जाते हैं' },
  ];

  return (
    <section id="home-vidhidraft" aria-labelledby="home-vidhidraft-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={6}
        headingId="home-vidhidraft-title"
        eyebrowEn="VidhiDraft studio"
        eyebrowHi="विधि ड्राफ्ट स्टूडियो"
        titleEn={`${CATALOG_COUNTS.draftTemplates} legal drafts, ready in minutes`}
        titleHi={`${CATALOG_COUNTS.draftTemplates} विधिक प्रारूप, मिनटों में तैयार`}
        descEn={`Petitions, notices, agreements and government applications in English and Hindi — for ${DRAFT_STUDIO_COUNTS.courts} courts and forums, plus ${DRAFT_STUDIO_COUNTS.upTemplates} Uttar Pradesh and ${DRAFT_STUDIO_COUNTS.otherStateTemplates} other state-specific formats.`}
        descHi={`याचिका, नोटिस, अनुबंध व सरकारी आवेदन हिंदी व English में — ${DRAFT_STUDIO_COUNTS.courts} न्यायालयों/मंचों हेतु, साथ में ${DRAFT_STUDIO_COUNTS.upTemplates} उत्तर प्रदेश व ${DRAFT_STUDIO_COUNTS.otherStateTemplates} अन्य राज्य-विशिष्ट प्रारूप।`}
        action={
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => onNavigate('draft-studio')} className="btn-3d px-4 py-2.5 text-xs sm:text-sm">
              <FileSignature className="w-4 h-4" aria-hidden="true" />
              {pick(lang, 'Open Drafting Studio', 'प्रारूपण स्टूडियो खोलें')}
            </button>
            <button type="button" onClick={() => onNavigate('drafts', 'all', 'rti')} className="btn-glass px-4 py-2.5 text-xs sm:text-sm">
              {pick(lang, 'Quick auto-drafts', 'त्वरित ऑटो-ड्राफ्ट')}
            </button>
          </div>
        }
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
        {DRAFT_CATEGORY_LABELS.map((c) => (
          <StatTile key={c.id} value={`${DRAFT_CATEGORY_COUNTS[c.id]}`} label={pick(lang, c.en, c.hi)} sub={pick(lang, 'templates', 'टेम्पलेट')} onClick={() => openCategory(c.id)} />
        ))}
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {features.map((f) => (
          <li key={f.en} className="flex items-center gap-2.5 p-3 rounded-xl glass-card text-xs text-[var(--text-primary)]">
            <span className="text-[var(--accent-teal)] shrink-0" aria-hidden="true">
              {f.icon}
            </span>
            {pick(lang, f.en, f.hi)}
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-[var(--text-muted)]">
        {pick(
          lang,
          'Drafts are starting formats — check court fees, stamp duty and local rules, and have important documents reviewed by an advocate. A drawn signature is not a Digital Signature Certificate.',
          'प्रारूप प्रारंभिक ढाँचे हैं — न्यायालय शुल्क, स्टाम्प शुल्क व स्थानीय नियम जाँचें और महत्वपूर्ण दस्तावेज़ अधिवक्ता से जँचवाएँ। हाथ से बनाया हस्ताक्षर डिजिटल सिग्नेचर सर्टिफ़िकेट नहीं है।'
        )}
      </p>
    </section>
  );
};

/* ───────────── 07 · Judiciary ───────────── */

export const HomeJudiciary: React.FC<Props> = ({ lang, onNavigate }) => (
  <section id="home-judiciary" aria-labelledby="home-judiciary-title" className="home-section space-y-4">
    <SectionHeader
      lang={lang}
      index={7}
      headingId="home-judiciary-title"
      eyebrowEn="Judiciary"
      eyebrowHi="न्यायपालिका"
      titleEn="Courts of India and how to reach them"
      titleHi="भारत के न्यायालय और उन तक पहुँच"
      descEn="The Supreme Court, every High Court and the main commissions and tribunals — with official case-status and judgment portals."
      descHi="सर्वोच्च न्यायालय, सभी उच्च न्यायालय तथा प्रमुख आयोग व अधिकरण — आधिकारिक केस स्टेटस व निर्णय पोर्टल सहित।"
      action={
        <button type="button" onClick={() => onNavigate('judiciary')} className="btn-3d px-4 py-2.5 text-xs sm:text-sm">
          <Gavel className="w-4 h-4" aria-hidden="true" />
          {pick(lang, 'Explore the judiciary', 'न्यायपालिका देखें')}
        </button>
      }
    />
    <div className="grid lg:grid-cols-12 gap-3 sm:gap-4">
      <div className="lg:col-span-5 glass-card rounded-2xl p-4 sm:p-5 space-y-3">
        <h3 className={`text-lg font-bold text-[var(--text-primary)] ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}>
          {pick(lang, SUPREME_COURT.nameEn, SUPREME_COURT.nameHi)}
        </h3>
        <dl className="grid grid-cols-1 gap-2 text-xs">
          <div className="flex justify-between gap-3 border-b border-[var(--border-subtle)] pb-1.5">
            <dt className="text-[var(--text-muted)]">{pick(lang, 'Established', 'स्थापना')}</dt>
            <dd className="font-semibold text-[var(--text-primary)] text-right">{SUPREME_COURT.established}</dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-[var(--border-subtle)] pb-1.5">
            <dt className="text-[var(--text-muted)]">{pick(lang, 'Constitutional basis', 'संवैधानिक आधार')}</dt>
            <dd className="font-semibold text-[var(--text-primary)] text-right">{SUPREME_COURT.constitutionalBasis}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-[var(--text-muted)]">{pick(lang, 'Sanctioned strength', 'स्वीकृत संख्या')}</dt>
            <dd className="font-semibold text-[var(--text-primary)] text-right">{SUPREME_COURT.sanctionedStrength}</dd>
          </div>
        </dl>
        <div className="grid grid-cols-2 gap-2.5">
          <StatTile value={`${CATALOG_COUNTS.highCourts}`} label={pick(lang, 'High Courts', 'उच्च न्यायालय')} onClick={() => onNavigate('judiciary')} />
          <StatTile value={`${CATALOG_COUNTS.courtForums}`} label={pick(lang, 'Courts, commissions & tribunals', 'न्यायालय, आयोग व अधिकरण')} onClick={() => onNavigate('judiciary')} />
        </div>
      </div>
      <div className="lg:col-span-7 glass-card rounded-2xl p-4 sm:p-5 space-y-3">
        <h3 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-gold)]">{pick(lang, 'Official eCourts services', 'आधिकारिक ई-कोर्ट्स सेवाएँ')}</h3>
        <div className="grid sm:grid-cols-2 gap-2">
          {JUDICIARY_QUICK_LINKS.map((l) => (
            <a
              key={l.id}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-xs font-semibold text-[var(--text-primary)] transition"
            >
              <span>{pick(lang, l.en, l.hi)}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
        <button type="button" onClick={() => onNavigate('cases')} className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer">
          {pick(lang, `${CATALOG_COUNTS.landmarkCases} landmark judgments explained`, `${CATALOG_COUNTS.landmarkCases} ऐतिहासिक निर्णयों की व्याख्या`)}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
        <SourceLine lang={lang} sourceName="eCommittee, Supreme Court of India — eCourts" sourceUrl="https://ecourts.gov.in/" />
      </div>
    </div>
  </section>
);

/* ───────────── 08 · Government services ───────────── */

export const HomeServices: React.FC<Props> = ({ lang, onNavigate }) => (
  <section id="home-services" aria-labelledby="home-services-title" className="home-section space-y-4">
    <SectionHeader
      lang={lang}
      index={8}
      headingId="home-services-title"
      eyebrowEn="Government services"
      eyebrowHi="सरकारी सेवाएँ"
      titleEn="Rights, forms and official portals for every citizen"
      titleHi="हर नागरिक के लिए अधिकार, फ़ॉर्म और आधिकारिक पोर्टल"
      descEn={`${CATALOG_COUNTS.rightsModules} rights modules, ${CATALOG_COUNTS.departments} ministries and departments, ${CATALOG_COUNTS.openPortals} verified portals and services for all ${CATALOG_COUNTS.statesAndUts} States and UTs.`}
      descHi={`${CATALOG_COUNTS.rightsModules} अधिकार मॉड्यूल, ${CATALOG_COUNTS.departments} मंत्रालय व विभाग, ${CATALOG_COUNTS.openPortals} सत्यापित पोर्टल तथा सभी ${CATALOG_COUNTS.statesAndUts} राज्यों व संघ राज्य क्षेत्रों की सेवाएँ।`}
    />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {SERVICE_TILES.map((t) => (
        <button
          key={t.section}
          type="button"
          onClick={() => onNavigate('citizen-gov-hub', undefined, undefined, t.section)}
          className="glass-card rounded-2xl p-4 text-left space-y-1.5 border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] transition cursor-pointer group"
        >
          <span className="flex items-center justify-between gap-2">
            <span className={`text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] ${lang === 'hi' ? 'font-hindi' : ''}`}>{pick(lang, t.en, t.hi)}</span>
            <ArrowRight className="w-4 h-4 text-[var(--accent-teal)] shrink-0 group-hover:translate-x-0.5 transition" aria-hidden="true" />
          </span>
          <span className="block text-xs text-[var(--text-secondary)] leading-relaxed">{pick(lang, t.descEn, t.descHi)}</span>
        </button>
      ))}
    </div>
    <div className="grid md:grid-cols-12 gap-3">
      <div className="md:col-span-8 glass-card rounded-2xl p-4 space-y-2">
        <h3 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-gold)]">{pick(lang, 'National helplines — tap to call', 'राष्ट्रीय हेल्पलाइन — कॉल हेतु टैप करें')}</h3>
        <div className="grid sm:grid-cols-3 gap-2">
          {NATIONAL_HELPLINES.map((h) => (
            <a key={h.number} href={`tel:${h.number}`} className="flex items-center gap-2.5 p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] transition">
              <Phone className="w-4 h-4 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
              <span className="min-w-0">
                <span className="block font-mono-code text-base font-bold text-[var(--text-primary)]">{h.number}</span>
                <span className="block text-[11px] text-[var(--text-secondary)] leading-snug">{pick(lang, h.en, h.hi)}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
      <a
        href={BHARAT_GST_BILLING.primaryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="md:col-span-4 glass-card rounded-2xl p-4 space-y-1.5 border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] transition block"
      >
        <span className="flex items-center justify-between gap-2 text-sm font-bold text-[var(--text-primary)]">
          {pick(lang, BHARAT_GST_BILLING.en, BHARAT_GST_BILLING.hi)}
          <ExternalLink className="w-4 h-4 text-[var(--accent-teal)]" aria-hidden="true" />
        </span>
        <span className="block text-xs text-[var(--text-secondary)] leading-relaxed">{pick(lang, BHARAT_GST_BILLING.descEn, BHARAT_GST_BILLING.descHi)}</span>
        <span className="block text-[10px] font-mono-code text-[var(--text-muted)]">{pick(lang, 'Sister app · free', 'सहयोगी ऐप · निःशुल्क')}</span>
      </a>
    </div>
  </section>
);

/* ───────────── 09 · Learn & practise ───────────── */

export const HomeLearn: React.FC<Props> = ({ lang, onNavigate }) => {
  const tools: { view: AppView; icon: React.ReactNode; stat: string; en: string; hi: string; descEn: string; descHi: string }[] = [
    { view: 'smart-study', icon: <Sparkles className="w-5 h-5 text-[var(--accent-gold)]" />, stat: `${CATALOG_COUNTS.smartStudyChapters} chapters`, en: 'Smart study notes & memory tricks', hi: 'स्मार्ट अध्ययन नोट्स व याद रखने की ट्रिक्स', descEn: 'Visual sticky-note sheets, simple Hinglish explanations and exam memory tricks.', descHi: 'विज़ुअल स्टिकी नोट्स, सरल Hinglish व्याख्या और परीक्षा ट्रिक्स।' },
    { view: 'mapper', icon: <ArrowLeftRight className="w-5 h-5 text-[var(--accent-teal)]" />, stat: `${CATALOG_COUNTS.criminalMappings + CATALOG_COUNTS.gazetteIpcBnsMappings} mappings`, en: 'Old ↔ new criminal law mapper', hi: 'पुरानी ↔ नई आपराधिक विधि मैपर', descEn: 'Cross-reference CrPC, IPC and Evidence Act sections with BNSS, BNS and BSA 2023.', descHi: 'CrPC, IPC व साक्ष्य अधिनियम की धाराओं की BNSS, BNS व BSA 2023 से तुलना।' },
    { view: 'constitution-explorer', icon: <Compass className="w-5 h-5 text-[var(--accent-gold)]" />, stat: '25 Parts · 12 Schedules', en: 'Constitution architecture', hi: 'संविधान संरचना', descEn: 'Preamble, Parts, Schedules and landmark amendments.', descHi: 'प्रस्तावना, भाग, अनुसूचियाँ व प्रमुख संशोधन।' },
    { view: 'cases', icon: <Gavel className="w-5 h-5 text-rose-400" />, stat: `${CATALOG_COUNTS.landmarkCases} judgments`, en: 'Landmark cases', hi: 'ऐतिहासिक निर्णय', descEn: 'Facts, issues and ratio decidendi linked to the sections they interpret.', descHi: 'तथ्य, विधिक प्रश्न व निर्णय-सिद्धांत, संबंधित धाराओं से जुड़े।' },
    { view: 'comparisons', icon: <Columns className="w-5 h-5 text-sky-400" />, stat: `${CATALOG_COUNTS.comparisons} tables`, en: 'Side-by-side distinctions', hi: 'तुलनात्मक सारणियाँ', descEn: 'Sale vs agreement to sell, indemnity vs guarantee, FIR vs complaint and more.', descHi: 'विक्रय बनाम विक्रय करार, क्षतिपूर्ति बनाम प्रत्याभूति, FIR बनाम परिवाद आदि।' },
    { view: 'maxims', icon: <ScrollText className="w-5 h-5 text-amber-400" />, stat: `${CATALOG_COUNTS.maxims} maxims`, en: 'Latin legal maxims', hi: 'लैटिन विधिक सूत्र', descEn: 'Meaning, Indian application and examples.', descHi: 'अर्थ, भारतीय अनुप्रयोग व उदाहरण।' },
    { view: 'flashcards', icon: <Layers className="w-5 h-5 text-emerald-400" />, stat: `${CATALOG_COUNTS.flashcards} cards · ${CATALOG_COUNTS.mcqs} MCQs`, en: '3D flashcards & MCQ quiz', hi: '3D फ्लैशकार्ड व MCQ प्रश्नोत्तरी', descEn: 'Active-recall deck with mastery tracking and explained answers.', descHi: 'मास्टरी ट्रैकिंग सहित फ्लैशकार्ड व व्याख्या सहित उत्तर।' },
    { view: 'dictionary', icon: <Languages className="w-5 h-5 text-[var(--accent-teal)]" />, stat: pick(lang, 'Bilingual', 'द्विभाषी'), en: 'Legal dictionary', hi: 'विधिक शब्दकोश', descEn: 'Legal terms explained in English and Hindi.', descHi: 'विधिक शब्द हिंदी व English में।' },
  ];
  return (
    <section id="home-learn" aria-labelledby="home-learn-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={9}
        headingId="home-learn-title"
        eyebrowEn="Learn & practise"
        eyebrowHi="अध्ययन व अभ्यास"
        titleEn="Study tools for LLB, judiciary, CA/CS and UPSC"
        titleHi="LLB, न्यायिक सेवा, CA/CS व UPSC के लिए अध्ययन टूल्स"
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {tools.map((t) => (
          <button
            key={t.view}
            type="button"
            onMouseMove={handleCardTiltMove}
            onMouseLeave={handleCardTiltLeave}
            onClick={() => onNavigate(t.view)}
            className="tilt-card glass-card rounded-2xl p-4 text-left flex flex-col justify-between gap-2.5 cursor-pointer group"
          >
            <span className="space-y-2 block">
              <span className="flex items-center justify-between">
                <span className="p-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]" aria-hidden="true">
                  {t.icon}
                </span>
                <span className="font-mono-code text-[10.5px] text-[var(--text-muted)]">{t.stat}</span>
              </span>
              <span className={`block text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-teal)] transition ${lang === 'hi' ? 'font-hindi' : 'font-legal-serif'}`}>
                {pick(lang, t.en, t.hi)}
              </span>
              <span className="block text-xs text-[var(--text-secondary)] leading-relaxed">{pick(lang, t.descEn, t.descHi)}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)]">
              {pick(lang, 'Open', 'खोलें')} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

/* ───────────── 10 · Sources & trust ───────────── */

export const HomeTrust: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const promises = [
    { icon: <BadgeCheck className="w-4 h-4" />, en: 'Every Act shows its official source and last-verified date.', hi: 'हर अधिनियम पर उसका आधिकारिक स्रोत व अंतिम सत्यापन तिथि।' },
    { icon: <ShieldCheck className="w-4 h-4" />, en: 'Repealed laws (IPC, CrPC, Evidence Act) appear only as “old law” with their 2023 replacement.', hi: 'निरसित कानून (IPC, CrPC, साक्ष्य अधिनियम) केवल “पुराना कानून” के रूप में, 2023 के प्रतिस्थापन सहित।' },
    { icon: <Lock className="w-4 h-4" />, en: 'No account needed — notes, bookmarks and drafts stay on your device.', hi: 'खाते की ज़रूरत नहीं — नोट्स, बुकमार्क व प्रारूप आपके डिवाइस पर रहते हैं।' },
    { icon: <Bot className="w-4 h-4" />, en: 'No invented numbers: every figure on this page is counted from the app’s data.', hi: 'कोई काल्पनिक आँकड़ा नहीं: इस पृष्ठ का हर आँकड़ा ऐप के डेटा से गिना गया है।' },
  ];
  return (
    <section id="home-trust" aria-labelledby="home-trust-title" className="home-section space-y-4">
      <SectionHeader
        lang={lang}
        index={10}
        headingId="home-trust-title"
        eyebrowEn="Sources & trust"
        eyebrowHi="स्रोत व विश्वसनीयता"
        titleEn="Built on official sources, reviewed regularly"
        titleHi="आधिकारिक स्रोतों पर आधारित, नियमित समीक्षा"
        descEn={`Content last reviewed ${formatReviewedDate(CONTENT_LAST_REVIEWED)}. VidhiSanhita is an educational reference, not legal advice — always verify the official text before relying on it.`}
        descHi={`सामग्री की अंतिम समीक्षा ${formatReviewedDate(CONTENT_LAST_REVIEWED, 'hi')}। VidhiSanhita एक शैक्षणिक संदर्भ है, कानूनी सलाह नहीं — भरोसा करने से पहले आधिकारिक पाठ अवश्य जाँचें।`}
      />
      <div className="grid lg:grid-cols-2 gap-3">
        <ul className="glass-card rounded-2xl p-4 space-y-2.5">
          {promises.map((p) => (
            <li key={p.en} className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text-primary)]">
              <span className="text-[var(--accent-teal)] mt-0.5 shrink-0" aria-hidden="true">
                {p.icon}
              </span>
              {pick(lang, p.en, p.hi)}
            </li>
          ))}
        </ul>
        <div className="glass-card rounded-2xl p-4 space-y-2.5">
          <h3 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-gold)]">{pick(lang, 'Verify on official portals', 'आधिकारिक पोर्टल पर जाँचें')}</h3>
          <div className="grid sm:grid-cols-2 gap-2">
            {OFFICIAL_SOURCES.map((s) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-xs font-semibold text-[var(--text-primary)] transition"
              >
                {pick(lang, s.en, s.hi)}
                <ExternalLink className="w-3.5 h-3.5 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            <a href={buildErrorReportUrl('Homepage feedback')} target="_blank" rel="noopener noreferrer" className="btn-glass px-3 py-2 text-xs">
              {pick(lang, 'Report an error or amendment', 'त्रुटि या संशोधन बताएँ')}
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a href="disclaimer/" className="btn-glass px-3 py-2 text-xs">
              {pick(lang, 'Disclaimer', 'अस्वीकरण')}
            </a>
            <a href="privacy/" className="btn-glass px-3 py-2 text-xs">
              {pick(lang, 'Privacy & ads policy', 'गोपनीयता व विज्ञापन नीति')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

