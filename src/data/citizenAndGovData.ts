import { STATE_LAWS_EXTENDED } from './stateLawsExtended';
import {
  CITIZEN_RIGHTS_EXTENDED,
  CORE_RIGHTS_ENRICHMENT,
  DEPARTMENT_DIRECTORY_EXTENDED,
  type CitizenRightsModule,
} from './govDirectoryExtended';
export interface TrafficChallanRow {
  section: string;
  offenceEn: string;
  offenceHi: string;
  penaltyEn: string;
  penaltyHi: string;
}

export const TRAFFIC_CHALLAN_RATES: TrafficChallanRow[] = [
  {
    section: 'Sec. 181 MV Act',
    offenceEn: 'Driving without valid Driving Licence (DL)',
    offenceHi: 'बिना वैध ड्राइविंग लाइसेंस (DL) वाहन चलाना',
    penaltyEn: '₹5,000 fine and/or up to 3 months imprisonment',
    penaltyHi: '₹5,000 जुर्माना अथवा 3 माह तक कारावास',
  },
  {
    section: 'Sec. 185 MV Act',
    offenceEn: 'Drunk Driving / Driving under alcohol (>30mg/100ml) or drugs',
    offenceHi: 'शराब या नशे की हालत में वाहन चलाना',
    penaltyEn: '1st Offence: ₹10,000 &/or 6m jail · Repeat: ₹15,000 &/or 2 yrs jail',
    penaltyHi: 'पहली बार: ₹10,000 व/या 6 माह जेल · दोबारा: ₹15,000 व/या 2 वर्ष जेल',
  },
  {
    section: 'Sec. 194D MV Act',
    offenceEn: 'Riding two-wheeler without ISI Helmet (Rider & Pillion)',
    offenceHi: 'बिना हेलमेट दोपहिया वाहन चलाना (चालक व पीछे बैठा यात्री)',
    penaltyEn: '₹1,000 fine + 3-month DL disqualification',
    penaltyHi: '₹1,000 जुर्माना + 3 माह के लिए DL निलंबित',
  },
  {
    section: 'Sec. 194B MV Act',
    offenceEn: 'Driving without wearing Seatbelt / Child restraint system',
    offenceHi: 'बिना सीटबेल्ट लगाए कार/वाहन चलाना',
    penaltyEn: '₹1,000 fine',
    penaltyHi: '₹1,000 जुर्माना',
  },
  {
    section: 'Sec. 184 MV Act',
    offenceEn: 'Dangerous Driving / Jumping Red Light / Using Handheld Mobile',
    offenceHi: 'खतरनाक ड्राइविंग / रेड लाइट जंप / मोबाइल पर बात करना',
    penaltyEn: '1st Offence: ₹1,000–₹5,000 &/or 6–12m jail · Repeat: ₹10,000',
    penaltyHi: 'पहली बार: ₹1,000–₹5,000 · दोबारा: ₹10,000 जुर्माना',
  },
  {
    section: 'Sec. 196 MV Act',
    offenceEn: 'Driving uninsured vehicle (without Mandatory 3rd-Party Insurance)',
    offenceHi: 'बिना वैध थर्ड-पार्टी बीमा के वाहन चलाना',
    penaltyEn: '1st Offence: ₹2,000 · Repeat: ₹4,000 &/or 3m jail',
    penaltyHi: 'पहली बार: ₹2,000 · दोबारा: ₹4,000 जुर्माना',
  },
  {
    section: 'Sec. 194E MV Act',
    offenceEn: 'Failure to give free passage to Ambulance / Fire Brigade',
    offenceHi: 'एम्बुलेंस या फायर ब्रिगेड को रास्ता न देना',
    penaltyEn: '₹10,000 fine and/or up to 6 months jail',
    penaltyHi: '₹10,000 जुर्माना व/या 6 माह तक जेल',
  },
  {
    section: 'Sec. 199A MV Act',
    offenceEn: 'Offence committed by a Juvenile (Minor <18 yrs driving motor vehicle)',
    offenceHi: 'नाबालिग (18 वर्ष से कम) द्वारा मोटर वाहन चलाकर अपराध करना',
    penaltyEn: 'Guardian/Owner: ₹25,000 fine + up to 3 yrs jail + 12m RC cancel + No DL till age 25',
    penaltyHi: 'अभिभावक/मालिक पर ₹25,000 जुर्माना + 3 वर्ष जेल + RC रद्द + 25 वर्ष तक DL पर रोक',
  },
  {
    section: 'Sec. 190(2) MV Act',
    offenceEn: 'Violating emission standards / Driving without valid PUC Certificate',
    offenceHi: 'प्रदूषण मानकों का उल्लंघन / वैध PUC प्रमाणपत्र न होना',
    penaltyEn: 'Up to ₹10,000 fine (state compounding slabs apply)',
    penaltyHi: '₹10,000 तक जुर्माना (राज्यों में शमन दरें लागू)',
  },
  {
    section: 'Sec. 192A MV Act',
    offenceEn: 'Using vehicle as commercial transport without valid Permit',
    offenceHi: 'बिना वैध कमर्शियल परमिट के वाहन चलाना',
    penaltyEn: '₹10,000 fine and/or up to 6 months–1 year jail',
    penaltyHi: '₹10,000 जुर्माना व/या कारावास',
  },
];

export interface CitizenRightCard {
  id: string;
  sector: string;
  titleEn: string;
  titleHi: string;
  lawRef: string;
  helpline: string;
  pointsEn: string[];
  pointsHi: string[];
  /** Citizen-rights module tags (RTI, Consumer, Legal Aid …) used for filtering. */
  modules?: CitizenRightsModule[];
  /** Official Government sources backing this card. */
  officialSources?: { label: string; url: string }[];
}

