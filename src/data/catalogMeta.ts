import { StatuteId, StatuteMeta } from '../types/legal';
import { STATUTES_META } from './statutesMeta';
import { STATUTES_HINDI_PATCH } from './statutesHindiPatch';

export const ALL_STATUTES: StatuteMeta[] = STATUTES_META.map((s) => ({
  ...s,
  ...(STATUTES_HINDI_PATCH[s.id] ?? {}),
}));

export const STATUTE_BY_ID: Record<StatuteId, StatuteMeta> = ALL_STATUTES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<StatuteId, StatuteMeta>
);

export interface StatuteVerificationInfo {
  officialPortalName: string;
  officialUrl: string;
  lastVerified: string;
}

export const STATUTE_VERIFICATION: Record<StatuteId, StatuteVerificationInfo> = {
  constitution: {
    officialPortalName: 'Legislative Dept — Constitution of India',
    officialUrl: 'https://legislative.gov.in/constitution-of-india/',
    lastVerified: 'Dec 2026',
  },
  bnss: {
    officialPortalName: 'India Code / MHA — BNSS Act 46 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
    lastVerified: 'Dec 2026',
  },
  bns: {
    officialPortalName: 'India Code / MHA — BNS Act 45 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20062',
    lastVerified: 'Dec 2026',
  },
  bsa: {
    officialPortalName: 'India Code / MHA — BSA Act 47 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20063',
    lastVerified: 'Dec 2026',
  },
  contract: {
    officialPortalName: 'India Code — Indian Contract Act, 1872',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2187',
    lastVerified: 'Dec 2026',
  },
  soga: {
    officialPortalName: 'India Code — Sale of Goods Act, 1930',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2390',
    lastVerified: 'Dec 2026',
  },
  partnership: {
    officialPortalName: 'India Code — Indian Partnership Act, 1932',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/19863',
    lastVerified: 'Dec 2026',
  },
  companies: {
    officialPortalName: 'MCA / India Code — Companies Act, 2013',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2114',
    lastVerified: 'Dec 2026',
  },
  nia: {
    officialPortalName: 'India Code — Negotiable Instruments Act, 1881',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2189',
    lastVerified: 'Dec 2026',
  },
  'consumer-rti-cyber': {
    officialPortalName: 'India Code — Consumer Protection, RTI & DPDP Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/15256',
    lastVerified: 'Dec 2026',
  },
  railway: {
    officialPortalName: 'India Code — Railways Act, 1989',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1924',
    lastVerified: 'Dec 2026',
  },
  parivahan: {
    officialPortalName: 'India Code / MoRTH — Motor Vehicles Act, 1988',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1798',
    lastVerified: 'Dec 2026',
  },
  aviation: {
    officialPortalName: 'India Code / DGCA — Bharatiya Vayuyan Vidheyak, 2024',
    officialUrl: 'https://www.indiacode.nic.in/',
    lastVerified: 'Dec 2026',
  },
  maritime: {
    officialPortalName: 'India Code — Merchant Shipping & Inland Vessels Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1551',
    lastVerified: 'Dec 2026',
  },
  banking: {
    officialPortalName: 'RBI / India Code — Banking, SARFAESI & IBC Laws',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2006',
    lastVerified: 'Dec 2026',
  },
  'admin-gov': {
    officialPortalName: 'India Code — Administrative Tribunals & Lokpal Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1832',
    lastVerified: 'Dec 2026',
  },
  property: {
    officialPortalName: 'India Code — Transfer of Property & RERA, 2016',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2338',
    lastVerified: 'Dec 2026',
  },
  family: {
    officialPortalName: 'India Code — Personal, Marriage, Succession & DV Laws',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1560',
    lastVerified: 'Dec 2026',
  },
  'cyber-ip': {
    officialPortalName: 'India Code — IT Act 2000, DPDP 2023 & IPR Statutes',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1999',
    lastVerified: 'Dec 2026',
  },
  'health-medical': {
    officialPortalName: 'India Code — NMC, Mental Healthcare & FSSAI Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2249',
    lastVerified: 'Dec 2026',
  },
  'env-edu-labour': {
    officialPortalName: 'India Code — Environment, RTE & 4 Labour Codes',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1876',
    lastVerified: 'Dec 2026',
  },
};

