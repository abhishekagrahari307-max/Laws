/**
 * VidhiSanhita 2.0 — Judiciary Explorer dataset.
 * Supreme Court, all 25 High Courts, subordinate courts, consumer commissions & tribunals.
 * Benches, websites and jurisdictions are periodically revised — verify on the linked
 * official portal (sci.gov.in / ecourts.gov.in / the High Court website).
 */

export interface CourtLink {
  label: string;
  url: string;
}

export interface HighCourtProfile {
  id: string;
  nameEn: string;
  nameHi: string;
  established: number;
  principalSeat: string;
  benches: string[];
  /** State / UT codes (matches STATE_LAWS_EXPLORER.stateCode). */
  jurisdiction: string[];
  website: string;
}

export interface CourtForum {
  id: string;
  category: 'Subordinate Courts' | 'Consumer Commissions' | 'Tribunals' | 'ADR & Legal Aid';
  nameEn: string;
  nameHi: string;
  law: string;
  hierarchy: string;
  appealTo: string;
  website: string;
}

export const SUPREME_COURT = {
  nameEn: 'Supreme Court of India',
  nameHi: 'भारत का सर्वोच्च न्यायालय',
  established: 1950,
  seat: 'Tilak Marg, New Delhi',
  constitutionalBasis: 'Articles 124–147, Part V Chapter IV',
  sanctionedStrength: 'Chief Justice of India + 33 Judges (34 total)',
  jurisdictionEn: [
    'Original jurisdiction — disputes between the Union and States (Art. 131)',
    'Writ jurisdiction for Fundamental Rights (Art. 32)',
    'Appellate jurisdiction — civil, criminal & constitutional appeals (Arts. 132–134A, 136 SLP)',
    'Advisory jurisdiction — Presidential references (Art. 143)',
    'Law declared is binding on all courts (Art. 141); complete justice (Art. 142)',
  ],
  jurisdictionHi: [
    'मूल क्षेत्राधिकार — संघ एवं राज्यों के बीच विवाद (अनु. 131)',
    'मौलिक अधिकारों हेतु रिट क्षेत्राधिकार (अनु. 32)',
    'अपीलीय क्षेत्राधिकार — सिविल, आपराधिक व संवैधानिक अपील (अनु. 132–134A, 136 SLP)',
    'परामर्शी क्षेत्राधिकार — राष्ट्रपति का संदर्भ (अनु. 143)',
    'घोषित विधि सभी न्यायालयों पर बाध्यकारी (अनु. 141); पूर्ण न्याय (अनु. 142)',
  ],
  links: [
    { label: 'Official website', url: 'https://www.sci.gov.in/' },
    { label: 'Case status', url: 'https://www.sci.gov.in/case-status-case-no/' },
    { label: 'Cause lists', url: 'https://www.sci.gov.in/cause-list/' },
    { label: 'Judgments (e-SCR)', url: 'https://judgments.ecourts.gov.in/' },
  ] as CourtLink[],
};