const CITIZEN_RIGHTS_CORE: CitizenRightCard[] = [
  {
    id: 'cr-police-fir',
    sector: '🚓 Police, Arrest & FIR',
    titleEn: 'Police & Arrest Rights (BNSS 2023)',
    titleHi: 'पुलिस, गिरफ्तारी एवं FIR के नागरिक अधिकार',
    lawRef: 'Art. 22 Constitution · BNSS Secs. 35, 38, 43, 47, 173',
    helpline: 'Emergency 112 · Free Legal Aid NALSA 15100',
    pointsEn: [
      'Right to Zero FIR & e-FIR at ANY police station in India (Sec. 173 BNSS) + free copy of FIR immediately.',
      'Women CANNOT be arrested after sunset and before sunrise except in exceptional circumstances by a Woman Police Officer with prior Magistrate permission (Sec. 43(5) BNSS).',
      'Right to know grounds of arrest in writing (Sec. 47), meet an advocate during interrogation (Sec. 38), and be produced before a Magistrate within 24 hours!',
    ],
    pointsHi: [
      'देश के किसी भी थाने में ज़ीरो FIR व ई-FIR दर्ज कराने और नि:शुल्क FIR कॉपी पाने का अधिकार (धारा 173 BNSS)।',
      'महिलाओं को सूर्यास्त के बाद और सूर्योदय से पहले (मजिस्ट्रेट की पूर्व अनुमति व महिला पुलिसकर्मी के बिना) गिरफ्तार नहीं किया जा सकता (धारा 43(5))।',
      'गिरफ्तारी का लिखित कारण जानने, वकील से मिलने और 24 घंटे के भीतर मजिस्ट्रेट के समक्ष पेश किए जाने का मौलिक अधिकार।',
    ],
  },
  {
    id: 'cr-cyber-bank',
    sector: '🏦💻 Banking & UPI Cyber Fraud',
    titleEn: 'Zero-Liability Cyber Fraud & Banking Shield',
    titleHi: 'UPI/बैंक साइबर ठगी में 100% रिफंड व बैंकिंग अधिकार',
    lawRef: 'RBI Circular 2017 · PSS Act 2007 · RBI Ombudsman 2021',
    helpline: 'Cyber Fraud: 1930 (cybercrime.gov.in) · RBI: 14448 (cms.rbi.org.in)',
    pointsEn: [
      'Dial 1930 in the Golden Hour to freeze fraudulent bank/UPI transfers immediately across India.',
      'Report unauthorized third-party fraud to your bank within 3 WORKING DAYS for ZERO Customer Liability (shadow credit within 10 days).',
      'Loan recovery agents cannot call before 8 AM or after 7 PM or intimidate borrowers; escalate unresolved complaints after 30 days to RBI Ombudsman free of cost.',
    ],
    pointsHi: [
      'साइबर ठगी होते ही तुरंत 1930 पर कॉल करें ताकि ठग का बैंक खाता फ्रीज़ हो सके।',
      'अनधिकृत थर्ड-पार्टी साइबर फ्रॉड की सूचना 3 कार्यदिवस के भीतर बैंक को देने पर ग्राहक की ज़िम्मेदारी शून्य (Zero Liability) होती है।',
      'रिकवरी एजेंट सुबह 8 बजे से पहले व शाम 7 बजे के बाद कॉल/धमकी नहीं दे सकते; 30 दिन में समाधान न होने पर RBI लोकपाल में नि:शुल्क शिकायत करें।',
    ],
  },
  {
    id: 'cr-hospital-health',
    sector: '🏥 Emergency Hospital & Patient Rights',
    titleEn: 'Emergency Care, Billing & Medical Records',
    titleHi: 'आपातकालीन इलाज, अस्पताल बिल एवं मरीज अधिकार',
    lawRef: 'Art. 21 · Clinical Establishments Act · Mental Health Act Sec. 115',
    helpline: 'Ambulance: 108 · Tele-MANAS Mental Health: 14416',
    pointsEn: [
      'No private or government hospital can refuse emergency life-saving treatment waiting for police FIR or advance money (Parmanand Katara).',
      'Hospitals CANNOT detain a patient or withhold a deceased person’s body over unpaid bill disputes.',
      'Right to itemized bill, generic medicine prescription, informed consent, and complete indoor medical records within 72 hours.',
    ],
    pointsHi: [
      'कोई भी सरकारी या प्राइवेट अस्पताल पुलिस केस या एडवांस पैसे के अभाव में इमरजेंसी इलाज से इनकार नहीं कर सकता।',
      'बिल बकाया होने के नाम पर अस्पताल मरीज को बंधक नहीं बना सकता और न ही मृतक का शव रोक सकता है।',
      'मरीज/परिजन को 72 घंटे के भीतर संपूर्ण मेडिकल रिकॉर्ड और आइटम-वार बिल पाने का कानूनी अधिकार है।',
    ],
  },
  {
    id: 'cr-consumer-rera',
    sector: '🛒🏠 Consumer, E-Commerce & Homebuyers',
    titleEn: 'Defective Goods, MRP Overcharging & Flat Delay',
    titleHi: 'अधिक MRP वसूली, खराब उत्पाद एवं फ्लैट देरी से सुरक्षा',
    lawRef: 'CPA 2019 · Legal Metrology Act · RERA 2016 Sec. 18',
    helpline: 'National Consumer Helpline: 1915 · edaakhil.nic.in',
    pointsEn: [
      'No shopkeeper/cinema/station stall can charge above printed MRP on packaged commodities; mandatory carry-bag with store branding cannot be charged extra!',
      'File online consumer complaint from your home city on edaakhil.nic.in without needing an advocate (up to ₹5 Lakh claim carries ZERO court fee!).',
      'On flat possession delay, demand full refund + statutory interest under Section 18 RERA.',
    ],
    pointsHi: [
      'पैकेटबंद वस्तु पर छपे MRP से ₹1 भी अधिक वसूलना अवैध है; दुकान के विज्ञापन छपे कैरी-बैग के अलग पैसे नहीं लिए जा सकते!',
      '₹5 लाख तक के उपभोक्ता दावे पर शून्य फीस लगती है और घर बैठे edaakhil.nic.in से शिकायत दर्ज होती है।',
      'बिल्डर द्वारा फ्लैट देने में देरी करने पर RERA धारा 18 के तहत ब्याज सहित पूरा पैसा वापस पाने का अधिकार है।',
    ],
  },
];

