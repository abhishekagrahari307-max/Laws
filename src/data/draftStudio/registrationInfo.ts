/**
 * VidhiDraft — Stamp duty, registration, notary, e-signature & filing resources.
 * Rates and procedures change frequently and differ by State — this module deliberately
 * does NOT hard-code stamp duty rates; it explains the legal framework and links to the
 * official State portals where the current rate / calculator is published.
 */

export interface StateRegistrationInfo {
  state: string;
  stateHi: string;
  code: string;
  portalLabel: string;
  portalUrl: string;
  notesEn: string[];
  notesHi: string[];
}

export const STATE_REGISTRATION_INFO: StateRegistrationInfo[] = [
  {
    state: 'Uttar Pradesh',
    stateHi: 'उत्तर प्रदेश',
    code: 'UP',
    portalLabel: 'IGRS UP — Stamp & Registration Dept.',
    portalUrl: 'https://igrsup.gov.in/',
    notesEn: [
      'Stamp duty is governed by the Indian Stamp Act, 1899 as amended for UP and the UP Stamp Rules; check the current rate, circle rate and any concession (e.g. for women purchasers) on IGRS UP.',
      'Deed slots / appointments, e-stamp and circle-rate (DM rate list) look-up are available online.',
      'Mutation (दाखिल-खारिज) after registration is under the UP Revenue Code, 2006 — apply to the Tehsildar (online via the UP Bhulekh / revenue portal).',
    ],
    notesHi: [
      'स्टाम्प शुल्क उ.प्र. हेतु संशोधित भारतीय स्टाम्प अधिनियम 1899 एवं उ.प्र. स्टाम्प नियमावली से शासित है; वर्तमान दर, सर्किल रेट एवं छूट (जैसे महिला क्रेता) IGRS UP पर देखें।',
      'विलेख स्लॉट / अपॉइंटमेंट, ई-स्टाम्प एवं सर्किल रेट (DM रेट लिस्ट) ऑनलाइन उपलब्ध हैं।',
      'पंजीकरण के बाद नामांतरण (दाखिल-खारिज) उ.प्र. राजस्व संहिता 2006 के अंतर्गत तहसीलदार के समक्ष होता है।',
    ],
  },
  {
    state: 'Delhi',
    stateHi: 'दिल्ली',
    code: 'DL',
    portalLabel: 'Revenue Department, GNCTD',
    portalUrl: 'https://revenue.delhi.gov.in/',
    notesEn: ['Registration at the Sub-Registrar offices of the Revenue Department; e-stamp via SHCIL authorised centres. Verify circle rates on the department portal.'],
    notesHi: ['राजस्व विभाग के उप-निबंधक कार्यालयों में पंजीकरण; SHCIL अधिकृत केंद्रों से ई-स्टाम्प। सर्किल रेट विभाग पोर्टल पर जाँचें।'],
  },
  {
    state: 'Maharashtra',
    stateHi: 'महाराष्ट्र',
    code: 'MH',
    portalLabel: 'IGR Maharashtra',
    portalUrl: 'https://igrmaharashtra.gov.in/',
    notesEn: ['Maharashtra Stamp Act applies; ready-reckoner rates, e-registration of leave & licence agreements and stamp-duty calculator on IGR Maharashtra.'],
    notesHi: ['महाराष्ट्र स्टाम्प अधिनियम लागू; रेडी-रेकनर दरें, लीव एंड लाइसेंस का ई-पंजीकरण एवं स्टाम्प शुल्क कैलकुलेटर IGR महाराष्ट्र पर।'],
  },
  {
    state: 'Karnataka',
    stateHi: 'कर्नाटक',
    code: 'KA',
    portalLabel: 'Kaveri Online Services',
    portalUrl: 'https://kaverionline.karnataka.gov.in/',
    notesEn: ['Karnataka Stamp Act applies; guidance values and online document registration via Kaveri.'],
    notesHi: ['कर्नाटक स्टाम्प अधिनियम लागू; मार्गदर्शी मूल्य एवं कावेरी द्वारा ऑनलाइन पंजीकरण।'],
  },
  {
    state: 'Rajasthan',
    stateHi: 'राजस्थान',
    code: 'RJ',
    portalLabel: 'IGRS Rajasthan',
    portalUrl: 'https://igrs.rajasthan.gov.in/',
    notesEn: ['Rajasthan Stamp Act, 1998 applies; DLC rates and e-stamp on IGRS Rajasthan.'],
    notesHi: ['राजस्थान स्टाम्प अधिनियम 1998 लागू; DLC दरें एवं ई-स्टाम्प IGRS राजस्थान पर।'],
  },
  {
    state: 'Madhya Pradesh',
    stateHi: 'मध्य प्रदेश',
    code: 'MP',
    portalLabel: 'MP IGR (SAMPADA)',
    portalUrl: 'https://www.mpigr.gov.in/',
    notesEn: ['Registration and e-stamping through the SAMPADA system; check guideline values on the portal.'],
    notesHi: ['SAMPADA प्रणाली द्वारा पंजीकरण एवं ई-स्टाम्पिंग; मार्गदर्शिका मूल्य पोर्टल पर देखें।'],
  },
  {
    state: 'Gujarat',
    stateHi: 'गुजरात',
    code: 'GJ',
    portalLabel: 'GARVI — Gujarat registration',
    portalUrl: 'https://garvi.gujarat.gov.in/',
    notesEn: ['Gujarat Stamp Act applies; jantri rates and appointment booking on GARVI.'],
    notesHi: ['गुजरात स्टाम्प अधिनियम लागू; जंत्री दरें एवं अपॉइंटमेंट GARVI पर।'],
  },
  {
    state: 'Tamil Nadu',
    stateHi: 'तमिलनाडु',
    code: 'TN',
    portalLabel: 'TNREGINET',
    portalUrl: 'https://tnreginet.gov.in/',
    notesEn: ['Guideline values, encumbrance certificate and online registration on TNREGINET.'],
    notesHi: ['मार्गदर्शी मूल्य, भार प्रमाणपत्र एवं ऑनलाइन पंजीकरण TNREGINET पर।'],
  },
  {
    state: 'Telangana',
    stateHi: 'तेलंगाना',
    code: 'TS',
    portalLabel: 'Registration & Stamps Dept., Telangana',
    portalUrl: 'https://registration.telangana.gov.in/',
    notesEn: ['Market values, EC and slot booking on the department portal; agricultural land is handled through the State land-record portal.'],
    notesHi: ['बाज़ार मूल्य, EC एवं स्लॉट बुकिंग विभाग पोर्टल पर; कृषि भूमि राज्य भू-अभिलेख पोर्टल से।'],
  },
];

