import { AppView, BareActUnit, DraftTemplateId, GazetteIpcBnsEntry, StatuteId } from '../types/legal';
import { normalizeSearchQuery } from './pdfAdoptedHelpers';
import { CATALOG_COUNTS } from '../data/catalogMeta';
import { candidateActsFor, parseLegalReference, parseReplacement } from './aiQueryIntent';

export interface QuickActionItem {
  id: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  category: 'BNS/IPC' | 'Calculator' | 'Draft' | 'Emergency';
  targetView: AppView;
  targetStatute?: StatuteId;
  targetProvisionId?: string;
  targetDraft?: DraftTemplateId;
  keywords: string[];
}

export const QUICK_ACTION_INDEX: QuickActionItem[] = [
  {
    id: 'qa-cheating-420',
    title: 'Cheating (धोखाधड़ी)',
    hindiTitle: 'धोखाधड़ी — IPC 420 → BNS 318',
    subtitle: 'IPC Sec. 420 → BNS Sec. 318(4) · Up to 7 Years Imprisonment',
    category: 'BNS/IPC',
    targetView: 'reader',
    targetStatute: 'bns',
    targetProvisionId: 'bns-sec-303-304-316-318-356',
    keywords: ['420', '318', 'cheating', 'fraud', 'dhokhadhadi', 'धोखाधड़ी', 'ipc 420'],
  },
  {
    id: 'qa-murder-302',
    title: 'Murder (हत्या)',
    hindiTitle: 'हत्या — IPC 302 → BNS 103',
    subtitle: 'IPC Sec. 302 → BNS Sec. 103(1) · Mob Lynching in Sec. 103(2)',
    category: 'BNS/IPC',
    targetView: 'reader',
    targetStatute: 'bns',
    targetProvisionId: 'bns-sec-100-103-106',
    keywords: ['302', '103', 'murder', 'hatya', 'हत्या', 'lynching', 'ipc 302'],
  },
  {
    id: 'qa-cheque-138',
    title: 'Cheque Bounce Notice (Sec. 138 NI Act)',
    hindiTitle: 'धारा 138 चेक बाउंस कानूनी नोटिस व डेडलाइन कैलकुलेटर',
    subtitle: '30-Day Statutory Notice Calculator & Auto-Draft Generator',
    category: 'Draft',
    targetView: 'drafts',
    targetDraft: 'cheque138',
    keywords: ['138', 'cheque', 'bounce', 'dishonour', 'notice', 'चेक बाउंस', 'ni act'],
  },
  {
    id: 'qa-cyber-1930',
    title: 'Online Cyber Fraud (1930 Helpline)',
    hindiTitle: 'साइबर ठगी (1930) — प्रथम 2 घंटे का गोल्डन एक्शन व बैंक नोटिस',
    subtitle: 'First 2-Hour Golden Action Workflow & RBI Zero-Liability Notice',
    category: 'Emergency',
    targetView: 'drafts',
    targetDraft: 'cyber1930',
    keywords: ['1930', 'cyber', 'upi', 'fraud', 'scam', 'otp', 'साइबर', 'ठगी', 'bank freeze'],
  },
  {
    id: 'qa-rti-draft',
    title: 'RTI Application Generator (Sec. 6(1))',
    hindiTitle: 'आरटीआई (RTI) आवेदन जनरेटर — हिंदी व English',
    subtitle: 'Auto-Fill RTI Act 2005 Draft & Download PDF / Word / Text',
    category: 'Draft',
    targetView: 'drafts',
    targetDraft: 'rti',
    keywords: ['rti', 'information', 'सूचना का अधिकार', 'आरटीआई', '6(1)', 'pio'],
  },
  {
    id: 'qa-zero-fir-173',
    title: 'Zero FIR & e-FIR Application (BNSS 173)',
    hindiTitle: 'ज़ीरो एफआईआर (Zero FIR) आवेदन व BNSS धारा 173',
    subtitle: 'CrPC 154 → BNSS Sec. 173 · File Police Complaint Anywhere',
    category: 'Emergency',
    targetView: 'drafts',
    targetDraft: 'fir',
    keywords: ['fir', 'zero fir', 'efir', '154', '173', 'police', 'एफआईआर', 'थाना'],
  },
  {
    id: 'qa-consumer-draft',
    title: 'Consumer Complaint Draft (e-Daakhil)',
    hindiTitle: 'उपभोक्ता शिकायत नोटिस (Consumer Protection Act 2019)',
    subtitle: 'Defective Product / Service Refund Notice + Forum Calculator',
    category: 'Draft',
    targetView: 'drafts',
    targetDraft: 'consumer',
    keywords: ['consumer', 'refund', 'defective', 'edaakhil', 'उपभोक्ता', 'शिकायत'],
  },
  {
    id: 'qa-calculators',
    title: 'Citizen Legal Calculators (Cheque, Train Refund, Gratuity)',
    hindiTitle: 'नागरिक कानूनी कैलकुलेटर (चेक, ट्रेन रिफंड, ग्रेच्युटी)',
    subtitle: 'Instant Statutory Deadlines & Compensation Estimators',
    category: 'Calculator',
    targetView: 'citizen-gov-hub',
    keywords: ['calculator', 'gratuity', 'railway refund', 'deadline', 'कैलकुलेटर'],
  },
  {
    id: 'qa-draft-studio',
    title: `Legal Drafting Studio — ${CATALOG_COUNTS.draftTemplates} templates (Plaint, Notice, Deed, RTI, GST reply, State)`,
    hindiTitle: `विधिक प्रारूपण स्टूडियो — ${CATALOG_COUNTS.draftTemplates} टेम्पलेट (वाद, नोटिस, विलेख, RTI, GST उत्तर, राज्य)`,
    subtitle: 'Editor · Hindi/English/Bilingual · DOCX & PDF · Verification',
    category: 'Draft',
    targetView: 'draft-studio',
    keywords: ['draft', 'drafting', 'template', 'plaint', 'affidavit', 'deed', 'agreement', 'nda', 'notice', 'petition', 'docx', 'rera', 'grievance', 'bihar', 'rajasthan', 'maharashtra', 'delhi', 'प्रारूप', 'शपथ पत्र', 'अनुबंध'],
  },
  {
    id: 'qa-judiciary',
    title: 'Judiciary Explorer — Supreme Court, 25 High Courts & Tribunals',
    hindiTitle: 'न्यायपालिका दर्पण — सर्वोच्च न्यायालय, 25 उच्च न्यायालय व अधिकरण',
    subtitle: 'Benches, jurisdiction, NCLT, DRT, NGT, consumer commissions',
    category: 'Emergency',
    targetView: 'judiciary',
    keywords: ['high court', 'supreme court', 'tribunal', 'bench', 'nclt', 'drt', 'ngt', 'cat', 'court', 'judiciary', 'न्यायालय', 'उच्च न्यायालय', 'हाई कोर्ट'],
  },
  {
    id: 'qa-case-status',
    title: 'Case Status & e-Courts (CNR, High Court, Supreme Court)',
    hindiTitle: 'केस स्टेटस व ई-कोर्ट्स (CNR, हाई कोर्ट, सुप्रीम कोर्ट)',
    subtitle: 'Official case-tracking & e-filing links',
    category: 'Emergency',
    targetView: 'judiciary',
    keywords: ['case status', 'cnr', 'ecourts', 'e-courts', 'cause list', 'e-filing', 'केस स्टेटस'],
  },
];

