import { StatuteId } from '../types/legal';

export interface StickyNotePoint {
  number: number;
  tag: string;
  heading: string;
  body: string;
  color: 'yellow' | 'teal' | 'pink' | 'amber' | 'sky' | 'emerald';
}

export interface ExamTrickPoint {
  pointNumber: number;
  examPoint: string;
  memoryTrick: string;
}

export interface SmartStudyChapter {
  id: string;
  statuteId: StatuteId;
  chapterTitle: string;
  hindiSubtitle: string;
  stickyNotes: [
    StickyNotePoint,
    StickyNotePoint,
    StickyNotePoint,
    StickyNotePoint,
    StickyNotePoint,
    StickyNotePoint
  ];
  easyExplanation: {
    headline: string;
    hinglishSimpleExplain: string[];
    realLifeStoryTitle: string;
    realLifeStory: string;
    moralRule: string;
  };
  examTenPoints: [
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint,
    ExamTrickPoint
  ];
  goldenRules?: string[];
  importantSections?: { ref: string; summary: string }[];
  faqs?: { q: string; a: string }[];
}

export const SMART_STUDY_CHAPTERS: SmartStudyChapter[] = [
  {
    id: 'smart-constitution',
    statuteId: 'constitution',
    chapterTitle: 'Constitution of India — Fundamental Rights, Writs & Basic Structure',
    hindiSubtitle: 'भारतीय संविधान — मूल अधिकार, 5 रिटें एवं मूल ढाँचा (संपूर्ण सारांश)',
    stickyNotes: [
      {
        number: 1,
        tag: 'Art. 12–13',
        heading: 'State & Judicial Review',
        body: 'Govt, Parliament & Govt-controlled bodies = "State". Any law breaking Fundamental Rights is VOID (Art. 13)!',
        color: 'yellow',
      },
      {
        number: 2,
        tag: 'Art. 14–18',
        heading: 'Right to Equality',
        body: 'Equal before law (14), No bias on धर्म/जाति/लिंग (15), Equal govt job chance (16), Zero Untouchability (17).',
        color: 'teal',
      },
      {
        number: 3,
        tag: 'Art. 19–22',
        heading: 'Freedom & Life Shield',
        body: '6 Freedoms (19), No double punishment (20), Dignity + Privacy = Life (21), Magistrate in 24 hrs (22).',
        color: 'pink',
      },
      {
        number: 4,
        tag: 'Art. 32 & 226',
        heading: '5 Superpower Writs',
        body: 'Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto. Art. 32 = Heart & Soul (SC); 226 = HC.',
        color: 'amber',
      },
      {
        number: 5,
        tag: 'Part IV & IVA',
        heading: 'DPSP & 11 Duties',
        body: 'Art. 36–51 Welfare goals (UCC Art. 44, Legal Aid 39A) + 11 Citizen Fundamental Duties in Art. 51A.',
        color: 'sky',
      },
      {
        number: 6,
        tag: 'Art. 368',
        heading: 'Basic Structure Lock',
        body: 'Kesavananda Bharati (13 Judges, 1973): Parliament can amend anything EXCEPT the Basic Structure!',
        color: 'emerald',
      },
    ],
    easyExplanation: {
      headline: 'संविधान (Constitution) को क्रिकेट मैच की "सुपर रूल-बुक" समझो!',
      hinglishSimpleExplain: [
        'सोचो पूरा भारत एक बहुत बड़ा स्कूल या क्रिकेट टूर्नामेंट है। अगर कोई पक्की Rule-Book न हो, तो मॉनिटर या अंपायर (सरकार/पुलिस) अपनी मनमर्जी चलाने लगेंगे! बस इसी मनमर्जी को रोकने और देश चलाने की सबसे बड़ी Rule-Book का नाम है — "Constitution of India".',
        'इसमें नागरिकों को "Fundamental Rights" (Art. 12–35) नाम की एक अदृश्य सुपर-शील्ड दी गई है: कोई तुम्हें बिना गलती जेल में नहीं रख सकता (24 घंटे में जज के सामने पेश करना होगा — Art. 22), अपनी बात कहने की आज़ादी है (Art. 19), और सम्मान व Privacy के साथ जीने का हक है (Art. 21).',
        'और अगर सरकार या पुलिस यह शील्ड तोड़े? तो तुम सीधे देश की सबसे बड़ी अदालत Supreme Court का दरवाजा खटखटा सकते हो (Art. 32) — जज तुरंत "Writ" नाम का सुपर-ऑर्डर निकालकर तुम्हारा हक दिलाएंगे!',
      ],
      realLifeStoryTitle: 'Real-Life Example: रोहन का पासपोर्ट और पुलिस नाका!',
      realLifeStory:
        'मान लो एक सरकारी अफसर बिना कोई कारण बताए और बिना रोहन की बात सुने उसका Passport जब्त कर लेता है। रोहन कोर्ट जाता है। जज कहते हैं: "रुकिए! Article 14 (मनमानी मना है) + Article 19 + Article 21 (मेनका गांधी केस) कहते हैं कि किसी की आज़ादी छीनने से पहले उसे कारण बताना और उसकी बात सुनना (Fair Procedure) ज़रूरी है!" अफसर का ऑर्डर तुरंत रद्द हो जाता है।',
      moralRule: 'Golden Rule: सरकार कितनी भी ताकतवर हो, वह "Constitution की लक्ष्मण-रेखा" (Basic Structure & Fundamental Rights) कभी पार नहीं कर सकती!',
    },
    examTenPoints: [
      {
        pointNumber: 1,
        examPoint: 'Preamble में 42वें संशोधन (1976) द्वारा केवल एक बार 3 शब्द जोड़े गए: Socialist, Secular और Integrity.',
        memoryTrick: 'Trick: "SSI इन 1976" — (S)ocialist, (S)ecular, (I)ntegrity = 4+2 = 6 (1976)!',
      },
      {
        pointNumber: 2,
        examPoint: 'केवल भारतीय नागरिकों को मिलने वाले 5 मूल अधिकार हैं: Articles 15, 16, 19, 29 और 30 (विदेशियों को नहीं मिलते).',
        memoryTrick: 'Trick: फोन नंबर याद रखो — "15-16-19-29-30 सिर्फ हिंदुस्तानियों के!"',
      },
      {
        pointNumber: 3,
        examPoint: 'National Emergency में भी Articles 20 और 21 कभी निलंबित (Suspend) नहीं हो सकते (44th Amendment, 1978).',
        memoryTrick: 'Trick: "20-21 = ट्वेंटी-ट्वेंटी में जान (Life Art. 21) कभी आउट नहीं होती!"',
      },
      {
        pointNumber: 4,
        examPoint: 'Article 19(1) की 6 स्वतंत्रताओं का क्रम: Speech, Assembly, Association, Movement, Residence, Profession.',
        memoryTrick: 'Trick: कहानी बनाओ — "बोले (Speech) → इकट्ठे हुए (Assembly) → संघ बनाया (Assoc.) → घूमे (Move) → बसे (Reside) → काम शुरू किया (Profession)!"',
      },
      {
        pointNumber: 5,
        examPoint: 'Golden Triangle of Constitution = Articles 14, 19 और 21 (Maneka Gandhi v. Union of India, 1978).',
        memoryTrick: 'Trick: "14 + 5 = 19, 19 + 2 = 21" — मेनका गांधी का गोल्डन ट्रायंगल!',
      },
      {
        pointNumber: 6,
        examPoint: 'पाँच रिटें (Art. 32/226): Habeas Corpus (शरीर पेश करो), Mandamus (आदेश), Prohibition (रोक), Certiorari (रद्द), Quo Warranto (किस अधिकार से).',
        memoryTrick: 'Trick: "H-M-P-C-Q" — हमारी (H) मम्मी (M) पूछें (P) सर्टिफिकेट (C) क्यों (Q)!',
      },
      {
        pointNumber: 7,
        examPoint: 'Article 44 = Uniform Civil Code (समान नागरिक संहिता) — चारों तरफ समान अंक!',
        memoryTrick: 'Trick: "4 और 4 बिल्कुल बराबर (Uniform) हैं → Art. 44 = Uniform Civil Code!"',
      },
      {
        pointNumber: 8,
        examPoint: '11 मूल कर्तव्य (Art. 51A): 42nd Amendment (1976) से 10 जुड़े (Swaran Singh Committee) + 86th Amendment (2002) से 11वाँ शिक्षा कर्तव्य जुड़ा.',
        memoryTrick: 'Trick: "स्वर्ण (Swaran) ने 51A रुपये का शगुन दिया!"',
      },
      {
        pointNumber: 9,
        examPoint: 'Joint Sitting (Art. 108) केवल Ordinary/Financial Bills पर होती है — Money Bill (110) और Amendment Bill (368) पर कभी नहीं!',
        memoryTrick: 'Trick: "108 एम्बुलेंस सिर्फ साधारण झगड़े में आती है, पैसे (110) और संविधान (368) में नहीं!"',
      },
      {
        pointNumber: 10,
        examPoint: 'Basic Structure Doctrine = Kesavananda Bharati (24 April 1973, 13-Judge Bench — अब तक की सबसे बड़ी पीठ).',
        memoryTrick: 'Trick: "1973 में 13 जज (73 → 13) ने संविधान की नींव पक्की कर दी!"',
      },
    ],
  },
  {
    id: 'smart-bnss',
    statuteId: 'bnss',
    chapterTitle: 'BNSS, 2023 (with BNS & BSA) — New Criminal Laws Masterguide',
    hindiSubtitle: 'भारतीय नागरिक सुरक्षा संहिता, 2023 — ज़ीरो एफआईआर, फॉरेंसिक, रिमांड व जमानत',
    stickyNotes: [
      {
        number: 1,
        tag: 'Sec. 173 BNSS',
        heading: 'Zero FIR & e-FIR',
        body: 'File FIR at ANY police station regardless of area! Online e-FIR valid once signed within 3 days.',
        color: 'teal',
      },
      {
        number: 2,
        tag: 'Sec. 176(3) BNSS',
        heading: '7+ Yrs = Forensics Must',
        body: 'In every crime punishable with 7+ years, Forensic Expert crime-scene visit + mobile videography is MANDATORY!',
        color: 'yellow',
      },
      {
        number: 3,
        tag: 'Sec. 35 BNSS',
        heading: 'Arrest & 60+ Shield',
        body: 'Replaces 41/41A CrPC. No arrest of 60+ senior citizen or infirm person (crime <3 yrs) without DSP nod!',
        color: 'pink',
      },
      {
        number: 4,
        tag: 'Sec. 187 BNSS',
        heading: '15-Day Custody in Parts',
        body: '15 days Police Custody can be taken in parts within first 40 days (out of 60) or 60 days (out of 90)!',
        color: 'amber',
      },
      {
        number: 5,
        tag: 'Sec. 105 & 107',
        heading: 'Raid Video & Victim Money',
        body: 'Sec. 105: Search/seizure video must! Sec. 107: Attach criminal’s property & refund defrauded victims in 60 days.',
        color: 'sky',
      },
      {
        number: 6,
        tag: 'Sec. 479, 482, 528',
        heading: 'Bail & HC Quashing',
        body: '479: 1st-time undertrial bail at 1/3 term · 482: Anticipatory Bail · 528: High Court FIR Quashing!',
        color: 'emerald',
      },
    ],
    easyExplanation: {
      headline: 'BNSS 2023 को "पुलिस और कोर्ट का डिजिटल अपग्रेड (Version 2.0)" समझो!',
      hinglishSimpleExplain: [
        'पहले 1973 का पुराना कानून (CrPC) चलता था — जब न मोबाइल थे, न इंटरनेट, न तेज़ फॉरेंसिक लैब। अगर किसी का बैग ट्रेन में चोरी होता था, तो पुलिस कहती थी "ये हमारे थाने का इलाका नहीं है, दूसरे थाने जाओ!"',
        '1 जुलाई 2024 से नया कानून BNSS 2023 आया! अब नियम साफ है: घटना कहीं भी हुई हो, तुम किसी भी थाने में जाकर "Zero FIR" लिखवा सकते हो या घर बैठे "e-FIR" भेजकर 3 दिन में साइन कर सकते हो (Sec. 173).',
        'साथ ही पुलिस की मनमानी भी रोकी गई (तलाशी की मोबाइल वीडियो बनाना ज़रूरी — Sec. 105) और अपराधियों की चालाकी भी बंद की गई (बड़े अपराधों में फॉरेंसिक टीम आएगी — Sec. 176(3), और ठगी की प्रॉपर्टी बेचकर पीड़ित को पैसा वापस मिलेगा — Sec. 107)!',
      ],
      realLifeStoryTitle: 'Real-Life Example: लखनऊ से दिल्ली की ट्रेन में फोन व पैसे की ठगी!',
      realLifeStory:
        'अमन लखनऊ से दिल्ली जा रहा था, रास्ते में साइबर ठग ने उसके ₹2 लाख उड़ा लिए। दिल्ली उतरते ही अमन पास के थाने गया। BNSS Sec. 173 के तहत दिल्ली पुलिस ने बिना इलाका पूछे तुरंत Zero FIR दर्ज की, और BNSS Sec. 107 के तहत मजिस्ट्रेट के ज़रिए ठग की संपत्ति कुर्क करके अमन के पैसे वापस दिलाने की कार्रवाई शुरू कर दी!',
      moralRule: 'Golden Rule: BNSS का मकसद "दंड (Punishment)" से आगे बढ़कर टेक्नोलॉजी और तय समय-सीमा में "न्याय (Time-Bound Justice)" दिलाना है!',
    },
    examTenPoints: [
      {
        pointNumber: 1,
        examPoint: 'तीनों नए कानून (BNSS 531 धाराएँ, BNS 358 धाराएँ, BSA 170 धाराएँ) 1 जुलाई 2024 से लागू हुए.',
        memoryTrick: 'Trick: "1 जुलाई = Doctors Day पर कानून का नया इलाज शुरू!"',
      },
      {
        pointNumber: 2,
        examPoint: 'FIR (पुरानी धारा 154 CrPC) अब BNSS धारा 173 है; जबकि पुरानी धारा 173 (Chargesheet) अब BNSS धारा 193 है!',
        memoryTrick: 'Trick: "+19/+20 की छलांग: 154 → 173 (FIR), और 173 → 193 (चार्जशीट)!"',
      },
      {
        pointNumber: 3,
        examPoint: 'e-FIR को रिकॉर्ड पर लेने के लिए सूचनादाता को 3 दिनों के भीतर हस्ताक्षर करना अनिवार्य है (Sec. 173(1)).',
        memoryTrick: 'Trick: "E-F-I = 3 अक्षर → 3 दिन में साइन!"',
      },
      {
        pointNumber: 4,
        examPoint: 'भरण-पोषण (Maintenance — पुरानी 125 CrPC) = धारा 144 BNSS; और निषेधाज्ञा/कर्फ्यू (पुरानी 144 CrPC) = धारा 163 BNSS!',
        memoryTrick: 'Trick: "पुरानी 144 में झगड़ा रुकता था, नई 144 BNSS में परिवार का खर्चा (Maintenance) चलता है; कर्फ्यू गया 163 में!"',
      },
      {
        pointNumber: 5,
        examPoint: '7 वर्ष या अधिक की सजा वाले अपराधों में Forensic Expert का घटनास्थल पर जाना अनिवार्य है (Sec. 176(3)).',
        memoryTrick: 'Trick: "7 साल की सजा = हफ्ते के 7 दिन फॉरेंसिक टीम हाज़िर!"',
      },
      {
        pointNumber: 6,
        examPoint: '15 दिन की Police Custody अब शुरुआती 40 दिनों (60-दिन केस) या 60 दिनों (90-दिन केस) में टुकड़ों में मिल सकती है (Sec. 187).',
        memoryTrick: 'Trick: "15-40-60 और 15-60-90 का नया रिमांड फॉर्मूला!"',
      },
      {
        pointNumber: 7,
        examPoint: 'अग्रिम जमानत (Anticipatory Bail — पुरानी 438 CrPC) = धारा 482 BNSS; और हाई कोर्ट क्वैशिंग (पुरानी 482 CrPC) = धारा 528 BNSS!',
        memoryTrick: 'Trick: "पुरानी 482 बनी अग्रिम जमानत का घर, और हाई कोर्ट सुपरपावर पहुँची 528 पर!"',
      },
      {
        pointNumber: 8,
        examPoint: 'प्रथम बार के विचाराधीन कैदी (First-time Undertrial) को अधिकतम सजा की 1/3 अवधि बिताने पर जमानत मिलेगी (Sec. 479 BNSS).',
        memoryTrick: 'Trick: "First-time गलती पर 1/3 में रिहाई, पुराने में 1/2 थी!"',
      },
      {
        pointNumber: 9,
        examPoint: 'BNS के बड़े बदलाव: हत्या = 103(1), मॉब लिंचिंग (5+ लोग) = 103(2), राजद्रोह हटाकर संप्रभुता रक्षा = 152, झपटमारी = 304, छल (420) = 318(4).',
        memoryTrick: 'Trick: "302 का 2 आगे आकर 103 बना (Murder); और 420 घटाकर 318 बना (Cheating)!"',
      },
      {
        pointNumber: 10,
        examPoint: 'BSA 2023 में इलेक्ट्रॉनिक साक्ष्य सर्टिफिकेट (पुरानी धारा 65B IEA) अब धारा 63 BSA है!',
        memoryTrick: 'Trick: "65B में से 2 घटाओ → 63 BSA (Part A + Part B डिजिटल सर्टिफिकेट)!"',
      },
    ],
  },
  {
    id: 'smart-contract',
    statuteId: 'contract',
    chapterTitle: 'Indian Contract Act, 1872 — Formation, Consent, Breach & Special Contracts',
    hindiSubtitle: 'भारतीय संविदा अधिनियम, 1872 — प्रस्ताव, स्वतंत्र सम्मति, नुकसानी, गारंटी, गिरवी व एजेंसी',
    stickyNotes: [
      {
        number: 1,
        tag: 'Sec. 2 & 10',
        heading: 'Contract = Agreement + Law',
        body: 'Offer + Acceptance = Promise. Promise + Consideration = Agreement. Enforceable by Law = CONTRACT!',
        color: 'emerald',
      },
      {
        number: 2,
        tag: 'Sec. 11',
        heading: 'Minor = Void Ab Initio',
        body: 'Mohori Bibee (1903): Contract with under-18 minor is dead from day 1! Cannot ratify at 18; no personal liability.',
        color: 'yellow',
      },
      {
        number: 3,
        tag: 'Sec. 14–22',
        heading: '5 Enemies of Free Consent',
        body: 'Coercion (15), Undue Influence (16), Fraud (17), Misrepresentation (18) → Voidable! Bilateral Mistake (20) → Void!',
        color: 'pink',
      },
      {
        number: 4,
        tag: 'Sec. 25 & 56',
        heading: 'Consideration & Frustration',
        body: 'No consideration = Void (except Love/Affection, Past Voluntary, Time-barred debt). Impossible after contract = Void (56).',
        color: 'teal',
      },
      {
        number: 5,
        tag: 'Sec. 73–74',
        heading: 'Breach Damages Rule',
        body: 'Hadley v. Baxendale (73): Natural loss = YES; Remote loss = NO; Special loss = ONLY if told beforehand!',
        color: 'amber',
      },
      {
        number: 6,
        tag: 'Sec. 124–238',
        heading: 'Special Contracts',
        body: 'Indemnity (2 parties), Guarantee (3 parties), Bailment (purpose delivery), Pledge (loan security), Agency (no consideration needed).',
        color: 'sky',
      },
    ],
    easyExplanation: {
      headline: 'Contract Act को "वादे पक्के कैसे बनते हैं?" की कहानी से समझो!',
      hinglishSimpleExplain: [
        'हर वादा (Promise) कानून की नज़र में "Contract" नहीं होता! अगर पापा कहें "टेस्ट में 90% लाओ, साइकिल दिलाऊंगा" — यह प्यार का घरेलू वादा है, कोर्ट का Contract नहीं। लेकिन अगर तुम दुकानदार से ₹10,000 में साइकिल खरीदने का सौदा करो — तो दोनों को कुछ मिल रहा है (तुम्हें साइकिल, उसे ₹10,000 = Consideration) और कानूनी इरादा है, यही है "Contract"!',
        'लेकिन यह सौदा तभी पक्का माना जाएगा जब: (1) दोनों 18 साल से बड़े और समझदार हों (12 साल के बच्चे पर कोर्ट केस नहीं चल सकता — Mohori Bibee), और (2) किसी ने बंदूक दिखाकर (Coercion) या धोखा देकर (Fraud) हाँ न करवाई हो!',
        'और अगर सौदे के बाद दुकानदार साइकिल देने से मुकर जाए (Breach)? तो कोर्ट तुम्हें तुम्हारे हुए असली नुकसान के पैसे (Damages — Sec. 73) दिलवाएगा!',
      ],
      realLifeStoryTitle: 'Real-Life Example: राजू का खोया हुआ कुत्ता और इनाम का पोस्टर!',
      realLifeStory:
        'राजू का कुत्ता खो गया। राजू ने पोस्टर छपवाया "जो ढूँढ़कर लाएगा उसे ₹2,000 इनाम!" पड़ोसी के लड़के चिंटू ने वह पोस्टर पढ़ा ही नहीं था, उसे सड़क पर कुत्ता दिखा तो वह दोस्ती में राजू के घर छोड़ आया। बाद में पोस्टर देखकर चिंटू ने ₹2,000 माँगे! कानून (Lalman Shukla केस) कहता है: जब चिंटू को Offer पता ही नहीं था, तो उसने उसे Accept कैसे किया? इसलिए बिना जानकारी इनाम का हक नहीं बनता!',
      moralRule: 'Golden Rule: पक्के Contract के 5 स्तंभ — Offer + Acceptance, 18+ उम्र, Free Consent, दोनों तरफ से कुछ देना (Consideration), और सही कानूनी मकसद!',
    },
    examTenPoints: [
      {
        pointNumber: 1,
        examPoint: 'Shop में लगा Price Tag या Menu "Offer" नहीं होता, वह "Invitation to Offer" होता है — ग्राहक बिल काउंटर पर जाकर Offer करता है!',
        memoryTrick: 'Trick: "शोकेस का टैग बुलाता है (Invitation), ग्राहक पैसे निकालकर प्रस्ताव (Offer) सुनाता है!"',
      },
      {
        pointNumber: 2,
        examPoint: 'Postal Rule (Sec. 4): स्वीकृति-पत्र लेटरबॉक्स में डालते ही Proposer बँध जाता है; पर पत्र पहुँचने पर ही Acceptor बँधता है.',
        memoryTrick: 'Trick: "डाक में गिरी चिट्ठी = प्रस्तावक की लॉटरी लॉक!"',
      },
      {
        pointNumber: 3,
        examPoint: 'Minor के साथ किया गया करार Voidable नहीं, प्रारंभ से ही पूर्णतः शून्य (Void ab initio — Mohori Bibee, 1903) होता है.',
        memoryTrick: 'Trick: "मोहोरी बीबी का फैसला: 18 से कम उम्र का कॉन्ट्रैक्ट जन्म से ही Zero!"',
      },
      {
        pointNumber: 4,
        examPoint: 'आत्महत्या (Suicide) की धमकी देना धारा 15 के तहत "Coercion (प्रपीड़न)" है (Chikkam Ammiraju केस).',
        memoryTrick: 'Trick: "सुसाइड की धमकी = इमोशनल नहीं, धारा 15 का Coercion है!"',
      },
      {
        pointNumber: 5,
        examPoint: 'Free Consent के 5 दुश्मन: धारा 15 (Coercion), 16 (Undue Influence), 17 (Fraud), 18 (Misrepresentation), 20–22 (Mistake).',
        memoryTrick: 'Trick: "CUF-MM (15-16-17-18-20) — CUF सिरप पियो तो गलती (Mistake) न हो!"',
      },
      {
        pointNumber: 6,
        examPoint: 'धारा 25 के 3 अपवाद जहाँ बिना प्रतिफल (Consideration) संविदा वैध है: (1) प्यार व निकट संबंध (लिखित+रजिस्टर्ड), (2) पुरानी स्वैच्छिक सेवा, (3) Time-barred debt (लिखित).',
        memoryTrick: 'Trick: "L-P-T बिना पैसे चलता है: Love, Past help, Time-barred loan!"',
      },
      {
        pointNumber: 7,
        examPoint: 'धारा 56 (Doctrine of Frustration): केवल महँगाई बढ़ना या नुकसान होना "असंभवता" नहीं है — संविदा निभानी पड़ेगी!',
        memoryTrick: 'Trick: "महँगाई से जेब रोती है, पर धारा 56 शून्य नहीं होती!"',
      },
      {
        pointNumber: 8,
        examPoint: 'धारा 73 (Hadley v. Baxendale): Special Damages तभी मिलते हैं जब संविदा बनाते समय ही खास परिस्थिति बता दी गई हो.',
        memoryTrick: 'Trick: "पहले बताया तो पैसा पाया, बाद में रोया तो सब खोया (Sec. 73)!"',
      },
      {
        pointNumber: 9,
        examPoint: 'Indemnity (धारा 124) में 2 पक्षकार होते हैं; Guarantee (धारा 126) में 3 पक्षकार होते हैं और Surety का दायित्व Co-extensive (धारा 128) होता है.',
        memoryTrick: 'Trick: "IN-demnity = दो अक्षर IN (2 पार्टी); GUA-ran-tee = 3 टुकड़े (3 पार्टी)!"',
      },
      {
        pointNumber: 10,
        examPoint: 'Agency (धारा 185) बनाने के लिए किसी प्रतिफल (Consideration) की आवश्यकता नहीं होती!',
        memoryTrick: 'Trick: "185 में एजेंट मुफ्त में भी मालिक का हाथ बन सकता है!"',
      },
    ],
  },
  {
    id: 'smart-soga',
    statuteId: 'soga',
    chapterTitle: 'Sale of Goods Act, 1930 — Caveat Emptor, Passing of Risk & Unpaid Seller',
    hindiSubtitle: 'माल विक्रय अधिनियम, 1930 — शर्त व वारंटी, स्वामित्व अंतरण एवं असंदत्त विक्रेता',
    stickyNotes: [
      {
        number: 1,
        tag: 'Sec. 2(7) & 4',
        heading: 'Goods & Sale vs. Agreement',
        body: 'Movables + Shares + Crops = Goods (Money & Land OUT!). Ownership now = Sale; Ownership later = Agreement to Sell.',
        color: 'teal',
      },
      {
        number: 2,
        tag: 'Sec. 12–15',
        heading: 'Condition vs. Warranty',
        body: 'Condition = Main pillar (reject goods + damages). Warranty = Side promise (damages ONLY, cannot reject!).',
        color: 'yellow',
      },
      {
        number: 3,
        tag: 'Sec. 16',
        heading: 'Caveat Emptor ("Buyer Beware")',
        body: 'Buyer checks quality—EXCEPT when buyer tells purpose & trusts seller’s skill (Priest v. Last) or Merchantable Quality!',
        color: 'pink',
      },
      {
        number: 4,
        tag: 'Sec. 20 & 26',
        heading: 'Risk Follows Ownership!',
        body: 'Ready specific goods sold unconditionally → Ownership & Fire Risk pass IMMEDIATELY even if kept in seller’s shop!',
        color: 'amber',
      },
      {
        number: 5,
        tag: 'Sec. 27–30',
        heading: 'Nemo Dat & Exceptions',
        body: 'Thief gives ZERO title! Exception: Innocent buyer before rescission of Voidable contract gets GOOD title (Sec. 29).',
        color: 'sky',
      },
      {
        number: 6,
        tag: 'Sec. 45–54',
        heading: 'Unpaid Seller’s 3 Weapons',
        body: '(1) Lien (keep goods), (2) Stoppage in Transit (if buyer insolvent!), (3) Resale (after notice for non-perishables).',
        color: 'emerald',
      },
    ],
    easyExplanation: {
      headline: 'Sale of Goods Act को "मोबाइल या जूते की शॉपिंग" से चुटकियों में समझो!',
      hinglishSimpleExplain: [
        'जब तुम दुकान से कोई चलने-फिरने वाली चीज़ (जूते, मोबाइल, किताबें, शेयर, अनाज = Movable Goods) पैसे देकर खरीदते हो, तो वहाँ Sale of Goods Act, 1930 लागू होता है (ज़मीन-मकान पर नहीं!).',
        'दो बातें सबसे मज़ेदार हैं: (1) अगर तुमने कहा "मुझे पहाड़ की बर्फ में चलने वाले ट्रैकिंग जूते चाहिए, आप बेस्ट चुन दो" और जूते पहले ही दिन फट गए — तो यह "Condition" टूटी है, तुम जूते वापस फेंक कर पूरे पैसे वापस ले सकते हो! पर अगर जूते ठीक हैं, बस साथ मिलने वाला मुफ्त शू-पॉलिश ब्रश टूटा निकला — तो यह "Warranty" है, सिर्फ ब्रश के पैसे मिलेंगे, जूते वापस नहीं होंगे!',
        '(2) एक बार तुमने दुकान में तैयार रखा टीवी पसंद करके "पक्का डन" बोल दिया (भले ही कहा कि पैसे और डिलीवरी कल लूँगा) — तो उसी सेकंड मालिक तुम बन गए (Sec. 20)! रात को बिना किसी की गलती दुकान में बिजली गिरने से टीवी जल जाए, तो नुकसान तुम्हारा होगा (Risk follows Ownership — Sec. 26)!',
      ],
      realLifeStoryTitle: 'Real-Life Example: बिना पैसे दिए भागा खरीदार और ट्रेन में रुका माल!',
      realLifeStory:
        'व्यापारी शर्मा जी ने गुप्ता जी को उधार पर 50 पेटी सेब बेचे और ट्रेन से भिजवा दिए। ट्रेन अभी रास्ते में ही थी कि खबर आई गुप्ता जी दिवालिया (Insolvent) हो गए हैं! शर्मा जी क्या करें? धारा 50 (Stoppage in Transit) उन्हें सुपरपावर देती है कि वे तुरंत रेलवे को फोन करके रास्ते में ही माल रुकवा लें और अपना माल वापस ले लें!',
      moralRule: 'Golden Rule: माल विक्रय कानून में "कब्जा (Possession)" किसके पास है इससे ज़्यादा ज़रूरी यह है कि "मालिक (Owner)" उस पल कौन है!',
    },
    examTenPoints: [
      {
        pointNumber: 1,
        examPoint: 'Section 2(7): Shares, Growing Crops, Grass और Electricity "Goods" हैं; पर Current Money और Actionable Claims बाहर हैं!',
        memoryTrick: 'Trick: "फसल-शेयर-बिजली सब माल (Goods) हैं, पर नोट और ज़मीन बाहर के मेहमान हैं!"',
      },
      {
        pointNumber: 2,
        examPoint: 'Sale = Jus in Rem (दुनिया के खिलाफ माल पर हक); Agreement to Sell = Jus in Personam (सिर्फ विक्रेता पर हक).',
        memoryTrick: 'Trick: "Sale में माल मेरा (Rem), Agreement में सिर्फ वादा तेरा (Personam)!"',
      },
      {
        pointNumber: 3,
        examPoint: 'Section 11: भुगतान का समय (Time of Payment) सामान्यतः संविदा का मर्म (Essence) नहीं माना जाता; डिलीवरी का समय सौदे पर निर्भर है.',
        memoryTrick: 'Trick: "पैसे में थोड़ी देर चलती है (Sec. 11), माल में शर्त देखनी पड़ती है!"',
      },
      {
        pointNumber: 4,
        examPoint: 'Section 15: "Sample + Description" दोनों से बिक्री होने पर माल का सिर्फ Sample से मिलना काफी नहीं — दोनों से मिलना अनिवार्य है!',
        memoryTrick: 'Trick: "फोटो (Sample) और नाम (Description) दोनों दिखाया, तो दोनों सौ प्रतिशत मिलाना पड़ेगा!"',
      },
      {
        pointNumber: 5,
        examPoint: 'Caveat Emptor (Sec. 16) का Patent/Trade Name अपवाद: अगर ग्राहक खुद ब्रांड का नाम लेकर ("अमुक ब्रांड की घड़ी दो") खरीदे, तो फिटनेस की शर्त खत्म!',
        memoryTrick: 'Trick: "खुद ब्रांड का नाम लिया, तो दुकानदार के दिमाग पर भरोसा नहीं किया!"',
      },
      {
        pointNumber: 6,
        examPoint: 'Section 20: तैयार विशिष्ट माल (Specific deliverable goods) की बिना शर्त बिक्री में स्वामित्व सौदा होते ही तुरंत पास हो जाता है!',
        memoryTrick: 'Trick: "तैयार माल पर डील डन = उसी सेकंड मालिक तुम बन!"',
      },
      {
        pointNumber: 7,
        examPoint: 'Section 26: Risk prima facie passes with Property (जोखिम हमेशा स्वामित्व के पीछे-पीछे चलता है, डिलीवरी के पीछे नहीं!).',
        memoryTrick: 'Trick: "जहाँ-जहाँ मालिक की पगड़ी (Property), वहाँ-वहाँ जोखिम की गठरी (Risk)!"',
      },
      {
        pointNumber: 8,
        examPoint: 'Nemo Dat Quod Non Habet (Sec. 27): चोर कभी वैध हक नहीं दे सकता; पर Voidable contract (Sec. 29) में रद्द होने से पहले बेचने पर निर्दोष खरीदार को पक्का हक मिलता है.',
        memoryTrick: 'Trick: "चोर की जेब खाली (0 हक), पर धारा 29 में धोखेबाज़ से विखंडन पहले खरीदा तो खरीदार भाग्यशाली!"',
      },
      {
        pointNumber: 9,
        examPoint: 'Stoppage in Transit (Sec. 50) केवल तभी मिलता है जब खरीदार दिवालिया (Insolvent) हो जाए और माल स्वतंत्र वाहक (Carrier) के पास रास्ते में हो.',
        memoryTrick: 'Trick: "तीन ताले खुलें तभी ट्रेन रुके: पैसे बाकी + माल रास्ते में + खरीदार दिवालिया!"',
      },
      {
        pointNumber: 10,
        examPoint: 'Auction Sale (Sec. 64): नीलामकर्ता का हथौड़ा गिरने (Fall of Hammer) से पहले बोलीदाता अपनी बोली कभी भी वापस ले सकता है!',
        memoryTrick: 'Trick: "ठन-ठन हथौड़ा गिरने से पहले हर बोली सिर्फ Offer है — कभी भी वापस खींच लो!"',
      },
    ],
  },
  {
    id: 'smart-commercial-civic',
    statuteId: 'nia',
    chapterTitle: 'Partnership, Companies, Cheque Bounce (Sec. 138), Consumer & RTI',
    hindiSubtitle: 'भागीदारी, कंपनी, चेक बाउंस धारा 138, उपभोक्ता संरक्षण एवं RTI 2005',
    stickyNotes: [
      {
        number: 1,
        tag: 'Partnership Sec. 4 & 69',
        heading: 'Mutual Agency & Registration',
        body: 'True test = Mutual Agency (Cox v. Hickman). Unregistered firm CANNOT sue on contract >₹100 (Sec. 69)!',
        color: 'yellow',
      },
      {
        number: 2,
        tag: 'Partnership Sec. 30',
        heading: 'Minor’s 6-Month Window',
        body: 'Minor admitted only to benefits! Within 6 months of turning 18, give public notice—silence makes him full partner!',
        color: 'pink',
      },
      {
        number: 3,
        tag: 'Companies Sec. 9 & 135',
        heading: 'Salomon Veil & 2% CSR',
        body: 'Company = Separate Legal Person! Ultra Vires MOA = Void. Mandatory 2% CSR if Net Profit ≥ ₹5 Crore (Sec. 135).',
        color: 'sky',
      },
      {
        number: 4,
        tag: 'NI Act Sec. 138',
        heading: 'Cheque Bounce 30-15-1M',
        body: 'Bounce → 30 days Notice → 15 days to Pay → 1 Month to file Case! Up to 2 yrs jail / 2x fine + 20% interim relief.',
        color: 'amber',
      },
      {
        number: 5,
        tag: 'Consumer Act 2019',
        heading: '₹50L · ₹2Cr Commissions',
        body: 'District: up to ₹50 Lakh · State: ₹50L–₹2 Cr · National: >₹2 Cr (on actual paid price!). File online from home!',
        color: 'teal',
      },
      {
        number: 6,
        tag: 'RTI 2005 & DPDP 2023',
        heading: '30 Days / 48 Hrs & Data',
        body: 'RTI: Zero reason asked (Sec. 6), 30 days reply, 48 HOURS for Life/Liberty! DPDP 2023: Data breach fine up to ₹250 Cr.',
        color: 'emerald',
      },
    ],
    easyExplanation: {
      headline: 'रोज़मर्रा के 4 सबसे काम के कानून — बिजनेस, चेक, शॉपिंग और RTI!',
      hinglishSimpleExplain: [
        '1. Partnership vs. Company: अगर 2-4 दोस्त मिलकर दुकान खोलें तो वह Partnership है (एक की गलती से सबकी घर की प्रॉपर्टी तक बिक सकती है!), लेकिन अगर वे "Company" रजिस्टर कर लें (Salomon केस), तो कंपनी कानून की नज़र में एक अलग इंसान बन जाती है!',
        '2. Cheque Bounce (धारा 138): अगर किसी ने तुम्हें उधार चुकाने का चेक दिया और बैंक ने "पैसे नहीं हैं" कहकर लौटा दिया — तो घबराओ मत! 30 दिन में वकील से नोटिस भेजो, अगर 15 दिन में पैसा न दे तो अगले 1 महीने में कोर्ट में केस कर दो — उसे 2 साल तक जेल या दोगुना जुर्माना हो सकता है!',
        '3. Consumer & RTI: ऑनलाइन खराब सामान आए तो घर बैठे जिला आयोग (₹50 लाख तक) में शिकायत करो; और किसी सरकारी दफ्तर का सच जानना हो तो ₹10 की RTI लगाओ — 30 दिन में जवाब मिलेगा (जान का सवाल हो तो सिर्फ 48 घंटे में)!',
      ],
      realLifeStoryTitle: 'Real-Life Example: टूटा हुआ नया लैपटॉप और ई-दाखिल (e-Daakhil) का कमाल!',
      realLifeStory:
        'प्रिया ने ऑनलाइन ₹65,000 का लैपटॉप खरीदा जो ऑन ही नहीं हुआ और कंपनी ने रिफंड से मना कर दिया। Consumer Protection Act 2019 के तहत प्रिया को कंपनी के शहर जाने की ज़रूरत नहीं पड़ी — उसने अपने ही शहर से ऑनलाइन शिकायत डाली। क्योंकि उसने वास्तव में ₹65,000 चुकाए थे (₹50 लाख से ₹2 करोड़ के बीच नहीं, ₹50 लाख से कम? नहीं — ₹65,000 तो ₹50 लाख से कम है!), उसका केस सीधे उसके अपने District Commission में सुना गया और उसे पूरा रिफंड + मुआवजा मिला!',
      moralRule: 'Golden Rule: जागरूक नागरिक वही है जो समय-सीमा (Cheque में 30-15-30 दिन, RTI में 30 दिन/48 घंटे, Consumer में 2 साल) याद रखे!',
    },
    examTenPoints: [
      {
        pointNumber: 1,
        examPoint: 'भागीदारी की असली पहचान "Profit Sharing" नहीं, "Mutual Agency" (पारस्परिक अभिकरण — धारा 4 व 6) है.',
        memoryTrick: 'Trick: "मुनाफा तो नौकर और लेनदार भी बाँटते हैं, असली पार्टनर वही जो एक-दूसरे के एजेंट बनें!"',
      },
      {
        pointNumber: 2,
        examPoint: 'Partnership में अधिकतम सदस्य संख्या (50) Partnership Act में नहीं, Companies Act की धारा 464 व नियम 10 में दी गई है!',
        memoryTrick: 'Trick: "पार्टनरशिप की 50 लिमिट पड़ोसी कानून (Companies Act 464) ने लगाई है!"',
      },
      {
        pointNumber: 3,
        examPoint: 'Partnership Sec. 30: अवयस्क को वयस्क होने के 6 महीने में नोटिस देना होता है — चुप रहा तो अपने-आप फुल पार्टनर बन जाता है!',
        memoryTrick: 'Trick: "18 के बाद 6 महीने की चुप्पी = पक्की पार्टनरशिप की हाँ!"',
      },
      {
        pointNumber: 4,
        examPoint: 'अंजीकृत फर्म (Unregistered Firm — Sec. 69) ₹100 से ऊपर का संविदात्मक मुकदमा नहीं कर सकती, पर Trademark केस कर सकती है (Haldiram केस).',
        memoryTrick: 'Trick: "बिना रजिस्ट्रेशन हल्दीराम की भुजिया (Trademark) तो बचेगी, पर उधार वसूली (Contract) अटकेगी!"',
      },
      {
        pointNumber: 5,
        examPoint: 'MOA के बाहर का कार्य (Ultra Vires) 100% शेयरधारक मिलकर भी वैध (Ratify) नहीं कर सकते (Ashbury केस); पर अंदरूनी गलती से Turquand Rule बचाता है.',
        memoryTrick: 'Trick: "MOA की दीवार तोड़ी तो खेल खत्म (Void); अंदर के कमरे की भूल में बाहरी मेहमान सुरक्षित (Turquand)!"',
      },
      {
        pointNumber: 6,
        examPoint: 'CSR (धारा 135 Companies Act): ₹500 Cr नेटवर्थ, ₹1000 Cr टर्नओवर या ₹5 Cr शुद्ध लाभ होने पर 3 साल के औसत लाभ का 2% खर्च अनिवार्य!',
        memoryTrick: 'Trick: "5-500-1000 का फॉर्मूला दिखे तो 2% समाज की सेवा में!"',
      },
      {
        pointNumber: 7,
        examPoint: 'Cheque Bounce (Sec. 138 NI Act) की जादुई चेन: 3 महीने वैधता → 30 दिन में नोटिस → 15 दिन भुगतान मौका → 1 महीने में केस!',
        memoryTrick: 'Trick: "3M → 30D → 15D → 1M (तीन-तीस-पंद्रह-एक)!"',
      },
      {
        pointNumber: 8,
        examPoint: 'खाते में जमा किए गए चेक बाउंस का केस हमेशा "Payee (पाने वाले) की बैंक ब्रांच" वाले शहर की कोर्ट में चलेगा (Sec. 142(2)).',
        memoryTrick: 'Trick: "जिसको पैसा मिलना था (Payee), कोर्ट भी उसी के शहर की!"',
      },
      {
        pointNumber: 9,
        examPoint: 'Consumer Protection 2019 आर्थिक सीमा: District ≤ ₹50 लाख · State ₹50 लाख–₹2 करोड़ · National > ₹2 करोड़ (वकील की सेवा इसमें नहीं आती — 2024 SC).',
        memoryTrick: 'Trick: "50 लाख तक जिला, 2 करोड़ तक राज्य, ऊपर दिल्ली (National)!"',
      },
      {
        pointNumber: 10,
        examPoint: 'RTI Act 2005: धारा 6(2) में कारण पूछना मना; सामान्य जवाब 30 दिन; जीवन या स्वतंत्रता (Life/Liberty) में सिर्फ 48 घंटे; PIO जुर्माना ₹250/दिन (अधिकतम ₹25,000)!',
        memoryTrick: 'Trick: "जान पर बने तो 48 घंटे में RTI जवाब, वरना ₹250 रोज़ PIO का हिसाब!"',
      },
    ],
  },
];
