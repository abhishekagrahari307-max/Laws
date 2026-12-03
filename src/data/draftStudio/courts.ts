import { HIGH_COURTS } from '../judiciaryData';

/**
 * VidhiDraft — Court-wise drafting formats.
 * Headings & filing notes follow common Indian practice. Every court has its own Rules
 * (e.g. Supreme Court Rules 2013, High Court Rules, Consumer Commission Regulations) that
 * change from time to time — the user must check the current Rules / practice directions.
 */

export interface DraftCourt {
  id: string;
  group: 'Supreme Court' | 'High Courts' | 'District Courts' | 'Commissions & Tribunals';
  nameEn: string;
  nameHi: string;
  headingEn: string;
  headingHi: string;
  filingNotesEn: string[];
  filingNotesHi: string[];
  rulesUrl: string;
}

const COMMON_EN = [
  'Index, list of dates & synopsis (where required) on top',
  'Court fee as per the applicable Court Fees Act / schedule',
  'Duly signed & verified pleading with advocate’s enrolment number',
  'Vakalatnama / Memo of appearance',
  'Required number of copies + service on the opposite party',
];
const COMMON_HI = [
  'शीर्ष पर अनुक्रमणिका, तिथियों की सूची एवं सारांश (जहाँ आवश्यक)',
  'लागू न्यायालय शुल्क अधिनियम/अनुसूची अनुसार कोर्ट फीस',
  'अधिवक्ता के नामांकन क्रमांक सहित हस्ताक्षरित एवं सत्यापित अभिवचन',
  'वकालतनामा / उपस्थिति ज्ञापन',
  'आवश्यक प्रतियाँ + विपक्षी पर तामील',
];

