/**
 * Search-engine & AI-crawler visibility map.
 *
 * The app itself uses hash routes (`#/reader/bns`). Search engines ignore everything after `#`,
 * so a sitemap of hash URLs is effectively a single URL. At build time (scripts/seo/vitePluginSeo.ts)
 * every route below is pre-rendered to a real path (`/reader/bns/`) with its own <title>,
 * description, canonical URL, Open Graph tags and crawlable text. The same list feeds
 * sitemap.xml and llms.txt, so the three never drift apart.
 *
 * Copy here must stay factual: counts come from CATALOG_COUNTS and statute facts from STATUTES_META.
 */
import { ALL_STATUTES, CATALOG_COUNTS } from './catalogMeta';
import { LANDMARK_CASES, LEGAL_COMPARISONS, LEGAL_MAXIMS } from './casesAndMaximsData';
import { LEGAL_DICTIONARY } from './dictionaryData';
import { SMART_STUDY_CHAPTERS } from './smartStudyData';
import type { AppView, CitizenHubTab, StatuteId } from '../types/legal';

/** Canonical production origin (GitHub Pages is a mirror and points its canonicals here). */
export const SITE_ORIGIN = 'https://vidhisanhita-indian-laws.vercel.app';
export const SITE_NAME = 'VidhiSanhita';
export const SITE_TAGLINE = 'One Nation. One Legal Knowledge Platform.';
/** Date the legal content on these pages was last reviewed (shown on pages, used as sitemap lastmod). */
export const CONTENT_LAST_REVIEWED = '2026-12-02';
export const OFFICIAL_SOURCE = { name: 'India Code (Legislative Department, Govt. of India)', url: 'https://www.indiacode.nic.in/' };
export const OG_IMAGE = { path: 'og-image.jpg', width: 1200, height: 630, alt: 'VidhiSanhita — Indian Laws, Constitution, BNSS 2023 and Citizen Rights in English and Hindi' };

export interface SeoRoute {
  /** URL path without leading/trailing slash; '' = home page. */
  path: string;
  /** Hash route the SPA should open for this path. */
  hash: string;
  view: AppView;
  statute?: StatuteId;
  section?: CitizenHubTab;
  title: string;
  description: string;
  h1: string;
  /** Hindi heading/summary for bilingual crawlable text. */
  h1Hi?: string;
  intro: string;
  introHi?: string;
  bullets: string[];
  /** Sitemap priority 0–1. */
  priority: number;
  /** llms.txt section. */
  group: 'Start here' | 'Laws & Constitution' | 'Courts & Citizen Services' | 'Drafting' | 'Study tools';
  /** Primary official source for this page's legal information. */
  source?: { name: string; url: string };
}

const C = CATALOG_COUNTS;
const fmt = (n: number) => n.toLocaleString('en-IN');