export interface ResourceCard {
  id: string;
  titleEn: string;
  titleHi: string;
  pointsEn: string[];
  pointsHi: string[];
  links: { label: string; url: string }[];
}

export const DRAFT_RESOURCES: ResourceCard[] = [
  {
    id: 'stamp',
    titleEn: 'Stamp Duty — what to know',
    titleHi: 'स्टाम्प शुल्क — मुख्य बातें',
    pointsEn: [
      'Stamp duty is a State subject for most instruments (sale, gift, lease, agreements); rates are set by each State’s Stamp Act / schedule.',
      'Unstamped or under-stamped instruments are not admissible in evidence until duty and penalty are paid (Sec. 35, Indian Stamp Act, 1899 or the State equivalent).',
      'Use e-stamp certificates where the State has adopted e-stamping (SHCIL is the Central Record Keeping Agency).',
      'Affidavits and simple agreements usually need low-value stamp paper — confirm the current value for your State.',
    ],
    pointsHi: [
      'अधिकांश लिखतों (विक्रय, दान, पट्टा, करार) पर स्टाम्प शुल्क राज्य विषय है; दरें प्रत्येक राज्य के स्टाम्प अधिनियम / अनुसूची से तय होती हैं।',
      'बिना स्टाम्प या कम स्टाम्प वाले लिखत शुल्क एवं शास्ति अदा होने तक साक्ष्य में ग्राह्य नहीं (भारतीय स्टाम्प अधिनियम धारा 35 या राज्य समकक्ष)।',
      'जहाँ राज्य ने ई-स्टाम्पिंग अपनाई है वहाँ ई-स्टाम्प प्रमाणपत्र का प्रयोग करें (SHCIL केंद्रीय अभिलेख एजेंसी है)।',
      'शपथपत्र व साधारण करार प्रायः कम मूल्य के स्टाम्प पेपर पर — अपने राज्य हेतु वर्तमान मूल्य जाँचें।',
    ],
    links: [
      { label: 'SHCIL e-Stamp', url: 'https://www.shcilestamp.com/' },
      { label: 'Indian Stamp Act — India Code', url: 'https://www.indiacode.nic.in/simple-search?query=Indian%20Stamp%20Act' },
    ],
  },
  {
    id: 'registration',
    titleEn: 'Registration Act, 1908 — essentials',
    titleHi: 'रजिस्ट्रीकरण अधिनियम, 1908 — मूल बातें',
    pointsEn: [
      'Compulsory registration (Sec. 17): gift of immovable property, sale / lease above prescribed value, non-testamentary instruments creating rights of ₹100 or more in immovable property, leases from year to year or above one year.',
      'Present for registration within 4 months of execution (Sec. 23); delay up to a further 4 months may be condoned on fine (Sec. 25).',
      'Unregistered compulsorily-registrable documents do not affect the property (Sec. 49), subject to the stated exceptions.',
      'Wills need not be registered, but registration adds evidentiary safety.',
    ],
    pointsHi: [
      'अनिवार्य पंजीकरण (धारा 17): अचल संपत्ति का दान, निर्धारित मूल्य से अधिक विक्रय / पट्टा, अचल संपत्ति में ₹100 या अधिक के अधिकार सृजित करने वाले लिखत, वार्षिक या एक वर्ष से अधिक के पट्टे।',
      'निष्पादन के 4 माह के भीतर प्रस्तुत करें (धारा 23); आगे 4 माह तक विलंब जुर्माने पर माफ हो सकता है (धारा 25)।',
      'अनिवार्यतः पंजीकरणीय अपंजीकृत दस्तावेज़ संपत्ति को प्रभावित नहीं करते (धारा 49), उल्लिखित अपवादों के अधीन।',
      'वसीयत का पंजीकरण अनिवार्य नहीं, परंतु साक्ष्य हेतु उपयोगी।',
    ],
    links: [{ label: 'Registration Act — India Code', url: 'https://www.indiacode.nic.in/simple-search?query=Registration%20Act' }],
  },
  {
    id: 'notary',
    titleEn: 'Notary & Oath Commissioner',
    titleHi: 'नोटरी एवं शपथ आयुक्त',
    pointsEn: [
      'Notaries are appointed under the Notaries Act, 1952; functions include verifying, authenticating and attesting execution of instruments and administering oaths (Sec. 8).',
      'Check the notary’s seal, registration number and validity; carry original ID of every executant.',
      'Affidavits for courts are usually sworn before the Oath Commissioner attached to that court.',
    ],
    pointsHi: [
      'नोटरी की नियुक्ति नोटरी अधिनियम 1952 के अंतर्गत होती है; कार्यों में लिखत निष्पादन का सत्यापन, अधिप्रमाणन व शपथ दिलाना शामिल है (धारा 8)।',
      'नोटरी की मुहर, पंजीकरण संख्या एवं वैधता जाँचें; प्रत्येक निष्पादक का मूल पहचान पत्र साथ रखें।',
      'न्यायालय हेतु शपथपत्र प्रायः उसी न्यायालय से संबद्ध शपथ आयुक्त के समक्ष।',
    ],
    links: [
      { label: 'Department of Legal Affairs', url: 'https://legalaffairs.gov.in/' },
      { label: 'Notaries Act — India Code', url: 'https://www.indiacode.nic.in/simple-search?query=Notaries%20Act' },
    ],
  },
  {
    id: 'esign',
    titleEn: 'Digital Signature & eSign',
    titleHi: 'डिजिटल हस्ताक्षर एवं ई-साइन',
    pointsEn: [
      'Electronic signatures notified under the IT Act, 2000 (Sec. 3A & Second Schedule) — e.g. Aadhaar-based eSign and DSC issued by licensed Certifying Authorities — are legally recognised (Sec. 5).',
      'The drawn signature in VidhiDraft is only an image for printing; it is NOT a legally valid digital signature. Use a licensed eSign / DSC provider for e-execution.',
      'The IT Act does not apply to negotiable instruments (other than cheques), powers of attorney, trusts, wills and contracts for sale / conveyance of immovable property (First Schedule) — such documents need wet-ink execution.',
    ],
    pointsHi: [
      'IT अधिनियम 2000 (धारा 3A व द्वितीय अनुसूची) के अंतर्गत अधिसूचित इलेक्ट्रॉनिक हस्ताक्षर — जैसे आधार-आधारित ई-साइन एवं लाइसेंसधारी प्रमाणन प्राधिकारी द्वारा जारी DSC — विधिक रूप से मान्य हैं (धारा 5)।',
      'VidhiDraft में बनाया गया हस्ताक्षर केवल प्रिंट हेतु चित्र है; यह विधिक रूप से मान्य डिजिटल हस्ताक्षर नहीं है। ई-निष्पादन हेतु लाइसेंसधारी ई-साइन / DSC प्रदाता का प्रयोग करें।',
      'IT अधिनियम परक्राम्य लिखत (चेक के अतिरिक्त), मुख्तारनामा, न्यास, वसीयत एवं अचल संपत्ति के विक्रय / हस्तांतरण की संविदा पर लागू नहीं (प्रथम अनुसूची) — इनका भौतिक हस्ताक्षर से निष्पादन आवश्यक।',
    ],
    links: [
      { label: 'Controller of Certifying Authorities', url: 'https://cca.gov.in/' },
      { label: 'DigiLocker', url: 'https://www.digilocker.gov.in/' },
    ],
  },
  {
    id: 'filing',
    titleEn: 'Court e-Filing & Case Status',
    titleHi: 'न्यायालय ई-फाइलिंग एवं वाद स्थिति',
    pointsEn: [
      'District courts and most High Courts accept e-filing through the eCourts e-Filing portal; the Supreme Court has its own e-filing system.',
      'Consumer complaints can be filed online on e-Daakhil.',
      'Always check the latest practice directions / rules of the specific court — formats, margins, paper size, court fee and number of copies differ.',
    ],
    pointsHi: [
      'जिला न्यायालय एवं अधिकांश उच्च न्यायालय eCourts ई-फाइलिंग पोर्टल से ई-फाइलिंग स्वीकार करते हैं; सर्वोच्च न्यायालय की अपनी ई-फाइलिंग प्रणाली है।',
      'उपभोक्ता शिकायत ई-दाखिल पर ऑनलाइन दाखिल की जा सकती है।',
      'संबंधित न्यायालय के नवीनतम अभ्यास निर्देश / नियम अवश्य जाँचें — प्रारूप, हाशिया, कागज़ आकार, न्यायालय शुल्क एवं प्रतियों की संख्या भिन्न होती है।',
    ],
    links: [
      { label: 'eCourts e-Filing', url: 'https://efiling.ecourts.gov.in/' },
      { label: 'eCourts Services (case status)', url: 'https://services.ecourts.gov.in/' },
      { label: 'Supreme Court of India', url: 'https://www.sci.gov.in/' },
      { label: 'e-Daakhil (Consumer)', url: 'https://edaakhil.nic.in/' },
    ],
  },
];
