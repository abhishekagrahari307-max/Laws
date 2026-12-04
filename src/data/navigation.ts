/**
 * VidhiSanhita 3.0 — single source of truth for the primary navigation.
 *
 * Every link here targets a real, routable view (asserted by tests), so the
 * desktop mega menu, the mobile bottom bar and the "Get Started" launcher can
 * never point at a dead screen. Counts come from CATALOG_COUNTS (real data).
 */
import type { LucideIcon } from 'lucide-react';
import {
  BookMarked,
  BookOpen,
  BookOpenCheck,
  Bot,
  Building2,
  Calculator,
  FileCheck2,
  FilePenLine,
  FileSignature,
  FolderHeart,
  Gavel,
  GitCompareArrows,
  Globe,
  GraduationCap,
  Home,
  Landmark,
  Layers,
  Library,
  ListChecks,
  MapPin,
  Quote,
  Repeat,
  Scale,
  Scroll,
  ScrollText,
  Search,
  ShieldCheck,
  Sparkles,
  TrainFront,
} from 'lucide-react';
import { CATALOG_COUNTS } from './catalogMeta';
import type {
  AppView,
  CitizenHubTab,
  DraftTemplateId,
  LanguageMode,
  StatuteId,
} from '../types/legal';

/** Where a navigation item takes the user. */
export interface NavTarget {
  view: AppView;
  statute?: StatuteId | 'all';
  draftTemplate?: DraftTemplateId;
  section?: CitizenHubTab;
}

export interface NavLink {
  id: string;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
  icon: LucideIcon;
  target: NavTarget;
}

export interface NavGroupStat {
  value: number;
  en: string;
  hi: string;
}

export interface NavGroup {
  id: string;
  en: string;
  hi: string;
  icon: LucideIcon;
  /** Direct destination (no mega panel) — e.g. Home, VidhiAI. */
  target?: NavTarget;
  /** Mega-menu links (first link is the group's "overview" destination). */
  links?: NavLink[];
  /** Short intro shown in the mega panel's feature column. */
  blurbEn?: string;
  blurbHi?: string;
  /** Data-backed figures shown in the feature column (never invented). */
  stats?: NavGroupStat[];
}

const C = CATALOG_COUNTS;

