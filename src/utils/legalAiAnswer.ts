/**
 * "Ask any legal question" / "Explain any section" for VidhiAI.
 *
 * Resolution order (first confident hit wins):
 *   1. An explicit reference — "IPC 420", "dhara 302", "BNSS 173", "Article 21", "NI Act 138".
 *   2. A topic intent — "punishment for cheating", "talaq kaise le", "zamanat", "cheque bounce".
 *   3. A dictionary concept — "mens rea", "res judicata".
 *   4. Weighted keyword match over the curated provision cards / bare-act titles.
 *   5. Otherwise an honest "no confident match" with how to ask — never an unrelated section.
 */
import {
  ALL_CRIMINAL_MAPPINGS,
  ALL_PROVISIONS,
  CITIZEN_RIGHTS_CHARTER,
  LEGAL_DICTIONARY,
  STATUTE_BY_ID,
} from '../data';
import type {
  BareActUnit,
  CriminalLawMapping,
  LanguageMode,
  LegalDictionaryEntry,
  LegalProvision,
  StatuteId,
} from '../types/legal';
import type { AiStructuredResponse, AiToolMode } from './legalAiEngine';
import {
  LEGAL_INTENTS,
  detectOtherAct,
  LegalIntent,
  LegalReference,
  NewCriminalCode,
  QUERY_FILLER,
  detectLegalIntents,
  hasPhrase,
  normalizeForMatch,
  numbersInLabel,
  parseLegalReference,
  parseReplacement,
  resolveBareReference,
} from './aiQueryIntent';
import { searchBareActsSync } from './lawSearch';
import { normalizeCueUserOptions } from './pdfAdoptedHelpers';

type Section = AiStructuredResponse['sections'][number];

const PROVISION_BY_ID = new Map(ALL_PROVISIONS.map((p) => [p.id, p]));
const MAPPING_BY_ID = new Map(ALL_CRIMINAL_MAPPINGS.map((m) => [m.id, m]));
const PROVISION_NUMBERS = new Map(
  ALL_PROVISIONS.map((p) => [p.id, new Set([...numbersInLabel(p.sectionLabel), p.numberKey.toLowerCase()])])
);

const STATUTE_FOR_NEW_CODE: Record<NewCriminalCode, StatuteId> = { BNS: 'bns', BNSS: 'bnss', BSA: 'bsa' };
const STATUTE_FOR_ACT: Partial<Record<BareActUnit['actCode'], StatuteId>> = {
  COI: 'constitution',
  NIA: 'nia',
  MVA: 'parivahan',
};
const CODE_PAIR_FOR_ACT: Partial<Record<BareActUnit['actCode'], CriminalLawMapping['codePair']>> = {
  IPC: 'IPC-BNS',
  CRPC: 'CrPC-BNSS',
  IEA: 'IEA-BSA',
};

const INDIA_CODE_URL = 'https://www.indiacode.nic.in/';

function curatedFor(statuteId: StatuteId, num: string): LegalProvision | null {
  return (
    ALL_PROVISIONS.find((p) => p.statuteId === statuteId && p.numberKey.toLowerCase() === num) ||
    ALL_PROVISIONS.find((p) => p.statuteId === statuteId && PROVISION_NUMBERS.get(p.id)?.has(num)) ||
    null
  );
}

function mappingFor(bare: BareActUnit | null, newNum: string | null): CriminalLawMapping | null {
  if (!bare) return null;
  const pair = CODE_PAIR_FOR_ACT[bare.actCode];
  if (!pair) return null;
  const oldNum = bare.number.toLowerCase();
  return (
    ALL_CRIMINAL_MAPPINGS.find((m) => m.codePair === pair && numbersInLabel(m.oldSection).has(oldNum)) ||
    (newNum
      ? ALL_CRIMINAL_MAPPINGS.find((m) => m.codePair === pair && numbersInLabel(m.newSection).has(newNum))
      : undefined) ||
    null
  );
}

function isRepealed(unit: BareActUnit): boolean {
  return /^Replaced/i.test(unit.status);
}

function clip(text: string, max = 520): string {
  return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
}