export function buildErrorReportUrl(contextTitle: string, sectionId?: string): string {
  const title = encodeURIComponent(
    `[Content Correction] ${contextTitle}${sectionId ? ` (${sectionId})` : ''}`
  );
  const body = encodeURIComponent(
    `### Provision / Module\n- **Title:** ${contextTitle}\n- **ID / URL:** ${
      sectionId || 'General'
    } (${typeof window !== 'undefined' ? window.location.href : ''})\n\n### What needs correction?\n- Describe the section number, typo, or latest amendment:\n\n### Official Source Link (India Code / Gazette / Judgment)\n- `
  );
  return `https://github.com/abhishekagrahari307-max/Laws/issues/new?title=${title}&body=${body}`;
}

// Verified exact catalog counts (asserted in unit tests against full data arrays)
export const CATALOG_COUNTS = {
  statutes: 21,
  provisions: 97,
  criminalMappings: 40,
  gazetteIpcBnsMappings: 86,
  bareActUnits: 2396,
  constitutionArticles: 465,
  landmarkCases: 22,
  comparisons: 8,
  maxims: 12,
  flashcards: 33,
  mcqs: 34,
  smartStudyChapters: 15,
  /** VidhiSanhita 2.0 dashboard counters (kept in sync by legalDataIntegrity tests). */
  statesAndUts: 36,
  highCourts: 25,
  courtForums: 21,
  draftTemplates: 137,
  departments: 25,
  rightsModules: 12,
  rightsCards: 13,
  openPortals: 15,
} as const;

export interface OpenLegalPortalItem {
  id: string;
  title: string;
  hindiTitle: string;
  authority: string;
  category:
    | 'Judgments & Case Status'
    | 'Bare Acts & Gazette'
    | 'Citizen Filing & Legal Aid'
    | 'Open Justice Data'
    | 'Official Govt Portals';
  url: string;
  description: string;
  hindiDescription: string;
}