export interface DepartmentDirectoryItem {
  id: string;
  ministryOrBody: string;
  hindiName: string;
  governingLaw: string;
  portalOrHelpline: string;
  citizenServices: string;
  hindiServices: string;
  /** Primary official website (https). */
  website?: string;
}

const DEPARTMENT_DIRECTORY_CORE: DepartmentDirectoryItem[] = [
  {
    id: 'dept-molj',
    ministryOrBody: 'Ministry of Law & Justice / NALSA',
    hindiName: 'विधि और न्याय मंत्रालय एवं राष्ट्रीय विधिक सेवा प्राधिकरण (NALSA)',
    governingLaw: 'Constitution Art. 39A · Legal Services Authorities Act, 1987',
    portalOrHelpline: 'indiacode.nic.in · ecourts.gov.in · Helpline 15100',
    citizenServices: 'Official Bare Acts repository (India Code), e-Courts case status, Tele-Law & FREE Legal Aid Advocate for women, children, SC/ST, disabled & low-income citizens.',
    hindiServices: 'इंडिया कोड आधिकारिक अधिनियम, ई-कोर्ट केस स्टेटस तथा महिलाओं, बच्चों, दिव्यांगों व पात्र नागरिकों के लिए नि:शुल्क सरकारी वकील (हेल्पलाइन 15100)।',
  },
  {
    id: 'dept-mha-cyber',
    ministryOrBody: 'Ministry of Home Affairs (MHA) & I4C Cybercrime',
    hindiName: 'गृह मंत्रालय एवं भारतीय साइबर अपराध समन्वय केंद्र (I4C)',
    governingLaw: 'BNSS 2023 · BNS 2023 · BSA 2023 · IT Act 2000',
    portalOrHelpline: 'cybercrime.gov.in · Emergency 112 · Cyber Fraud 1930',
    citizenServices: 'National Cybercrime Reporting, Financial Fraud Freeze (1930), CCTNS e-FIR portals & Emergency Response Support System.',
    hindiServices: 'ऑनलाइन साइबर अपराध शिकायत, वित्तीय ठगी पर खाता फ्रीज़ (1930), ई-FIR एवं आपातकालीन पुलिस सहायता (112)।',
  },
  {
    id: 'dept-railways',
    ministryOrBody: 'Ministry of Railways, Railway Board & RCT',
    hindiName: 'रेल मंत्रालय, रेलवे बोर्ड एवं रेल दावा अधिकरण (RCT)',
    governingLaw: 'Railways Act 1989 · RCT Act 1987 · RPF Act 1957',
    portalOrHelpline: 'railmadad.indianrailways.gov.in · Helpline 139 · rct.indianrail.gov.in',
    citizenServices: 'In-train security/medical/cleanliness help (139), TDR ticket refunds, lost luggage & ₹8 Lakh accident/untoward incident compensation claims.',
    hindiServices: 'चलती ट्रेन में सुरक्षा/चिकित्सा/सफाई मदद (139), TDR टिकट रिफंड तथा दुर्घटना मुआवजा दावा (RCT)।',
  },
  {
    id: 'dept-morth',
    ministryOrBody: 'Ministry of Road Transport & Highways (MoRTH / Parivahan)',
    hindiName: 'सड़क परिवहन और राजमार्ग मंत्रालय (परिवहन सेवा)',
    governingLaw: 'Motor Vehicles Act 1988 (2019 Amend) · NH Act 1956 · CMVR 1989',
    portalOrHelpline: 'parivahan.gov.in · echallan.parivahan.gov.in · NHAI Helpline 1033',
    citizenServices: 'Sarathi Online DL, Vahan RC/Transfer, mParivahan digital docs, e-Challan verification/payment, FASTag & Highway Emergency 1033.',
    hindiServices: 'सारथी ऑनलाइन DL, वाहन RC ट्रांसफर, mParivahan, ई-चालान निपटारा एवं नेशनल हाईवे हेल्पलाइन 1033।',
  },
  {
    id: 'dept-moca-dgca',
    ministryOrBody: 'Ministry of Civil Aviation & DGCA',
    hindiName: 'नागर विमानन मंत्रालय एवं नागर विमानन महानिदेशालय (DGCA)',
    governingLaw: 'Bharatiya Vayuyan Adhiniyam 2024 · AAI Act 1994 · DGCA CAR',
    portalOrHelpline: 'airsewa.gov.in · dgca.gov.in · DigiYatra',
    citizenServices: 'Flight cancellation/delay/denied boarding compensation, lost baggage complaints & airfare refund enforcement via AirSewa.',
    hindiServices: 'फ्लाइट रद्द/देरी मुआवजा, बैगेज गुम होने और एयर टिकट रिफंड की शिकायत (AirSewa पोर्टल)।',
  },
  {
    id: 'dept-rbi-sebi-irdai',
    ministryOrBody: 'RBI · SEBI · IRDAI · IBBI Financial Regulators',
    hindiName: 'भारतीय रिज़र्व बैंक (RBI), सेबी (SEBI), बीमा नियामक (IRDAI) एवं IBBI',
    governingLaw: 'RBI Act 1934 · SARFAESI 2002 · IBC 2016 · Insurance Act 1938',
    portalOrHelpline: 'cms.rbi.org.in (14448) · scores.sebi.gov.in · bimabharosa.irdai.gov.in',
    citizenServices: 'Banking/UPI grievance redressal (RBI Ombudsman), stock/investor fraud (SEBI SCORES), and rejected health/life insurance claims (Bima Bharosa).',
    hindiServices: 'बैंक व UPI शिकायत (RBI लोकपाल 14448), शेयर निवेशक शिकायत (SEBI SCORES) एवं बीमा क्लेम निवारण (बीमा भरोसा)।',
  },
  {
    id: 'dept-dopt-cic',
    ministryOrBody: 'DoPT · Central Information Commission (CIC) · CPGRAMS',
    hindiName: 'कार्मिक एवं प्रशिक्षण विभाग, केंद्रीय सूचना आयोग (CIC) एवं CPGRAMS',
    governingLaw: 'RTI Act 2005 · Lokpal Act 2013 · CVC Act 2003 · CCS Rules',
    portalOrHelpline: 'rtionline.gov.in · pgportal.gov.in · lokpalonline.gov.in',
    citizenServices: 'Online ₹10 RTI filing & appeals, Central/State department grievance tracking within 21 days (CPGRAMS), and anti-corruption complaints.',
    hindiServices: 'ऑनलाइन ₹10 RTI आवेदन, सरकारी विभागों के विरुद्ध 21-दिवसीय CPGRAMS शिकायत एवं भ्रष्टाचार शिकायत।',
  },
  {
    id: 'dept-consumer-nhrc-ncw',
    ministryOrBody: 'CCPA Consumer Affairs · NHRC · NCW · NCPCR',
    hindiName: 'उपभोक्ता संरक्षण प्राधिकरण, मानवाधिकार आयोग, महिला आयोग एवं बाल आयोग',
    governingLaw: 'CPA 2019 · Protection of Human Rights Act 1993 · JJ/RTE Acts',
    portalOrHelpline: 'Consumer: 1915 · Women NCW: 7827170170 / 181 · Childline: 1098',
    citizenServices: 'Consumer e-Daakhil & misleading ad action, human rights custodial abuse complaints (NHRC), women’s distress help (181/NCW), and child protection (1098).',
    hindiServices: 'उपभोक्ता हेल्पलाइन 1915, राष्ट्रीय मानवाधिकार आयोग, महिला हेल्पलाइन 181/NCW एवं चाइल्डलाइन 1098।',
  },
];