/** "BNS 2023 Sec. 318(4) (Cheating … - Up to 7 years and fine)" → "BNS 2023 Sec. 318(4)". */
function shortReplacement(replacement?: string): string | null {
  if (!replacement) return null;
  const m = replacement.match(
    /^((?:BNSS|BNS|BSA) 2023 Sec\. [0-9A-Z]+(?:\([0-9a-z]+\))*(?:\s*&\s*[0-9A-Z]+(?:\([0-9a-z]+\))*)?)/i
  );
  return m ? m[1].trim() : replacement.split(' (')[0];
}

function bareLeadSection(unit: BareActUnit, lang: LanguageMode): Section {
  const repealed = isRepealed(unit);
  const body: string[] = [];
  if (repealed && unit.replacement) {
    body.push(
      lang === 'hi'
        ? `स्थिति: ${unit.label} 1 जुलाई 2024 से निरस्त है। अब लागू प्रावधान — ${unit.replacement}`
        : `Status: ${unit.label} was repealed on 1 July 2024. Now read — ${unit.replacement}`
    );
    body.push(
      lang === 'hi'
        ? 'ध्यान दें: 1 जुलाई 2024 से पहले किए गए अपराधों / लंबित कार्यवाहियों पर पुराना कानून ही लागू रहता है; उसके बाद के मामलों में नई संहिता की धारा लगती है। उप-धारा आधिकारिक पाठ (India Code) में अवश्य जाँचें।'
        : 'Note: offences / proceedings from before 1 July 2024 continue under the old code; later cases cite the new code. Confirm the exact sub-section in the official text (India Code).'
    );
  } else {
    body.push(lang === 'hi' ? `स्थिति: ${unit.status}` : `Status: ${unit.status}`);
  }
  body.push(`${lang === 'hi' ? 'मूल पाठ' : 'Bare-act text'} (${unit.actName}): ${clip(unit.text)}`);
  return {
    heading:
      lang === 'hi' ? `1. सीधा उत्तर: ${unit.label} — ${unit.title}` : `1. Direct Answer: ${unit.label} — ${unit.title}`,
    body,
  };
}

interface CuratedAnswerInput {
  prov: LegalProvision;
  lang: LanguageMode;
  mode: AiToolMode;
  id: string;
  disclaimer: string;
  title: string;
  extraBadges?: string[];
  lead?: Section[];
  mapping?: CriminalLawMapping | null;
  related?: LegalProvision | null;
  dict?: LegalDictionaryEntry | null;
  bareReference?: BareActUnit | null;
  helpline?: string | null;
}

