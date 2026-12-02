import {
  ALL_CRIMINAL_MAPPINGS,
  ALL_PROVISIONS,
  ALL_SMART_STUDY_CHAPTERS,
  ALL_STATUTES,
  CITIZEN_RIGHTS_CHARTER,
  LANDMARK_CASES,
  LEGAL_DICTIONARY,
  MCQ_QUESTIONS,
  STATUTE_BY_ID,
} from '../data';
import { BareActUnit, LanguageMode, McqQuestion, StatuteId } from '../types/legal';
import { searchBareActsSync } from './lawSearch';
import { normalizeCueUserOptions, normalizeSearchQuery } from './pdfAdoptedHelpers';

export type AiToolMode =
  | 'ask'
  | 'explain-section'
  | 'explain-case'
  | 'chapter-notes'
  | 'generate-mcqs'
  | 'exam-questions'
  | 'summarize-doc';

export interface AiStructuredResponse {
  id: string;
  mode: AiToolMode;
  title: string;
  badges: string[];
  sections: {
    heading: string;
    body: string[];
  }[];
  generatedMcqs?: McqQuestion[];
  followUpCues?: string[];
  disclaimer: string;
}

const DISCLAIMER_BY_LANG: Record<LanguageMode, string> = {
  en: 'Academic Legal Aid Notice: Generated for statutory learning and citizen awareness only — NOT personal legal advice. Consult a qualified Advocate / NALSA (15100) for specific litigation.',
  hi: 'शैक्षणिक सूचना: यह उत्तर केवल विधिक अध्ययन एवं नागरिक जागरूकता हेतु है — इसे व्यक्तिगत कानूनी सलाह न मानें। किसी वास्तविक वाद हेतु अधिवक्ता / नालसा (15100) से परामर्श लें।',
  bilingual:
    'Academic Aid Only (शैक्षणिक सहायता मात्र): For legal learning & citizen awareness, NOT personal legal advice (व्यक्तिगत कानूनी सलाह नहीं — नालसा हेल्पलाइन 15100).',
};

function tokenize(query: string): string[] {
  return normalizeSearchQuery(query)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2 || /^\d+$/.test(w));
}

function scoreText(haystack: string, tokens: string[]): number {
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const tk of tokens) {
    if (lower.includes(tk)) {
      score += /^\d+[a-z]?$/.test(tk) ? 6 : tk.length >= 5 ? 4 : 2;
    }
  }
  return score;
}