const BASE: DraftCourt[] = [
  {
    id: 'sc',
    group: 'Supreme Court',
    nameEn: 'Supreme Court of India',
    nameHi: 'भारत का सर्वोच्च न्यायालय',
    headingEn: 'IN THE SUPREME COURT OF INDIA',
    headingHi: 'भारत के सर्वोच्च न्यायालय में',
    filingNotesEn: [
      'Supreme Court Rules, 2013 — Synopsis & List of Dates mandatory for SLPs',
      'Certified copy of the impugned judgment (or application for exemption)',
      'Filing through an Advocate-on-Record (AoR) or party-in-person',
      'e-Filing via efiling.sci.gov.in',
      ...COMMON_EN.slice(1, 3),
    ],
    filingNotesHi: [
      'सर्वोच्च न्यायालय नियम 2013 — SLP में सारांश व तिथियों की सूची अनिवार्य',
      'आक्षेपित निर्णय की प्रमाणित प्रति (या छूट हेतु आवेदन)',
      'एडवोकेट-ऑन-रिकॉर्ड (AoR) या स्वयं पक्षकार द्वारा दाखिल',
      'efiling.sci.gov.in द्वारा ई-फाइलिंग',
      ...COMMON_HI.slice(1, 3),
    ],
    rulesUrl: 'https://www.sci.gov.in/',
  },
  {
    id: 'district-sessions',
    group: 'District Courts',
    nameEn: 'District & Sessions Court',
    nameHi: 'जिला एवं सत्र न्यायालय',
    headingEn: 'IN THE COURT OF THE DISTRICT & SESSIONS JUDGE, [DISTRICT]',
    headingHi: 'माननीय जिला एवं सत्र न्यायाधीश महोदय, [जनपद] के न्यायालय में',
    filingNotesEn: COMMON_EN,
    filingNotesHi: COMMON_HI,
    rulesUrl: 'https://services.ecourts.gov.in/',
  },
  {
    id: 'civil',
    group: 'District Courts',
    nameEn: 'Civil Court (Civil Judge Sr./Jr. Division)',
    nameHi: 'सिविल न्यायालय (सिविल जज सी.डि./जू.डि.)',
    headingEn: 'IN THE COURT OF THE CIVIL JUDGE (SENIOR / JUNIOR DIVISION), [DISTRICT]',
    headingHi: 'माननीय सिविल जज (सीनियर / जूनियर डिवीजन), [जनपद] के न्यायालय में',
    filingNotesEn: [...COMMON_EN, 'Valuation of the suit for court fee & jurisdiction (Suits Valuation Act, 1887)'],
    filingNotesHi: [...COMMON_HI, 'कोर्ट फीस व क्षेत्राधिकार हेतु वाद मूल्यांकन (वाद मूल्यांकन अधिनियम 1887)'],
    rulesUrl: 'https://services.ecourts.gov.in/',
  },
  {
    id: 'family',
    group: 'District Courts',
    nameEn: 'Family Court',
    nameHi: 'परिवार न्यायालय',
    headingEn: 'IN THE COURT OF THE PRINCIPAL JUDGE, FAMILY COURT, [DISTRICT]',
    headingHi: 'माननीय प्रधान न्यायाधीश, परिवार न्यायालय, [जनपद] के समक्ष',
    filingNotesEn: [
      'Marriage certificate / proof of marriage & photographs',
      'Income & asset affidavit in maintenance matters (Rajnesh v. Neha, 2020)',
      'Address proof establishing territorial jurisdiction',
      ...COMMON_EN.slice(1),
    ],
    filingNotesHi: [
      'विवाह प्रमाणपत्र / विवाह का प्रमाण एवं फोटो',
      'भरण-पोषण मामलों में आय-संपत्ति शपथपत्र (रजनेश बनाम नेहा, 2020)',
      'क्षेत्रीय अधिकारिता हेतु पते का प्रमाण',
      ...COMMON_HI.slice(1),
    ],
    rulesUrl: 'https://services.ecourts.gov.in/',
  },
  {
    id: 'consumer',
    group: 'Commissions & Tribunals',
    nameEn: 'Consumer Commission (District / State / National)',
    nameHi: 'उपभोक्ता आयोग (जिला / राज्य / राष्ट्रीय)',
    headingEn: 'BEFORE THE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION, [DISTRICT]',
    headingHi: 'जिला उपभोक्ता विवाद प्रतितोष आयोग, [जनपद] के समक्ष',
    filingNotesEn: [
      'Pecuniary jurisdiction: District ≤ ₹50 lakh, State ₹50 lakh–₹2 crore, National > ₹2 crore (2021 Rules)',
      'Copy of invoice / receipt, correspondence & legal notice',
      'Affidavit in support of the complaint',
      'Fee via e-Jagriti / e-Daakhil (nil up to ₹5 lakh)',
    ],
    filingNotesHi: [
      'आर्थिक क्षेत्राधिकार: जिला ≤ ₹50 लाख, राज्य ₹50 लाख–₹2 करोड़, राष्ट्रीय > ₹2 करोड़ (2021 नियम)',
      'बिल / रसीद, पत्राचार एवं विधिक नोटिस की प्रति',
      'शिकायत के समर्थन में शपथपत्र',
      'ई-जागृति / ई-दाखिल पर शुल्क (₹5 लाख तक शून्य)',
    ],
    rulesUrl: 'https://edaakhil.nic.in/',
  },
  {
    id: 'labour',
    group: 'Commissions & Tribunals',
    nameEn: 'Labour Court / Industrial Tribunal',
    nameHi: 'श्रम न्यायालय / औद्योगिक न्यायाधिकरण',
    headingEn: 'BEFORE THE PRESIDING OFFICER, LABOUR COURT / INDUSTRIAL TRIBUNAL, [PLACE]',
    headingHi: 'पीठासीन अधिकारी, श्रम न्यायालय / औद्योगिक न्यायाधिकरण, [स्थान] के समक्ष',
    filingNotesEn: [
      'Industrial Relations Code, 2020 — conciliation before the Conciliation Officer first (check State rules)',
      'Appointment letter, salary slips, termination letter',
      ...COMMON_EN.slice(2),
    ],
    filingNotesHi: [
      'औद्योगिक संबंध संहिता 2020 — पहले सुलह अधिकारी के समक्ष सुलह (राज्य नियम देखें)',
      'नियुक्ति पत्र, वेतन पर्ची, सेवा समाप्ति पत्र',
      ...COMMON_HI.slice(2),
    ],
    rulesUrl: 'https://labour.gov.in/',
  },
  {
    id: 'nclt',
    group: 'Commissions & Tribunals',
    nameEn: 'National Company Law Tribunal (NCLT)',
    nameHi: 'राष्ट्रीय कंपनी विधि अधिकरण (NCLT)',
    headingEn: 'BEFORE THE NATIONAL COMPANY LAW TRIBUNAL, [BENCH] BENCH',
    headingHi: 'राष्ट्रीय कंपनी विधि अधिकरण, [पीठ] पीठ के समक्ष',
    filingNotesEn: [
      'NCLT Rules, 2016 & IBC (Application to Adjudicating Authority) Rules, 2016 — prescribed Forms',
      'Sec. 8 demand notice & proof of delivery (operational creditor)',
      'Fee as per Schedule; e-filing on efiling.nclt.gov.in',
    ],
    filingNotesHi: [
      'NCLT नियम 2016 एवं IBC (न्यायनिर्णायक प्राधिकारी को आवेदन) नियम 2016 — निर्धारित प्रपत्र',
      'धारा 8 मांग नोटिस एवं प्रदाय का प्रमाण (परिचालन लेनदार)',
      'अनुसूची अनुसार शुल्क; efiling.nclt.gov.in पर ई-फाइलिंग',
    ],
    rulesUrl: 'https://nclt.gov.in/',
  },
  {
    id: 'drt',
    group: 'Commissions & Tribunals',
    nameEn: 'Debts Recovery Tribunal (DRT)',
    nameHi: 'ऋण वसूली अधिकरण (DRT)',
    headingEn: 'BEFORE THE DEBTS RECOVERY TRIBUNAL, [CITY]',
    headingHi: 'ऋण वसूली अधिकरण, [नगर] के समक्ष',
    filingNotesEn: [
      'DRT (Procedure) Rules, 1993 — Original Application / Securitisation Application format',
      'Sec. 13(2) & 13(4) SARFAESI notices (for S.A. under Sec. 17)',
      'Fee as per Rule 7 schedule; e-filing on drt.gov.in',
    ],
    filingNotesHi: [
      'DRT (प्रक्रिया) नियम 1993 — मूल आवेदन / प्रतिभूतिकरण आवेदन प्रारूप',
      'सरफेसी धारा 13(2) व 13(4) नोटिस (धारा 17 आवेदन हेतु)',
      'नियम 7 अनुसूची अनुसार शुल्क; drt.gov.in पर ई-फाइलिंग',
    ],
    rulesUrl: 'https://drt.gov.in/',
  },
  {
    id: 'rct',
    group: 'Commissions & Tribunals',
    nameEn: 'Railway Claims Tribunal (RCT)',
    nameHi: 'रेलवे दावा अधिकरण (RCT)',
    headingEn: 'BEFORE THE RAILWAY CLAIMS TRIBUNAL, [BENCH] BENCH',
    headingHi: 'रेलवे दावा अधिकरण, [पीठ] पीठ के समक्ष',
    filingNotesEn: [
      'Railway Claims Tribunal (Procedure) Rules, 1989 — claim application in prescribed form',
      'Ticket / journey proof, DRM / GRP report, post-mortem / injury report',
      'Limitation: generally 1 year from the incident (RCT Act Sec. 17)',
    ],
    filingNotesHi: [
      'रेलवे दावा अधिकरण (प्रक्रिया) नियम 1989 — निर्धारित प्रपत्र में दावा आवेदन',
      'टिकट / यात्रा प्रमाण, DRM / GRP रिपोर्ट, पोस्टमार्टम / चोट रिपोर्ट',
      'परिसीमा: सामान्यतः घटना से 1 वर्ष (RCT अधिनियम धारा 17)',
    ],
    rulesUrl: 'https://rct.indianrail.gov.in/',
  },
];