export const PRIMARY_NAV: NavGroup[] = [
  {
    id: 'home',
    en: 'Home',
    hi: 'मुखपृष्ठ',
    icon: Home,
    target: { view: 'landing' },
  },
  {
    id: 'constitution',
    en: 'Constitution',
    hi: 'संविधान',
    icon: Landmark,
    blurbEn: 'The supreme law of India — Parts, Articles, Schedules and landmark interpretations.',
    blurbHi: 'भारत का सर्वोच्च कानून — भाग, अनुच्छेद, अनुसूचियाँ और ऐतिहासिक व्याख्याएँ।',
    stats: [
      { value: C.constitutionArticles, en: 'Article entries', hi: 'अनुच्छेद प्रविष्टियाँ' },
      { value: C.landmarkCases, en: 'Landmark cases', hi: 'ऐतिहासिक निर्णय' },
    ],
    links: [
      {
        id: 'constitution-explorer',
        en: 'Constitution Explorer',
        hi: 'संविधान दर्पण',
        descEn: 'Browse Parts, Schedules & Articles with plain-language notes',
        descHi: 'भाग, अनुसूचियाँ व अनुच्छेद सरल भाषा में',
        icon: Landmark,
        target: { view: 'constitution-explorer' },
      },
      {
        id: 'constitution-text',
        en: 'Constitution — Article Text',
        hi: 'संविधान — अनुच्छेद पाठ',
        descEn: 'Read article text in the bare-act reader',
        descHi: 'बेयर-एक्ट रीडर में अनुच्छेद पढ़ें',
        icon: ScrollText,
        target: { view: 'reader', statute: 'constitution' },
      },
      {
        id: 'citizen-rights',
        en: 'Know Your Rights',
        hi: 'अपने अधिकार जानें',
        descEn: 'Fundamental & statutory rights explained for citizens',
        descHi: 'नागरिकों के मौलिक व वैधानिक अधिकार',
        icon: ShieldCheck,
        target: { view: 'citizen-gov-hub', section: 'rights' },
      },
      {
        id: 'constitution-cases',
        en: 'Landmark Judgments',
        hi: 'ऐतिहासिक निर्णय',
        descEn: 'Kesavananda, Maneka Gandhi, Puttaswamy & more',
        descHi: 'केशवानंद, मेनका गांधी, पुट्टास्वामी आदि',
        icon: Gavel,
        target: { view: 'cases' },
      },
    ],
  },
  {
    id: 'indian-laws',
    en: 'Indian Laws',
    hi: 'भारतीय कानून',
    icon: Scale,
    blurbEn: 'Central & sectoral Acts including BNS, BNSS and BSA 2023, with old ↔ new section mapping.',
    blurbHi: 'BNS, BNSS, BSA 2023 सहित केंद्रीय व विभागीय अधिनियम, पुरानी ↔ नई धारा मैपिंग के साथ।',
    stats: [
      { value: C.statutes, en: 'Acts & Codes', hi: 'अधिनियम व संहिताएँ' },
      { value: C.bareActUnits, en: 'Bare-act sections', hi: 'बेयर-एक्ट धाराएँ' },
    ],
    links: [
      {
        id: 'reader',
        en: 'All Laws Reader',
        hi: 'सभी अधिनियम',
        descEn: 'Every Act in one bilingual reader with notes & bookmarks',
        descHi: 'सभी अधिनियम एक द्विभाषी रीडर में',
        icon: BookOpen,
        target: { view: 'reader', statute: 'all' },
      },
      {
        id: 'bns',
        en: 'Bharatiya Nyaya Sanhita (BNS)',
        hi: 'भारतीय न्याय संहिता',
        descEn: 'Substantive criminal law (replaced IPC on 1 July 2024)',
        descHi: 'मूल आपराधिक कानून (1 जुलाई 2024 से IPC की जगह)',
        icon: Scale,
        target: { view: 'reader', statute: 'bns' },
      },
      {
        id: 'bnss',
        en: 'Nagarik Suraksha Sanhita (BNSS)',
        hi: 'नागरिक सुरक्षा संहिता',
        descEn: 'Criminal procedure (replaced CrPC on 1 July 2024)',
        descHi: 'आपराधिक प्रक्रिया (1 जुलाई 2024 से CrPC की जगह)',
        icon: ScrollText,
        target: { view: 'reader', statute: 'bnss' },
      },
      {
        id: 'bsa',
        en: 'Bharatiya Sakshya Adhiniyam (BSA)',
        hi: 'भारतीय साक्ष्य अधिनियम',
        descEn: 'Law of evidence (replaced the Evidence Act on 1 July 2024)',
        descHi: 'साक्ष्य कानून (1 जुलाई 2024 से साक्ष्य अधिनियम की जगह)',
        icon: FileCheck2,
        target: { view: 'reader', statute: 'bsa' },
      },
      {
        id: 'mapper',
        en: 'Old ↔ New Law Mapper',
        hi: 'पुराने ↔ नए कानून',
        descEn: 'IPC → BNS, CrPC → BNSS, IEA → BSA converter',
        descHi: 'IPC → BNS, CrPC → BNSS, IEA → BSA रूपांतरण',
        icon: Repeat,
        target: { view: 'mapper' },
      },
      {
        id: 'comparisons',
        en: 'Section Comparisons',
        hi: 'धाराओं की तुलना',
        descEn: 'Side-by-side legal distinctions',
        descHi: 'विधिक अंतर एक नज़र में',
        icon: GitCompareArrows,
        target: { view: 'comparisons' },
      },
    ],
  },
  {
    id: 'state-laws',
    en: 'State Laws',
    hi: 'राज्य कानून',
    icon: MapPin,
    blurbEn: 'State-wise laws, rules, departments and High Court jurisdiction.',
    blurbHi: 'राज्यवार कानून, नियम, विभाग और उच्च न्यायालय क्षेत्राधिकार।',
    stats: [
      { value: C.statesAndUts, en: 'States & UTs', hi: 'राज्य व केंद्रशासित प्रदेश' },
      { value: C.departments, en: 'Departments', hi: 'विभाग' },
    ],
    links: [
      {
        id: 'states-explorer',
        en: 'State Laws Explorer',
        hi: 'राज्यवार कानून',
        descEn: 'Pick a State / UT to see its laws & High Court',
        descHi: 'राज्य चुनें — कानून व उच्च न्यायालय देखें',
        icon: MapPin,
        target: { view: 'citizen-gov-hub', section: 'states' },
      },
      {
        id: 'rules-repeals',
        en: 'Rules & Repeals',
        hi: 'नियम व निरसन',
        descEn: 'Subordinate rules and what has been repealed',
        descHi: 'अधीनस्थ नियम और निरस्त कानून',
        icon: Scroll,
        target: { view: 'citizen-gov-hub', section: 'rules' },
      },
      {
        id: 'departments',
        en: 'Department Directory',
        hi: 'विभाग निर्देशिका',
        descEn: 'Ministries & departments with official links',
        descHi: 'मंत्रालय व विभाग — आधिकारिक लिंक',
        icon: Building2,
        target: { view: 'citizen-gov-hub', section: 'departments' },
      },
    ],
  },
  {
    id: 'judiciary',
    en: 'Judiciary',
    hi: 'न्यायपालिका',
    icon: Gavel,
    blurbEn: 'Supreme Court, High Courts, tribunals and consumer forums — with official case-status links.',
    blurbHi: 'सर्वोच्च न्यायालय, उच्च न्यायालय, अधिकरण व उपभोक्ता आयोग — आधिकारिक केस-स्थिति लिंक सहित।',
    stats: [
      { value: C.highCourts, en: 'High Courts', hi: 'उच्च न्यायालय' },
      { value: C.courtForums, en: 'Courts & forums', hi: 'न्यायालय व मंच' },
    ],
    links: [
      {
        id: 'judiciary-explorer',
        en: 'Judiciary Explorer',
        hi: 'न्यायपालिका दर्पण',
        descEn: 'Court hierarchy, jurisdiction & e-filing portals',
        descHi: 'न्यायालय पदानुक्रम, क्षेत्राधिकार व ई-फाइलिंग',
        icon: Gavel,
        target: { view: 'judiciary' },
      },
      {
        id: 'cases',
        en: 'Landmark Judgments',
        hi: 'ऐतिहासिक निर्णय',
        descEn: 'Ratio, facts and impact of key rulings',
        descHi: 'प्रमुख निर्णयों का सार व प्रभाव',
        icon: BookMarked,
        target: { view: 'cases' },
      },
      {
        id: 'portals',
        en: 'eCourts & Open Justice',
        hi: 'ई-कोर्ट्स व ओपन जस्टिस',
        descEn: 'Official case status, NJDG & cause-list portals',
        descHi: 'आधिकारिक केस-स्थिति, NJDG व वाद-सूची',
        icon: Globe,
        target: { view: 'citizen-gov-hub', section: 'portals' },
      },
      {
        id: 'maxims',
        en: 'Legal Maxims',
        hi: 'विधिक सूत्र',
        descEn: 'Latin maxims with Indian examples',
        descHi: 'लैटिन सूत्र, भारतीय उदाहरणों सहित',
        icon: Quote,
        target: { view: 'maxims' },
      },
    ],
  },
  {
    id: 'drafting',
    en: 'Legal Drafting',
    hi: 'विधिक प्रारूपण',
    icon: FilePenLine,
    blurbEn: 'VidhiDraft studio — court, notice, property, government, tax & family drafts with live preview.',
    blurbHi: 'विधिड्राफ्ट स्टूडियो — कोर्ट, नोटिस, संपत्ति, सरकारी, कर व पारिवारिक प्रारूप लाइव प्रीव्यू के साथ।',
    stats: [{ value: C.draftTemplates, en: 'Draft templates', hi: 'ड्राफ्ट टेम्पलेट' }],
    links: [
      {
        id: 'draft-studio',
        en: 'VidhiDraft Studio',
        hi: 'विधिड्राफ्ट स्टूडियो',
        descEn: 'Full editor: clauses, numbering, signatures, PDF / DOCX',
        descHi: 'पूर्ण संपादक: क्लॉज़, क्रमांकन, हस्ताक्षर, PDF / DOCX',
        icon: FileSignature,
        target: { view: 'draft-studio' },
      },
      {
        id: 'quick-drafts',
        en: 'Quick Draft Generator',
        hi: 'त्वरित ड्राफ्ट जनरेटर',
        descEn: 'Fill a short form, get a ready notice',
        descHi: 'छोटा फॉर्म भरें, तैयार नोटिस पाएँ',
        icon: FilePenLine,
        target: { view: 'drafts' },
      },
      {
        id: 'rti',
        en: 'RTI Application',
        hi: 'RTI आवेदन',
        descEn: 'Section 6, RTI Act 2005',
        descHi: 'धारा 6, सूचना का अधिकार अधिनियम 2005',
        icon: FileCheck2,
        target: { view: 'drafts', draftTemplate: 'rti' },
      },
      {
        id: 'cheque138',
        en: 'Cheque Bounce Notice',
        hi: 'चेक बाउंस नोटिस',
        descEn: 'Section 138, Negotiable Instruments Act 1881',
        descHi: 'धारा 138, परक्राम्य लिखत अधिनियम 1881',
        icon: FileCheck2,
        target: { view: 'drafts', draftTemplate: 'cheque138' },
      },
      {
        id: 'forms',
        en: 'Legal Forms Library',
        hi: 'आवेदन प्रारूप',
        descEn: 'Official application formats',
        descHi: 'आधिकारिक आवेदन प्रारूप',
        icon: Layers,
        target: { view: 'citizen-gov-hub', section: 'forms' },
      },
    ],
  },
  {
    id: 'vidhi-ai',
    en: 'VidhiAI',
    hi: 'विधि AI',
    icon: Bot,
    target: { view: 'ai-assistant' },
  },
  {
    id: 'gov-services',
    en: 'Government Services',
    hi: 'सरकारी सेवाएँ',
    icon: Building2,
    blurbEn: 'Citizen rights, statutory calculators, official portals, railway & transport rules.',
    blurbHi: 'नागरिक अधिकार, वैधानिक कैलकुलेटर, आधिकारिक पोर्टल, रेलवे व परिवहन नियम।',
    stats: [
      { value: C.openPortals, en: 'Official portals', hi: 'आधिकारिक पोर्टल' },
      { value: C.rightsModules, en: 'Rights modules', hi: 'अधिकार मॉड्यूल' },
    ],
    links: [
      {
        id: 'citizen-hub',
        en: 'Citizen Rights',
        hi: 'नागरिक अधिकार',
        descEn: 'Arrest, consumer, cyber, women & senior-citizen rights',
        descHi: 'गिरफ़्तारी, उपभोक्ता, साइबर, महिला व वरिष्ठ नागरिक अधिकार',
        icon: ShieldCheck,
        target: { view: 'citizen-gov-hub', section: 'rights' },
      },
      {
        id: 'calculators',
        en: 'Legal Calculators',
        hi: 'विधिक कैलकुलेटर',
        descEn: 'Cheque-bounce limitation, rail refund, consumer forum',
        descHi: 'चेक बाउंस समय-सीमा, रेल रिफंड, उपभोक्ता आयोग',
        icon: Calculator,
        target: { view: 'citizen-gov-hub', section: 'calculators' },
      },
      {
        id: 'railway-parivahan',
        en: 'Railway & Parivahan',
        hi: 'रेलवे व परिवहन',
        descEn: 'Refund rules, traffic fines & licence services',
        descHi: 'रिफंड नियम, ट्रैफ़िक जुर्माना व लाइसेंस सेवाएँ',
        icon: TrainFront,
        target: { view: 'railway-parivahan' },
      },
      {
        id: 'gov-portals',
        en: 'Official Portals',
        hi: 'आधिकारिक पोर्टल',
        descEn: 'India Code, eGazette, RTI Online, Cyber 1930',
        descHi: 'इंडिया कोड, ई-गजट, RTI ऑनलाइन, साइबर 1930',
        icon: Globe,
        target: { view: 'citizen-gov-hub', section: 'portals' },
      },
    ],
  },
  {
    id: 'resources',
    en: 'Resources',
    hi: 'संसाधन',
    icon: Library,
    blurbEn: 'Study tools for students and aspirants — notes, dictionary, flashcards and mock tests.',
    blurbHi: 'विद्यार्थियों के लिए अध्ययन उपकरण — नोट्स, शब्दकोश, फ्लैशकार्ड व मॉक टेस्ट।',
    stats: [
      { value: C.flashcards, en: 'Flashcards', hi: 'फ्लैशकार्ड' },
      { value: C.mcqs, en: 'Practice MCQs', hi: 'अभ्यास MCQ' },
    ],
    links: [
      {
        id: 'dictionary',
        en: 'Legal Dictionary',
        hi: 'विधिक शब्दकोश',
        descEn: 'Bilingual A–Z legal terms',
        descHi: 'द्विभाषी A–Z विधिक शब्द',
        icon: BookOpenCheck,
        target: { view: 'dictionary' },
      },
      {
        id: 'smart-study',
        en: 'Visual Notes & Tricks',
        hi: 'विज़ुअल नोट्स व ट्रिक्स',
        descEn: 'Sticky-note posters and memory tricks',
        descHi: 'स्टिकी-नोट पोस्टर व याद रखने की ट्रिक्स',
        icon: Sparkles,
        target: { view: 'smart-study' },
      },
      {
        id: 'flashcards',
        en: '3D Flashcards',
        hi: '3D फ्लैशकार्ड',
        descEn: 'Active-recall revision',
        descHi: 'सक्रिय-स्मरण पुनरावृत्ति',
        icon: Layers,
        target: { view: 'flashcards' },
      },
      {
        id: 'mcq',
        en: 'Mock Tests & PYQs',
        hi: 'मॉक टेस्ट व PYQ',
        descEn: 'Judiciary, LLB, AIBE practice',
        descHi: 'न्यायपालिका, LLB, AIBE अभ्यास',
        icon: ListChecks,
        target: { view: 'mcq' },
      },
      {
        id: 'workspace',
        en: 'My Workspace',
        hi: 'मेरा कार्यक्षेत्र',
        descEn: 'Bookmarks, notes, planner & backup',
        descHi: 'बुकमार्क, नोट्स, प्लानर व बैकअप',
        icon: FolderHeart,
        target: { view: 'workspace' },
      },
    ],
  },
];