export const HIGH_COURTS: HighCourtProfile[] = [
  { id: 'hc-allahabad', nameEn: 'Allahabad High Court', nameHi: 'इलाहाबाद उच्च न्यायालय', established: 1866, principalSeat: 'Prayagraj', benches: ['Lucknow'], jurisdiction: ['UP'], website: 'https://www.allahabadhighcourt.in/' },
  { id: 'hc-ap', nameEn: 'High Court of Andhra Pradesh', nameHi: 'आंध्र प्रदेश उच्च न्यायालय', established: 2019, principalSeat: 'Amaravati', benches: [], jurisdiction: ['AP'], website: 'https://aphc.gov.in/' },
  { id: 'hc-bombay', nameEn: 'Bombay High Court', nameHi: 'बॉम्बे उच्च न्यायालय', established: 1862, principalSeat: 'Mumbai', benches: ['Nagpur', 'Aurangabad (Chh. Sambhajinagar)', 'Goa (Porvorim)', 'Kolhapur'], jurisdiction: ['MH', 'GA', 'DN'], website: 'https://bombayhighcourt.nic.in/' },
  { id: 'hc-calcutta', nameEn: 'Calcutta High Court', nameHi: 'कलकत्ता उच्च न्यायालय', established: 1862, principalSeat: 'Kolkata', benches: ['Port Blair (Circuit)', 'Jalpaiguri (Circuit)'], jurisdiction: ['WB', 'AN'], website: 'https://www.calcuttahighcourt.gov.in/' },
  { id: 'hc-chhattisgarh', nameEn: 'High Court of Chhattisgarh', nameHi: 'छत्तीसगढ़ उच्च न्यायालय', established: 2000, principalSeat: 'Bilaspur', benches: [], jurisdiction: ['CG'], website: 'https://highcourt.cg.gov.in/' },
  { id: 'hc-delhi', nameEn: 'High Court of Delhi', nameHi: 'दिल्ली उच्च न्यायालय', established: 1966, principalSeat: 'New Delhi', benches: [], jurisdiction: ['DL'], website: 'https://delhihighcourt.nic.in/' },
  { id: 'hc-gauhati', nameEn: 'Gauhati High Court', nameHi: 'गुवाहाटी उच्च न्यायालय', established: 1948, principalSeat: 'Guwahati', benches: ['Kohima', 'Aizawl', 'Itanagar'], jurisdiction: ['AS', 'NL', 'MZ', 'AR'], website: 'https://ghconline.gov.in/' },
  { id: 'hc-gujarat', nameEn: 'High Court of Gujarat', nameHi: 'गुजरात उच्च न्यायालय', established: 1960, principalSeat: 'Ahmedabad', benches: [], jurisdiction: ['GJ'], website: 'https://gujarathighcourt.nic.in/' },
  { id: 'hc-hp', nameEn: 'High Court of Himachal Pradesh', nameHi: 'हिमाचल प्रदेश उच्च न्यायालय', established: 1971, principalSeat: 'Shimla', benches: [], jurisdiction: ['HP'], website: 'https://hphighcourt.nic.in/' },
  { id: 'hc-jkl', nameEn: 'High Court of Jammu & Kashmir and Ladakh', nameHi: 'जम्मू-कश्मीर एवं लद्दाख उच्च न्यायालय', established: 1928, principalSeat: 'Srinagar (summer) / Jammu (winter)', benches: ['Jammu', 'Srinagar'], jurisdiction: ['JK', 'LA'], website: 'https://jkhighcourt.nic.in/' },
  { id: 'hc-jharkhand', nameEn: 'Jharkhand High Court', nameHi: 'झारखंड उच्च न्यायालय', established: 2000, principalSeat: 'Ranchi', benches: [], jurisdiction: ['JH'], website: 'https://jharkhandhighcourt.nic.in/' },
  { id: 'hc-karnataka', nameEn: 'High Court of Karnataka', nameHi: 'कर्नाटक उच्च न्यायालय', established: 1884, principalSeat: 'Bengaluru', benches: ['Dharwad', 'Kalaburagi'], jurisdiction: ['KA'], website: 'https://karnatakajudiciary.kar.nic.in/' },
  { id: 'hc-kerala', nameEn: 'High Court of Kerala', nameHi: 'केरल उच्च न्यायालय', established: 1956, principalSeat: 'Kochi', benches: [], jurisdiction: ['KL', 'LD'], website: 'https://hckerala.gov.in/' },
  { id: 'hc-mp', nameEn: 'High Court of Madhya Pradesh', nameHi: 'मध्य प्रदेश उच्च न्यायालय', established: 1936, principalSeat: 'Jabalpur', benches: ['Indore', 'Gwalior'], jurisdiction: ['MP'], website: 'https://mphc.gov.in/' },
  { id: 'hc-madras', nameEn: 'Madras High Court', nameHi: 'मद्रास उच्च न्यायालय', established: 1862, principalSeat: 'Chennai', benches: ['Madurai'], jurisdiction: ['TN', 'PY'], website: 'https://www.mhc.tn.gov.in/' },
  { id: 'hc-manipur', nameEn: 'High Court of Manipur', nameHi: 'मणिपुर उच्च न्यायालय', established: 2013, principalSeat: 'Imphal', benches: [], jurisdiction: ['MN'], website: 'https://hcmimphal.nic.in/' },
  { id: 'hc-meghalaya', nameEn: 'High Court of Meghalaya', nameHi: 'मेघालय उच्च न्यायालय', established: 2013, principalSeat: 'Shillong', benches: [], jurisdiction: ['ML'], website: 'https://meghalayahighcourt.nic.in/' },
  { id: 'hc-orissa', nameEn: 'Orissa High Court', nameHi: 'उड़ीसा उच्च न्यायालय', established: 1948, principalSeat: 'Cuttack', benches: [], jurisdiction: ['OD'], website: 'https://www.orissahighcourt.nic.in/' },
  { id: 'hc-patna', nameEn: 'Patna High Court', nameHi: 'पटना उच्च न्यायालय', established: 1916, principalSeat: 'Patna', benches: [], jurisdiction: ['BR'], website: 'https://patnahighcourt.gov.in/' },
  { id: 'hc-ph', nameEn: 'High Court of Punjab and Haryana', nameHi: 'पंजाब एवं हरियाणा उच्च न्यायालय', established: 1947, principalSeat: 'Chandigarh', benches: [], jurisdiction: ['PB', 'HR', 'CH'], website: 'https://highcourtchd.gov.in/' },
  { id: 'hc-rajasthan', nameEn: 'Rajasthan High Court', nameHi: 'राजस्थान उच्च न्यायालय', established: 1949, principalSeat: 'Jodhpur', benches: ['Jaipur'], jurisdiction: ['RJ'], website: 'https://hcraj.nic.in/' },
  { id: 'hc-sikkim', nameEn: 'High Court of Sikkim', nameHi: 'सिक्किम उच्च न्यायालय', established: 1975, principalSeat: 'Gangtok', benches: [], jurisdiction: ['SK'], website: 'https://hcs.gov.in/' },
  { id: 'hc-telangana', nameEn: 'High Court for the State of Telangana', nameHi: 'तेलंगाना उच्च न्यायालय', established: 2019, principalSeat: 'Hyderabad', benches: [], jurisdiction: ['TS'], website: 'https://tshc.gov.in/' },
  { id: 'hc-tripura', nameEn: 'High Court of Tripura', nameHi: 'त्रिपुरा उच्च न्यायालय', established: 2013, principalSeat: 'Agartala', benches: [], jurisdiction: ['TR'], website: 'https://thc.nic.in/' },
  { id: 'hc-uttarakhand', nameEn: 'High Court of Uttarakhand', nameHi: 'उत्तराखंड उच्च न्यायालय', established: 2000, principalSeat: 'Nainital', benches: [], jurisdiction: ['UK'], website: 'https://highcourtofuttarakhand.gov.in/' },
];

