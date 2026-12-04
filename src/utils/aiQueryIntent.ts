/**
 * Query understanding for VidhiAI (the offline, deterministic legal study assistant).
 *
 * Two jobs:
 *  1. parseLegalReference — read an explicit "section / dhara / article + number (+ act)" from
 *     English, Hinglish or Hindi text ("dhara 302 kya hai", "IPC 420", "BNSS 173", "अनुच्छेद 21").
 *  2. detectLegalIntents — map everyday words ("cheating", "dhokha", "talaq", "zamanat",
 *     "cheque bounce") to the curated provision cards and bare-act units that answer them.
 *
 * Everything here only points at data that already ships with the app (ALL_PROVISIONS ids and
 * Bare-Act JSON units); it never invents a section number.
 */
import type { BareActUnit } from '../types/legal';

export type BareActCode = BareActUnit['actCode'];
export type NewCriminalCode = 'BNS' | 'BNSS' | 'BSA';

export interface LegalReference {
  /** Lower-case section/article number, e.g. "420", "21a", "65b", "498a". */
  number: string;
  /** Explicit act of the bare-act library (IPC, CRPC, COI, NIA …), if named. */
  act: BareActCode | null;
  /** Explicit 2023 criminal code (BNS / BNSS / BSA), if named. */
  newCode: NewCriminalCode | null;
  /** 'article' when the user said article/anuchhed, 'section' for section/dhara/an act, else 'bare'. */
  kind: 'article' | 'section' | 'bare';
  /** A named act outside the bare-act library (HMA, TPA, RERA, IT Act …). */
  otherAct?: OtherAct | null;
}

const WORD_CHARS = '\\p{L}\\p{M}\\p{N}';

