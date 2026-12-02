import { LegalProvision } from '../types/legal';

export const SECTORAL_LAWS_PART1: LegalProvision[] = [
  // ================= 1. RAILWAY LAWS (भारतीय रेलवे कानून) =================
  {
    id: 'rail-act-1989-passenger-tickets',
    statuteId: 'railway',
    sectionLabel: 'Railways Act 1989: Secs. 50, 55, 59, 137–145',
    hindiSectionLabel: 'रेल अधिनियम 1989: धारा 50, 55, 59, 137–145',
    numberKey: '137',
    chapter: 'Railways Act, 1989 — Ticket Rules, Chain Pulling, Nuisance & Passenger Duties',
    hindiChapter: 'रेल अधिनियम, 1989 — टिकट नियम, चेन पुलिंग, उपद्रव एवं यात्री कर्तव्य',
    title: 'Valid Pass/Ticket Requirement, Ticketless Travel (Secs. 137–138), Alarm Chain Pulling (Sec. 141) & Roof Travel (Sec. 156)',
    hindiTitle: 'वैध टिकट अनिवार्यता, बेटिकट यात्रा (धारा 137–138), अलार्म चेन खींचना (धारा 141) एवं छत पर यात्रा निषेध',
    instrumentType: 'Central Act',
    legalStatus: 'Active',
    importance: 'core',
    statutoryText:
      'Section 55 prohibits entering or remaining in any carriage without a proper pass or ticket. Section 59 regulates communication between passengers and railway servants in charge of a train (alarm chain). Section 137 penalizes fraudulent travel without a ticket or with intent to defraud (up to 6 months imprisonment or fine up to ₹1,000, plus excess charge of minimum ₹250 + fare). Section 138 governs non-fraudulent excess/unbooked travel (ordinary single fare + excess charge). Section 141 penalizes needless interference with Alarm Chain without reasonable and sufficient cause (fine up to ₹1,000 or imprisonment up to 1 year or both). Section 145 penalizes drunkenness or nuisance in railway premises/coach; Section 156 penalizes travelling on roof, step, or engine of a train.',
    hindiText:
      'धारा 55 वैध पास या टिकट के बिना रेल के डिब्बे में यात्रा वर्जित करती है। धारा 137 कपटपूर्वक बिना टिकट यात्रा पर 6 माह तक कारावास या ₹1,000 तक जुर्माना (न्यूनतम ₹250 अतिरिक्त प्रभार + किराया सहित) लगाती है। धारा 138 में बिना कपट (जैसे समय की कमी से टिकट न ले पाना और टीटीई को स्वयं बताना) साधारण किराया + निर्धारित अतिरिक्त शुल्क देय है। धारा 141 बिना पर्याप्त एवं उचित कारण के अलार्म चेन खींचने पर 1 वर्ष तक कारावास या ₹1,000 तक जुर्माना निर्धारित करती है। धारा 145 नशा/उपद्रव तथा धारा 156 ट्रेन की छत या पायदान पर यात्रा को दंडनीय बनाती है।',
    simplifiedPoints: [
      'Crucial Citizen Difference (Sec. 137 vs Sec. 138): Fraudulent evasion is a CRIMINAL offence (Sec. 137), whereas boarding urgently and voluntarily informing the TTE or holding a lower-class ticket with willingness to pay difference falls under civil excess fare collection (Sec. 138).',
      'Valid Reason for Alarm Chain (Sec. 141): Fire in coach, child/elderly passenger left behind while boarding, sudden medical emergency, or robbery ARE valid "reasonable and sufficient causes"!',
    ],
    hindiPoints: [
      'धारा 137 (कपटपूर्ण बेटिकट यात्रा = दांडिक अपराध) और धारा 138 (सद्भावपूर्वक अतिरिक्त किराया भुगतान) में बड़ा अंतर है!',
      'कोच में आग लगना, बच्चे/बुजुर्ग का प्लेटफॉर्म पर छूट जाना, गंभीर मेडिकल इमरजेंसी या डकैती अलार्म चेन खींचने के वैध कारण हैं।',
    ],
    punishmentOrRemedy: 'Sec. 137: Up to 6 months jail / ₹1,000 fine + excess fare; Sec. 141: Up to 1 year jail / ₹1,000 fine',
    tags: ['Railways Act 1989', 'Ticketless Travel Sec 137', 'Alarm Chain Sec 141', 'Passenger Duties'],
  },
  {
    id: 'rail-accident-comp-124a-rct',
    statuteId: 'railway',
    sectionLabel: 'Railways Act Secs. 123–124A & RCT Act 1987',
    hindiSectionLabel: 'रेल अधिनियम धारा 123–124A एवं रेल दावा अधिकरण अधिनियम 1987',
    numberKey: '124A',
    chapter: 'Railway Accident & Untoward Incident Compensation Rules + Railway Claims Tribunal',
    hindiChapter: 'रेल दुर्घटना एवं अप्रिय घटना मुआवजा नियम + रेल दावा अधिकरण (RCT)',
    title: 'Strict No-Fault Compensation of ₹8 Lakh for Death in Train Accident / Untoward Incident (Sec. 124A)',
    hindiTitle: 'रेल दुर्घटना या अप्रिय घटना (चलती ट्रेन से गिरना आदि) में मृत्यु पर ₹8 लाख का दोष-रहित मुआवजा (धारा 124A)',
    instrumentType: 'Central Act',
    legalStatus: 'Amended',
    importance: 'landmark',
    statutoryText:
      'Section 124 covers collisions, derailments, or train accidents, while Section 124A covers "Untoward Incidents" defined under Sec. 123(c)—including terrorist acts, violent attacks, robbery/dacoity on a train, or ACCIDENTAL FALLING OF ANY PASSENGER FROM A TRAIN CARRYING PASSENGERS! Liability of the Railway Administration under Sec. 124A is STRICT / NO-FAULT LIABILITY (wrongful act, neglect, or default of Railways need NOT be proved!), except in 5 narrow provisos: (a) suicide or attempted suicide, (b) self-inflicted injury, (c) own criminal act, (d) act committed in intoxication/insanity, or (e) natural cause/disease. Under the Railway Accidents and Untoward Incidents (Compensation) Amendment Rules (w.e.f. 2017), statutory compensation for DEATH or permanent total disability (loss of sight/both limbs) is ₹8,00,000 (₹8 Lakh) plus statutory interest! Exclusive jurisdiction vests in the Railway Claims Tribunal (RCT Act, 1987, Secs. 13 & 17 — 1-year limitation, condonable).',
    hindiText:
      'धारा 124 रेल टक्कर/पटरी से उतरने तथा धारा 124A "अप्रिय घटना" (Untoward Incident — धारा 123(c): चलती ट्रेन से यात्री का दुर्घटनावश गिरना, ट्रेन में डकैती/हिंसक हमला या आतंकी घटना) पर लागू होती है। धारा 124A के अंतर्गत रेलवे का दायित्व "कठोर दोष-रहित दायित्व" (Strict No-Fault Liability) है—अर्थात् रेलवे की लापरवाही साबित करना आवश्यक नहीं है (केवल आत्महत्या, स्वयं को चोट पहुँचाने या नशे की स्थिति को छोड़कर)। संशोधित मुआवजा नियमों के तहत मृत्यु या पूर्ण स्थायी दिव्यांगता पर ₹8,00,000 (₹8 लाख) + ब्याज देय है। इसका अनन्य क्षेत्राधिकार रेल दावा अधिकरण (RCT Act 1987, 1 वर्ष परिसीमा) के पास है।',
    simplifiedPoints: [
      'Landmark Supreme Court Rule (Union of India v. Rina Devi, 2018): Mere absence of a physical ticket on the body of a deceased accident victim does NOT automatically negate "bona fide passenger" status—an affidavit of relevant facts shifts the burden to Railways; also, injury sustained while boarding or deboarding a moving train IS an "untoward incident" (NOT "self-inflicted injury") attracting full ₹8 Lakh compensation!',
      'Valid Platform Ticket holder inside station premises IS also treated as a "passenger" for Sec. 124A untoward incident protection!',
    ],
    hindiPoints: [
      'सुप्रीम कोर्ट का ऐतिहासिक निर्णय (भारत संघ बनाम रीना देवी, 2018): दुर्घटना में मृतक के पास से टिकट न मिलना मात्र उसे "सद्भावी यात्री" होने से वंचित नहीं करता (शपथपत्र पर्याप्त प्रारंभिक साक्ष्य है); तथा ट्रेन में चढ़ते या उतरते समय फिसलकर गिरना भी "अप्रिय घटना" है जिस पर पूरा ₹8 लाख मुआवजा मिलता है!',
      'वैध प्लेटफॉर्म टिकट धारक व्यक्ति भी स्टेशन परिसर में धारा 124A के अंतर्गत "यात्री" माना जाता है!',
    ],
    landmarkCase: {
      name: 'Union of India v. Rina Devi & Union of India v. Prabhakaran Vijaya Kumar',
      citation: '(2019) 3 SCC 572 / (2008) 9 SCC 527',
      principle: 'Section 124A embodies welfare strict liability; accidental fall while boarding/alighting a train is an untoward incident, not contributory negligence, entitling dependents to ₹8 Lakh with interest.',
      hindiPrinciple: 'धारा 124A कल्याणकारी कठोर दायित्व का सिद्धांत है; ट्रेन में चढ़ते-उतरते समय गिरना अप्रिय घटना है और आश्रित ₹8 लाख व ब्याज के अधिकारी हैं।',
    },
    punishmentOrRemedy: '₹8,00,000 Compensation for Death / Total Disability before Railway Claims Tribunal (RCT)',
    tags: ['Railway Compensation ₹8 Lakh', 'Section 124A Untoward Incident', 'Rina Devi Case', 'RCT Act 1987'],
  },
  {
    id: 'rail-refund-rpf-rpup-service',
    statuteId: 'railway',
    sectionLabel: 'Refund Rules 2015 · RPF Act 1957 · RP(UP) Act 1966',
    hindiSectionLabel: 'रिफंड नियम 2015 · RPF अधिनियम 1957 · रेल संपत्ति अधिनियम 1966',
    numberKey: '2015',
    chapter: 'Passenger Refund/Cancellation Rules, RPF Powers, Employee Service & RailMadad Rights',
    hindiChapter: 'टिकट रद्दीकरण/रिफंड नियम, RPF शक्तियाँ, रेलवे सेवा/भर्ती नियम एवं रेलमदद अधिकार',
    instrumentType: 'Rules',
    legalStatus: 'Active',
    importance: 'core',
    title: 'Confirmed/RAC/Waitlist Refund Slabs, 3-Hour Delay Full Refund, RPF vs. GRP & RRB Integrity Rules',
    hindiTitle: 'कन्फर्म/RAC/वेटिंग टिकट रिफंड नियम, 3 घंटे ट्रेन लेट पर पूरा रिफंड, RPF बनाम GRP एवं भर्ती नियम',
    statutoryText:
      '1. Railway Passengers (Cancellation of Ticket and Refund of Fare) Rules, 2015: (a) Confirmed ticket cancelled >48 hrs before scheduled departure: flat clerkage/cancellation fee (₹240 AC 1st/Exec, ₹200 AC 2-Tier/1st Class, ₹180 AC 3-Tier/CC, ₹120 Sleeper, ₹60 Second Class); (b) 48 hrs to 12 hrs before departure: 25% of fare deducted; (c) 12 hrs to 4 hrs before departure: 50% deducted; (d) Less than 4 hrs: NO refund on confirmed ticket; (e) RAC / Waitlisted tickets cancelled up to 30 MINUTES before departure get full refund minus ₹60 clerkage (e-Waitlisted tickets remaining fully WL after chart preparation are auto-cancelled with auto-refund!); (f) Train delayed by MORE THAN 3 HOURS and passenger does not travel: 100% FULL FARE REFUND via TDR filed before actual departure! (g) AC failure in coach: entitled to difference of fare between AC and non-AC class. 2. RPF Act, 1957 & Railway Property (Unlawful Possession) Act, 1966 (Sec. 3): RPF protects railway property, passenger area & passenger security; RP(UP) inquiry officer is NOT a police officer for confession bar, whereas FIR investigation of IPC/BNS cognizable crimes on trains vests in State GRP (Government Railway Police). 3. Railway Servants (Discipline & Appeal) Rules, 1968 + Art. 311 govern railway employees; Public Examinations (Prevention of Unfair Means) Act, 2024 + RRB norms impose 3–10 yrs jail & ₹1 Cr fine on organized RRB paper leaks. 4. Passenger complaints: Helpline 139 / RailMadad & Consumer Commissions (trains deficiency of service held actionable under CPA!).',
    hindiText:
      '1. रेलवे टिकट रद्दीकरण एवं रिफंड नियम, 2015: (क) प्रस्थान से 48 घंटे से अधिक पूर्व कन्फर्म टिकट रद्द करने पर केवल निश्चित शुल्क कटता है (स्लीपर ₹120, 3AC ₹180, 2AC ₹200, 1AC ₹240); (ख) 48 से 12 घंटे पूर्व: 25% कटौती; (ग) 12 से 4 घंटे पूर्व: 50% कटौती; (घ) RAC या वेटिंग टिकट प्रस्थान से 30 मिनट पहले तक रद्द करने पर केवल ₹60 क्लर्केज कटकर शेष रिफंड (ऑनलाइन ई-वेटिंग टिकट चार्ट बनने पर स्वतः रद्द व रिफंड होता है); (ङ) ट्रेन 3 घंटे से अधिक लेट होने पर यात्रा न करने वाले यात्री को TDR भरने पर 100% पूरा किराया वापस मिलता है! 2. RPF अधिनियम 1957 व रेल संपत्ति (अवैध कब्जा) अधिनियम 1966: रेल संपत्ति व यात्री सुरक्षा RPF देखती है, जबकि संगीन BNS अपराधों की FIR राजकीय रेलवे पुलिस (GRP) दर्ज करती है। 3. RRB भर्ती परीक्षा में पेपर लीक/नकल पर लोक परीक्षा अधिनियम, 2024 के तहत कठोर दंड है। 4. शिकायत एवं उपभोक्ता अधिकार: हेल्पलाइन 139 / RailMadad तथा उपभोक्ता आयोग में सेवा में कमी हेतु मुआवजा दावा किया जा सकता है।',
    simplifiedPoints: [
      '3-Hour Delay Golden Rule: Even on a Tatkal Confirmed ticket (which normally carries zero voluntary cancellation refund), if the train is delayed by MORE than 3 hours or cancelled by Railways, you get 100% FULL REFUND!',
      'Supreme Court in Northern Railway v. Ashwini Kumar confirmed Railways is liable in Consumer Commissions for deficiency of service (e.g., reserved coach unauthorized intrusion causing theft, unhygienic/non-functional amenities, or unexplained prolonged delay causing missed connecting flight).',
    ],
    hindiPoints: [
      'तत्काल कन्फर्म टिकट पर सामान्यतः रिफंड नहीं मिलता, परंतु यदि ट्रेन रद्द हो जाए या 3 घंटे से अधिक लेट हो जाए तो TDR भरने पर 100% पूरा रिफंड मिलता है!',
      'आरक्षित डिब्बे में अनधिकृत भीड़ घुसने से चोरी होने या AC खराब होने पर यात्री उपभोक्ता आयोग (Consumer Forum) से मुआवजा पा सकता है।',
    ],
    punishmentOrRemedy: '100% Refund on >3h Delay; RailMadad 139; RP(UP) Sec. 3 up to 5 yrs jail',
    tags: ['Railway Refund Rules', 'RAC Waitlist 30m', 'RPF vs GRP', 'RailMadad 139', 'RRB Exam Law'],
  },

  // ================= 2. TRANSPORT & PARIVAHAN LAWS (सड़क एवं परिवहन कानून) =================
  {
    id: 'mv-act-dl-rc-digilocker-permits',
    statuteId: 'parivahan',
    sectionLabel: 'MV Act 1988 Secs. 3–66 & CMVR Rule 139',
    hindiSectionLabel: 'मोटर वाहन अधिनियम धारा 3–66 एवं CMVR नियम 139',
    numberKey: '139',
    chapter: 'Driving Licence, Vehicle Registration, Fitness, PUC, Commercial Permits & DigiLocker Law',
    hindiChapter: 'ड्राइविंग लाइसेंस (DL), वाहन पंजीकरण (RC), फिटनेस, PUC, परमिट एवं डिजिलॉकर नियम',
    instrumentType: 'Central Act',
    legalStatus: 'Amended',
    importance: 'core',
    title: 'DL/Learner Rules, Mandatory RC & Fitness, PUC Certificate, Commercial Permits & Legal Validity of DigiLocker/mParivahan',
    hindiTitle: 'DL एवं लर्नर नियम, अनिवार्य RC/फिटनेस, प्रदूषण प्रमाणपत्र (PUC), कमर्शियल परमिट एवं डिजिलॉकर/mParivahan की वैधता',
    statutoryText:
      '1. Driving Licence (Secs. 3–19 MV Act): Sec. 3 mandates an effective DL in public places; Sec. 4 sets minimum age at 18 years (16 yrs only for gearless motor cycle ≤50cc; 20 yrs for transport vehicle). Learner’s Licence valid for 6 months. Per 2019 Amendment, DL renewal window runs from 1 year BEFORE expiry up to 1 year AFTER expiry without re-test! 2. Registration, Fitness & PUC (Secs. 39–56 & CMVR Rule 115): Private non-transport RC valid for 15 years (renewable in 5-year blocks subject to fitness & green norms); transport vehicles require periodic Automated Testing Station (ATS) Fitness Certificate (Sec. 56). Valid Pollution Under Control (PUC) Certificate mandatory after first year (Sec. 190(2) penalty up to ₹10,000!). 3. Commercial Permits (Sec. 66): Using motor vehicle as transport vehicle (stage carriage, contract carriage, cab aggregator under Sec. 93, goods carriage) without permit attracts ₹10,000 fine (Sec. 192A). 4. Electronic Documents Validity (CMVR Rule 139 as amended in 2018): Production of DL, RC, Insurance, Fitness & PUC in electronic form via DigiLocker or mParivahan app is LEGALLY DEEMED EQUIVALENT to producing original physical certificates—traffic police CANNOT seize physical DL or levy non-production fine when shown on DigiLocker/mParivahan (seizure recorded electronically on e-Challan portal)!',
    hindiText:
      '1. ड्राइविंग लाइसेंस (धारा 3–19): सार्वजनिक स्थान पर वाहन चलाने हेतु वैध DL अनिवार्य है (न्यूनतम आयु 18 वर्ष; 50cc तक बिना गियर वाहन हेतु 16 वर्ष; कमर्शियल वाहन हेतु 20 वर्ष)। 2019 संशोधन के बाद DL समाप्ति से 1 वर्ष पहले से लेकर 1 वर्ष बाद तक बिना पुनः टेस्ट नवीनीकृत कराया जा सकता है। 2. पंजीकरण (RC), फिटनेस व PUC (धारा 39–56 व नियम 115): निजी वाहन का पंजीकरण 15 वर्ष हेतु वैध होता है; प्रदूषण नियंत्रण प्रमाणपत्र (PUC) न होने पर धारा 190(2) के तहत भारी जुर्माना है। 3. कमर्शियल परमिट (धारा 66): बिना परमिट सवारी/माल ढोने पर ₹10,000 जुर्माना (धारा 192A)। 4. डिजिलॉकर व mParivahan की कानूनी मान्यता (CMVR नियम 139): DigiLocker या mParivahan ऐप में उपलब्ध डिजिटल DL, RC, बीमा व PUC मूल कागज़ी दस्तावेज़ों के पूर्णतः समतुल्य मान्य हैं—इन्हें दिखाने पर ट्रैफिक पुलिस कागज़ न होने का चालान नहीं कर सकती!',
    simplifiedPoints: [
      'Supreme Court Landmark Rule (Mukund Dewangan v. Oriental Insurance Co. Ltd., 2017): A person holding a Light Motor Vehicle (LMV) Driving Licence CAN legally drive a transport/commercial vehicle whose unladen/gross vehicle weight does NOT exceed 7,500 kg without needing a separate transport endorsement!',
      'Highways & Carriage Laws: National Highways Act, 1956 governs NHAI land acquisition/FASTag user-fee administration; Carriage by Road Act, 2007 regulates common carriers & goods forwarding notes; Road Transport Corporations Act, 1950 governs State RTC buses (UPSRTC, MSRTC, etc.).',
    ],
    hindiPoints: [
      'सुप्रीम कोर्ट निर्णय (मुकुंद देवांगन बनाम ओरिएंटल इंश्योरेंस, 2017): LMV ड्राइविंग लाइसेंस धारक व्यक्ति 7,500 किलोग्राम तक के हल्के कमर्शियल/ट्रांसपोर्ट वाहन को बिना अलग एंडोर्समेंट के वैध रूप से चला सकता है!',
      'CMVR नियम 139 के तहत DigiLocker या mParivahan पर दस्तावेज़ दिखाना कानूनी रूप से 100% वैध है।',
    ],
    landmarkCase: {
      name: 'Mukund Dewangan v. Oriental Insurance Company Limited',
      citation: '(2017) 14 SCC 663',
      principle: 'Light Motor Vehicle (LMV) licence includes transport vehicles of that class whose gross vehicle weight does not exceed 7,500 kg; insurers cannot repudiate claims for lack of separate transport endorsement.',
      hindiPrinciple: 'LMV लाइसेंस में 7,500 किग्रा तक के ट्रांसपोर्ट वाहन शामिल हैं; बीमा कंपनी अलग ट्रांसपोर्ट एंडोर्समेंट न होने के आधार पर दावा खारिज नहीं कर सकती।',
    },
    tags: ['DigiLocker Rule 139', 'Driving Licence', 'Mukund Dewangan LMV', 'PUC & Fitness', 'Commercial Permit'],
  },
  {
    id: 'mv-act-challan-accident-mact-insurance',
    statuteId: 'parivahan',
    sectionLabel: 'MV Act Secs. 134A, 146, 161–166 & 177–199A',
    hindiSectionLabel: 'मोटर वाहन अधिनियम धारा 134A, 146, 161–166 एवं 177–199A',
    numberKey: '166',
    chapter: 'Traffic E-Challan Fines, Good Samaritan Shield, Third-Party Insurance & Road Accident Compensation',
    hindiChapter: 'ट्रैफिक ई-चालान जुर्माना, नेक व्यक्ति (Good Samaritan) सुरक्षा, थर्ड-पार्टी बीमा एवं सड़क दुर्घटना मुआवजा',
    instrumentType: 'Central Act',
    legalStatus: 'Amended',
    importance: 'landmark',
    title: '2019 Traffic E-Challan Rates, Good Samaritan Law (Sec. 134A), Mandatory 3rd-Party Insurance & MACT / Hit-and-Run Compensation',
    hindiTitle: '2019 ई-चालान दरें, गुड समैरिटन सुरक्षा (धारा 134A), अनिवार्य थर्ड-पार्टी बीमा एवं MACT / हिट-एंड-रन मुआवजा',
    statutoryText:
      '1. Good Samaritan Protection (Sec. 134A, inserted 2019): Any bystander who in good faith renders emergency medical/non-medical assistance to a road accident victim SHALL NOT be liable for any civil or criminal action, cannot be forced by police/hospitals to disclose personal identity or pay admission fees, and need not become a witness unwillingly! 2. Mandatory Third-Party Insurance (Sec. 146): Driving an uninsured vehicle in public attracts ₹2,000 fine (₹4,000 repeat) under Sec. 196. 3. Road Accident Compensation Tiers: (a) Hit-and-Run Solatium Scheme (Sec. 161, enhanced w.e.f. April 2022): ₹2,00,000 for Death & ₹50,000 for Grievous Hurt where offending vehicle identity cannot be ascertained; (b) No-Fault Expedited Compensation (Sec. 164): ₹5,00,000 for Death & ₹2,50,000 for Grievous Hurt without proving wrongful neglect; (c) Full Multiplier Compensation before Motor Accident Claims Tribunal — MACT (Sec. 166): Claim application to be filed within 6 MONTHS of occurrence of accident (police DAR — Detailed Accident Report under Sec. 159 also treated as claim petition!). 4. Key 2019 E-Challan Offences: Sec. 181 Driving without DL (₹5,000); Sec. 183 Overspeeding (₹1,000–₹2,000 LMV); Sec. 184 Dangerous driving / mobile phone while driving (₹1,000–₹5,000 first offence); Sec. 185 Drunk Driving — BAC >30mg/100ml blood (₹10,000 and/or 6 months jail; ₹15,000/2 yrs repeat); Sec. 194B No Seatbelt (₹1,000); Sec. 194D No Helmet + 3-month DL disqualification (₹1,000); Sec. 194E Blocking Ambulance/Fire Brigade (₹10,000); Sec. 199A Juvenile Driving Offence (Guardian/Owner fined ₹25,000 + up to 3 yrs jail + 12-month RC cancellation + juvenile barred from getting DL until age 25!).',
    hindiText:
      '1. गुड समैरिटन / नेक व्यक्ति कानून (धारा 134A): सड़क दुर्घटना पीड़ित को अस्पताल पहुँचाने वाले मददगार पर कोई दीवानी/फौजदारी दायित्व नहीं होगा, न ही पुलिस/अस्पताल उससे जबरन नाम-पता पूछेंगे या फीस माँगेंगे! 2. अनिवार्य थर्ड-पार्टी बीमा (धारा 146): बिना बीमा वाहन चलाने पर ₹2,000 जुर्माना (धारा 196)। 3. सड़क दुर्घटना मुआवजा के 3 स्तर: (क) हिट-एंड-रन योजना (धारा 161 — अज्ञात वाहन): मृत्यु पर ₹2,00,000 व गंभीर चोट पर ₹50,000; (ख) दोष-रहित मुआवजा (धारा 164): मृत्यु पर ₹5,00,000 व गंभीर चोट पर ₹2,50,000; (ग) MACT पूर्ण मुआवजा (धारा 166 — आय व आयु गुणक के अनुसार, दुर्घटना के 6 माह के भीतर दावा या पुलिस की DAR रिपोर्ट द्वारा)। 4. प्रमुख ई-चालान जुर्माना (2019 संशोधन): बिना DL ₹5,000 (धारा 181); शराब पीकर वाहन चलाना ₹10,000/6 माह जेल (धारा 185); बिना हेलमेट/सीटबेल्ट ₹1,000 (धारा 194B/194D); एम्बुलेंस का रास्ता रोकना ₹10,000 (धारा 194E); नाबालिग द्वारा वाहन चलाने पर अभिभावक/मालिक पर ₹25,000 जुर्माना + 3 वर्ष तक जेल + 12 माह RC रद्द + 25 वर्ष की आयु तक DL पर रोक (धारा 199A)!',
    simplifiedPoints: [
      'Contesting Wrong E-Challan: Citizens can check and pay genuine challans ONLY on echallan.parivahan.gov.in or contest wrongful camera e-challans online before the Virtual Traffic Court (vcourts.gov.in) / National Lok Adalat!',
      'Multiplier & Future Prospects Formula in MACT Death Claims is governed by Supreme Court Constitution Bench ruling in National Insurance Co. Ltd. v. Pranay Sethi (2017) & Sarla Verma v. DTC (2009).',
    ],
    hindiPoints: [
      'गलत ई-चालान कटने पर echallan.parivahan.gov.in या वर्चुअल ट्रैफिक कोर्ट (vcourts.gov.in) तथा लोक अदालत में ऑनलाइन चुनौती दी जा सकती है!',
      'सड़क दुर्घटना में MACT मुआवजे की गणना सुप्रीम कोर्ट के प्रणय सेठी (2017) और सरला वर्मा (2009) के फॉर्मूले से होती है।',
    ],
    landmarkCase: {
      name: 'National Insurance Co. Ltd. v. Pranay Sethi & SaveLIFE Foundation v. Union of India',
      citation: '(2017) 16 SCC 680 / (2016) 7 SCC 194',
      principle: 'Standardized addition of future prospects (40%/50% for age <40) in MACT motor accident claims (Pranay Sethi); Good Samaritan guidelines given force of law prior to statutory codification in Sec. 134A (SaveLIFE).',
      hindiPrinciple: 'MACT मोटर दुर्घटना मुआवजे में भविष्य की आय वृद्धि (Future Prospects) का मानक तय किया गया (प्रणय सेठी); तथा सड़क दुर्घटना मददगारों को विधिक संरक्षण मिला (सेवलाइफ फाउंडेशन)।',
    },
    punishmentOrRemedy: 'Hit & Run ₹2L; Sec. 164 ₹5L; MACT Full Claim; Juvenile Offence ₹25,000',
    tags: ['E-Challan 2019', 'Good Samaritan Sec 134A', 'Hit and Run ₹2 Lakh', 'MACT Sec 166', 'Third Party Insurance'],
  },

  // ================= 3. AVIATION & AIRPORT LAWS (विमानन एवं एयरपोर्ट कानून) =================
  {
    id: 'aviation-vayuyan-2024-aai-dgca',
    statuteId: 'aviation',
    sectionLabel: 'Bharatiya Vayuyan Adhiniyam 2024 · AAI Act 1994 · DGCA CAR',
    hindiSectionLabel: 'भारतीय वायुयान अधिनियम 2024 · AAI अधिनियम 1994 · DGCA यात्री चार्टर',
    numberKey: '2024',
    chapter: 'Civil Aviation Framework, Airport Regulation, Safety & Air Passenger Refund Charter',
    hindiChapter: 'नागर विमानन संहिता, एयरपोर्ट प्रबंधन, विमानन सुरक्षा एवं हवाई यात्री रिफंड अधिकार',
    formerProvision: 'Replaces colonial Aircraft Act, 1934 (Repealed)',
    instrumentType: 'Central Act',
    legalStatus: 'New Law',
    importance: 'reform-2023',
    title: 'Bharatiya Vayuyan Adhiniyam 2024 (Replacing Aircraft Act 1934), AAI Act 1994 & DGCA Air Passenger Rights',
    hindiTitle: 'भारतीय वायुयान अधिनियम 2024 (निरस्त विमान अधिनियम 1934 के स्थान पर), AAI अधिनियम एवं हवाई यात्री अधिकार',
    statutoryText:
      '1. Bharatiya Vayuyan Adhiniyam, 2024 (Act No. 16 of 2024): Repeals and replaces the 90-year-old Aircraft Act, 1934. Explicitly grants statutory status and regulatory powers to three apex aviation bodies: (a) Directorate General of Civil Aviation (DGCA — safety oversight & licensing), (b) Bureau of Civil Aviation Security (BCAS — airport & in-flight security), and (c) Aircraft Accident Investigation Bureau (AAIB — independent crash investigation). Expands regulation to indigenous aircraft design, manufacture, maintenance, Radio Telephone Operator certificates, and Cape Town Convention compliance, alongside Aircraft Rules, 1937. 2. Airports Authority of India (AAI) Act, 1994: Governs development, air traffic management (ATC), communication-navigation surveillance, and aerodrome operations across India (alongside AERA Act 2008 for major airport tariffs). 3. DGCA Civil Aviation Requirements (CAR) — Air Passenger Charter & Ticket Refund Rules: (a) 24-Hour Free Look-In Option: Passengers can cancel or amend a domestic ticket WITHOUT ANY PENALTY within 24 hours of booking, provided flight departure is at least 7 days away! (b) Denied Boarding (Overbooking): Full refund/alternate flight PLUS compensation up to ₹10,000 (if alternate flight >1 hr) or up to ₹20,000 (if >24 hrs); (c) Flight Cancellation (<2 weeks–24 hrs notice without alternate flight): Full refund + ₹5,000 to ₹10,000 compensation; (d) Refund Processing Timeline: Immediate for cash, within 7 working days for credit card/online portal bookings, and airlines CANNOT levy cancellation fee exceeding basic fare + fuel surcharge (UDF/PSF/GST airport taxes MUST be refunded in full even on non-refundable tickets!).',
    hindiText:
      '1. भारतीय वायुयान अधिनियम, 2024 (2024 का अधिनियम सं. 16): यह 90 वर्ष पुराने विमान अधिनियम, 1934 को निरस्त कर प्रतिस्थापित करता है। यह तीन शीर्ष संस्थाओं—DGCA (विमानन सुरक्षा व लाइसेंसिंग), BCAS (एयरपोर्ट व विमान सुरक्षा) तथा AAIB (विमान दुर्घटना जांच ब्यूरो)—को स्पष्ट वैधानिक दर्जा देता है तथा भारत में विमान डिज़ाइन व निर्माण को विनियमित करता है। 2. भारतीय विमानपत्तन प्राधिकरण (AAI) अधिनियम, 1994: देश के एयरपोर्ट प्रबंधन व एयर ट्रैफिक कंट्रोल (ATC) का संचालन करता है। 3. DGCA हवाई यात्री अधिकार एवं रिफंड नियम: (क) 24-घंटे फ्री लुक-इन विकल्प: यदि उड़ान में कम से कम 7 दिन शेष हों, तो बुकिंग के 24 घंटे के भीतर बिना किसी कैंसिलेशन शुल्क के टिकट रद्द या संशोधित किया जा सकता है! (ख) ओवरबुकिंग के कारण बोर्डिंग से इनकार (Denied Boarding) पर वैकल्पिक फ्लाइट के साथ ₹10,000 से ₹20,000 तक मुआवजा; (ग) नॉन-रिफंडेबल टिकट रद्द करने पर भी सभी एयरपोर्ट टैक्स (UDF/PSF/GST) 100% वापस करना अनिवार्य है!',
    simplifiedPoints: [
      'Crucial Tax Refund Rule on "Non-Refundable" Air Tickets: Even if a promotional air ticket is marked "Non-Refundable", DGCA CAR strictly mandates that statutory taxes, User Development Fee (UDF), Airport Development Fee (ADF), and Passenger Service Fee (PSF) MUST be refunded to the passenger if they do not fly—and cancellation charges can NEVER exceed Base Fare + Fuel Surcharge!',
      'Airlines must resolve complaints via the Ministry of Civil Aviation’s AirSewa portal/app; unresolved deficiency claims also lie before Consumer Commissions.',
    ],
    hindiPoints: [
      'नॉन-रिफंडेबल एयर टिकट पर भी यदि यात्री यात्रा नहीं करता है, तो एयरलाइन को UDF, PSF व GST जैसे सभी एयरपोर्ट टैक्स पूरे वापस करने ही होते हैं—कैंसिलेशन चार्ज कभी भी बेस फेयर + फ्यूल सरचार्ज से अधिक नहीं हो सकता!',
      'शिकायत निवारण हेतु नागरिक विमानन मंत्रालय का AirSewa पोर्टल एवं उपभोक्ता आयोग उपलब्ध हैं।',
    ],
    punishmentOrRemedy: '24-Hr Free Cancellation; Up to ₹20,000 Denied Boarding; Full Tax Refund; AirSewa',
    tags: ['Bharatiya Vayuyan Adhiniyam 2024', 'Aircraft Act 1934 Repealed', 'DGCA Passenger Rights', 'Air Ticket Refund'],
  },

  // ================= 4. SHIPPING & MARITIME LAWS (नौवहन एवं समुद्री कानून) =================
  {
    id: 'maritime-shipping-ports-admiralty',
    statuteId: 'maritime',
    sectionLabel: 'Merchant Shipping 2025 · Major Ports 2021 · Inland Vessels 2021 · Admiralty 2017',
    hindiSectionLabel: 'मर्चेंट शिपिंग 2025 · महापत्तन 2021 · अंतर्देशीय जलयान 2021 · एडमिरल्टी 2017',
    numberKey: '2021',
    chapter: 'Sea Vessels, Autonomous Port Authorities, National Waterways & High Court Ship Arrest',
    hindiChapter: 'समुद्री पोत परिवहन, बंदरगाह प्राधिकरण, अंतर्देशीय जलमार्ग एवं जहाज गिरफ्तारी (Admiralty)',
    instrumentType: 'Central Act',
    legalStatus: 'New Law',
    importance: 'core',
    title: 'Merchant Shipping Modernization (2025), Major Port Authorities Act 2021, Inland Vessels Act 2021 & Admiralty Act 2017',
    hindiTitle: 'मर्चेंट शिपिंग सुधार (2025), महापत्तन प्राधिकरण अधिनियम 2021, अंतर्देशीय जलयान अधिनियम 2021 एवं एडमिरल्टी अधिनियम 2017',
    statutoryText:
      '1. Merchant Shipping Framework (1958 / 2025 Modernization): Regulates registration of Indian vessels (including vessels chartered on bareboat-cum-demise and broadened ownership norms), seafarer training, wages & repatriation rights, salvage, wreck removal, and marine pollution compliance under IMO MARPOL conventions overseen by the Directorate General of Shipping. 2. Major Port Authorities Act, 2021 (Replaces Major Port Trusts Act, 1963): Decentralizes governance of India’s major ports into autonomous Boards of Major Port Authority with freedom to fix competitive scale of rates and PPP tariffs, adjudicated by an Adjudicatory Board (replacing TAMP). 3. Inland Vessels Act, 2021 (Replaces 1917 Act): Introduces unified pan-India electronic registration of inland vessels valid across all States/UTs without re-registration when crossing state river borders, mandatory third-party vessel insurance, and strict anti-pollution discharge norms across National Waterways. 4. Admiralty (Jurisdiction and Settlement of Maritime Claims) Act, 2017: Repeals colonial 1861/1890 British Admiralty statutes and vests Admiralty jurisdiction in 8 coastal High Courts (Calcutta, Bombay, Madras, Karnataka, Gujarat, Orissa, Kerala, Telangana/AP) to order ARREST OF A VESSEL IN REM to secure Maritime Liens (seamen wages, salvage, damage done by ship, port dues) and maritime claims!',
    hindiText:
      '1. मर्चेंट शिपिंग संहिता (2025 आधुनिकीकरण): भारतीय समुद्री जहाजों के पंजीकरण, नाविकों (Seafarers) के वेतन व सुरक्षित स्वदेश वापसी, समुद्री दुर्घटना बचाव तथा MARPOL समुद्री प्रदूषण नियंत्रण को विनियमित करती है। 2. महापत्तन प्राधिकरण अधिनियम, 2021 (1963 के पोर्ट ट्रस्ट एक्ट के स्थान पर): प्रमुख बंदरगाहों को स्वायत्त बोर्ड एवं शुल्क निर्धारण की स्वायत्तता प्रदान करता है। 3. अंतर्देशीय जलयान अधिनियम, 2021 (1917 अधिनियम के स्थान पर): नदी व जलमार्गों में चलने वाले जलयानों हेतु पूरे देश में मान्य एकल इलेक्ट्रॉनिक पंजीकरण और अनिवार्य बीमा लागू करता है। 4. एडमिरल्टी अधिनियम, 2017: तटीय उच्च न्यायालयों को समुद्री दावों व नाविकों के बकाया वेतन (Maritime Lien) की वसूली हेतु किसी भी देशी/विदेशी जहाज को बंदरगाह पर ही गिरफ्तार (Arrest of Ship in rem) करने की शक्ति देता है!',
    simplifiedPoints: [
      'Unique Legal Concept — Action in Rem (Admiralty Act 2017, Sec. 5): In maritime law, the SHIP ITSELF is treated as a juridical defendant—a coastal High Court can issue a warrant arresting the vessel in harbour until the shipowner furnishes bank guarantee/security for unpaid crew wages, cargo damage, or collision!',
      'Priority of Claims (Sec. 9–10 Admiralty Act): Seafarers’ unpaid wages and loss of life/personal injury claims enjoy the HIGHEST statutory priority (Maritime Lien) even above registered ship mortgages!',
    ],
    hindiPoints: [
      'एडमिरल्टी विधि की अनूठी शक्ति (Action in Rem): समुद्री दावे में जहाज को ही प्रतिवादी मानकर तटीय हाईकोर्ट बंदरगाह पर खड़े जहाज की गिरफ्तारी (Ship Arrest) का आदेश दे सकता है!',
      'जहाज पर कार्यरत नाविकों का बकाया वेतन और जीवन/चोट मुआवजा सर्वोच्च प्राथमिकता (Maritime Lien) रखता है—बैंक के जहाज-बंधक (Mortgage) से भी ऊपर!',
    ],
    tags: ['Merchant Shipping 2025', 'Admiralty Act 2017', 'Ship Arrest in Rem', 'Major Ports 2021', 'Inland Vessels 2021'],
  },

  // ================= 5. BANKING & FINANCIAL LAWS (बैंकिंग एवं वित्तीय कानून) =================
  {
    id: 'banking-rbi-sarfaesi-ibc-drt',
    statuteId: 'banking',
    sectionLabel: 'RBI 1934 · BR 1949 · SARFAESI 2002 · RDB 1993 · IBC 2016',
    hindiSectionLabel: 'RBI 1934 · बैंकिंग विनियमन 1949 · सरफेसी 2002 · DRT 1993 · IBC 2016',
    numberKey: '13',
    chapter: 'Central Banking, NPA Loan Recovery (SARFAESI & DRT) & Insolvency Resolution (IBC 2016)',
    hindiChapter: 'केंद्रीय बैंकिंग, NPA ऋण वसूली (SARFAESI व DRT) एवं दिवाला और शोधन अक्षमता संहिता (IBC 2016)',
    instrumentType: 'Central Act',
    legalStatus: 'Active',
    importance: 'landmark',
    title: 'RBI & Banking Regulation Powers, SARFAESI 60-Day NPA Recovery, DRT (≥₹20L) & IBC Corporate Insolvency (180–330 Days)',
    hindiTitle: 'RBI शक्तियाँ, SARFAESI 60-दिन NPA संपत्ति कब्जा, ऋण वसूली अधिकरण (DRT) एवं IBC कॉर्पोरेट दिवाला प्रक्रिया',
    statutoryText:
      '1. RBI Act, 1934 & Banking Regulation Act, 1949: RBI holds sole right to issue bank notes (Sec. 22), sets Cash Reserve Ratio (Sec. 42) & Monetary Policy Committee repo targets (Sec. 45ZB), licenses banks (Sec. 22 BR Act), and issues binding public-interest directions (Sec. 35A BR Act). 2. SARFAESI Act, 2002: Empowers banks/NBFCs to enforce security interest WITHOUT Court intervention once a secured loan becomes a Non-Performing Asset (NPA — 90+ days overdue): under Sec. 13(2), bank serves a 60-DAY written demand notice; if borrower fails to discharge dues, bank may take possession/auction secured asset under Sec. 13(4) (assisted by DM/CMM under Sec. 14). Aggrieved borrower/tenant can file Securitisation Application before Debt Recovery Tribunal (DRT) within 45 DAYS under Sec. 17! (Agricultural land & dues ≤ ₹1 Lakh are EXEMPT under Sec. 31!). 3. Recovery of Debts and Bankruptcy (RDB) Act, 1993: Establishes DRTs & DRAT for bank debt recovery claims ≥ ₹20 Lakh. 4. Insolvency and Bankruptcy Code (IBC), 2016: Creditor-in-control resolution code triggered on corporate default ≥ ₹1 Crore before NCLT (Financial Creditor Sec. 7, Operational Creditor Sec. 9 after 10-day demand notice, Corporate Debtor Sec. 10); imposes calm-period Moratorium (Sec. 14), appoints Resolution Professional, and mandates completion of CIRP within 180 days (max 330 days), failing which Liquidation follows under Sec. 53 Waterfall!',
    hindiText:
      '1. आरबीआई अधिनियम, 1934 व बैंकिंग विनियमन अधिनियम, 1949: RBI को नोट निर्गमन (धारा 22), मौद्रिक नीति (MPC — धारा 45ZB) तथा बैंकों को बाध्यकारी निर्देश जारी करने (धारा 35A BR Act) का अधिकार है। 2. सरफेसी (SARFAESI) अधिनियम, 2002: सुरक्षित ऋण खाता NPA (90 दिन से अधिक बकाया) होने पर बैंक बिना न्यायालय जाए धारा 13(2) के तहत 60 दिन का नोटिस देता है और भुगतान न होने पर धारा 13(4) में बंधक संपत्ति का कब्जा लेकर नीलाम कर सकता है! ऋणी इसके विरुद्ध 45 दिन के भीतर DRT में अपील (धारा 17) कर सकता है। (कृषि भूमि और ₹1 लाख तक के ऋण पर SARFAESI लागू नहीं होता — धारा 31!)। 3. RDB अधिनियम, 1993: ₹20 लाख या अधिक के बैंक ऋण वसूली हेतु DRT का क्षेत्राधिकार है। 4. दिवाला और शोधन अक्षमता संहिता (IBC), 2016: ₹1 करोड़ या अधिक के कॉर्पोरेट डिफ़ॉल्ट पर NCLT में 180–330 दिनों की समयबद्ध समाधान प्रक्रिया (CIRP) व धारा 14 मोरेटोरियम लागू होता है।',
    simplifiedPoints: [
      'Key Borrower Safeguard under SARFAESI Sec. 13(3A): If the borrower submits objections/representation during the 60-day notice period, the bank MUST consider it and communicate reasons within 15 days BEFORE taking coercive possession under Sec. 13(4) (Mardia Chemicals Ltd. v. Union of India)!',
      'Civil Courts are strictly BARRED from entertaining suits or granting injunctions in matters falling within DRT/NCLT jurisdiction (Sec. 34 SARFAESI & Sec. 63/231 IBC).',
    ],
    hindiPoints: [
      'सरफेसी धारा 13(3A) सुरक्षा (मार्डिया केमिकल्स केस): 60 दिन के नोटिस पर यदि ऋणी अपनी आपत्ति देता है, तो बैंक को कब्जा लेने से पहले 15 दिनों के भीतर कारण सहित लिखित उत्तर देना अनिवार्य है!',
      'कृषि भूमि पर SARFAESI के तहत बिना कोर्ट के सीधी नीलामी नहीं की जा सकती (धारा 31 अपवाद)।',
    ],
    landmarkCase: {
      name: 'Mardia Chemicals Ltd. v. Union of India & Swiss Ribbons Pvt. Ltd. v. Union of India',
      citation: '(2004) 4 SCC 311 / (2019) 4 SCC 17',
      principle: 'Upheld constitutionality of SARFAESI Act while striking down the onerous 75% pre-deposit condition for first-instance DRT Sec. 17 applications (Mardia); upheld constitutional validity of IBC 2016 and distinction between financial & operational creditors (Swiss Ribbons).',
      hindiPrinciple: 'सरफेसी अधिनियम की संवैधानिकता बरकरार रखते हुए प्रथम अपील पर 75% पूर्व-जमा की शर्त निरस्त की गई (मार्डिया); तथा IBC 2016 की वैधता को सर्वोच्च न्यायालय ने पुष्ट किया (स्विस रिबन्स)।',
    },
    tags: ['SARFAESI Act 2002', '60-Day NPA Notice', 'IBC 2016 NCLT', 'RBI Act 1934', 'DRT Recovery'],
  },
  {
    id: 'banking-upi-pmla-insurance-ombudsman',
    statuteId: 'banking',
    sectionLabel: 'PSS Act 2007 · PMLA 2002 · Insurance 1938 · RBI Citizen Rights',
    hindiSectionLabel: 'भुगतान प्रणाली 2007 · PMLA 2002 · बीमा 1938 · उपभोक्ता बैंकिंग अधिकार',
    numberKey: '2007',
    chapter: 'UPI/Digital Payments, Zero-Liability Cyber Fraud Rule, PMLA Money Laundering, Insurance & Banking Ombudsman',
    hindiChapter: 'UPI भुगतान, साइबर फ्रॉड में ज़ीरो-लायबिलिटी नियम, PMLA मनी लॉन्ड्रिंग, बीमा एवं बैंकिंग लोकपाल',
    instrumentType: 'Regulations',
    legalStatus: 'Active',
    importance: 'landmark',
    title: 'UPI/PSS Act Dishonour (Sec. 25), RBI 3-Day Zero-Liability Fraud Shield, PMLA Attachment & Insurance Policyholder Shield',
    hindiTitle: 'UPI/NACH बाउंस अपराध (धारा 25), 3 दिन में साइबर ठगी रिपोर्ट पर ज़ीरो-लायबिलिटी रिफंड, PMLA एवं बीमा धारक अधिकार',
    statutoryText:
      '1. Payment and Settlement Systems (PSS) Act, 2007: Regulates NPCI, UPI, IMPS, NEFT & RTGS. Crucially, Section 25 PSS Act makes dishonour of an electronic funds transfer / ECS / NACH auto-debit mandate for insufficiency of funds a CRIMINAL OFFENCE identical to Sec. 138 NI Act (up to 2 yrs jail or twice the amount)! 2. Consumer Banking Rights & RBI Limited Liability Circular (DBR.No.Leg.BC.78/09.07.005/2017-18): (a) ZERO Customer Liability where fraud occurs due to bank breach OR third-party cyber breach (where neither bank nor customer is at fault) AND customer notifies bank within 3 WORKING DAYS! Bank must credit shadow reversal within 10 working days; (b) Limited Liability (₹5,000–₹25,000 cap) if reported within 4 to 7 working days; (c) Recovery agents CANNOT harass, intimidate, or call before 8:00 AM or after 7:00 PM; (d) Zero foreclosure/prepayment penalty on floating-rate individual home/personal loans; (e) DICGC Deposit Insurance protects up to ₹5,00,000 per depositor per bank. 3. Insurance Act, 1938 (Sec. 45 — amended 2015): No life insurance policy can be called into question by an insurer on ANY ground whatsoever (even fraud/misstatement!) after expiry of 3 YEARS from date of issuance/revival! 4. Prevention of Money Laundering Act (PMLA), 2002: Sec. 3 defines Money Laundering (concealing/projecting proceeds of scheduled crime as untainted — 3 to 7/10 yrs rigorous jail); Sec. 5 empowers ED provisional attachment up to 180 days; Sec. 45 imposes stringent twin bail conditions. 5. Free Grievance Redressal: RBI Integrated Ombudsman Scheme, 2021 ("One Nation, One Ombudsman" via cms.rbi.org.in / 14448) if bank fails to resolve complaint within 30 days.',
    hindiText:
      '1. भुगतान और निपटान प्रणाली (PSS) अधिनियम, 2007: UPI, NEFT, RTGS व NACH ऑटो-डेबिट का संचालन करता है। इसकी धारा 25 के तहत पर्याप्त बैलेंस न होने से ECS/NACH ऑटो-डेबिट फेल होना बिल्कुल चेक बाउंस (धारा 138 NI Act) जैसा दांडिक अपराध है (2 वर्ष तक जेल या दोगुना जुर्माना)! 2. उपभोक्ता बैंकिंग अधिकार एवं RBI ज़ीरो-लायबिलिटी नियम: (क) बैंक की चूक या थर्ड-पार्टी साइबर फ्रॉड होने पर यदि ग्राहक 3 कार्यदिवसों के भीतर बैंक व 1930 पर सूचना दे देता है, तो ग्राहक की देनदारी शून्य (Zero Liability) होगी और बैंक को 10 कार्यदिवसों में राशि खाते में बहाल (Shadow Reversal) करनी होगी! (ख) लोन रिकवरी एजेंट सुबह 8 बजे से पहले या शाम 7 बजे के बाद कॉल/परेशान नहीं कर सकते; (ग) व्यक्तिगत फ्लोटिंग-रेट होम लोन को समय से पूर्व चुकाने पर कोई प्री-पेमेंट पेनल्टी नहीं लगती; (घ) DICGC के तहत प्रति बैंक ₹5 लाख तक जमा राशि बीमित रहती है। 3. बीमा अधिनियम, 1938 (धारा 45): पॉलिसी जारी होने के 3 वर्ष पूर्ण होने के बाद बीमा कंपनी किसी भी आधार पर जीवन बीमा क्लेम पर प्रश्न नहीं उठा सकती! 4. PMLA, 2002 (धारा 3, 5 व 45): अपराध की आय को वैध दिखाना मनी लॉन्ड्रिंग अपराध है। 5. बैंक द्वारा 30 दिन में शिकायत न सुलझाने पर RBI एकीकृत लोकपाल (cms.rbi.org.in) में नि:शुल्क शिकायत करें।',
    simplifiedPoints: [
      'Insurance Golden Shield (Sec. 45 Insurance Act, 1938): Once a Life Insurance Policy crosses 3 continuous years from risk commencement/revival, the insurer is STATUTORILY BARRED from repudiating death claim even on allegations of non-disclosure or fraud!',
      'Immediate Action on UPI / Card Fraud: Dial 1930 immediately + notify your bank in writing within 3 working days + file complaint on cybercrime.gov.in; if bank delays beyond 30 days, file on cms.rbi.org.in for principal refund + up to ₹20 Lakh compensation (+ ₹1 Lakh mental harassment).',
    ],
    hindiPoints: [
      'बीमा का स्वर्णिम नियम (धारा 45 बीमा अधिनियम): जीवन बीमा पॉलिसी के 3 वर्ष पूरे होने के बाद कोई भी बीमा कंपनी किसी भी आधार पर क्लेम खारिज नहीं कर सकती!',
      'UPI/कार्ड साइबर फ्रॉड होते ही 1930 पर कॉल करें और 3 कार्यदिवस के अंदर अपने बैंक को लिखित सूचना दें ताकि RBI Zero-Liability सुरक्षा मिले।',
    ],
    landmarkCase: {
      name: 'Vijay Madanlal Choudhary v. Union of India & Prakash Gupta / RBI Circular Jurisprudence',
      citation: '2022 SCC OnLine SC 929',
      principle: 'Upheld ED powers of attachment and arrest under PMLA 2002 while clarifying that acquittal or quashing in the predicate scheduled offence extinguishes the PMLA money-laundering prosecution as well.',
      hindiPrinciple: 'PMLA की संवैधानिकता को सही ठहराते हुए स्पष्ट किया गया कि यदि मूल अनुसूचित अपराध (Predicate Offence) में अभियुक्त दोषमुक्त या FIR निरस्त हो जाती है, तो मनी लॉन्ड्रिंग का केस भी स्वतः समाप्त हो जाता है।',
    },
    punishmentOrRemedy: 'Zero Liability in 3 Days; ₹5L DICGC Cover; RBI Ombudsman cms.rbi.org.in',
    tags: ['RBI Zero Liability', 'UPI Fraud 1930', 'PSS Act Sec 25', 'PMLA 2002', 'Insurance Sec 45 3-Year Rule'],
  },
];
