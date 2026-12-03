import { CLAUSE_BY_ID } from '../data/draftStudio/clauses';
import { DRAFT_COURT_BY_ID } from '../data/draftStudio/courts';
import { LAW_REF_BY_KEY, LawRef, formatLawRef } from '../data/draftStudio/lawRefs';
import { DraftField, DraftTemplate } from '../data/draftStudio/templates';

/**
 * VidhiDraft Composer — turns a declarative template + user values into a structured
 * document expressed in a tiny line-based markup that the editor, preview, PDF & DOCX
 * exporters all share:
 *
 *   # TITLE            centred bold heading
 *   ^ text             centred line
 *   ## Heading         bold section heading (paragraph numbering restarts after it)
 *   1. text            numbered paragraph (auto-renumbered)
 *   > text             right-aligned line (signature blocks)
 *   ---                page break
 *   (blank line)       spacer
 *   anything else      normal paragraph
 */

export type DraftLang = 'en' | 'hi';
export type DraftValues = Record<string, string>;

export const PLACEHOLDER = '[__________]';

const f = (id: string, en: string, hi: string, type: DraftField['type'] = 'text', required = false): DraftField => ({
  id,
  en,
  hi,
  type,
  required,
});

const COMMON = {
  place: f('place', 'Place', 'स्थान', 'text', true),
  date: f('date', 'Date of document', 'दस्तावेज़ की तिथि', 'date', true),
  advocateName: f('advocateName', 'Advocate name (optional)', 'अधिवक्ता का नाम (वैकल्पिक)'),
  subject: f('subject', 'Subject / nature of matter', 'विषय / मामले की प्रकृति', 'text', true),
  facts: f('facts', 'Facts (one paragraph per line)', 'तथ्य (प्रत्येक पंक्ति एक अनुच्छेद)', 'textarea', true),
};

