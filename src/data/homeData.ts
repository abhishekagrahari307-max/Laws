/**
 * VidhiSanhita 3.0 homepage content.
 *
 * Every figure here is either computed from the app's own data or a fixed constitutional fact,
 * and the counters are asserted against the full data sets in src/__tests__/homepage.test.ts —
 * so the homepage can never advertise a number the app does not actually contain.
 */
import type { CitizenHubTab, StatuteId } from '../types/legal';
import type { NavTarget } from './navigation';

/* ───────────── Section index (homepage "On this page" chips + anchors) ───────────── */

export interface HomeSection {
  id: string;
  en: string;
  hi: string;
}

export const HOME_SECTIONS: HomeSection[] = [
  { id: 'home-hero', en: 'Overview', hi: 'परिचय' },
  { id: 'home-dashboard', en: 'Live dashboard', hi: 'लाइव डैशबोर्ड' },
  { id: 'home-constitution', en: 'Constitution', hi: 'संविधान' },
  { id: 'home-categories', en: 'Law categories', hi: 'विधि श्रेणियाँ' },
  { id: 'home-vidhiai', en: 'VidhiAI', hi: 'विधि AI' },
  { id: 'home-vidhidraft', en: 'VidhiDraft', hi: 'विधि ड्राफ्ट' },
  { id: 'home-judiciary', en: 'Judiciary', hi: 'न्यायपालिका' },
  { id: 'home-services', en: 'Govt services', hi: 'सरकारी सेवाएँ' },
  { id: 'home-learn', en: 'Learn & practise', hi: 'अध्ययन व अभ्यास' },
  { id: 'home-trust', en: 'Sources & trust', hi: 'स्रोत व विश्वसनीयता' },
];

/* ───────────── Constitution facts ───────────── */

/**
 * Fixed constitutional facts (as adopted on 26 Nov 1949). The "current" figures shown next to
 * them (Parts, Schedules, article entries) are computed from constitutionData / CATALOG_COUNTS.
 */
export const CONSTITUTION_FACTS = {
  originalArticles: 395,
  originalParts: 22,
  originalSchedules: 8,
  adopted: '26 Nov 1949',
  adoptedHi: '26 नवंबर 1949',
  commenced: '26 Jan 1950',
  commencedHi: '26 जनवरी 1950',
} as const;

/** Explorer tabs the homepage can deep-link to (must match ConstitutionExplorerView tabs). */
export type ConstitutionTab = 'preamble' | 'articles-json' | 'parts' | 'schedules' | 'amendments';
export const CONSTITUTION_TABS: readonly ConstitutionTab[] = ['preamble', 'articles-json', 'parts', 'schedules', 'amendments'];

/* ───────────── 10 law categories ───────────── */

export type LawCategoryId =
  | 'criminal'
  | 'civil'
  | 'corporate'
  | 'tax'
  | 'property'
  | 'cyber'
  | 'family'
  | 'labour'
  | 'education'
  | 'environmental';

export interface LawCategory {
  id: LawCategoryId;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
  /** Acts in the reader that cover this category (opened from the card's chips). */
  statutes: StatuteId[];
  /** Where the card's main button goes. */
  primary: NavTarget;
  primaryEn: string;
  primaryHi: string;
  /** Optional drafting-studio category to open from the card. */
  draftCategory?: DraftCategoryId;
  /** Key provisions shown on the card (verified section / article numbers only). */
  keyPointsEn: string[];
  keyPointsHi: string[];
}