let cachedConstitution: BareActUnit[] | null = null;
let cachedAllBareActs: BareActUnit[] | null = null;
let cachedGazetteMap: GazetteIpcBnsEntry[] | null = null;

export async function loadConstitutionBareAct(): Promise<BareActUnit[]> {
  if (cachedConstitution) return cachedConstitution;
  const mod = await import('../data/bareActs/constitution.json');
  cachedConstitution = (mod.default ?? mod) as BareActUnit[];
  return cachedConstitution;
}

export async function loadAllBareActs(): Promise<BareActUnit[]> {
  if (cachedAllBareActs) return cachedAllBareActs;
  const [coiMod, penalMod, civilMod] = await Promise.all([
    import('../data/bareActs/constitution.json'),
    import('../data/bareActs/penalAndProcedural.json'),
    import('../data/bareActs/civilAndSectoral.json'),
  ]);
  const coi = (coiMod.default ?? coiMod) as BareActUnit[];
  const penal = (penalMod.default ?? penalMod) as BareActUnit[];
  const civil = (civilMod.default ?? civilMod) as BareActUnit[];
  cachedConstitution = coi;
  cachedAllBareActs = [...coi, ...penal, ...civil];
  return cachedAllBareActs;
}

export async function loadGazetteIpcBnsMap(): Promise<GazetteIpcBnsEntry[]> {
  if (cachedGazetteMap) return cachedGazetteMap;
  const mod = await import('../data/bareActs/ipcToBnsGazette.json');
  cachedGazetteMap = (mod.default ?? mod) as GazetteIpcBnsEntry[];
  return cachedGazetteMap;
}