const VIEW_ROUTES: SeoRoute[] = [
  {
    path: '',
    hash: '#/',
    view: 'landing',
    title: 'VidhiSanhita — Indian Laws, Constitution, BNS/BNSS/BSA 2023 & Citizen Rights (English + हिंदी)',
    description: `Free bilingual Indian law platform: ${C.statutes} Acts incl. BNS, BNSS & BSA 2023, ${fmt(C.bareActUnits)} bare-act sections, Constitution explorer, IPC→BNS mapper, ${C.draftTemplates} legal draft templates and citizen-rights tools.`,
    h1: 'VidhiSanhita — Indian Laws & Citizen Rights Platform',
    h1Hi: 'विधि संहिता — भारतीय कानून एवं नागरिक अधिकार मंच',
    intro: `${SITE_TAGLINE} VidhiSanhita is a free, bilingual (English + Hindi) reference for Indian law: the Constitution, the 2023 criminal-law codes (Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita, Bharatiya Sakshya Adhiniyam), civil and sectoral Acts, courts, citizen services and a legal drafting studio. It is an educational reference, not legal advice.`,
    introHi: 'विधि संहिता भारतीय कानून का निःशुल्क द्विभाषी (अंग्रेज़ी + हिंदी) संदर्भ है — संविधान, 2023 की नई आपराधिक संहिताएँ, दीवानी व विभागीय अधिनियम, न्यायालय, नागरिक सेवाएँ और विधिक प्रारूपण स्टूडियो। यह शैक्षिक संदर्भ है, कानूनी सलाह नहीं।',
    bullets: [
      `${C.statutes} central & sectoral Acts with ${fmt(C.bareActUnits)} bare-act sections`,
      `${C.constitutionArticles} Constitution article entries across Parts & Schedules`,
      `${C.gazetteIpcBnsMappings} IPC → BNS section mappings from the official gazette table`,
      `${C.draftTemplates} legal draft templates (court, notice, property, government, tax, family)`,
      `${C.highCourts} High Courts and ${C.statesAndUts} States & UTs covered`,
    ],
    priority: 1,
    group: 'Start here',
    source: OFFICIAL_SOURCE,
  },
  {
    path: 'reader',
    hash: '#/reader',
    view: 'reader',
    title: `All Indian Laws Reader — ${C.statutes} Acts, ${fmt(C.bareActUnits)} Bare-Act Sections (EN + हिंदी) | VidhiSanhita`,
    description: `Read ${C.statutes} Indian Acts in one bilingual reader: Constitution, BNS, BNSS, BSA 2023, Contract Act, Sale of Goods, Companies, NI Act, Railways, Motor Vehicles and more — ${fmt(C.bareActUnits)} sections with notes.`,
    h1: 'All Indian Laws — Bilingual Bare-Act Reader',
    h1Hi: 'सभी भारतीय कानून — द्विभाषी बेयर-एक्ट रीडर',
    intro: `Browse ${C.statutes} central and sectoral Acts section by section, with plain-language notes, bookmarks and study tracking. Every Act page links to its official text on India Code.`,
    bullets: ALL_STATUTES.slice(0, 12).map((s) => `${s.title} — ${s.actNumber}`),
    priority: 0.95,
    group: 'Laws & Constitution',
    source: OFFICIAL_SOURCE,
  },
  {
    path: 'constitution-explorer',
    hash: '#/constitution-explorer',
    view: 'constitution-explorer',
    title: 'Constitution of India Explorer — Parts, Articles, Schedules & Amendments | VidhiSanhita',
    description: `Explore the Constitution of India: ${C.constitutionArticles} article entries, Parts (22 original, 25 today), 12 Schedules, Fundamental Rights, Directive Principles and landmark interpretations — in English and Hindi.`,
    h1: 'Constitution of India Explorer',
    h1Hi: 'भारत का संविधान — दर्पण',
    intro: 'The Constitution was adopted on 26 November 1949 and came into force on 26 January 1950. It originally had 395 Articles in 22 Parts and 8 Schedules; after amendments it has 25 Parts and 12 Schedules. Explore Fundamental Rights (Part III), Directive Principles (Part IV), Fundamental Duties (Part IVA) and the amendment procedure (Article 368).',
    bullets: [
      'Part III — Fundamental Rights (Articles 12–35)',
      'Part IV — Directive Principles of State Policy (Articles 36–51)',
      'Part IVA — Fundamental Duties (Article 51A)',
      'Writ jurisdiction — Article 32 (Supreme Court) and Article 226 (High Courts)',
      'Article 368 — Amendment procedure and the basic-structure doctrine',
    ],
    priority: 0.9,
    group: 'Laws & Constitution',
    source: { name: 'Legislative Department, Ministry of Law & Justice', url: 'https://legislative.gov.in/' },
  },
  {
    path: 'mapper',
    hash: '#/mapper',
    view: 'mapper',
    title: 'IPC → BNS, CrPC → BNSS, Evidence Act → BSA Section Converter (2023 Codes) | VidhiSanhita',
    description: `Convert old criminal-law sections to the new 2023 codes: IPC → Bharatiya Nyaya Sanhita, CrPC → Bharatiya Nagarik Suraksha Sanhita, Indian Evidence Act → Bharatiya Sakshya Adhiniyam. ${C.gazetteIpcBnsMappings} gazette mappings plus ${C.criminalMappings} explained conversions.`,
    h1: 'Old ↔ New Criminal Law Section Mapper',
    h1Hi: 'पुराने ↔ नए आपराधिक कानून — धारा रूपांतरण',
    intro: 'The Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita and Bharatiya Sakshya Adhiniyam replaced the IPC (1860), CrPC (1973) and Indian Evidence Act (1872) with effect from 1 July 2024. Offences committed before that date continue under the old laws.',
    bullets: [
      'IPC 420 (cheating) → BNS 318(4)',
      'IPC 302 (murder) → BNS 103',
      'CrPC 154 (FIR) → BNSS 173',
      'Evidence Act 65B (electronic records) → BSA 63',
    ],
    priority: 0.9,
    group: 'Laws & Constitution',
    source: { name: 'Ministry of Home Affairs, Govt. of India', url: 'https://www.mha.gov.in/' },
  },
  {
    path: 'comparisons',
    hash: '#/comparisons',
    view: 'comparisons',
    title: 'Legal Distinctions Side-by-Side — Exam-Ready Section Comparisons | VidhiSanhita',
    description: `${C.comparisons} side-by-side comparisons of commonly confused Indian legal concepts and sections, written for law students and judiciary aspirants.`,
    h1: 'Section & Concept Comparisons',
    intro: 'Side-by-side tables that separate commonly confused provisions — useful for LLB, judiciary and civil-services preparation.',
    bullets: LEGAL_COMPARISONS.slice(0, 6).map((c) => c.title),
    priority: 0.6,
    group: 'Study tools',
  },
  {
    path: 'cases',
    hash: '#/cases',
    view: 'cases',
    title: 'Landmark Supreme Court Judgments of India — Facts, Ratio & Impact | VidhiSanhita',
    description: `${C.landmarkCases} landmark Indian judgments explained: Kesavananda Bharati, Maneka Gandhi, K.S. Puttaswamy and more — facts, ratio decidendi and constitutional impact.`,
    h1: 'Landmark Judgments',
    h1Hi: 'ऐतिहासिक न्यायिक निर्णय',
    intro: 'Key rulings that shaped Indian constitutional and criminal law, each with facts, the legal question, the ratio and its impact. Always read the full judgment on the official court portal before relying on it.',
    bullets: LANDMARK_CASES.slice(0, 10).map((c) => `${c.name} (${c.year}) — ${c.citation}`),
    priority: 0.8,
    group: 'Courts & Citizen Services',
    source: { name: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
  },
  {
    path: 'judiciary',
    hash: '#/judiciary',
    view: 'judiciary',
    title: `Indian Judiciary Explorer — Supreme Court, ${C.highCourts} High Courts, Tribunals & Case Status | VidhiSanhita`,
    description: `Find the right court: Supreme Court, all ${C.highCourts} High Courts with benches and jurisdiction, ${C.courtForums} courts, tribunals and consumer forums, with official case-status and e-filing links.`,
    h1: 'Judiciary Explorer',
    h1Hi: 'न्यायपालिका दर्पण',
    intro: `Court hierarchy and jurisdiction for India: the Supreme Court, ${C.highCourts} High Courts (principal seats and benches), district courts, tribunals and consumer commissions — each linked to its official website and case-status portal.`,
    bullets: [
      'Supreme Court of India — Article 124 onwards',
      `${C.highCourts} High Courts with principal seats, benches and territorial jurisdiction`,
      'eCourts services, NJDG and cause lists (official portals)',
    ],
    priority: 0.85,
    group: 'Courts & Citizen Services',
    source: { name: 'eCourts Services', url: 'https://ecourts.gov.in/' },
  },
  {
    path: 'citizen-gov-hub',
    hash: '#/citizen-gov-hub',
    view: 'citizen-gov-hub',
    title: 'Citizen Rights, Legal Calculators, Forms & Official Portals (India) | VidhiSanhita',
    description: `Know your rights and use free legal tools: ${C.rightsModules} citizen-rights modules, statutory calculators (cheque-bounce limitation, rail refund, consumer forum), legal forms and ${C.openPortals} official government portals.`,
    h1: 'Citizen & Government Services Hub',
    h1Hi: 'नागरिक एवं सरकारी सेवा केंद्र',
    intro: 'Plain-language guides to citizen rights, calculators for statutory deadlines and fees, official application formats, department directories and State-wise laws.',
    bullets: [
      'Rights on arrest, consumer rights, cyber-fraud reporting (1930), women and senior citizens',
      'Calculators: Section 138 NI Act timelines, railway refund, consumer-commission jurisdiction',
      'Official portals: India Code, eGazette, RTI Online, National Cyber Crime Portal',
    ],
    priority: 0.85,
    group: 'Courts & Citizen Services',
  },
  {
    path: 'citizen-gov-hub/states',
    hash: '#/citizen-gov-hub/states',
    view: 'citizen-gov-hub',
    section: 'states',
    title: `State Laws Explorer — ${C.statesAndUts} States & UTs, High Courts & Key State Acts | VidhiSanhita`,
    description: `State-wise Indian laws for all ${C.statesAndUts} States and Union Territories: key State Acts, RERA and grievance portals, and the High Court with jurisdiction.`,
    h1: 'State Laws Explorer',
    h1Hi: 'राज्यवार कानून',
    intro: `Pick any of the ${C.statesAndUts} States and Union Territories to see its notable State laws, official portals and the High Court that hears its cases.`,
    bullets: ['Uttar Pradesh — Allahabad High Court (Prayagraj, Lucknow Bench)', 'Maharashtra — Bombay High Court', 'Delhi (NCT) — Delhi High Court'],
    priority: 0.8,
    group: 'Courts & Citizen Services',
  },
  {
    path: 'railway-parivahan',
    hash: '#/railway-parivahan',
    view: 'railway-parivahan',
    title: 'Railway Refund Rules & Motor Vehicles (Parivahan) Fines Explorer | VidhiSanhita',
    description: 'Indian Railways ticket-refund rules and Motor Vehicles Act traffic offences and penalties explained, with links to the official IRCTC and Parivahan portals.',
    h1: 'Railway & Parivahan Explorer',
    h1Hi: 'रेलवे एवं परिवहन विधि',
    intro: 'Railway passenger rights and refund rules, and Motor Vehicles Act offences, penalties and licence services — summarised with their statutory basis.',
    bullets: ['Railways Act, 1989 — passenger rights and refunds', 'Motor Vehicles Act, 1988 (as amended in 2019) — offences and penalties'],
    priority: 0.7,
    group: 'Courts & Citizen Services',
    source: { name: 'Parivahan Sewa (MoRTH)', url: 'https://parivahan.gov.in/' },
  },
  {
    path: 'draft-studio',
    hash: '#/draft-studio',
    view: 'draft-studio',
    title: `VidhiDraft — Free Legal Drafting Studio: ${C.draftTemplates} Indian Legal Templates | VidhiSanhita`,
    description: `Draft Indian legal documents for free: ${C.draftTemplates} templates — court petitions, legal notices, property, government, GST & tax, and family matters — with live preview, clause library, signature blocks and PDF/DOCX export.`,
    h1: 'VidhiDraft — Legal Drafting Studio',
    h1Hi: 'विधिड्राफ्ट — विधिक प्रारूपण स्टूडियो',
    intro: `${C.draftTemplates} templates, each citing the law it is based on. Fill the form, see a live preview, add clauses and signature blocks, then export to PDF or DOCX. Drafts are stored on your device. Have a lawyer review important documents before filing.`,
    bullets: ['Court petitions & applications', 'Legal notices (incl. Section 138 NI Act cheque-bounce notice)', 'Property, rent & agreements', 'Government applications incl. RTI', 'GST & tax, family matters'],
    priority: 0.9,
    group: 'Drafting',
  },
  {
    path: 'drafts',
    hash: '#/drafts',
    view: 'drafts',
    title: 'Quick Legal Draft Generator — RTI, Cheque Bounce Notice, Cyber 1930 Complaint | VidhiSanhita',
    description: 'Generate common Indian legal drafts in minutes: RTI application (Section 6, RTI Act 2005), Section 138 NI Act cheque-bounce notice, cyber-fraud complaint, consumer complaint, FIR draft and rent agreement.',
    h1: 'Quick Legal Draft Generator',
    h1Hi: 'त्वरित विधिक ड्राफ्ट जनरेटर',
    intro: 'Short guided forms that produce ready-to-print drafts for the most common citizen needs.',
    bullets: ['RTI application — Section 6, RTI Act 2005', 'Cheque-bounce notice — Section 138, Negotiable Instruments Act 1881', 'Cyber-fraud complaint — helpline 1930 / cybercrime.gov.in'],
    priority: 0.8,
    group: 'Drafting',
  },
  {
    path: 'ai-assistant',
    hash: '#/ai-assistant',
    view: 'ai-assistant',
    title: 'VidhiAI — Offline Indian Law Study Assistant (English + हिंदी) | VidhiSanhita',
    description: 'Ask about Indian law sections and concepts and get answers drawn from VidhiSanhita’s own verified content — runs offline in your browser, no account needed.',
    h1: 'VidhiAI — Legal Study Assistant',
    h1Hi: 'विधि AI — विधिक अध्ययन सहायक',
    intro: 'A deterministic, offline assistant that answers from this site’s verified legal content and points you to the exact section. It does not replace a lawyer.',
    bullets: ['Answers cite the underlying section', 'Works offline after the first visit', 'English, Hindi and bilingual modes'],
    priority: 0.7,
    group: 'Start here',
  },
  {
    path: 'dictionary',
    hash: '#/dictionary',
    view: 'dictionary',
    title: 'Bilingual Legal Dictionary — English ↔ Hindi Legal Terms | VidhiSanhita',
    description: 'A–Z legal dictionary with English and Hindi meanings of Indian legal terms, for students, citizens and translators.',
    h1: 'Legal Dictionary (English ↔ हिंदी)',
    h1Hi: 'विधिक शब्दकोश',
    intro: 'Plain-language meanings of common Indian legal terms in English and Hindi.',
    bullets: LEGAL_DICTIONARY.slice(0, 8).map((d) => (d.hindiTerm ? `${d.term} — ${d.hindiTerm}` : d.term)),
    priority: 0.6,
    group: 'Study tools',
  },
  {
    path: 'maxims',
    hash: '#/maxims',
    view: 'maxims',
    title: 'Latin Legal Maxims with Indian Examples | VidhiSanhita',
    description: `${C.maxims} essential Latin legal maxims explained with Indian statutory and case-law examples.`,
    h1: 'Legal Maxims',
    intro: 'Latin maxims used in Indian courts, each with meaning and an Indian example.',
    bullets: LEGAL_MAXIMS.slice(0, 8).map((m) => `${m.latin} — ${m.literalMeaning}`),
    priority: 0.5,
    group: 'Study tools',
  },
  {
    path: 'smart-study',
    hash: '#/smart-study',
    view: 'smart-study',
    title: `Visual Law Notes — ${C.smartStudyChapters} Sticky-Note Posters & Memory Tricks | VidhiSanhita`,
    description: `${C.smartStudyChapters} visual sticky-note posters and memory tricks for Indian law exams (LLB, judiciary, UPSC law optional).`,
    h1: 'Visual Notes & Memory Tricks',
    intro: 'Revision posters that condense key chapters into memorable visual notes.',
    bullets: SMART_STUDY_CHAPTERS.slice(0, 8).map((c) => c.chapterTitle),
    priority: 0.5,
    group: 'Study tools',
  },
  {
    path: 'flashcards',
    hash: '#/flashcards',
    view: 'flashcards',
    title: `Indian Law Flashcards — ${C.flashcards} Active-Recall Cards | VidhiSanhita`,
    description: `${C.flashcards} 3D flashcards for active-recall revision of Indian law sections and concepts.`,
    h1: 'Law Flashcards',
    intro: 'Flip-card revision linked back to the exact section in the reader.',
    bullets: ['Linked to bare-act sections', 'Track mastered cards', 'Works offline'],
    priority: 0.5,
    group: 'Study tools',
  },
  {
    path: 'mcq',
    hash: '#/mcq',
    view: 'mcq',
    title: 'Indian Law MCQ Mock Tests — Judiciary, LLB, AIBE Practice | VidhiSanhita',
    description: `${C.mcqs} practice MCQs with explanations for judiciary, LLB, AIBE and UPSC aspirants, with a mistakes notebook.`,
    h1: 'Mock Tests & PYQ Practice',
    intro: 'Timed practice questions with explanations and a personal mistakes list.',
    bullets: ['Explanations cite the section', 'Mistakes notebook', 'Best-score tracking'],
    priority: 0.5,
    group: 'Study tools',
  },
];

function statuteRoute(id: StatuteId): SeoRoute | null {
  const s = ALL_STATUTES.find((x) => x.id === id);
  if (!s) return null;
  return {
    path: `reader/${s.id}`,
    hash: `#/reader/${s.id}`,
    view: 'reader',
    statute: s.id,
    title: `${s.title} (${s.shortName}) — Sections, Notes & Hindi | VidhiSanhita`,
    description: `${s.title} — ${s.actNumber}. ${s.tagline}`.slice(0, 300),
    h1: s.title,
    h1Hi: s.hindiTitle,
    intro: `${s.overview ?? s.tagline}${s.enforcedDate ? ` In force from ${s.enforcedDate}.` : ''}`,
    introHi: s.hindiTagline,
    bullets: [
      s.actNumber,
      ...(s.totalUnitsLabel ? [s.totalUnitsLabel] : []),
      ...(s.chaptersLabel ? [s.chaptersLabel] : []),
      ...(s.ministry ? [`Administering ministry: ${s.ministry}`] : []),
      ...(s.keyHighlights ?? []).slice(0, 4),
    ],
    priority: s.level === 1 ? 0.9 : s.level === 2 ? 0.85 : 0.75,
    group: 'Laws & Constitution',
    source: OFFICIAL_SOURCE,
  };
}

export const SEO_ROUTES: SeoRoute[] = [
  ...VIEW_ROUTES,
  ...ALL_STATUTES.map((s) => statuteRoute(s.id)).filter((r): r is SeoRoute => r !== null),
];

export function canonicalUrl(route: Pick<SeoRoute, 'path'>): string {
  return route.path ? `${SITE_ORIGIN}/${route.path}/` : `${SITE_ORIGIN}/`;
}

/** Map a pre-rendered path (e.g. "reader/bns") to the SPA hash route; null when unknown. */
export function hashForPath(path: string): string | null {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return SEO_ROUTES.find((r) => r.path === clean)?.hash ?? null;
}