export interface LegalFormTemplate {
  id: string;
  category: string;
  titleEn: string;
  titleHi: string;
  lawSection: string;
  feeAndTimeline: string;
  templateBody: string;
}

export const LEGAL_FORMS_LIBRARY: LegalFormTemplate[] = [
  {
    id: 'form-rti-sec6',
    category: 'Transparency',
    titleEn: 'RTI Application Format (Section 6(1), RTI Act 2005)',
    titleHi: 'सूचना का अधिकार (RTI) आवेदन प्रारूप — धारा 6(1)',
    lawSection: 'Secs. 6(1), 6(2) & 7(1), Right to Information Act, 2005',
    feeAndTimeline: 'Fee: ₹10 (₹0 for BPL) · Reply within 30 Days (48 Hours if Life/Liberty)',
    templateBody: `To,
The Central / State Public Information Officer (CPIO / SPIO),
[Name of Government Department / Office],
[Full Address with PIN Code]

Subject: Application seeking information under Section 6(1) of the Right to Information Act, 2005.

Sir / Madam,
I am a citizen of India and request you to kindly supply certified copies / point-wise information on the following particulars:

1. [Write clear, specific question #1 — e.g., Certified status/action taken report on Representation dated DD/MM/YYYY]
2. [Write specific question #2 — e.g., Name and designation of officer dealing with file No. ___]
3. [Period to which information relates: YYYY to YYYY]

Note under Sec. 6(2): No reason is required to be given for seeking information.
Application Fee: Enclosed IPO / Court Fee Stamp / Online Receipt No. ________ of ₹10/- (or BPL Card copy attached).
If the requested information pertains to another Public Authority, kindly transfer it within 5 days under Section 6(3).

Place: [City]                                      Signature: _______________
Date: [DD/MM/YYYY]                                 Name: [Your Full Name]
                                                   Address & Mobile: [Details]`,
  },
  {
    id: 'form-zero-fir-bnss',
    category: 'Criminal & Police',
    titleEn: 'Written Complaint for FIR / Zero FIR (Section 173, BNSS 2023)',
    titleHi: 'प्रथम सूचना रिपोर्ट (FIR / Zero FIR) दर्ज कराने का प्रार्थना-पत्र (धारा 173 BNSS)',
    lawSection: 'Section 173(1), Bharatiya Nagarik Suraksha Sanhita, 2023',
    feeAndTimeline: 'Fee: completely FREE (Mandatory free copy of FIR under Sec. 173(2) BNSS)',
    templateBody: `सेवा में / To,
थाना प्रभारी अधिकारी (Station House Officer - SHO),
पुलिस थाना / Police Station: [Name of Police Station], [District]

विषय / Subject: भारतीय नागरिक सुरक्षा संहिता (BNSS), 2023 की धारा 173 के अंतर्गत संज्ञेय अपराध की FIR / Zero FIR दर्ज करने हेतु।

महोदय / Respected Sir,
निवेदन है कि मैं [आपका नाम / Your Name], पुत्र/पुत्री श्री [Father's Name], निवासी [Full Address], मोबाइल [Number] निम्नलिखित तथ्य प्रस्तुत करता/करती हूँ:

1. घटना का दिनांक एवं समय (Date & Time of Incident): [DD/MM/YYYY at HH:MM AM/PM]
2. घटना का स्थान (Place of Occurrence): [Exact Location]
3. अभियुक्त का विवरण (Accused Details, if known): [Name / Unknown person description / Vehicle or Mobile No.]
4. घटना का संक्षिप्त विवरण (Chronological Facts): [स्पष्ट लिखें कि क्या हुआ, कौन गवाह था और क्या क्षति/चोरी/चोट पहुँची]

अतः आपसे निवेदन है कि BNSS की धारा 173 के अंतर्गत तुरंत प्रथम सूचना रिपोर्ट (FIR / Zero FIR) पंजीकृत कर मुझे उसकी निःशुल्क प्रति प्रदान करने की कृपा करें।

दिनांक: [DD/MM/YYYY]                              हस्ताक्षर / Signature: _______________
संलग्नक: [ID Proof / Photos / Transaction Screenshot]   नाम: [Your Name]`,
  },
  {
    id: 'form-ni138-notice',
    category: 'Banking & Commercial',
    titleEn: 'Statutory Demand Notice for Cheque Bounce (Section 138, NI Act 1881)',
    titleHi: 'चेक बाउंस (अनादरण) का वैधानिक मांग नोटिस — धारा 138 परक्राम्य लिखत अधिनियम',
    lawSection: 'Section 138 Proviso (b), Negotiable Instruments Act, 1881',
    feeAndTimeline: 'Must be dispatched within 30 DAYS of Bank Return Memo · Gives 15 Days to Pay',
    templateBody: `REGISTERED A.D. / SPEED POST / EMAIL LEGAL NOTICE
Date: [DD/MM/YYYY]

To,
[Name of Drawer / Accused],
[Complete Residential / Business Address]

SUB: STATUTORY DEMAND NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881 FOR DISHONOUR OF CHEQUE NO. [______] FOR ₹[______].

Under instructions from/by [Payee Name], resident of [Address], you are hereby served with the following statutory notice:

1. Towards discharge of your legally enforceable debt/liability of ₹[Amount] arising out of [Invoice / Loan / Agreement details], you issued Cheque No. [______] dated [DD/MM/YYYY] for ₹[Amount] drawn on [Drawer Bank & Branch].
2. The said cheque was presented within its validity period through my bank [Payee Bank & Branch], but was returned dishonoured vide Bank Return Memo dated [DD/MM/YYYY] with endorsement "[Insufficient Funds / Payment Stopped by Drawer / Account Closed]".
3. You are hereby called upon under Section 138(b) of the NI Act, 1881 to pay the cheque amount of ₹[Amount] within FIFTEEN (15) DAYS from the receipt of this notice, failing which criminal prosecution under Section 138 NI Act (punishable up to 2 years imprisonment and/or fine up to twice the cheque amount) plus civil recovery shall be instituted at your risk and cost.

Signature of Payee / Counsel: _______________`,
  },
  {
    id: 'form-consumer-complaint',
    category: 'Consumer & Service',
    titleEn: 'Consumer Complaint Petition Format (Section 35, CPA 2019)',
    titleHi: 'जिला उपभोक्ता विवाद प्रतितोष आयोग में परिवाद प्रारूप (धारा 35 CPA 2019)',
    lawSection: 'Section 35, Consumer Protection Act, 2019 (Limitation: 2 Years under Sec. 69)',
    feeAndTimeline: 'Court Fee: ₹0 up to ₹5 Lakh paid consideration · File online at edaakhil.nic.in',
    templateBody: `BEFORE THE HON'BLE DISTRICT CONSUMER DISPUTES REDRESSAL COMMISSION AT [YOUR RESIDENCE DISTRICT]
Consumer Complaint No. ______ of 2026

[Your Name, Age, Address, Mobile & Email]                        ... Complainant
VERSUS
[Company / Seller / Airline / Bank Name & Registered Address]    ... Opposite Party

COMPLAINT UNDER SECTION 35 OF THE CONSUMER PROTECTION ACT, 2019

1. Proof of Consumer Status & Consideration Paid: Complainant purchased/availed [Product/Service] on [DD/MM/YYYY] vide Tax Invoice / Order ID [______] for ₹[Amount Paid] (within ₹50 Lakh pecuniary jurisdiction & territorial residence jurisdiction of this Hon'ble Commission).
2. Facts Constituting Defect / Deficiency in Service / Unfair Trade Practice: [Describe defect, repeated unresolved complaints, ticket/reference numbers].
3. Cause of Action & Limitation: Arose on [Date], well within 2 years under Section 69.
4. PRAYER: Direct Opposite Party to (a) Refund ₹[Amount] with 12% p.a. interest; (b) Pay ₹[____] towards mental agony and harassment; and (c) Pay ₹[____] towards litigation expenses.

Verification & Affidavit attached.               Signature of Complainant: _______________`,
  },
  {
    id: 'form-cyber-bank-zero-liability',
    category: 'Banking & Cyber',
    titleEn: '3-Day Zero-Liability Unauthorized UPI/Card Fraud Representation to Bank',
    titleHi: 'अनधिकृत UPI/कार्ड साइबर फ्रॉड पर 3-दिवसीय ज़ीरो-लायबिलिटी रिफंड पत्र',
    lawSection: 'RBI Circular DBR.No.Leg.BC.78/09.07.005/2017-18',
    feeAndTimeline: 'Submit within 3 WORKING DAYS of fraud + Attach 1930 Cyber Ack. No.',
    templateBody: `To,
The Branch Manager / Nodal Officer,
[Bank Name & Branch], [City]

Subject: Immediate Dispute & Shadow Reversal Claim for Unauthorized Electronic Transaction(s) under RBI Zero-Liability Circular (Reported within 3 Working Days).

Dear Sir / Madam,
1. I hold Account No. [__________] with your branch. On [DD/MM/YYYY at HH:MM], unauthorized debit transaction(s) totalling ₹[Amount] vide UTR/Ref No. [__________] occurred without my authorization due to third-party cyber fraud.
2. I have immediately blocked my card/UPI, dialled National Helpline 1930 (Cybercrime Ack. No. [__________]), and am notifying the bank within 3 working days.
3. In terms of RBI Circular DBR.No.Leg.BC.78/09.07.005/2017-18 (Para 6 — Zero Liability of a Customer), kindly credit shadow reversal of ₹[Amount] into my account within 10 working days without loss of interest.

Date: [DD/MM/YYYY]                               Signature: _______________
Account Holder Name & Mobile: [__________]`,
  },
];