export const COURT_FORUMS: CourtForum[] = [
  { id: 'f-district', category: 'Subordinate Courts', nameEn: 'District & Sessions Courts', nameHi: 'जिला एवं सत्र न्यायालय', law: 'Arts. 233–237 · CPC 1908 · BNSS 2023', hierarchy: 'District Judge / Sessions Judge → Civil Judge (Sr./Jr. Div.) → Judicial Magistrates', appealTo: 'High Court', website: 'https://services.ecourts.gov.in/' },
  { id: 'f-family', category: 'Subordinate Courts', nameEn: 'Family Courts', nameHi: 'पारिवारिक न्यायालय', law: 'Family Courts Act, 1984', hierarchy: 'Principal Judge, Family Court (divorce, maintenance, custody, guardianship)', appealTo: 'High Court (Sec. 19)', website: 'https://services.ecourts.gov.in/' },
  { id: 'f-mact', category: 'Subordinate Courts', nameEn: 'Motor Accident Claims Tribunals (MACT)', nameHi: 'मोटर दुर्घटना दावा अधिकरण', law: 'Motor Vehicles Act, 1988 — Secs. 165–175', hierarchy: 'District-level tribunal presided by a judicial officer', appealTo: 'High Court (Sec. 173)', website: 'https://services.ecourts.gov.in/' },
  { id: 'f-district-cdrc', category: 'Consumer Commissions', nameEn: 'District Consumer Disputes Redressal Commission', nameHi: 'जिला उपभोक्ता विवाद प्रतितोष आयोग', law: 'Consumer Protection Act, 2019 — Sec. 34', hierarchy: 'Claims up to ₹50 lakh (2021 pecuniary rules)', appealTo: 'State Commission', website: 'https://edaakhil.nic.in/' },
  { id: 'f-scdrc', category: 'Consumer Commissions', nameEn: 'State Consumer Disputes Redressal Commission', nameHi: 'राज्य उपभोक्ता विवाद प्रतितोष आयोग', law: 'Consumer Protection Act, 2019 — Sec. 47', hierarchy: 'Claims above ₹50 lakh up to ₹2 crore', appealTo: 'NCDRC', website: 'https://edaakhil.nic.in/' },
  { id: 'f-ncdrc', category: 'Consumer Commissions', nameEn: 'National Consumer Disputes Redressal Commission (NCDRC)', nameHi: 'राष्ट्रीय उपभोक्ता विवाद प्रतितोष आयोग', law: 'Consumer Protection Act, 2019 — Sec. 58', hierarchy: 'Claims above ₹2 crore; appeals from State Commissions', appealTo: 'Supreme Court', website: 'https://ncdrc.nic.in/' },
  { id: 'f-nclt', category: 'Tribunals', nameEn: 'National Company Law Tribunal (NCLT)', nameHi: 'राष्ट्रीय कंपनी विधि अधिकरण', law: 'Companies Act, 2013 · Insolvency and Bankruptcy Code, 2016', hierarchy: 'Benches across India — insolvency (CIRP), oppression & mismanagement, mergers', appealTo: 'NCLAT', website: 'https://nclt.gov.in/' },
  { id: 'f-nclat', category: 'Tribunals', nameEn: 'National Company Law Appellate Tribunal (NCLAT)', nameHi: 'राष्ट्रीय कंपनी विधि अपीलीय अधिकरण', law: 'Companies Act, 2013 — Sec. 410 · Competition Act appeals', hierarchy: 'New Delhi + Chennai Bench', appealTo: 'Supreme Court', website: 'https://nclat.nic.in/' },
  { id: 'f-drt', category: 'Tribunals', nameEn: 'Debts Recovery Tribunals (DRT) & DRAT', nameHi: 'ऋण वसूली अधिकरण एवं अपीलीय अधिकरण', law: 'RDB Act, 1993 · SARFAESI Act, 2002 (Sec. 17)', hierarchy: 'Bank/FI recovery claims ≥ ₹20 lakh; SARFAESI challenges', appealTo: 'DRAT → High Court (writ)', website: 'https://drt.gov.in/' },
  { id: 'f-ngt', category: 'Tribunals', nameEn: 'National Green Tribunal (NGT)', nameHi: 'राष्ट्रीय हरित अधिकरण', law: 'National Green Tribunal Act, 2010', hierarchy: 'Principal Bench New Delhi + 4 Zonal Benches', appealTo: 'Supreme Court (Sec. 22)', website: 'https://greentribunal.gov.in/' },
  { id: 'f-cat', category: 'Tribunals', nameEn: 'Central Administrative Tribunal (CAT)', nameHi: 'केंद्रीय प्रशासनिक अधिकरण', law: 'Art. 323A · Administrative Tribunals Act, 1985', hierarchy: 'Service matters of Central Govt employees', appealTo: 'High Court (L. Chandra Kumar, 1997)', website: 'https://cgat.gov.in/' },
  { id: 'f-aft', category: 'Tribunals', nameEn: 'Armed Forces Tribunal (AFT)', nameHi: 'सशस्त्र बल अधिकरण', law: 'Armed Forces Tribunal Act, 2007', hierarchy: 'Service & court-martial matters of Army, Navy, Air Force', appealTo: 'Supreme Court', website: 'https://aftdelhi.nic.in/' },
  { id: 'f-itat', category: 'Tribunals', nameEn: 'Income Tax Appellate Tribunal (ITAT)', nameHi: 'आयकर अपीलीय अधिकरण', law: 'Income-tax Act (Sec. 252 of the 1961 Act / corresponding 2025 Act)', hierarchy: 'Final fact-finding authority in income-tax disputes', appealTo: 'High Court (substantial question of law)', website: 'https://itat.gov.in/' },
  { id: 'f-cestat', category: 'Tribunals', nameEn: 'Customs, Excise & Service Tax Appellate Tribunal (CESTAT)', nameHi: 'सीमा शुल्क, उत्पाद एवं सेवा कर अपीलीय अधिकरण', law: 'Customs Act, 1962 — Sec. 129', hierarchy: 'Indirect-tax appeals (legacy excise / service tax, customs)', appealTo: 'High Court / Supreme Court', website: 'https://cestat.gov.in/' },
  { id: 'f-gstat', category: 'Tribunals', nameEn: 'GST Appellate Tribunal (GSTAT)', nameHi: 'GST अपीलीय अधिकरण', law: 'CGST Act, 2017 — Sec. 109', hierarchy: 'Principal Bench New Delhi + State Benches (operationalised 2025 — verify)', appealTo: 'High Court / Supreme Court', website: 'https://gstat.gov.in/' },
  { id: 'f-rct', category: 'Tribunals', nameEn: 'Railway Claims Tribunal (RCT)', nameHi: 'रेलवे दावा अधिकरण', law: 'Railway Claims Tribunal Act, 1987 · Railways Act Sec. 124A', hierarchy: 'Accident / untoward-incident compensation, goods loss, refund claims', appealTo: 'High Court (Sec. 23)', website: 'https://rct.indianrail.gov.in/' },
  { id: 'f-sat', category: 'Tribunals', nameEn: 'Securities Appellate Tribunal (SAT)', nameHi: 'प्रतिभूति अपीलीय अधिकरण', law: 'SEBI Act, 1992 — Sec. 15K', hierarchy: 'Appeals against SEBI, IRDAI & PFRDA orders', appealTo: 'Supreme Court', website: 'https://sat.gov.in/' },
  { id: 'f-tdsat', category: 'Tribunals', nameEn: 'Telecom Disputes Settlement & Appellate Tribunal (TDSAT)', nameHi: 'दूरसंचार विवाद निपटान एवं अपीलीय अधिकरण', law: 'TRAI Act, 1997 — Sec. 14', hierarchy: 'Telecom, broadcasting, cyber (IT Act) & airport tariff disputes', appealTo: 'Supreme Court', website: 'https://tdsat.gov.in/' },
  { id: 'f-aptel', category: 'Tribunals', nameEn: 'Appellate Tribunal for Electricity (APTEL)', nameHi: 'विद्युत अपीलीय अधिकरण', law: 'Electricity Act, 2003 — Sec. 110', hierarchy: 'Appeals against CERC / SERC orders', appealTo: 'Supreme Court', website: 'https://aptel.gov.in/' },
  { id: 'f-lok-adalat', category: 'ADR & Legal Aid', nameEn: 'Lok Adalats & Permanent Lok Adalats', nameHi: 'लोक अदालत एवं स्थायी लोक अदालत', law: 'Legal Services Authorities Act, 1987 — Secs. 19–22E', hierarchy: 'National Lok Adalats held quarterly; PLAs for public utility services', appealTo: 'No appeal — award is final', website: 'https://nalsa.gov.in/' },
  { id: 'f-gram-nyayalaya', category: 'ADR & Legal Aid', nameEn: 'Gram Nyayalayas', nameHi: 'ग्राम न्यायालय', law: 'Gram Nyayalayas Act, 2008', hierarchy: 'Mobile village courts at intermediate Panchayat level', appealTo: 'District / Sessions Court', website: 'https://doj.gov.in/' },
];

