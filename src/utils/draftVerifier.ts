import { DRAFT_COURT_BY_ID } from '../data/draftStudio/courts';
import { LAW_REFS } from '../data/draftStudio/lawRefs';
import { DraftTemplate } from '../data/draftStudio/templates';
import { DraftValues, PLACEHOLDER, fieldsForTemplate, parseDraftText } from './draftComposer';

/**
 * VidhiAI Review — rule-based document verification (offline, deterministic).
 * It does NOT certify legal correctness; it highlights issues for human / advocate review.
 */

export type CheckCategory =
  | 'missing'
  | 'language'
  | 'law'
  | 'section'
  | 'consistency'
  | 'contradiction'
  | 'formatting';

export type Severity = 'error' | 'warning' | 'info' | 'ok';

export interface ReviewIssue {
  category: CheckCategory;
  severity: Severity;
  en: string;
  hi: string;
  line?: number;
}

export interface ReviewReport {
  score: number;
  issues: ReviewIssue[];
  checklistEn: string[];
  checklistHi: string[];
  sectionRefsFound: { raw: string; verified: boolean; repealed?: string }[];
}

const INFORMAL = [
  /\bplz\b/i,
  /\bpls\b/i,
  /\bu\b(?=\s)/i,
  /\bur\b/i,
  /\bgonna\b/i,
  /\bwanna\b/i,
  /\bthx\b/i,
  /\bok+\b/i,
  /!!+/,
  /\?\?+/,
  /\bbhai\b/i,
  /\byaar\b/i,
];

const REPEALED: { re: RegExp; en: string; hi: string }[] = [
  {
    re: /\b(IPC|Indian Penal Code)\b|भारतीय दंड संहिता|आईपीसी/i,
    en: 'IPC was replaced by the Bharatiya Nyaya Sanhita, 2023 w.e.f. 1 July 2024 — cite BNS for offences committed on/after that date.',
    hi: 'IPC को 1 जुलाई 2024 से भारतीय न्याय संहिता, 2023 ने प्रतिस्थापित किया — उस तिथि या उसके बाद के अपराधों हेतु BNS उद्धृत करें।',
  },
  {
    re: /\b(Cr\.?\s?P\.?C|Code of Criminal Procedure)\b|दंड प्रक्रिया संहिता|सीआरपीसी/i,
    en: 'CrPC was replaced by the Bharatiya Nagarik Suraksha Sanhita, 2023 w.e.f. 1 July 2024 — cite BNSS for proceedings initiated on/after that date.',
    hi: 'CrPC को 1 जुलाई 2024 से भारतीय नागरिक सुरक्षा संहिता, 2023 ने प्रतिस्थापित किया — उस तिथि के बाद की कार्यवाही हेतु BNSS उद्धृत करें।',
  },
  {
    re: /\b(Indian Evidence Act|Evidence Act,? 1872)\b|भारतीय साक्ष्य अधिनियम,? 1872/i,
    en: 'Indian Evidence Act, 1872 was replaced by the Bharatiya Sakshya Adhiniyam, 2023 w.e.f. 1 July 2024.',
    hi: 'भारतीय साक्ष्य अधिनियम 1872 को 1 जुलाई 2024 से भारतीय साक्ष्य अधिनियम, 2023 (BSA) ने प्रतिस्थापित किया।',
  },
  {
    re: /\bSection\s+66A\b|धारा\s*66A/i,
    en: 'Sec. 66A of the IT Act was struck down in Shreya Singhal v. Union of India (2015) — do not cite it.',
    hi: 'IT अधिनियम की धारा 66A को श्रेया सिंघल बनाम भारत संघ (2015) में असंवैधानिक घोषित किया गया — उद्धृत न करें।',
  },
];

const SECTION_RE =
  /\b(?:Section|Sec\.?|Article|Art\.?|Order)\s+([0-9IVXLC]+[A-Z]?(?:\(\d+\))?(?:\s+Rule\s+\d+)?)(?![a-z])|(?:धारा|अनुच्छेद|आदेश)\s*([0-9IVXLC]+[A-Z]?(?:\(\d+\))?)/g;