export const LAW_CATEGORIES: LawCategory[] = [
  {
    id: 'criminal',
    en: 'Criminal Law',
    hi: 'आपराधिक विधि',
    descEn: 'The 2023 codes that replaced the IPC, CrPC and Evidence Act from 1 July 2024 — with an old ↔ new section mapper.',
    descHi: '1 जुलाई 2024 से IPC, CrPC व साक्ष्य अधिनियम की जगह लागू 2023 की संहिताएँ — पुरानी ↔ नई धारा मैपर सहित।',
    statutes: ['bns', 'bnss', 'bsa'],
    primary: { view: 'reader', statute: 'bns' },
    primaryEn: 'Open BNS 2023',
    primaryHi: 'BNS 2023 खोलें',
    draftCategory: 'court',
    keyPointsEn: ['IPC 302 → BNS 103', 'CrPC 154 → BNSS 173', 'IEA 65B → BSA 63'],
    keyPointsHi: ['IPC 302 → BNS 103', 'CrPC 154 → BNSS 173', 'IEA 65B → BSA 63'],
  },
  {
    id: 'civil',
    en: 'Civil & Contract Law',
    hi: 'सिविल एवं संविदा विधि',
    descEn: 'Contracts, sale of goods and negotiable instruments — the everyday law of agreements, payments and cheques.',
    descHi: 'संविदा, माल विक्रय व परक्राम्य लिखत — समझौतों, भुगतान और चेक का रोज़मर्रा का कानून।',
    statutes: ['contract', 'soga', 'nia'],
    primary: { view: 'reader', statute: 'contract' },
    primaryEn: 'Open Contract Act',
    primaryHi: 'संविदा अधिनियम खोलें',
    draftCategory: 'notice',
    keyPointsEn: ['Contract Act s.10 — valid contract', 'NI Act s.138 — cheque dishonour'],
    keyPointsHi: ['संविदा अधिनियम धारा 10 — वैध संविदा', 'NI एक्ट धारा 138 — चेक अनादरण'],
  },
  {
    id: 'corporate',
    en: 'Corporate & Banking Law',
    hi: 'कॉर्पोरेट एवं बैंकिंग विधि',
    descEn: 'Companies, partnership firms, banking, SARFAESI and insolvency (IBC) for businesses and founders.',
    descHi: 'व्यवसायों के लिए कंपनी, भागीदारी फर्म, बैंकिंग, SARFAESI व दिवाला (IBC) कानून।',
    statutes: ['companies', 'partnership', 'banking'],
    primary: { view: 'reader', statute: 'companies' },
    primaryEn: 'Open Companies Act',
    primaryHi: 'कंपनी अधिनियम खोलें',
    draftCategory: 'business',
    keyPointsEn: ['Companies Act, 2013', 'IBC, 2016 · SARFAESI, 2002'],
    keyPointsHi: ['कंपनी अधिनियम, 2013', 'IBC, 2016 · SARFAESI, 2002'],
  },
  {
    id: 'tax',
    en: 'Tax & GST',
    hi: 'कर एवं GST',
    descEn: 'GST and income-tax drafting templates, plus the Constitution’s GST framework added by the 101st Amendment (2016).',
    descHi: 'GST व आयकर प्रारूप टेम्पलेट, तथा 101वें संशोधन (2016) द्वारा जोड़ा गया संविधान का GST ढाँचा।',
    statutes: ['constitution'],
    primary: { view: 'draft-studio' },
    primaryEn: 'Open Tax & GST drafts',
    primaryHi: 'कर व GST प्रारूप खोलें',
    draftCategory: 'tax',
    keyPointsEn: ['Art. 246A · 269A · 279A (GST Council)'],
    keyPointsHi: ['अनुच्छेद 246A · 269A · 279A (GST परिषद)'],
  },
  {
    id: 'property',
    en: 'Property & Real Estate',
    hi: 'संपत्ति एवं भू-संपदा',
    descEn: 'Transfer of Property, Registration, Specific Relief, RERA and land acquisition for buyers, sellers and tenants.',
    descHi: 'खरीदार, विक्रेता व किरायेदारों के लिए संपत्ति अंतरण, पंजीकरण, विनिर्दिष्ट अनुतोष, RERA व भूमि अर्जन।',
    statutes: ['property'],
    primary: { view: 'reader', statute: 'property' },
    primaryEn: 'Open property laws',
    primaryHi: 'संपत्ति कानून खोलें',
    draftCategory: 'property',
    keyPointsEn: ['TPA 1882 · Registration 1908', 'RERA 2016'],
    keyPointsHi: ['संपत्ति अंतरण 1882 · पंजीकरण 1908', 'RERA 2016'],
  },
  {
    id: 'cyber',
    en: 'Cyber, Data & Consumer',
    hi: 'साइबर, डेटा एवं उपभोक्ता',
    descEn: 'IT Act, the Digital Personal Data Protection Act 2023, IP laws, consumer protection and RTI.',
    descHi: 'IT एक्ट, डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम 2023, बौद्धिक संपदा, उपभोक्ता संरक्षण व RTI।',
    statutes: ['cyber-ip', 'consumer-rti-cyber'],
    primary: { view: 'reader', statute: 'cyber-ip' },
    primaryEn: 'Open cyber & IP laws',
    primaryHi: 'साइबर व IP कानून खोलें',
    keyPointsEn: ['IT Act 2000 · DPDP Act 2023', 'Cyber fraud helpline 1930'],
    keyPointsHi: ['IT एक्ट 2000 · DPDP एक्ट 2023', 'साइबर धोखाधड़ी हेल्पलाइन 1930'],
  },
  {
    id: 'family',
    en: 'Family & Personal Law',
    hi: 'पारिवारिक एवं व्यक्तिगत विधि',
    descEn: 'Marriage, divorce, succession, adoption, juvenile justice and protection from domestic violence.',
    descHi: 'विवाह, तलाक, उत्तराधिकार, दत्तक, किशोर न्याय तथा घरेलू हिंसा से संरक्षण।',
    statutes: ['family'],
    primary: { view: 'reader', statute: 'family' },
    primaryEn: 'Open family laws',
    primaryHi: 'पारिवारिक कानून खोलें',
    draftCategory: 'family',
    keyPointsEn: ['HMA 1955 · HSA 1956', 'PWDVA 2005'],
    keyPointsHi: ['हिंदू विवाह 1955 · हिंदू उत्तराधिकार 1956', 'घरेलू हिंसा 2005'],
  },
  {
    id: 'labour',
    en: 'Labour & Employment',
    hi: 'श्रम एवं रोज़गार',
    descEn: 'The 4 Labour Codes on wages, industrial relations, social security and workplace safety.',
    descHi: 'वेतन, औद्योगिक संबंध, सामाजिक सुरक्षा व कार्यस्थल सुरक्षा पर 4 श्रम संहिताएँ।',
    statutes: ['env-edu-labour'],
    primary: { view: 'reader', statute: 'env-edu-labour' },
    primaryEn: 'Open Labour Codes',
    primaryHi: 'श्रम संहिताएँ खोलें',
    keyPointsEn: ['Code on Wages, 2019', 'IR · Social Security · OSH Codes, 2020'],
    keyPointsHi: ['वेतन संहिता, 2019', 'IR · सामाजिक सुरक्षा · OSH संहिताएँ, 2020'],
  },
  {
    id: 'education',
    en: 'Education Law',
    hi: 'शिक्षा विधि',
    descEn: 'Right to free and compulsory education for children aged 6–14 and the bodies that regulate higher education.',
    descHi: '6–14 वर्ष के बच्चों का नि:शुल्क व अनिवार्य शिक्षा का अधिकार तथा उच्च शिक्षा के नियामक निकाय।',
    statutes: ['env-edu-labour', 'constitution'],
    primary: { view: 'reader', statute: 'env-edu-labour' },
    primaryEn: 'Open education laws',
    primaryHi: 'शिक्षा कानून खोलें',
    keyPointsEn: ['Art. 21A (86th Amendment, 2002)', 'RTE Act 2009 · UGC Act 1956'],
    keyPointsHi: ['अनुच्छेद 21A (86वाँ संशोधन, 2002)', 'RTE अधिनियम 2009 · UGC अधिनियम 1956'],
  },
  {
    id: 'environmental',
    en: 'Environmental Law',
    hi: 'पर्यावरण विधि',
    descEn: 'Environment protection, air and water pollution, forests, wildlife and biodiversity.',
    descHi: 'पर्यावरण संरक्षण, वायु व जल प्रदूषण, वन, वन्यजीव तथा जैव विविधता।',
    statutes: ['env-edu-labour'],
    primary: { view: 'reader', statute: 'env-edu-labour' },
    primaryEn: 'Open environment laws',
    primaryHi: 'पर्यावरण कानून खोलें',
    keyPointsEn: ['EPA 1986 · Water 1974 · Air 1981', 'Wildlife 1972 · Biodiversity 2002'],
    keyPointsHi: ['पर्यावरण संरक्षण 1986 · जल 1974 · वायु 1981', 'वन्यजीव 1972 · जैव विविधता 2002'],
  },
];