/** Lower-case, strip punctuation that never carries meaning, keep Devanagari intact. */
export function normalizeForMatch(text: string): string {
  return ` ${text
    .toLowerCase()
    .replace(/[०-९]/g, (d) => String('०१२३४५६७८९'.indexOf(d)))
    .replace(/\bu\/s\b/g, ' section ')
    .replace(/\bcr\.?\s?p\.?\s?c\.?\b/g, ' crpc ')
    .replace(/\bi\.?\s?p\.?\s?c\.?\b/g, ' ipc ')
    .replace(/\bn\.?\s?i\.?\s+act\b/g, ' nia ')
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;
}

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** True when `phrase` occurs in `normalized` as whole word(s). */
export function hasPhrase(normalized: string, phrase: string): boolean {
  const p = normalizeForMatch(phrase).trim();
  if (!p) return false;
  return new RegExp(`(?<![${WORD_CHARS}])${escapeRegex(p)}(?![${WORD_CHARS}])`, 'u').test(normalized);
}

const ARTICLE_WORDS = ['article', 'articles', 'art', 'anuchhed', 'anuched', 'anuchchhed', 'अनुच्छेद'];
const SECTION_WORDS = ['section', 'sections', 'sec', 'secs', 'dhara', 'dhaara', 'dharaa', 'धारा', 'धाराएं', 'clause'];

const ACT_WORDS: { words: string[]; act?: BareActCode; newCode?: NewCriminalCode }[] = [
  { words: ['bnss', 'nagarik suraksha', 'नागरिक सुरक्षा'], newCode: 'BNSS' },
  { words: ['bns', 'nyaya sanhita', 'न्याय संहिता'], newCode: 'BNS' },
  { words: ['bsa', 'sakshya adhiniyam', 'साक्ष्य अधिनियम'], newCode: 'BSA' },
  { words: ['ipc', 'indian penal code', 'penal code', 'भारतीय दंड संहिता', 'आईपीसी'], act: 'IPC' },
  { words: ['crpc', 'criminal procedure', 'दंड प्रक्रिया संहिता', 'सीआरपीसी'], act: 'CRPC' },
  { words: ['iea', 'evidence act', 'indian evidence'], act: 'IEA' },
  { words: ['cpc', 'civil procedure'], act: 'CPC' },
  { words: ['mva', 'motor vehicles act', 'motor vehicle act', 'mv act'], act: 'MVA' },
  { words: ['nia', 'negotiable instruments', 'negotiable instrument', 'ni act'], act: 'NIA' },
  { words: ['divorce act', 'indian divorce act'], act: 'IDA' },
  { words: ['constitution', 'samvidhan', 'संविधान', 'coi'], act: 'COI' },
];

/**
 * Acts that are NOT in the bare-act JSON library but have curated provision cards. Naming one of
 * these ("Sec 6 HSA", "SARFAESI 13", "Section 124A Railways Act") must never fall through to the
 * IPC section with the same number.
 */
export interface OtherAct {
  name: string;
  words: string[];
  provisionIds: string[];
}

export const OTHER_ACTS: OtherAct[] = [
  { name: 'Hindu Marriage Act, 1955', words: ['hma', 'hindu marriage act', 'hindu marriage'], provisionIds: ['family-hma-hsa-sma-adoption'] },
  { name: 'Hindu Succession Act, 1956', words: ['hsa', 'hindu succession act', 'hindu succession', 'succession act'], provisionIds: ['family-hma-hsa-sma-adoption'] },
  { name: 'Special Marriage Act, 1954', words: ['special marriage act'], provisionIds: ['family-hma-hsa-sma-adoption'] },
  { name: 'Hindu Adoptions and Maintenance Act, 1956', words: ['hama', 'adoptions and maintenance act'], provisionIds: ['family-hma-hsa-sma-adoption'] },
  { name: 'Protection of Women from Domestic Violence Act, 2005', words: ['dv act', 'pwdva', 'domestic violence act'], provisionIds: ['family-dv-jj-dowry-maintenance'] },
  { name: 'Juvenile Justice Act, 2015', words: ['jj act', 'juvenile justice act'], provisionIds: ['family-dv-jj-dowry-maintenance'] },
  { name: 'Dowry Prohibition Act, 1961', words: ['dowry prohibition act', 'dowry act'], provisionIds: ['family-dv-jj-dowry-maintenance'] },
  { name: 'POCSO Act, 2012', words: ['pocso act', 'pocso'], provisionIds: ['bns-sec-63-69', 'family-dv-jj-dowry-maintenance'] },
  { name: 'Transfer of Property Act, 1882', words: ['tpa', 'transfer of property act', 'transfer of property'], provisionIds: ['property-tpa-reg-easement-stamp'] },
  { name: 'Registration Act, 1908', words: ['registration act'], provisionIds: ['property-tpa-reg-easement-stamp'] },
  { name: 'Indian Stamp Act, 1899', words: ['stamp act'], provisionIds: ['property-tpa-reg-easement-stamp'] },
  { name: 'Easements Act, 1882', words: ['easements act', 'easement act'], provisionIds: ['property-tpa-reg-easement-stamp'] },
  { name: 'RERA, 2016', words: ['rera', 'real estate regulation'], provisionIds: ['property-rera-sra-land-acq'] },
  { name: 'Specific Relief Act, 1963', words: ['specific relief act'], provisionIds: ['property-rera-sra-land-acq'] },
  { name: 'Railways Act, 1989', words: ['railways act', 'railway act', 'railway claims tribunal'], provisionIds: ['rail-accident-comp-124a-rct', 'rail-act-1989-passenger-tickets', 'rail-refund-rpf-rpup-service'] },
  { name: 'Indian Contract Act, 1872', words: ['contract act', 'indian contract act', 'ica'], provisionIds: ['ica-sec-2', 'ica-sec-3-9', 'ica-sec-10-12', 'ica-sec-13-22', 'ica-sec-23-25', 'ica-sec-26-30', 'ica-sec-31-36-56', 'ica-sec-68-72', 'ica-sec-73-75', 'ica-sec-124-147', 'ica-sec-148-181', 'ica-sec-182-238'] },
  { name: 'Sale of Goods Act, 1930', words: ['sale of goods act', 'soga'], provisionIds: ['soga-sec-2', 'soga-sec-4-10', 'soga-sec-11-17', 'soga-sec-18-26', 'soga-sec-27-30', 'soga-sec-31-44', 'soga-sec-45-54', 'soga-sec-55-64'] },
  { name: 'Indian Partnership Act, 1932', words: ['partnership act'], provisionIds: ['ipa-sec-4-6-7', 'ipa-sec-19-25-28-30', 'ipa-sec-39-44-69'] },
  { name: 'Companies Act, 2013', words: ['companies act', 'company act'], provisionIds: ['ca-sec-2-3-8-9', 'ca-sec-4-5-135-166'] },
  { name: 'Consumer Protection Act, 2019', words: ['consumer protection act', 'cpa'], provisionIds: ['cpa-2019-core'] },
  { name: 'RTI Act, 2005', words: ['rti act', 'right to information act'], provisionIds: ['rti-2005-core'] },
  { name: 'IT Act, 2000 / DPDP Act, 2023', words: ['it act', 'information technology act', 'dpdp act'], provisionIds: ['it-dpdp-core', 'cyber-ip-copyright-tm-patent-dpdp'] },
  { name: 'SARFAESI / IBC / Banking Regulation', words: ['sarfaesi', 'sarfaesi act', 'ibc', 'insolvency and bankruptcy code', 'banking regulation act', 'rbi act'], provisionIds: ['banking-rbi-sarfaesi-ibc-drt'] },
  { name: 'PSS Act / PMLA', words: ['pmla', 'pss act', 'payment and settlement systems act'], provisionIds: ['banking-upi-pmla-insurance-ombudsman'] },
  { name: 'Bharatiya Vayuyan Adhiniyam, 2024', words: ['aircraft act', 'vayuyan adhiniyam'], provisionIds: ['aviation-vayuyan-2024-aai-dgca'] },
  { name: 'Lokpal / Prevention of Corruption Act', words: ['lokpal act', 'prevention of corruption act', 'pc act'], provisionIds: ['gov-lokpal-cvc-pca-cat-ccs'] },
  { name: 'Labour Codes / RTE Act', words: ['code on wages', 'industrial relations code', 'social security code', 'labour code', 'rte act', 'ugc act'], provisionIds: ['edu-labour-rte-ugc-four-codes'] },
  { name: 'Environment Protection Act, 1986', words: ['environment protection act', 'wildlife protection act', 'water act', 'air act'], provisionIds: ['env-agri-epa-wildlife-apmc'] },
  { name: 'Copyright / Trade Marks / Patents Acts', words: ['copyright act', 'trade marks act', 'trademark act', 'patents act'], provisionIds: ['cyber-ip-copyright-tm-patent-dpdp'] },
  { name: 'MTP / Mental Healthcare / NMC Acts', words: ['mtp act', 'mental healthcare act', 'nmc act', 'drugs and cosmetics act'], provisionIds: ['health-nmc-mental-mtp-drugs-fssai'] },
  { name: 'Merchant Shipping Act', words: ['merchant shipping act'], provisionIds: ['maritime-shipping-ports-admiralty'] },
];

export function detectOtherAct(normalized: string): OtherAct | null {
  let best: { act: OtherAct; len: number } | null = null;
  for (const act of OTHER_ACTS) {
    for (const w of act.words) {
      if (hasPhrase(normalized, w) && (!best || w.length > best.len)) best = { act, len: w.length };
    }
  }
  return best?.act || null;
}

/**
 * Section numbers people use without naming the act. "Dhara 144" means the CrPC prohibitory
 * order (now BNSS 163), not IPC 144; a bare "21" means Article 21, not IPC 21.
 */
const FAMOUS_SECTION_ACT: Record<string, BareActCode> = {
  '41': 'CRPC',
  '41a': 'CRPC',
  '125': 'CRPC',
  '144': 'CRPC',
  '154': 'CRPC',
  '156': 'CRPC',
  '161': 'CRPC',
  '164': 'CRPC',
  '167': 'CRPC',
  '438': 'CRPC',
  '439': 'CRPC',
  '482': 'CRPC',
  '138': 'NIA',
  '65b': 'IEA',
};

const FAMOUS_BARE_ARTICLES = new Set(['14', '15', '16', '19', '21', '21a', '32', '51a', '226', '300a', '356', '368']);

/** Act order tried for "section N" when no act is named: IPC first, never the Constitution. */
export const SECTION_ACT_PRIORITY: BareActCode[] = ['IPC', 'CRPC', 'NIA', 'IEA', 'CPC', 'MVA', 'IDA'];

export function parseLegalReference(text: string): LegalReference | null {
  const n = normalizeForMatch(text);
  const tokens = n.trim().split(' ').filter(Boolean);
  const numberToken = tokens.find((t) => /^\d{1,3}[a-z]{0,2}$/.test(t));
  if (!numberToken) return null;

  let act: BareActCode | null = null;
  let newCode: NewCriminalCode | null = null;
  for (const entry of ACT_WORDS) {
    if (entry.words.some((w) => hasPhrase(n, w))) {
      if (entry.act) act = act ?? entry.act;
      if (entry.newCode) newCode = newCode ?? entry.newCode;
    }
  }
  const otherAct = act || newCode ? null : detectOtherAct(n);
  if (otherAct) return { number: numberToken, act: null, newCode: null, kind: 'section', otherAct };
  const saysArticle = ARTICLE_WORDS.some((w) => hasPhrase(n, w));
  const saysSection = SECTION_WORDS.some((w) => hasPhrase(n, w));
  const chequeContext = hasPhrase(n, 'cheque') || hasPhrase(n, 'check bounce') || hasPhrase(n, 'चेक');

  if (!act && !newCode && chequeContext && numberToken === '138') act = 'NIA';
  if (saysArticle && !act && !newCode) act = 'COI';

  const meaningful = tokens.filter((t) => !QUERY_FILLER.has(t));
  const shortQuery = meaningful.length <= 3;
  if (!act && !newCode && !saysArticle && !saysSection && !shortQuery) {
    // "train delayed 4 hours" — a number inside a sentence is not a section reference.
    return null;
  }

  const kind: LegalReference['kind'] =
    saysArticle || act === 'COI' ? 'article' : saysSection || act || newCode ? 'section' : 'bare';
  return { number: numberToken, act, newCode, kind };
}

/** Candidate acts to look the number up in, most likely first. */
export function candidateActsFor(ref: LegalReference): BareActCode[] {
  if (ref.act) return [ref.act];
  if (ref.newCode || ref.otherAct) return [];
  const famous = FAMOUS_SECTION_ACT[ref.number];
  if (ref.kind === 'bare' && FAMOUS_BARE_ARTICLES.has(ref.number)) {
    return ['COI', ...SECTION_ACT_PRIORITY];
  }
  const order = famous ? [famous, ...SECTION_ACT_PRIORITY.filter((a) => a !== famous)] : [...SECTION_ACT_PRIORITY];
  return ref.kind === 'bare' ? [...order, 'COI'] : order;
}

const OLD_ACT_FOR_NEW: Record<NewCriminalCode, BareActCode> = { BNS: 'IPC', BNSS: 'CRPC', BSA: 'IEA' };

function replacementMatches(replacement: string | undefined, code: NewCriminalCode, num: string): boolean {
  if (!replacement) return false;
  const label = code === 'BNS' ? 'BNS' : code === 'BNSS' ? 'BNSS' : 'BSA';
  return new RegExp(`^${label} 2023 Sec\\. ${escapeRegex(num)}(?![0-9a-z])`, 'i').test(replacement.trim());
}

/**
 * Finds the bare-act unit for an explicit reference. For BNS / BNSS / BSA numbers it returns the
 * repealed IPC / CrPC / IEA unit whose official replacement is that section (the library holds the
 * old codes' text with a cross-reference, not the 2023 codes' full text).
 */
export function resolveBareReference(pool: BareActUnit[], ref: LegalReference): BareActUnit | null {
  if (!pool.length) return null;
  if (ref.newCode) {
    const oldAct = OLD_ACT_FOR_NEW[ref.newCode];
    return pool.find((u) => u.actCode === oldAct && replacementMatches(u.replacement, ref.newCode!, ref.number)) || null;
  }
  for (const act of candidateActsFor(ref)) {
    const hit = pool.find((u) => u.actCode === act && u.number.toLowerCase() === ref.number);
    if (hit) return hit;
  }
  return null;
}

/** "BNS 2023 Sec. 318(4) (…)" → { code: 'BNS', number: '318' }. */
export function parseReplacement(replacement?: string): { code: NewCriminalCode; number: string } | null {
  const m = replacement?.match(/^(BNSS|BNS|BSA) 2023 Sec\. (\d+[A-Z]?)/i);
  return m ? { code: m[1].toUpperCase() as NewCriminalCode, number: m[2].toLowerCase() } : null;
}

/** Numbers mentioned in a curated label such as "Sections 303, 304, 316, 318 & 356" or "Secs. 34–58". */
export function numbersInLabel(label: string): Set<string> {
  const out = new Set<string>();
  const re = /(\d+[A-Z]{0,2})(?:\s*(?:–|-|to)\s*(\d+))?/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(label))) {
    out.add(m[1].toLowerCase());
    if (m[2] && /^\d+$/.test(m[1])) {
      const a = Number(m[1]);
      const b = Number(m[2]);
      if (b > a && b - a <= 60) for (let i = a + 1; i <= b; i++) out.add(String(i));
    }
  }
  return out;
}

/* ----------------------------------------------------------------------------------------- */
/* Intents                                                                                     */
/* ----------------------------------------------------------------------------------------- */

export interface LegalIntent {
  id: string;
  labelEn: string;
  labelHi: string;
  /** English, Hinglish (romanised Hindi) and Devanagari trigger words / phrases. */
  keywords: string[];
  /** Curated ALL_PROVISIONS ids, best first. */
  provisionIds: string[];
  /** Specific bare-act units that answer the question directly. */
  bare?: { act: BareActCode; number: string }[];
  /** ALL_CRIMINAL_MAPPINGS ids for the old ↔ new comparison. */
  mappingIds?: string[];
  /** A sample question shown in "try asking" suggestions. */
  example?: string;
}

const BNS_PROPERTY = 'bns-sec-303-304-316-318-356';
const BNS_BODY = 'bns-sec-100-103-106';

export const LEGAL_INTENTS: LegalIntent[] = [
  {
    id: 'cheating',
    labelEn: 'Cheating & fraud',
    labelHi: 'धोखाधड़ी',
    keywords: ['cheating', 'cheat', 'cheated', 'cheater', 'fraud', 'fraudster', 'dhokha', 'dhoka', 'dhokhadhadi', 'dhokhadhari', 'dhokebaazi', 'char sau bees', 'chaar sau bees', 'thagi', 'thag', 'धोखा', 'धोखाधड़ी', 'ठगी', 'चार सौ बीस'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '420' }],
    mappingIds: ['map-ipc-420'],
    example: 'What is the punishment for cheating?',
  },
  {
    id: 'murder',
    labelEn: 'Murder',
    labelHi: 'हत्या',
    keywords: ['murder', 'murdered', 'hatya', 'hatyaa', 'katl', 'qatl', 'killing', 'killed', 'homicide', 'lynching', 'mob lynching', 'हत्या', 'कत्ल', 'क़त्ल'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '302' }],
    mappingIds: ['map-ipc-302'],
    example: 'Murder ki saza kya hai?',
  },
  {
    id: 'attempt-murder',
    labelEn: 'Attempt to murder',
    labelHi: 'हत्या का प्रयास',
    keywords: ['attempt to murder', 'attempt of murder', 'attempted murder', 'hatya ka prayas', 'hatya ki koshish', 'हत्या का प्रयास'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '307' }],
  },
  {
    id: 'negligent-death',
    labelEn: 'Death by negligence / hit-and-run',
    labelHi: 'लापरवाही से मृत्यु / हिट एंड रन',
    keywords: ['death by negligence', 'negligent death', 'hit and run', 'rash driving death', 'accident death', 'लापरवाही से मृत्यु'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '304A' }],
    mappingIds: ['map-ipc-304a'],
  },
  {
    id: 'theft',
    labelEn: 'Theft & snatching',
    labelHi: 'चोरी व झपटमारी',
    keywords: ['theft', 'thief', 'stolen', 'steal', 'chori', 'choree', 'chor', 'snatching', 'chain snatching', 'mobile snatching', 'jhapatmari', 'चोरी', 'चोर', 'झपटमारी'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '379' }],
    mappingIds: ['map-ipc-378-304'],
    example: 'Chori ki saza BNS mein',
  },
  {
    id: 'robbery',
    labelEn: 'Robbery & dacoity',
    labelHi: 'लूट व डकैती',
    keywords: ['robbery', 'robbed', 'loot', 'lootpat', 'dacoity', 'daketi', 'dakaiti', 'लूट', 'डकैती'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '392' }],
  },
  {
    id: 'breach-of-trust',
    labelEn: 'Criminal breach of trust',
    labelHi: 'आपराधिक न्यासभंग',
    keywords: ['breach of trust', 'criminal breach of trust', 'embezzlement', 'gaban', 'amanat mein khayanat', 'गबन', 'अमानत में खयानत'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '406' }],
    mappingIds: ['map-ipc-406'],
  },
  {
    id: 'defamation',
    labelEn: 'Defamation',
    labelHi: 'मानहानि',
    keywords: ['defamation', 'defame', 'defamed', 'manhani', 'maanhani', 'badnaami', 'मानहानि'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '500' }],
    mappingIds: ['map-ipc-499'],
  },
  {
    id: 'hurt',
    labelEn: 'Hurt / assault (maar-peet)',
    labelHi: 'मारपीट / चोट',
    keywords: ['hurt', 'assault', 'assaulted', 'beating', 'beaten', 'maarpeet', 'marpeet', 'maar peet', 'mar pit', 'chot', 'injury', 'injured', 'मारपीट', 'चोट'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '323' }],
  },
  {
    id: 'intimidation',
    labelEn: 'Threats / criminal intimidation',
    labelHi: 'धमकी / आपराधिक अभित्रास',
    keywords: ['threat', 'threats', 'threatening', 'threatened', 'dhamki', 'dhamkee', 'jaan se marne ki dhamki', 'intimidation', 'धमकी'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '506' }],
  },
  {
    id: 'extortion',
    labelEn: 'Extortion / blackmail',
    labelHi: 'उद्दापन / ब्लैकमेल',
    keywords: ['extortion', 'blackmail', 'blackmailing', 'rangdari', 'hafta vasooli', 'रंगदारी', 'ब्लैकमेल'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '384' }],
  },
  {
    id: 'kidnapping',
    labelEn: 'Kidnapping',
    labelHi: 'अपहरण',
    keywords: ['kidnap', 'kidnapping', 'kidnapped', 'abduction', 'abducted', 'apharan', 'अपहरण'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '363' }],
  },
  {
    id: 'rape',
    labelEn: 'Rape & sexual offences',
    labelHi: 'बलात्कार व यौन अपराध',
    keywords: ['rape', 'raped', 'balatkar', 'sexual assault', 'sexual offence', 'false promise of marriage', 'shadi ka jhansa', 'shaadi ka jhansa', 'pocso', 'बलात्कार', 'यौन उत्पीड़न'],
    provisionIds: ['bns-sec-63-69'],
    bare: [{ act: 'IPC', number: '376' }],
    mappingIds: ['map-ipc-375-376', 'map-ipc-new-69'],
  },
  {
    id: 'molestation',
    labelEn: 'Molestation / stalking',
    labelHi: 'छेड़छाड़ / पीछा करना',
    keywords: ['molestation', 'molest', 'molested', 'chhedchhad', 'chhed chhad', 'chedchad', 'eve teasing', 'outrage modesty', 'stalking', 'stalker', 'छेड़छाड़', 'छेड़खानी'],
    provisionIds: ['bns-sec-63-69'],
    bare: [{ act: 'IPC', number: '354' }],
  },
  {
    id: 'dowry-cruelty',
    labelEn: 'Dowry, cruelty & domestic violence',
    labelHi: 'दहेज, क्रूरता व घरेलू हिंसा',
    keywords: ['dowry', 'dahej', 'cruelty', 'sasural', 'in laws harassment', 'domestic violence', 'gharelu hinsa', 'wife beating', 'दहेज', 'घरेलू हिंसा', 'ससुराल', 'क्रूरता'],
    provisionIds: ['family-dv-jj-dowry-maintenance'],
    bare: [{ act: 'IPC', number: '498A' }],
    mappingIds: ['map-ipc-498a'],
    example: 'Dahej ke liye pareshan karna — kaun si dhara?',
  },
  {
    id: 'dowry-death',
    labelEn: 'Dowry death',
    labelHi: 'दहेज मृत्यु',
    keywords: ['dowry death', 'dahej hatya', 'dahej mrityu', 'दहेज हत्या', 'दहेज मृत्यु'],
    provisionIds: ['family-dv-jj-dowry-maintenance'],
    bare: [{ act: 'IPC', number: '304B' }],
  },
  {
    id: 'abetment-suicide',
    labelEn: 'Abetment of suicide',
    labelHi: 'आत्महत्या के लिए उकसाना',
    keywords: ['abetment of suicide', 'suicide', 'aatmahatya', 'atmahatya', 'khudkushi', 'आत्महत्या'],
    provisionIds: [BNS_BODY],
    bare: [{ act: 'IPC', number: '306' }],
  },
  {
    id: 'conspiracy',
    labelEn: 'Criminal conspiracy',
    labelHi: 'आपराधिक षड्यंत्र',
    keywords: ['conspiracy', 'sazish', 'saazish', 'shadyantra', 'साजिश', 'षड्यंत्र'],
    provisionIds: ['bns-sec-111-113-152'],
    bare: [{ act: 'IPC', number: '120B' }],
  },
  {
    id: 'forgery',
    labelEn: 'Forgery / fake documents',
    labelHi: 'जालसाजी / फर्जी दस्तावेज़',
    keywords: ['forgery', 'forged', 'fake document', 'fake documents', 'farzi', 'farji', 'jaalsaazi', 'jalsazi', 'जालसाजी', 'फर्जी'],
    provisionIds: [BNS_PROPERTY],
    bare: [{ act: 'IPC', number: '468' }],
  },
  {
    id: 'cheque-bounce',
    labelEn: 'Cheque bounce (NI Act 138)',
    labelHi: 'चेक बाउंस (धारा 138)',
    keywords: ['cheque bounce', 'check bounce', 'cheque bounced', 'cheque dishonour', 'cheque dishonor', 'cheque', 'bounce', 'bounced', 'dishonour', 'चेक', 'चेक बाउंस'],
    provisionIds: ['nia-sec-138-148'],
    bare: [{ act: 'NIA', number: '138' }],
    example: 'Cheque bounce hone par kya karein?',
  },
  {
    id: 'fir',
    labelEn: 'FIR, Zero FIR & e-FIR',
    labelHi: 'एफआईआर, ज़ीरो एफआईआर',
    keywords: ['fir', 'zero fir', 'e fir', 'efir', 'police complaint', 'complaint to police', 'report likhwani', 'report likhwana', 'report darj', 'fir darj', 'thana', 'police station', 'police refused', 'एफआईआर', 'थाना', 'रिपोर्ट'],
    provisionIds: ['bnss-sec-173'],
    bare: [{ act: 'CRPC', number: '154' }],
    mappingIds: ['map-crpc-154'],
    example: 'Police FIR nahi likh rahi to kya karein?',
  },
  {
    id: 'arrest',
    labelEn: 'Arrest & rights of the arrested',
    labelHi: 'गिरफ्तारी व अधिकार',
    keywords: ['arrest', 'arrested', 'giraftar', 'giraftari', 'girftari', 'warrant', 'handcuff', 'handcuffing', 'गिरफ्तार', 'गिरफ्तारी'],
    provisionIds: ['bnss-sec-35', 'bnss-sec-36-43-47'],
    bare: [{ act: 'CRPC', number: '41' }],
    mappingIds: ['map-crpc-41-41a'],
  },
  {
    id: 'bail',
    labelEn: 'Bail & anticipatory bail',
    labelHi: 'ज़मानत व अग्रिम ज़मानत',
    keywords: ['bail', 'anticipatory bail', 'zamanat', 'jamanat', 'zamaanat', 'agrim zamanat', 'agrim jamanat', 'ज़मानत', 'जमानत', 'अग्रिम जमानत'],
    provisionIds: ['bnss-sec-479-480-482-528'],
    bare: [{ act: 'CRPC', number: '438' }],
    mappingIds: ['map-crpc-438'],
    example: 'Anticipatory bail kaise milti hai?',
  },
  {
    id: 'quashing',
    labelEn: 'Quashing an FIR (High Court)',
    labelHi: 'एफआईआर रद्द करना',
    keywords: ['quash', 'quashing', 'quashed', 'fir radd', 'fir cancel', 'inherent powers', 'एफआईआर रद्द'],
    provisionIds: ['bnss-sec-479-480-482-528'],
    bare: [{ act: 'CRPC', number: '482' }],
    mappingIds: ['map-crpc-482'],
  },
  {
    id: 'custody',
    labelEn: 'Police custody, remand & default bail',
    labelHi: 'पुलिस हिरासत व रिमांड',
    keywords: ['remand', 'police custody', 'judicial custody', 'custody', 'hirasat', 'default bail', 'हिरासत', 'रिमांड'],
    provisionIds: ['bnss-sec-187'],
    bare: [{ act: 'CRPC', number: '167' }],
    mappingIds: ['map-crpc-167'],
  },
  {
    id: 'chargesheet',
    labelEn: 'Chargesheet / police report',
    labelHi: 'आरोप पत्र',
    keywords: ['chargesheet', 'charge sheet', 'police report', 'final report', 'आरोप पत्र', 'चार्जशीट'],
    provisionIds: ['bnss-sec-193'],
    bare: [{ act: 'CRPC', number: '173' }],
    mappingIds: ['map-crpc-173'],
  },
  {
    id: 'prohibitory-order',
    labelEn: 'Prohibitory orders (old Sec. 144)',
    labelHi: 'निषेधाज्ञा (पुरानी धारा 144)',
    keywords: ['curfew', 'prohibitory order', 'nishedhagya', 'निषेधाज्ञा', 'कर्फ्यू'],
    provisionIds: ['bnss-sec-163'],
    bare: [{ act: 'CRPC', number: '144' }],
    mappingIds: ['map-crpc-144'],
  },
  {
    id: 'maintenance',
    labelEn: 'Maintenance (wife, children, parents)',
    labelHi: 'भरण-पोषण',
    keywords: ['maintenance', 'alimony', 'gujara bhatta', 'guzara bhatta', 'gujara', 'guzara', 'bharan poshan', 'kharcha', 'भरण पोषण', 'गुजारा भत्ता', 'गुज़ारा'],
    provisionIds: ['bnss-sec-144', 'family-dv-jj-dowry-maintenance'],
    bare: [{ act: 'CRPC', number: '125' }],
    mappingIds: ['map-crpc-125'],
    example: 'Patni ko gujara bhatta kaise milega?',
  },
  {
    id: 'divorce-marriage',
    labelEn: 'Divorce & marriage',
    labelHi: 'तलाक व विवाह',
    keywords: ['divorce', 'divorced', 'talaq', 'talak', 'mutual consent', 'mutual divorce', 'marriage', 'shaadi', 'shadi', 'vivah', 'court marriage', 'special marriage', 'love marriage', 'inter caste marriage', 'conjugal', 'child custody', 'तलाक', 'विवाह', 'शादी'],
    provisionIds: ['family-hma-hsa-sma-adoption'],
    example: 'Divorce kaise le?',
  },
  {
    id: 'inheritance',
    labelEn: 'Inheritance & daughters\u2019 share',
    labelHi: 'उत्तराधिकार व बेटी का हिस्सा',
    keywords: ['inheritance', 'succession', 'ancestral property', 'pushtaini', 'daughter share', 'beti ka hissa', 'coparcenary', 'coparcener', 'waris', 'virasat', 'vasiyat', 'wasiyat', 'will deed', 'वसीयत', 'विरासत', 'उत्तराधिकार', 'पुश्तैनी'],
    provisionIds: ['family-hma-hsa-sma-adoption'],
  },
  {
    id: 'adoption-juvenile',
    labelEn: 'Adoption & juvenile justice',
    labelHi: 'दत्तक ग्रहण व किशोर न्याय',
    keywords: ['adoption', 'adopt', 'god lena', 'goad lena', 'juvenile', 'minor accused', 'nabalig', 'naabalig', 'गोद', 'नाबालिग', 'किशोर'],
    provisionIds: ['family-hma-hsa-sma-adoption', 'family-dv-jj-dowry-maintenance'],
  },
  {
    id: 'consumer',
    labelEn: 'Consumer complaint & refund',
    labelHi: 'उपभोक्ता शिकायत',
    keywords: ['consumer', 'consumer court', 'consumer complaint', 'defective', 'defective product', 'upbhokta', 'e daakhil', 'edaakhil', 'warranty', 'online shopping', 'e commerce', 'उपभोक्ता'],
    provisionIds: ['cpa-2019-core'],
    example: 'Defective product ka refund kaise milega?',
  },
  {
    id: 'rti',
    labelEn: 'RTI application',
    labelHi: 'सूचना का अधिकार (RTI)',
    keywords: ['rti', 'right to information', 'soochna ka adhikar', 'suchna ka adhikar', 'information officer', 'first appeal', 'सूचना का अधिकार', 'आरटीआई'],
    provisionIds: ['rti-2005-core'],
    example: 'RTI kaise file karein?',
  },
  {
    id: 'cyber',
    labelEn: 'Cyber crime & online fraud',
    labelHi: 'साइबर अपराध व ऑनलाइन ठगी',
    keywords: ['cyber', 'cyber crime', 'cybercrime', 'cyber fraud', 'online fraud', 'bank fraud', 'otp', 'otp fraud', 'hacking', 'hacked', 'phishing', 'scam', 'sextortion', 'identity theft', 'digital arrest', 'online thagi', 'साइबर', 'ऑनलाइन ठगी'],
    provisionIds: ['it-dpdp-core', 'banking-upi-pmla-insurance-ombudsman'],
    example: 'Online cyber fraud — complaint kaise karein?',
  },
  {
    id: 'upi-refund',
    labelEn: 'UPI / bank fraud refund (RBI zero liability)',
    labelHi: 'UPI / बैंक फ्रॉड रिफंड',
    keywords: ['upi', 'upi fraud', 'zero liability', 'unauthorised transaction', 'unauthorized transaction', 'money deducted', 'paisa wapas', 'paise wapas', 'chargeback', 'यूपीआई', 'फ्रॉड'],
    provisionIds: ['banking-upi-pmla-insurance-ombudsman', 'it-dpdp-core'],
    example: 'UPI fraud ho gaya — paisa wapas kaise milega?',
  },
  {
    id: 'privacy',
    labelEn: 'Privacy & personal data',
    labelHi: 'निजता व व्यक्तिगत डेटा',
    keywords: ['privacy', 'data protection', 'dpdp', 'personal data', 'data leak', 'निजता'],
    provisionIds: ['const-art-21', 'it-dpdp-core'],
  },
  {
    id: 'electronic-evidence',
    labelEn: 'Electronic evidence (65B / BSA 63)',
    labelHi: 'इलेक्ट्रॉनिक साक्ष्य',
    keywords: ['electronic evidence', 'electronic record', 'digital evidence', 'whatsapp chat', 'whatsapp evidence', 'cctv', 'cctv footage', 'call recording', 'screenshot', '65b certificate', 'इलेक्ट्रॉनिक साक्ष्य'],
    provisionIds: ['bsa-sec-2-57-61-63'],
    bare: [{ act: 'IEA', number: '65B' }],
    mappingIds: ['map-iea-65b'],
  },
  {
    id: 'confession',
    labelEn: 'Confession & dying declaration',
    labelHi: 'संस्वीकृति व मृत्युकालिक कथन',
    keywords: ['confession', 'confess', 'dying declaration', 'police confession', 'iqbal e jurm', 'मृत्युकालिक कथन', 'इकबालिया'],
    provisionIds: ['bsa-sec-4-22-23-26'],
    mappingIds: ['map-iea-27', 'map-iea-32'],
  },
  {
    id: 'burden-of-proof',
    labelEn: 'Burden of proof & estoppel',
    labelHi: 'सबूत का भार',
    keywords: ['burden of proof', 'onus of proof', 'estoppel', 'saboot ka bhaar', 'सबूत का भार'],
    provisionIds: ['bsa-sec-104-121'],
  },
  {
    id: 'railway',
    labelEn: 'Train ticket refund & railway rights',
    labelHi: 'ट्रेन टिकट रिफंड व रेलवे अधिकार',
    keywords: ['train', 'railway', 'railways', 'rail', 'irctc', 'tatkal', 'tdr', 'waitlist', 'rac', 'train late', 'train delayed', 'train cancelled', 'ticket refund', 'ट्रेन', 'रेलवे', 'रेल'],
    provisionIds: ['rail-refund-rpf-rpup-service', 'rail-act-1989-passenger-tickets', 'rail-accident-comp-124a-rct'],
    example: 'Train 4 ghante late — refund milega?',
  },
  {
    id: 'traffic',
    labelEn: 'Traffic challan, licence & accident claims',
    labelHi: 'ट्रैफिक चालान, लाइसेंस व दुर्घटना दावा',
    keywords: ['challan', 'e challan', 'traffic', 'traffic fine', 'helmet', 'drunk driving', 'driving licence', 'driving license', 'licence', 'license', 'puc', 'vehicle insurance', 'accident claim', 'mact', 'good samaritan', 'चालान', 'ड्राइविंग लाइसेंस'],
    provisionIds: ['mv-act-challan-accident-mact-insurance', 'mv-act-dl-rc-digilocker-permits'],
  },
  {
    id: 'aviation',
    labelEn: 'Flights & aviation',
    labelHi: 'हवाई यात्रा',
    keywords: ['flight', 'flight delay', 'flight cancelled', 'airline', 'airport', 'dgca', 'aviation', 'हवाई जहाज', 'फ्लाइट'],
    provisionIds: ['aviation-vayuyan-2024-aai-dgca'],
  },
  {
    id: 'rera-builder',
    labelEn: 'Builder delay & RERA',
    labelHi: 'बिल्डर देरी व रेरा',
    keywords: ['rera', 'builder', 'flat possession', 'possession delay', 'home buyer', 'homebuyer', 'real estate', 'land acquisition', 'रेरा', 'बिल्डर'],
    provisionIds: ['property-rera-sra-land-acq'],
  },
  {
    id: 'property-transfer',
    labelEn: 'Sale deed, registration, tenancy',
    labelHi: 'बैनामा, रजिस्ट्री व किरायेदारी',
    keywords: ['sale deed', 'registry', 'registration', 'stamp duty', 'power of attorney', 'gpa', 'lis pendens', 'tenant', 'landlord', 'kirayedar', 'kiraydar', 'makan malik', 'rent', 'lease', 'easement', 'बैनामा', 'रजिस्ट्री', 'किरायेदार', 'मकान मालिक'],
    provisionIds: ['property-tpa-reg-easement-stamp', 'const-art-300a'],
  },
  {
    id: 'banking-loan',
    labelEn: 'Loan recovery, SARFAESI & insolvency',
    labelHi: 'लोन वसूली व सरफेसी',
    keywords: ['loan', 'emi', 'npa', 'sarfaesi', 'bank recovery', 'recovery agent', 'drt', 'ibc', 'insolvency', 'bankruptcy', 'rbi', 'लोन', 'कर्ज', 'ऋण'],
    provisionIds: ['banking-rbi-sarfaesi-ibc-drt', 'banking-upi-pmla-insurance-ombudsman'],
  },
  {
    id: 'insurance-ombudsman',
    labelEn: 'Insurance, UPI & banking ombudsman',
    labelHi: 'बीमा व बैंकिंग लोकपाल',
    keywords: ['insurance claim', 'insurance', 'ombudsman', 'banking ombudsman', 'money laundering', 'pmla', 'बीमा'],
    provisionIds: ['banking-upi-pmla-insurance-ombudsman'],
  },
  {
    id: 'right-to-life',
    labelEn: 'Right to life & personal liberty',
    labelHi: 'जीवन व दैहिक स्वतंत्रता का अधिकार',
    keywords: ['right to life', 'personal liberty', 'jeevan ka adhikar', 'right to livelihood', 'dignity', 'जीवन का अधिकार'],
    provisionIds: ['const-art-21'],
  },
  {
    id: 'equality',
    labelEn: 'Equality & non-discrimination',
    labelHi: 'समानता का अधिकार',
    keywords: ['equality', 'equal protection', 'samanta', 'discrimination', 'reservation', 'समानता', 'भेदभाव', 'आरक्षण'],
    provisionIds: ['const-art-14', 'const-art-15', 'const-art-16'],
  },
  {
    id: 'free-speech',
    labelEn: 'Freedom of speech & protest',
    labelHi: 'वाक् एवं अभिव्यक्ति की स्वतंत्रता',
    keywords: ['freedom of speech', 'free speech', 'freedom of expression', 'abhivyakti', 'protest', 'अभिव्यक्ति'],
    provisionIds: ['const-art-19'],
  },
  {
    id: 'writ',
    labelEn: 'Writ petition / PIL',
    labelHi: 'रिट याचिका / जनहित याचिका',
    keywords: ['writ', 'writ petition', 'habeas corpus', 'mandamus', 'certiorari', 'pil', 'public interest litigation', 'fundamental rights violation', 'रिट', 'जनहित याचिका'],
    provisionIds: ['const-art-32', 'const-art-226'],
  },
  {
    id: 'education',
    labelEn: 'Right to education',
    labelHi: 'शिक्षा का अधिकार',
    keywords: ['right to education', 'rte', 'school admission', 'free education', 'शिक्षा का अधिकार'],
    provisionIds: ['const-art-21a', 'edu-labour-rte-ugc-four-codes'],
  },
  {
    id: 'fundamental-duties',
    labelEn: 'Fundamental duties',
    labelHi: 'मौलिक कर्तव्य',
    keywords: ['fundamental duties', 'fundamental duty', 'maulik kartavya', 'मौलिक कर्तव्य'],
    provisionIds: ['const-art-51a'],
  },
  {
    id: 'emergency',
    labelEn: 'Emergency & President\u2019s Rule',
    labelHi: 'आपातकाल व राष्ट्रपति शासन',
    keywords: ['national emergency', 'emergency provisions', 'president rule', 'presidents rule', 'aapatkal', 'आपातकाल', 'राष्ट्रपति शासन'],
    provisionIds: ['const-art-352-356'],
  },
  {
    id: 'amendment',
    labelEn: 'Constitutional amendment & basic structure',
    labelHi: 'संविधान संशोधन',
    keywords: ['constitutional amendment', 'amend the constitution', 'basic structure', 'kesavananda', 'संविधान संशोधन'],
    provisionIds: ['const-art-368'],
  },
  {
    id: 'punishment-types',
    labelEn: 'Kinds of punishment & community service',
    labelHi: 'दंड के प्रकार व सामुदायिक सेवा',
    keywords: ['types of punishment', 'kinds of punishment', 'punishments under bns', 'community service', 'saza ke prakar', 'दंड के प्रकार', 'सामुदायिक सेवा'],
    provisionIds: ['bns-sec-4'],
    mappingIds: ['map-ipc-53'],
  },
  {
    id: 'self-defence',
    labelEn: 'Private defence & general exceptions',
    labelHi: 'आत्मरक्षा व सामान्य अपवाद',
    keywords: ['self defence', 'self defense', 'private defence', 'private defense', 'aatmaraksha', 'atmaraksha', 'insanity', 'unsound mind', 'doli incapax', 'आत्मरक्षा'],
    provisionIds: ['bns-sec-14-44'],
  },
  {
    id: 'sedition-terror',
    labelEn: 'Sedition, terrorism & organised crime',
    labelHi: 'राजद्रोह, आतंकवाद व संगठित अपराध',
    keywords: ['sedition', 'deshdroh', 'rajdroh', 'terrorism', 'terrorist', 'terror', 'organised crime', 'organized crime', 'gang', 'राजद्रोह', 'देशद्रोह', 'आतंकवाद'],
    provisionIds: ['bns-sec-111-113-152'],
    mappingIds: ['map-ipc-124a', 'map-ipc-new-111', 'map-ipc-new-113'],
  },
  {
    id: 'labour',
    labelEn: 'Salary, gratuity & labour codes',
    labelHi: 'वेतन, ग्रेच्युटी व श्रम संहिता',
    keywords: ['salary', 'wages', 'minimum wage', 'gratuity', 'provident fund', 'epf', 'labour code', 'labour law', 'termination', 'fired from job', 'naukri', 'maternity leave', 'वेतन', 'ग्रेच्युटी', 'नौकरी'],
    provisionIds: ['edu-labour-rte-ugc-four-codes'],
    mappingIds: ['map-sec-labour-codes'],
  },
  {
    id: 'medical',
    labelEn: 'Hospitals & medical negligence',
    labelHi: 'अस्पताल व चिकित्सा लापरवाही',
    keywords: ['medical negligence', 'hospital', 'doctor', 'emergency treatment', 'abortion', 'mtp', 'mental health', 'अस्पताल', 'डॉक्टर'],
    provisionIds: ['health-nmc-mental-mtp-drugs-fssai'],
  },
  {
    id: 'environment',
    labelEn: 'Environment & pollution',
    labelHi: 'पर्यावरण व प्रदूषण',
    keywords: ['pollution', 'environment', 'tree cutting', 'wildlife', 'प्रदूषण', 'पर्यावरण'],
    provisionIds: ['env-agri-epa-wildlife-apmc'],
  },
  {
    id: 'ip',
    labelEn: 'Copyright, trademark & patent',
    labelHi: 'कॉपीराइट, ट्रेडमार्क व पेटेंट',
    keywords: ['copyright', 'trademark', 'trade mark', 'patent', 'कॉपीराइट', 'ट्रेडमार्क'],
    provisionIds: ['cyber-ip-copyright-tm-patent-dpdp'],
  },
  {
    id: 'corruption',
    labelEn: 'Bribery, corruption & Lokpal',
    labelHi: 'रिश्वत, भ्रष्टाचार व लोकपाल',
    keywords: ['bribe', 'bribery', 'rishwat', 'corruption', 'lokpal', 'lokayukta', 'cvc', 'रिश्वत', 'भ्रष्टाचार', 'लोकपाल'],
    provisionIds: ['gov-lokpal-cvc-pca-cat-ccs'],
  },
  {
    id: 'contract',
    labelEn: 'Contracts & breach of contract',
    labelHi: 'अनुबंध व अनुबंध भंग',
    keywords: ['contract', 'agreement', 'breach of contract', 'anubandh', 'consideration', 'minor agreement', 'अनुबंध', 'करार'],
    provisionIds: ['ica-sec-10-12', 'ica-sec-73-75', 'ica-sec-2'],
  },
  {
    id: 'partnership-company',
    labelEn: 'Partnership firms & companies',
    labelHi: 'साझेदारी फर्म व कंपनी',
    keywords: ['partnership', 'partnership firm', 'company', 'director', 'corporate veil', 'csr', 'साझेदारी', 'कंपनी'],
    provisionIds: ['ipa-sec-4-6-7', 'ca-sec-2-3-8-9'],
  },
];

/** Words that carry no legal meaning for matching (English + Hinglish + Hindi). */
export const QUERY_FILLER = new Set([
  'what', 'whats', 'is', 'are', 'was', 'the', 'a', 'an', 'of', 'for', 'to', 'in', 'on', 'and', 'or', 'under', 'about',
  'how', 'can', 'could', 'i', 'me', 'my', 'we', 'our', 'you', 'do', 'does', 'did', 'get', 'give', 'tell', 'explain',
  'please', 'pls', 'plz', 'rule', 'rules', 'law', 'laws', 'legal', 'section', 'sections', 'sec', 'act', 'provision',
  'punishment', 'punishments', 'penalty', 'offence', 'offense', 'crime', 'case', 'india', 'indian', 'new', 'old',
  'which', 'who', 'when', 'where', 'why', 'with', 'without', 'by', 'from', 'it', 'this', 'that', 'be', 'if', 'any',
  'kya', 'hai', 'hain', 'hota', 'hoti', 'hote', 'kaise', 'kese', 'kare', 'karen', 'karein', 'karna', 'kar', 'le', 'lein',
  'kab', 'kitna', 'kitni', 'kitne', 'ka', 'ki', 'ke', 'ko', 'se', 'me', 'mein', 'main', 'par', 'pe', 'aur', 'ya', 'sakta',
  'sakte', 'sakti', 'milega', 'milegi', 'chahiye', 'batao', 'bataye', 'bataiye', 'saza', 'sazaa', 'saja', 'sja', 'dhara',
  'kaun', 'konsi', 'kaunsi', 'kon', 'liye', 'lie', 'hua', 'gaya', 'gayi', 'ho', 'nahi', 'nhi', 'raha', 'rahi', 'tha',
  'क्या', 'है', 'हैं', 'का', 'की', 'के', 'को', 'में', 'से', 'और', 'कैसे', 'कब', 'कितनी', 'कितना', 'कानून', 'धारा',
  'नियम', 'सज़ा', 'सजा', 'दंड', 'होता', 'होती', 'लिए', 'पर', 'कौन', 'सी', 'या',
]);

/**
 * Single words that also appear in unrelated questions ("company fraud", "train reservation").
 * They still trigger their topic, but any specific trigger elsewhere in the query wins.
 */
const GENERIC_TRIGGERS = new Set([
  'company', 'director', 'agreement', 'contract', 'consideration', 'rent', 'lease', 'licence', 'license', 'insurance',
  'hospital', 'doctor', 'traffic', 'rail', 'registration', 'gang', 'terror', 'custody', 'cruelty', 'bounce', 'bounced',
  'dishonour', 'reservation', 'dignity', 'injury', 'injured', 'warrant', 'marriage', 'shadi', 'shaadi', 'protest',
  'environment', 'salary', 'naukri', 'loan', 'emi', 'rbi', 'scam', 'otp', 'chot', 'kharcha', 'hurt', 'assault',
]);

export interface IntentMatch {
  intent: LegalIntent;
  score: number;
}

/** Ranks intents by how much of the query their trigger phrases explain (longer phrases win). */
export function detectLegalIntents(text: string): IntentMatch[] {
  const n = normalizeForMatch(text);
  const out: IntentMatch[] = [];
  for (const intent of LEGAL_INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (hasPhrase(n, kw)) {
        const words = kw.trim().split(/\s+/).length;
        const weight = GENERIC_TRIGGERS.has(kw) ? 8 : 10 + words * 6 + Math.min(kw.length, 20) / 4;
        score = Math.max(score, weight);
      }
    }
    if (score > 0) out.push({ intent, score });
  }
  return out.sort((a, b) => b.score - a.score);
}
