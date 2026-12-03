import type { CitizenRightCard, DepartmentDirectoryItem } from './citizenAndGovData';

/**
 * VidhiSanhita 2.0 — Citizen Rights modules & Ministry directory expansion.
 * Educational summaries only; every card links to the official Government source.
 * Helpline numbers & thresholds change — verify on the linked portal before acting.
 */

export type CitizenRightsModule =
  | 'rti'
  | 'consumer'
  | 'legal-aid'
  | 'banking'
  | 'cyber'
  | 'labour'
  | 'women'
  | 'children'
  | 'senior-citizens'
  | 'property'
  | 'education'
  | 'transport'
  | 'police'
  | 'health';

export const CITIZEN_RIGHTS_MODULES: { id: CitizenRightsModule; en: string; hi: string }[] = [
  { id: 'rti', en: 'RTI', hi: 'सूचना का अधिकार' },
  { id: 'consumer', en: 'Consumer', hi: 'उपभोक्ता' },
  { id: 'legal-aid', en: 'Legal Aid', hi: 'निःशुल्क विधिक सहायता' },
  { id: 'banking', en: 'Banking', hi: 'बैंकिंग' },
  { id: 'cyber', en: 'Cyber', hi: 'साइबर' },
  { id: 'labour', en: 'Labour', hi: 'श्रम' },
  { id: 'women', en: 'Women', hi: 'महिला' },
  { id: 'children', en: 'Children', hi: 'बाल' },
  { id: 'senior-citizens', en: 'Senior Citizens', hi: 'वरिष्ठ नागरिक' },
  { id: 'property', en: 'Property', hi: 'संपत्ति' },
  { id: 'education', en: 'Education', hi: 'शिक्षा' },
  { id: 'transport', en: 'Transport', hi: 'परिवहन' },
];

/** Official sources + module tags for the 4 original Citizen Rights cards. */
export const CORE_RIGHTS_ENRICHMENT: Record<
  string,
  Pick<CitizenRightCard, 'modules' | 'officialSources'>
> = {
  'cr-police-fir': {
    modules: ['police', 'legal-aid'],
    officialSources: [
      { label: 'India Code — BNSS 2023', url: 'https://www.indiacode.nic.in/' },
      { label: 'NALSA Legal Aid', url: 'https://nalsa.gov.in/' },
    ],
  },
  'cr-cyber-bank': {
    modules: ['banking', 'cyber'],
    officialSources: [
      { label: 'National Cyber Crime Portal', url: 'https://cybercrime.gov.in/' },
      { label: 'RBI Complaint Management System', url: 'https://cms.rbi.org.in/' },
    ],
  },
  'cr-hospital-health': {
    modules: ['health'],
    officialSources: [
      { label: 'Ministry of Health & Family Welfare', url: 'https://mohfw.gov.in/' },
      { label: 'Ayushman Bharat PM-JAY', url: 'https://pmjay.gov.in/' },
    ],
  },
  'cr-consumer-rera': {
    modules: ['consumer', 'property'],
    officialSources: [
      { label: 'National Consumer Helpline', url: 'https://consumerhelpline.gov.in/' },
      { label: 'e-Jagriti / e-Daakhil', url: 'https://edaakhil.nic.in/' },
    ],
  },
};