/* ───────────── VidhiDraft ───────────── */

export type DraftCategoryId = 'court' | 'notice' | 'business' | 'property' | 'government' | 'tax' | 'family';

/** Template counts per Drafting Studio category (asserted against DRAFT_TEMPLATES in tests). */
export const DRAFT_CATEGORY_COUNTS: Record<DraftCategoryId, number> = {
  court: 26,
  notice: 16,
  business: 21,
  property: 15,
  government: 33,
  tax: 15,
  family: 11,
};

export const DRAFT_CATEGORY_LABELS: { id: DraftCategoryId; en: string; hi: string }[] = [
  { id: 'court', en: 'Court & Litigation', hi: 'न्यायालय एवं वाद' },
  { id: 'notice', en: 'Legal Notices', hi: 'विधिक नोटिस' },
  { id: 'business', en: 'Business & Corporate', hi: 'व्यवसाय एवं कॉर्पोरेट' },
  { id: 'property', en: 'Property & Real Estate', hi: 'संपत्ति एवं भू-संपदा' },
  { id: 'government', en: 'Government Applications', hi: 'सरकारी आवेदन' },
  { id: 'tax', en: 'Tax & GST', hi: 'कर एवं GST' },
  { id: 'family', en: 'Family & Personal', hi: 'पारिवारिक एवं व्यक्तिगत' },
];

