import { FlashcardItem, StatuteId } from '../types/legal';

/**
 * Interactive Infographic Blueprints for Flashcards.
 *
 * Every one of the 21 statutes / topics in ALL_STATUTES gets ONE visual
 * learning poster with exactly 6 radial "point nodes". Each node carries:
 *  - an exact Section / Article badge (EN + HI)
 *  - a bilingual heading + one-line statutory rule
 *  - an exam memory trick
 *  - the ALL_PROVISIONS id it deep-links to in the Statute Reader.
 */

export interface InfographicNode {
  id: string;
  section: string;
  hiSection: string;
  title: string;
  hiTitle: string;
  point: string;
  hiPoint: string;
  trick: string;
  provisionId: string;
}

export interface TopicInfographic {
  statuteId: StatuteId;
  icon: string;
  color: string;
  theme: string;
  hiTheme: string;
  centralIdea: string;
  hiCentralIdea: string;
  mnemonic: string;
  keySections: string[];
  nodes: InfographicNode[];
}

export const TOPIC_INFOGRAPHICS: TopicInfographic[] = [
  // ───────────────────────────── 1. CONSTITUTION ─────────────────────────────
  {
    statuteId: 'constitution',
    icon: '⚖️',
    color: '#f59e0b',
    theme: 'Constitution of India',
    hiTheme: 'भारत का संविधान',
    centralIdea: 'Supreme law: Rights, Remedies, Emergency & Basic Structure',
    hiCentralIdea: 'सर्वोच्च विधि: अधिकार, उपचार, आपातकाल व मूल ढाँचा',
    mnemonic: '14-19-21 = “Equal–Free–Alive”; 32 = Heart & Soul',
    keySections: ['Art. 12', 'Art. 13', 'Art. 14', 'Art. 19', 'Art. 21', 'Art. 21A', 'Art. 32', 'Art. 226', 'Art. 352', 'Art. 368'],
    nodes: [
      {
        id: 'const-n1', section: 'Art. 14', hiSection: 'अनु. 14',
        title: 'Equality Before Law', hiTitle: 'विधि के समक्ष समता',
        point: 'Bars class legislation but allows reasonable classification: intelligible differentia + rational nexus. Arbitrariness itself violates Art. 14 (E.P. Royappa, 1974).',
        hiPoint: 'वर्ग विधान वर्जित, परंतु युक्तियुक्त वर्गीकरण (बोधगम्य अंतर + तर्कसंगत संबंध) अनुमत। मनमानापन स्वयं अनुच्छेद 14 का उल्लंघन है (ई.पी. रोयप्पा, 1974)।',
        trick: 'Classification YES, Class legislation NO.', provisionId: 'const-art-14',
      },
      {
        id: 'const-n2', section: 'Art. 19', hiSection: 'अनु. 19',
        title: 'Six Freedoms', hiTitle: 'छह स्वतंत्रताएँ',
        point: 'Speech, assembly, association, movement, residence & profession — available only to citizens, subject to reasonable restrictions in Art. 19(2)–(6).',
        hiPoint: 'वाक्, सभा, संगम, संचरण, निवास व व्यवसाय की स्वतंत्रता — केवल नागरिकों को, अनुच्छेद 19(2)–(6) के युक्तियुक्त निर्बंधनों के अधीन।',
        trick: '“SAAM-RP”: Speech, Assembly, Association, Movement, Residence, Profession.', provisionId: 'const-art-19',
      },
      {
        id: 'const-n3', section: 'Art. 21', hiSection: 'अनु. 21',
        title: 'Life & Personal Liberty', hiTitle: 'प्राण एवं दैहिक स्वतंत्रता',
        point: 'Procedure must be fair, just & reasonable (Maneka Gandhi, 1978). Privacy is a fundamental right (K.S. Puttaswamy, 2017). Cannot be suspended even in Emergency (Art. 359).',
        hiPoint: 'प्रक्रिया उचित, न्यायसंगत व युक्तियुक्त हो (मेनका गांधी, 1978)। निजता मौलिक अधिकार (पुट्टस्वामी, 2017)। आपातकाल में भी निलंबित नहीं (अनु. 359)।',
        trick: '20 & 21 = Emergency-proof rights.', provisionId: 'const-art-21',
      },
      {
        id: 'const-n4', section: 'Art. 32 & 226', hiSection: 'अनु. 32 व 226',
        title: 'Five Writs', hiTitle: 'पाँच रिट',
        point: 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto. Art. 32 is itself a fundamental right (“heart & soul” — Ambedkar); Art. 226 is wider — FRs “and for any other purpose”.',
        hiPoint: 'बंदी प्रत्यक्षीकरण, परमादेश, प्रतिषेध, उत्प्रेषण, अधिकार-पृच्छा। अनु. 32 स्वयं मौलिक अधिकार (“हृदय व आत्मा”); अनु. 226 व्यापक — “किसी अन्य प्रयोजन” हेतु भी।',
        trick: '“HMP-CQ” — 226 > 32 in scope.', provisionId: 'const-art-32',
      },
      {
        id: 'const-n5', section: 'Arts. 352 · 356 · 360', hiSection: 'अनु. 352 · 356 · 360',
        title: 'Three Emergencies', hiTitle: 'तीन आपातकाल',
        point: 'National (war / external aggression / armed rebellion — 44th Amendment), President’s Rule in States (judicially reviewable — S.R. Bommai, 1994) and Financial Emergency (never imposed).',
        hiPoint: 'राष्ट्रीय (युद्ध / बाह्य आक्रमण / सशस्त्र विद्रोह — 44वाँ संशोधन), राज्यों में राष्ट्रपति शासन (न्यायिक समीक्षा योग्य — एस.आर. बोम्मई, 1994) व वित्तीय आपातकाल (कभी लागू नहीं)।',
        trick: '352-356-360: National · State · Money.', provisionId: 'const-art-352-356',
      },
      {
        id: 'const-n6', section: 'Art. 368', hiSection: 'अनु. 368',
        title: 'Basic Structure', hiTitle: 'मूल ढाँचा सिद्धांत',
        point: 'Parliament may amend any part but cannot destroy the Basic Structure (Kesavananda Bharati, 1973, 13-judge bench). Judicial review, federalism & secularism are part of it.',
        hiPoint: 'संसद किसी भी भाग में संशोधन कर सकती है परंतु मूल ढाँचा नष्ट नहीं कर सकती (केशवानंद भारती, 1973, 13 न्यायाधीश)। न्यायिक पुनर्विलोकन, संघवाद व पंथनिरपेक्षता इसका भाग।',
        trick: 'Amend YES, Destroy NO — Kesavananda 1973.', provisionId: 'const-art-368',
      },
    ],
  },

  // ───────────────────────────── 2. BNSS ─────────────────────────────
  {
    statuteId: 'bnss',
    icon: '🚓',
    color: '#14b8a6',
    theme: 'BNSS 2023 — Criminal Procedure',
    hiTheme: 'BNSS 2023 — दंड प्रक्रिया',
    centralIdea: 'FIR → Arrest → Investigation → Custody → Chargesheet → Bail',
    hiCentralIdea: 'FIR → गिरफ्तारी → अन्वेषण → अभिरक्षा → आरोप-पत्र → जमानत',
    mnemonic: '173 FIR · 176 Forensic · 187 Custody · 193 Chargesheet · 482 AB',
    keySections: ['Sec. 2', 'Sec. 35', 'Sec. 105', 'Sec. 173', 'Sec. 176', 'Sec. 187', 'Sec. 193', 'Sec. 356', 'Sec. 479', 'Sec. 482', 'Sec. 528'],
    nodes: [
      {
        id: 'bnss-n1', section: 'Sec. 173', hiSection: 'धारा 173',
        title: 'Zero FIR & e-FIR', hiTitle: 'ज़ीरो FIR व ई-FIR',
        point: 'FIR can be lodged at ANY police station irrespective of jurisdiction; e-FIR must be signed within 3 days. Preliminary enquiry (14 days) allowed for offences punishable 3–7 years.',
        hiPoint: 'क्षेत्राधिकार से परे किसी भी थाने में FIR; ई-FIR पर 3 दिन में हस्ताक्षर अनिवार्य। 3–7 वर्ष दंडनीय अपराधों में 14 दिन की प्रारंभिक जाँच अनुमत।',
        trick: 'Old CrPC 154 → BNSS 173.', provisionId: 'bnss-sec-173',
      },
      {
        id: 'bnss-n2', section: 'Sec. 35', hiSection: 'धारा 35',
        title: 'Arrest Without Warrant', hiTitle: 'बिना वारंट गिरफ्तारी',
        point: 'Notice of appearance where arrest is not required. For offences below 3 years, an infirm person or one above 60 years cannot be arrested without permission of an officer not below DSP rank.',
        hiPoint: 'आवश्यक न हो तो उपस्थिति नोटिस। 3 वर्ष से कम दंडनीय अपराध में अशक्त या 60 वर्ष से अधिक आयु के व्यक्ति की गिरफ्तारी DSP स्तर की अनुमति से ही।',
        trick: 'Old CrPC 41 → BNSS 35; “60+ needs DSP”.', provisionId: 'bnss-sec-35',
      },
      {
        id: 'bnss-n3', section: 'Sec. 176(3)', hiSection: 'धारा 176(3)',
        title: 'Mandatory Forensics', hiTitle: 'अनिवार्य फॉरेंसिक',
        point: 'For every offence punishable with 7 years or more, a forensic expert must visit the crime scene and the process must be video-recorded (mobile phone allowed).',
        hiPoint: '7 वर्ष या अधिक दंडनीय प्रत्येक अपराध में फॉरेंसिक विशेषज्ञ का घटनास्थल पर जाना व वीडियोग्राफी अनिवार्य।',
        trick: '“7 = Forensic Heaven”.', provisionId: 'bnss-sec-176',
      },
      {
        id: 'bnss-n4', section: 'Sec. 187', hiSection: 'धारा 187',
        title: 'Custody & Default Bail', hiTitle: 'अभिरक्षा व डिफ़ॉल्ट जमानत',
        point: '15 days police custody may be taken in parts within the first 40 / 60 days. Default bail if chargesheet is not filed within 60 days (ordinary) or 90 days (death / life / 10+ years).',
        hiPoint: '15 दिन की पुलिस अभिरक्षा प्रथम 40 / 60 दिनों में टुकड़ों में। 60 दिन (सामान्य) या 90 दिन (मृत्यु / आजीवन / 10+ वर्ष) में आरोप-पत्र न हो तो डिफ़ॉल्ट जमानत।',
        trick: 'Old CrPC 167 → BNSS 187; “15 in 40/60, bail at 60/90”.', provisionId: 'bnss-sec-187',
      },
      {
        id: 'bnss-n5', section: 'Sec. 193', hiSection: 'धारा 193',
        title: 'Chargesheet & Victim Update', hiTitle: 'आरोप-पत्र व पीड़ित सूचना',
        point: 'Police report on completion of investigation; the victim/informant must be informed of investigation progress within 90 days (including by electronic means).',
        hiPoint: 'अन्वेषण पूर्ण होने पर पुलिस रिपोर्ट; पीड़ित/सूचनादाता को 90 दिन के भीतर प्रगति की सूचना (इलेक्ट्रॉनिक माध्यम से भी)।',
        trick: 'Old CrPC 173 → BNSS 193.', provisionId: 'bnss-sec-193',
      },
      {
        id: 'bnss-n6', section: 'Secs. 479 · 482 · 528', hiSection: 'धारा 479 · 482 · 528',
        title: 'Bail & HC Inherent Power', hiTitle: 'जमानत व HC अंतर्निहित शक्ति',
        point: 'First-time undertrials released after serving 1/3 of the maximum sentence (Sec. 479); anticipatory bail (Sec. 482, old 438); High Court inherent/quashing power (Sec. 528, old 482).',
        hiPoint: 'प्रथम बार के विचाराधीन बंदी अधिकतम दंड का 1/3 भोगने पर रिहा (धारा 479); अग्रिम जमानत (धारा 482, पूर्व 438); उच्च न्यायालय की अंतर्निहित शक्ति (धारा 528, पूर्व 482)।',
        trick: 'Trap: BNSS 482 = Anticipatory Bail, NOT quashing!', provisionId: 'bnss-sec-479-480-482-528',
      },
    ],
  },

  // ───────────────────────────── 3. BNS ─────────────────────────────
  {
    statuteId: 'bns',
    icon: '🛡️',
    color: '#ef4444',
    theme: 'BNS 2023 — Substantive Criminal Law',
    hiTheme: 'BNS 2023 — मूल दंड विधि',
    centralIdea: 'Punishments, Body Offences, New Crimes & Property Offences',
    hiCentralIdea: 'दंड, शरीर संबंधी अपराध, नए अपराध व संपत्ति अपराध',
    mnemonic: '4 Community Service · 103 Murder · 111 Organised · 152 Sovereignty · 304 Snatching',
    keySections: ['Sec. 4', 'Sec. 20', 'Secs. 34–44', 'Sec. 63', 'Sec. 69', 'Sec. 101', 'Sec. 103', 'Sec. 106', 'Sec. 111', 'Sec. 113', 'Sec. 152', 'Sec. 304', 'Sec. 318', 'Sec. 356'],
    nodes: [
      {
        id: 'bns-n1', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Six Punishments', hiTitle: 'छह दंड',
        point: 'Death, life imprisonment, rigorous/simple imprisonment, forfeiture of property, fine — and NEW “Community Service” for petty offences.',
        hiPoint: 'मृत्यु, आजीवन कारावास, कठोर/साधारण कारावास, संपत्ति समपहरण, जुर्माना — तथा छोटे अपराधों हेतु नया “सामुदायिक सेवा” दंड।',
        trick: 'Old IPC 53 → BNS 4 (+ Community Service).', provisionId: 'bns-sec-4',
      },
      {
        id: 'bns-n2', section: 'Sec. 103(2)', hiSection: 'धारा 103(2)',
        title: 'Murder & Mob Lynching', hiTitle: 'हत्या व मॉब लिंचिंग',
        point: 'Murder punishable with death or life (Sec. 103(1), old IPC 302). Murder by a group of 5+ on grounds of race, caste, sex, language etc. — death or life for each member.',
        hiPoint: 'हत्या पर मृत्यु या आजीवन (धारा 103(1), पूर्व IPC 302)। 5 या अधिक व्यक्तियों द्वारा जाति, नस्ल, लिंग, भाषा आदि के आधार पर हत्या — प्रत्येक को मृत्यु या आजीवन।',
        trick: 'IPC 302 → BNS 103; “5+ = Lynching”.', provisionId: 'bns-sec-100-103-106',
      },
      {
        id: 'bns-n3', section: 'Sec. 106', hiSection: 'धारा 106',
        title: 'Death by Negligence & Hit-Run', hiTitle: 'उपेक्षा से मृत्यु व हिट-एंड-रन',
        point: 'Rash/negligent death: up to 5 years (registered medical practitioner: up to 2 years). Sec. 106(2): fleeing without reporting to police/magistrate — up to 10 years.',
        hiPoint: 'उतावलेपन/उपेक्षा से मृत्यु: 5 वर्ष तक (पंजीकृत चिकित्सक: 2 वर्ष तक)। धारा 106(2): पुलिस/मजिस्ट्रेट को सूचित किए बिना भागना — 10 वर्ष तक।',
        trick: 'IPC 304A → BNS 106; “5 – 2 – 10”.', provisionId: 'bns-sec-100-103-106',
      },
      {
        id: 'bns-n4', section: 'Sec. 69', hiSection: 'धारा 69',
        title: 'Deceitful Means / False Promise', hiTitle: 'छल या विवाह का झूठा वादा',
        point: 'Sexual intercourse by deceitful means or false promise to marry (without intention to fulfil), not amounting to rape — up to 10 years + fine.',
        hiPoint: 'छलपूर्ण साधन या विवाह के झूठे वादे (पूरा करने की मंशा के बिना) से यौन संबंध, जो बलात्संग नहीं — 10 वर्ष तक + जुर्माना।',
        trick: 'Brand-new offence — no IPC equivalent.', provisionId: 'bns-sec-63-69',
      },
      {
        id: 'bns-n5', section: 'Secs. 111 · 113 · 152', hiSection: 'धारा 111 · 113 · 152',
        title: 'Organised Crime, Terror & Sovereignty', hiTitle: 'संगठित अपराध, आतंक व संप्रभुता',
        point: 'Organised crime (111) and terrorist act (113) now in the general penal code; Sec. 152 punishes acts endangering sovereignty, unity & integrity — the old “sedition” (IPC 124A) is dropped.',
        hiPoint: 'संगठित अपराध (111) व आतंकवादी कृत्य (113) अब सामान्य दंड संहिता में; धारा 152 संप्रभुता, एकता व अखंडता को संकट में डालने वाले कृत्य दंडित — पुराना “राजद्रोह” (IPC 124A) समाप्त।',
        trick: '124A (Sedition) ✗ → 152 (Sovereignty) ✓.', provisionId: 'bns-sec-111-113-152',
      },
      {
        id: 'bns-n6', section: 'Secs. 303 · 304 · 318', hiSection: 'धारा 303 · 304 · 318',
        title: 'Theft, Snatching & Cheating', hiTitle: 'चोरी, छीना-झपटी व छल',
        point: 'Theft (303, old 378/379), NEW offence of Snatching (304) — up to 3 years, Cheating (318, old 415/420) and Defamation (356, old 499/500).',
        hiPoint: 'चोरी (303, पूर्व 378/379), नया अपराध छीना-झपटी (304) — 3 वर्ष तक, छल (318, पूर्व 415/420) व मानहानि (356, पूर्व 499/500)।',
        trick: '“420 is now 318”.', provisionId: 'bns-sec-303-304-316-318-356',
      },
    ],
  },

  // ───────────────────────────── 4. BSA ─────────────────────────────
  {
    statuteId: 'bsa',
    icon: '🔎',
    color: '#8b5cf6',
    theme: 'BSA 2023 — Law of Evidence',
    hiTheme: 'BSA 2023 — साक्ष्य विधि',
    centralIdea: 'Digital Evidence, Confessions, Dying Declaration & Burden of Proof',
    hiCentralIdea: 'डिजिटल साक्ष्य, संस्वीकृति, मृत्युकालिक कथन व सबूत का भार',
    mnemonic: '63 Certificate (old 65B) · 23 Police Confession · 26 Dying Declaration',
    keySections: ['Sec. 2(1)(d)', 'Sec. 4', 'Sec. 22', 'Sec. 23', 'Sec. 26', 'Sec. 57', 'Sec. 61', 'Sec. 63', 'Sec. 104', 'Sec. 109', 'Sec. 121'],
    nodes: [
      {
        id: 'bsa-n1', section: 'Sec. 2(1)(d) · 57', hiSection: 'धारा 2(1)(घ) · 57',
        title: 'Electronic = Primary Evidence', hiTitle: 'इलेक्ट्रॉनिक = प्राथमिक साक्ष्य',
        point: '“Document” includes electronic & digital records (emails, server logs, smartphones, locational data). Electronic records stored or transmitted simultaneously are primary evidence.',
        hiPoint: '“दस्तावेज़” में इलेक्ट्रॉनिक व डिजिटल अभिलेख (ई-मेल, सर्वर लॉग, स्मार्टफोन, लोकेशन डेटा) शामिल। एक साथ संग्रहीत/प्रेषित इलेक्ट्रॉनिक अभिलेख प्राथमिक साक्ष्य।',
        trick: 'Digital record = Document.', provisionId: 'bsa-sec-2-57-61-63',
      },
      {
        id: 'bsa-n2', section: 'Secs. 61 & 63', hiSection: 'धारा 61 व 63',
        title: 'Admissibility Certificate', hiTitle: 'ग्राह्यता प्रमाण-पत्र',
        point: 'Electronic records cannot be denied admissibility merely for being electronic (Sec. 61). Secondary electronic evidence needs a Sec. 63 certificate — Part A by party, Part B by expert (successor to 65B; Arjun Panditrao, 2020).',
        hiPoint: 'केवल इलेक्ट्रॉनिक होने से अग्राह्य नहीं (धारा 61)। द्वितीयक इलेक्ट्रॉनिक साक्ष्य हेतु धारा 63 प्रमाण-पत्र — भाग A पक्षकार, भाग B विशेषज्ञ (पूर्व 65B; अर्जुन पंडितराव, 2020)।',
        trick: 'IEA 65B → BSA 63 (two-part certificate).', provisionId: 'bsa-sec-2-57-61-63',
      },
      {
        id: 'bsa-n3', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Res Gestae', hiTitle: 'रेस जेस्टे',
        point: 'Facts so connected with a fact in issue as to form part of the same transaction are relevant, even if they occurred at different times and places.',
        hiPoint: 'विवाद्यक तथ्य से इतने जुड़े तथ्य कि एक ही संव्यवहार का भाग हों, सुसंगत हैं — भले भिन्न समय व स्थान पर घटे हों।',
        trick: 'IEA 6 → BSA 4 — “Same Transaction”.', provisionId: 'bsa-sec-4-22-23-26',
      },
      {
        id: 'bsa-n4', section: 'Secs. 22 & 23', hiSection: 'धारा 22 व 23',
        title: 'Confession to Police', hiTitle: 'पुलिस के समक्ष संस्वीकृति',
        point: 'Confession caused by inducement/threat is irrelevant (22). Confession to police or in police custody (unless before a Magistrate) is inadmissible — but discovered facts are provable (23 proviso, old Sec. 27).',
        hiPoint: 'उत्प्रेरणा/धमकी से संस्वीकृति असंगत (22)। पुलिस के समक्ष या अभिरक्षा में संस्वीकृति (मजिस्ट्रेट के समक्ष छोड़कर) अग्राह्य — पर खोजा गया तथ्य सिद्ध किया जा सकता है (23 परंतुक, पूर्व धारा 27)।',
        trick: 'IEA 24-25-26-27 → BSA 22-23.', provisionId: 'bsa-sec-4-22-23-26',
      },
      {
        id: 'bsa-n5', section: 'Sec. 26', hiSection: 'धारा 26',
        title: 'Dying Declaration', hiTitle: 'मृत्युकालिक कथन',
        point: 'Statement by a person as to the cause or circumstances of his death is relevant; can be the sole basis of conviction if true and voluntary (no oath / cross-examination needed).',
        hiPoint: 'मृत्यु के कारण या परिस्थितियों पर मृतक का कथन सुसंगत; सत्य व स्वैच्छिक हो तो अकेले दोषसिद्धि का आधार बन सकता है।',
        trick: 'IEA 32(1) → BSA 26 — “Nemo moriturus praesumitur mentire”.', provisionId: 'bsa-sec-4-22-23-26',
      },
      {
        id: 'bsa-n6', section: 'Secs. 104 · 109 · 121', hiSection: 'धारा 104 · 109 · 121',
        title: 'Burden of Proof & Estoppel', hiTitle: 'सबूत का भार व विबंध',
        point: 'Whoever asserts must prove (104); fact especially within a person’s knowledge must be proved by him (109); a person who induced belief by representation is estopped from denying it (121).',
        hiPoint: 'जो दावा करे वही सिद्ध करे (104); विशेषतः किसी के ज्ञान में तथ्य उसी को सिद्ध करना होगा (109); अभ्यावेदन से विश्वास कराने वाला उससे मुकर नहीं सकता (121)।',
        trick: 'IEA 101 · 106 · 115 → BSA 104 · 109 · 121.', provisionId: 'bsa-sec-104-121',
      },
    ],
  },

  // ───────────────────────────── 5. CONTRACT ─────────────────────────────
  {
    statuteId: 'contract',
    icon: '📜',
    color: '#3b82f6',
    theme: 'Indian Contract Act, 1872',
    hiTheme: 'भारतीय संविदा अधिनियम, 1872',
    centralIdea: 'Offer + Acceptance + Consideration + Capacity + Free Consent = Contract',
    hiCentralIdea: 'प्रस्ताव + स्वीकृति + प्रतिफल + सक्षमता + स्वतंत्र सहमति = संविदा',
    mnemonic: '“All Contracts are Agreements, but not all Agreements are Contracts” — Sec. 10',
    keySections: ['Sec. 2', 'Sec. 4', 'Sec. 10', 'Sec. 11', 'Secs. 13–22', 'Sec. 23', 'Sec. 25', 'Sec. 56', 'Secs. 68–72', 'Sec. 73', 'Sec. 74', 'Sec. 124', 'Sec. 126', 'Sec. 148', 'Sec. 182'],
    nodes: [
      {
        id: 'ica-n1', section: 'Sec. 10', hiSection: 'धारा 10',
        title: 'Essentials of Valid Contract', hiTitle: 'वैध संविदा के आवश्यक तत्व',
        point: 'Agreement made by free consent of competent parties, for lawful consideration and lawful object, and not expressly declared void.',
        hiPoint: 'सक्षम पक्षकारों की स्वतंत्र सहमति से, विधिपूर्ण प्रतिफल व उद्देश्य हेतु किया गया करार, जो स्पष्टतः शून्य घोषित न हो।',
        trick: '“Free–Competent–Lawful–Not Void”.', provisionId: 'ica-sec-10-12',
      },
      {
        id: 'ica-n2', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Postal Rule', hiTitle: 'डाक नियम',
        point: 'Acceptance is complete against the proposer when posted (put in transmission), and against the acceptor when it comes to the knowledge of the proposer.',
        hiPoint: 'स्वीकृति प्रस्तावक के विरुद्ध प्रेषण में डालते ही पूर्ण, तथा स्वीकर्ता के विरुद्ध तब जब प्रस्तावक को ज्ञात हो।',
        trick: 'Proposer bound on POSTING.', provisionId: 'ica-sec-3-9',
      },
      {
        id: 'ica-n3', section: 'Sec. 11', hiSection: 'धारा 11',
        title: 'Minor’s Agreement', hiTitle: 'अवयस्क का करार',
        point: 'A minor’s agreement is void ab initio (Mohori Bibee v. Dharmodas Ghose, 1903); no ratification on attaining majority; no estoppel against a minor.',
        hiPoint: 'अवयस्क का करार प्रारंभ से शून्य (मोहरी बीबी बनाम धर्मोदास घोष, 1903); वयस्क होने पर अनुसमर्थन नहीं; अवयस्क के विरुद्ध विबंध नहीं।',
        trick: 'Minor = VOID, not voidable.', provisionId: 'ica-sec-10-12',
      },
      {
        id: 'ica-n4', section: 'Sec. 25', hiSection: 'धारा 25',
        title: 'No Consideration, No Contract', hiTitle: 'प्रतिफल नहीं तो संविदा नहीं',
        point: 'Exceptions: (1) natural love & affection in registered writing, (2) compensation for past voluntary service, (3) written promise to pay a time-barred debt. Gifts actually made are valid.',
        hiPoint: 'अपवाद: (1) पंजीकृत लिखित में नैसर्गिक प्रेम व स्नेह, (2) पूर्व स्वैच्छिक सेवा का प्रतिकर, (3) कालबाधित ऋण चुकाने का लिखित वचन। दिए गए दान वैध।',
        trick: '“Love – Past – Time-barred”.', provisionId: 'ica-sec-23-25',
      },
      {
        id: 'ica-n5', section: 'Sec. 56', hiSection: 'धारा 56',
        title: 'Doctrine of Frustration', hiTitle: 'विफलता का सिद्धांत',
        point: 'An act becoming impossible or unlawful after the contract is made renders the contract void (Satyabrata Ghose v. Mugneeram Bangur, 1954).',
        hiPoint: 'संविदा के बाद कार्य असंभव या विधिविरुद्ध हो जाए तो संविदा शून्य (सत्यव्रत घोष बनाम मुगनीराम बांगुर, 1954)।',
        trick: 'Supervening impossibility = Void.', provisionId: 'ica-sec-31-36-56',
      },
      {
        id: 'ica-n6', section: 'Secs. 73 & 74', hiSection: 'धारा 73 व 74',
        title: 'Damages for Breach', hiTitle: 'भंग पर क्षतिपूर्ति',
        point: 'Compensation for loss arising naturally or within contemplation of parties — not remote/indirect loss (Hadley v. Baxendale). Sec. 74: reasonable compensation not exceeding the stipulated amount.',
        hiPoint: 'स्वाभाविक रूप से या पक्षकारों के अनुमान में उत्पन्न हानि का प्रतिकर — दूरस्थ हानि नहीं (हैडली बनाम बैक्सेंडेल)। धारा 74: निर्धारित राशि से अनधिक युक्तियुक्त प्रतिकर।',
        trick: 'Natural ✓ Remote ✗.', provisionId: 'ica-sec-73-75',
      },
    ],
  },

  // ───────────────────────────── 6. SALE OF GOODS ─────────────────────────────
  {
    statuteId: 'soga',
    icon: '📦',
    color: '#10b981',
    theme: 'Sale of Goods Act, 1930',
    hiTheme: 'माल विक्रय अधिनियम, 1930',
    centralIdea: 'Goods → Sale → Conditions → Ownership & Risk → Nemo Dat → Unpaid Seller',
    hiCentralIdea: 'माल → विक्रय → शर्तें → स्वामित्व व जोखिम → निमो डैट → अदत्त विक्रेता',
    mnemonic: '“Res perit domino” — risk follows ownership (Sec. 26)',
    keySections: ['Sec. 2(7)', 'Sec. 4', 'Sec. 12', 'Sec. 16', 'Sec. 20', 'Sec. 26', 'Sec. 27', 'Sec. 45', 'Sec. 47', 'Sec. 50', 'Sec. 54'],
    nodes: [
      {
        id: 'soga-n1', section: 'Sec. 2(7)', hiSection: 'धारा 2(7)',
        title: 'Meaning of Goods', hiTitle: 'माल का अर्थ',
        point: 'Every kind of movable property other than actionable claims and money — includes stocks & shares, growing crops, grass and things attached to land agreed to be severed.',
        hiPoint: 'अनुयोज्य दावों व धन को छोड़ हर प्रकार की चल संपत्ति — स्टॉक व शेयर, उगती फसल, घास व भूमि से जुड़ी वे वस्तुएँ जिन्हें अलग करने का करार हो।',
        trick: 'Goods ≠ Money ≠ Actionable claims.', provisionId: 'soga-sec-2',
      },
      {
        id: 'soga-n2', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Sale vs. Agreement to Sell', hiTitle: 'विक्रय बनाम विक्रय करार',
        point: 'Sale = property passes now (executed, jus in rem). Agreement to sell = property passes in future or on conditions (executory, jus in personam).',
        hiPoint: 'विक्रय = स्वामित्व तुरंत अंतरित (निष्पादित, जस इन रेम)। विक्रय करार = भविष्य में या शर्त पूरी होने पर (निष्पाद्य, जस इन पर्सोनम)।',
        trick: 'Sale = NOW; Agreement = LATER.', provisionId: 'soga-sec-4-10',
      },
      {
        id: 'soga-n3', section: 'Secs. 12 & 16', hiSection: 'धारा 12 व 16',
        title: 'Condition, Warranty & Caveat Emptor', hiTitle: 'शर्त, वारंटी व क्रेता सावधान',
        point: 'Condition is essential (breach → repudiate); warranty is collateral (breach → damages only). Caveat emptor applies, except fitness for purpose relying on seller’s skill, merchantable quality, usage of trade, and fraud.',
        hiPoint: 'शर्त अनिवार्य (भंग → अस्वीकार); वारंटी आनुषंगिक (भंग → केवल क्षतिपूर्ति)। क्रेता सावधान लागू, अपवाद — विक्रेता के कौशल पर प्रयोजन हेतु उपयुक्तता, वाणिज्यिक गुणवत्ता, व्यापार प्रथा व कपट।',
        trick: 'Condition = Root; Warranty = Branch.', provisionId: 'soga-sec-11-17',
      },
      {
        id: 'soga-n4', section: 'Secs. 20 & 26', hiSection: 'धारा 20 व 26',
        title: 'Passing of Property & Risk', hiTitle: 'स्वामित्व व जोखिम का अंतरण',
        point: 'In unconditional sale of specific goods in deliverable state, property passes when the contract is made — even if payment/delivery is postponed. Risk prima facie passes with property.',
        hiPoint: 'सुपुर्दगी योग्य विनिर्दिष्ट माल के बिना शर्त विक्रय में स्वामित्व संविदा होते ही अंतरित — भले भुगतान/सुपुर्दगी बाद में हो। जोखिम प्रथमदृष्टया स्वामित्व के साथ।',
        trick: 'Risk follows Property — res perit domino.', provisionId: 'soga-sec-18-26',
      },
      {
        id: 'soga-n5', section: 'Sec. 27', hiSection: 'धारा 27',
        title: 'Nemo Dat Quod Non Habet', hiTitle: 'निमो डैट क्वॉड नॉन हैबेट',
        point: 'No one can give a better title than he himself has. Exceptions protect bona fide buyers: mercantile agent, joint owner, estoppel, voidable contract (Sec. 29), seller/buyer in possession.',
        hiPoint: 'कोई अपने से बेहतर स्वत्व नहीं दे सकता। अपवाद सद्भावी क्रेता की रक्षा करते हैं: वाणिज्यिक अभिकर्ता, संयुक्त स्वामी, विबंध, शून्यकरणीय संविदा (धारा 29), कब्ज़े में विक्रेता/क्रेता।',
        trick: 'Thief cannot pass title.', provisionId: 'soga-sec-27-30',
      },
      {
        id: 'soga-n6', section: 'Secs. 45–54', hiSection: 'धारा 45–54',
        title: 'Rights of Unpaid Seller', hiTitle: 'अदत्त विक्रेता के अधिकार',
        point: 'Against goods: Lien (Sec. 47) while in possession, Stoppage in Transit (Sec. 50) if buyer insolvent, and Resale (Sec. 54). Against buyer: suit for price & damages.',
        hiPoint: 'माल के विरुद्ध: कब्ज़े में रहते धारणाधिकार (धारा 47), क्रेता दिवालिया हो तो मार्गस्थ रोक (धारा 50) व पुनर्विक्रय (धारा 54)। क्रेता के विरुद्ध: मूल्य व क्षतिपूर्ति का वाद।',
        trick: '“L-S-R”: Lien, Stoppage, Resale.', provisionId: 'soga-sec-45-54',
      },
    ],
  },

  // ───────────────────────────── 7. PARTNERSHIP ─────────────────────────────
  {
    statuteId: 'partnership',
    icon: '🤝',
    color: '#f97316',
    theme: 'Indian Partnership Act, 1932',
    hiTheme: 'भारतीय भागीदारी अधिनियम, 1932',
    centralIdea: 'Agreement + Business + Profit Sharing + Mutual Agency',
    hiCentralIdea: 'करार + व्यवसाय + लाभ बँटवारा + पारस्परिक अभिकरण',
    mnemonic: 'Mutual Agency = True Test (Sec. 6); No Registration = No Suit (Sec. 69)',
    keySections: ['Sec. 4', 'Sec. 5', 'Sec. 6', 'Sec. 7', 'Sec. 19', 'Sec. 25', 'Sec. 28', 'Sec. 30', 'Secs. 39–44', 'Sec. 69'],
    nodes: [
      {
        id: 'ipa-n1', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Definition of Partnership', hiTitle: 'भागीदारी की परिभाषा',
        point: 'Relation between persons who agree to share profits of a business carried on by all or any of them acting for all. Arises from contract, not status (Sec. 5).',
        hiPoint: 'उन व्यक्तियों का संबंध जो सभी द्वारा या सबकी ओर से किसी एक द्वारा चलाए व्यवसाय के लाभ बाँटने का करार करें। संविदा से उत्पन्न, प्रास्थिति से नहीं (धारा 5)।',
        trick: 'Contract, not Status.', provisionId: 'ipa-sec-4-6-7',
      },
      {
        id: 'ipa-n2', section: 'Sec. 6', hiSection: 'धारा 6',
        title: 'True Test — Mutual Agency', hiTitle: 'सच्ची कसौटी — पारस्परिक अभिकरण',
        point: 'Mere sharing of profits is not conclusive; the real relation of the parties is decisive — each partner is both principal and agent (Cox v. Hickman).',
        hiPoint: 'केवल लाभ बाँटना निर्णायक नहीं; पक्षकारों का वास्तविक संबंध निर्णायक — प्रत्येक भागीदार स्वामी भी और अभिकर्ता भी (कॉक्स बनाम हिकमैन)।',
        trick: 'Each partner = Principal + Agent.', provisionId: 'ipa-sec-4-6-7',
      },
      {
        id: 'ipa-n3', section: 'Sec. 7', hiSection: 'धारा 7',
        title: 'Partnership at Will', hiTitle: 'इच्छाधीन भागीदारी',
        point: 'Where no provision is made for duration or determination, the partnership is “at will” and any partner may dissolve it by written notice to all other partners.',
        hiPoint: 'अवधि या समाप्ति का प्रावधान न हो तो भागीदारी “इच्छाधीन” — कोई भी भागीदार अन्य सभी को लिखित सूचना देकर विघटित कर सकता है।',
        trick: 'No term fixed = At Will.', provisionId: 'ipa-sec-4-6-7',
      },
      {
        id: 'ipa-n4', section: 'Secs. 25 & 28', hiSection: 'धारा 25 व 28',
        title: 'Unlimited Liability & Holding Out', hiTitle: 'असीमित दायित्व व प्रदर्शन',
        point: 'Every partner is jointly and severally liable for all acts of the firm while a partner. A person who holds himself out as a partner is liable to those who gave credit on that faith (estoppel).',
        hiPoint: 'प्रत्येक भागीदार फर्म के सभी कार्यों हेतु संयुक्त व पृथक रूप से उत्तरदायी। स्वयं को भागीदार दर्शाने वाला उस विश्वास पर उधार देने वालों के प्रति उत्तरदायी (विबंध)।',
        trick: 'Joint + Several + Unlimited.', provisionId: 'ipa-sec-19-25-28-30',
      },
      {
        id: 'ipa-n5', section: 'Sec. 30', hiSection: 'धारा 30',
        title: 'Minor Admitted to Benefits', hiTitle: 'लाभ हेतु प्रवेशित अवयस्क',
        point: 'A minor cannot be a partner but may be admitted to benefits with consent of all partners; liability limited to his share. Must elect within 6 months of majority to become/not become partner.',
        hiPoint: 'अवयस्क भागीदार नहीं बन सकता, पर सबकी सहमति से लाभ हेतु प्रवेशित; दायित्व अंश तक सीमित। वयस्क होने के 6 माह में भागीदार बनने/न बनने का चुनाव करे।',
        trick: 'Minor: Benefits ✓, Partner ✗, Elect in 6 months.', provisionId: 'ipa-sec-19-25-28-30',
      },
      {
        id: 'ipa-n6', section: 'Sec. 69', hiSection: 'धारा 69',
        title: 'Effect of Non-Registration', hiTitle: 'अपंजीकरण का प्रभाव',
        point: 'Registration is optional but an unregistered firm cannot sue third parties, and a partner cannot sue the firm or co-partners, to enforce contractual rights. Dissolution modes: Secs. 39–44.',
        hiPoint: 'पंजीकरण वैकल्पिक, पर अपंजीकृत फर्म तृतीय पक्ष पर तथा भागीदार फर्म/सहभागीदार पर संविदात्मक अधिकार हेतु वाद नहीं कर सकते। विघटन के ढंग: धारा 39–44।',
        trick: 'No Registration = No Suit (but can be sued).', provisionId: 'ipa-sec-39-44-69',
      },
    ],
  },

  // ───────────────────────────── 8. COMPANIES ─────────────────────────────
  {
    statuteId: 'companies',
    icon: '🏢',
    color: '#6366f1',
    theme: 'Companies Act, 2013',
    hiTheme: 'कंपनी अधिनियम, 2013',
    centralIdea: 'Separate Legal Person · Veil · OPC · Ultra Vires · Turquand · CSR',
    hiCentralIdea: 'पृथक विधिक व्यक्ति · आवरण · OPC · अधिकारातीत · टर्क्वांड · CSR',
    mnemonic: 'CSR trigger “500 – 1000 – 5” Crore → spend 2%',
    keySections: ['Sec. 2(62)', 'Sec. 2(85)', 'Sec. 3', 'Sec. 4', 'Sec. 5', 'Sec. 8', 'Sec. 9', 'Sec. 135', 'Sec. 149', 'Sec. 166'],
    nodes: [
      {
        id: 'ca-n1', section: 'Sec. 9', hiSection: 'धारा 9',
        title: 'Separate Legal Entity', hiTitle: 'पृथक विधिक अस्तित्व',
        point: 'On registration a company becomes a body corporate with perpetual succession, distinct from its members (Salomon v. Salomon & Co., 1897).',
        hiPoint: 'पंजीकरण पर कंपनी शाश्वत उत्तराधिकार वाला निगमित निकाय बनती है, सदस्यों से भिन्न (सॉलोमन बनाम सॉलोमन, 1897)।',
        trick: 'Company ≠ Shareholders.', provisionId: 'ca-sec-2-3-8-9',
      },
      {
        id: 'ca-n2', section: 'Lifting the Veil', hiSection: 'आवरण हटाना',
        title: 'Piercing the Corporate Veil', hiTitle: 'कॉर्पोरेट आवरण भेदन',
        point: 'Courts disregard separate personality for fraud, tax evasion, sham/façade companies, enemy character or public interest; statute also lifts it (e.g., Sec. 339 fraudulent conduct on winding up).',
        hiPoint: 'धोखाधड़ी, कर-वंचना, दिखावटी कंपनी, शत्रु चरित्र या लोकहित में न्यायालय पृथक व्यक्तित्व की उपेक्षा करते हैं; विधि भी हटाती है (जैसे धारा 339 परिसमापन में कपटपूर्ण आचरण)।',
        trick: 'Veil hides honesty, not fraud.', provisionId: 'ca-sec-2-3-8-9',
      },
      {
        id: 'ca-n3', section: 'Secs. 2(62) · 3 · 8', hiSection: 'धारा 2(62) · 3 · 8',
        title: 'OPC & Section 8 Company', hiTitle: 'OPC व धारा 8 कंपनी',
        point: 'One Person Company: a private company with only one member — a natural person & Indian citizen — with a nominee. Sec. 8 companies promote charity, art, science etc. and cannot pay dividends.',
        hiPoint: 'एक व्यक्ति कंपनी: केवल एक सदस्य (भारतीय नागरिक प्राकृतिक व्यक्ति) व नॉमिनी वाली निजी कंपनी। धारा 8 कंपनियाँ दान, कला, विज्ञान आदि हेतु, लाभांश नहीं।',
        trick: 'OPC = 2(62); Small Co. = 2(85).', provisionId: 'ca-sec-2-3-8-9',
      },
      {
        id: 'ca-n4', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Doctrine of Ultra Vires', hiTitle: 'अधिकारातीत सिद्धांत',
        point: 'Acts beyond the objects clause of the Memorandum of Association are void and cannot be ratified even unanimously (Ashbury Railway Carriage v. Riche, 1875).',
        hiPoint: 'संगम-ज्ञापन (MoA) के उद्देश्य खंड से बाहर कार्य शून्य हैं और सर्वसम्मति से भी अनुसमर्थित नहीं (एशबरी रेलवे बनाम रिच, 1875)।',
        trick: 'Ultra vires = Void, never ratified.', provisionId: 'ca-sec-4-5-135-166',
      },
      {
        id: 'ca-n5', section: 'Sec. 5 · Turquand Rule', hiSection: 'धारा 5 · टर्क्वांड नियम',
        title: 'Indoor Management', hiTitle: 'आंतरिक प्रबंध सिद्धांत',
        point: 'Outsiders are deemed to know the public documents (MoA/AoA — Constructive Notice) but may assume internal formalities were complied with (Royal British Bank v. Turquand) unless they knew of irregularity or forgery.',
        hiPoint: 'बाहरी व्यक्ति सार्वजनिक दस्तावेज़ों (MoA/AoA) से अवगत माने जाते हैं (रचनात्मक सूचना), पर मान सकते हैं कि आंतरिक औपचारिकताएँ पूरी हैं (टर्क्वांड) — जब तक अनियमितता/कूटरचना का ज्ञान न हो।',
        trick: 'Constructive Notice protects company; Indoor Management protects outsider.', provisionId: 'ca-sec-4-5-135-166',
      },
      {
        id: 'ca-n6', section: 'Secs. 135 · 149 · 166', hiSection: 'धारा 135 · 149 · 166',
        title: 'CSR & Directors’ Duties', hiTitle: 'CSR व निदेशकों के कर्तव्य',
        point: 'CSR: Net Worth ≥ ₹500 Cr or Turnover ≥ ₹1,000 Cr or Net Profit ≥ ₹5 Cr → spend 2% of average net profit of last 3 years. Listed companies need 1/3 independent directors (149); fiduciary duties in Sec. 166.',
        hiPoint: 'CSR: निवल मूल्य ≥ ₹500 करोड़ या टर्नओवर ≥ ₹1,000 करोड़ या शुद्ध लाभ ≥ ₹5 करोड़ → पिछले 3 वर्षों के औसत शुद्ध लाभ का 2%। सूचीबद्ध कंपनी में 1/3 स्वतंत्र निदेशक (149); धारा 166 में न्यासी कर्तव्य।',
        trick: '“500 – 1000 – 5 → 2%”.', provisionId: 'ca-sec-4-5-135-166',
      },
    ],
  },

  // ───────────────────────────── 9. NI ACT ─────────────────────────────
  {
    statuteId: 'nia',
    icon: '🧾',
    color: '#0ea5e9',
    theme: 'Negotiable Instruments Act, 1881',
    hiTheme: 'परक्राम्य लिखत अधिनियम, 1881',
    centralIdea: 'Note · Bill · Cheque · Holder in Due Course · Sec. 138 Cheque Bounce',
    hiCentralIdea: 'वचन-पत्र · विनिमय-पत्र · चेक · सम्यक अनुक्रम धारक · धारा 138 चेक बाउंस',
    mnemonic: 'Sec. 138 timeline “3 months – 30 days – 15 days – 1 month”',
    keySections: ['Sec. 4', 'Sec. 5', 'Sec. 6', 'Sec. 9', 'Sec. 118', 'Sec. 138', 'Sec. 139', 'Sec. 141', 'Sec. 143A', 'Sec. 148'],
    nodes: [
      {
        id: 'nia-n1', section: 'Sec. 4', hiSection: 'धारा 4',
        title: 'Promissory Note', hiTitle: 'वचन-पत्र',
        point: 'An unconditional written undertaking, signed by the maker, to pay a certain sum of money only to, or to the order of, a certain person or bearer. Two parties: maker & payee.',
        hiPoint: 'रचयिता द्वारा हस्ताक्षरित, किसी निश्चित व्यक्ति या उसके आदेश पर निश्चित धनराशि चुकाने का बिना शर्त लिखित वचन। दो पक्ष: रचयिता व आदाता।',
        trick: 'Note = Promise (2 parties).', provisionId: 'nia-sec-4-5-6-9-118',
      },
      {
        id: 'nia-n2', section: 'Secs. 5 & 6', hiSection: 'धारा 5 व 6',
        title: 'Bill of Exchange & Cheque', hiTitle: 'विनिमय-पत्र व चेक',
        point: 'Bill = unconditional order (drawer, drawee, payee). Cheque = bill drawn on a specified banker, payable on demand — includes electronic cheques & truncated cheques.',
        hiPoint: 'विनिमय-पत्र = बिना शर्त आदेश (लेखीवाल, ऊपरवाल, आदाता)। चेक = निर्दिष्ट बैंकर पर लिखा, माँग पर देय विनिमय-पत्र — इलेक्ट्रॉनिक व ट्रंकेटेड चेक सहित।',
        trick: 'Bill = Order (3 parties); Cheque = Bill on Bank.', provisionId: 'nia-sec-4-5-6-9-118',
      },
      {
        id: 'nia-n3', section: 'Sec. 9', hiSection: 'धारा 9',
        title: 'Holder in Due Course', hiTitle: 'सम्यक अनुक्रम धारक',
        point: 'A holder who obtains the instrument for consideration, before maturity, in good faith and without notice of defect in title — gets a title free from prior defects.',
        hiPoint: 'वह धारक जो प्रतिफल हेतु, परिपक्वता से पहले, सद्भाव में तथा स्वत्व दोष की सूचना के बिना लिखत प्राप्त करे — पूर्व दोषों से मुक्त स्वत्व पाता है।',
        trick: '“Value – Before maturity – Good faith”.', provisionId: 'nia-sec-4-5-6-9-118',
      },
      {
        id: 'nia-n4', section: 'Sec. 138', hiSection: 'धारा 138',
        title: 'Cheque Bounce Offence', hiTitle: 'चेक अनादरण अपराध',
        point: 'Present within 3 months → legal demand notice within 30 days of return memo → drawer gets 15 days to pay → complaint within 1 month thereafter. Punishment: up to 2 years or twice the amount, or both.',
        hiPoint: '3 माह में प्रस्तुत → रिटर्न मेमो से 30 दिन में माँग नोटिस → भुगतान हेतु 15 दिन → उसके बाद 1 माह में परिवाद। दंड: 2 वर्ष तक या राशि का दोगुना, या दोनों।',
        trick: '“3M – 30D – 15D – 1M”.', provisionId: 'nia-sec-138-148',
      },
      {
        id: 'nia-n5', section: 'Sec. 139', hiSection: 'धारा 139',
        title: 'Reverse Presumption', hiTitle: 'विपरीत उपधारणा',
        point: 'Court presumes the cheque was issued for a legally enforceable debt; the accused must rebut on preponderance of probabilities (Rangappa v. Sri Mohan, 2010).',
        hiPoint: 'न्यायालय उपधारणा करता है कि चेक विधिक रूप से प्रवर्तनीय ऋण हेतु दिया गया; अभियुक्त को संभाव्यता की प्रबलता पर खंडन करना होगा (रंगप्पा बनाम श्री मोहन, 2010)।',
        trick: 'Burden on ACCUSED.', provisionId: 'nia-sec-138-148',
      },
      {
        id: 'nia-n6', section: 'Secs. 141 · 143A · 148', hiSection: 'धारा 141 · 143A · 148',
        title: 'Company Liability & 20% Relief', hiTitle: 'कंपनी दायित्व व 20% राहत',
        point: 'Directors in charge of business are vicariously liable (141). Trial court may order interim compensation up to 20% (143A); appellate court may direct deposit of minimum 20% of fine/compensation (148).',
        hiPoint: 'व्यवसाय के प्रभारी निदेशक प्रतिनिधिक रूप से उत्तरदायी (141)। विचारण न्यायालय 20% तक अंतरिम प्रतिकर (143A); अपील न्यायालय न्यूनतम 20% जमा का निर्देश (148)।',
        trick: '143A & 148 = “20% twins”.', provisionId: 'nia-sec-138-148',
      },
    ],
  },

  // ───────────────────────────── 10. PROPERTY ─────────────────────────────
  {
    statuteId: 'property',
    icon: '🏠',
    color: '#ca8a04',
    theme: 'Property, Registration & RERA',
    hiTheme: 'संपत्ति, पंजीकरण व RERA',
    centralIdea: 'Sale Deed → Registration → Lis Pendens → Part Performance → RERA → Specific Relief',
    hiCentralIdea: 'बैनामा → पंजीकरण → लिस पेंडेंस → भागिक पालन → RERA → विनिर्दिष्ट अनुतोष',
    mnemonic: 'GPA ≠ Ownership (Suraj Lamp 2011); RERA = 70% Escrow',
    keySections: ['TPA Sec. 41', 'TPA Sec. 52', 'TPA Sec. 53A', 'TPA Sec. 54', 'Reg. Sec. 17', 'Reg. Sec. 23', 'RERA Sec. 4', 'RERA Sec. 18', 'SRA Sec. 10', 'LARR 2013'],
    nodes: [
      {
        id: 'prop-n1', section: 'TPA Sec. 54', hiSection: 'TPA धारा 54',
        title: 'Sale Needs Registered Deed', hiTitle: 'विक्रय हेतु पंजीकृत विलेख',
        point: 'Sale of immovable property worth ₹100 or more can be made only by a registered instrument. GPA / agreement-to-sell / will transfers do not confer title (Suraj Lamp v. State of Haryana, 2011).',
        hiPoint: '₹100 या अधिक की अचल संपत्ति का विक्रय केवल पंजीकृत लिखत से। GPA / विक्रय करार / वसीयत से स्वत्व नहीं मिलता (सूरज लैंप बनाम हरियाणा राज्य, 2011)।',
        trick: 'GPA ≠ Sale.', provisionId: 'property-tpa-reg-easement-stamp',
      },
      {
        id: 'prop-n2', section: 'TPA Sec. 52', hiSection: 'TPA धारा 52',
        title: 'Lis Pendens', hiTitle: 'लिस पेंडेंस (वाद लंबन)',
        point: 'During pendency of a suit in which right to immovable property is directly in question, the property cannot be transferred so as to affect the rights of the other party under the decree.',
        hiPoint: 'जिस वाद में अचल संपत्ति का अधिकार सीधे प्रश्नगत है, उसके लंबित रहते संपत्ति का अंतरण दूसरे पक्ष के डिक्री अधिकारों को प्रभावित नहीं कर सकता।',
        trick: 'Buyer during suit takes subject to decree.', provisionId: 'property-tpa-reg-easement-stamp',
      },
      {
        id: 'prop-n3', section: 'TPA Sec. 53A', hiSection: 'TPA धारा 53A',
        title: 'Part Performance', hiTitle: 'भागिक पालन',
        point: 'Transferee in possession under a written contract, who has performed or is willing to perform his part, is protected against the transferor — a shield, not a sword.',
        hiPoint: 'लिखित संविदा के अधीन कब्ज़ाधारी अंतरिती, जिसने अपना भाग पूरा किया या करने को तैयार है, अंतरक के विरुद्ध संरक्षित — ढाल, तलवार नहीं।',
        trick: '53A = Shield only.', provisionId: 'property-tpa-reg-easement-stamp',
      },
      {
        id: 'prop-n4', section: 'Reg. Act Secs. 17 & 23', hiSection: 'पंजीकरण धारा 17 व 23',
        title: 'Compulsory Registration', hiTitle: 'अनिवार्य पंजीकरण',
        point: 'Gift deeds of immovable property, non-testamentary instruments ≥ ₹100 and leases above one year must be registered; documents must be presented within 4 months of execution.',
        hiPoint: 'अचल संपत्ति के दान-विलेख, ₹100 या अधिक के गैर-वसीयती लिखत व एक वर्ष से अधिक के पट्टे का पंजीकरण अनिवार्य; निष्पादन से 4 माह में प्रस्तुत करें।',
        trick: 'Register within 4 months.', provisionId: 'property-tpa-reg-easement-stamp',
      },
      {
        id: 'prop-n5', section: 'RERA Secs. 4 & 18', hiSection: 'RERA धारा 4 व 18',
        title: 'RERA Buyer Shield', hiTitle: 'RERA क्रेता कवच',
        point: 'Promoter must deposit 70% of collections in a separate escrow account, sell only on carpet area, and refund with interest (or pay interest for delay) if possession is not given on time.',
        hiPoint: 'प्रवर्तक को वसूली का 70% पृथक एस्क्रो खाते में रखना, केवल कार्पेट एरिया पर बेचना तथा समय पर कब्ज़ा न देने पर ब्याज सहित वापसी (या देरी का ब्याज) देना होगा।',
        trick: '70% Escrow · Carpet Area · Delay = Interest.', provisionId: 'property-rera-sra-land-acq',
      },
      {
        id: 'prop-n6', section: 'SRA Sec. 10 · LARR 2013', hiSection: 'SRA धारा 10 · LARR 2013',
        title: 'Specific Performance & Acquisition', hiTitle: 'विनिर्दिष्ट पालन व अधिग्रहण',
        point: '2018 amendment made specific performance the rule (court’s discretion removed). LARR 2013 gives 100% solatium plus market value multiplier & R&R for land acquisition.',
        hiPoint: '2018 संशोधन से विनिर्दिष्ट पालन नियम बना (न्यायालय का विवेक समाप्त)। LARR 2013 भूमि अधिग्रहण में 100% सांत्वना राशि, बाज़ार मूल्य गुणक व पुनर्वास देता है।',
        trick: 'SRA 2018: Discretion ✗ Mandate ✓.', provisionId: 'property-rera-sra-land-acq',
      },
    ],
  },

  // ───────────────────────────── 11. FAMILY ─────────────────────────────
  {
    statuteId: 'family',
    icon: '👨‍👩‍👧',
    color: '#ec4899',
    theme: 'Family & Personal Laws',
    hiTheme: 'पारिवारिक एवं व्यक्तिगत विधि',
    centralIdea: 'Marriage · Divorce · Succession · Residence · Juvenile · Maintenance',
    hiCentralIdea: 'विवाह · तलाक · उत्तराधिकार · निवास · किशोर · भरण-पोषण',
    mnemonic: 'HSA 6 = Daughter by Birth (Vineeta Sharma 2020); BNSS 144 = old CrPC 125',
    keySections: ['HMA Sec. 5', 'HMA Sec. 9', 'HMA Sec. 13', 'HMA Sec. 13B', 'HSA Sec. 6', 'SMA 1954', 'PWDVA Sec. 17', 'JJ Sec. 15', 'Dowry Sec. 3', 'BNSS Sec. 144'],
    nodes: [
      {
        id: 'fam-n1', section: 'HMA Sec. 5', hiSection: 'HMA धारा 5',
        title: 'Valid Hindu Marriage', hiTitle: 'वैध हिंदू विवाह',
        point: 'Monogamy, soundness of mind, groom 21 & bride 18 years, not within prohibited degrees or sapindas (unless custom permits). Bigamy is void (Sec. 11).',
        hiPoint: 'एकविवाह, स्वस्थचित्तता, वर 21 व वधू 18 वर्ष, प्रतिषिद्ध नातेदारी या सपिंड नहीं (जब तक प्रथा अनुमति न दे)। द्विविवाह शून्य (धारा 11)।',
        trick: '“21 – 18 – One spouse”.', provisionId: 'family-hma-hsa-sma-adoption',
      },
      {
        id: 'fam-n2', section: 'HMA Secs. 13 & 13B', hiSection: 'HMA धारा 13 व 13B',
        title: 'Divorce & Mutual Consent', hiTitle: 'तलाक व पारस्परिक सहमति',
        point: 'Fault grounds (cruelty, desertion 2 yrs, conversion etc.) under Sec. 13; mutual consent after 1 year separation under 13B — 6-month cooling period waivable (Amardeep Singh, 2017; Shilpa Sailesh, 2023).',
        hiPoint: 'धारा 13 में दोष आधार (क्रूरता, 2 वर्ष अभित्यजन, धर्मांतरण आदि); 13B में 1 वर्ष पृथक रहने के बाद पारस्परिक सहमति — 6 माह की प्रतीक्षा अवधि त्यागी जा सकती है (अमरदीप सिंह, 2017; शिल्पा शैलेश, 2023)।',
        trick: '13B: 1 yr apart + 6 months (waivable).', provisionId: 'family-hma-hsa-sma-adoption',
      },
      {
        id: 'fam-n3', section: 'HSA Sec. 6', hiSection: 'HSA धारा 6',
        title: 'Daughter as Coparcener', hiTitle: 'पुत्री सहदायिक',
        point: 'Since the 2005 amendment, a daughter is a coparcener by birth with the same rights and liabilities as a son — whether or not the father was alive on 09.09.2005 (Vineeta Sharma, 2020).',
        hiPoint: '2005 संशोधन से पुत्री जन्म से सहदायिक, पुत्र के समान अधिकार व दायित्व — पिता 09.09.2005 को जीवित हों या नहीं (विनीता शर्मा, 2020)।',
        trick: 'Daughter = Son, by BIRTH.', provisionId: 'family-hma-hsa-sma-adoption',
      },
      {
        id: 'fam-n4', section: 'PWDVA Sec. 17', hiSection: 'घरेलू हिंसा धारा 17',
        title: 'Right to Shared Household', hiTitle: 'साझा गृहस्थी में निवास',
        point: 'Every woman in a domestic relationship has the right to reside in the shared household, whether or not she has any title in it (Satish Chander Ahuja v. Sneha Ahuja, 2020).',
        hiPoint: 'घरेलू संबंध में प्रत्येक महिला को साझा गृहस्थी में रहने का अधिकार, भले उसमें स्वत्व न हो (सतीश चंदर आहूजा बनाम स्नेहा आहूजा, 2020)।',
        trick: 'Residence right ≠ Ownership.', provisionId: 'family-dv-jj-dowry-maintenance',
      },
      {
        id: 'fam-n5', section: 'JJ Act Sec. 15', hiSection: 'किशोर न्याय धारा 15',
        title: 'Heinous Offence Assessment', hiTitle: 'जघन्य अपराध मूल्यांकन',
        point: 'For a child aged 16–18 alleged to have committed a heinous offence (7+ years minimum), the Juvenile Justice Board conducts a preliminary assessment to decide trial as an adult by Children’s Court.',
        hiPoint: '16–18 वर्ष का बालक जिस पर जघन्य अपराध (न्यूनतम 7+ वर्ष) का आरोप हो — किशोर न्याय बोर्ड प्रारंभिक मूल्यांकन कर तय करता है कि बाल न्यायालय में वयस्क की तरह विचारण हो या नहीं।',
        trick: '16–18 + Heinous = Assessment.', provisionId: 'family-dv-jj-dowry-maintenance',
      },
      {
        id: 'fam-n6', section: 'BNSS 144 · Dowry Sec. 3', hiSection: 'BNSS 144 · दहेज धारा 3',
        title: 'Maintenance & Dowry Ban', hiTitle: 'भरण-पोषण व दहेज निषेध',
        point: 'Secular maintenance for wife, children & parents under BNSS Sec. 144 (old CrPC 125) — available to divorced Muslim women too (Mohd. Abdul Samad, 2024). Giving/taking dowry: min. 5 years under Dowry Prohibition Act.',
        hiPoint: 'पत्नी, संतान व माता-पिता हेतु धर्मनिरपेक्ष भरण-पोषण BNSS धारा 144 (पूर्व CrPC 125) — तलाकशुदा मुस्लिम महिला को भी (अब्दुल समद, 2024)। दहेज लेना/देना: न्यूनतम 5 वर्ष।',
        trick: 'CrPC 125 → BNSS 144.', provisionId: 'family-dv-jj-dowry-maintenance',
      },
    ],
  },

  // ───────────────────────────── 12. RAILWAY ─────────────────────────────
  {
    statuteId: 'railway',
    icon: '🚆',
    color: '#dc2626',
    theme: 'Railway Laws',
    hiTheme: 'भारतीय रेलवे कानून',
    centralIdea: 'Ticket · Chain Pulling · Roof Travel · No-Fault Compensation · RCT · Refund',
    hiCentralIdea: 'टिकट · चेन पुलिंग · छत यात्रा · बिना-दोष मुआवजा · RCT · रिफंड',
    mnemonic: '124A = ₹8 Lakh no-fault death compensation',
    keySections: ['Sec. 55', 'Sec. 137', 'Sec. 138', 'Sec. 141', 'Sec. 145', 'Sec. 156', 'Sec. 123', 'Sec. 124', 'Sec. 124A', 'RCT Act 1987', 'Refund Rules 2015'],
    nodes: [
      {
        id: 'rail-n1', section: 'Secs. 55 & 138', hiSection: 'धारा 55 व 138',
        title: 'Valid Ticket Rule', hiTitle: 'वैध टिकट नियम',
        point: 'No person shall enter a carriage without a proper pass or ticket. A ticketless traveller must pay the ordinary fare plus excess charge/penalty and may be removed (Sec. 138); fraudulent travel is punishable (Sec. 137).',
        hiPoint: 'उचित पास या टिकट के बिना डिब्बे में प्रवेश वर्जित। बिना टिकट यात्री सामान्य किराया + अतिरिक्त प्रभार/दंड देगा और उतारा जा सकता है (धारा 138); कपटपूर्ण यात्रा दंडनीय (धारा 137)।',
        trick: 'No Ticket = Fare + Penalty.', provisionId: 'rail-act-1989-passenger-tickets',
      },
      {
        id: 'rail-n2', section: 'Sec. 141', hiSection: 'धारा 141',
        title: 'Alarm Chain Pulling', hiTitle: 'आपात चेन खींचना',
        point: 'Pulling the communication cord without reasonable and sufficient cause: imprisonment up to 1 year or fine up to ₹1,000, or both.',
        hiPoint: 'युक्तियुक्त व पर्याप्त कारण के बिना संचार चेन खींचना: 1 वर्ष तक कारावास या ₹1,000 तक जुर्माना, या दोनों।',
        trick: 'Chain = 1 year / ₹1,000.', provisionId: 'rail-act-1989-passenger-tickets',
      },
      {
        id: 'rail-n3', section: 'Secs. 145 & 156', hiSection: 'धारा 145 व 156',
        title: 'Nuisance & Roof Travel', hiTitle: 'उपद्रव व छत यात्रा',
        point: 'Drunkenness or nuisance on railway (145) and travelling on roof, steps or engine after warning (156 — up to 3 months or ₹500) are offences; the person may be removed.',
        hiPoint: 'रेलवे पर नशा या उपद्रव (145) तथा चेतावनी के बाद छत, पायदान या इंजन पर यात्रा (156 — 3 माह तक या ₹500) अपराध; व्यक्ति को हटाया जा सकता है।',
        trick: 'Roof = 156.', provisionId: 'rail-act-1989-passenger-tickets',
      },
      {
        id: 'rail-n4', section: 'Secs. 124 & 124A', hiSection: 'धारा 124 व 124A',
        title: 'No-Fault Compensation', hiTitle: 'बिना-दोष मुआवजा',
        point: 'Railway is strictly liable for death/injury in a train accident (124) or untoward incident like falling from train, robbery, terrorist act (124A) — ₹8 lakh for death under 2016 Rules; exceptions: suicide, self-inflicted injury, own criminal act.',
        hiPoint: 'रेल दुर्घटना (124) या अप्रिय घटना — ट्रेन से गिरना, डकैती, आतंकी कृत्य (124A) — में मृत्यु/चोट हेतु रेलवे कठोर रूप से उत्तरदायी; 2016 नियम में मृत्यु पर ₹8 लाख; अपवाद: आत्महत्या, स्वयं की चोट, अपना आपराधिक कृत्य।',
        trick: '124A = ₹8 Lakh, no fault needed.', provisionId: 'rail-accident-comp-124a-rct',
      },
      {
        id: 'rail-n5', section: 'RCT Act 1987', hiSection: 'रेल दावा अधिकरण 1987',
        title: 'Railway Claims Tribunal', hiTitle: 'रेल दावा अधिकरण',
        point: 'Claims for accident compensation, lost/damaged goods and refunds lie before RCT benches. A victim without ticket on body is not automatically a non-passenger — bona fide travel can be proved (Union of India v. Rina Devi, 2018).',
        hiPoint: 'दुर्घटना मुआवजा, खोए/क्षतिग्रस्त माल व रिफंड के दावे RCT पीठों में। शव के पास टिकट न मिलने से यात्री होने से इनकार नहीं — सद्भावी यात्रा सिद्ध की जा सकती है (भारत संघ बनाम रीना देवी, 2018)।',
        trick: 'Claim before RCT, not civil court.', provisionId: 'rail-accident-comp-124a-rct',
      },
      {
        id: 'rail-n6', section: 'Refund Rules 2015 · RPF', hiSection: 'रिफंड नियम 2015 · RPF',
        title: 'Refund, TDR & RPF vs GRP', hiTitle: 'रिफंड, TDR व RPF बनाम GRP',
        point: 'Full fare refund if a train is late by more than 3 hours and passenger does not travel (TDR). RPF (central, RPF Act 1957) protects railway property & passengers; GRP (State police) registers FIRs for crimes on trains.',
        hiPoint: 'ट्रेन 3 घंटे से अधिक लेट हो और यात्री यात्रा न करे तो पूरा किराया वापस (TDR)। RPF (केंद्रीय, 1957) रेल संपत्ति व यात्रियों की रक्षा; GRP (राज्य पुलिस) ट्रेन अपराधों की FIR दर्ज करती है।',
        trick: '3-hour late = Full refund.', provisionId: 'rail-refund-rpf-rpup-service',
      },
    ],
  },

  // ───────────────────────────── 13. PARIVAHAN ─────────────────────────────
  {
    statuteId: 'parivahan',
    icon: '🚗',
    color: '#2563eb',
    theme: 'Motor Vehicles Act, 1988 (2019 Amend.)',
    hiTheme: 'मोटर वाहन अधिनियम, 1988 (2019 संशोधन)',
    centralIdea: 'DL · RC · DigiLocker · Good Samaritan · Insurance · MACT',
    hiCentralIdea: 'DL · RC · डिजिलॉकर · नेक मददगार · बीमा · MACT',
    mnemonic: 'Rule 139 = DigiLocker valid; 134A = Good Samaritan',
    keySections: ['Sec. 3', 'Sec. 4', 'Sec. 39', 'Sec. 56', 'Rule 139', 'Sec. 134A', 'Sec. 146', 'Sec. 161', 'Sec. 166', 'Sec. 185', 'Sec. 194D'],
    nodes: [
      {
        id: 'mv-n1', section: 'Secs. 3 & 4', hiSection: 'धारा 3 व 4',
        title: 'Driving Licence', hiTitle: 'ड्राइविंग लाइसेंस',
        point: 'No person shall drive in a public place without a valid DL. Minimum age 18 years (16 for gearless vehicles up to 50cc with guardian consent); 20 for transport vehicles.',
        hiPoint: 'वैध DL के बिना सार्वजनिक स्थान पर वाहन चलाना वर्जित। न्यूनतम आयु 18 वर्ष (50cc तक बिना गियर वाहन हेतु अभिभावक सहमति से 16); परिवहन वाहन हेतु 20।',
        trick: '“16 – 18 – 20”.', provisionId: 'mv-act-dl-rc-digilocker-permits',
      },
      {
        id: 'mv-n2', section: 'Secs. 39 & 56', hiSection: 'धारा 39 व 56',
        title: 'Registration & Fitness', hiTitle: 'पंजीकरण व फिटनेस',
        point: 'Every motor vehicle must be registered (39); transport vehicles need a valid fitness certificate (56); a valid PUC certificate is mandatory for all vehicles.',
        hiPoint: 'हर मोटर वाहन का पंजीकरण अनिवार्य (39); परिवहन वाहनों हेतु वैध फिटनेस प्रमाण-पत्र (56); सभी वाहनों हेतु वैध PUC प्रमाण-पत्र अनिवार्य।',
        trick: 'RC + Fitness + PUC.', provisionId: 'mv-act-dl-rc-digilocker-permits',
      },
      {
        id: 'mv-n3', section: 'CMVR Rule 139', hiSection: 'CMVR नियम 139',
        title: 'DigiLocker / mParivahan', hiTitle: 'डिजिलॉकर / एमपरिवहन',
        point: 'Documents (DL, RC, insurance, PUC) shown in electronic form via DigiLocker or mParivahan are legally valid; police cannot insist on physical copies.',
        hiPoint: 'डिजिलॉकर या एमपरिवहन पर इलेक्ट्रॉनिक रूप में दिखाए दस्तावेज़ (DL, RC, बीमा, PUC) विधिक रूप से वैध; पुलिस भौतिक प्रति पर ज़ोर नहीं दे सकती।',
        trick: 'Digital copy = Original.', provisionId: 'mv-act-dl-rc-digilocker-permits',
      },
      {
        id: 'mv-n4', section: 'Sec. 134A', hiSection: 'धारा 134A',
        title: 'Good Samaritan Protection', hiTitle: 'नेक मददगार संरक्षण',
        point: 'A person who in good faith gives emergency help or takes an accident victim to hospital is not liable for any civil or criminal action and cannot be compelled to disclose identity.',
        hiPoint: 'सद्भाव में आपात सहायता देने या दुर्घटना पीड़ित को अस्पताल ले जाने वाला किसी सिविल या आपराधिक कार्यवाही हेतु उत्तरदायी नहीं, पहचान बताने को बाध्य नहीं।',
        trick: 'Help freely — law protects you.', provisionId: 'mv-act-challan-accident-mact-insurance',
      },
      {
        id: 'mv-n5', section: 'Sec. 146', hiSection: 'धारा 146',
        title: 'Third-Party Insurance', hiTitle: 'तृतीय पक्ष बीमा',
        point: 'No vehicle may be used in a public place without third-party insurance. Driving uninsured attracts penalty of ₹2,000 for first offence (Sec. 196).',
        hiPoint: 'तृतीय पक्ष बीमा के बिना सार्वजनिक स्थान पर वाहन उपयोग वर्जित। बिना बीमा पर प्रथम अपराध में ₹2,000 दंड (धारा 196)।',
        trick: 'No Insurance = ₹2,000.', provisionId: 'mv-act-challan-accident-mact-insurance',
      },
      {
        id: 'mv-n6', section: 'Secs. 161 · 166 · 185', hiSection: 'धारा 161 · 166 · 185',
        title: 'Hit-and-Run, MACT & Drunk Driving', hiTitle: 'हिट-एंड-रन, MACT व नशे में ड्राइविंग',
        point: 'Hit-and-run compensation: ₹2 lakh for death, ₹50,000 for grievous hurt (161). Claim petitions before MACT (166). Drunken driving: ₹10,000 and/or 6 months for first offence (185).',
        hiPoint: 'हिट-एंड-रन मुआवजा: मृत्यु ₹2 लाख, गंभीर चोट ₹50,000 (161)। MACT में दावा याचिका (166)। नशे में ड्राइविंग: प्रथम अपराध ₹10,000 और/या 6 माह (185)।',
        trick: 'Hit-run “2 Lakh – 50K”; Drunk “10K”.', provisionId: 'mv-act-challan-accident-mact-insurance',
      },
    ],
  },

  // ───────────────────────────── 14. AVIATION ─────────────────────────────
  {
    statuteId: 'aviation',
    icon: '✈️',
    color: '#0891b2',
    theme: 'Bharatiya Vayuyan Adhiniyam 2024',
    hiTheme: 'भारतीय वायुयान अधिनियम 2024',
    centralIdea: 'New Aviation Law · Regulators · Safety Penalties · AAI · Passenger Rights',
    hiCentralIdea: 'नया विमानन कानून · नियामक · सुरक्षा दंड · AAI · यात्री अधिकार',
    mnemonic: 'Act 16 of 2024 replaced the Aircraft Act 1934 — “90 years later”',
    keySections: ['BVA 2024', 'DGCA', 'BCAS', 'AAIB', 'AAI Act 1994', 'DGCA CAR Sec. 3', 'AirSewa'],
    nodes: [
      {
        id: 'av-n1', section: 'Act 16 of 2024', hiSection: 'अधिनियम 16, 2024',
        title: 'Replaces Aircraft Act 1934', hiTitle: 'विमान अधिनियम 1934 का स्थान',
        point: 'Bharatiya Vayuyan Adhiniyam 2024 replaces the colonial Aircraft Act 1934 to align with Chicago Convention & ICAO standards and promote “Ease of Doing Business” in aviation.',
        hiPoint: 'भारतीय वायुयान अधिनियम 2024 ने औपनिवेशिक विमान अधिनियम 1934 का स्थान लिया — शिकागो अभिसमय व ICAO मानकों के अनुरूप तथा विमानन में व्यापार सुगमता हेतु।',
        trick: '1934 → 2024.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
      {
        id: 'av-n2', section: 'DGCA · BCAS · AAIB', hiSection: 'DGCA · BCAS · AAIB',
        title: 'Three Statutory Regulators', hiTitle: 'तीन वैधानिक नियामक',
        point: 'DGCA — safety oversight & licensing; BCAS — civil aviation security; AAIB — investigation of aircraft accidents & incidents. All function under the Ministry of Civil Aviation.',
        hiPoint: 'DGCA — सुरक्षा निगरानी व लाइसेंसिंग; BCAS — नागर विमानन सुरक्षा; AAIB — विमान दुर्घटनाओं की जाँच। सभी नागर विमानन मंत्रालय के अधीन।',
        trick: 'Safety–Security–Investigation.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
      {
        id: 'av-n3', section: 'BVA 2024 · Rules', hiSection: 'BVA 2024 · नियम',
        title: 'Design, Manufacture & Licences', hiTitle: 'डिज़ाइन, निर्माण व लाइसेंस',
        point: 'Central Government regulates design, manufacture, possession, use, operation, sale, import & export of aircraft; issue of radio-telephone operator licences shifted from DoT to DGCA.',
        hiPoint: 'केंद्र सरकार विमान के डिज़ाइन, निर्माण, कब्ज़ा, उपयोग, संचालन, विक्रय, आयात व निर्यात का विनियमन करती है; रेडियो-टेलीफोन ऑपरेटर लाइसेंस DoT से DGCA को।',
        trick: 'RTO licence now with DGCA.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
      {
        id: 'av-n4', section: 'Penalties', hiSection: 'दंड',
        title: 'Safety Offences', hiTitle: 'सुरक्षा अपराध',
        point: 'Carrying arms, explosives or dangerous goods, or flying so as to endanger life/property: imprisonment up to 2 years and/or fine up to ₹1 crore; appeals provided against adjudicated penalties.',
        hiPoint: 'हथियार, विस्फोटक या खतरनाक माल ले जाना, या जीवन/संपत्ति को संकट में डालकर उड़ाना: 2 वर्ष तक कारावास और/या ₹1 करोड़ तक जुर्माना; न्यायनिर्णीत दंड के विरुद्ध अपील।',
        trick: '“2 years – 1 crore”.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
      {
        id: 'av-n5', section: 'AAI Act 1994', hiSection: 'AAI अधिनियम 1994',
        title: 'Airports Authority of India', hiTitle: 'भारतीय विमानपत्तन प्राधिकरण',
        point: 'AAI builds, manages and maintains civil airports and provides Air Navigation Services / Air Traffic Control across Indian airspace.',
        hiPoint: 'AAI नागरिक हवाई अड्डों का निर्माण, प्रबंधन व रखरखाव करता है तथा भारतीय वायुक्षेत्र में वायु नौवहन सेवाएँ / हवाई यातायात नियंत्रण देता है।',
        trick: 'AAI = Airports + ATC.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
      {
        id: 'av-n6', section: 'DGCA CAR · Passenger Charter', hiSection: 'DGCA CAR · यात्री चार्टर',
        title: 'Air Passenger Rights', hiTitle: 'हवाई यात्री अधिकार',
        point: 'Compensation for denied boarding, cancellation & long delays; statutory taxes/UDF/ADF/PSF must be refunded even on “non-refundable” tickets; cancellation fee cannot exceed base fare + fuel surcharge. Complaints via AirSewa.',
        hiPoint: 'बोर्डिंग से इनकार, रद्दीकरण व लंबी देरी पर मुआवजा; “नॉन-रिफंडेबल” टिकट पर भी कर/UDF/ADF/PSF लौटाना अनिवार्य; रद्दीकरण शुल्क बेस फेयर + फ्यूल सरचार्ज से अधिक नहीं। शिकायत AirSewa पर।',
        trick: 'Taxes ALWAYS refundable.', provisionId: 'aviation-vayuyan-2024-aai-dgca',
      },
    ],
  },

  // ───────────────────────────── 15. MARITIME ─────────────────────────────
  {
    statuteId: 'maritime',
    icon: '🚢',
    color: '#0369a1',
    theme: 'Shipping & Maritime Laws',
    hiTheme: 'नौवहन एवं समुद्री कानून',
    centralIdea: 'Admiralty Courts · Action in Rem · Maritime Liens · Ports · Inland Vessels · Seafarers',
    hiCentralIdea: 'एडमिरल्टी न्यायालय · इन रेम · समुद्री धारणाधिकार · बंदरगाह · अंतर्देशीय जलयान · नाविक',
    mnemonic: 'In rem = the SHIP is the defendant; crew wages rank first',
    keySections: ['Admiralty Act 2017', 'Sec. 3', 'Sec. 5', 'Secs. 9–10', 'Major Ports 2021', 'Inland Vessels 2021', 'Merchant Shipping 2025'],
    nodes: [
      {
        id: 'mar-n1', section: 'Admiralty Act 2017 · Sec. 3', hiSection: 'एडमिरल्टी 2017 · धारा 3',
        title: 'Admiralty Jurisdiction', hiTitle: 'एडमिरल्टी अधिकारिता',
        point: 'Notified coastal High Courts (Bombay, Madras, Calcutta, Kerala, Gujarat, Orissa, Karnataka, Andhra Pradesh, Telangana, etc.) exercise admiralty jurisdiction up to territorial waters — replacing colonial-era Admiralty statutes.',
        hiPoint: 'अधिसूचित तटीय उच्च न्यायालय (बॉम्बे, मद्रास, कलकत्ता, केरल, गुजरात, ओडिशा, कर्नाटक, आंध्र, तेलंगाना आदि) प्रादेशिक जल तक एडमिरल्टी अधिकारिता रखते हैं — औपनिवेशिक कानूनों का स्थान।',
        trick: 'Coastal HC = Admiralty Court.', provisionId: 'maritime-shipping-ports-admiralty',
      },
      {
        id: 'mar-n2', section: 'Sec. 5', hiSection: 'धारा 5',
        title: 'Action in Rem — Ship Arrest', hiTitle: 'इन रेम — जहाज़ की गिरफ़्तारी',
        point: 'The vessel itself is treated as the defendant — the High Court can arrest it in harbour until security/bank guarantee is furnished for maritime claims (wages, cargo damage, collision, salvage).',
        hiPoint: 'जहाज़ स्वयं प्रतिवादी माना जाता है — उच्च न्यायालय समुद्री दावों (वेतन, माल क्षति, टक्कर, बचाव) हेतु प्रतिभूति/बैंक गारंटी मिलने तक उसे बंदरगाह में गिरफ़्तार कर सकता है।',
        trick: 'Sue the SHIP, not the owner.', provisionId: 'maritime-shipping-ports-admiralty',
      },
      {
        id: 'mar-n3', section: 'Secs. 9–10', hiSection: 'धारा 9–10',
        title: 'Maritime Lien Priority', hiTitle: 'समुद्री धारणाधिकार प्राथमिकता',
        point: 'Seafarers’ unpaid wages and loss of life / personal injury claims enjoy the highest priority — even above registered ship mortgages.',
        hiPoint: 'नाविकों का बकाया वेतन तथा मृत्यु / व्यक्तिगत क्षति के दावे सर्वोच्च प्राथमिकता पाते हैं — पंजीकृत जहाज़ बंधक से भी ऊपर।',
        trick: 'Crew wages > Mortgage.', provisionId: 'maritime-shipping-ports-admiralty',
      },
      {
        id: 'mar-n4', section: 'Major Port Authorities Act 2021', hiSection: 'महापत्तन प्राधिकरण 2021',
        title: 'Autonomous Port Boards', hiTitle: 'स्वायत्त पत्तन बोर्ड',
        point: 'Replaced the Major Port Trusts Act 1963; Boards of Major Port Authority get autonomy to fix tariffs, enter PPP concessions and raise funds — Tariff Authority for Major Ports abolished.',
        hiPoint: 'महापत्तन न्यास अधिनियम 1963 का स्थान; महापत्तन प्राधिकरण बोर्डों को टैरिफ तय करने, PPP अनुबंध करने व धन जुटाने की स्वायत्तता — TAMP समाप्त।',
        trick: 'Trust (1963) → Authority (2021).', provisionId: 'maritime-shipping-ports-admiralty',
      },
      {
        id: 'mar-n5', section: 'Inland Vessels Act 2021', hiSection: 'अंतर्देशीय जलयान 2021',
        title: 'Uniform Inland Waterways Law', hiTitle: 'एकरूप अंतर्देशीय जलमार्ग कानून',
        point: 'Replaced the Inland Vessels Act 1917 — single national registration, certificate valid across all States, central e-database of vessels, crew & insurance against third-party risk.',
        hiPoint: '1917 के अधिनियम का स्थान — एकल राष्ट्रीय पंजीकरण, सभी राज्यों में मान्य प्रमाण-पत्र, जलयानों व क्रू का केंद्रीय ई-डेटाबेस तथा तृतीय पक्ष जोखिम बीमा।',
        trick: 'One nation, one inland registration.', provisionId: 'maritime-shipping-ports-admiralty',
      },
      {
        id: 'mar-n6', section: 'Merchant Shipping 2025', hiSection: 'मर्चेंट शिपिंग 2025',
        title: 'Ship Registration & Seafarers', hiTitle: 'जहाज़ पंजीकरण व नाविक',
        point: 'Modernises the Merchant Shipping Act 1958: registration of Indian ships, Directorate General of Shipping powers, seafarer welfare & MLC compliance, and prevention of marine pollution.',
        hiPoint: 'मर्चेंट शिपिंग अधिनियम 1958 का आधुनिकीकरण: भारतीय जहाज़ों का पंजीकरण, नौवहन महानिदेशालय की शक्तियाँ, नाविक कल्याण व MLC अनुपालन, समुद्री प्रदूषण निवारण।',
        trick: '1958 → 2025 modernisation.', provisionId: 'maritime-shipping-ports-admiralty',
      },
    ],
  },

  // ───────────────────────────── 16. BANKING ─────────────────────────────
  {
    statuteId: 'banking',
    icon: '🏦',
    color: '#059669',
    theme: 'Banking, IBC & RBI Laws',
    hiTheme: 'बैंकिंग, IBC व RBI कानून',
    centralIdea: 'RBI · SARFAESI · DRT · IBC · UPI Fraud Shield · Insurance Sec. 45',
    hiCentralIdea: 'RBI · सरफेसी · DRT · IBC · UPI धोखाधड़ी कवच · बीमा धारा 45',
    mnemonic: 'SARFAESI 60 days · DRT ≥ ₹20 L · IBC 180→330 days',
    keySections: ['RBI Act 1934', 'BR Act 1949', 'SARFAESI Sec. 13(2)', 'Sec. 13(3A)', 'Sec. 13(4)', 'Sec. 34', 'RDB Act 1993', 'IBC Sec. 7', 'IBC Sec. 12', 'PSS Sec. 25', 'Insurance Sec. 45'],
    nodes: [
      {
        id: 'bank-n1', section: 'RBI 1934 · BR 1949', hiSection: 'RBI 1934 · BR 1949',
        title: 'RBI as Regulator', hiTitle: 'RBI नियामक के रूप में',
        point: 'RBI issues currency, regulates monetary policy and licenses & supervises banks under the Banking Regulation Act 1949 — including power to supersede boards and impose moratoriums.',
        hiPoint: 'RBI मुद्रा जारी करता, मौद्रिक नीति तय करता तथा बैंकिंग विनियमन अधिनियम 1949 के तहत बैंकों को लाइसेंस व पर्यवेक्षण — बोर्ड हटाने व अधिस्थगन की शक्ति सहित।',
        trick: 'RBI = Banker’s Bank.', provisionId: 'banking-rbi-sarfaesi-ibc-drt',
      },
      {
        id: 'bank-n2', section: 'SARFAESI Sec. 13', hiSection: 'सरफेसी धारा 13',
        title: 'NPA Recovery Without Court', hiTitle: 'बिना न्यायालय NPA वसूली',
        point: '60-day demand notice (13(2)); bank must reply to borrower’s objections within 15 days (13(3A), Mardia Chemicals) before taking possession (13(4)). Civil courts barred (Sec. 34).',
        hiPoint: '60 दिन का माँग नोटिस (13(2)); कब्ज़ा (13(4)) से पहले उधारकर्ता की आपत्ति का 15 दिन में कारण सहित उत्तर (13(3A), मर्डिया केमिकल्स)। सिविल न्यायालय वर्जित (धारा 34)।',
        trick: '“60 – 15 – Possession”.', provisionId: 'banking-rbi-sarfaesi-ibc-drt',
      },
      {
        id: 'bank-n3', section: 'RDB Act 1993 · DRT', hiSection: 'RDB 1993 · DRT',
        title: 'Debts Recovery Tribunal', hiTitle: 'ऋण वसूली अधिकरण',
        point: 'Banks recover debts of ₹20 lakh and above through DRTs; appeals go to DRAT. Borrowers can challenge SARFAESI measures before DRT under Sec. 17.',
        hiPoint: 'बैंक ₹20 लाख व अधिक के ऋण DRT से वसूलते हैं; अपील DRAT में। उधारकर्ता धारा 17 में सरफेसी कार्रवाई को DRT में चुनौती दे सकते हैं।',
        trick: 'DRT threshold = ₹20 Lakh.', provisionId: 'banking-rbi-sarfaesi-ibc-drt',
      },
      {
        id: 'bank-n4', section: 'IBC 2016 · Secs. 7 & 12', hiSection: 'IBC 2016 · धारा 7 व 12',
        title: 'Corporate Insolvency', hiTitle: 'कॉर्पोरेट दिवाला',
        point: 'Financial creditor files before NCLT (default ≥ ₹1 crore); CIRP to be completed in 180 days, extendable by 90, with an outer limit of 330 days including litigation.',
        hiPoint: 'वित्तीय लेनदार NCLT में आवेदन (चूक ≥ ₹1 करोड़); CIRP 180 दिन में, 90 दिन विस्तार योग्य, मुकदमेबाज़ी सहित अधिकतम 330 दिन।',
        trick: '“180 + 90 → 330”.', provisionId: 'banking-rbi-sarfaesi-ibc-drt',
      },
      {
        id: 'bank-n5', section: 'PSS Act Sec. 25 · RBI', hiSection: 'PSS धारा 25 · RBI',
        title: 'UPI Dishonour & Fraud Shield', hiTitle: 'UPI अनादरण व धोखाधड़ी कवच',
        point: 'Dishonour of electronic fund transfer is an offence like cheque bounce (Sec. 25 PSS Act). Report unauthorised transactions within 3 working days for zero customer liability; dial 1930.',
        hiPoint: 'इलेक्ट्रॉनिक निधि अंतरण का अनादरण चेक बाउंस जैसा अपराध (PSS धारा 25)। अनधिकृत लेन-देन 3 कार्य दिवस में बताने पर शून्य ग्राहक दायित्व; 1930 डायल करें।',
        trick: '3 days = Zero liability.', provisionId: 'banking-upi-pmla-insurance-ombudsman',
      },
      {
        id: 'bank-n6', section: 'Insurance Sec. 45 · PMLA', hiSection: 'बीमा धारा 45 · PMLA',
        title: 'Policyholder Shield & PMLA', hiTitle: 'पॉलिसीधारक कवच व PMLA',
        point: 'After 3 years from risk commencement, a life policy cannot be repudiated on any ground — even fraud. PMLA 2002 empowers ED to attach proceeds of crime.',
        hiPoint: 'जोखिम आरंभ से 3 वर्ष बाद जीवन बीमा पॉलिसी किसी भी आधार पर — कपट पर भी — अस्वीकार नहीं। PMLA 2002 ED को अपराध की आय कुर्क करने की शक्ति देता है।',
        trick: 'Life policy 3 years = Unquestionable.', provisionId: 'banking-upi-pmla-insurance-ombudsman',
      },
    ],
  },

  // ───────────────────────────── 17. CYBER & IP ─────────────────────────────
  {
    statuteId: 'cyber-ip',
    icon: '💻',
    color: '#7c3aed',
    theme: 'Cyber, DPDP & IP Laws',
    hiTheme: 'साइबर, DPDP व बौद्धिक संपदा',
    centralIdea: 'Copyright · Trade Mark · Patent · Design & GI · Digital Signature · DPDP',
    hiCentralIdea: 'कॉपीराइट · ट्रेडमार्क · पेटेंट · डिज़ाइन व GI · डिजिटल हस्ताक्षर · DPDP',
    mnemonic: 'Copyright L+60 · Patent 20 · TM 10∞ · Design 10+5 · GI 10∞',
    keySections: ['Copyright Sec. 22', 'Copyright Sec. 52', 'TM Sec. 25', 'Patents Sec. 3(d)', 'Patents Sec. 53', 'Designs Act 2000', 'GI Act 1999', 'IT Act Sec. 3', 'IT Act Sec. 66A', 'DPDP 2023'],
    nodes: [
      {
        id: 'cip-n1', section: 'Copyright Secs. 22 & 52', hiSection: 'कॉपीराइट धारा 22 व 52',
        title: 'Copyright', hiTitle: 'प्रतिलिप्यधिकार',
        point: 'Literary, dramatic, musical & artistic works: author’s life + 60 years; registration not mandatory. Course-packs for education are fair dealing under Sec. 52(1)(i) (DU Photocopy case, 2016).',
        hiPoint: 'साहित्यिक, नाट्य, संगीत व कलात्मक कृतियाँ: लेखक का जीवन + 60 वर्ष; पंजीकरण अनिवार्य नहीं। शिक्षा हेतु कोर्स-पैक धारा 52(1)(i) में उचित व्यवहार (DU फोटोकॉपी केस, 2016)।',
        trick: 'Copyright = Life + 60.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
      {
        id: 'cip-n2', section: 'Trade Marks Sec. 25', hiSection: 'ट्रेडमार्क धारा 25',
        title: 'Trade Mark', hiTitle: 'व्यापार चिह्न',
        point: 'Registration valid for 10 years and renewable indefinitely for further 10-year periods; passing-off protects even unregistered marks.',
        hiPoint: 'पंजीकरण 10 वर्ष हेतु मान्य तथा 10-10 वर्ष के लिए अनिश्चितकाल तक नवीनीकरणीय; पासिंग-ऑफ अपंजीकृत चिह्नों की भी रक्षा करता है।',
        trick: 'TM = 10 years × ∞.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
      {
        id: 'cip-n3', section: 'Patents Secs. 3(d) & 53', hiSection: 'पेटेंट धारा 3(d) व 53',
        title: 'Patent & Anti-Evergreening', hiTitle: 'पेटेंट व एवरग्रीनिंग निषेध',
        point: 'Term: 20 years from filing. Sec. 3(d) bars new forms of known substances unless they show enhanced therapeutic efficacy (Novartis v. Union of India, 2013).',
        hiPoint: 'अवधि: फाइलिंग से 20 वर्ष। धारा 3(d) ज्ञात पदार्थ के नए रूप को तब तक पेटेंट नहीं देती जब तक चिकित्सीय प्रभावशीलता में वृद्धि न हो (नोवार्टिस, 2013)।',
        trick: 'Patent = 20 flat; 3(d) = Novartis.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
      {
        id: 'cip-n4', section: 'Designs 2000 · GI 1999', hiSection: 'डिज़ाइन 2000 · GI 1999',
        title: 'Industrial Design & GI', hiTitle: 'औद्योगिक डिज़ाइन व भौगोलिक संकेत',
        point: 'Design: 10 years + 5 years extension. Geographical Indication: 10 years, renewable — e.g., Lucknow Chikankari, Darjeeling Tea, Banarasi Saree.',
        hiPoint: 'डिज़ाइन: 10 वर्ष + 5 वर्ष विस्तार। भौगोलिक संकेत: 10 वर्ष, नवीनीकरणीय — जैसे लखनऊ चिकनकारी, दार्जिलिंग चाय, बनारसी साड़ी।',
        trick: 'Design 10+5 · GI 10∞.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
      {
        id: 'cip-n5', section: 'IT Act Secs. 3 & 66A', hiSection: 'IT अधिनियम धारा 3 व 66A',
        title: 'Digital Signature & 66A', hiTitle: 'डिजिटल हस्ताक्षर व 66A',
        point: 'Electronic records may be authenticated by digital/electronic signatures (Sec. 3). Sec. 66A (offensive messages) was struck down as unconstitutional in Shreya Singhal v. UoI (2015).',
        hiPoint: 'इलेक्ट्रॉनिक अभिलेख डिजिटल/इलेक्ट्रॉनिक हस्ताक्षर से प्रमाणित (धारा 3)। धारा 66A (आपत्तिजनक संदेश) श्रेया सिंघल (2015) में असंवैधानिक घोषित।',
        trick: '66A = DEAD since 2015.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
      {
        id: 'cip-n6', section: 'DPDP Act 2023', hiSection: 'DPDP अधिनियम 2023',
        title: 'Digital Personal Data Protection', hiTitle: 'डिजिटल व्यक्तिगत डेटा संरक्षण',
        point: 'Consent-based processing; Data Principal rights to access, correction, erasure & grievance; Data Protection Board can impose up to ₹250 crore for failure of security safeguards.',
        hiPoint: 'सहमति-आधारित प्रसंस्करण; डेटा प्रधान को पहुँच, सुधार, मिटाने व शिकायत के अधिकार; सुरक्षा उपाय विफल होने पर डेटा संरक्षण बोर्ड ₹250 करोड़ तक दंड।',
        trick: 'DPDP max = ₹250 Crore.', provisionId: 'cyber-ip-copyright-tm-patent-dpdp',
      },
    ],
  },

  // ───────────────────────────── 18. HEALTH ─────────────────────────────
  {
    statuteId: 'health-medical',
    icon: '🏥',
    color: '#e11d48',
    theme: 'Health & Medical Laws',
    hiTheme: 'स्वास्थ्य एवं चिकित्सा कानून',
    centralIdea: 'Emergency Care · Negligence · Mental Health · MTP · Drugs · Food Safety',
    hiCentralIdea: 'आपात उपचार · उपेक्षा · मानसिक स्वास्थ्य · MTP · औषधि · खाद्य सुरक्षा',
    mnemonic: 'MTP “1 doctor–20, 2 doctors–24, Board beyond”',
    keySections: ['Art. 21', 'NMC Act 2019', 'MHCA Sec. 115', 'MTP Sec. 3', 'Drugs Act 1940', 'FSSAI 2006', 'Clinical Est. 2010'],
    nodes: [
      {
        id: 'hlth-n1', section: 'Art. 21 · Parmanand Katara', hiSection: 'अनु. 21 · परमानंद कटारा',
        title: 'Emergency Care Duty', hiTitle: 'आपात उपचार कर्तव्य',
        point: 'Every doctor — government or private — must give immediate medical aid to preserve life; no waiting for police/medico-legal formalities (Parmanand Katara v. UoI, 1989).',
        hiPoint: 'हर चिकित्सक — सरकारी या निजी — जीवन रक्षा हेतु तत्काल उपचार दे; पुलिस/मेडिको-लीगल औपचारिकता की प्रतीक्षा नहीं (परमानंद कटारा, 1989)।',
        trick: 'Life first, paperwork later.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
      {
        id: 'hlth-n2', section: 'NMC 2019 · Jacob Mathew', hiSection: 'NMC 2019 · जैकब मैथ्यू',
        title: 'Medical Negligence & Records', hiTitle: 'चिकित्सकीय उपेक्षा व अभिलेख',
        point: 'Criminal liability only for GROSS negligence with independent medical opinion (Jacob Mathew, 2005). Patients are entitled to medical records within 72 hours; hospitals cannot detain bodies over bills.',
        hiPoint: 'आपराधिक दायित्व केवल घोर उपेक्षा पर, स्वतंत्र चिकित्सा राय के साथ (जैकब मैथ्यू, 2005)। मरीज़ को 72 घंटे में अभिलेख का अधिकार; बिल हेतु शव रोकना वर्जित।',
        trick: 'Gross negligence + Board opinion.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
      {
        id: 'hlth-n3', section: 'MHCA 2017 · Sec. 115', hiSection: 'MHCA 2017 · धारा 115',
        title: 'Attempted Suicide Decriminalised', hiTitle: 'आत्महत्या प्रयास अपराध नहीं',
        point: 'A person attempting suicide is presumed to have severe stress and shall not be tried or punished; Government must provide care, treatment and rehabilitation.',
        hiPoint: 'आत्महत्या का प्रयास करने वाला गंभीर तनाव में माना जाएगा, मुकदमा/दंड नहीं; सरकार उपचार, देखभाल व पुनर्वास देगी।',
        trick: '115 = Care, not Jail.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
      {
        id: 'hlth-n4', section: 'MTP Act Sec. 3 (2021)', hiSection: 'MTP धारा 3 (2021)',
        title: 'Termination of Pregnancy', hiTitle: 'गर्भ समापन',
        point: 'Up to 20 weeks on one RMP’s opinion; 20–24 weeks for special categories on two RMPs’ opinion; beyond 24 weeks only for substantial foetal abnormality via Medical Board. Unmarried women included (X v. NCT Delhi, 2022).',
        hiPoint: '20 सप्ताह तक एक चिकित्सक की राय; विशेष श्रेणियों हेतु 20–24 सप्ताह दो चिकित्सकों की राय; 24 सप्ताह से अधिक केवल गंभीर भ्रूण विकृति पर मेडिकल बोर्ड। अविवाहित महिलाएँ भी शामिल (X बनाम दिल्ली, 2022)।',
        trick: '“1–20 · 2–24 · Board”.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
      {
        id: 'hlth-n5', section: 'Drugs & Cosmetics Act 1940', hiSection: 'औषधि व प्रसाधन 1940',
        title: 'Drug Quality Control', hiTitle: 'औषधि गुणवत्ता नियंत्रण',
        point: 'Licensing for manufacture & sale of drugs; offences for spurious/adulterated drugs, with stringent punishment up to life imprisonment where drugs cause death.',
        hiPoint: 'औषधियों के निर्माण व विक्रय हेतु लाइसेंस; नकली/अपमिश्रित दवाओं पर अपराध — मृत्यु होने पर आजीवन कारावास तक कठोर दंड।',
        trick: 'Spurious drug death = up to Life.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
      {
        id: 'hlth-n6', section: 'FSS Act 2006', hiSection: 'खाद्य सुरक्षा 2006',
        title: 'Food Safety (FSSAI)', hiTitle: 'खाद्य सुरक्षा (FSSAI)',
        point: 'Single regulator FSSAI sets food standards; every food business operator needs licence/registration; unsafe food causing death can attract imprisonment up to life.',
        hiPoint: 'एकल नियामक FSSAI खाद्य मानक तय करता है; हर खाद्य व्यवसायी को लाइसेंस/पंजीकरण; मृत्यु कारक असुरक्षित भोजन पर आजीवन कारावास तक।',
        trick: 'FSSAI licence on every food stall.', provisionId: 'health-nmc-mental-mtp-drugs-fssai',
      },
    ],
  },

  // ───────────────────────────── 19. ENV · EDU · LABOUR ─────────────────────────────
  {
    statuteId: 'env-edu-labour',
    icon: '🌳',
    color: '#16a34a',
    theme: 'Environment · Education · Labour Codes',
    hiTheme: 'पर्यावरण · शिक्षा · श्रम संहिताएँ',
    centralIdea: 'EPA · Absolute Liability · Wildlife · RTE · 4 Labour Codes · POSH',
    hiCentralIdea: 'EPA · पूर्ण दायित्व · वन्यजीव · RTE · 4 श्रम संहिताएँ · POSH',
    mnemonic: '29 laws → 4 Codes: Wages · IR · Social Security · OSHWC',
    keySections: ['EPA Sec. 3', 'EPA Sec. 5', 'Wildlife 1972', 'Forest 1980', 'RTE Sec. 12(1)(c)', 'RTE Sec. 17', 'Code on Wages 2019', 'IR Code 2020', 'SS Code 2020', 'OSHWC 2020', 'POSH 2013'],
    nodes: [
      {
        id: 'eel-n1', section: 'EPA 1986 · Secs. 3 & 5', hiSection: 'EPA 1986 · धारा 3 व 5',
        title: 'Umbrella Environment Law', hiTitle: 'छत्र पर्यावरण कानून',
        point: 'Centre may take all measures to protect environment (Sec. 3) and issue binding directions including closure of industries or stopping electricity/water (Sec. 5). Enacted after Bhopal Gas Tragedy.',
        hiPoint: 'केंद्र पर्यावरण रक्षा हेतु सभी उपाय कर सकता है (धारा 3) तथा उद्योग बंद करने या बिजली/पानी रोकने सहित बाध्यकारी निर्देश दे सकता है (धारा 5)। भोपाल गैस त्रासदी के बाद अधिनियमित।',
        trick: 'EPA = Umbrella Act (post-Bhopal).', provisionId: 'env-agri-epa-wildlife-apmc',
      },
      {
        id: 'eel-n2', section: 'Absolute Liability · Art. 21', hiSection: 'पूर्ण दायित्व · अनु. 21',
        title: 'Oleum Gas Doctrine', hiTitle: 'ओलियम गैस सिद्धांत',
        point: 'Hazardous industries owe an absolute, non-delegable duty with ZERO exceptions — unlike Rylands v. Fletcher strict liability (M.C. Mehta v. UoI, 1987). Clean environment is part of Art. 21.',
        hiPoint: 'खतरनाक उद्योगों का पूर्ण, अप्रत्यायोज्य कर्तव्य — शून्य अपवाद, रायलैंड्स बनाम फ्लेचर के कठोर दायित्व से भिन्न (एम.सी. मेहता, 1987)। स्वच्छ पर्यावरण अनुच्छेद 21 का भाग।',
        trick: 'Strict = 5 exceptions; Absolute = 0.', provisionId: 'env-agri-epa-wildlife-apmc',
      },
      {
        id: 'eel-n3', section: 'Wildlife 1972 (2022) · Forest 1980', hiSection: 'वन्यजीव 1972 (2022) · वन 1980',
        title: 'Wildlife & Forest Protection', hiTitle: 'वन्यजीव व वन संरक्षण',
        point: '2022 amendment rationalised schedules to 4 (Schedule I highest protection) and implemented CITES. Forest land diversion needs prior Central approval under the Forest (Conservation) Act.',
        hiPoint: '2022 संशोधन ने अनुसूचियाँ घटाकर 4 कीं (अनुसूची I सर्वोच्च संरक्षण) व CITES लागू किया। वन भूमि के अन्य उपयोग हेतु केंद्र की पूर्व अनुमति अनिवार्य।',
        trick: 'Schedule I = Tiger-level protection.', provisionId: 'env-agri-epa-wildlife-apmc',
      },
      {
        id: 'eel-n4', section: 'RTE 2009 · Art. 21A', hiSection: 'RTE 2009 · अनु. 21A',
        title: 'Right to Education', hiTitle: 'शिक्षा का अधिकार',
        point: 'Free & compulsory education for children 6–14 years; private unaided schools reserve 25% entry-level seats for disadvantaged children (Sec. 12(1)(c)); corporal punishment banned (Sec. 17).',
        hiPoint: '6–14 वर्ष के बच्चों को नि:शुल्क व अनिवार्य शिक्षा; निजी गैर-सहायता प्राप्त स्कूलों में वंचित बच्चों हेतु 25% प्रवेश सीटें (धारा 12(1)(c)); शारीरिक दंड प्रतिबंधित (धारा 17)।',
        trick: '6–14 · 25% · No cane.', provisionId: 'edu-labour-rte-ugc-four-codes',
      },
      {
        id: 'eel-n5', section: 'Four Labour Codes', hiSection: 'चार श्रम संहिताएँ',
        title: '29 Laws → 4 Codes', hiTitle: '29 कानून → 4 संहिताएँ',
        point: 'Code on Wages 2019, Industrial Relations Code 2020, Code on Social Security 2020 and OSHWC Code 2020. Fixed-term employees get pro-rata gratuity after 1 year; maternity leave 26 weeks.',
        hiPoint: 'वेतन संहिता 2019, औद्योगिक संबंध संहिता 2020, सामाजिक सुरक्षा संहिता 2020 व OSHWC संहिता 2020। फिक्स्ड-टर्म कर्मचारी को 1 वर्ष में आनुपातिक ग्रेच्युटी; मातृत्व अवकाश 26 सप्ताह।',
        trick: '“W-I-S-O”: Wages, IR, Social Security, OSH.', provisionId: 'edu-labour-rte-ugc-four-codes',
      },
      {
        id: 'eel-n6', section: 'POSH Act 2013', hiSection: 'POSH अधिनियम 2013',
        title: 'Workplace Sexual Harassment', hiTitle: 'कार्यस्थल यौन उत्पीड़न',
        point: 'Codifies Vishaka v. State of Rajasthan (1997): every workplace with 10 or more employees must constitute an Internal Complaints Committee (ICC); Local Committee at district level for others.',
        hiPoint: 'विशाखा बनाम राजस्थान (1997) का संहिताकरण: 10 या अधिक कर्मचारियों वाले हर कार्यस्थल पर आंतरिक शिकायत समिति (ICC); अन्य हेतु ज़िला स्तर पर स्थानीय समिति।',
        trick: '10+ employees = ICC.', provisionId: 'edu-labour-rte-ugc-four-codes',
      },
    ],
  },

  // ───────────────────────────── 20. CONSUMER · RTI · CYBER ─────────────────────────────
  {
    statuteId: 'consumer-rti-cyber',
    icon: '🛒',
    color: '#d97706',
    theme: 'Consumer, RTI & Digital Citizen Shield',
    hiTheme: 'उपभोक्ता, RTI व डिजिटल नागरिक कवच',
    centralIdea: 'Consumer Rights · Commissions · RTI 30 Days · Exemptions · Cyber Offences · Safe Harbour',
    hiCentralIdea: 'उपभोक्ता अधिकार · आयोग · RTI 30 दिन · छूट · साइबर अपराध · सेफ हार्बर',
    mnemonic: 'RTI: 30 days normal, 48 hours life & liberty, ₹250/day penalty',
    keySections: ['CPA Sec. 2(9)', 'CPA Sec. 10', 'CPA Secs. 34–58', 'CPA Sec. 82', 'RTI Sec. 6', 'RTI Sec. 7', 'RTI Sec. 8', 'RTI Sec. 20', 'IT Sec. 43', 'IT Sec. 66', 'IT Sec. 79', 'DPDP 2023'],
    nodes: [
      {
        id: 'crc-n1', section: 'CPA 2019 · Secs. 2(9) & 10', hiSection: 'उपभोक्ता 2019 · धारा 2(9) व 10',
        title: 'Six Consumer Rights & CCPA', hiTitle: 'छह उपभोक्ता अधिकार व CCPA',
        point: 'Rights to safety, information, choice, be heard, redressal and consumer awareness. Central Consumer Protection Authority (Sec. 10) acts against unfair trade practices & misleading ads; e-commerce covered.',
        hiPoint: 'सुरक्षा, सूचना, चयन, सुनवाई, निवारण व उपभोक्ता जागरूकता के अधिकार। केंद्रीय उपभोक्ता संरक्षण प्राधिकरण (धारा 10) अनुचित व्यापार व भ्रामक विज्ञापनों पर कार्रवाई करता; ई-कॉमर्स शामिल।',
        trick: '“SICHRE”: Safety, Info, Choice, Heard, Redressal, Education.', provisionId: 'cpa-2019-core',
      },
      {
        id: 'crc-n2', section: 'CPA Secs. 34–58 · 82', hiSection: 'उपभोक्ता धारा 34–58 · 82',
        title: 'Commissions & Product Liability', hiTitle: 'आयोग व उत्पाद दायित्व',
        point: 'District up to ₹50 lakh, State ₹50 lakh–₹2 crore, National above ₹2 crore (2021 Rules). Complaints can be filed where the complainant resides; product liability against manufacturer, seller & service provider (Sec. 82).',
        hiPoint: 'ज़िला ₹50 लाख तक, राज्य ₹50 लाख–₹2 करोड़, राष्ट्रीय ₹2 करोड़ से अधिक (2021 नियम)। परिवादी अपने निवास से परिवाद कर सकता; निर्माता, विक्रेता व सेवा प्रदाता पर उत्पाद दायित्व (धारा 82)।',
        trick: '“50 L – 2 Cr”.', provisionId: 'cpa-2019-core',
      },
      {
        id: 'crc-n3', section: 'RTI Secs. 6 & 7', hiSection: 'RTI धारा 6 व 7',
        title: 'RTI Application & Timeline', hiTitle: 'RTI आवेदन व समयसीमा',
        point: 'No reasons need be given for seeking information (Sec. 6(2)). PIO must reply within 30 days; within 48 hours if it concerns life or liberty of a person (Sec. 7).',
        hiPoint: 'सूचना माँगने का कारण बताना आवश्यक नहीं (धारा 6(2))। PIO 30 दिन में उत्तर दे; किसी के जीवन या स्वतंत्रता से संबंधित हो तो 48 घंटे में (धारा 7)।',
        trick: '30 days · 48 hours.', provisionId: 'rti-2005-core',
      },
      {
        id: 'crc-n4', section: 'RTI Secs. 8 & 20', hiSection: 'RTI धारा 8 व 20',
        title: 'Exemptions & PIO Penalty', hiTitle: 'छूट व PIO दंड',
        point: 'Sec. 8 exempts sovereignty/security, cabinet papers, personal information etc. (public interest may override). Penalty on PIO ₹250 per day, maximum ₹25,000 (Sec. 20). Appeals: FAA → Information Commission (Sec. 19).',
        hiPoint: 'धारा 8 संप्रभुता/सुरक्षा, मंत्रिमंडल कागज़ात, व्यक्तिगत सूचना आदि को छूट देती (लोकहित ऊपर हो सकता है)। PIO पर ₹250 प्रतिदिन, अधिकतम ₹25,000 दंड (धारा 20)। अपील: प्रथम अपील अधिकारी → सूचना आयोग (धारा 19)।',
        trick: '₹250/day, cap ₹25,000.', provisionId: 'rti-2005-core',
      },
      {
        id: 'crc-n5', section: 'IT Act Secs. 43 · 66 · 66C · 66D', hiSection: 'IT धारा 43 · 66 · 66C · 66D',
        title: 'Cyber Offences', hiTitle: 'साइबर अपराध',
        point: 'Unauthorised access/damage — compensation (43) and offence if dishonest (66); identity theft (66C); cheating by personation using computer (66D); cyber terrorism (66F, up to life); obscene content (67).',
        hiPoint: 'अनधिकृत पहुँच/क्षति — प्रतिकर (43) व बेईमानी से हो तो अपराध (66); पहचान की चोरी (66C); कंप्यूटर से प्रतिरूपण द्वारा छल (66D); साइबर आतंकवाद (66F, आजीवन तक); अश्लील सामग्री (67)।',
        trick: '66C = Identity · 66D = Impersonation.', provisionId: 'it-dpdp-core',
      },
      {
        id: 'crc-n6', section: 'IT Sec. 79 · DPDP 2023', hiSection: 'IT धारा 79 · DPDP 2023',
        title: 'Safe Harbour & Data Rights', hiTitle: 'सेफ हार्बर व डेटा अधिकार',
        point: 'Intermediaries are not liable for third-party content if they observe due diligence and act on actual knowledge / court order (Sec. 79; Shreya Singhal). DPDP 2023 gives data principals consent & erasure rights.',
        hiPoint: 'मध्यस्थ तृतीय पक्ष सामग्री हेतु उत्तरदायी नहीं यदि सम्यक तत्परता बरतें और वास्तविक ज्ञान / न्यायालय आदेश पर कार्य करें (धारा 79; श्रेया सिंघल)। DPDP 2023 सहमति व मिटाने का अधिकार देता है।',
        trick: '79 = Safe Harbour.', provisionId: 'it-dpdp-core',
      },
    ],
  },

  // ───────────────────────────── 21. ADMIN · GOV ─────────────────────────────
  {
    statuteId: 'admin-gov',
    icon: '🏛️',
    color: '#475569',
    theme: 'Govt, Lokpal & Service Rules',
    hiTheme: 'प्रशासनिक एवं सरकारी सेवा नियम',
    centralIdea: 'Lokpal · CVC · Anti-Corruption · Art. 311 · CAT · CCS Conduct Rules',
    hiCentralIdea: 'लोकपाल · CVC · भ्रष्टाचार निवारण · अनु. 311 · CAT · CCS आचरण नियम',
    mnemonic: 'PCA 17A = prior approval; Sec. 8 proviso = report bribe within 7 days',
    keySections: ['Lokpal Sec. 3', 'Lokpal Sec. 4', 'CVC Act 2003', 'PCA Sec. 7', 'PCA Sec. 8', 'PCA Sec. 17A', 'Art. 311', 'Art. 323A', 'CAT Act 1985', 'CCS (Conduct) 1964', 'CCS (CCA) 1965'],
    nodes: [
      {
        id: 'gov-n1', section: 'Lokpal Act 2013 · Secs. 3 & 4', hiSection: 'लोकपाल 2013 · धारा 3 व 4',
        title: 'Lokpal Composition', hiTitle: 'लोकपाल की संरचना',
        point: 'Chairperson + up to 8 Members (50% judicial; at least 50% from SC/ST/OBC/minorities/women). Selection committee: PM, Lok Sabha Speaker, Leader of Opposition, CJI or nominee judge, eminent jurist.',
        hiPoint: 'अध्यक्ष + अधिकतम 8 सदस्य (50% न्यायिक; न्यूनतम 50% SC/ST/OBC/अल्पसंख्यक/महिला)। चयन समिति: प्रधानमंत्री, लोकसभा अध्यक्ष, नेता प्रतिपक्ष, CJI या नामित न्यायाधीश, प्रख्यात न्यायविद।',
        trick: '“1 + 8, half judicial”.', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
      {
        id: 'gov-n2', section: 'CVC Act 2003', hiSection: 'CVC अधिनियम 2003',
        title: 'Central Vigilance Commission', hiTitle: 'केंद्रीय सतर्कता आयोग',
        point: 'Statutory multi-member body (CVC + up to 2 VCs) superintending vigilance administration and the CBI’s anti-corruption investigations; also the designated agency for whistle-blower complaints.',
        hiPoint: 'वैधानिक बहु-सदस्यीय निकाय (CVC + अधिकतम 2 सतर्कता आयुक्त) — सतर्कता प्रशासन व CBI की भ्रष्टाचार जाँच का अधीक्षण; व्हिसल-ब्लोअर शिकायतों हेतु नामित एजेंसी।',
        trick: 'CVC supervises CBI (corruption).', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
      {
        id: 'gov-n3', section: 'PCA Secs. 7 & 8', hiSection: 'PCA धारा 7 व 8',
        title: 'Bribe Taking & Giving', hiTitle: 'रिश्वत लेना व देना',
        point: 'After the 2018 amendment, both taking (Sec. 7) and giving a bribe (Sec. 8) are offences (3–7 years). A coerced giver who reports to the agency within 7 days is protected (Sec. 8 proviso).',
        hiPoint: '2018 संशोधन के बाद रिश्वत लेना (धारा 7) व देना (धारा 8) दोनों अपराध (3–7 वर्ष)। विवश होकर देने वाला 7 दिन में एजेंसी को सूचित करे तो संरक्षित (धारा 8 परंतुक)।',
        trick: 'Report within 7 days = Immunity.', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
      {
        id: 'gov-n4', section: 'PCA Sec. 17A', hiSection: 'PCA धारा 17A',
        title: 'Prior Approval for Inquiry', hiTitle: 'जाँच हेतु पूर्व अनुमति',
        point: 'No police inquiry or investigation into decisions/recommendations of a public servant in official functions without prior approval of the competent authority — not required for on-the-spot trap cases.',
        hiPoint: 'लोक सेवक के पदीय निर्णयों/सिफ़ारिशों की पुलिस जाँच सक्षम प्राधिकारी की पूर्व अनुमति के बिना नहीं — रंगे हाथ ट्रैप मामलों में आवश्यक नहीं।',
        trick: '17A = Honest officer shield.', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
      {
        id: 'gov-n5', section: 'Art. 311', hiSection: 'अनु. 311',
        title: 'Civil Servant Protection', hiTitle: 'सिविल सेवक संरक्षण',
        point: 'No dismissal/removal by an authority subordinate to the appointing authority; no dismissal, removal or reduction in rank without inquiry and reasonable opportunity of being heard (Art. 311(2)).',
        hiPoint: 'नियुक्ति प्राधिकारी से अधीनस्थ द्वारा पदच्युति/निष्कासन नहीं; जाँच व सुनवाई के युक्तियुक्त अवसर के बिना पदच्युति, निष्कासन या पदावनति नहीं (अनु. 311(2))।',
        trick: 'Double shield: Authority + Hearing.', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
      {
        id: 'gov-n6', section: 'Art. 323A · CAT 1985 · CCS Rules', hiSection: 'अनु. 323A · CAT 1985 · CCS नियम',
        title: 'CAT & Conduct Rules', hiTitle: 'CAT व आचरण नियम',
        point: 'CAT decides service disputes of central employees; HC judicial review over CAT is part of basic structure (L. Chandra Kumar, 1997). CCS (Conduct) Rules 1964 & CCS (CCA) Rules 1965 govern discipline & penalties.',
        hiPoint: 'CAT केंद्रीय कर्मचारियों के सेवा विवाद तय करता; CAT पर HC का न्यायिक पुनर्विलोकन मूल ढाँचे का भाग (एल. चंद्र कुमार, 1997)। CCS (आचरण) 1964 व CCS (CCA) 1965 अनुशासन व दंड नियंत्रित करते हैं।',
        trick: 'CAT → HC Division Bench → SC.', provisionId: 'gov-lokpal-cvc-pca-cat-ccs',
      },
    ],
  },
];

export const INFOGRAPHIC_BY_STATUTE: Partial<Record<StatuteId, TopicInfographic>> =
  TOPIC_INFOGRAPHICS.reduce(
    (acc, item) => {
      acc[item.statuteId] = item;
      return acc;
    },
    {} as Partial<Record<StatuteId, TopicInfographic>>
  );

export const TOTAL_INFOGRAPHIC_NODES = TOPIC_INFOGRAPHICS.reduce((n, t) => n + t.nodes.length, 0);

/** Extract numeric section / article tokens like "173", "176(3)", "21A", "2(62)". */
export function extractSectionTokens(text: string): string[] {
  const matches = text.match(/\b\d+[A-Z]?(?:\(\d+\))?/g) ?? [];
  return Array.from(new Set(matches.map((m) => m.replace(/\(.*\)/, ''))));
}

/**
 * Curated card → infographic node links (exact points each flashcard tests).
 * New cards without an entry fall back to automatic Section-number matching.
 */
export const CARD_NODE_LINKS: Record<string, string[]> = {
  'fc-const-1': ['const-n1'],
  'fc-const-2': ['const-n3', 'const-n5'],
  'fc-const-3': ['const-n4'],
  'fc-const-4': ['const-n6'],
  'fc-bnss-1': ['bnss-n1'],
  'fc-bnss-2': ['bnss-n3'],
  'fc-bnss-3': ['bnss-n4'],
  'fc-bnss-4': ['bnss-n6'],
  'fc-bns-1': ['bns-n1', 'bns-n2', 'bns-n6'],
  'fc-bsa-1': ['bsa-n1', 'bsa-n2'],
  'fc-ica-1': ['ica-n2'],
  'fc-ica-2': ['ica-n3'],
  'fc-ica-3': ['ica-n4'],
  'fc-ica-4': ['ica-n6'],
  'fc-soga-1': ['soga-n1'],
  'fc-soga-2': ['soga-n4'],
  'fc-soga-3': ['soga-n6'],
  'fc-other-1': ['ipa-n5'],
  'fc-other-2': ['nia-n4', 'nia-n5'],
  'fc-other-3': ['crc-n2', 'crc-n3'],
  'fc-rail-124a': ['rail-n4', 'rail-n5'],
  'fc-mv-139-134a': ['mv-n3', 'mv-n4'],
  'fc-aviation-2024': ['av-n1', 'av-n2', 'av-n6'],
  'fc-banking-sarfaesi-upi': ['bank-n2', 'bank-n5'],
  'fc-property-rera-tpa': ['prop-n1', 'prop-n4', 'prop-n5'],
  'fc-family-sec6-144': ['fam-n3', 'fam-n6'],
  'fc-cyber-ipr': ['cip-n1', 'cip-n2', 'cip-n3', 'cip-n6'],
  'fc-health-env-labour': ['eel-n2', 'eel-n5'],
  'fc-companies-salomon-opc': ['ca-n1', 'ca-n2', 'ca-n3'],
  'fc-companies-ultra-vires-csr': ['ca-n4', 'ca-n5', 'ca-n6'],
  'fc-maritime-ports-admiralty': ['mar-n1', 'mar-n2', 'mar-n4'],
  'fc-health-mtp-mhca': ['hlth-n1', 'hlth-n3', 'hlth-n4'],
  'fc-admin-lokpal-pca': ['gov-n1', 'gov-n4', 'gov-n5'],
};

/**
 * Per-card visual breakdown: which infographic nodes of the card's topic are
 * directly tested by this flashcard (matched by Section / Article numbers in
 * the badge + prompt). Falls back to the first node so something is always lit.
 */
export function getHighlightedNodeIdsForCard(card: FlashcardItem): string[] {
  const blueprint = INFOGRAPHIC_BY_STATUTE[card.statuteId];
  if (!blueprint) return [];
  const curated = (CARD_NODE_LINKS[card.id] ?? []).filter((id) => blueprint.nodes.some((n) => n.id === id));
  if (curated.length > 0) return curated;
  const cardTokens = new Set(extractSectionTokens(`${card.badge} ${card.frontPrompt} ${card.keyTakeaway}`));
  const hits = blueprint.nodes
    .filter((node) => extractSectionTokens(node.section).some((t) => cardTokens.has(t)))
    .map((node) => node.id);
  return hits.length > 0 ? hits : [blueprint.nodes[0].id];
}