function normaliseNum(n: string): string {
  return n.replace(/\s+/g, ' ').trim().toUpperCase();
}

const VERIFIED_NUMBERS = new Set<string>();
for (const r of LAW_REFS) {
  VERIFIED_NUMBERS.add(normaliseNum(r.number));
  VERIFIED_NUMBERS.add(normaliseNum(r.number.replace(/\(.*\)/, '')));
  VERIFIED_NUMBERS.add(normaliseNum(r.number.split(' ')[0]));
}
// Common sub-provisions referenced inside verified entries (e.g. PWDVA 18–23, SARFAESI 13(2)/13(4)).
['13(2)', '13(4)', '18', '19', '20', '21', '22', '23', '7(1)', '7(6)', '6(1)', '125', '156(3)', '200', '227', '239', '309', '374', '397', '437', '438', '439', '482', '498A', '499', '500', '420', '65B', '48', '12(1)(C)', '3(2)', 'XLVII', '144', '1'].forEach((x) =>
  VERIFIED_NUMBERS.add(x)
);

const DATE_RE = /\b(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})\b|\b(\d{4})-(\d{2})-(\d{2})\b/g;
const AMOUNT_RE = /(?:₹|Rs\.?|INR)\s?([\d,]+(?:\.\d+)?)/gi;
const DAYS_RE = /\bwithin\s+(\d{1,3})\s+days\s+(?:of|from)\s+(?:the\s+)?(?:receipt|service)\s+of\s+this\s+notice|प्राप्ति\s+(?:के|से)\s+(\d{1,3})\s+दिन/gi;

function parseDate(m: RegExpExecArray): Date | null {
  const [, d1, m1, y1, y2, m2, d2] = m;
  const y = Number(y1 ?? y2);
  const mo = Number(m1 ?? m2);
  const d = Number(d1 ?? d2);
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCDate() === d ? dt : null;
}

function levenshtein(a: string, b: string): number {
  const dp = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = dp[j];
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return dp[b.length];
}