export const CITIZEN_RIGHTS_EXTENDED: CitizenRightCard[] = [
  {
    id: 'cr-rti',
    sector: '📄 Right to Information',
    titleEn: 'RTI — Ask Any Public Authority (RTI Act, 2005)',
    titleHi: 'सूचना का अधिकार — किसी भी लोक प्राधिकरण से सूचना माँगें',
    lawRef: 'RTI Act 2005 · Secs. 6, 7, 8, 19 · RTI Rules 2012',
    helpline: 'rtionline.gov.in · CIC: cic.gov.in',
    modules: ['rti'],
    pointsEn: [
      'Any citizen can seek information under Sec. 6 with a ₹10 fee (BPL applicants exempt) — no reason needs to be given.',
      'The PIO must reply within 30 days; within 48 hours if life or liberty is involved (Sec. 7).',
      'Exemptions are listed in Sec. 8 (security, Cabinet papers, personal information etc.).',
      'First appeal to the First Appellate Authority within 30 days, second appeal to the Information Commission within 90 days (Sec. 19).',
    ],
    pointsHi: [
      'कोई भी नागरिक धारा 6 के तहत ₹10 शुल्क देकर सूचना माँग सकता है (BPL को छूट) — कारण बताना आवश्यक नहीं।',
      'लोक सूचना अधिकारी 30 दिन में उत्तर देगा; जीवन/स्वतंत्रता के मामले में 48 घंटे में (धारा 7)।',
      'धारा 8 में छूट की श्रेणियाँ (सुरक्षा, कैबिनेट पत्र, निजी जानकारी आदि) दी गई हैं।',
      'प्रथम अपील 30 दिन में, द्वितीय अपील सूचना आयोग में 90 दिन में (धारा 19)।',
    ],
    officialSources: [
      { label: 'RTI Online (DoPT)', url: 'https://rtionline.gov.in/' },
      { label: 'Central Information Commission', url: 'https://cic.gov.in/' },
    ],
  },
  {
    id: 'cr-legal-aid',
    sector: '⚖️ Free Legal Aid',
    titleEn: 'Free Legal Services & Lok Adalat (LSA Act, 1987)',
    titleHi: 'निःशुल्क विधिक सेवा एवं लोक अदालत',
    lawRef: 'Art. 39A Constitution · Legal Services Authorities Act 1987 · Sec. 12',
    helpline: 'NALSA 15100 · nalsa.gov.in',
    modules: ['legal-aid'],
    pointsEn: [
      'Sec. 12 entitles women, children, SC/ST, persons with disability, industrial workmen, persons in custody, disaster victims and low-income persons to free legal aid.',
      'Apply to the District / Taluka Legal Services Authority (DLSA) or the High Court / Supreme Court Legal Services Committee.',
      'Lok Adalat awards are final and binding like a civil decree; court fee paid is refunded (Sec. 21).',
      'Legal Aid Defence Counsel System (LADCS) provides free criminal defence lawyers in most districts.',
    ],
    pointsHi: [
      'धारा 12 के तहत महिलाएँ, बच्चे, SC/ST, दिव्यांगजन, औद्योगिक श्रमिक, हिरासत में व्यक्ति, आपदा पीड़ित एवं निम्न आय वर्ग निःशुल्क विधिक सहायता के पात्र हैं।',
      'जिला/तालुका विधिक सेवा प्राधिकरण (DLSA) या हाई कोर्ट/सुप्रीम कोर्ट विधिक सेवा समिति में आवेदन करें।',
      'लोक अदालत का अवार्ड सिविल डिक्री की तरह अंतिम व बाध्यकारी है; जमा कोर्ट फीस वापस होती है (धारा 21)।',
      'लीगल एड डिफेंस काउंसिल सिस्टम (LADCS) से अधिकांश जिलों में निःशुल्क आपराधिक बचाव वकील मिलते हैं।',
    ],
    officialSources: [
      { label: 'NALSA', url: 'https://nalsa.gov.in/' },
      { label: 'Legal Services (Tele-Law)', url: 'https://www.tele-law.in/' },
    ],
  },
  {
    id: 'cr-labour',
    sector: '👷 Labour & Employment',
    titleEn: 'Workers’ Rights under the 4 Labour Codes',
    titleHi: 'चार श्रम संहिताओं के तहत श्रमिक अधिकार',
    lawRef: 'Code on Wages 2019 · IR Code 2020 · Social Security Code 2020 · OSH Code 2020',
    helpline: 'Shram Suvidha · EPFO 1800-118-005 · ESIC 1800-11-2526',
    modules: ['labour'],
    pointsEn: [
      'The four Labour Codes were brought into force by the Centre from 21 November 2025, consolidating 29 older labour laws (verify State rules).',
      'Code on Wages guarantees a statutory floor wage, timely payment and equal pay without gender discrimination.',
      'Social Security Code covers EPF, ESI, gratuity, maternity benefit and — for the first time — gig & platform workers (e-Shram registration).',
      'Disputes go to the Conciliation Officer and then the Industrial Tribunal under the IR Code.',
    ],
    pointsHi: [
      'केंद्र ने 21 नवंबर 2025 से चारों श्रम संहिताएँ लागू कीं, जिनमें 29 पुराने श्रम कानून समाहित हैं (राज्य नियम जाँचें)।',
      'वेतन संहिता न्यूनतम वेतन, समय पर भुगतान और लिंग भेदभाव रहित समान वेतन की गारंटी देती है।',
      'सामाजिक सुरक्षा संहिता में EPF, ESI, ग्रेच्युटी, मातृत्व लाभ और पहली बार गिग/प्लेटफॉर्म श्रमिक (ई-श्रम पंजीकरण) शामिल हैं।',
      'विवाद पहले सुलह अधिकारी और फिर औद्योगिक न्यायाधिकरण में (IR संहिता)।',
    ],
    officialSources: [
      { label: 'Ministry of Labour & Employment', url: 'https://labour.gov.in/' },
      { label: 'e-Shram Portal', url: 'https://eshram.gov.in/' },
      { label: 'EPFO', url: 'https://www.epfindia.gov.in/' },
    ],
  },
  {
    id: 'cr-women',
    sector: '👩 Women’s Rights',
    titleEn: 'Women’s Safety, Workplace & Domestic Violence Rights',
    titleHi: 'महिला सुरक्षा, कार्यस्थल एवं घरेलू हिंसा से संरक्षण',
    lawRef: 'PWDVA 2005 · POSH Act 2013 · BNS Secs. 63–99 · Maternity Benefit (now SS Code)',
    helpline: 'Women Helpline 181 · NCW 7827170170 · Emergency 112',
    modules: ['women'],
    pointsEn: [
      'Protection of Women from Domestic Violence Act, 2005: protection, residence, monetary relief & custody orders via the Protection Officer / Magistrate.',
      'POSH Act, 2013: every workplace with 10+ employees must have an Internal Committee; complaint within 3 months.',
      'Zero FIR and e-FIR can be lodged at any police station (BNSS Sec. 173); a woman’s statement may be recorded by a woman officer.',
      'Women are entitled to free legal aid irrespective of income (LSA Act Sec. 12).',
    ],
    pointsHi: [
      'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम 2005: संरक्षण अधिकारी/मजिस्ट्रेट द्वारा संरक्षण, निवास, आर्थिक राहत व अभिरक्षा आदेश।',
      'POSH अधिनियम 2013: 10+ कर्मचारियों वाले प्रत्येक कार्यस्थल पर आंतरिक समिति अनिवार्य; 3 माह में शिकायत।',
      'ज़ीरो FIR व ई-FIR किसी भी थाने में (BNSS धारा 173); महिला का बयान महिला अधिकारी द्वारा।',
      'महिलाओं को आय की परवाह किए बिना निःशुल्क विधिक सहायता (LSA अधिनियम धारा 12)।',
    ],
    officialSources: [
      { label: 'National Commission for Women', url: 'https://ncw.nic.in/' },
      { label: 'SHe-Box (POSH complaints)', url: 'https://shebox.wcd.gov.in/' },
    ],
  },
  {
    id: 'cr-children',
    sector: '🧒 Child Rights',
    titleEn: 'Child Protection, POCSO & Juvenile Justice',
    titleHi: 'बाल संरक्षण, POCSO एवं किशोर न्याय',
    lawRef: 'POCSO Act 2012 · JJ Act 2015 · Child Labour Act 1986 · PCMA 2006',
    helpline: 'Childline 1098 · NCPCR e-Baal Nidan',
    modules: ['children'],
    pointsEn: [
      'POCSO: mandatory reporting of sexual offences against children (Sec. 19); child-friendly recording and Special Courts.',
      'Juvenile Justice Act, 2015: Child Welfare Committees for children in need of care; Juvenile Justice Boards for children in conflict with law.',
      'Employment of children below 14 is prohibited; adolescents (14–18) barred from hazardous work.',
      'Child marriage (girl < 18, boy < 21) is voidable and punishable under the Prohibition of Child Marriage Act, 2006.',
    ],
    pointsHi: [
      'POCSO: बच्चों के विरुद्ध यौन अपराध की अनिवार्य सूचना (धारा 19); बाल-अनुकूल बयान व विशेष न्यायालय।',
      'किशोर न्याय अधिनियम 2015: देखरेख वाले बच्चों हेतु बाल कल्याण समिति; विधि-विरोधी किशोरों हेतु किशोर न्याय बोर्ड।',
      '14 वर्ष से कम आयु के बच्चों का नियोजन प्रतिबंधित; 14–18 वर्ष के किशोर खतरनाक कार्य में नहीं।',
      'बाल विवाह (लड़की < 18, लड़का < 21) बाल विवाह प्रतिषेध अधिनियम 2006 के तहत शून्यकरणीय व दंडनीय।',
    ],
    officialSources: [
      { label: 'NCPCR', url: 'https://ncpcr.gov.in/' },
      { label: 'Ministry of Women & Child Development', url: 'https://wcd.gov.in/' },
    ],
  },
  {
    id: 'cr-senior',
    sector: '👴 Senior Citizens',
    titleEn: 'Maintenance & Welfare of Parents and Senior Citizens',
    titleHi: 'माता-पिता एवं वरिष्ठ नागरिकों का भरण-पोषण व कल्याण',
    lawRef: 'MWPSC Act 2007 · Secs. 4, 5, 9, 23 · BNSS Sec. 144',
    helpline: 'Elder Line 14567',
    modules: ['senior-citizens'],
    pointsEn: [
      'Parents and senior citizens (60+) unable to maintain themselves can claim maintenance from children / relatives before the Maintenance Tribunal (SDM).',
      'Tribunal decides within 90 days; lawyers are not required (Sec. 17).',
      'Property transferred on condition of care can be declared void if the transferee fails to maintain (Sec. 23).',
      'Elder Line 14567 offers free information, legal guidance and rescue support.',
    ],
    pointsHi: [
      'स्वयं का भरण-पोषण न कर पाने वाले माता-पिता व वरिष्ठ नागरिक (60+) भरण-पोषण अधिकरण (SDM) में बच्चों/संबंधियों से भरण-पोषण माँग सकते हैं।',
      'अधिकरण 90 दिन में निर्णय देता है; वकील आवश्यक नहीं (धारा 17)।',
      'देखभाल की शर्त पर हस्तांतरित संपत्ति, देखभाल न करने पर शून्य घोषित हो सकती है (धारा 23)।',
      'एल्डर लाइन 14567 पर निःशुल्क सूचना, विधिक मार्गदर्शन व बचाव सहायता।',
    ],
    officialSources: [
      { label: 'Ministry of Social Justice & Empowerment', url: 'https://socialjustice.gov.in/' },
    ],
  },
  {
    id: 'cr-property',
    sector: '🏡 Property & Land',
    titleEn: 'Property Registration, Mutation & Tenancy Rights',
    titleHi: 'संपत्ति पंजीकरण, दाखिल-खारिज एवं किरायेदारी अधिकार',
    lawRef: 'Registration Act 1908 Sec. 17 · TPA 1882 · Stamp Act · RERA 2016 · State Revenue Codes',
    helpline: 'State e-Registration & Bhulekh portals',
    modules: ['property'],
    pointsEn: [
      'Sale, gift and leases over 1 year of immovable property must be registered (Registration Act Sec. 17) — unregistered deeds generally cannot prove title.',
      'Mutation (Dakhil-Kharij) updates revenue records but does not by itself confer ownership.',
      'Check encumbrances and land records on the State Bhulekh / DILRMP portal before buying.',
      'RERA 2016: buyers of registered projects get refund with interest for delay (Sec. 18).',
    ],
    pointsHi: [
      'अचल संपत्ति का विक्रय, दान व 1 वर्ष से अधिक का पट्टा पंजीकृत होना अनिवार्य (पंजीकरण अधिनियम धारा 17) — अपंजीकृत विलेख से सामान्यतः स्वामित्व सिद्ध नहीं होता।',
      'दाखिल-खारिज (म्यूटेशन) से राजस्व अभिलेख अद्यतन होते हैं, पर स्वामित्व स्वयं प्राप्त नहीं होता।',
      'खरीद से पहले राज्य भूलेख / DILRMP पोर्टल पर भार व अभिलेख जाँचें।',
      'RERA 2016: पंजीकृत परियोजना में देरी पर खरीदार को ब्याज सहित धनवापसी (धारा 18)।',
    ],
    officialSources: [
      { label: 'DILRMP (Land Records)', url: 'https://dilrmp.gov.in/' },
      { label: 'India Code — Registration Act', url: 'https://www.indiacode.nic.in/' },
    ],
  },
  {
    id: 'cr-education',
    sector: '🎓 Education',
    titleEn: 'Right to Education & Student Rights',
    titleHi: 'शिक्षा का अधिकार एवं छात्र अधिकार',
    lawRef: 'Art. 21A · RTE Act 2009 · Sec. 12(1)(c) · UGC Regulations',
    helpline: 'UGC Anti-Ragging 1800-180-5522',
    modules: ['education'],
    pointsEn: [
      'Free and compulsory education for children aged 6–14 in a neighbourhood school (Art. 21A, RTE Act).',
      '25% seats in private unaided schools reserved for children from weaker sections & disadvantaged groups (Sec. 12(1)(c)).',
      'No capitation fee, screening test, physical punishment or detention-related harassment (Secs. 13, 17).',
      'Ragging is banned under UGC Regulations, 2009 — complaints via the national anti-ragging helpline.',
    ],
    pointsHi: [
      '6–14 वर्ष के बच्चों को पड़ोस के विद्यालय में निःशुल्क एवं अनिवार्य शिक्षा (अनुच्छेद 21A, RTE अधिनियम)।',
      'निजी गैर-सहायता प्राप्त विद्यालयों में 25% सीटें कमजोर वर्ग व वंचित समूह के बच्चों के लिए आरक्षित (धारा 12(1)(c))।',
      'कोई कैपिटेशन फीस, स्क्रीनिंग टेस्ट या शारीरिक दंड नहीं (धारा 13, 17)।',
      'UGC विनियम 2009 के तहत रैगिंग प्रतिबंधित — राष्ट्रीय एंटी-रैगिंग हेल्पलाइन पर शिकायत।',
    ],
    officialSources: [
      { label: 'Ministry of Education', url: 'https://www.education.gov.in/' },
      { label: 'UGC Anti-Ragging', url: 'https://www.antiragging.in/' },
    ],
  },
  {
    id: 'cr-transport',
    sector: '🚦 Transport & Road Users',
    titleEn: 'Road User, Accident Victim & Passenger Rights',
    titleHi: 'सड़क उपयोगकर्ता, दुर्घटना पीड़ित एवं यात्री अधिकार',
    lawRef: 'MV Act 1988 Secs. 134A, 161, 164, 166 · Railways Act 1989 Sec. 124A',
    helpline: 'Emergency 112 · NHAI 1033 · Rail Madad 139',
    modules: ['transport'],
    pointsEn: [
      'Good Samaritans who help accident victims are protected from civil/criminal liability and police harassment (MV Act Sec. 134A).',
      'Hit-and-run victims get compensation of ₹2 lakh (death) / ₹50,000 (grievous hurt) under Sec. 161.',
      'Claims before the Motor Accident Claims Tribunal (MACT) under Sec. 166; no-fault liability under Sec. 164.',
      'Rail passengers injured in “untoward incidents” can claim compensation before the Railway Claims Tribunal (Sec. 124A).',
    ],
    pointsHi: [
      'दुर्घटना पीड़ितों की मदद करने वाले नेक व्यक्ति (गुड सेमेरिटन) दीवानी/आपराधिक दायित्व एवं पुलिस उत्पीड़न से संरक्षित (MV अधिनियम धारा 134A)।',
      'हिट-एंड-रन पीड़ितों को धारा 161 के तहत ₹2 लाख (मृत्यु) / ₹50,000 (गंभीर चोट) मुआवज़ा।',
      'मोटर दुर्घटना दावा अधिकरण (MACT) में धारा 166 के तहत दावा; धारा 164 में बिना-दोष दायित्व।',
      'रेल “अप्रिय घटना” में घायल यात्री रेलवे दावा अधिकरण में मुआवज़ा माँग सकते हैं (धारा 124A)।',
    ],
    officialSources: [
      { label: 'Parivahan Sewa (MoRTH)', url: 'https://parivahan.gov.in/' },
      { label: 'Rail Madad', url: 'https://railmadad.indianrailways.gov.in/' },
    ],
  },
];