export const JUDICIARY_QUICK_LINKS: { id: string; en: string; hi: string; url: string }[] = [
  { id: 'q-case-status', en: 'District Court Case Status (CNR)', hi: 'जिला न्यायालय केस स्टेटस (CNR)', url: 'https://services.ecourts.gov.in/' },
  { id: 'q-hc-status', en: 'High Court Case Status', hi: 'हाई कोर्ट केस स्टेटस', url: 'https://hcservices.ecourts.gov.in/' },
  { id: 'q-judgments', en: 'Judgment Search (e-SCR)', hi: 'निर्णय खोज (e-SCR)', url: 'https://judgments.ecourts.gov.in/' },
  { id: 'q-njdg', en: 'Pendency Data (NJDG)', hi: 'लंबित मामले डेटा (NJDG)', url: 'https://njdg.ecourts.gov.in/' },
  { id: 'q-efiling', en: 'e-Filing Portal', hi: 'ई-फाइलिंग पोर्टल', url: 'https://filing.ecourts.gov.in/' },
  { id: 'q-virtual', en: 'Virtual Courts (Traffic Challan)', hi: 'वर्चुअल कोर्ट (ट्रैफिक चालान)', url: 'https://vcourts.gov.in/' },
];

export const COURT_TERMINOLOGY: { term: string; hi: string; meaningEn: string; meaningHi: string }[] = [
  { term: 'CNR Number', hi: 'सीएनआर नंबर', meaningEn: '16-character unique Case Number Record assigned to every case in district courts.', meaningHi: 'जिला न्यायालय के प्रत्येक मामले का 16-अंकीय विशिष्ट केस नंबर रिकॉर्ड।' },
  { term: 'Cause List', hi: 'वाद सूची', meaningEn: 'Daily list of cases to be heard by a court / bench.', meaningHi: 'किसी न्यायालय/पीठ द्वारा दिन में सुने जाने वाले मामलों की सूची।' },
  { term: 'SLP (Special Leave Petition)', hi: 'विशेष अनुमति याचिका', meaningEn: 'Discretionary appeal to the Supreme Court under Art. 136.', meaningHi: 'अनुच्छेद 136 के तहत सुप्रीम कोर्ट में विवेकाधीन अपील।' },
  { term: 'Writ Petition', hi: 'रिट याचिका', meaningEn: 'Petition under Art. 32 (SC) or Art. 226 (HC) for habeas corpus, mandamus, certiorari, prohibition or quo warranto.', meaningHi: 'अनुच्छेद 32 (SC) या 226 (HC) के तहत बंदी प्रत्यक्षीकरण, परमादेश, उत्प्रेषण, प्रतिषेध या अधिकार-पृच्छा याचिका।' },
  { term: 'PIL', hi: 'जनहित याचिका', meaningEn: 'Public Interest Litigation filed for the protection of public interest.', meaningHi: 'लोकहित की रक्षा हेतु दायर याचिका।' },
  { term: 'Vakalatnama', hi: 'वकालतनामा', meaningEn: 'Document authorising an advocate to appear on behalf of a party.', meaningHi: 'पक्षकार की ओर से अधिवक्ता को पैरवी हेतु अधिकृत करने वाला दस्तावेज़।' },
  { term: 'Ex Parte', hi: 'एकपक्षीय', meaningEn: 'Order or decision passed in the absence of the other party.', meaningHi: 'दूसरे पक्ष की अनुपस्थिति में पारित आदेश।' },
  { term: 'Stay Order', hi: 'स्थगन आदेश', meaningEn: 'Order temporarily suspending proceedings or the operation of an order.', meaningHi: 'कार्यवाही या आदेश के प्रभाव को अस्थायी रूप से रोकने वाला आदेश।' },
  { term: 'Decree', hi: 'डिक्री', meaningEn: 'Formal expression of adjudication in a civil suit (CPC Sec. 2(2)).', meaningHi: 'सिविल वाद में न्यायनिर्णयन की औपचारिक अभिव्यक्ति (CPC धारा 2(2))।' },
  { term: 'Bail / Anticipatory Bail', hi: 'जमानत / अग्रिम जमानत', meaningEn: 'Release from custody pending trial; anticipatory bail under BNSS Sec. 482.', meaningHi: 'विचारण तक हिरासत से रिहाई; अग्रिम जमानत BNSS धारा 482 के तहत।' },
  { term: 'Caveat', hi: 'कैविएट', meaningEn: 'Notice requesting to be heard before any ex parte order (CPC Sec. 148A).', meaningHi: 'एकपक्षीय आदेश से पहले सुने जाने का अनुरोध (CPC धारा 148A)।' },
  { term: 'Review / Curative Petition', hi: 'पुनर्विलोकन / क्यूरेटिव याचिका', meaningEn: 'Review under Art. 137; curative petition (Rupa Ashok Hurra, 2002) is the last remedy against a final SC judgment.', meaningHi: 'अनुच्छेद 137 के तहत पुनर्विलोकन; क्यूरेटिव याचिका (रूपा अशोक हुर्रा 2002) सुप्रीम कोर्ट के अंतिम निर्णय के विरुद्ध अंतिम उपाय।' },
];

export const JUDICIARY_STATS = {
  highCourts: HIGH_COURTS.length,
  tribunals: COURT_FORUMS.filter((f) => f.category === 'Tribunals').length,
  forums: COURT_FORUMS.length,
};
