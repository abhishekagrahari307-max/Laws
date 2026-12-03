import { DRAFT_TEMPLATES, DraftTemplate } from '../data/draftStudio/templates';
import { DraftLang, DraftValues, PLACEHOLDER, parseDraftText } from './draftComposer';

/**
 * VidhiAI Draft Assistant — offline, rule-based helper.
 * • Suggests the right template from a plain-language description (Hindi / English / Hinglish).
 * • Extracts amounts, dates, phone numbers and turns the description into numbered facts.
 * • NEVER invents facts or legal provisions: it only uses what the user typed plus the
 *   verified LAW_REFS attached to the chosen template.
 */

export interface TemplateSuggestion {
  template: DraftTemplate;
  score: number;
}

const STOP = new Set(['the', 'a', 'an', 'to', 'of', 'and', 'for', 'in', 'on', 'my', 'me', 'i', 'is', 'ka', 'ki', 'ke', 'hai', 'ko', 'se', 'ne', 'mein', 'का', 'की', 'के', 'है', 'को', 'से', 'ने', 'में']);

function tokenize(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s()]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w));
}

const HINGLISH_HINTS: { re: RegExp; tag: string }[] = [
  { re: /cheque|chek|चेक/i, tag: 'cheque bounce' },
  { re: /bounce|dishonou?r|बाउंस/i, tag: 'cheque bounce' },
  { re: /paisa|paise|udhar|udhaar|बकाया|उधार|payment|bhugtan|भुगतान/i, tag: 'payment demand' },
  { re: /kiraya|kirayedar|किराया|किरायेदार|tenant|rent/i, tag: 'rent' },
  { re: /talaq|talak|तलाक|divorce/i, tag: 'divorce' },
  { re: /zamanat|jamanat|जमानत|bail/i, tag: 'bail' },
  { re: /giraftari|गिरफ्तारी|arrest/i, tag: 'anticipatory bail' },
  { re: /fir|thana|थाना|police|पुलिस/i, tag: 'police complaint' },
  { re: /zameen|jameen|ज़मीन|जमीन|khasra|खसरा|khatauni|खतौनी/i, tag: 'land dispute' },
  { re: /dakhil|kharij|दाखिल|mutation|नामांतरण/i, tag: 'mutation' },
  { re: /builder|flat|rera|possession delay/i, tag: 'rera complaint' },
  { re: /gst|जीएसटी/i, tag: 'gst notice' },
  { re: /income tax|aaykar|आयकर|itr/i, tag: 'income tax notice' },
  { re: /rti|soochna|सूचना/i, tag: 'rti' },
  { re: /naukri|job|employee|salary|vetan|वेतन|termination/i, tag: 'termination' },
  { re: /bharan|poshan|भरण|maintenance|kharcha/i, tag: 'maintenance' },
  { re: /defective|kharab|refund|consumer|upbhokta|उपभोक्ता/i, tag: 'consumer complaint' },
  { re: /badnam|maanhani|मानहानि|defamation/i, tag: 'defamation' },
  { re: /partner|bhagidar|भागीदार/i, tag: 'partnership' },
  { re: /naam galat|name correction|नाम/i, tag: 'name correction' },
];