/** 17 additional Ministries / Constitutional bodies (8 originals live in citizenAndGovData.ts). */
export const DEPARTMENT_DIRECTORY_EXTENDED: DepartmentDirectoryItem[] = [
  {
    id: 'dept-finance-tax',
    ministryOrBody: 'Ministry of Finance — CBDT (Income Tax) & CBIC (GST / Customs)',
    hindiName: 'वित्त मंत्रालय — केंद्रीय प्रत्यक्ष कर बोर्ड एवं केंद्रीय अप्रत्यक्ष कर व सीमा शुल्क बोर्ड',
    governingLaw: 'Income-tax Act, 2025 (replaces the 1961 Act from 1 Apr 2026) · CGST Act, 2017 · Customs Act, 1962',
    portalOrHelpline: 'incometax.gov.in · gst.gov.in · cbic.gov.in',
    citizenServices: 'ITR filing, refunds, PAN–Aadhaar linking, GST registration & returns, e-invoice, customs baggage rules.',
    hindiServices: 'आयकर रिटर्न, रिफंड, PAN-आधार लिंकिंग, GST पंजीकरण व रिटर्न, ई-इनवॉइस एवं सीमा शुल्क बैगेज नियम।',
    website: 'https://www.incometax.gov.in/',
  },
  {
    id: 'dept-mohfw',
    ministryOrBody: 'Ministry of Health & Family Welfare (MoHFW) & National Health Authority',
    hindiName: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय एवं राष्ट्रीय स्वास्थ्य प्राधिकरण',
    governingLaw: 'Clinical Establishments Act, 2010 · Drugs & Cosmetics Act, 1940 · MTP Act, 1971 · NMC Act, 2019',
    portalOrHelpline: 'mohfw.gov.in · pmjay.gov.in (14555) · Tele-MANAS 14416',
    citizenServices: 'Ayushman Bharat PM-JAY ₹5 lakh cover, ABHA health ID, CoWIN/U-WIN records, drug quality complaints.',
    hindiServices: 'आयुष्मान भारत PM-JAY ₹5 लाख कवर, ABHA हेल्थ ID, टीकाकरण अभिलेख एवं दवा गुणवत्ता शिकायत।',
    website: 'https://mohfw.gov.in/',
  },
  {
    id: 'dept-education',
    ministryOrBody: 'Ministry of Education — UGC, AICTE, NCERT & NTA',
    hindiName: 'शिक्षा मंत्रालय — UGC, AICTE, NCERT एवं NTA',
    governingLaw: 'RTE Act, 2009 · UGC Act, 1956 · AICTE Act, 1987 · Public Examinations (Prevention of Unfair Means) Act, 2024',
    portalOrHelpline: 'education.gov.in · ugc.gov.in · nta.ac.in',
    citizenServices: 'Scholarships (NSP), recognised university lists, anti-ragging, APAAR ID / DigiLocker marksheets, exam grievances.',
    hindiServices: 'छात्रवृत्ति (NSP), मान्यता प्राप्त विश्वविद्यालय सूची, एंटी-रैगिंग, APAAR ID / डिजिलॉकर अंकपत्र एवं परीक्षा शिकायतें।',
    website: 'https://www.education.gov.in/',
  },
  {
    id: 'dept-labour',
    ministryOrBody: 'Ministry of Labour & Employment — EPFO, ESIC & DGLW',
    hindiName: 'श्रम एवं रोजगार मंत्रालय — EPFO, ESIC',
    governingLaw: 'Code on Wages, 2019 · Industrial Relations Code, 2020 · Code on Social Security, 2020 · OSH Code, 2020',
    portalOrHelpline: 'labour.gov.in · epfindia.gov.in · eshram.gov.in',
    citizenServices: 'UAN / PF withdrawal & transfer, ESIC medical benefits, e-Shram card for unorganised & gig workers, Samadhan dispute portal.',
    hindiServices: 'UAN / PF निकासी व स्थानांतरण, ESIC चिकित्सा लाभ, असंगठित व गिग श्रमिकों हेतु ई-श्रम कार्ड, समाधान विवाद पोर्टल।',
    website: 'https://labour.gov.in/',
  },
  {
    id: 'dept-moefcc',
    ministryOrBody: 'Ministry of Environment, Forest & Climate Change (MoEFCC) & CPCB',
    hindiName: 'पर्यावरण, वन एवं जलवायु परिवर्तन मंत्रालय एवं केंद्रीय प्रदूषण नियंत्रण बोर्ड',
    governingLaw: 'Environment (Protection) Act, 1986 · Water Act, 1974 · Air Act, 1981 · Forest (Conservation) Adhiniyam, 1980 · Wildlife (Protection) Act, 1972',
    portalOrHelpline: 'moef.gov.in · parivesh.nic.in · cpcb.nic.in',
    citizenServices: 'Environmental clearances (PARIVESH), pollution complaints (Sameer app), wildlife & forest permissions.',
    hindiServices: 'पर्यावरणीय स्वीकृति (परिवेश), प्रदूषण शिकायत (समीर ऐप), वन्यजीव व वन अनुमति।',
    website: 'https://moef.gov.in/',
  },
  {
    id: 'dept-meity',
    ministryOrBody: 'Ministry of Electronics & IT (MeitY) — CERT-In, UIDAI & DigiLocker',
    hindiName: 'इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी मंत्रालय — CERT-In, UIDAI, डिजिलॉकर',
    governingLaw: 'Information Technology Act, 2000 · Digital Personal Data Protection Act, 2023 (DPDP Rules 2025) · Aadhaar Act, 2016',
    portalOrHelpline: 'meity.gov.in · uidai.gov.in (1947) · digilocker.gov.in',
    citizenServices: 'Aadhaar update & lock, DigiLocker documents, intermediary grievance appeals (GAC), data-protection rights.',
    hindiServices: 'आधार अपडेट व लॉक, डिजिलॉकर दस्तावेज़, शिकायत अपील समिति (GAC) एवं डेटा संरक्षण अधिकार।',
    website: 'https://www.meity.gov.in/',
  },
  {
    id: 'dept-mca',
    ministryOrBody: 'Ministry of Corporate Affairs (MCA) — ROC, IBBI & CCI',
    hindiName: 'कॉर्पोरेट कार्य मंत्रालय — कंपनी रजिस्ट्रार, IBBI एवं CCI',
    governingLaw: 'Companies Act, 2013 · LLP Act, 2008 · Insolvency and Bankruptcy Code, 2016 · Competition Act, 2002',
    portalOrHelpline: 'mca.gov.in (MCA21 V3) · ibbi.gov.in · cci.gov.in',
    citizenServices: 'Company / LLP incorporation (SPICe+), annual filings, director KYC, insolvency information, competition complaints.',
    hindiServices: 'कंपनी / LLP पंजीकरण (SPICe+), वार्षिक फाइलिंग, निदेशक KYC, दिवाला सूचना एवं प्रतिस्पर्धा शिकायत।',
    website: 'https://www.mca.gov.in/',
  },
  {
    id: 'dept-mea',
    ministryOrBody: 'Ministry of External Affairs (MEA) — Passport Seva & Consular Services',
    hindiName: 'विदेश मंत्रालय — पासपोर्ट सेवा एवं कांसुलर सेवाएँ',
    governingLaw: 'Passports Act, 1967 · Emigration Act, 1983 · Citizenship Act, 1955 (with MHA)',
    portalOrHelpline: 'passportindia.gov.in (1800-258-1800) · madad.gov.in · emigrate.gov.in',
    citizenServices: 'Passport issue / renewal, police verification tracking, MADAD consular grievances for Indians abroad, e-Migrate.',
    hindiServices: 'पासपोर्ट जारी / नवीनीकरण, पुलिस सत्यापन, विदेश में भारतीयों हेतु MADAD शिकायत एवं ई-माइग्रेट।',
    website: 'https://www.passportindia.gov.in/',
  },
  {
    id: 'dept-wcd',
    ministryOrBody: 'Ministry of Women & Child Development (MWCD)',
    hindiName: 'महिला एवं बाल विकास मंत्रालय',
    governingLaw: 'PWDVA 2005 · POSH Act 2013 · JJ Act 2015 · POCSO Act 2012 · Dowry Prohibition Act 1961',
    portalOrHelpline: 'wcd.gov.in · Women Helpline 181 · Childline 1098 · shebox.wcd.gov.in',
    citizenServices: 'One Stop Centres (Sakhi), Mission Shakti, adoption via CARA, POSH complaints on SHe-Box, Poshan Tracker.',
    hindiServices: 'वन स्टॉप सेंटर (सखी), मिशन शक्ति, CARA द्वारा दत्तक ग्रहण, SHe-Box पर POSH शिकायत एवं पोषण ट्रैकर।',
    website: 'https://wcd.gov.in/',
  },
  {
    id: 'dept-socialjustice',
    ministryOrBody: 'Ministry of Social Justice & Empowerment (incl. Dept. of Empowerment of PwDs)',
    hindiName: 'सामाजिक न्याय एवं अधिकारिता मंत्रालय (दिव्यांगजन सशक्तिकरण विभाग सहित)',
    governingLaw: 'SC/ST (Prevention of Atrocities) Act, 1989 · RPwD Act, 2016 · MWPSC Act, 2007 · Transgender Persons Act, 2019',
    portalOrHelpline: 'socialjustice.gov.in · Elder Line 14567 · swavlambancard.gov.in (UDID)',
    citizenServices: 'UDID disability card, post-matric scholarships, atrocity relief, senior citizen schemes, transgender ID certificates.',
    hindiServices: 'UDID दिव्यांगता कार्ड, पोस्ट-मैट्रिक छात्रवृत्ति, अत्याचार राहत, वरिष्ठ नागरिक योजनाएँ एवं ट्रांसजेंडर पहचान पत्र।',
    website: 'https://socialjustice.gov.in/',
  },
  {
    id: 'dept-rural',
    ministryOrBody: 'Ministry of Rural Development & Ministry of Panchayati Raj',
    hindiName: 'ग्रामीण विकास मंत्रालय एवं पंचायती राज मंत्रालय',
    governingLaw: 'MGNREGA, 2005 (proposed replacement by the VB-G RAM G law, 2025 — verify current status) · RFCTLARR Act, 2013 · PESA Act, 1996',
    portalOrHelpline: 'rural.gov.in · nrega.nic.in · egramswaraj.gov.in',
    citizenServices: 'Rural job cards & wage tracking, PMAY-G housing, SVAMITVA property cards, land acquisition compensation.',
    hindiServices: 'ग्रामीण जॉब कार्ड व मज़दूरी ट्रैकिंग, PMAY-G आवास, स्वामित्व संपत्ति कार्ड एवं भूमि अधिग्रहण मुआवज़ा।',
    website: 'https://rural.gov.in/',
  },
  {
    id: 'dept-mohua',
    ministryOrBody: 'Ministry of Housing & Urban Affairs (MoHUA)',
    hindiName: 'आवास एवं शहरी कार्य मंत्रालय',
    governingLaw: 'Real Estate (Regulation and Development) Act, 2016 · Model Tenancy Act, 2021 · Street Vendors Act, 2014',
    portalOrHelpline: 'mohua.gov.in · State RERA portals · pmay-urban.gov.in',
    citizenServices: 'RERA project verification & complaints, PMAY-Urban housing, PM SVANidhi vendor loans, Swachh Bharat grievances.',
    hindiServices: 'RERA परियोजना सत्यापन व शिकायत, PMAY-शहरी आवास, PM स्वनिधि ऋण एवं स्वच्छ भारत शिकायतें।',
    website: 'https://mohua.gov.in/',
  },
  {
    id: 'dept-agri',
    ministryOrBody: 'Ministry of Agriculture & Farmers Welfare',
    hindiName: 'कृषि एवं किसान कल्याण मंत्रालय',
    governingLaw: 'Seeds Act, 1966 · Insecticides Act, 1968 · Essential Commodities Act, 1955 · Protection of Plant Varieties & Farmers’ Rights Act, 2001',
    portalOrHelpline: 'agriwelfare.gov.in · pmkisan.gov.in · Kisan Call Centre 1800-180-1551',
    citizenServices: 'PM-KISAN income support, PM Fasal Bima Yojana claims, Kisan Credit Card, soil health card, e-NAM mandi trading.',
    hindiServices: 'PM-किसान आय सहायता, फसल बीमा दावे, किसान क्रेडिट कार्ड, मृदा स्वास्थ्य कार्ड एवं e-NAM मंडी व्यापार।',
    website: 'https://agriwelfare.gov.in/',
  },
  {
    id: 'dept-food-pds',
    ministryOrBody: 'Department of Food & Public Distribution (NFSA / PDS)',
    hindiName: 'खाद्य एवं सार्वजनिक वितरण विभाग (NFSA / राशन)',
    governingLaw: 'National Food Security Act, 2013 · Targeted PDS (Control) Order, 2015',
    portalOrHelpline: 'dfpd.gov.in · nfsa.gov.in · Mera Ration app · 1967 / 14445',
    citizenServices: 'Free ration under PMGKAY, One Nation One Ration Card portability, ration card grievances via State Food Commission.',
    hindiServices: 'PMGKAY के तहत निःशुल्क राशन, वन नेशन वन राशन कार्ड पोर्टेबिलिटी एवं राज्य खाद्य आयोग में शिकायत।',
    website: 'https://dfpd.gov.in/',
  },
  {
    id: 'dept-eci',
    ministryOrBody: 'Election Commission of India (Constitutional body, Art. 324)',
    hindiName: 'भारत निर्वाचन आयोग (संवैधानिक निकाय, अनुच्छेद 324)',
    governingLaw: 'Representation of the People Acts, 1950 & 1951 · Registration of Electors Rules, 1960',
    portalOrHelpline: 'eci.gov.in · voters.eci.gov.in · Voter Helpline 1950',
    citizenServices: 'Voter registration (Form 6), corrections (Form 8), EPIC download, polling booth search, cVIGIL code-of-conduct complaints.',
    hindiServices: 'मतदाता पंजीकरण (फॉर्म 6), सुधार (फॉर्म 8), e-EPIC डाउनलोड, मतदान केंद्र खोज एवं cVIGIL आचार संहिता शिकायत।',
    website: 'https://eci.gov.in/',
  },
  {
    id: 'dept-tribal',
    ministryOrBody: 'Ministry of Tribal Affairs & National Commission for Scheduled Tribes',
    hindiName: 'जनजातीय कार्य मंत्रालय एवं राष्ट्रीय अनुसूचित जनजाति आयोग',
    governingLaw: 'Forest Rights Act, 2006 · PESA Act, 1996 · Fifth & Sixth Schedules of the Constitution',
    portalOrHelpline: 'tribal.nic.in · ncst.nic.in',
    citizenServices: 'Individual & community forest-rights claims, Eklavya schools, ST scholarships, NCST grievance hearings.',
    hindiServices: 'व्यक्तिगत व सामुदायिक वन अधिकार दावे, एकलव्य विद्यालय, ST छात्रवृत्ति एवं NCST शिकायत सुनवाई।',
    website: 'https://tribal.nic.in/',
  },
  {
    id: 'dept-defence',
    ministryOrBody: 'Ministry of Defence — Ex-Servicemen Welfare & Armed Forces Tribunal',
    hindiName: 'रक्षा मंत्रालय — पूर्व सैनिक कल्याण एवं सशस्त्र बल न्यायाधिकरण',
    governingLaw: 'Army Act, 1950 · Navy Act, 1957 · Air Force Act, 1950 · Armed Forces Tribunal Act, 2007',
    portalOrHelpline: 'mod.gov.in · desw.gov.in · SPARSH pension portal',
    citizenServices: 'Defence pension (SPARSH), ECHS health scheme, ex-servicemen resettlement, AFT service-matter appeals.',
    hindiServices: 'रक्षा पेंशन (स्पर्श), ECHS स्वास्थ्य योजना, पूर्व सैनिक पुनर्वास एवं AFT सेवा मामले अपील।',
    website: 'https://mod.gov.in/',
  },
];