export interface GovRuleNotificationItem {
  id: string;
  titleEn: string;
  titleHi: string;
  category: 'Central Act' | 'Rules' | 'Regulations' | 'Departmental Notification' | 'Repealed / Replaced';
  year: string;
  department: string;
  summaryEn: string;
  summaryHi: string;
}

export const GOV_RULES_NOTIFICATIONS: GovRuleNotificationItem[] = [
  {
    id: 'notif-crim-july2024',
    titleEn: 'Enforcement of BNS, BNSS & BSA (Three New Criminal Laws)',
    titleHi: 'BNS, BNSS एवं BSA तीनों नई आपराधिक संहिताओं का प्रवर्तन',
    category: 'Departmental Notification',
    year: '1 July 2024',
    department: 'Ministry of Home Affairs (S.O. 848(E)–850(E))',
    summaryEn: 'Brought Bharatiya Nyaya Sanhita, Bharatiya Nagarik Suraksha Sanhita, and Bharatiya Sakshya Adhiniyam into force nationwide w.e.f. 01.07.2024 (prospective for offences committed on/after 1 July 2024; IPC/CrPC govern prior pending cases).',
    summaryHi: '1 जुलाई 2024 से देशभर में BNS, BNSS और BSA लागू; इस तिथि से पूर्व के अपराधों पर पुरानी IPC/CrPC लागू रहती है।',
  },
  {
    id: 'notif-vayuyan-2024',
    titleEn: 'Bharatiya Vayuyan Adhiniyam, 2024 vs. Aircraft Act, 1934',
    titleHi: 'भारतीय वायुयान अधिनियम, 2024 (विमान अधिनियम, 1934 निरस्त)',
    category: 'Repealed / Replaced',
    year: 'Dec 2024',
    department: 'Ministry of Civil Aviation',
    summaryEn: 'Repealed colonial Aircraft Act, 1934 and enacted Act No. 16 of 2024 giving statutory footing to DGCA, BCAS, and AAIB while promoting domestic aircraft design & manufacturing.',
    summaryHi: '90 वर्ष पुराने विमान अधिनियम 1934 को निरस्त कर नया भारतीय वायुयान अधिनियम 2024 लागू किया गया।',
  },
  {
    id: 'notif-cpa-jurisdiction-2021',
    titleEn: 'Consumer Protection (Jurisdiction of District, State & National Commission) Rules, 2021',
    titleHi: 'उपभोक्ता संरक्षण (आर्थिक क्षेत्राधिकार संशोधन) नियम, 2021',
    category: 'Rules',
    year: '30 Dec 2021',
    department: 'Ministry of Consumer Affairs',
    summaryEn: 'Revised pecuniary limits based on consideration actually paid: District Commission up to ₹50 Lakh; State Commission >₹50 Lakh to ₹2 Crore; National Commission >₹2 Crore.',
    summaryHi: 'वास्तविक भुगतान राशि के आधार पर नया क्षेत्राधिकार: जिला आयोग ₹50 लाख तक, राज्य आयोग ₹50 लाख–₹2 करोड़, राष्ट्रीय आयोग ₹2 करोड़ से अधिक।',
  },
  {
    id: 'notif-cmvr-139',
    titleEn: 'Central Motor Vehicles (Amendment) Rules — Rule 139 Electronic Documents',
    titleHi: 'केंद्रीय मोटर वाहन नियम 139 — डिजिलॉकर एवं mParivahan मान्यता',
    category: 'Rules',
    year: 'Nov 2018',
    department: 'MoRTH (Parivahan)',
    summaryEn: 'Mandates all enforcement agencies to accept Driving Licence, RC, Insurance & PUC presented electronically on DigiLocker or mParivahan on par with original physical certificates.',
    summaryHi: 'डिजिलॉकर व mParivahan में डिजिटल DL, RC, बीमा व PUC दिखाने पर मूल कागज़ साथ रखना अनिवार्य नहीं।',
  },
  {
    id: 'notif-public-exams-2024',
    titleEn: 'Public Examinations (Prevention of Unfair Means) Act, 2024',
    titleHi: 'लोक परीक्षा (अनुचित साधनों का निवारण) अधिनियम, 2024',
    category: 'Central Act',
    year: 'June 2024',
    department: 'DoPT / Ministry of Education / Railways RRB / UPSC / SSC',
    summaryEn: 'Penalizes organized paper leaks, solver gangs, and exam tampering across UPSC, SSC, Railway (RRB), Banking, NEET/JEE/CUET with 3–10 years imprisonment and minimum ₹1 Crore fine on organized gangs (bona fide candidates protected from criminalization).',
    summaryHi: 'UPSC, SSC, रेलवे (RRB), बैंकिंग व NTA परीक्षाओं में संगठित पेपर लीक व सॉल्वर गैंग पर 3 से 10 वर्ष जेल और ₹1 करोड़ जुर्माना।',
  },
  {
    id: 'notif-dark-patterns-2023',
    titleEn: 'Guidelines for Prevention and Regulation of Dark Patterns, 2023',
    titleHi: 'ई-कॉमर्स डार्क पैटर्न निवारण एवं विनियमन दिशानिर्देश, 2023',
    category: 'Regulations',
    year: '30 Nov 2023',
    department: 'CCPA (Central Consumer Protection Authority)',
    summaryEn: 'Prohibits 13 deceptive online UI practices (basket sneaking, drip pricing, confirm shaming, forced action, subscription traps, disguised ads) as Unfair Trade Practices under CPA 2019.',
    summaryHi: 'ऑनलाइन ऐप्स/वेबसाइटों पर छिपे शुल्क (Drip Pricing), झूठी अर्जेंसी व सब्सक्रिप्शन ट्रैप जैसे 13 डार्क पैटर्न अवैध घोषित।',
  },
  {
    id: 'notif-sec66a-repealed',
    titleEn: 'IT Act Section 66A (Struck Down) & IPC Sec. 124A Sedition (Replaced)',
    titleHi: 'आईटी एक्ट धारा 66A (असंवैधानिक/निरस्त) एवं राजद्रोह धारा 124A प्रतिस्थापन',
    category: 'Repealed / Replaced',
    year: '2015 / 2024',
    department: 'Supreme Court / MHA Compliance Advisories',
    summaryEn: 'Sec. 66A IT Act struck down in Shreya Singhal (2015) — MHA advisories strictly forbid police from registering FIRs under 66A; colonial Sec. 124A IPC repealed with IPC and replaced by sovereignty offence Sec. 152 BNS.',
    summaryHi: 'धारा 66A IT एक्ट पूर्णतः निरस्त है जिस पर कोई FIR दर्ज नहीं हो सकती; पुरानी धारा 124A IPC के स्थान पर देश की संप्रभुता से जुड़ी धारा 152 BNS लागू है।',
  },
];