function buildCuratedAnswer(input: CuratedAnswerInput): AiStructuredResponse {
  const { prov, lang, mode, id, disclaimer, mapping, related, dict, bareReference, helpline } = input;
  const st = STATUTE_BY_ID[prov.statuteId];
  const sections: Section[] = [...(input.lead || [])];
  const n = sections.length;

  sections.push({
    heading:
      lang === 'hi'
        ? `${n + 1}. मुख्य विधिक प्रावधान: ${prov.hindiSectionLabel || prov.sectionLabel} (${st.hindiTitle})`
        : `${n + 1}. Governing Provision: ${prov.sectionLabel} — ${st.title}`,
    body: [
      lang === 'hi' && prov.hindiText ? prov.hindiText : prov.statutoryText,
      ...(lang === 'bilingual' && prov.hindiText ? [prov.hindiText] : []),
    ],
  });

  sections.push({
    heading:
      lang === 'hi'
        ? `${n + 2}. आसान बिंदुवार समझ (Simplified Breakdown)`
        : `${n + 2}. Simplified Key Rules & Hinglish Essence`,
    body: [
      ...(lang === 'hi' && prov.hindiPoints?.length ? prov.hindiPoints : prov.simplifiedPoints),
      ...(prov.punishmentOrRemedy
        ? [`${lang === 'hi' ? 'दंड / उपचार' : 'Punishment / Remedy'}: ${prov.punishmentOrRemedy}`]
        : []),
      ...(dict ? [`Quick Hinglish Concept (${dict.term}): ${dict.hinglishExplain}`] : []),
    ],
  });

  if (mapping || prov.formerProvision) {
    sections.push({
      heading:
        lang === 'hi'
          ? `${sections.length + 1}. पुराने बनाम नए कानून की तुलना (Old ↔ New)`
          : `${sections.length + 1}. Old vs. New Statutory Comparison`,
      body: [
        ...(prov.formerProvision ? [`Replaced/Linked Provision: ${prov.formerProvision}`] : []),
        ...(mapping
          ? [
              `${mapping.oldAct} (${mapping.oldSection}) → ${mapping.newAct} (${mapping.newSection}): ${
                lang === 'hi' && mapping.hindiSummary ? mapping.hindiSummary : mapping.summaryOfChange
              }`,
            ]
          : []),
      ],
    });
  }

  if (prov.illustration || prov.landmarkCase || related || helpline) {
    sections.push({
      heading:
        lang === 'hi'
          ? `${sections.length + 1}. दृष्टांत, केस लॉ एवं संबद्ध धाराएँ`
          : `${sections.length + 1}. Illustration, Landmark Precedent & Related Sections`,
      body: [
        ...(prov.illustration
          ? [`Illustration: ${lang === 'hi' && prov.hindiIllustration ? prov.hindiIllustration : prov.illustration}`]
          : []),
        ...(prov.landmarkCase
          ? [
              `Landmark Case — ${prov.landmarkCase.name} (${prov.landmarkCase.citation}): ${
                lang === 'hi' && prov.landmarkCase.hindiPrinciple
                  ? prov.landmarkCase.hindiPrinciple
                  : prov.landmarkCase.principle
              }`,
            ]
          : []),
        ...(related
          ? [`Also Read: ${related.sectionLabel} (${STATUTE_BY_ID[related.statuteId].shortName}) — ${related.title}`]
          : []),
        ...(helpline ? [`Citizen Helpline & Portal: ${helpline}`] : []),
      ],
    });
  }

  if (bareReference) {
    sections.push({
      heading: `Grounded Bare-Act Reference (${bareReference.label} — ${bareReference.title})`,
      body: [
        clip(bareReference.text),
        ...(bareReference.replacement ? [`2023 Cross-Reference: ${bareReference.replacement}`] : []),
      ],
    });
  }

  const followUpCues = normalizeCueUserOptions([
    prov.formerProvision ? `Compare ${prov.sectionLabel} vs ${prov.formerProvision}` : '',
    prov.landmarkCase ? `Landmark Case: ${prov.landmarkCase.name}` : '',
    related ? `${related.sectionLabel} — ${related.title}` : '',
    `${st.shortName} Complete Revision Notes`,
  ]);

  return {
    id,
    mode,
    title: input.title,
    badges: [
      st.shortName,
      ...(input.extraBadges || []),
      prov.instrumentType || st.instrumentCategory || 'Central Act',
    ],
    sections,
    followUpCues,
    disclaimer,
  };
}

function curatedTitle(prov: LegalProvision, lang: LanguageMode): string {
  return `${prov.sectionLabel}: ${lang === 'hi' && prov.hindiTitle ? prov.hindiTitle : prov.title}`;
}

function bareOnlyAnswer(
  unit: BareActUnit,
  related: BareActUnit | null,
  ctx: { lang: LanguageMode; mode: AiToolMode; id: string; disclaimer: string }
): AiStructuredResponse {
  const { lang, mode, id, disclaimer } = ctx;
  const sections: Section[] = [
    {
      heading:
        lang === 'hi'
          ? `1. मूल वैधानिक पाठ (${unit.actName})`
          : `1. Verbatim Statutory Text (${unit.actName})`,
      body: [unit.text],
    },
  ];
  if (unit.replacement) {
    sections.push({
      heading:
        lang === 'hi'
          ? '2. 2023 की नई संहिता में संबंधित धारा'
          : '2. 2023 Criminal Sanhita Replacement / Cross-Reference',
      body: [
        unit.replacement,
        lang === 'hi'
          ? 'उप-धारा व दंड की पुष्टि आधिकारिक पाठ (India Code) में करें।'
          : 'Confirm the sub-section and punishment in the official text (India Code).',
      ],
    });
  }
  if (related) {
    sections.push({
      heading: `${sections.length + 1}. ${lang === 'hi' ? 'संबंधित धारा' : 'Related Bare-Act Section'}: ${related.label} — ${related.title}`,
      body: [clip(related.text, 480)],
    });
  }
  const rep = shortReplacement(unit.replacement);
  return {
    id,
    mode,
    title: rep ? `${unit.label} (${unit.title}) → ${rep}` : `${unit.label} — ${unit.title}`,
    badges: [unit.actCode, 'Grounded Bare-Act JSON (Offline)', unit.status],
    sections,
    followUpCues: normalizeCueUserOptions([
      rep ? `Explain ${rep}` : '',
      related ? `${related.label} — ${related.title}` : '',
      `${unit.actCode} ${unit.number} punishment & bail`,
    ]),
    disclaimer,
  };
}