export function fieldsForTemplate(t: DraftTemplate): DraftField[] {
  const pl = t.parties?.p ?? ['Petitioner / Applicant', 'याची / प्रार्थी'];
  const rl = t.parties?.r ?? ['Respondent / Opposite Party', 'प्रतिवादी / विपक्षी'];
  let base: DraftField[] = [];
  switch (t.kind) {
    case 'notice':
      base = [
        f('senderName', 'Sender (your client / you)', 'प्रेषक (आप / मुवक्किल)', 'text', true),
        f('senderAddress', 'Sender address', 'प्रेषक का पता', 'textarea', true),
        f('recipientName', 'Addressee (noticee)', 'प्राप्तकर्ता (नोटिसी)', 'text', true),
        f('recipientAddress', 'Addressee address', 'प्राप्तकर्ता का पता', 'textarea', true),
        COMMON.subject,
        f('eventDate', 'Key date (transaction / incident)', 'मुख्य तिथि (लेन-देन / घटना)', 'date'),
        COMMON.facts,
        COMMON.advocateName,
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'pleading':
      base = [
        f('petitionerName', `${pl[0]} — name`, `${pl[1]} — नाम`, 'text', true),
        f('petitionerAddress', `${pl[0]} — address / particulars`, `${pl[1]} — पता / विवरण`, 'textarea', true),
        f('respondentName', `${rl[0]} — name`, `${rl[1]} — नाम`, 'text', true),
        f('respondentAddress', `${rl[0]} — address / particulars`, `${rl[1]} — पता / विवरण`, 'textarea', true),
        f('caseNo', 'Case no. (if already filed)', 'वाद संख्या (यदि दाखिल)'),
        COMMON.subject,
        f('causeDate', 'Date of cause of action / impugned order', 'वाद कारण / आक्षेपित आदेश की तिथि', 'date'),
        COMMON.facts,
        f('grounds', 'Grounds (one per line)', 'आधार (प्रत्येक पंक्ति एक)', 'textarea'),
        COMMON.advocateName,
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'authority':
      base = [
        f('petitionerName', `${pl[0]} — name (executant)`, `${pl[1]} — नाम (निष्पादक)`, 'text', true),
        f('respondentName', `${rl[0]} — name`, `${rl[1]} — नाम`, 'text', true),
        f('caseNo', 'Case no.', 'वाद संख्या'),
        f('advocateName', 'Advocate name & enrolment no.', 'अधिवक्ता का नाम व नामांकन संख्या', 'text', true),
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'application':
      base = [
        f('officer', 'Addressed to (officer / authority)', 'सेवा में (अधिकारी / प्राधिकारी)', 'text', true),
        f('officeAddress', 'Office address / district', 'कार्यालय पता / जनपद'),
        f('applicantName', 'Applicant name', 'प्रार्थी का नाम', 'text', true),
        f('applicantAddress', 'Applicant address', 'प्रार्थी का पता', 'textarea', true),
        f('mobile', 'Mobile / e-mail', 'मोबाइल / ई-मेल'),
        COMMON.subject,
        COMMON.facts,
        f('enclosures', 'Enclosures (one per line)', 'संलग्नक (प्रत्येक पंक्ति एक)', 'textarea'),
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'affidavit':
      base = [
        ...(t.courts
          ? [
              f('petitionerName', `${pl[0]} — name`, `${pl[1]} — नाम`, 'text', true),
              f('respondentName', `${rl[0]} — name`, `${rl[1]} — नाम`, 'text', true),
              f('caseNo', 'Case no.', 'वाद संख्या'),
            ]
          : []),
        f('deponentName', 'Deponent name', 'शपथकर्ता का नाम', 'text', true),
        f('relation', 'S/o, D/o, W/o (name)', 'पुत्र/पुत्री/पत्नी (नाम)', 'text', true),
        f('age', 'Age (years)', 'आयु (वर्ष)', 'number', true),
        f('deponentAddress', 'Deponent address', 'शपथकर्ता का पता', 'textarea', true),
        f('purpose', 'Purpose of affidavit', 'शपथपत्र का प्रयोजन'),
        f('facts', 'Statements (one per line)', 'कथन (प्रत्येक पंक्ति एक)', 'textarea', true),
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'agreement':
      base = [
        f('p1Name', t.singleParty ? 'Business / owner name' : 'First Party — name', t.singleParty ? 'व्यवसाय / स्वामी का नाम' : 'प्रथम पक्ष — नाम', 'text', true),
        f('p1Address', t.singleParty ? 'Registered address / website' : 'First Party — address', t.singleParty ? 'पंजीकृत पता / वेबसाइट' : 'प्रथम पक्ष — पता', 'textarea', true),
        ...(t.singleParty
          ? []
          : [
              f('p2Name', 'Second Party — name', 'द्वितीय पक्ष — नाम', 'text', true),
              f('p2Address', 'Second Party — address', 'द्वितीय पक्ष — पता', 'textarea', true),
            ]),
        f('effectiveDate', 'Effective / execution date', 'प्रभावी / निष्पादन तिथि', 'date', true),
        f('amount', 'Consideration / rent / fee (₹)', 'प्रतिफल / किराया / शुल्क (₹)', 'number'),
        f('term', 'Term / duration (e.g. 11 months)', 'अवधि (जैसे 11 माह)'),
        ...(t.category === 'property' || t.category === 'family'
          ? [f('property', 'Property description (address, area, khasra)', 'संपत्ति विवरण (पता, क्षेत्रफल, खसरा)', 'textarea', true)]
          : []),
        f('city', 'Jurisdiction city', 'क्षेत्राधिकार नगर', 'text', true),
        f('facts', 'Background / recitals (one per line)', 'पृष्ठभूमि / प्रस्तावना (प्रत्येक पंक्ति एक)', 'textarea'),
        f('extraTerms', 'Additional terms (one per line)', 'अतिरिक्त शर्तें (प्रत्येक पंक्ति एक)', 'textarea'),
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'resolution':
      base = [
        f('companyName', 'Company name', 'कंपनी का नाम', 'text', true),
        f('cin', 'CIN', 'CIN'),
        f('meetingDate', 'Board meeting date', 'बोर्ड बैठक तिथि', 'date', true),
        COMMON.subject,
        f('facts', 'Resolution text (one resolution per line)', 'संकल्प पाठ (प्रत्येक पंक्ति एक संकल्प)', 'textarea', true),
        f('directorName', 'Signing director & DIN', 'हस्ताक्षरकर्ता निदेशक व DIN', 'text', true),
        COMMON.place,
        COMMON.date,
      ];
      break;
    case 'checklist':
      base = [
        f('subject', 'Property / matter', 'संपत्ति / मामला', 'text', true),
        f('facts', 'Notes (one per line)', 'टिप्पणियाँ (प्रत्येक पंक्ति एक)', 'textarea'),
        COMMON.place,
        COMMON.date,
      ];
      break;
  }
  const extra = t.extraFields ?? [];
  const ids = new Set(extra.map((e) => e.id));
  // Template-specific fields are inserted just before "facts" so the form reads naturally.
  const result: DraftField[] = [];
  for (const fld of base) {
    if (ids.has(fld.id)) continue;
    if (fld.id === 'facts') result.push(...extra);
    result.push(fld);
  }
  if (!base.some((b) => b.id === 'facts')) result.push(...extra);
  return result;
}

export function defaultValues(t: DraftTemplate, lang: DraftLang): DraftValues {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const v: DraftValues = { date: today };
  if (t.officer) v.officer = lang === 'hi' ? t.officer[1] : t.officer[0];
  if (t.kind === 'agreement') v.effectiveDate = today;
  if (t.kind === 'resolution') v.meetingDate = today;
  return v;
}

// ───────────────────────── helpers ─────────────────────────

function isNumeric(s: string): boolean {
  return /^\d+(\.\d+)?$/.test(s.trim());
}

export function formatIndianNumber(raw: string): string {
  if (!isNumeric(raw)) return raw;
  const n = Number(raw);
  return n.toLocaleString('en-IN', { maximumFractionDigits: 2 });
}

export function formatDisplayDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  return m ? `${m[3]}-${m[2]}-${m[1]}` : iso;
}

function val(values: DraftValues, key: string): string {
  const raw = (values[key] ?? '').trim();
  if (!raw) return PLACEHOLDER;
  if (/date|Dob$|^date$/i.test(key)) return formatDisplayDate(raw);
  if (key === 'amount' || key === 'valuation') return formatIndianNumber(raw);
  return raw.replace(/\s*\n\s*/g, ', ');
}

const CLAUSE_KEY_MAP: Record<string, string> = {
  p1: 'p1Name',
  p2: 'p2Name',
  date: 'effectiveDate',
};

export function interpolate(text: string, values: DraftValues): string {
  return text.replace(/\{\{(\w+)\}\}/g, (_, k: string) => val(values, CLAUSE_KEY_MAP[k] ?? k));
}

function lines(raw: string | undefined): string[] {
  return (raw ?? '')
    .split(/\n+/)
    .map((l) => l.trim().replace(/^\d+[.)]\s*/, ''))
    .filter(Boolean);
}

function thatPrefix(line: string, lang: DraftLang): string {
  if (lang === 'hi') return /^यह कि/.test(line) ? line : `यह कि ${line}`;
  return /^that\b/i.test(line) ? line.replace(/^that/i, 'That') : `That ${line.charAt(0).toLowerCase()}${line.slice(1)}`;
}

function becausePrefix(line: string, lang: DraftLang): string {
  if (lang === 'hi') return /^क्योंकि/.test(line) ? line : `क्योंकि ${line}`;
  return /^because\b/i.test(line) ? line : `Because ${line.charAt(0).toLowerCase()}${line.slice(1)}`;
}

function lawLines(refs: LawRef[], lang: DraftLang): string[] {
  return refs.map(
    (r, i) =>
      `${i + 1}. ${formatLawRef(r, lang)} [${lang === 'hi' ? 'आधिकारिक स्रोत' : 'Official source'}: ${r.sourceLabel} — ${r.sourceUrl}]`
  );
}

export function resolveLawRefs(t: DraftTemplate): LawRef[] {
  return t.laws.map((k) => LAW_REF_BY_KEY[k]).filter((r): r is LawRef => Boolean(r));
}

const S = {
  en: {
    legalNotice: 'LEGAL NOTICE',
    byPost: 'BY REGISTERED POST A.D. / SPEED POST / E-MAIL',
    from: 'From:',
    to: 'To,',
    subject: 'Subject',
    sirMadam: 'Sir / Madam,',
    onBehalf: (adv: string, client: string) =>
      `Under instructions from and on behalf of my client, ${client}, I, ${adv}, Advocate, hereby serve upon you the following legal notice:`,
    selfNotice: (sender: string) => `I, ${sender}, hereby serve upon you the following notice:`,
    facts: 'Facts',
    law: 'Relevant Legal Provisions',
    demand: 'Demand',
    timeLimit: 'Time Limit for Compliance / Reply',
    within: (d: number, self = false) =>
      `You are hereby called upon to comply with the above demand / reply within ${d} days of receipt of this notice, failing which ${self ? 'I' : 'my client'} shall be constrained to initiate appropriate legal proceedings against you at your risk as to costs and consequences.`,
    copyKept: 'A copy of this notice has been retained for record and further action.',
    signature: '(Signature)',
    advocate: 'Advocate',
    placeDate: (p: string, d: string) => [`Place: ${p}`, `Date: ${d}`],
    caseNo: (n: string) => `Case No. ${n} of ${new Date().getFullYear()}`,
    inMatter: 'IN THE MATTER OF:',
    versus: 'VERSUS',
    submits: (who: string) => `The ${who} most respectfully submits as under:`,
    grounds: 'Grounds',
    prayer: 'Prayer',
    prayIntro: 'It is, therefore, most respectfully prayed that this Hon’ble Court may graciously be pleased to:',
    everPray: (who: string) => `And for this act of kindness, the ${who} shall, as in duty bound, ever pray.`,
    through: (adv: string) => `Through: ${adv}, Advocate`,
    verification: 'Verification',
    verify: (name: string, who: string, n: number, place: string, date: string) =>
      `I, ${name}, the ${who} above-named, do hereby verify that the contents of paragraphs 1 to ${n} above are true and correct to my personal knowledge and belief, that no part of it is false and nothing material has been concealed therefrom. Verified at ${place} on ${date}.`,
    vakalat: 'VAKALATNAMA',
    accepted: 'Accepted',
    executant: 'Executant',
    respectfully: (name: string, addr: string) => `I, ${name}, resident of ${addr}, respectfully submit as follows:`,
    request: 'Request',
    relevantLaw: 'Relevant Law',
    enclosures: 'Enclosures',
    faithfully: 'Yours faithfully,',
    mobile: (m: string) => `Mobile / E-mail: ${m}`,
    affidavit: 'AFFIDAVIT',
    purpose: (p: string) => `(For the purpose of: ${p})`,
    affirm: (name: string, rel: string, age: string, addr: string) =>
      `I, ${name}, ${rel}, aged about ${age} years, resident of ${addr}, do hereby solemnly affirm and declare on oath as under:`,
    deponent: 'DEPONENT',
    affVerify: (place: string, date: string) =>
      `Verified at ${place} on ${date} that the contents of paragraphs above are true and correct to my knowledge and belief, no part of it is false and nothing material has been concealed therefrom.`,
    attest: '(Attested by Notary Public / Oath Commissioner — seal & registration no.)',
    madeAt: (title: string, place: string, date: string) =>
      `This ${title} is made and executed at ${place} on ${date}`,
    between: 'BETWEEN',
    and: 'AND',
    firstParty: 'hereinafter referred to as the “First Party” (which expression shall include its heirs, successors, legal representatives and permitted assigns)',
    secondParty: 'hereinafter referred to as the “Second Party” (which expression shall include its heirs, successors, legal representatives and permitted assigns)',
    recitals: 'Recitals',
    whereas: 'WHEREAS',
    defaultRecital: 'the Parties wish to record the terms and conditions agreed between them in writing.',
    nowTherefore: 'NOW, THEREFORE, the Parties agree as follows:',
    terms: 'Terms & Conditions',
    witness: 'IN WITNESS WHEREOF, the Parties have signed this document on the date and place first above written, in the presence of the following witnesses.',
    witnesses: 'Witnesses',
    witnessLine: (i: number) => `${i}. Name, address & signature: ${PLACEHOLDER}`,
    p1Sign: 'FIRST PARTY',
    p2Sign: 'SECOND PARTY',
    statutory: 'Statutory References',
    stampNote: 'Stamp & Registration Note',
    stampText: 'To be executed on non-judicial / e-stamp paper of the value prescribed by the applicable State Stamp Act (verify on the State IGRS / SHCIL e-stamp portal).',
    regText: 'Registration is compulsory under Sec. 17 of the Registration Act, 1908 — present before the Sub-Registrar within 4 months of execution.',
    notaryText: 'Attestation by a Notary (Notaries Act, 1952) is recommended for evidentiary value.',
    tncIntro: (name: string) =>
      `These Terms & Conditions (“Terms”) govern the use of the products, website and services offered by ${name}. By using the services, the user agrees to these Terms.`,
    resolutionTitle: (c: string, cin: string, d: string, p: string) =>
      `CERTIFIED TRUE COPY OF THE RESOLUTION PASSED AT THE MEETING OF THE BOARD OF DIRECTORS OF ${c} (CIN: ${cin}) HELD ON ${d} AT ${p}`,
    resolved: 'RESOLVED THAT',
    resolvedFurther: 'RESOLVED FURTHER THAT',
    forCompany: (c: string) => `For ${c}`,
    director: 'Director',
    checklist: 'Checklist',
    notes: 'Notes',
    disclaimer:
      'Draft prepared with VidhiSanhita VidhiDraft for general guidance only — not legal advice and not guaranteed court-ready. Get it reviewed by a qualified advocate before use.',
  },
  hi: {
    legalNotice: 'विधिक नोटिस',
    byPost: 'पंजीकृत डाक ए.डी. / स्पीड पोस्ट / ई-मेल द्वारा',
    from: 'प्रेषक:',
    to: 'सेवा में,',
    subject: 'विषय',
    sirMadam: 'महोदय / महोदया,',
    onBehalf: (adv: string, client: string) =>
      `मेरे मुवक्किल ${client} के निर्देशानुसार एवं उनकी ओर से, मैं ${adv}, अधिवक्ता, आपको निम्नलिखित विधिक नोटिस तामील करता/करती हूँ:`,
    selfNotice: (sender: string) => `मैं, ${sender}, आपको निम्नलिखित नोटिस तामील करता/करती हूँ:`,
    facts: 'तथ्य',
    law: 'संबंधित विधिक प्रावधान',
    demand: 'मांग',
    timeLimit: 'अनुपालन / उत्तर की समय-सीमा',
    within: (d: number, self = false) =>
      `आपको निर्देशित किया जाता है कि इस नोटिस की प्राप्ति के ${d} दिन के भीतर उपरोक्त मांग का पालन करें / उत्तर दें, अन्यथा ${self ? 'मैं' : 'मेरे मुवक्किल'} आपके जोखिम, व्यय एवं परिणाम पर आपके विरुद्ध उचित विधिक कार्यवाही करने हेतु बाध्य होंगे।`,
    copyKept: 'इस नोटिस की एक प्रति अभिलेख एवं आगे की कार्यवाही हेतु सुरक्षित रखी गई है।',
    signature: '(हस्ताक्षर)',
    advocate: 'अधिवक्ता',
    placeDate: (p: string, d: string) => [`स्थान: ${p}`, `दिनांक: ${d}`],
    caseNo: (n: string) => `वाद संख्या ${n} वर्ष ${new Date().getFullYear()}`,
    inMatter: 'मामला:',
    versus: 'बनाम',
    submits: (who: string) => `${who} की ओर से सविनय निवेदन है कि:`,
    grounds: 'आधार',
    prayer: 'प्रार्थना',
    prayIntro: 'अतः माननीय न्यायालय से सविनय प्रार्थना है कि कृपया:',
    everPray: (who: string) => `इस कृपा हेतु ${who} सदैव आभारी रहेगा।`,
    through: (adv: string) => `द्वारा: ${adv}, अधिवक्ता`,
    verification: 'सत्यापन',
    verify: (name: string, who: string, n: number, place: string, date: string) =>
      `मैं, ${name}, उपरोक्त ${who}, सत्यापित करता/करती हूँ कि उपरोक्त अनुच्छेद 1 से ${n} तक के कथन मेरी व्यक्तिगत जानकारी एवं विश्वास में सत्य एवं सही हैं, इसका कोई भाग असत्य नहीं है तथा कोई तथ्य छिपाया नहीं गया है। सत्यापित स्थान ${place}, दिनांक ${date}।`,
    vakalat: 'वकालतनामा',
    accepted: 'स्वीकृत',
    executant: 'निष्पादक',
    respectfully: (name: string, addr: string) => `मैं, ${name}, निवासी ${addr}, सविनय निवेदन करता/करती हूँ कि:`,
    request: 'अनुरोध',
    relevantLaw: 'संबंधित विधि',
    enclosures: 'संलग्नक',
    faithfully: 'भवदीय / भवदीया,',
    mobile: (m: string) => `मोबाइल / ई-मेल: ${m}`,
    affidavit: 'शपथपत्र',
    purpose: (p: string) => `(प्रयोजन: ${p})`,
    affirm: (name: string, rel: string, age: string, addr: string) =>
      `मैं, ${name}, ${rel}, आयु लगभग ${age} वर्ष, निवासी ${addr}, शपथपूर्वक निम्नलिखित कथन करता/करती हूँ:`,
    deponent: 'शपथकर्ता',
    affVerify: (place: string, date: string) =>
      `सत्यापित स्थान ${place}, दिनांक ${date} — उपरोक्त अनुच्छेदों के कथन मेरी जानकारी एवं विश्वास में सत्य एवं सही हैं, कोई भाग असत्य नहीं है तथा कोई तथ्य छिपाया नहीं गया है।`,
    attest: '(नोटरी पब्लिक / शपथ आयुक्त द्वारा सत्यापित — मुहर व पंजीकरण संख्या)',
    madeAt: (title: string, place: string, date: string) => `यह ${title} आज दिनांक ${date} को ${place} में निष्पादित किया गया`,
    between: 'मध्य',
    and: 'एवं',
    firstParty: 'जिन्हें आगे “प्रथम पक्ष” कहा जाएगा (जिसमें उनके उत्तराधिकारी, विधिक प्रतिनिधि एवं अनुमत समनुदेशिती सम्मिलित हैं)',
    secondParty: 'जिन्हें आगे “द्वितीय पक्ष” कहा जाएगा (जिसमें उनके उत्तराधिकारी, विधिक प्रतिनिधि एवं अनुमत समनुदेशिती सम्मिलित हैं)',
    recitals: 'प्रस्तावना',
    whereas: 'जबकि',
    defaultRecital: 'पक्षकार अपने मध्य सहमत नियम एवं शर्तों को लिखित रूप में अभिलिखित करना चाहते हैं।',
    nowTherefore: 'अतः अब पक्षकार निम्नलिखित पर सहमत हैं:',
    terms: 'नियम एवं शर्तें',
    witness: 'जिसके साक्ष्य में पक्षकारों ने ऊपर लिखित तिथि एवं स्थान पर निम्नलिखित साक्षियों की उपस्थिति में हस्ताक्षर किए।',
    witnesses: 'साक्षी',
    witnessLine: (i: number) => `${i}. नाम, पता एवं हस्ताक्षर: ${PLACEHOLDER}`,
    p1Sign: 'प्रथम पक्ष',
    p2Sign: 'द्वितीय पक्ष',
    statutory: 'वैधानिक संदर्भ',
    stampNote: 'स्टाम्प एवं पंजीकरण टिप्पणी',
    stampText: 'लागू राज्य स्टाम्प अधिनियम द्वारा निर्धारित मूल्य के गैर-न्यायिक / ई-स्टाम्प पेपर पर निष्पादित करें (राज्य IGRS / SHCIL ई-स्टाम्प पोर्टल पर जाँचें)।',
    regText: 'रजिस्ट्रीकरण अधिनियम, 1908 की धारा 17 के अंतर्गत पंजीकरण अनिवार्य — निष्पादन के 4 माह के भीतर उप-निबंधक के समक्ष प्रस्तुत करें।',
    notaryText: 'साक्ष्यिक मूल्य हेतु नोटरी (नोटरी अधिनियम, 1952) द्वारा सत्यापन अनुशंसित है।',
    tncIntro: (name: string) =>
      `ये नियम एवं शर्तें (“शर्तें”) ${name} द्वारा प्रदत्त उत्पादों, वेबसाइट एवं सेवाओं के उपयोग को शासित करती हैं। सेवाओं का उपयोग करके उपयोगकर्ता इन शर्तों से सहमत होता है।`,
    resolutionTitle: (c: string, cin: string, d: string, p: string) =>
      `${c} (CIN: ${cin}) के निदेशक मंडल की दिनांक ${d} को ${p} में आयोजित बैठक में पारित संकल्प की प्रमाणित सत्य प्रति`,
    resolved: 'संकल्प किया गया कि',
    resolvedFurther: 'आगे संकल्प किया गया कि',
    forCompany: (c: string) => `कृते ${c}`,
    director: 'निदेशक',
    checklist: 'जाँच-सूची',
    notes: 'टिप्पणियाँ',
    disclaimer:
      'यह प्रारूप विधिसंहिता VidhiDraft द्वारा केवल सामान्य मार्गदर्शन हेतु तैयार किया गया है — यह विधिक सलाह नहीं है और न्यायालय में दाखिल करने योग्य होने की गारंटी नहीं है। उपयोग से पहले योग्य अधिवक्ता से समीक्षा कराएँ।',
  },
};

export interface ComposeOptions {
  lang: DraftLang;
  courtId?: string;
}

/** Build the full draft text (markup) for a template. Deterministic & offline. */
export function composeDraft(t: DraftTemplate, values: DraftValues, opts: ComposeOptions): string {
  const { lang } = opts;
  const s = S[lang];
  const v = (k: string) => val(values, k);
  const title = lang === 'hi' ? t.hi : t.en;
  const refs = resolveLawRefs(t);
  const body = (lang === 'hi' ? t.bodyHi : t.bodyEn) ?? [];
  const prayers = ((lang === 'hi' ? t.prayerHi : t.prayerEn) ?? []).map((p) => interpolate(p, values));
  const out: string[] = [];
  const court = opts.courtId ? DRAFT_COURT_BY_ID[opts.courtId] : t.courts ? DRAFT_COURT_BY_ID[t.courts[0]] : undefined;
  const pl = t.parties?.p ?? ['Petitioner', 'याची'];
  const rl = t.parties?.r ?? ['Respondent', 'प्रतिवादी'];
  const pLabel = lang === 'hi' ? pl[1] : pl[0];
  const rLabel = lang === 'hi' ? rl[1] : rl[0];
  const filerIsR = t.filer === 'r';
  const filerName = filerIsR ? v('respondentName') : v('petitionerName');
  const filerLabel = filerIsR ? rLabel : pLabel;

  const courtHeader = () => {
    if (!court) return;
    out.push(`# ${lang === 'hi' ? court.headingHi : court.headingEn}`);
    out.push(`^ ${s.caseNo((values.caseNo ?? '').trim() || '______')}`);
    out.push('');
    out.push(`^ ${s.inMatter}`);
    out.push(`${v('petitionerName')}${t.kind === 'pleading' ? `, ${v('petitionerAddress')}` : ''}`);
    out.push(`> … ${pLabel}`);
    out.push(`^ ${s.versus}`);
    out.push(`${v('respondentName')}${t.kind === 'pleading' ? `, ${v('respondentAddress')}` : ''}`);
    out.push(`> … ${rLabel}`);
    out.push('');
  };

  const signatureRight = (name: string, extra: string[] = []) => {
    out.push('');
    out.push(`> ${s.signature}`);
    out.push(`> ${name}`);
    extra.forEach((e) => out.push(`> ${e}`));
  };

  const placeDate = () => {
    out.push('');
    s.placeDate(v('place'), v('date')).forEach((l) => out.push(l));
  };

  const statutory = (heading: string) => {
    if (!refs.length) return;
    out.push(`## ${heading}`);
    lawLines(refs, lang).forEach((l) => out.push(l));
  };

  switch (t.kind) {
    case 'notice': {
      s.placeDate(v('place'), v('date')).forEach((l) => out.push(`> ${l}`));
      out.push(`# ${s.legalNotice}`);
      out.push(`^ ${title}`);
      out.push(`^ ${s.byPost}`);
      out.push('');
      out.push(s.from);
      const adv = (values.advocateName ?? '').trim();
      out.push(adv ? `${adv}, ${s.advocate} — ${lang === 'hi' ? 'की ओर से' : 'for'} ${v('senderName')}` : v('senderName'));
      out.push(v('senderAddress'));
      out.push('');
      out.push(s.to);
      out.push(v('recipientName'));
      out.push(v('recipientAddress'));
      out.push('');
      out.push(`## ${s.subject}: ${v('subject')}`);
      out.push(s.sirMadam);
      out.push(adv ? s.onBehalf(adv, v('senderName')) : s.selfNotice(v('senderName')));
      out.push(`## ${s.facts}`);
      let n = 0;
      for (const l of lines(values.facts)) out.push(`${++n}. ${thatPrefix(l, lang)}`);
      for (const b of body) out.push(`${++n}. ${interpolate(b, values)}`);
      if (n === 0) out.push(`1. ${thatPrefix(PLACEHOLDER, lang)}`);
      statutory(s.law);
      if (prayers.length) {
        out.push(`## ${s.demand}`);
        prayers.forEach((p, i) => out.push(`${i + 1}. ${p}`));
      }
      if (t.replyDays) {
        out.push(`## ${s.timeLimit}`);
        out.push(s.within(t.replyDays, !adv));
      }
      out.push(s.copyKept);
      signatureRight(adv || v('senderName'), adv ? [s.advocate] : []);
      break;
    }

    case 'pleading': {
      courtHeader();
      out.push(`## ${title.toUpperCase()}`);
      out.push(`^ ${v('subject')}`);
      out.push(s.submits(filerLabel));
      out.push(`## ${s.facts}`);
      let n = 0;
      for (const l of lines(values.facts)) out.push(`${++n}. ${thatPrefix(l, lang)}`);
      for (const b of body) out.push(`${++n}. ${interpolate(b, values)}`);
      if (n === 0) out.push(`${++n}. ${thatPrefix(PLACEHOLDER, lang)}`);
      const grounds = lines(values.grounds);
      if (grounds.length) {
        out.push(`## ${s.grounds}`);
        grounds.forEach((g, i) => out.push(`${i + 1}. ${becausePrefix(g, lang)}`));
      }
      statutory(s.law);
      if (prayers.length) {
        out.push(`## ${s.prayer}`);
        out.push(s.prayIntro);
        prayers.forEach((p, i) => out.push(`${i + 1}. ${p}`));
        out.push(s.everPray(filerLabel));
      }
      const adv = (values.advocateName ?? '').trim();
      signatureRight(filerName, [filerLabel, ...(adv ? [s.through(adv)] : [])]);
      placeDate();
      out.push(`## ${s.verification}`);
      out.push(s.verify(filerName, filerLabel, n, v('place'), v('date')));
      signatureRight(filerName, [filerLabel]);
      break;
    }

    case 'authority': {
      courtHeader();
      out.push(`## ${s.vakalat}`);
      body.forEach((b) => out.push(interpolate(b, values)));
      statutory(s.statutory);
      placeDate();
      out.push('');
      out.push(`> ${s.signature} ${s.executant}: ${v('petitionerName')}`);
      out.push(`> ${s.accepted}: ${v('advocateName')}, ${s.advocate}`);
      break;
    }

    case 'application': {
      out.push(s.to);
      out.push(v('officer'));
      if ((values.officeAddress ?? '').trim()) out.push(v('officeAddress'));
      out.push('');
      out.push(`## ${s.subject}: ${v('subject')}`);
      out.push(s.sirMadam);
      out.push(s.respectfully(v('applicantName'), v('applicantAddress')));
      let n = 0;
      for (const b of body) out.push(`${++n}. ${interpolate(b, values)}`);
      for (const l of lines(values.facts)) out.push(`${++n}. ${l}`);
      if (n === 0) out.push(`1. ${PLACEHOLDER}`);
      statutory(s.relevantLaw);
      if (prayers.length) {
        out.push(`## ${s.request}`);
        prayers.forEach((p, i) => out.push(`${i + 1}. ${p}`));
      }
      const enc = lines(values.enclosures);
      if (enc.length) {
        out.push(`## ${s.enclosures}`);
        enc.forEach((e, i) => out.push(`${i + 1}. ${e}`));
      }
      out.push('');
      out.push(`> ${s.faithfully}`);
      out.push(`> ${s.signature}`);
      out.push(`> ${v('applicantName')}`);
      out.push(`> ${v('applicantAddress')}`);
      if ((values.mobile ?? '').trim()) out.push(`> ${s.mobile(v('mobile'))}`);
      placeDate();
      break;
    }

    case 'affidavit': {
      if (t.courts) courtHeader();
      out.push(`# ${s.affidavit}`);
      if (t.id !== 'affidavit-general') out.push(`^ ${title}`);
      if ((values.purpose ?? '').trim()) out.push(`^ ${s.purpose(v('purpose'))}`);
      out.push(s.affirm(v('deponentName'), v('relation'), v('age'), v('deponentAddress')));
      let n = 0;
      for (const b of body) out.push(`${++n}. ${interpolate(b, values)}`);
      for (const l of lines(values.facts)) out.push(`${++n}. ${thatPrefix(l, lang)}`);
      if (n === 0) out.push(`1. ${thatPrefix(PLACEHOLDER, lang)}`);
      out.push('');
      out.push(`> ${s.deponent}`);
      out.push(`## ${s.verification}`);
      out.push(s.affVerify(v('place'), v('date')));
      out.push('');
      out.push(`> ${s.deponent}`);
      out.push(`^ ${s.attest}`);
      statutory(s.statutory);
      break;
    }

    case 'agreement': {
      out.push(`# ${title.toUpperCase()}`);
      if (t.id === 'will') {
        out.push(`${v('p1Name')}, ${v('p1Address')} — ${lang === 'hi' ? 'वसीयतकर्ता' : 'Testator'}`);
        out.push(`${lang === 'hi' ? 'लाभार्थी / निष्पादक' : 'Beneficiary / Executor'}: ${v('p2Name')}, ${v('p2Address')}`);
      } else if (t.singleParty) {
        out.push(s.tncIntro(`${v('p1Name')} (${v('p1Address')})`));
      } else {
        out.push(`${s.madeAt(title, v('place'), v('effectiveDate'))}:`);
        out.push(`## ${s.between}`);
        out.push(`${v('p1Name')}, ${v('p1Address')}, ${s.firstParty};`);
        out.push(`## ${s.and}`);
        out.push(`${v('p2Name')}, ${v('p2Address')}, ${s.secondParty}.`);
        out.push(`## ${s.recitals}`);
        const rec = lines(values.facts);
        (rec.length ? rec : [s.defaultRecital]).forEach((r) => out.push(`${s.whereas} ${r}`));
        out.push(s.nowTherefore);
      }
      out.push(`## ${s.terms}`);
      let n = 0;
      for (const cid of t.clauses ?? []) {
        const c = CLAUSE_BY_ID[cid];
        if (!c) continue;
        out.push(`${++n}. ${lang === 'hi' ? c.titleHi : c.titleEn}: ${interpolate(lang === 'hi' ? c.textHi : c.textEn, values)}`);
      }
      for (const b of body) out.push(`${++n}. ${interpolate(b, values)}`);
      for (const extra of lines(values.extraTerms)) out.push(`${++n}. ${extra}`);
      if (t.id === 'will') {
        placeDate();
        out.push('');
        out.push(`> ${s.signature} ${lang === 'hi' ? 'वसीयतकर्ता' : 'TESTATOR'}: ${v('p1Name')}`);
        out.push(`## ${s.witnesses}`);
        out.push(lang === 'hi' ? 'हम प्रमाणित करते हैं कि वसीयतकर्ता ने हमारी उपस्थिति में हस्ताक्षर किए तथा हमने उनकी उपस्थिति में हस्ताक्षर किए।' : 'Signed by the Testator in our presence, and we have signed in the presence of the Testator.');
        out.push(s.witnessLine(1));
        out.push(s.witnessLine(2));
      } else if (!t.singleParty) {
        out.push('');
        out.push(s.witness);
        out.push('');
        out.push(`> ${s.signature} ${s.p1Sign}: ${v('p1Name')}`);
        out.push(`> ${s.signature} ${s.p2Sign}: ${v('p2Name')}`);
        out.push(`## ${s.witnesses}`);
        out.push(s.witnessLine(1));
        out.push(s.witnessLine(2));
      } else {
        placeDate();
      }
      statutory(s.statutory);
      if (t.stamp || t.registration || t.notary) {
        out.push(`## ${s.stampNote}`);
        if (t.stamp) out.push(s.stampText);
        if (t.registration) out.push(s.regText);
        if (t.notary) out.push(s.notaryText);
      }
      break;
    }

    case 'resolution': {
      out.push(`# ${s.resolutionTitle(v('companyName'), v('cin'), v('meetingDate'), v('place'))}`);
      out.push(`## ${v('subject')}`);
      lines(values.facts).forEach((r, i) => out.push(`${i === 0 ? s.resolved : s.resolvedFurther} ${r}`));
      if (!lines(values.facts).length) out.push(`${s.resolved} ${PLACEHOLDER}`);
      statutory(s.statutory);
      out.push('');
      out.push(`> ${s.forCompany(v('companyName'))}`);
      out.push(`> ${s.signature}`);
      out.push(`> ${v('directorName')}`);
      out.push(`> ${s.director}`);
      placeDate();
      break;
    }

    case 'checklist': {
      out.push(`# ${title.toUpperCase()}`);
      out.push(`^ ${v('subject')}`);
      out.push(`## ${s.checklist}`);
      ((lang === 'hi' ? t.checklistHi : t.checklistEn) ?? []).forEach((c, i) => out.push(`${i + 1}. ☐ ${c}`));
      const notes = lines(values.facts);
      if (notes.length) {
        out.push(`## ${s.notes}`);
        notes.forEach((nn, i) => out.push(`${i + 1}. ${nn}`));
      }
      statutory(s.statutory);
      placeDate();
      break;
    }
  }

  return out.join('\n');
}

/** Hindi version, page break, then English version (common practice: vernacular + translation). */
export function composeBilingual(t: DraftTemplate, values: DraftValues, opts: Omit<ComposeOptions, 'lang'>): string {
  return `${composeDraft(t, values, { ...opts, lang: 'hi' })}\n---\n${composeDraft(t, values, { ...opts, lang: 'en' })}`;
}

export function draftDisclaimer(lang: DraftLang): string {
  return S[lang].disclaimer;
}

// ───────────────────────── markup parsing ─────────────────────────

export type DraftBlockType = 'title' | 'center' | 'heading' | 'numbered' | 'right' | 'para' | 'blank' | 'pagebreak';

export interface DraftBlock {
  type: DraftBlockType;
  text: string;
  n?: number;
}

export function parseDraftText(text: string): DraftBlock[] {
  return text.split('\n').map((raw): DraftBlock => {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) return { type: 'blank', text: '' };
    if (line.trim() === '---') return { type: 'pagebreak', text: '' };
    if (line.startsWith('## ')) return { type: 'heading', text: line.slice(3).trim() };
    if (line.startsWith('# ')) return { type: 'title', text: line.slice(2).trim() };
    if (line.startsWith('^ ')) return { type: 'center', text: line.slice(2).trim() };
    if (line.startsWith('> ')) return { type: 'right', text: line.slice(2).trim() };
    const m = /^(\d+)\.\s+(.*)$/.exec(line);
    if (m) return { type: 'numbered', text: m[2], n: Number(m[1]) };
    return { type: 'para', text: line.trim() };
  });
}

/** Re-number "N." paragraphs sequentially; numbering restarts after each heading / title. */
export function autoNumber(text: string): string {
  let n = 0;
  return text
    .split('\n')
    .map((line) => {
      if (line.startsWith('#') || line.trim() === '---') {
        n = 0;
        return line;
      }
      const m = /^(\d+)\.\s+(.*)$/.exec(line);
      if (m) return `${++n}. ${m[2]}`;
      return line;
    })
    .join('\n');
}

/** Plain text (no markup) — used for copy / summariser / translation glossary. */
export function draftToPlainText(text: string): string {
  return parseDraftText(text)
    .map((b) => (b.type === 'numbered' ? `${b.n}. ${b.text}` : b.type === 'pagebreak' ? '' : b.text))
    .join('\n');
}