export interface StateLawProfile {
  stateCode: string;
  /** 'state' = one of the 28 States, 'ut' = one of the 8 Union Territories */
  kind: 'state' | 'ut';
  capital: string;
  stateNameEn: string;
  stateNameHi: string;
  highCourt: string;
  landAndRevenueLaw: string;
  rentAndUrbanLaw: string;
  citizenServiceGuaranteeLaw: string;
  specialStateActs: string[];
  hindiSummary: string;
}

const STATE_LAWS_CORE: StateLawProfile[] = [
  {
    stateCode: 'UP',
    kind: 'state',
    capital: 'Lucknow',
    stateNameEn: 'Uttar Pradesh',
    stateNameHi: 'उत्तर प्रदेश',
    highCourt: 'Allahabad High Court (Prayagraj + Lucknow Bench)',
    landAndRevenueLaw: 'Uttar Pradesh Revenue Code, 2006 (Replaced UPZA & LR Act 1950 — Khatauni, Chakbandi, Sec. 80 non-agri declaration & SC/ST land transfer safeguards)',
    rentAndUrbanLaw: 'UP Regulation of Urban Premises Tenancy Act, 2021 (Rent Authority registration & fast-track Rent Tribunals) · UP Apartment Act, 2010',
    citizenServiceGuaranteeLaw: 'UP Janhit Guarantee Adhiniyam, 2011 (Time-bound caste/income/domicile/revenue certificates via e-District & IGRS Jansunwai 1076)',
    specialStateActs: [
      'UP Gangsters and Anti-Social Activities (Prevention) Act, 1986',
      'UP Recovery of Damages to Public and Private Property Act, 2020',
      'UP Prohibition of Unlawful Conversion of Religion Act, 2021',
      'UP Public Examinations (Prevention of Unfair Means) Act, 2024',
    ],
    hindiSummary: 'उत्तर प्रदेश राजस्व संहिता 2006 (खतौनी/दाखिल-खारिज), यूपी नगरीय किरायेदारी अधिनियम 2021, जनहित गारंटी अधिनियम 2011 एवं IGRS जनसुनवाई हेल्पलाइन 1076।',
  },
  {
    stateCode: 'MH',
    kind: 'state',
    capital: 'Mumbai',
    stateNameEn: 'Maharashtra',
    stateNameHi: 'महाराष्ट्र',
    highCourt: 'Bombay High Court (Mumbai + Nagpur, Aurangabad & Goa Benches)',
    landAndRevenueLaw: 'Maharashtra Land Revenue Code, 1966 (7/12 Saat-Bara Extract, Ferfar mutation & Collector NA permissions)',
    rentAndUrbanLaw: 'Maharashtra Rent Control Act, 1999 · Maharashtra Ownership Flats Act (MOFA), 1963 & MahaRERA (India’s largest RERA authority)',
    citizenServiceGuaranteeLaw: 'Maharashtra Right to Public Services Act, 2015 (Aaple Sarkar time-bound citizen services)',
    specialStateActs: [
      'Maharashtra Control of Organised Crime Act (MCOCA), 1999',
      'Maharashtra Police Act, 1951 & Maharashtra Co-operative Societies Act, 1960',
    ],
    hindiSummary: 'महाराष्ट्र भू-राजस्व संहिता 1966 (7/12 सात-बारा उतारा), महाराष्ट्र किराया नियंत्रण अधिनियम 1999, MahaRERA, आपले सरकार लोकसेवा हक अधिनियम 2015 एवं MCOCA 1999।',
  },
  {
    stateCode: 'DL',
    kind: 'ut',
    capital: 'New Delhi',
    stateNameEn: 'Delhi (NCT)',
    stateNameHi: 'राष्ट्रीय राजधानी क्षेत्र दिल्ली',
    highCourt: 'High Court of Delhi (New Delhi)',
    landAndRevenueLaw: 'Delhi Land Reforms Act, 1954 & DDA (Delhi Development Act, 1957 — Master Plan & urbanized villages)',
    rentAndUrbanLaw: 'Delhi Rent Control Act, 1958 (Protected tenancies where rent ≤ ₹3,500/month vs. TPA tenancies above ₹3,500)',
    citizenServiceGuaranteeLaw: 'Delhi (Right of Citizen to Time Bound Delivery of Services) Act, 2011 (e-District Delhi)',
    specialStateActs: [
      'Constitution Article 239AA (Special Constitutional Status of NCT Delhi)',
      'Delhi Police Act, 1978 & Delhi Municipal Corporation Act, 1957',
    ],
    hindiSummary: 'अनुच्छेद 239AA विशेष संवैधानिक दर्जा, दिल्ली किराया नियंत्रण अधिनियम 1958 (₹3,500 किराया सीमा), DDA अधिनियम 1957 एवं समयबद्ध नागरिक सेवा अधिनियम 2011।',
  },
  {
    stateCode: 'BR',
    kind: 'state',
    capital: 'Patna',
    stateNameEn: 'Bihar',
    stateNameHi: 'बिहार',
    highCourt: 'Patna High Court',
    landAndRevenueLaw: 'Bihar Land Mutation Act, 2011 · Bihar Special Survey and Settlement Act, 2011 & Bihar Land Disputes Resolution Act, 2009',
    rentAndUrbanLaw: 'Bihar Buildings (Lease, Rent and Eviction) Control Act, 1982',
    citizenServiceGuaranteeLaw: 'Bihar Right to Public Services Act, 2011 (RTPS) & Bihar Right to Public Grievance Redressal Act, 2015 (Lok Shikayat)',
    specialStateActs: [
      'Bihar Prohibition and Excise Act, 2016 (Complete liquor prohibition framework)',
      'Bihar Panchayat Raj Act, 2006 (50% reservation for women in PRIs)',
    ],
    hindiSummary: 'बिहार भूमि दाखिल-खारिज अधिनियम 2011, बिहार लोक सेवाओं का अधिकार (RTPS 2011), लोक शिकायत निवारण अधिनियम 2015 एवं बिहार मद्यनिषेध अधिनियम 2016।',
  },
  {
    stateCode: 'RJ',
    kind: 'state',
    capital: 'Jaipur',
    stateNameEn: 'Rajasthan',
    stateNameHi: 'राजस्थान',
    highCourt: 'Rajasthan High Court (Jodhpur Principal Seat + Jaipur Bench)',
    landAndRevenueLaw: 'Rajasthan Tenancy Act, 1955 & Rajasthan Land Revenue Act, 1956 (Jamabandi / Apna Khata)',
    rentAndUrbanLaw: 'Rajasthan Rent Control Act, 2001 (Rent Tribunals & Appellate Rent Tribunals)',
    citizenServiceGuaranteeLaw: 'Rajasthan Guaranteed Delivery of Public Services Act, 2011 & Right to Hearing Act, 2012 (Sampark 181)',
    specialStateActs: [
      'Rajasthan Right to Health Care Act, 2022',
      'Rajasthan Platform Based Gig Workers (Registration and Welfare) Act, 2023',
    ],
    hindiSummary: 'राजस्थान काश्तकारी अधिनियम 1955, किराया नियंत्रण अधिनियम 2001, सुनवाई का अधिकार अधिनियम 2012 तथा गिग वर्कर्स कल्याण अधिनियम 2023।',
  },
  {
    stateCode: 'MP',
    kind: 'state',
    capital: 'Bhopal',
    stateNameEn: 'Madhya Pradesh',
    stateNameHi: 'मध्य प्रदेश',
    highCourt: 'Madhya Pradesh High Court (Jabalpur + Indore & Gwalior Benches)',
    landAndRevenueLaw: 'Madhya Pradesh Land Revenue Code (MPLRC), 1959 (Khasra/B1, Bhulekh & diversion rules)',
    rentAndUrbanLaw: 'MP Accommodation Control Act, 1961',
    citizenServiceGuaranteeLaw: 'MP Lok Sewaon Ke Pradan Ki Guarantee Adhiniyam, 2010 (India’s FIRST Right to Public Services Act! + CM Helpline 181)',
    specialStateActs: [
      'MP Panchayats (Extension to Scheduled Areas — PESA) Rules, 2022',
      'MP Rajya Suraksha Adhiniyam, 1990',
    ],
    hindiSummary: 'मध्य प्रदेश भू-राजस्व संहिता 1959, भारत का प्रथम लोक सेवा गारंटी अधिनियम 2010 (CM हेल्पलाइन 181) एवं आवास नियंत्रण अधिनियम 1961।',
  },
  {
    stateCode: 'KA',
    kind: 'state',
    capital: 'Bengaluru',
    stateNameEn: 'Karnataka',
    stateNameHi: 'कर्नाटक',
    highCourt: 'High Court of Karnataka (Bengaluru + Dharwad & Kalaburagi Benches)',
    landAndRevenueLaw: 'Karnataka Land Revenue Act, 1964 & Karnataka Land Reforms Act, 1961 (Bhoomi RTC Pahani)',
    rentAndUrbanLaw: 'Karnataka Rent Act, 1999 & Karnataka Apartment Ownership Act, 1972',
    citizenServiceGuaranteeLaw: 'Karnataka Sakala Services Act, 2011 (Time-bound citizen service guarantee)',
    specialStateActs: [
      'Karnataka Control of Organised Crimes Act (KCOCA), 2000',
      'Karnataka Shops and Commercial Establishments Act, 1961 (IT/startup labour compliance)',
    ],
    hindiSummary: 'कर्नाटक भू-राजस्व अधिनियम 1964 (भूमि RTC), कर्नाटक किराया अधिनियम 1999 एवं सकला (Sakala) नागरिक सेवा गारंटी अधिनियम 2011।',
  },
  {
    stateCode: 'TN',
    kind: 'state',
    capital: 'Chennai',
    stateNameEn: 'Tamil Nadu',
    stateNameHi: 'तमिलनाडु',
    highCourt: 'Madras High Court (Chennai + Madurai Bench)',
    landAndRevenueLaw: 'Tamil Nadu Patta Pass Book Act, 1983 & TN Estates Land Laws (Patta / Chitta online)',
    rentAndUrbanLaw: 'TN Regulation of Rights and Responsibilities of Landlords and Tenants Act, 2017 (Mandatory written tenancy registration)',
    citizenServiceGuaranteeLaw: 'e-Sevai Tamil Nadu Citizen Charter & Mudhalvarin Mugavari Grievance System',
    specialStateActs: [
      'TN Protection of Interests of Depositors (in Financial Establishments) Act, 1997',
      'TN Prohibition of Harassment of Woman Act, 1998',
    ],
    hindiSummary: 'तमिलनाडु पट्टा पासबुक अधिनियम 1983, नया मकान-मालिक एवं किरायेदार विनियमन अधिनियम 2017 तथा जमाकर्ता हित संरक्षण अधिनियम 1997।',
  },
];