/** Drafting Studio figures (asserted against the studio's data in tests). */
export const DRAFT_STUDIO_COUNTS = {
  upTemplates: 9,
  otherStateTemplates: 10,
  clauses: 51,
  courts: 34,
  lawRefs: 125,
} as const;

/* ───────────── VidhiAI ───────────── */

export const VIDHI_AI_SAMPLE_PROMPTS: { en: string; hi: string }[] = [
  { en: 'Zero FIR & e-FIR under BNSS Section 173', hi: 'BNSS धारा 173 के अंतर्गत ज़ीरो FIR व e-FIR' },
  { en: 'What replaced IPC 420 in the BNS?', hi: 'BNS में IPC 420 की जगह कौन-सी धारा है?' },
  { en: 'Article 21 — right to life and personal liberty', hi: 'अनुच्छेद 21 — प्राण एवं दैहिक स्वतंत्रता' },
  { en: 'Cheque bounce notice under NI Act Section 138', hi: 'NI एक्ट धारा 138 के अंतर्गत चेक बाउंस नोटिस' },
];

/* ───────────── Government services ───────────── */

export interface ServiceTile {
  section: CitizenHubTab;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
}

export const SERVICE_TILES: ServiceTile[] = [
  { section: 'rights', en: 'Know your rights', hi: 'अपने अधिकार जानें', descEn: 'Police & arrest, cyber-fraud refunds, patient and consumer rights — explained simply.', descHi: 'पुलिस व गिरफ़्तारी, साइबर ठगी रिफंड, मरीज़ व उपभोक्ता अधिकार — सरल भाषा में।' },
  { section: 'calculators', en: 'Legal calculators', hi: 'विधिक कैलकुलेटर', descEn: 'Cheque-bounce deadlines, railway refunds, consumer-forum jurisdiction and gratuity.', descHi: 'चेक बाउंस समय-सीमा, रेलवे रिफंड, उपभोक्ता आयोग क्षेत्राधिकार व ग्रेच्युटी।' },
  { section: 'forms', en: 'Forms & applications', hi: 'फ़ॉर्म व आवेदन', descEn: 'RTI, FIR / Zero FIR, cheque-bounce notice and consumer complaint formats.', descHi: 'RTI, FIR / ज़ीरो FIR, चेक बाउंस नोटिस व उपभोक्ता शिकायत प्रारूप।' },
  { section: 'portals', en: 'Official portals', hi: 'आधिकारिक पोर्टल', descEn: 'Verified government and court portals in one place.', descHi: 'सत्यापित सरकारी व न्यायालय पोर्टल एक जगह।' },
  { section: 'departments', en: 'Ministries & departments', hi: 'मंत्रालय व विभाग', descEn: 'Who handles what, with official links and helplines.', descHi: 'कौन-सा विभाग क्या देखता है — आधिकारिक लिंक व हेल्पलाइन सहित।' },
  { section: 'states', en: 'State services', hi: 'राज्य सेवाएँ', descEn: 'State & UT grievance, RERA and service portals.', descHi: 'राज्य व संघ राज्य क्षेत्र शिकायत, RERA व सेवा पोर्टल।' },
];

/** National helplines (tap-to-call on phones). */
export const NATIONAL_HELPLINES: { number: string; en: string; hi: string }[] = [
  { number: '112', en: 'Emergency (Police · Fire · Ambulance)', hi: 'आपातकाल (पुलिस · अग्निशमन · एम्बुलेंस)' },
  { number: '15100', en: 'NALSA free legal aid', hi: 'NALSA नि:शुल्क विधिक सहायता' },
  { number: '1930', en: 'Cyber fraud (report within the first hours)', hi: 'साइबर धोखाधड़ी (पहले घंटों में रिपोर्ट करें)' },
];

/* ───────────── Trust & official sources ───────────── */

export const OFFICIAL_SOURCES: { en: string; hi: string; url: string }[] = [
  { en: 'India Code — official Central Acts', hi: 'इंडिया कोड — आधिकारिक केंद्रीय अधिनियम', url: 'https://www.indiacode.nic.in/' },
  { en: 'Legislative Department — Constitution of India', hi: 'विधायी विभाग — भारत का संविधान', url: 'https://legislative.gov.in/constitution-of-india/' },
  { en: 'e-Gazette of India', hi: 'भारत का ई-राजपत्र', url: 'https://egazette.gov.in/' },
  { en: 'eCourts — judgments & case status', hi: 'ई-कोर्ट्स — निर्णय व केस स्टेटस', url: 'https://judgments.ecourts.gov.in/' },
];