export function reviewDraft(
  text: string,
  opts: { template?: DraftTemplate; values?: DraftValues; courtId?: string; docDate?: string } = {}
): ReviewReport {
  const issues: ReviewIssue[] = [];
  const push = (category: CheckCategory, severity: Severity, en: string, hi: string, line?: number) =>
    issues.push({ category, severity, en, hi, line });
  const allLines = text.split('\n');
  const blocks = parseDraftText(text);

  // 1. Missing information
  const placeholderLines = allLines
    .map((l, i) => (l.includes(PLACEHOLDER) || /\[_{3,}\]|\[(?:DISTRICT|PLACE|BENCH|CITY)\]|\[__\]/.test(l) ? i + 1 : 0))
    .filter(Boolean);
  if (placeholderLines.length) {
    push(
      'missing',
      'error',
      `${placeholderLines.length} blank placeholder(s) still to be filled (lines ${placeholderLines.slice(0, 8).join(', ')}${placeholderLines.length > 8 ? '…' : ''}).`,
      `${placeholderLines.length} रिक्त स्थान अभी भरने शेष हैं (पंक्ति ${placeholderLines.slice(0, 8).join(', ')}${placeholderLines.length > 8 ? '…' : ''})।`
    );
  }
  if (opts.template && opts.values) {
    const missing = fieldsForTemplate(opts.template).filter((f) => f.required && !(opts.values?.[f.id] ?? '').trim());
    if (missing.length) {
      push(
        'missing',
        'warning',
        `Required details not provided: ${missing.map((m) => m.en).join('; ')}.`,
        `आवश्यक विवरण नहीं दिए गए: ${missing.map((m) => m.hi).join('; ')}।`
      );
    }
  }

  // 2. Legal language
  allLines.forEach((l, i) => {
    if (INFORMAL.some((re) => re.test(l))) {
      push('language', 'warning', `Informal / non-legal expression on line ${i + 1} — use formal language.`, `पंक्ति ${i + 1} पर अनौपचारिक भाषा — औपचारिक विधिक भाषा का प्रयोग करें।`, i + 1);
    }
    const words = l.split(/\s+/).filter(Boolean).length;
    if (words > 90) {
      push('language', 'info', `Line ${i + 1} has ${words} words — consider splitting into shorter paragraphs.`, `पंक्ति ${i + 1} में ${words} शब्द हैं — छोटे अनुच्छेदों में विभाजित करें।`, i + 1);
    }
    const letters = l.replace(/[^A-Za-z]/g, '');
    if (letters.length > 40 && letters === letters.toUpperCase() && !l.startsWith('#')) {
      push('language', 'info', `Line ${i + 1} is entirely in capitals — reserve capitals for titles.`, `पंक्ति ${i + 1} पूर्णतः बड़े अक्षरों में है — केवल शीर्षक हेतु प्रयोग करें।`, i + 1);
    }
  });

  // 3. Applicable law / repealed law
  REPEALED.forEach((r) => {
    if (r.re.test(text)) push('law', 'warning', r.en, r.hi);
  });
  if (opts.template && opts.template.laws.length === 0 && opts.template.kind !== 'agreement') {
    push(
      'law',
      'info',
      'This template has no statutory provision pre-filled — add only provisions you have verified on India Code.',
      'इस टेम्पलेट में कोई वैधानिक प्रावधान पूर्व-भरा नहीं है — केवल इंडिया कोड पर सत्यापित प्रावधान जोड़ें।'
    );
  }

  // 4. Section reference verification
  const sectionRefsFound: ReviewReport['sectionRefsFound'] = [];
  const seen = new Set<string>();
  let m: RegExpExecArray | null;
  SECTION_RE.lastIndex = 0;
  while ((m = SECTION_RE.exec(text))) {
    const num = normaliseNum(m[1] ?? m[2] ?? '');
    if (!num || seen.has(m[0])) continue;
    seen.add(m[0]);
    const base = num.replace(/\(.*\)/, '').split(' ')[0];
    const verified = VERIFIED_NUMBERS.has(num) || VERIFIED_NUMBERS.has(base);
    sectionRefsFound.push({ raw: m[0], verified });
  }
  const unverified = sectionRefsFound.filter((s) => !s.verified);
  if (unverified.length) {
    push(
      'section',
      'warning',
      `${unverified.length} provision reference(s) not in the VidhiSanhita verified library: ${unverified.map((u) => u.raw).slice(0, 6).join(', ')} — confirm the current text on indiacode.nic.in.`,
      `${unverified.length} प्रावधान संदर्भ विधिसंहिता सत्यापित सूची में नहीं: ${unverified.map((u) => u.raw).slice(0, 6).join(', ')} — indiacode.nic.in पर वर्तमान पाठ जाँचें।`
    );
  } else if (sectionRefsFound.length) {
    push('section', 'ok', `All ${sectionRefsFound.length} provision references match the verified library.`, `सभी ${sectionRefsFound.length} प्रावधान संदर्भ सत्यापित सूची से मेल खाते हैं।`);
  }
  if (!/indiacode|legislative\.gov|\.gov\.in|\.nic\.in/i.test(text) && sectionRefsFound.length) {
    push('section', 'info', 'Legal references have no official source link — keep source citations for verification.', 'विधिक संदर्भों के साथ आधिकारिक स्रोत लिंक नहीं है — सत्यापन हेतु स्रोत रखें।');
  }

  // 5. Date & name consistency
  const docDate = opts.docDate ? new Date(`${opts.docDate}T00:00:00Z`) : null;
  DATE_RE.lastIndex = 0;
  const dates: Date[] = [];
  while ((m = DATE_RE.exec(text))) {
    const d = parseDate(m);
    if (!d) {
      push('consistency', 'error', `Invalid date “${m[0]}”.`, `अमान्य तिथि “${m[0]}”।`);
      continue;
    }
    dates.push(d);
  }
  if (docDate && !Number.isNaN(docDate.getTime())) {
    const future = dates.filter((d) => d.getTime() > docDate.getTime() + 86400000);
    if (future.length) {
      push(
        'consistency',
        'warning',
        `${future.length} date(s) fall after the document date — check whether past events are dated correctly.`,
        `${future.length} तिथि(याँ) दस्तावेज़ तिथि के बाद की हैं — जाँचें कि पूर्व घटनाओं की तिथि सही है।`
      );
    }
  }
  if (opts.values) {
    const names = ['senderName', 'recipientName', 'petitionerName', 'respondentName', 'applicantName', 'deponentName', 'p1Name', 'p2Name']
      .map((k) => (opts.values?.[k] ?? '').trim())
      .filter((n) => n.length >= 4);
    const tokens = Array.from(new Set(text.match(/\b[A-Z][a-z]{3,}\b/g) ?? []));
    for (const name of names) {
      for (const part of name.split(/\s+/).filter((p) => p.length >= 4)) {
        const variants = tokens.filter((tk) => tk !== part && levenshtein(tk.toLowerCase(), part.toLowerCase()) === 1);
        if (variants.length) {
          push(
            'consistency',
            'warning',
            `Possible spelling inconsistency: “${part}” vs “${variants.join('”, “')}”.`,
            `संभावित वर्तनी असंगति: “${part}” बनाम “${variants.join('”, “')}”।`
          );
        }
      }
      if (!text.includes(name)) {
        push('consistency', 'info', `Party name “${name}” does not appear verbatim in the draft.`, `पक्षकार नाम “${name}” प्रारूप में यथावत नहीं है।`);
      }
    }
  }

  // 6. Contradictions — amounts & time-limits
  AMOUNT_RE.lastIndex = 0;
  const amounts = new Set<string>();
  while ((m = AMOUNT_RE.exec(text))) amounts.add(m[1].replace(/,/g, ''));
  if (opts.values?.amount && amounts.size > 1) {
    const declared = opts.values.amount.replace(/,/g, '');
    const others = Array.from(amounts).filter((a) => a !== declared);
    if (others.length) {
      push(
        'contradiction',
        'warning',
        `Different amounts appear in the draft (₹${Array.from(amounts).join(', ₹')}) — confirm they are intentional (principal / interest / total).`,
        `प्रारूप में भिन्न राशियाँ हैं (₹${Array.from(amounts).join(', ₹')}) — पुष्टि करें कि ये जानबूझकर हैं (मूलधन / ब्याज / कुल)।`
      );
    }
  }
  DAYS_RE.lastIndex = 0;
  const dayCounts = new Set<string>();
  while ((m = DAYS_RE.exec(text))) dayCounts.add(m[1] ?? m[2]);
  if (opts.template?.kind === 'notice' && dayCounts.size > 1) {
    push(
      'contradiction',
      'warning',
      `More than one compliance period is mentioned (${Array.from(dayCounts).join(' / ')} days) — keep one clear deadline.`,
      `एक से अधिक अनुपालन अवधि उल्लिखित है (${Array.from(dayCounts).join(' / ')} दिन) — एक स्पष्ट समय-सीमा रखें।`
    );
  }
  if (opts.template?.id === 'cheque-bounce-notice' && dayCounts.size && !dayCounts.has('15')) {
    push('contradiction', 'error', 'Sec. 138 NI Act gives the drawer 15 days to pay after receiving notice.', 'NI अधिनियम धारा 138 में नोटिस प्राप्ति के बाद भुगतान हेतु 15 दिन दिए जाते हैं।');
  }

  // 7. Formatting
  if (!blocks.some((b) => b.type === 'title' || b.type === 'heading')) {
    push('formatting', 'warning', 'No title / heading found.', 'कोई शीर्षक नहीं मिला।');
  }
  if (!/(Date|दिनांक|तिथि)\s*:/.test(text)) {
    push('formatting', 'warning', 'Date line (“Date:”) is missing.', 'दिनांक पंक्ति (“दिनांक:”) अनुपस्थित है।');
  }
  if (!/(Place|स्थान)\s*:/.test(text) && opts.template?.kind !== 'agreement') {
    push('formatting', 'info', 'Place line (“Place:”) is missing.', 'स्थान पंक्ति (“स्थान:”) अनुपस्थित है।');
  }
  if (!blocks.some((b) => b.type === 'right') && !/signature|हस्ताक्षर/i.test(text)) {
    push('formatting', 'warning', 'Signature block is missing.', 'हस्ताक्षर स्थान अनुपस्थित है।');
  }
  let expected = 1;
  let gapReported = false;
  blocks.forEach((b, i) => {
    if (b.type === 'title' || b.type === 'heading' || b.type === 'pagebreak') expected = 1;
    if (b.type === 'numbered') {
      if (b.n !== expected && !gapReported) {
        push('formatting', 'warning', `Paragraph numbering jumps at line ${i + 1} (expected ${expected}, found ${b.n}) — use “Auto-number”.`, `पंक्ति ${i + 1} पर अनुच्छेद क्रमांक टूटता है (अपेक्षित ${expected}, मिला ${b.n}) — “ऑटो-नंबर” का उपयोग करें।`, i + 1);
        gapReported = true;
      }
      expected = (b.n ?? expected) + 1;
    }
  });
  if (/\n{4,}/.test(text)) {
    push('formatting', 'info', 'Excessive blank lines — tidy spacing before printing.', 'अत्यधिक रिक्त पंक्तियाँ — प्रिंट से पहले स्पेसिंग ठीक करें।');
  }

  // Score
  const penalty = issues.reduce((acc, i) => acc + (i.severity === 'error' ? 15 : i.severity === 'warning' ? 7 : i.severity === 'info' ? 2 : 0), 0);
  const score = Math.max(0, Math.min(100, 100 - penalty));

  // Filing checklist
  const court = opts.courtId ? DRAFT_COURT_BY_ID[opts.courtId] : opts.template?.courts ? DRAFT_COURT_BY_ID[opts.template.courts[0]] : undefined;
  const checklistEn: string[] = [];
  const checklistHi: string[] = [];
  if (court) {
    checklistEn.push(...court.filingNotesEn);
    checklistHi.push(...court.filingNotesHi);
  }
  const t = opts.template;
  if (t?.kind === 'notice') {
    checklistEn.push('Send by Registered Post A.D. / Speed Post and keep postal receipts & tracking report', 'Keep an office copy and proof of delivery for future proceedings');
    checklistHi.push('पंजीकृत डाक ए.डी. / स्पीड पोस्ट से भेजें तथा डाक रसीद व ट्रैकिंग रिपोर्ट सुरक्षित रखें', 'भविष्य की कार्यवाही हेतु कार्यालय प्रति व प्रदाय प्रमाण रखें');
  }
  if (t?.kind === 'application') {
    checklistEn.push('Attach self-attested copies of ID & address proof', 'Obtain receiving / diary number or online acknowledgement');
    checklistHi.push('पहचान व पते के प्रमाण की स्व-सत्यापित प्रतियाँ संलग्न करें', 'प्राप्ति / डायरी संख्या या ऑनलाइन पावती प्राप्त करें');
  }
  if (t?.stamp) {
    checklistEn.push('Execute on stamp paper / e-stamp of the correct value (State Stamp Act)');
    checklistHi.push('सही मूल्य के स्टाम्प पेपर / ई-स्टाम्प पर निष्पादित करें (राज्य स्टाम्प अधिनियम)');
  }
  if (t?.registration) {
    checklistEn.push('Register at the Sub-Registrar office within 4 months of execution (Registration Act Sec. 23)');
    checklistHi.push('निष्पादन के 4 माह के भीतर उप-निबंधक कार्यालय में पंजीकरण कराएँ (रजिस्ट्रीकरण अधिनियम धारा 23)');
  }
  if (t?.notary || t?.kind === 'affidavit') {
    checklistEn.push('Sign before a Notary / Oath Commissioner with original ID');
    checklistHi.push('मूल पहचान पत्र सहित नोटरी / शपथ आयुक्त के समक्ष हस्ताक्षर करें');
  }
  if (t?.portal) {
    checklistEn.push(`File / track online: ${t.portal.label} (${t.portal.url})`);
    checklistHi.push(`ऑनलाइन दाखिल / ट्रैक करें: ${t.portal.label} (${t.portal.url})`);
  }
  checklistEn.push('Get the final draft reviewed by a qualified advocate before filing or sending');
  checklistHi.push('दाखिल करने या भेजने से पहले अंतिम प्रारूप की योग्य अधिवक्ता से समीक्षा कराएँ');

  return { score, issues, checklistEn, checklistHi, sectionRefsFound };
}