/** All 28 States + 8 Union Territories, sorted (States first, then UTs, alphabetically). */
export const STATE_LAWS_EXPLORER: StateLawProfile[] = [...STATE_LAWS_CORE, ...STATE_LAWS_EXTENDED].sort(
  (a, b) => (a.kind === b.kind ? a.stateNameEn.localeCompare(b.stateNameEn) : a.kind === 'state' ? -1 : 1)
);

/** 13 Citizen Rights cards covering all 12 modules, each with official sources. */
export const CITIZEN_RIGHTS_CHARTER: CitizenRightCard[] = [
  ...CITIZEN_RIGHTS_CORE.map((c) => ({ ...c, ...CORE_RIGHTS_ENRICHMENT[c.id] })),
  ...CITIZEN_RIGHTS_EXTENDED,
];

const CORE_DEPARTMENT_WEBSITES: Record<string, string> = {
  'dept-molj': 'https://lawmin.gov.in/',
  'dept-mha-cyber': 'https://cybercrime.gov.in/',
  'dept-railways': 'https://indianrailways.gov.in/',
  'dept-morth': 'https://parivahan.gov.in/',
  'dept-moca-dgca': 'https://www.civilaviation.gov.in/',
  'dept-rbi-sebi-irdai': 'https://www.rbi.org.in/',
  'dept-dopt-cic': 'https://pgportal.gov.in/',
  'dept-consumer-nhrc-ncw': 'https://consumeraffairs.nic.in/',
};

/** 25 Ministries, Regulators & Constitutional bodies. */
export const DEPARTMENT_DIRECTORY: DepartmentDirectoryItem[] = [
  ...DEPARTMENT_DIRECTORY_CORE.map((d) => ({ ...d, website: d.website ?? CORE_DEPARTMENT_WEBSITES[d.id] })),
  ...DEPARTMENT_DIRECTORY_EXTENDED,
];