/** "Get Started" launcher — intent-first shortcuts. `search` opens the universal search. */
export interface StartIntent {
  id: string;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
  icon: LucideIcon;
  target?: NavTarget;
  action?: 'search';
}

export const GET_STARTED_INTENTS: StartIntent[] = [
  {
    id: 'find-law',
    en: 'Find a law or section',
    hi: 'कानून या धारा खोजें',
    descEn: 'Search IPC 420, BNS 318, Article 21…',
    descHi: 'IPC 420, BNS 318, अनुच्छेद 21… खोजें',
    icon: Search,
    action: 'search',
  },
  {
    id: 'ask-ai',
    en: 'Ask VidhiAI',
    hi: 'विधि AI से पूछें',
    descEn: 'Offline legal study assistant',
    descHi: 'ऑफलाइन विधिक अध्ययन सहायक',
    icon: Bot,
    target: { view: 'ai-assistant' },
  },
  {
    id: 'draft',
    en: 'Draft a document',
    hi: 'दस्तावेज़ ड्राफ्ट करें',
    descEn: `${C.draftTemplates} templates with live preview`,
    descHi: `${C.draftTemplates} टेम्पलेट, लाइव प्रीव्यू`,
    icon: FileSignature,
    target: { view: 'draft-studio' },
  },
  {
    id: 'rights',
    en: 'Know my rights',
    hi: 'मेरे अधिकार',
    descEn: 'Arrest, consumer, cyber & more',
    descHi: 'गिरफ़्तारी, उपभोक्ता, साइबर आदि',
    icon: ShieldCheck,
    target: { view: 'citizen-gov-hub', section: 'rights' },
  },
  {
    id: 'court',
    en: 'Find a court',
    hi: 'न्यायालय खोजें',
    descEn: 'Jurisdiction & official case status',
    descHi: 'क्षेत्राधिकार व आधिकारिक केस-स्थिति',
    icon: Gavel,
    target: { view: 'judiciary' },
  },
  {
    id: 'study',
    en: 'Prepare for exams',
    hi: 'परीक्षा की तैयारी',
    descEn: 'Notes, flashcards & mock tests',
    descHi: 'नोट्स, फ्लैशकार्ड व मॉक टेस्ट',
    icon: GraduationCap,
    target: { view: 'mcq' },
  },
];