const NO_MATCH_TOPICS = LEGAL_INTENTS.filter((i) => i.example).slice(0, 12);

function noMatchAnswer(
  prompt: string,
  ref: LegalReference | null,
  ctx: { lang: LanguageMode; mode: AiToolMode; id: string; disclaimer: string; poolLoaded: boolean }
): AiStructuredResponse {
  const { lang, mode, id, disclaimer, poolLoaded } = ctx;
  const hi = lang === 'hi';
  const refLabel = ref
    ? `${ref.newCode || ref.act || (ref.kind === 'article' ? 'Article' : 'Section')} ${ref.number.toUpperCase()}`
    : '';
  const understood: string[] = [];
  if (!prompt) {
    understood.push(
      hi
        ? 'कृपया अपना प्रश्न लिखें — धारा संख्या (जैसे "IPC 420", "BNSS 173", "अनुच्छेद 21") या विषय (जैसे "धोखाधड़ी की सज़ा", "ज़मानत कैसे मिले")।'
        : 'Please type a question — a section number (e.g. "IPC 420", "BNSS 173", "Article 21") or a topic (e.g. "punishment for cheating", "how to get bail").'
    );
  } else if (ref && !poolLoaded) {
    understood.push(
      hi
        ? `"${refLabel}" खोजने के लिए बेयर-एक्ट लाइब्रेरी अभी लोड हो रही है — कुछ सेकंड बाद फिर से पूछें।`
        : `The bare-act library is still loading, so "${refLabel}" could not be looked up yet — please ask again in a few seconds.`
    );
  } else if (ref) {
    understood.push(
      hi
        ? `"${refLabel}" ऑफ़लाइन लाइब्रेरी में नहीं मिला। लाइब्रेरी में संविधान, IPC, CrPC, साक्ष्य अधिनियम, CPC, मोटर वाहन अधिनियम, NI Act और Divorce Act का पूरा पाठ है; BNS / BNSS / BSA की धाराएँ पुरानी संहिता के आधिकारिक क्रॉस-रेफ़रेंस से जुड़ी हैं।`
        : `"${refLabel}" is not in the offline library. It holds the full text of the Constitution, IPC, CrPC, Evidence Act, CPC, Motor Vehicles Act, NI Act and Divorce Act; BNS / BNSS / BSA sections are linked through the old codes' official cross-references.`
    );
  } else {
    understood.push(
      hi
        ? `"${clip(prompt, 120)}" का स्पष्ट उत्तर देने वाला प्रावधान नहीं मिला। गलत धारा दिखाने के बजाय, ऐसे पूछें:`
        : `No provision clearly answers "${clip(prompt, 120)}". Rather than show an unrelated section, try asking like this:`
    );
  }
  understood.push(
    hi
      ? 'धारा + अधिनियम: "IPC 420", "BNS 318", "CrPC 438", "अनुच्छेद 21", "NI Act 138"'
      : 'Section + Act: "IPC 420", "BNS 318", "CrPC 438", "Article 21", "NI Act 138"',
    hi
      ? 'हिंग्लिश भी चलेगी: "dhara 302 kya hai", "cheque bounce", "zamanat kaise milegi", "talaq kaise le"'
      : 'Hinglish works too: "dhara 302 kya hai", "cheque bounce", "zamanat kaise milegi", "talaq kaise le"'
  );

  return {
    id,
    mode,
    title: hi
      ? 'सटीक प्रावधान नहीं मिला — धारा संख्या या विषय लिखें'
      : 'No confident match — try a section number or a topic',
    badges: [hi ? 'कोई अनुमान नहीं' : 'No guesswork', 'Offline'],
    sections: [
      { heading: hi ? '1. VidhiAI ने क्या समझा' : '1. What VidhiAI understood', body: understood },
      {
        heading: hi ? '2. इन विषयों पर ऑफ़लाइन उत्तर उपलब्ध हैं' : '2. Topics VidhiAI answers offline',
        body: [LEGAL_INTENTS.map((i) => (hi ? i.labelHi : i.labelEn)).slice(0, 24).join(' · ')],
      },
      {
        heading: hi ? '3. आधिकारिक स्रोत' : '3. Official source',
        body: [
          hi
            ? `जो केंद्रीय अधिनियम यहाँ नहीं है, उसका प्रामाणिक पाठ India Code पर पढ़ें: ${INDIA_CODE_URL}`
            : `For any Central Act not covered here, read the authoritative text on India Code: ${INDIA_CODE_URL}`,
        ],
      },
    ],
    followUpCues: normalizeCueUserOptions(NO_MATCH_TOPICS.slice(0, 4).map((i) => i.example || '')),
    disclaimer,
  };
}