const HC_COURTS: DraftCourt[] = HIGH_COURTS.map((hc) => {
  const isAllahabad = hc.id === 'hc-allahabad';
  const upper = hc.nameEn.toUpperCase().replace(/^HIGH COURT (OF|FOR) /, '');
  const headingEn = hc.nameEn.startsWith('High Court')
    ? `IN THE ${hc.nameEn.toUpperCase()}`
    : `IN THE HIGH COURT OF ${upper.replace(/ HIGH COURT$/, '')}`;
  return {
    id: hc.id,
    group: 'High Courts' as const,
    nameEn: hc.nameEn,
    nameHi: hc.nameHi,
    headingEn: isAllahabad
      ? 'IN THE HIGH COURT OF JUDICATURE AT ALLAHABAD (LUCKNOW BENCH, LUCKNOW — if applicable)'
      : `${headingEn}${hc.benches.length ? ` (BENCH AT [${hc.benches.join(' / ')}] — if applicable)` : ''}`,
    headingHi: isAllahabad
      ? 'माननीय उच्च न्यायालय, इलाहाबाद (लखनऊ खंडपीठ, लखनऊ — यदि लागू हो) में'
      : `माननीय ${hc.nameHi} में`,
    filingNotesEn: [
      `${hc.nameEn} Rules / practice directions — check the latest e-filing format`,
      'Certified copy of the impugned order (for appeals / revisions / writs)',
      'Affidavit in support of the petition',
      ...COMMON_EN,
    ],
    filingNotesHi: [
      `${hc.nameHi} के नियम / अभ्यास निर्देश — नवीनतम ई-फाइलिंग प्रारूप जाँचें`,
      'आक्षेपित आदेश की प्रमाणित प्रति (अपील / पुनरीक्षण / रिट हेतु)',
      'याचिका के समर्थन में शपथपत्र',
      ...COMMON_HI,
    ],
    rulesUrl: hc.website,
  };
});

/** Supreme Court, Allahabad HC & Delhi HC first, then all other High Courts, then lower courts / tribunals. */
export const DRAFT_COURTS: DraftCourt[] = [
  BASE[0],
  ...HC_COURTS.filter((c) => c.id === 'hc-allahabad' || c.id === 'hc-delhi'),
  ...HC_COURTS.filter((c) => c.id !== 'hc-allahabad' && c.id !== 'hc-delhi'),
  ...BASE.slice(1),
];

export const DRAFT_COURT_BY_ID: Record<string, DraftCourt> = Object.fromEntries(
  DRAFT_COURTS.map((c) => [c.id, c])
);