/** Mobile bottom bar: four destinations + "More" (opens the all-modules drawer). */
export interface BottomNavItem {
  id: string;
  en: string;
  hi: string;
  icon: LucideIcon;
  target: NavTarget;
  /** Views that light this tab up as "current". */
  activeViews: AppView[];
}

export const BOTTOM_NAV: BottomNavItem[] = [
  {
    id: 'home',
    en: 'Home',
    hi: 'होम',
    icon: Home,
    target: { view: 'landing' },
    activeViews: ['landing'],
  },
  {
    id: 'laws',
    en: 'Laws',
    hi: 'कानून',
    icon: Scale,
    target: { view: 'reader', statute: 'all' },
    activeViews: ['reader', 'mapper', 'comparisons', 'constitution-explorer', 'cases'],
  },
  {
    id: 'drafting',
    en: 'Drafting',
    hi: 'ड्राफ्ट',
    icon: FilePenLine,
    target: { view: 'draft-studio' },
    activeViews: ['draft-studio', 'drafts'],
  },
  {
    id: 'services',
    en: 'Services',
    hi: 'सेवाएँ',
    icon: Building2,
    target: { view: 'citizen-gov-hub' },
    activeViews: ['citizen-gov-hub', 'railway-parivahan', 'judiciary'],
  },
];