function dictionaryMatch(normalized: string): LegalDictionaryEntry | null {
  for (const d of LEGAL_DICTIONARY) {
    const parts = d.term
      .split(/\s*(?:&|\/|\(|\)|,|\bvs\.?)\s*/i)
      .map((x) => x.trim())
      .filter((x) => x.length >= 4);
    if (parts.some((part) => hasPhrase(normalized, part)) || (d.hindiTerm && normalized.includes(d.hindiTerm))) {
      return d;
    }
  }
  return null;
}

function meaningfulTerms(normalized: string): string[] {
  return Array.from(
    new Set(
      normalized
        .trim()
        .split(' ')
        .filter((t) => t && !QUERY_FILLER.has(t) && (t.length >= 3 || /^\d+[a-z]?$/.test(t)))
    )
  );
}

function scoreProvision(p: LegalProvision, terms: string[]): number {
  const strong = normalizeForMatch(
    `${p.sectionLabel} ${p.hindiSectionLabel || ''} ${p.title} ${p.hindiTitle || ''} ${p.tags.join(' ')}`
  );
  const weak = normalizeForMatch(
    `${p.statutoryText} ${p.hindiText || ''} ${p.simplifiedPoints.join(' ')} ${p.formerProvision || ''}`
  );
  let score = 0;
  for (const t of terms) {
    if (hasPhrase(strong, t)) score += 6;
    else if (hasPhrase(weak, t)) score += 2;
  }
  return score;
}

/** Which Citizen Rights Charter sector (by a word in its name) carries the helpline for a topic. */
const HELPLINE_SECTOR_BY_INTENT: Record<string, string> = {
  fir: 'Police',
  arrest: 'Police',
  bail: 'Police',
  custody: 'Police',
  quashing: 'Police',
  cyber: 'Cyber',
  'banking-loan': 'Banking',
  'insurance-ombudsman': 'Banking',
  'upi-refund': 'Cyber',
  medical: 'Hospital',
  consumer: 'Consumer',
  'rera-builder': 'Consumer',
  rti: 'Information',
  labour: 'Labour',
  'dowry-cruelty': 'Women',
  'dowry-death': 'Women',
  rape: 'Women',
  molestation: 'Women',
  'adoption-juvenile': 'Child',
  traffic: 'Transport',
  railway: 'Transport',
  'property-transfer': 'Property',
  education: 'Education',
};

function citizenHelplineFor(intent: LegalIntent | null): string | null {
  const key = intent ? HELPLINE_SECTOR_BY_INTENT[intent.id] : undefined;
  if (!key) return null;
  return CITIZEN_RIGHTS_CHARTER.find((c) => c.sector.includes(key))?.helpline || null;
}