export function suggestTemplates(description: string, limit = 5, state?: string): TemplateSuggestion[] {
  const text = description.toLowerCase();
  const toks = new Set(tokenize(description));
  const hintTags = HINGLISH_HINTS.filter((h) => h.re.test(description)).map((h) => h.tag);
  const scored = DRAFT_TEMPLATES.map((t) => {
    let score = 0;
    for (const tag of t.tags) {
      const tl = tag.toLowerCase();
      if (text.includes(tl)) score += 6 + tl.split(' ').length;
      for (const w of tl.split(/\s+/)) if (toks.has(w)) score += 1.5;
      if (hintTags.some((h) => tl.includes(h) || h.includes(tl))) score += 4;
    }
    for (const w of tokenize(`${t.en} ${t.hi}`)) if (toks.has(w)) score += 1;
    if (state && t.state === state) score += 1.5;
    return { template: t, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

const AMOUNT_RE = /(?:₹|rs\.?|inr|rupees?|रुपये|रु\.?)\s?([\d,]+(?:\.\d+)?)\s*(lakh|lac|लाख|crore|करोड़|k|thousand|हज़ार|हजार)?|([\d,]+(?:\.\d+)?)\s*(lakh|lac|लाख|crore|करोड़|हज़ार|हजार)\b/gi;
const DATE_RE = /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})\b|\b(\d{4})-(\d{2})-(\d{2})\b/g;
const PHONE_RE = /(?:\+91[\s-]?)?\b[6-9]\d{9}\b/g;
const EMAIL_RE = /[\w.+-]+@[\w-]+\.[\w.]+/g;

function multiplier(unit?: string): number {
  if (!unit) return 1;
  const u = unit.toLowerCase();
  if (u.startsWith('lakh') || u === 'lac' || u === 'लाख') return 100000;
  if (u.startsWith('crore') || u === 'करोड़') return 10000000;
  if (u === 'k' || u.startsWith('thousand') || u === 'हज़ार' || u === 'हजार') return 1000;
  return 1;
}

export interface ExtractedFacts {
  amounts: number[];
  dates: string[];
  phones: string[];
  emails: string[];
  sentences: string[];
}

export function extractFacts(description: string): ExtractedFacts {
  const amounts: number[] = [];
  let m: RegExpExecArray | null;
  AMOUNT_RE.lastIndex = 0;
  while ((m = AMOUNT_RE.exec(description))) {
    const raw = (m[1] ?? m[3] ?? '').replace(/,/g, '');
    const n = Number(raw) * multiplier(m[2] ?? m[4]);
    if (Number.isFinite(n) && n > 0) amounts.push(Math.round(n * 100) / 100);
  }
  const dates: string[] = [];
  DATE_RE.lastIndex = 0;
  while ((m = DATE_RE.exec(description))) {
    if (m[4]) dates.push(`${m[4]}-${m[5]}-${m[6]}`);
    else {
      const y = m[3].length === 2 ? `20${m[3]}` : m[3];
      const iso = `${y}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
      if (!Number.isNaN(new Date(iso).getTime())) dates.push(iso);
    }
  }
  const sentences = description
    .split(/(?<=[.!?।])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
  return {
    amounts: Array.from(new Set(amounts)),
    dates: Array.from(new Set(dates)),
    phones: Array.from(new Set(description.match(PHONE_RE) ?? [])),
    emails: Array.from(new Set(description.match(EMAIL_RE) ?? [])),
    sentences,
  };
}

export interface AssistantInput {
  template: DraftTemplate;
  subject: string;
  partyA: string;
  partyAAddress: string;
  partyB: string;
  partyBAddress: string;
  payment: string;
  keyDates: string;
  description: string;
}

/** Maps the assistant questionnaire onto template field values — nothing is invented. */
export function buildValuesFromAssistant(input: AssistantInput, base: DraftValues = {}): DraftValues {
  const facts = extractFacts(`${input.description}\n${input.payment}\n${input.keyDates}`);
  const v: DraftValues = { ...base };
  const set = (k: string, val: string) => {
    if (val.trim()) v[k] = val.trim();
  };
  const factLines = [
    ...extractFacts(input.description).sentences,
    ...(input.payment.trim() ? [input.payment.trim()] : []),
    ...(input.keyDates.trim() ? [input.keyDates.trim()] : []),
  ];
  set('subject', input.subject);
  set('facts', factLines.join('\n'));
  const firstAmount = facts.amounts[0];
  if (firstAmount !== undefined) v.amount = String(firstAmount);
  const firstDate = facts.dates[0];
  switch (input.template.kind) {
    case 'notice':
      set('senderName', input.partyA);
      set('senderAddress', input.partyAAddress);
      set('recipientName', input.partyB);
      set('recipientAddress', input.partyBAddress);
      if (firstDate) v.eventDate = firstDate;
      break;
    case 'pleading':
    case 'authority':
      set('petitionerName', input.partyA);
      set('petitionerAddress', input.partyAAddress);
      set('respondentName', input.partyB);
      set('respondentAddress', input.partyBAddress);
      if (firstDate) v.causeDate = firstDate;
      break;
    case 'application':
      set('applicantName', input.partyA);
      set('applicantAddress', input.partyAAddress);
      if (input.partyB.trim()) v.officer = input.partyB.trim();
      set('officeAddress', input.partyBAddress);
      if (facts.phones[0] || facts.emails[0]) v.mobile = [facts.phones[0], facts.emails[0]].filter(Boolean).join(' / ');
      break;
    case 'affidavit':
      set('deponentName', input.partyA);
      set('deponentAddress', input.partyAAddress);
      set('purpose', input.subject);
      break;
    case 'agreement':
      set('p1Name', input.partyA);
      set('p1Address', input.partyAAddress);
      set('p2Name', input.partyB);
      set('p2Address', input.partyBAddress);
      if (firstDate) v.effectiveDate = firstDate;
      break;
    case 'resolution':
      set('companyName', input.partyA);
      if (firstDate) v.meetingDate = firstDate;
      break;
    case 'checklist':
      break;
  }
  return v;
}

// ───────────────────────── Summariser ─────────────────────────

export interface DraftSummary {
  title: string;
  parties: string[];
  amounts: string[];
  dates: string[];
  provisions: string[];
  demands: string[];
  deadline?: string;
  blanks: number;
}

export function summarizeDraft(text: string): DraftSummary {
  const blocks = parseDraftText(text);
  const title = blocks.find((b) => b.type === 'title')?.text ?? blocks.find((b) => b.type === 'heading')?.text ?? '—';
  const parties: string[] = [];
  blocks.forEach((b, i) => {
    if (b.type === 'right' && /^…/.test(b.text)) {
      const prev = blocks[i - 1];
      if (prev && prev.type === 'para') parties.push(`${prev.text.split(',')[0]} (${b.text.replace(/^…\s*/, '')})`);
    }
  });
  const toIdx = blocks.findIndex((b) => /^(To,|सेवा में,)$/.test(b.text));
  if (toIdx >= 0 && blocks[toIdx + 1]) parties.push(blocks[toIdx + 1].text);
  const fromIdx = blocks.findIndex((b) => /^(From:|प्रेषक:)$/.test(b.text));
  if (fromIdx >= 0 && blocks[fromIdx + 1]) parties.unshift(blocks[fromIdx + 1].text);
  const amounts = Array.from(new Set(text.match(/₹\s?[\d,]+(?:\.\d+)?/g) ?? []));
  const dates = Array.from(new Set(text.match(/\b\d{2}-\d{2}-\d{4}\b/g) ?? []));
  const provisions = Array.from(
    new Set(
      (text.match(/(?:Section|Article|Order|धारा|अनुच्छेद|आदेश)\s+[0-9IVXLC]+[A-Z]?(?:\(\d+\))?(?:\s+Rule\s+\d+)?/g) ?? []).map((p) => p.trim())
    )
  ).slice(0, 12);
  const demands: string[] = [];
  let inDemand = false;
  for (const b of blocks) {
    if (b.type === 'heading') inDemand = /Demand|Prayer|Request|मांग|प्रार्थना|अनुरोध/i.test(b.text);
    else if (inDemand && b.type === 'numbered') demands.push(b.text);
  }
  const dl = /(\d{1,3})\s+days|(\d{1,3})\s+दिन/.exec(text);
  return {
    title,
    parties: Array.from(new Set(parties)).filter((p) => !p.includes(PLACEHOLDER)).slice(0, 6),
    amounts,
    dates,
    provisions,
    demands: demands.slice(0, 6),
    deadline: dl ? `${dl[1] ?? dl[2]}` : undefined,
    blanks: (text.match(/\[_{3,}\]/g) ?? []).length,
  };
}

// ───────────────────────── Legal glossary (translation aid) ─────────────────────────

export const LEGAL_GLOSSARY: [string, string][] = [
  ['Plaintiff', 'वादी'],
  ['Defendant', 'प्रतिवादी'],
  ['Petitioner', 'याची'],
  ['Respondent', 'प्रत्यर्थी / प्रतिवादी'],
  ['Appellant', 'अपीलार्थी'],
  ['Applicant', 'प्रार्थी'],
  ['Complainant', 'परिवादी'],
  ['Accused', 'अभियुक्त'],
  ['Deponent', 'शपथकर्ता'],
  ['Affidavit', 'शपथपत्र'],
  ['Plaint', 'वादपत्र'],
  ['Written Statement', 'लिखित कथन'],
  ['Decree', 'डिक्री / आज्ञप्ति'],
  ['Judgment', 'निर्णय'],
  ['Order', 'आदेश'],
  ['Prayer', 'प्रार्थना'],
  ['Relief', 'अनुतोष'],
  ['Cause of action', 'वाद कारण'],
  ['Jurisdiction', 'क्षेत्राधिकार'],
  ['Limitation', 'परिसीमा'],
  ['Condonation of delay', 'विलंब माफी'],
  ['Verification', 'सत्यापन'],
  ['Bail', 'जमानत'],
  ['Anticipatory bail', 'अग्रिम जमानत'],
  ['Cognizance', 'संज्ञान'],
  ['Discharge', 'उन्मोचन'],
  ['Adjournment', 'स्थगन'],
  ['Caveat', 'कैविएट / आपत्ति सूचना'],
  ['Review', 'पुनर्विलोकन'],
  ['Revision', 'पुनरीक्षण'],
  ['Appeal', 'अपील'],
  ['Writ', 'रिट / प्रादेश'],
  ['Mandamus', 'परमादेश'],
  ['Certiorari', 'उत्प्रेषण'],
  ['Habeas corpus', 'बंदी प्रत्यक्षीकरण'],
  ['Notice', 'सूचना / नोटिस'],
  ['Compensation', 'प्रतिकर'],
  ['Damages', 'नुकसानी / हर्जाना'],
  ['Interest', 'ब्याज'],
  ['Consideration', 'प्रतिफल'],
  ['Agreement', 'करार'],
  ['Contract', 'संविदा'],
  ['Breach', 'भंग'],
  ['Indemnity', 'क्षतिपूर्ति'],
  ['Arbitration', 'माध्यस्थम्'],
  ['Deed', 'विलेख'],
  ['Sale deed', 'विक्रय विलेख (बैनामा)'],
  ['Gift deed', 'दान विलेख'],
  ['Lease', 'पट्टा'],
  ['Mortgage', 'बंधक'],
  ['Partition', 'विभाजन'],
  ['Mutation', 'नामांतरण (दाखिल-खारिज)'],
  ['Encumbrance', 'भार'],
  ['Possession', 'कब्जा'],
  ['Stamp duty', 'स्टाम्प शुल्क'],
  ['Registration', 'पंजीकरण / रजिस्ट्रीकरण'],
  ['Witness', 'साक्षी'],
  ['Maintenance', 'भरण-पोषण'],
  ['Custody', 'अभिरक्षा'],
  ['Succession certificate', 'उत्तराधिकार प्रमाणपत्र'],
  ['Legal heir', 'विधिक उत्तराधिकारी (वारिस)'],
  ['Show cause notice', 'कारण बताओ नोटिस'],
  ['Refund', 'प्रतिदाय / धनवापसी'],
  ['Rectification', 'सुधार'],
  ['Annexure', 'अनुलग्नक'],
  ['Vakalatnama', 'वकालतनामा'],
  ['Advocate', 'अधिवक्ता'],
  ['Notary', 'नोटरी'],
];

/** Glossary terms that occur in a draft, shown as English ⇄ Hindi pairs. */
export function glossaryForText(text: string, lang: DraftLang): [string, string][] {
  const lower = text.toLowerCase();
  return LEGAL_GLOSSARY.filter(([en, hi]) =>
    lang === 'en' ? lower.includes(en.toLowerCase()) : hi.split(/\s*[/(]\s*/).some((h) => h && text.includes(h.replace(/\)$/, '')))
  );
}