/** Label helper: nav chrome stays compact, so bilingual mode shows English with Hindi as tooltip. */
export function navLabel(lang: LanguageMode, item: { en: string; hi: string }): string {
  return lang === 'hi' ? item.hi : item.en;
}

/**
 * Which primary group owns the current screen. Explicit so that a view linked from
 * two menus (e.g. Landmark Judgments) highlights exactly one top-level item.
 */
export function activeGroupId(
  view: AppView,
  section?: CitizenHubTab,
  statute?: StatuteId | 'all'
): string {
  switch (view) {
    case 'landing':
      return 'home';
    case 'constitution-explorer':
      return 'constitution';
    case 'reader':
      return statute === 'constitution' ? 'constitution' : 'indian-laws';
    case 'mapper':
    case 'comparisons':
      return 'indian-laws';
    case 'judiciary':
    case 'cases':
    case 'maxims':
      return 'judiciary';
    case 'draft-studio':
    case 'drafts':
      return 'drafting';
    case 'ai-assistant':
      return 'vidhi-ai';
    case 'citizen-gov-hub':
      return section === 'states' || section === 'rules' || section === 'departments'
        ? 'state-laws'
        : 'gov-services';
    case 'railway-parivahan':
      return 'gov-services';
    default:
      return 'resources';
  }
}

/** All views reachable from the primary navigation (used by tests to prove full coverage). */
export function reachableViews(): Set<AppView> {
  const out = new Set<AppView>();
  for (const g of PRIMARY_NAV) {
    if (g.target) out.add(g.target.view);
    for (const l of g.links ?? []) out.add(l.target.view);
  }
  for (const i of GET_STARTED_INTENTS) if (i.target) out.add(i.target.view);
  for (const b of BOTTOM_NAV) out.add(b.target.view);
  return out;
}