export function answerLegalQuestion(params: {
  mode: AiToolMode;
  prompt: string;
  statuteFilter: StatuteId | 'all';
  lang: LanguageMode;
  pool: BareActUnit[];
  id: string;
  disclaimer: string;
}): AiStructuredResponse {
  const { mode, prompt, statuteFilter, lang, pool, id, disclaimer } = params;
  const ctx = { lang, mode, id, disclaimer };
  const normalized = normalizeForMatch(prompt);
  if (!prompt.trim()) return noMatchAnswer('', null, { ...ctx, poolLoaded: pool.length > 0 });

  const intents = detectLegalIntents(prompt);
  const topIntent: LegalIntent | null = intents[0]?.intent || null;
  const dict = dictionaryMatch(normalized);
  const helpline = citizenHelplineFor(topIntent);

  // 1. Explicit reference -------------------------------------------------------------------
  const ref = parseLegalReference(prompt);
  if (ref?.otherAct) {
    const cards = ref.otherAct.provisionIds
      .map((pid) => PROVISION_BY_ID.get(pid))
      .filter(Boolean) as LegalProvision[];
    const exact = cards.find((p) => PROVISION_NUMBERS.get(p.id)?.has(ref.number));
    const intentCard = topIntent
      ? cards.find((p) => topIntent.provisionIds.includes(p.id))
      : undefined;
    const prov = exact || intentCard || cards[0];
    if (prov) {
      const secLabel = `${ref.otherAct.name} — Sec. ${ref.number.toUpperCase()}`;
      const lead: Section[] = exact
        ? []
        : [
            {
              heading: lang === 'hi' ? `1. ${secLabel}` : `1. ${secLabel}`,
              body: [
                lang === 'hi'
                  ? `इस अधिनियम की धारा ${ref.number.toUpperCase()} का पूरा पाठ ऑफ़लाइन लाइब्रेरी में नहीं है — नीचे सबसे नज़दीकी क्यूरेटेड प्रावधान है। आधिकारिक पाठ: ${INDIA_CODE_URL}`
                  : `The full text of Sec. ${ref.number.toUpperCase()} of this Act is not in the offline library — below is the closest curated provision. Official text: ${INDIA_CODE_URL}`,
              ],
            },
          ];
      return buildCuratedAnswer({
        prov,
        lang,
        mode,
        id,
        disclaimer,
        title: exact ? `${secLabel}: ${lang === 'hi' && prov.hindiTitle ? prov.hindiTitle : prov.title}` : curatedTitle(prov, lang),
        extraBadges: [exact ? 'Section match' : lang === 'hi' ? 'नज़दीकी प्रावधान' : 'Closest provision'],
        lead,
        related: cards.find((c) => c.id !== prov.id) || null,
        dict,
        helpline,
      });
    }
  }

  if (ref && !ref.otherAct) {
    const bare = resolveBareReference(pool, ref);
    let curated: LegalProvision | null = null;
    let newNum: string | null = null;
    if (ref.newCode) {
      curated = curatedFor(STATUTE_FOR_NEW_CODE[ref.newCode], ref.number);
      newNum = ref.number;
    } else if (bare) {
      const rep = parseReplacement(bare.replacement);
      if (rep) {
        newNum = rep.number;
        curated = curatedFor(STATUTE_FOR_NEW_CODE[rep.code], rep.number);
      } else if (STATUTE_FOR_ACT[bare.actCode]) {
        curated = curatedFor(STATUTE_FOR_ACT[bare.actCode]!, bare.number.toLowerCase());
      }
    } else if (!pool.length && (ref.act === 'COI' || ref.kind === 'article')) {
      curated = curatedFor('constitution', ref.number);
    }

    if (curated) {
      const lead = bare ? [bareLeadSection(bare, lang)] : [];
      const rep = shortReplacement(bare?.replacement);
      const newLabel = ref.newCode ? `${ref.newCode} ${ref.number.toUpperCase()}` : null;
      return buildCuratedAnswer({
        prov: curated,
        lang,
        mode,
        id,
        disclaimer,
        title: newLabel
          ? `${newLabel} — ${lang === 'hi' && curated.hindiTitle ? curated.hindiTitle : curated.title}`
          : bare
            ? rep
              ? `${bare.label} (${bare.title}) → ${rep}`
              : `${bare.label} — ${bare.title}`
            : curatedTitle(curated, lang),
        extraBadges: [bare && isRepealed(bare) ? 'Old law → New law' : 'Section match'],
        lead,
        mapping: mappingFor(bare, newNum),
        dict,
        helpline,
      });
    }
    if (bare) {
      const related = pool.find(
        (u) => u.actCode === bare.actCode && u.id !== bare.id && u.number.toLowerCase().startsWith(bare.number.toLowerCase())
      );
      return bareOnlyAnswer(bare, related || null, ctx);
    }
    if (!topIntent) return noMatchAnswer(prompt, ref, { ...ctx, poolLoaded: pool.length > 0 });
  }

  // 2. Topic intent --------------------------------------------------------------------------
  if (topIntent) {
    const provs = topIntent.provisionIds.map((pid) => PROVISION_BY_ID.get(pid)).filter(Boolean) as LegalProvision[];
    const filtered =
      statuteFilter !== 'all' ? provs.filter((p) => p.statuteId === statuteFilter) : [];
    const prov = filtered[0] || provs[0];
    const bareTarget = topIntent.bare?.[0];
    const bare = bareTarget
      ? pool.find((u) => u.actCode === bareTarget.act && u.number.toLowerCase() === bareTarget.number.toLowerCase()) || null
      : null;
    const mapping =
      (topIntent.mappingIds || []).map((mid) => MAPPING_BY_ID.get(mid)).find(Boolean) ||
      mappingFor(bare, parseReplacement(bare?.replacement)?.number || null);
    const secondIntent = intents[1]?.intent;
    const related =
      provs.find((p) => p.id !== prov?.id) ||
      (secondIntent ? PROVISION_BY_ID.get(secondIntent.provisionIds[0]) : undefined) ||
      null;
    if (prov) {
      const rep = shortReplacement(bare?.replacement);
      const label = lang === 'hi' ? topIntent.labelHi : topIntent.labelEn;
      return buildCuratedAnswer({
        prov,
        lang,
        mode,
        id,
        disclaimer,
        title: bare
          ? `${label}: ${bare.label}${rep ? ` → ${rep}` : ''} — ${bare.title}`
          : `${label}: ${curatedTitle(prov, lang)}`,
        extraBadges: [lang === 'hi' ? 'विषय पहचाना गया' : 'Topic match'],
        lead: bare ? [bareLeadSection(bare, lang)] : [],
        mapping,
        related: related && related.id !== prov.id ? related : null,
        dict,
        helpline,
      });
    }
  }

  // 3. Dictionary concept --------------------------------------------------------------------
  if (dict) {
    return {
      id,
      mode,
      title: `${dict.term} (${dict.hindiTerm})`,
      badges: [dict.category, lang === 'hi' ? 'विधिक शब्दकोश' : 'Legal Dictionary'],
      sections: [
        {
          heading: lang === 'hi' ? '1. परिभाषा' : '1. Definition',
          body: [lang === 'hi' ? dict.hindiDefinition : dict.definition, ...(lang === 'bilingual' ? [dict.hindiDefinition] : [])],
        },
        { heading: lang === 'hi' ? '2. आसान हिंग्लिश में' : '2. In simple Hinglish', body: [dict.hinglishExplain] },
        { heading: lang === 'hi' ? '3. संबंधित धारा' : '3. Linked provision', body: [dict.linkedSection] },
      ],
      followUpCues: normalizeCueUserOptions([`Explain ${dict.linkedSection}`, `${dict.term} landmark case`]),
      disclaimer,
    };
  }

  // 3b. A named act without a section number ("Hindu Marriage Act", "RERA") ------------------
  const namedAct = detectOtherAct(normalized);
  const namedCard = namedAct ? PROVISION_BY_ID.get(namedAct.provisionIds[0]) : undefined;

  // 4. Weighted keyword match ----------------------------------------------------------------
  const terms = meaningfulTerms(normalized);
  if (terms.length) {
    const ranked = ALL_PROVISIONS.map((p) => ({
      p,
      s:
        scoreProvision(p, terms) +
        (statuteFilter !== 'all' && p.statuteId === statuteFilter ? 3 : 0) +
        (namedAct?.provisionIds.includes(p.id) ? 8 : 0),
    })).sort((a, b) => b.s - a.s);
    const best = ranked[0];
    const needed = terms.length === 1 ? 6 : 8;
    if (best && best.s >= needed) {
      const second = ranked[1] && ranked[1].s >= needed ? ranked[1].p : null;
      return buildCuratedAnswer({
        prov: best.p,
        lang,
        mode,
        id,
        disclaimer,
        title: curatedTitle(best.p, lang),
        extraBadges: [lang === 'hi' ? 'शब्द मिलान' : 'Keyword match'],
        related: second,
        mapping: null,
        helpline,
      });
    }
    if (pool.length) {
      const hits = searchBareActsSync(pool, prompt, { limit: 3 });
      const top = hits[0];
      if (top) {
        const title = normalizeForMatch(top.title);
        const titleHits = terms.filter((t) => hasPhrase(title, t)).length;
        if (titleHits >= Math.min(2, terms.length)) return bareOnlyAnswer(top, hits[1] || null, ctx);
      }
    }
  }

  if (namedCard) {
    return buildCuratedAnswer({
      prov: namedCard,
      lang,
      mode,
      id,
      disclaimer,
      title: curatedTitle(namedCard, lang),
      extraBadges: [namedAct!.name],
      helpline,
    });
  }

  // 5. Honest fallback ----------------------------------------------------------------------
  return noMatchAnswer(prompt, ref, { ...ctx, poolLoaded: pool.length > 0 });
}