export const OPEN_LEGAL_DATA_PORTALS: OpenLegalPortalItem[] = [
  {
    id: 'escr',
    title: 'Supreme Court e-SCR (Free Judgments)',
    hindiTitle: 'सुप्रीम कोर्ट e-SCR (निःशुल्क निर्णय खोज)',
    authority: 'Supreme Court of India',
    category: 'Judgments & Case Status',
    url: 'https://judgments.ecourts.gov.in/',
    description: 'Search 36,000+ official Supreme Court & High Court judgments in English and regional Indian languages.',
    hindiDescription: 'सुप्रीम कोर्ट एवं हाई कोर्ट के 36,000+ आधिकारिक निर्णय हिंदी व अंग्रेजी में निःशुल्क खोजें।',
  },
  {
    id: 'ecourts',
    title: 'eCourts Services (CNR / Case Status)',
    hindiTitle: 'ई-कोर्ट्स केस स्टेटस एवं कॉज लिस्ट',
    authority: 'eCommittee, Supreme Court of India',
    category: 'Judgments & Case Status',
    url: 'https://services.ecourts.gov.in/',
    description: 'Track any District or Taluka Court case across India by CNR number, party name, FIR number, or advocate.',
    hindiDescription: 'देश भर के जिला व तालुका न्यायालयों के केस की स्थिति CNR नंबर, पार्टी नाम या FIR से देखें।',
  },
  {
    id: 'njdg',
    title: 'National Judicial Data Grid (NJDG)',
    hindiTitle: 'राष्ट्रीय न्यायिक डेटा ग्रिड (NJDG)',
    authority: 'Department of Justice & eCommittee',
    category: 'Open Justice Data',
    url: 'https://njdg.ecourts.gov.in/',
    description: 'Real-time open justice statistics covering 25+ Crore disposed & pending cases across Indian courts.',
    hindiDescription: 'भारतीय न्यायालयों के लंबित और निस्तारित वादों के रियल-टाइम ओपन जस्टिस आँकड़े।',
  },
  {
    id: 'indiacode',
    title: 'India Code Digital Repository',
    hindiTitle: 'इंडिया कोड डिजिटल अधिनियम कोष',
    authority: 'Legislative Department, Ministry of Law & Justice',
    category: 'Bare Acts & Gazette',
    url: 'https://www.indiacode.nic.in/',
    description: 'Official central & state bare acts, subordinate rules, notifications, and Gazette amendments.',
    hindiDescription: 'सभी केंद्रीय व राज्य अधिनियमों, नियमों एवं राजपत्र संशोधनों का आधिकारिक सरकारी पोर्टल।',
  },
  {
    id: 'egazette',
    title: 'e-Gazette of India (Official Notifications)',
    hindiTitle: 'भारत का ई-राजपत्र (e-Gazette)',
    authority: 'Department of Publication, Govt. of India',
    category: 'Bare Acts & Gazette',
    url: 'https://egazette.gov.in/',
    description: 'Authentic Gazette notifications including BNS, BNSS, BSA 2023 enforcement orders and statutory rules.',
    hindiDescription: 'BNS, BNSS, BSA 2023 सहित सभी आधिकारिक राजपत्र अधिसूचनाएँ डाउनलोड करें।',
  },
  {
    id: 'edaakhil',
    title: 'e-Jagriti / e-Daakhil Consumer Filing',
    hindiTitle: 'ई-जागृति / ई-दाखिल ऑनलाइन उपभोक्ता शिकायत',
    authority: 'Department of Consumer Affairs',
    category: 'Citizen Filing & Legal Aid',
    url: 'https://edaakhil.nic.in/',
    description: 'File online consumer complaints from home before District, State, or National Consumer Commissions (₹0 fee up to ₹5L).',
    hindiDescription: 'घर बैठे जिला, राज्य या राष्ट्रीय उपभोक्ता आयोग में ऑनलाइन शिकायत दर्ज करें (₹5 लाख तक ₹0 शुल्क)।',
  },
  {
    id: 'rtionline',
    title: 'RTI Online Portal (Sec. 6(1) Filing)',
    hindiTitle: 'आरटीआई ऑनलाइन पोर्टल (धारा 6 आवेदन)',
    authority: 'DoPT, Government of India',
    category: 'Citizen Filing & Legal Aid',
    url: 'https://rtionline.gov.in/',
    description: 'Submit RTI applications and First Appeals online to Central Ministries & Public Authorities for ₹10 UPI/NetBanking.',
    hindiDescription: 'केंद्रीय मंत्रालयों व विभागों में ₹10 शुल्क के साथ ऑनलाइन RTI आवेदन व प्रथम अपील दाखिल करें।',
  },
  {
    id: 'cybercrime1930',
    title: 'National Cyber Crime Portal & 1930 Freeze',
    hindiTitle: 'राष्ट्रीय साइबर अपराध पोर्टल व 1930 हेल्पलाइन',
    authority: 'I4C, Ministry of Home Affairs',
    category: 'Citizen Filing & Legal Aid',
    url: 'https://cybercrime.gov.in/',
    description: 'Golden-hour financial fraud reporting to freeze fraudulent bank/UPI transfers and lodge cyber FIRs.',
    hindiDescription: 'UPI/बैंक साइबर ठगी के गोल्डन आवर में राशि फ्रीज कराने एवं ऑनलाइन शिकायत दर्ज करने का आधिकारिक पोर्टल।',
  },
  {
    id: 'legislative',
    title: 'Legislative Department (Ministry of Law & Justice)',
    hindiTitle: 'विधायी विभाग (विधि एवं न्याय मंत्रालय)',
    authority: 'Legislative Department, Govt. of India',
    category: 'Bare Acts & Gazette',
    url: 'https://legislative.gov.in/',
    description: 'Official source for Central Acts, Ordinances, Constitution (updated text), Hindi authoritative texts & repealed-law lists.',
    hindiDescription: 'केंद्रीय अधिनियम, अध्यादेश, संविधान का अद्यतन पाठ, प्राधिकृत हिंदी पाठ एवं निरसित कानूनों की आधिकारिक सूची।',
  },
  {
    id: 'sci',
    title: 'Supreme Court of India — Official Website',
    hindiTitle: 'भारत का सर्वोच्च न्यायालय — आधिकारिक वेबसाइट',
    authority: 'Supreme Court of India',
    category: 'Judgments & Case Status',
    url: 'https://www.sci.gov.in/',
    description: 'Case status, cause lists, daily orders, judgments, e-filing and Constitution Bench updates of the Supreme Court.',
    hindiDescription: 'सुप्रीम कोर्ट का केस स्टेटस, वाद सूची, दैनिक आदेश, निर्णय, ई-फाइलिंग एवं संविधान पीठ अपडेट।',
  },
  {
    id: 'hcservices',
    title: 'High Court Services (eCourts)',
    hindiTitle: 'हाई कोर्ट सेवाएँ (ई-कोर्ट्स)',
    authority: 'eCommittee, Supreme Court of India',
    category: 'Judgments & Case Status',
    url: 'https://hcservices.ecourts.gov.in/',
    description: 'Unified case status, orders and cause lists for all 25 High Courts.',
    hindiDescription: 'सभी 25 उच्च न्यायालयों का एकीकृत केस स्टेटस, आदेश एवं वाद सूची।',
  },
  {
    id: 'indiagov',
    title: 'National Portal of India (india.gov.in)',
    hindiTitle: 'भारत का राष्ट्रीय पोर्टल (india.gov.in)',
    authority: 'NIC, MeitY',
    category: 'Official Govt Portals',
    url: 'https://www.india.gov.in/',
    description: 'Single-window directory of Ministries, Departments, State Governments, schemes and citizen services.',
    hindiDescription: 'मंत्रालयों, विभागों, राज्य सरकारों, योजनाओं एवं नागरिक सेवाओं की एकल-खिड़की निर्देशिका।',
  },
  {
    id: 'nalsa',
    title: 'NALSA — Free Legal Aid',
    hindiTitle: 'नालसा — निःशुल्क विधिक सहायता',
    authority: 'National Legal Services Authority',
    category: 'Citizen Filing & Legal Aid',
    url: 'https://nalsa.gov.in/',
    description: 'Apply for free legal aid, find DLSA offices and the National Lok Adalat calendar (Helpline 15100).',
    hindiDescription: 'निःशुल्क विधिक सहायता हेतु आवेदन, DLSA कार्यालय एवं राष्ट्रीय लोक अदालत कैलेंडर (हेल्पलाइन 15100)।',
  },
  {
    id: 'sansad',
    title: 'Digital Sansad (Parliament Bills & Debates)',
    hindiTitle: 'डिजिटल संसद (विधेयक एवं बहस)',
    authority: 'Parliament of India',
    category: 'Official Govt Portals',
    url: 'https://sansad.in/',
    description: 'Track Bills introduced and passed, committee reports and debates in Lok Sabha & Rajya Sabha.',
    hindiDescription: 'लोकसभा व राज्यसभा में प्रस्तुत/पारित विधेयक, समिति रिपोर्ट एवं बहस।',
  },
  {
    id: 'pgportal',
    title: 'CPGRAMS — Public Grievance Portal',
    hindiTitle: 'CPGRAMS — लोक शिकायत पोर्टल',
    authority: 'DARPG, Govt. of India',
    category: 'Official Govt Portals',
    url: 'https://pgportal.gov.in/',
    description: 'Lodge and track grievances against any Central Ministry / Department with appeal facility.',
    hindiDescription: 'किसी भी केंद्रीय मंत्रालय/विभाग के विरुद्ध शिकायत दर्ज करें व ट्रैक करें (अपील सुविधा सहित)।',
  },
];