export function runLegalAiAssistant(params: {
  mode: AiToolMode;
  prompt: string;
  statuteFilter: StatuteId | 'all';
  lang: LanguageMode;
  bareActPool?: BareActUnit[];
}): AiStructuredResponse {
  const { mode, prompt, statuteFilter, lang, bareActPool } = params;
  const cleanPrompt = prompt.trim();
  const tokens = tokenize(cleanPrompt);
  const disclaimer = DISCLAIMER_BY_LANG[lang];
  const id = `ai-${Date.now()}`;

  // 1. SUMMARIZE LEGAL DOCUMENT MODE
  if (mode === 'summarize-doc') {
    const text = cleanPrompt || 'Sample Notice under Section 138 Negotiable Instruments Act demanding payment within 15 days for dishonoured cheque of ₹1,50,000.';
    const words = text.split(/\s+/).filter(Boolean);
    const sentences = text
      .split(/(?<=[.।?!])\s+|\n+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 15);

    const detectedSections = Array.from(
      new Set(
        text.match(
          /\b(?:Section|Sec\.?|Article|Art\.?|Rule|धारा|अनुच्छेद)\s*\d+[A-Za-z()0-9-]*/gi
        ) || []
      )
    );
    const detectedAmounts = Array.from(
      new Set(text.match(/(?:₹|Rs\.?|INR)\s?[\d,]+(?:\s*(?:Lakh|Crore|लाख|करोड़))?/gi) || [])
    );
    const detectedTimelines = Array.from(
      new Set(
        text.match(
          /\b\d+\s*(?:days?|months?|years?|hours?|weeks?|दिन|माह|वर्ष|घंटे)\b/gi
        ) || []
      )
    );

    const riskAlerts: string[] = [];
    const low = text.toLowerCase();
    if (low.includes('138') || low.includes('dishonour') || low.includes('cheque')) {
      riskAlerts.push(
        'Cheque Dishonour Alert (Sec. 138 NI Act): Strict 15-day payment grace window from receipt of notice; non-payment enables criminal complaint within 1 month (Sec. 142).'
      );
    }
    if (low.includes('gpa') || low.includes('power of attorney')) {
      riskAlerts.push(
        'Property Title Caution (Suraj Lamp SC Rule): General Power of Attorney (GPA) or unregistered Agreement does NOT transfer immovable property ownership—verify Registered Sale Deed (Sec. 54 TPA).'
      );
    }
    if (low.includes('indemnif') || low.includes('penalty') || low.includes('forfeit')) {
      riskAlerts.push(
        'Liability & Penalty Clause Detected: Under Secs. 74 & 124 Contract Act, Courts award only reasonable compensation not exceeding stipulated penalty.'
      );
    }
    if (low.includes('arbitrat') || low.includes('jurisdiction')) {
      riskAlerts.push(
        'Dispute Forum Clause Detected: Check exclusive seat of arbitration / territorial court clause before signing.'
      );
    }
    if (low.includes('npa') || low.includes('sarfaesi') || low.includes('13(2)')) {
      riskAlerts.push(
        'SARFAESI Notice Alert: Borrower has right to submit written representation under Sec. 13(3A) during 60-day notice and 45-day DRT appeal under Sec. 17.'
      );
    }
    if (riskAlerts.length === 0) {
      riskAlerts.push(
        'Standard Verification Check: Verify limitation period, proper stamp/registration (if immovable property), and authorized signatory capacity (Sec. 11 Contract Act).'
      );
    }

    return {
      id,
      mode,
      title:
        lang === 'hi'
          ? 'विधिक दस्तावेज़ का संरचित सारांश एवं जोखिम विश्लेषण'
          : 'Structured Legal Document Summary & Clause Analysis',
      badges: [
        `${words.length} Words Analyzed`,
        `${detectedSections.length} Statutory Refs`,
        `${detectedTimelines.length} Timelines`,
      ],
      sections: [
        {
          heading: lang === 'hi' ? '1. मुख्य सार (Plain Summary)' : '1. Executive Plain-Language Summary',
          body:
            sentences.slice(0, 3).length > 0
              ? sentences.slice(0, 3)
              : [text.slice(0, 320)],
        },
        {
          heading:
            lang === 'hi'
              ? '2. पहचाने गए कानून, राशि एवं समय-सीमाएँ'
              : '2. Extracted Statutory Citations, Amounts & Deadlines',
          body: [
            `Statutory References: ${detectedSections.length > 0 ? detectedSections.join(', ') : 'None explicitly numbered (governed by general civil/contract law)'}`,
            `Monetary Values Mentioned: ${detectedAmounts.length > 0 ? detectedAmounts.join(', ') : 'No specific ₹ amount mentioned'}`,
            `Deadlines / Time Periods: ${detectedTimelines.length > 0 ? detectedTimelines.join(', ') : 'No explicit deadline detected'}`,
          ],
        },
        {
          heading:
            lang === 'hi'
              ? '3. महत्वपूर्ण विधिक सतर्कता बिंदु (Key Legal Checkpoints)'
              : '3. Key Legal Obligations & Statutory Checkpoints',
          body: riskAlerts,
        },
      ],
      disclaimer,
    };
  }

  // 2. GENERATE MCQS MODE
  if (mode === 'generate-mcqs') {
    const pool = MCQ_QUESTIONS.filter((q) => {
      if (statuteFilter !== 'all' && q.statuteId !== statuteFilter) return false;
      return true;
    });
    const scored = pool
      .map((q) => ({
        q,
        s:
          tokens.length > 0
            ? scoreText(
                `${q.question} ${q.hindiQuestion} ${q.sectionRef} ${q.explanation}`,
                tokens
              )
            : 1,
      }))
      .sort((a, b) => b.s - a.s);

    const chosen = (scored.some((x) => x.s > 0) ? scored.map((x) => x.q) : pool).slice(0, 5);

    return {
      id,
      mode,
      title:
        lang === 'hi'
          ? `अभ्यास हेतु ${chosen.length} लक्षित विधिक बहुविकल्पीय प्रश्न (MCQs)`
          : `Generated ${chosen.length} Targeted Exam MCQs with Statutory Explanations`,
      badges: [
        statuteFilter === 'all' ? 'Multi-Subject' : STATUTE_BY_ID[statuteFilter].shortName,
        'Interactive Check',
      ],
      sections: [
        {
          heading: lang === 'hi' ? 'निर्देश' : 'How to Attempt Below',
          body: [
            lang === 'hi'
              ? 'नीचे दिए गए प्रत्येक प्रश्न के विकल्प पर क्लिक कर तुरंत अपना उत्तर और धारा-आधारित व्याख्या देखें।'
              : 'Click any option on the generated cards below to instantly verify your answer and read the section-cited explanation.',
          ],
        },
      ],
      generatedMcqs: chosen,
      disclaimer,
    };
  }

  // 3. GENERATE CHAPTER NOTES MODE
  if (mode === 'chapter-notes') {
    const targetStatute =
      statuteFilter !== 'all'
        ? STATUTE_BY_ID[statuteFilter]
        : ALL_STATUTES.find(
            (s) =>
              scoreText(`${s.title} ${s.hindiTitle} ${s.shortName} ${s.tagline}`, tokens) > 0
          ) || ALL_STATUTES[0];

    const smart =
      ALL_SMART_STUDY_CHAPTERS.find((c) => c.statuteId === targetStatute.id) ||
      ALL_SMART_STUDY_CHAPTERS[0];
    const topProvisions = ALL_PROVISIONS.filter((p) => p.statuteId === targetStatute.id).slice(
      0,
      4
    );

    return {
      id,
      mode,
      title: `${targetStatute.title} (${targetStatute.hindiTitle}) — Complete Revision Notes`,
      badges: [
        `Level ${targetStatute.level || 2}`,
        targetStatute.actNumber,
        targetStatute.enforcedDate,
      ],
      sections: [
        {
          heading: '1. Act Overview & Legislative Scope (अधिनियम परिचय)',
          body: [
            targetStatute.overview,
            ...(targetStatute.hindiOverview ? [targetStatute.hindiOverview] : []),
            ...(targetStatute.repealedNote ? [`Reform Note: ${targetStatute.repealedNote}`] : []),
          ],
        },
        {
          heading: '2. Six Core Pillars (6 मुख्य स्तंभ)',
          body: smart.stickyNotes.map(
            (n) => `[${n.tag}] ${n.heading}: ${n.body}`
          ),
        },
        {
          heading: '3. Easy Hinglish Summary & Real-Life Illustration',
          body: [
            ...smart.easyExplanation.hinglishSimpleExplain,
            `Example (${smart.easyExplanation.realLifeStoryTitle}): ${smart.easyExplanation.realLifeStory}`,
            smart.easyExplanation.moralRule,
          ],
        },
        {
          heading: '4. High-Yield Statutory Sections & Case Laws',
          body: topProvisions.map(
            (p) =>
              `${p.sectionLabel} — ${p.title}: ${p.simplifiedPoints[0] || p.statutoryText.slice(0, 220)}`
          ),
        },
        {
          heading: '5. Top Memory Tricks (याद रखने की ट्रिक्स)',
          body: smart.examTenPoints
            .slice(0, 5)
            .map((pt) => `${pt.pointNumber}. ${pt.examPoint} → ${pt.memoryTrick}`),
        },
      ],
      disclaimer,
    };
  }

  // 4. GENERATE DESCRIPTIVE / MAINS EXAM QUESTIONS MODE
  if (mode === 'exam-questions') {
    const targetStatute =
      statuteFilter !== 'all'
        ? STATUTE_BY_ID[statuteFilter]
        : ALL_STATUTES.find(
            (s) => scoreText(`${s.title} ${s.hindiTitle} ${s.shortName}`, tokens) > 0
          ) || ALL_STATUTES[0];
    const provs = ALL_PROVISIONS.filter((p) => p.statuteId === targetStatute.id);
    const p1 = provs[0] || ALL_PROVISIONS[0];
    const p2 = provs[1] || p1;

    return {
      id,
      mode,
      title: `${targetStatute.shortName} — Judiciary / LLB Mains Descriptive Questions & Answer Structure`,
      badges: [targetStatute.shortName, 'Mains 15-Mark & 5-Mark', 'IRAC Model Outline'],
      sections: [
        {
          heading: 'Q1 (15 Marks — Analytical / Problem-Based Mains Question)',
          body: [
            `Question: Critically examine the scope, statutory ingredients, and exceptions under ${p1.sectionLabel} (${p1.title}) of ${targetStatute.title}. Support your answer with judicial precedents and practical illustrations.`,
            `हिंदी प्रश्न: ${targetStatute.hindiTitle} के अंतर्गत ${p1.hindiSectionLabel || p1.sectionLabel} (${p1.hindiTitle || p1.title}) के आवश्यक तत्वों, अपवादों एवं न्यायिक निर्णयों की आलोचनात्मक विवेचना कीजिए।`,
            `Model IRAC Answer Blueprint: (1) Introduction: Enactment objective (${targetStatute.actNumber}); (2) Statutory Text: Cite ${p1.sectionLabel} essentials; (3) Key Principle: ${p1.simplifiedPoints[0] || ''}; (4) Landmark Case: ${p1.landmarkCase ? `${p1.landmarkCase.name} (${p1.landmarkCase.citation}) — ${p1.landmarkCase.principle}` : 'Cite relevant SC precedent'}; (5) Conclusion: Citizen/commercial balance.`,
          ],
        },
        {
          heading: 'Q2 (10 Marks — Applied Scenario Question)',
          body: [
            `Question: Explain the legal position, remedies, and procedural timelines governing ${p2.sectionLabel} (${p2.title}). How have recent amendments or Supreme Court interpretations shaped its enforcement?`,
            `Key Points to Write: ${p2.simplifiedPoints.join(' | ')}`,
          ],
        },
        {
          heading: 'Q3 (5 Marks — Short Notes)',
          body: targetStatute.keyHighlights.map((h, i) => `Short Note ${i + 1}: ${h}`),
        },
      ],
      disclaimer,
    };
  }

  // 5. EXPLAIN CASE LAWS IN HINGLISH MODE
  if (mode === 'explain-case') {
    const rankedCases = LANDMARK_CASES.map((c) => ({
      c,
      s:
        (statuteFilter === 'all' || c.statuteId === statuteFilter ? 2 : 0) +
        scoreText(
          `${c.name} ${c.subjectTag} ${c.linkedProvision} ${c.held} ${c.hindiHeld || ''} ${c.facts}`,
          tokens
        ),
    })).sort((a, b) => b.s - a.s);

    const best = rankedCases[0]?.c || LANDMARK_CASES[0];

    return {
      id,
      mode,
      title: `${best.name} (${best.year}) — Hinglish Case Breakdown`,
      badges: [best.citation, best.court, best.linkedProvision],
      sections: [
        {
          heading: '1. Case की आसान Hinglish कहानी (Facts & Context)',
          body: [
            best.hinglishStory ||
              `Is landmark case mein mudda '${best.subjectTag}' (${best.linkedProvision}) se juda tha. Facts ke mutabik: ${best.facts}`,
            `Core Legal Question (मुख्य विवाद प्रश्न): ${best.issue}`,
          ],
        },
        {
          heading: '2. Supreme Court / Court का फैसला (Ratio Decidendi)',
          body: [
            `English Ratio: ${best.held}`,
            ...(best.hindiHeld ? [`हिंदी सारांश: ${best.hindiHeld}`] : []),
          ],
        },
        {
          heading: '3. Exam में क्यों सबसे ज़रूरी है? (Exam Significance)',
          body: [
            best.significance,
            ...(best.hindiSignificance ? [best.hindiSignificance] : []),
            `Linked Statute: ${STATUTE_BY_ID[best.statuteId].title} — ${best.linkedProvision}`,
          ],
        },
      ],
      disclaimer,
    };
  }

  // 6 & 7. EXPLAIN ANY SECTION / ASK ANY LEGAL QUESTION MODE
  const provRanked = ALL_PROVISIONS.map((p) => ({
    p,
    s:
      (statuteFilter !== 'all' && p.statuteId === statuteFilter ? 5 : 0) +
      scoreText(
        `${p.sectionLabel} ${p.hindiSectionLabel || ''} ${p.numberKey} ${p.title} ${p.hindiTitle || ''} ${p.formerProvision || ''} ${p.statutoryText} ${p.hindiText || ''} ${p.tags.join(' ')}`,
        tokens
      ),
  })).sort((a, b) => b.s - a.s);

  const mapRanked = ALL_CRIMINAL_MAPPINGS.map((m) => ({
    m,
    s: scoreText(
      `${m.oldAct} ${m.oldSection} ${m.newAct} ${m.newSection} ${m.topic} ${m.hindiTopic || ''} ${m.summaryOfChange}`,
      tokens
    ),
  })).sort((a, b) => b.s - a.s);

  const dictRanked = LEGAL_DICTIONARY.map((d) => ({
    d,
    s: scoreText(`${d.term} ${d.hindiTerm} ${d.definition} ${d.linkedSection}`, tokens),
  })).sort((a, b) => b.s - a.s);

  const citizenRanked = CITIZEN_RIGHTS_CHARTER.map((cr) => ({
    cr,
    s: scoreText(
      `${cr.sector} ${cr.titleEn} ${cr.titleHi} ${cr.lawRef} ${cr.pointsEn.join(' ')}`,
      tokens
    ),
  })).sort((a, b) => b.s - a.s);

  const topProv = provRanked[0]?.p || ALL_PROVISIONS[0];
  const topProvScore = provRanked[0]?.s || 0;
  const secondProv = provRanked[1]?.s > 3 ? provRanked[1].p : null;
  const topMap = mapRanked[0]?.s > 3 ? mapRanked[0].m : null;
  const topDict = dictRanked[0]?.s > 3 ? dictRanked[0].d : null;
  const topCitizen = citizenRanked[0]?.s > 3 ? citizenRanked[0].cr : null;
  const groundedBareUnits =
    bareActPool && bareActPool.length > 0 && cleanPrompt
      ? searchBareActsSync(bareActPool, cleanPrompt, { limit: 2 })
      : [];
  const primaryBare = groundedBareUnits[0] || null;

  // If query matches a specific Bare-Act JSON section/article outside the 97 curated cards, answer directly from Grounded Bare-Act JSON (zero hallucination!)
  if (primaryBare && topProvScore < 10) {
    return {
      id,
      mode,
      title: `${primaryBare.label} — ${primaryBare.title}`,
      badges: [
        primaryBare.actCode,
        'Grounded Bare-Act JSON (Offline RAG)',
        primaryBare.status,
      ],
      sections: [
        {
          heading: `1. Verbatim Statutory Text (${primaryBare.actName})`,
          body: [primaryBare.text],
        },
        ...(primaryBare.replacement
          ? [
              {
                heading: '2. 2023 Criminal Sanhita Replacement / Gazette Cross-Reference',
                body: [primaryBare.replacement],
              },
            ]
          : []),
        ...(groundedBareUnits[1]
          ? [
              {
                heading: `3. Related Bare-Act Section: ${groundedBareUnits[1].label} — ${groundedBareUnits[1].title}`,
                body: [groundedBareUnits[1].text.slice(0, 480)],
              },
            ]
          : []),
      ],
      disclaimer,
    };
  }

  const st = STATUTE_BY_ID[topProv.statuteId];

  const sections: AiStructuredResponse['sections'] = [
    {
      heading:
        lang === 'hi'
          ? `1. मुख्य विधिक प्रावधान: ${topProv.hindiSectionLabel || topProv.sectionLabel} (${st.hindiTitle})`
          : `1. Governing Provision: ${topProv.sectionLabel} — ${st.title}`,
      body: [
        lang === 'hi' && topProv.hindiText ? topProv.hindiText : topProv.statutoryText,
        ...(lang === 'bilingual' && topProv.hindiText ? [topProv.hindiText] : []),
      ],
    },
    {
      heading:
        lang === 'hi'
          ? '2. आसान बिंदुवार समझ (Simplified Breakdown & Hinglish Essence)'
          : '2. Simplified Key Rules & Hinglish Essence',
      body: [
        ...(lang === 'hi' && topProv.hindiPoints?.length
          ? topProv.hindiPoints
          : topProv.simplifiedPoints),
        ...(topDict ? [`Quick Hinglish Concept (${topDict.term}): ${topDict.hinglishExplain}`] : []),
      ],
    },
  ];

  if (topMap || topProv.formerProvision) {
    sections.push({
      heading:
        lang === 'hi'
          ? '3. पुराने बनाम नए कानून की तुलना (Old ↔ New Law Comparison)'
          : '3. Old vs. New Statutory Comparison',
      body: [
        ...(topProv.formerProvision ? [`Replaced/Linked Provision: ${topProv.formerProvision}`] : []),
        ...(topMap
          ? [
              `${topMap.oldAct} (${topMap.oldSection}) → ${topMap.newAct} (${topMap.newSection}): ${
                lang === 'hi' && topMap.hindiSummary ? topMap.hindiSummary : topMap.summaryOfChange
              }`,
            ]
          : []),
      ],
    });
  }

  if (topProv.illustration || topProv.landmarkCase || secondProv) {
    sections.push({
      heading:
        lang === 'hi'
          ? '4. दृष्टांत, केस लॉ एवं संबद्ध धाराएँ'
          : '4. Illustration, Landmark Precedent & Related Sections',
      body: [
        ...(topProv.illustration
          ? [
              `Illustration: ${
                lang === 'hi' && topProv.hindiIllustration
                  ? topProv.hindiIllustration
                  : topProv.illustration
              }`,
            ]
          : []),
        ...(topProv.landmarkCase
          ? [
              `Landmark Case — ${topProv.landmarkCase.name} (${topProv.landmarkCase.citation}): ${
                lang === 'hi' && topProv.landmarkCase.hindiPrinciple
                  ? topProv.landmarkCase.hindiPrinciple
                  : topProv.landmarkCase.principle
              }`,
            ]
          : []),
        ...(secondProv
          ? [
              `Also Read: ${secondProv.sectionLabel} (${STATUTE_BY_ID[secondProv.statuteId].shortName}) — ${secondProv.title}`,
            ]
          : []),
        ...(topCitizen ? [`Citizen Helpline & Portal: ${topCitizen.helpline}`] : []),
      ],
    });
  }

  if (primaryBare) {
    sections.push({
      heading: `Grounded Bare-Act JSON Reference (${primaryBare.label} — ${primaryBare.title})`,
      body: [
        primaryBare.text.length > 520
          ? `${primaryBare.text.slice(0, 520)}...`
          : primaryBare.text,
        ...(primaryBare.replacement ? [`2023 Gazette Cross-Link: ${primaryBare.replacement}`] : []),
      ],
    });
  }

  const followUpCues = normalizeCueUserOptions([
    topProv.formerProvision ? `Compare ${topProv.sectionLabel} vs ${topProv.formerProvision}` : '',
    topProv.landmarkCase ? `Landmark Case: ${topProv.landmarkCase.name}` : '',
    secondProv ? `${secondProv.sectionLabel} — ${secondProv.title}` : '',
    primaryBare?.replacement ? `2023 Reform: ${primaryBare.replacement}` : '',
    `${st.shortName} Complete Revision Notes`,
  ]);

  return {
    id,
    mode,
    title: `${topProv.sectionLabel}: ${lang === 'hi' && topProv.hindiTitle ? topProv.hindiTitle : topProv.title}`,
    badges: [
      st.shortName,
      `Level ${st.level || 2}`,
      topProv.instrumentType || st.instrumentCategory || 'Central Act',
    ],
    sections,
    followUpCues,
    disclaimer,
  };
}