const ACT_ALIAS_MAP: Record<string, BareActUnit['actCode']> = {
  coi: 'COI',
  constitution: 'COI',
  article: 'COI',
  art: 'COI',
  अनुच्छेद: 'COI',
  anuchhed: 'COI',
  anuched: 'COI',
  संविधान: 'COI',
  ipc: 'IPC',
  crpc: 'CRPC',
  iea: 'IEA',
  evidence: 'IEA',
  cpc: 'CPC',
  mva: 'MVA',
  motor: 'MVA',
  parivahan: 'MVA',
  traffic: 'MVA',
  nia: 'NIA',
  ni: 'NIA',
  cheque: 'NIA',
  negotiable: 'NIA',
  ida: 'IDA',
  divorce: 'IDA',
};

export interface BareActSearchOptions {
  actFilter?: BareActUnit['actCode'] | 'ALL';
  limit?: number;
}

export function searchBareActsSync(
  dataset: BareActUnit[],
  rawQuery: string,
  options: BareActSearchOptions = {}
): BareActUnit[] {
  const { actFilter = 'ALL', limit = 20 } = options;
  const q = normalizeSearchQuery(rawQuery).toLowerCase();
  const pool =
    actFilter === 'ALL' ? dataset : dataset.filter((item) => item.actCode === actFilter);

  if (!q) {
    return pool.slice(0, limit);
  }

  // Extract explicit number token (e.g. "ipc 420", "article 21a", "sec 138", "302")
  const numMatch = q.match(/\b(\d+[a-z]{0,2})\b/i);
  const targetNum = numMatch ? numMatch[1].toLowerCase() : null;

  // Extract act hint from query words
  let hintedAct: BareActUnit['actCode'] | null = null;
  for (const token of q.split(/[\s,./:-]+/)) {
    if (ACT_ALIAS_MAP[token]) {
      hintedAct = ACT_ALIAS_MAP[token];
      break;
    }
  }

  // Act-aware number matching: "dhara 302" / "section 302" means IPC 302 (never Article 302),
  // "BNS 318" finds the repealed IPC section whose official replacement is BNS 318.
  const ref = actFilter === 'ALL' && targetNum ? parseLegalReference(rawQuery) : null;
  const numberActs = ref && !hintedAct ? candidateActsFor(ref) : null;

  const terms = q
    .replace(/\b(section|sec|article|art|act|dhara|धारा|अनुच्छेद)\b/gi, '')
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 0);

  const scored: { unit: BareActUnit; score: number }[] = [];

  for (const unit of pool) {
    let score = 0;
    const unitNumLower = unit.number.toLowerCase();
    const titleLower = unit.title.toLowerCase();
    const labelLower = unit.label.toLowerCase();

    if (hintedAct && unit.actCode === hintedAct) {
      score += 35;
    }

    if (ref?.newCode) {
      const rep = parseReplacement(unit.replacement);
      if (rep && rep.code === ref.newCode && rep.number === ref.number) score += 150;
    } else if (targetNum) {
      const actRank = numberActs ? numberActs.indexOf(unit.actCode) : 0;
      if (actRank >= 0) {
        const priority = numberActs ? (numberActs.length - actRank) * 4 : 0;
        if (unitNumLower === targetNum) {
          score += 120 + priority;
        } else if (unitNumLower.startsWith(targetNum)) {
          score += 45;
        }
      }
    }

    if (labelLower.includes(q)) score += 70;
    if (titleLower.includes(q)) score += 55;

    for (const term of terms) {
      if (term === targetNum && unitNumLower === targetNum) continue;
      if (titleLower.includes(term)) {
        score += 24;
      } else if (unit.replacement && unit.replacement.toLowerCase().includes(term)) {
        score += 22;
      } else if (unit.text.toLowerCase().includes(term)) {
        score += 8;
      }
    }

    // Only keep truly matching items (avoid returning bare act noise when only act name didn't match terms)
    const minRequired = hintedAct ? 43 : 8;
    if (score >= minRequired || (hintedAct && terms.length <= 1 && score >= 35)) {
      scored.push({ unit, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((s) => s.unit);
}

export async function searchBareActs(
  rawQuery: string,
  options: BareActSearchOptions = {}
): Promise<BareActUnit[]> {
  const dataset = await loadAllBareActs();
  return searchBareActsSync(dataset, rawQuery, options);
}

export function filterQuickActions(rawQuery: string): QuickActionItem[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return QUICK_ACTION_INDEX;
  return QUICK_ACTION_INDEX.filter((item) =>
    [item.title, item.hindiTitle, item.subtitle, item.category, ...item.keywords]
      .join(' ')
      .toLowerCase()
      .includes(q)
  );
}
