/**
 * VidhiDraft — Verified Law Reference Library.
 *
 * Every legal provision that the Drafting Studio inserts into a document comes ONLY from
 * this curated list, together with an official Government source. The Review engine
 * (draftVerifier.ts) flags any section number in a draft that is NOT found here, so the
 * assistant never silently "invents" provisions.
 *
 * Always confirm the current text (including amendments) on India Code before filing.
 */

export interface LawRef {
  key: string;
  act: string;
  actHi: string;
  /** Short act keyword used by the verifier to match references in free text. */
  actAliases: string[];
  provision: string;
  /** Section / Article / Order number as written (e.g. '138', '173(4)', 'VII Rule 1'). */
  number: string;
  en: string;
  hi: string;
  sourceUrl: string;
  sourceLabel: string;
}

const IC = (q: string) => `https://www.indiacode.nic.in/simple-search?query=${encodeURIComponent(q)}`;

function ref(
  key: string,
  act: string,
  actHi: string,
  actAliases: string[],
  provision: string,
  number: string,
  en: string,
  hi: string,
  sourceUrl?: string,
  sourceLabel?: string
): LawRef {
  return {
    key,
    act,
    actHi,
    actAliases,
    provision,
    number,
    en,
    hi,
    sourceUrl: sourceUrl ?? IC(act.replace(/,.*$/, '')),
    sourceLabel: sourceLabel ?? 'India Code (Legislative Dept.)',
  };
}

const CONST = ['Constitution', 'Article', 'Art.', 'संविधान', 'अनुच्छेद'];
const CPC = ['CPC', 'Code of Civil Procedure', 'सिविल प्रक्रिया संहिता', 'Order', 'आदेश'];
const BNSS = ['BNSS', 'Bharatiya Nagarik Suraksha Sanhita', 'भारतीय नागरिक सुरक्षा संहिता', 'बीएनएसएस'];
const BNS = ['BNS', 'Bharatiya Nyaya Sanhita', 'भारतीय न्याय संहिता', 'बीएनएस'];
const NI = ['NI Act', 'Negotiable Instruments', 'परक्राम्य लिखत'];
const ICA = ['Contract Act', 'संविदा अधिनियम'];
const TPA = ['Transfer of Property', 'TPA', 'संपत्ति अंतरण'];
const CGST = ['CGST', 'GST', 'Central Goods and Services Tax', 'केंद्रीय माल एवं सेवा कर'];
const ITA = ['Income-tax Act', 'Income Tax Act', 'आयकर अधिनियम'];
const HMA = ['Hindu Marriage Act', 'HMA', 'हिंदू विवाह अधिनियम'];

export const LAW_REFS: LawRef[] = [
  // ── Constitution ──
  ref('const-14', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '14', 'Equality before law and equal protection of laws.', 'विधि के समक्ष समता एवं विधियों का समान संरक्षण।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-21', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '21', 'Protection of life and personal liberty.', 'प्राण एवं दैहिक स्वतंत्रता का संरक्षण।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-32', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '32', 'Right to move the Supreme Court for enforcement of Fundamental Rights.', 'मौलिक अधिकारों के प्रवर्तन हेतु सर्वोच्च न्यायालय जाने का अधिकार।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-136', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '136', 'Special leave to appeal by the Supreme Court.', 'सर्वोच्च न्यायालय द्वारा अपील हेतु विशेष अनुमति।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-137', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '137', 'Review of judgments or orders by the Supreme Court.', 'सर्वोच्च न्यायालय द्वारा निर्णयों या आदेशों का पुनर्विलोकन।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-226', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '226', 'Power of High Courts to issue writs.', 'उच्च न्यायालयों की रिट जारी करने की शक्ति।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),
  ref('const-300a', 'Constitution of India', 'भारत का संविधान', CONST, 'Article', '300A', 'No person shall be deprived of property save by authority of law.', 'विधि के प्राधिकार के बिना किसी व्यक्ति को संपत्ति से वंचित नहीं किया जाएगा।', 'https://legislative.gov.in/constitution-of-india/', 'Legislative Department — Constitution of India'),

  // ── CPC 1908 ──
  ref('cpc-o7r1', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'VII Rule 1', 'Particulars to be contained in a plaint.', 'वादपत्र में दिए जाने वाले विवरण।'),
  ref('cpc-o8r1', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'VIII Rule 1', 'Written statement within 30 days of summons (extendable up to 90 days; 120 days in commercial suits).', 'समन से 30 दिन में लिखित कथन (90 दिन तक विस्तार; वाणिज्यिक वाद में 120 दिन)।'),
  ref('cpc-o3r4', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'III Rule 4', 'Appointment of pleader (Vakalatnama).', 'प्लीडर की नियुक्ति (वकालतनामा)।'),
  ref('cpc-o17r1', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'XVII Rule 1', 'Adjournment for sufficient cause — not more than three times to a party.', 'पर्याप्त कारण से स्थगन — एक पक्ष को तीन बार से अधिक नहीं।'),
  ref('cpc-o19', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'XIX', 'Affidavits — power to order proof by affidavit; matters to which affidavits are confined.', 'शपथपत्र — शपथपत्र द्वारा सबूत; शपथपत्र की विषय-वस्तु।'),
  ref('cpc-o37', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'XXXVII', 'Summary procedure for suits on negotiable instruments / written contracts.', 'परक्राम्य लिखत / लिखित संविदा पर संक्षिप्त प्रक्रिया वाद।'),
  ref('cpc-80', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Section', '80', 'Two months’ notice before suing the Government or a public officer.', 'सरकार या लोक अधिकारी के विरुद्ध वाद से पूर्व दो माह का नोटिस।'),
  ref('cpc-96', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Section', '96', 'Appeal from original decree.', 'मूल डिक्री से अपील।'),
  ref('cpc-114', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Section', '114', 'Review (read with Order XLVII).', 'पुनर्विलोकन (आदेश XLVII के साथ)।'),
  ref('cpc-115', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Section', '115', 'Revision by the High Court.', 'उच्च न्यायालय द्वारा पुनरीक्षण।'),
  ref('cpc-148a', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Section', '148A', 'Right to lodge a caveat (valid for 90 days).', 'कैविएट दाखिल करने का अधिकार (90 दिन तक वैध)।'),
  ref('lim-3', 'Limitation Act, 1963', 'परिसीमा अधिनियम, 1963', ['Limitation Act', 'परिसीमा'], 'Section', '3', 'Bar of limitation — suits, appeals and applications must be filed within the prescribed period.', 'परिसीमा का वर्जन — निर्धारित अवधि में वाद/अपील/आवेदन दाखिल करना आवश्यक।'),
  ref('lim-5', 'Limitation Act, 1963', 'परिसीमा अधिनियम, 1963', ['Limitation Act', 'परिसीमा'], 'Section', '5', 'Extension of prescribed period (condonation of delay) on sufficient cause.', 'पर्याप्त कारण पर विलंब माफी।'),
  ref('sra-10', 'Specific Relief Act, 1963', 'विनिर्दिष्ट अनुतोष अधिनियम, 1963', ['Specific Relief', 'विनिर्दिष्ट अनुतोष'], 'Section', '10', 'Specific performance of contracts (as amended in 2018).', 'संविदाओं का विनिर्दिष्ट पालन (2018 संशोधन सहित)।'),

  // ── BNSS 2023 ──
  ref('bnss-173', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '173', 'Information in cognizable cases — FIR, Zero FIR and e-FIR.', 'संज्ञेय मामलों में सूचना — FIR, ज़ीरो FIR एवं ई-FIR।'),
  ref('bnss-173-4', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '173(4)', 'If the officer in charge refuses to record an FIR, the information may be sent to the Superintendent of Police.', 'थाना प्रभारी द्वारा FIR दर्ज न करने पर सूचना पुलिस अधीक्षक को भेजी जा सकती है।'),
  ref('bnss-175-3', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '175(3)', 'Magistrate may order investigation (earlier CrPC Sec. 156(3)).', 'मजिस्ट्रेट द्वारा अन्वेषण का आदेश (पूर्व CrPC धारा 156(3))।'),
  ref('bnss-223', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '223', 'Examination of complainant on a private complaint to the Magistrate.', 'मजिस्ट्रेट को परिवाद पर परिवादी की परीक्षा।'),
  ref('bnss-250', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '250', 'Discharge in a Sessions case (earlier CrPC Sec. 227).', 'सत्र मामले में उन्मोचन (पूर्व CrPC धारा 227)।'),
  ref('bnss-262', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '262', 'Discharge in a warrant case instituted on police report (earlier CrPC Sec. 239).', 'पुलिस रिपोर्ट पर वारंट मामले में उन्मोचन (पूर्व CrPC धारा 239)।'),
  ref('bnss-346', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '346', 'Power to postpone or adjourn proceedings (earlier CrPC Sec. 309).', 'कार्यवाही स्थगित करने की शक्ति (पूर्व CrPC धारा 309)।'),
  ref('bnss-415', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '415', 'Appeals from convictions (earlier CrPC Sec. 374).', 'दोषसिद्धि से अपील (पूर्व CrPC धारा 374)।'),
  ref('bnss-438', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '438', 'Calling for records to exercise powers of revision (earlier CrPC Sec. 397).', 'पुनरीक्षण हेतु अभिलेख मंगाना (पूर्व CrPC धारा 397)।'),
  ref('bnss-480', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '480', 'Bail in non-bailable offences (earlier CrPC Sec. 437).', 'अजमानतीय अपराधों में जमानत (पूर्व CrPC धारा 437)।'),
  ref('bnss-482', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '482', 'Direction for grant of bail to person apprehending arrest — anticipatory bail (earlier CrPC Sec. 438).', 'गिरफ्तारी की आशंका पर अग्रिम जमानत (पूर्व CrPC धारा 438)।'),
  ref('bnss-483', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '483', 'Special powers of High Court / Court of Session regarding bail (earlier CrPC Sec. 439).', 'जमानत संबंधी उच्च न्यायालय / सत्र न्यायालय की विशेष शक्तियाँ (पूर्व CrPC धारा 439)।'),
  ref('bnss-144', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '144', 'Order for maintenance of wives, children and parents (earlier CrPC Sec. 125).', 'पत्नी, संतान एवं माता-पिता के भरण-पोषण का आदेश (पूर्व CrPC धारा 125)।'),
  ref('bnss-528', 'Bharatiya Nagarik Suraksha Sanhita, 2023', 'भारतीय नागरिक सुरक्षा संहिता, 2023', BNSS, 'Section', '528', 'Saving of inherent powers of the High Court (earlier CrPC Sec. 482).', 'उच्च न्यायालय की अंतर्निहित शक्तियाँ (पूर्व CrPC धारा 482)।'),

  // ── BNS 2023 ──
  ref('bns-356', 'Bharatiya Nyaya Sanhita, 2023', 'भारतीय न्याय संहिता, 2023', BNS, 'Section', '356', 'Defamation (earlier IPC Secs. 499–500).', 'मानहानि (पूर्व IPC धारा 499–500)।'),
  ref('bns-318', 'Bharatiya Nyaya Sanhita, 2023', 'भारतीय न्याय संहिता, 2023', BNS, 'Section', '318', 'Cheating (earlier IPC Sec. 420).', 'छल (पूर्व IPC धारा 420)।'),
  ref('bns-316', 'Bharatiya Nyaya Sanhita, 2023', 'भारतीय न्याय संहिता, 2023', BNS, 'Section', '316', 'Criminal breach of trust (earlier IPC Secs. 405–409).', 'आपराधिक न्यासभंग (पूर्व IPC धारा 405–409)।'),
  ref('bns-85', 'Bharatiya Nyaya Sanhita, 2023', 'भारतीय न्याय संहिता, 2023', BNS, 'Section', '85', 'Cruelty by husband or his relatives (earlier IPC Sec. 498A).', 'पति या नातेदारों द्वारा क्रूरता (पूर्व IPC धारा 498A)।'),
  ref('bsa-63', 'Bharatiya Sakshya Adhiniyam, 2023', 'भारतीय साक्ष्य अधिनियम, 2023', ['BSA', 'Bharatiya Sakshya', 'भारतीय साक्ष्य'], 'Section', '63', 'Admissibility of electronic records & certificate (earlier Evidence Act Sec. 65B).', 'इलेक्ट्रॉनिक अभिलेख की ग्राह्यता एवं प्रमाणपत्र (पूर्व साक्ष्य अधिनियम धारा 65B)।'),

  // ── Contracts & Commercial ──
  ref('ica-10', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '10', 'What agreements are contracts — free consent, lawful consideration and object.', 'कौन से करार संविदा हैं — स्वतंत्र सम्मति, विधिपूर्ण प्रतिफल एवं उद्देश्य।'),
  ref('ica-27', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '27', 'Agreement in restraint of trade is void (post-employment non-competes are generally unenforceable).', 'व्यापार अवरोधक करार शून्य (रोजगार-पश्चात नॉन-कम्पीट सामान्यतः अप्रवर्तनीय)।'),
  ref('ica-73', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '73', 'Compensation for loss or damage caused by breach of contract.', 'संविदा भंग से हुई हानि का प्रतिकर।'),
  ref('ica-74', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '74', 'Compensation where a sum is named in the contract (liquidated damages / penalty).', 'संविदा में नामित राशि पर प्रतिकर (परिनिर्धारित नुकसानी / शास्ति)।'),
  ref('ni-138', 'Negotiable Instruments Act, 1881', 'परक्राम्य लिखत अधिनियम, 1881', NI, 'Section', '138', 'Dishonour of cheque for insufficiency of funds — demand notice within 30 days of return memo; 15 days to pay.', 'अपर्याप्त निधि पर चेक अनादरण — रिटर्न मेमो से 30 दिन में नोटिस; भुगतान हेतु 15 दिन।'),
  ref('ni-142', 'Negotiable Instruments Act, 1881', 'परक्राम्य लिखत अधिनियम, 1881', NI, 'Section', '142', 'Cognizance — complaint within one month of the cause of action.', 'संज्ञान — वाद कारण से एक माह में परिवाद।'),
  ref('ni-143a', 'Negotiable Instruments Act, 1881', 'परक्राम्य लिखत अधिनियम, 1881', NI, 'Section', '143A', 'Interim compensation up to 20% of the cheque amount.', 'चेक राशि के 20% तक अंतरिम प्रतिकर।'),
  ref('ipa-58', 'Indian Partnership Act, 1932', 'भारतीय भागीदारी अधिनियम, 1932', ['Partnership Act', 'भागीदारी अधिनियम'], 'Section', '58', 'Application for registration of a firm with the Registrar of Firms.', 'फर्म रजिस्ट्रार के पास फर्म के पंजीकरण हेतु आवेदन।'),
  ref('ipa-69', 'Indian Partnership Act, 1932', 'भारतीय भागीदारी अधिनियम, 1932', ['Partnership Act', 'भागीदारी अधिनियम'], 'Section', '69', 'Effect of non-registration — unregistered firm cannot sue third parties on contracts.', 'अपंजीकरण का प्रभाव — अपंजीकृत फर्म तृतीय पक्ष पर संविदा आधारित वाद नहीं ला सकती।'),
  ref('ca-179', 'Companies Act, 2013', 'कंपनी अधिनियम, 2013', ['Companies Act', 'कंपनी अधिनियम'], 'Section', '179', 'Powers of the Board — exercised by resolutions at Board meetings.', 'बोर्ड की शक्तियाँ — बोर्ड बैठक में संकल्प द्वारा।', 'https://www.mca.gov.in/', 'Ministry of Corporate Affairs'),
  ref('ca-118', 'Companies Act, 2013', 'कंपनी अधिनियम, 2013', ['Companies Act', 'कंपनी अधिनियम'], 'Section', '118', 'Minutes of proceedings of meetings.', 'बैठकों की कार्यवाही का कार्यवृत्त।', 'https://www.mca.gov.in/', 'Ministry of Corporate Affairs'),
  ref('aca-7', 'Arbitration and Conciliation Act, 1996', 'माध्यस्थम् और सुलह अधिनियम, 1996', ['Arbitration', 'माध्यस्थम्'], 'Section', '7', 'Arbitration agreement — must be in writing.', 'माध्यस्थम् करार — लिखित होना आवश्यक।'),
  ref('ibc-8', 'Insolvency and Bankruptcy Code, 2016', 'दिवाला और शोधन अक्षमता संहिता, 2016', ['IBC', 'Insolvency and Bankruptcy', 'दिवाला'], 'Section', '8', 'Demand notice by an operational creditor (Form 3/4).', 'परिचालन लेनदार द्वारा मांग नोटिस (प्रपत्र 3/4)।', 'https://ibbi.gov.in/', 'IBBI'),
  ref('ibc-9', 'Insolvency and Bankruptcy Code, 2016', 'दिवाला और शोधन अक्षमता संहिता, 2016', ['IBC', 'Insolvency and Bankruptcy', 'दिवाला'], 'Section', '9', 'Application by operational creditor before NCLT (default ≥ ₹1 crore threshold).', 'NCLT के समक्ष परिचालन लेनदार का आवेदन (₹1 करोड़ चूक सीमा)।', 'https://ibbi.gov.in/', 'IBBI'),
  ref('rdb-19', 'Recovery of Debts and Bankruptcy Act, 1993', 'ऋण वसूली और दिवाला अधिनियम, 1993', ['RDB Act', 'Recovery of Debts'], 'Section', '19', 'Application to the Debts Recovery Tribunal by banks / financial institutions.', 'बैंकों/वित्तीय संस्थाओं द्वारा ऋण वसूली अधिकरण में आवेदन।', 'https://drt.gov.in/', 'Debts Recovery Tribunals'),
  ref('sarfaesi-17', 'SARFAESI Act, 2002', 'सरफेसी अधिनियम, 2002', ['SARFAESI', 'सरफेसी'], 'Section', '17', 'Securitisation application by a borrower before the DRT against Sec. 13(4) measures (within 45 days).', 'धारा 13(4) कार्यवाही के विरुद्ध DRT में उधारकर्ता का आवेदन (45 दिन में)।', 'https://drt.gov.in/', 'Debts Recovery Tribunals'),

  // ── Citizen statutes ──
  ref('rti-6', 'Right to Information Act, 2005', 'सूचना का अधिकार अधिनियम, 2005', ['RTI', 'Right to Information', 'सूचना का अधिकार'], 'Section', '6', 'Request for obtaining information (₹10 fee; no reasons required).', 'सूचना प्राप्ति हेतु अनुरोध (₹10 शुल्क; कारण आवश्यक नहीं)।', 'https://rtionline.gov.in/', 'RTI Online (DoPT)'),
  ref('rti-7', 'Right to Information Act, 2005', 'सूचना का अधिकार अधिनियम, 2005', ['RTI', 'Right to Information', 'सूचना का अधिकार'], 'Section', '7', 'Disposal of request within 30 days (48 hours for life & liberty).', '30 दिन में अनुरोध का निपटान (जीवन/स्वतंत्रता हेतु 48 घंटे)।', 'https://rtionline.gov.in/', 'RTI Online (DoPT)'),
  ref('rti-19', 'Right to Information Act, 2005', 'सूचना का अधिकार अधिनियम, 2005', ['RTI', 'Right to Information', 'सूचना का अधिकार'], 'Section', '19', 'First appeal within 30 days; second appeal to Information Commission within 90 days.', 'प्रथम अपील 30 दिन में; द्वितीय अपील सूचना आयोग में 90 दिन में।', 'https://rtionline.gov.in/', 'RTI Online (DoPT)'),
  ref('cpa-2-11', 'Consumer Protection Act, 2019', 'उपभोक्ता संरक्षण अधिनियम, 2019', ['Consumer Protection', 'CPA', 'उपभोक्ता संरक्षण'], 'Section', '2(11)', 'Definition of “deficiency” in service.', 'सेवा में “कमी” की परिभाषा।', 'https://consumeraffairs.nic.in/', 'Department of Consumer Affairs'),
  ref('cpa-35', 'Consumer Protection Act, 2019', 'उपभोक्ता संरक्षण अधिनियम, 2019', ['Consumer Protection', 'CPA', 'उपभोक्ता संरक्षण'], 'Section', '35', 'Manner of filing a complaint before the District Commission (e-filing allowed).', 'जिला आयोग में शिकायत दाखिल करने की रीति (ई-फाइलिंग अनुमत)।', 'https://edaakhil.nic.in/', 'e-Jagriti / e-Daakhil'),
  ref('cpa-69', 'Consumer Protection Act, 2019', 'उपभोक्ता संरक्षण अधिनियम, 2019', ['Consumer Protection', 'CPA', 'उपभोक्ता संरक्षण'], 'Section', '69', 'Limitation — complaint within 2 years of the cause of action.', 'परिसीमा — वाद कारण से 2 वर्ष में शिकायत।', 'https://consumeraffairs.nic.in/', 'Department of Consumer Affairs'),
  ref('lsa-12', 'Legal Services Authorities Act, 1987', 'विधिक सेवा प्राधिकरण अधिनियम, 1987', ['Legal Services Authorities', 'विधिक सेवा'], 'Section', '12', 'Criteria for free legal services.', 'निःशुल्क विधिक सेवा के मानदंड।', 'https://nalsa.gov.in/', 'NALSA'),
  ref('mwpsc-5', 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007', 'माता-पिता एवं वरिष्ठ नागरिक भरण-पोषण एवं कल्याण अधिनियम, 2007', ['Senior Citizens Act', 'MWPSC', 'वरिष्ठ नागरिक'], 'Section', '5', 'Application for maintenance before the Maintenance Tribunal.', 'भरण-पोषण अधिकरण में भरण-पोषण हेतु आवेदन।', 'https://socialjustice.gov.in/', 'Ministry of Social Justice'),
  ref('rbd-15', 'Registration of Births and Deaths Act, 1969', 'जन्म और मृत्यु रजिस्ट्रीकरण अधिनियम, 1969', ['Registration of Births and Deaths', 'जन्म और मृत्यु'], 'Section', '15', 'Correction or cancellation of entry in the register of births and deaths.', 'जन्म-मृत्यु रजिस्टर में प्रविष्टि का सुधार या रद्दकरण।', 'https://crsorgi.gov.in/', 'Civil Registration System (ORGI)'),
  ref('mv-166', 'Motor Vehicles Act, 1988', 'मोटर यान अधिनियम, 1988', ['Motor Vehicles Act', 'MV Act', 'मोटर यान'], 'Section', '166', 'Application for compensation before the Motor Accident Claims Tribunal.', 'मोटर दुर्घटना दावा अधिकरण में प्रतिकर हेतु आवेदन।', 'https://parivahan.gov.in/', 'Parivahan (MoRTH)'),
  ref('rly-124a', 'Railways Act, 1989', 'रेल अधिनियम, 1989', ['Railways Act', 'रेल अधिनियम'], 'Section', '124A', 'Compensation on account of untoward incidents.', 'अप्रिय घटनाओं के कारण प्रतिकर।', 'https://rct.indianrail.gov.in/', 'Railway Claims Tribunal'),
  ref('rcta-13', 'Railway Claims Tribunal Act, 1987', 'रेल दावा अधिकरण अधिनियम, 1987', ['Railway Claims Tribunal Act', 'रेल दावा अधिकरण'], 'Section', '13', 'Jurisdiction, powers and authority of the Claims Tribunal.', 'दावा अधिकरण का क्षेत्राधिकार एवं शक्तियाँ।', 'https://rct.indianrail.gov.in/', 'Railway Claims Tribunal'),
  ref('rera-18', 'Real Estate (Regulation and Development) Act, 2016', 'भू-संपदा (विनियमन और विकास) अधिनियम, 2016', ['RERA', 'Real Estate', 'भू-संपदा'], 'Section', '18', 'Return of amount and compensation for delayed possession.', 'विलंबित कब्जे पर धनवापसी एवं प्रतिकर।'),
  ref('rera-31', 'Real Estate (Regulation and Development) Act, 2016', 'भू-संपदा (विनियमन और विकास) अधिनियम, 2016', ['RERA', 'Real Estate', 'भू-संपदा'], 'Section', '31', 'Filing of complaints with the Authority or the Adjudicating Officer.', 'प्राधिकरण या न्यायनिर्णायक अधिकारी के पास शिकायत।'),

  // ── Property ──
  ref('tpa-54', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '54', '“Sale” defined — sale of immovable property of ₹100 or more only by registered instrument.', '“विक्रय” की परिभाषा — ₹100 या अधिक की अचल संपत्ति का विक्रय केवल पंजीकृत लिखत द्वारा।'),
  ref('tpa-53a', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '53A', 'Part performance — protection of transferee in possession under a registered written contract.', 'भागिक पालन — पंजीकृत लिखित संविदा के अंतर्गत कब्जाधारी अंतरिती का संरक्षण।'),
  ref('tpa-58', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '58', '“Mortgage” and its kinds defined.', '“बंधक” एवं उसके प्रकार।'),
  ref('tpa-105', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '105', '“Lease” defined.', '“पट्टा” की परिभाषा।'),
  ref('tpa-106', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '106', 'Duration of certain leases & notice for termination (15 days for month-to-month leases, absent contract).', 'कुछ पट्टों की अवधि एवं समाप्ति नोटिस (मासिक पट्टे हेतु 15 दिन, अनुबंध न होने पर)।'),
  ref('tpa-122', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '122', '“Gift” defined — must be accepted during donor’s lifetime.', '“दान” की परिभाषा — दाता के जीवनकाल में स्वीकृति आवश्यक।'),
  ref('reg-17', 'Registration Act, 1908', 'रजिस्ट्रीकरण अधिनियम, 1908', ['Registration Act', 'रजिस्ट्रीकरण'], 'Section', '17', 'Documents of which registration is compulsory.', 'जिन दस्तावेजों का पंजीकरण अनिवार्य है।'),
  ref('reg-49', 'Registration Act, 1908', 'रजिस्ट्रीकरण अधिनियम, 1908', ['Registration Act', 'रजिस्ट्रीकरण'], 'Section', '49', 'Effect of non-registration of documents required to be registered.', 'अनिवार्य पंजीकरण योग्य दस्तावेज के अपंजीकरण का प्रभाव।'),
  ref('stamp-act', 'Indian Stamp Act, 1899', 'भारतीय स्टाम्प अधिनियम, 1899', ['Stamp Act', 'स्टाम्प अधिनियम'], 'Schedule', 'I / State Schedule', 'Instruments chargeable with stamp duty (rates as per the respective State Stamp Act / Schedule).', 'स्टाम्प शुल्क योग्य लिखत (दरें संबंधित राज्य स्टाम्प अधिनियम/अनुसूची अनुसार)।'),
  ref('notaries-8', 'Notaries Act, 1952', 'नोटरी अधिनियम, 1952', ['Notaries Act', 'नोटरी अधिनियम'], 'Section', '8', 'Functions of notaries — verify, authenticate and attest execution of instruments; administer oath.', 'नोटरी के कार्य — लिखतों का सत्यापन/अनुप्रमाणन एवं शपथ दिलाना।'),
  ref('ita-3a', 'Information Technology Act, 2000', 'सूचना प्रौद्योगिकी अधिनियम, 2000', ['IT Act', 'Information Technology Act', 'सूचना प्रौद्योगिकी'], 'Section', '3A', 'Electronic signature (incl. Aadhaar eSign) as notified in the Second Schedule.', 'इलेक्ट्रॉनिक हस्ताक्षर (आधार ई-साइन सहित) — द्वितीय अनुसूची।', 'https://cca.gov.in/', 'Controller of Certifying Authorities'),
  ref('ita-5', 'Information Technology Act, 2000', 'सूचना प्रौद्योगिकी अधिनियम, 2000', ['IT Act', 'Information Technology Act', 'सूचना प्रौद्योगिकी'], 'Section', '5', 'Legal recognition of electronic signatures.', 'इलेक्ट्रॉनिक हस्ताक्षरों की विधिक मान्यता।', 'https://cca.gov.in/', 'Controller of Certifying Authorities'),

  // ── Family ──
  ref('hma-9', 'Hindu Marriage Act, 1955', 'हिंदू विवाह अधिनियम, 1955', HMA, 'Section', '9', 'Restitution of conjugal rights.', 'दांपत्य अधिकारों का प्रत्यास्थापन।'),
  ref('hma-13', 'Hindu Marriage Act, 1955', 'हिंदू विवाह अधिनियम, 1955', HMA, 'Section', '13', 'Divorce on specified grounds (cruelty, desertion for 2 years, etc.).', 'निर्दिष्ट आधारों पर विवाह-विच्छेद (क्रूरता, 2 वर्ष अभित्यजन आदि)।'),
  ref('hma-13b', 'Hindu Marriage Act, 1955', 'हिंदू विवाह अधिनियम, 1955', HMA, 'Section', '13B', 'Divorce by mutual consent (separation for 1 year+).', 'पारस्परिक सहमति से विवाह-विच्छेद (1 वर्ष+ पृथक निवास)।'),
  ref('hma-24', 'Hindu Marriage Act, 1955', 'हिंदू विवाह अधिनियम, 1955', HMA, 'Section', '24', 'Maintenance pendente lite and litigation expenses.', 'वाद-लंबन भरण-पोषण एवं कार्यवाही व्यय।'),
  ref('hma-8', 'Hindu Marriage Act, 1955', 'हिंदू विवाह अधिनियम, 1955', HMA, 'Section', '8', 'Registration of Hindu marriages (State rules).', 'हिंदू विवाहों का पंजीकरण (राज्य नियम)।'),
  ref('sma-27', 'Special Marriage Act, 1954', 'विशेष विवाह अधिनियम, 1954', ['Special Marriage Act', 'विशेष विवाह'], 'Section', '27', 'Divorce under the Special Marriage Act.', 'विशेष विवाह अधिनियम के अंतर्गत विवाह-विच्छेद।'),
  ref('pwdva-12', 'Protection of Women from Domestic Violence Act, 2005', 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005', ['Domestic Violence', 'PWDVA', 'घरेलू हिंसा'], 'Section', '12', 'Application to the Magistrate for reliefs (protection, residence, monetary, custody — Secs. 18–22).', 'राहत हेतु मजिस्ट्रेट को आवेदन (संरक्षण, निवास, आर्थिक, अभिरक्षा — धारा 18–22)।', 'https://wcd.gov.in/', 'Ministry of Women & Child Development'),
  ref('gwa-25', 'Guardians and Wards Act, 1890', 'संरक्षक और प्रतिपाल्य अधिनियम, 1890', ['Guardians and Wards', 'संरक्षक और प्रतिपाल्य'], 'Section', '25', 'Custody of a ward — welfare of the minor is paramount.', 'प्रतिपाल्य की अभिरक्षा — अवयस्क का कल्याण सर्वोपरि।'),
  ref('isa-372', 'Indian Succession Act, 1925', 'भारतीय उत्तराधिकार अधिनियम, 1925', ['Succession Act', 'उत्तराधिकार अधिनियम'], 'Section', '372', 'Application for a succession certificate.', 'उत्तराधिकार प्रमाणपत्र हेतु आवेदन।'),
  ref('hsa-8', 'Hindu Succession Act, 1956', 'हिंदू उत्तराधिकार अधिनियम, 1956', ['Hindu Succession', 'हिंदू उत्तराधिकार'], 'Section', '8', 'General rules of succession for a Hindu male dying intestate.', 'निर्वसीयत हिंदू पुरुष के उत्तराधिकार के सामान्य नियम।'),

  // ── Tax ──
  ref('cgst-22', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '22', 'Persons liable for registration (turnover threshold).', 'पंजीकरण हेतु दायी व्यक्ति (टर्नओवर सीमा)।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-54', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '54', 'Refund of tax (application within 2 years from the relevant date).', 'कर का प्रतिदाय (सुसंगत तिथि से 2 वर्ष में आवेदन)।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-73', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '73', 'Demand for tax not paid / short paid — non-fraud cases (up to FY 2023-24).', 'असंदत्त/कम संदत्त कर की मांग — गैर-कपट मामले (वित्त वर्ष 2023-24 तक)।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-74', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '74', 'Demand in cases of fraud / wilful misstatement (up to FY 2023-24).', 'कपट/जानबूझकर मिथ्या कथन के मामलों में मांग (वित्त वर्ष 2023-24 तक)।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-74a', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '74A', 'Unified demand provision from FY 2024-25 onwards.', 'वित्त वर्ष 2024-25 से एकीकृत मांग प्रावधान।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-107', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '107', 'Appeal to the Appellate Authority within 3 months (pre-deposit 10% of disputed tax).', '3 माह में अपील प्राधिकारी को अपील (विवादित कर का 10% पूर्व-जमा)।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-161', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '161', 'Rectification of errors apparent on the face of record.', 'अभिलेख पर प्रत्यक्ष त्रुटियों का सुधार।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('ita-154', 'Income-tax Act, 1961', 'आयकर अधिनियम, 1961', ITA, 'Section', '154', 'Rectification of mistake apparent from record (1961 Act; check the corresponding provision of the Income-tax Act, 2025 for tax year 2026-27 onwards).', 'अभिलेख से प्रकट भूल का सुधार (1961 अधिनियम; कर वर्ष 2026-27 से आयकर अधिनियम 2025 का संगत प्रावधान देखें)।', 'https://www.incometax.gov.in/', 'Income Tax Department'),
  ref('ita-143-1', 'Income-tax Act, 1961', 'आयकर अधिनियम, 1961', ITA, 'Section', '143(1)', 'Intimation after processing of return (1961 Act).', 'रिटर्न प्रसंस्करण के बाद सूचना (1961 अधिनियम)।', 'https://www.incometax.gov.in/', 'Income Tax Department'),
  ref('ita-246a', 'Income-tax Act, 1961', 'आयकर अधिनियम, 1961', ITA, 'Section', '246A', 'Appeal before the Commissioner (Appeals) (1961 Act).', 'आयुक्त (अपील) के समक्ष अपील (1961 अधिनियम)।', 'https://www.incometax.gov.in/', 'Income Tax Department'),

  // ── Uttar Pradesh ──
  ref('uprc-24', 'Uttar Pradesh Revenue Code, 2006', 'उत्तर प्रदेश राजस्व संहिता, 2006', ['UP Revenue Code', 'Revenue Code', 'राजस्व संहिता'], 'Section', '24', 'Boundary disputes — decided by the Sub-Divisional Officer.', 'सीमा विवाद — उपजिलाधिकारी द्वारा निस्तारण।', 'https://revenue.up.nic.in/', 'Board of Revenue, Uttar Pradesh'),
  ref('uprc-34', 'Uttar Pradesh Revenue Code, 2006', 'उत्तर प्रदेश राजस्व संहिता, 2006', ['UP Revenue Code', 'Revenue Code', 'राजस्व संहिता'], 'Section', '34', 'Report of transfer — mutation (Dakhil-Kharij) in the record of rights.', 'अंतरण की सूचना — अभिलेख में नामांतरण (दाखिल-खारिज)।', 'https://revenue.up.nic.in/', 'Board of Revenue, Uttar Pradesh'),
  ref('uprc-116', 'Uttar Pradesh Revenue Code, 2006', 'उत्तर प्रदेश राजस्व संहिता, 2006', ['UP Revenue Code', 'Revenue Code', 'राजस्व संहिता'], 'Section', '116', 'Suit for division of holding.', 'जोत के विभाजन हेतु वाद।', 'https://revenue.up.nic.in/', 'Board of Revenue, Uttar Pradesh'),
  ref('up-janhit', 'UP Janhit Guarantee Adhiniyam, 2011', 'उत्तर प्रदेश जनहित गारंटी अधिनियम, 2011', ['Janhit Guarantee', 'जनहित गारंटी'], 'Act', '2011', 'Time-bound delivery of notified public services (caste / income / domicile certificates).', 'अधिसूचित जनसेवाओं (जाति/आय/निवास प्रमाणपत्र) का समयबद्ध प्रदाय।', 'https://edistrict.up.gov.in/', 'e-District Uttar Pradesh'),
  // ── Added for extended templates ──
  ref('cpc-o39', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'XXXIX Rule 1', 'Temporary injunctions (Order XXXIX Rules 1 & 2) — prima facie case, balance of convenience, irreparable injury.', 'अस्थायी निषेधाज्ञा (आदेश 39 नियम 1 व 2) — प्रथम दृष्टया मामला, सुविधा का संतुलन, अपूरणीय क्षति।'),
  ref('cpc-o9r13', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'IX Rule 13', 'Setting aside a decree passed ex parte against the defendant on sufficient cause.', 'पर्याप्त कारण पर प्रतिवादी के विरुद्ध एकपक्षीय डिक्री को अपास्त करना।'),
  ref('cpc-o6r17', 'Code of Civil Procedure, 1908', 'सिविल प्रक्रिया संहिता, 1908', CPC, 'Order', 'VI Rule 17', 'Amendment of pleadings (restricted after commencement of trial unless due diligence shown).', 'अभिवचनों का संशोधन (विचारण प्रारंभ होने के बाद सम्यक् तत्परता दर्शाने पर ही)।'),
  ref('ica-124', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '124', 'Contract of indemnity defined.', 'क्षतिपूर्ति संविदा की परिभाषा।'),
  ref('ica-126', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '126', 'Contract of guarantee, surety, principal debtor and creditor defined.', 'प्रत्याभूति संविदा, प्रतिभू, मूल ऋणी एवं लेनदार की परिभाषा।'),
  ref('ica-182', 'Indian Contract Act, 1872', 'भारतीय संविदा अधिनियम, 1872', ICA, 'Section', '182', 'Agent and principal defined.', 'अभिकर्ता एवं मालिक की परिभाषा।'),
  ref('soga-4', 'Sale of Goods Act, 1930', 'माल विक्रय अधिनियम, 1930', ['Sale of Goods Act', 'माल विक्रय अधिनियम'], 'Section', '4', 'Sale and agreement to sell (contract of sale of goods).', 'विक्रय एवं विक्रय का करार (माल विक्रय की संविदा)।'),
  ref('llp-23', 'Limited Liability Partnership Act, 2008', 'सीमित दायित्व भागीदारी अधिनियम, 2008', ['LLP Act', 'Limited Liability Partnership'], 'Section', '23', 'Relationship of partners — governed by the LLP agreement, to be filed with the Registrar.', 'भागीदारों का संबंध — LLP करार द्वारा शासित, रजिस्ट्रार के पास दाखिल करना आवश्यक।', 'https://www.mca.gov.in/', 'Ministry of Corporate Affairs'),
  ref('copyright-18', 'Copyright Act, 1957', 'प्रतिलिप्यधिकार अधिनियम, 1957', ['Copyright Act', 'प्रतिलिप्यधिकार'], 'Section', '18', 'Assignment of copyright.', 'प्रतिलिप्यधिकार का समनुदेशन।'),
  ref('copyright-19', 'Copyright Act, 1957', 'प्रतिलिप्यधिकार अधिनियम, 1957', ['Copyright Act', 'प्रतिलिप्यधिकार'], 'Section', '19', 'Mode of assignment — in writing, signed, specifying rights, duration and territory.', 'समनुदेशन की रीति — लिखित, हस्ताक्षरित, अधिकार, अवधि एवं क्षेत्र विनिर्दिष्ट।'),
  ref('dpdp-5', 'Digital Personal Data Protection Act, 2023', 'डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023', ['DPDP', 'Digital Personal Data Protection'], 'Section', '5', 'Notice to the Data Principal describing personal data and purpose of processing (check the DPDP Rules for commencement dates).', 'डेटा प्रधान को व्यक्तिगत डेटा एवं प्रसंस्करण के प्रयोजन की सूचना (प्रारंभ तिथियों हेतु DPDP नियम देखें)।', 'https://www.meity.gov.in/', 'MeitY'),
  ref('tpa-60', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '60', 'Right of mortgagor to redeem on payment of the mortgage money.', 'बंधक धन के भुगतान पर बंधककर्ता का मोचन अधिकार।'),
  ref('tpa-111', 'Transfer of Property Act, 1882', 'संपत्ति अंतरण अधिनियम, 1882', TPA, 'Section', '111', 'Determination (termination) of lease.', 'पट्टे का पर्यवसान (समाप्ति)।'),
  ref('isa-63', 'Indian Succession Act, 1925', 'भारतीय उत्तराधिकार अधिनियम, 1925', ['Succession Act', 'उत्तराधिकार अधिनियम'], 'Section', '63', 'Execution of unprivileged wills — signed by testator and attested by two witnesses.', 'अविशेषाधिकार वसीयत का निष्पादन — वसीयतकर्ता के हस्ताक्षर एवं दो साक्षियों द्वारा अनुप्रमाणन।'),
  ref('poa-1a', 'Powers-of-Attorney Act, 1882', 'मुख्तारनामा अधिनियम, 1882', ['Powers-of-Attorney Act', 'Power of Attorney', 'मुख्तारनामा'], 'Section', '1A', 'Definition of power-of-attorney.', 'मुख्तारनामा की परिभाषा।'),
  ref('cgst-16', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '16', 'Eligibility and conditions for taking input tax credit.', 'इनपुट टैक्स क्रेडिट लेने की पात्रता एवं शर्तें।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-30', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '30', 'Revocation of cancellation of registration.', 'पंजीकरण निरस्तीकरण का प्रतिसंहरण।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('cgst-129', 'Central Goods and Services Tax Act, 2017', 'केंद्रीय माल एवं सेवा कर अधिनियम, 2017', CGST, 'Section', '129', 'Detention, seizure and release of goods and conveyances in transit.', 'पारगमन में माल एवं वाहन का निरोध, अभिग्रहण एवं निर्मुक्ति।', 'https://www.cbic.gov.in/', 'CBIC'),
  ref('posh-9', 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013', 'कार्यस्थल पर महिलाओं का लैंगिक उत्पीड़न (निवारण, प्रतिषेध एवं प्रतितोष) अधिनियम, 2013', ['POSH', 'Sexual Harassment of Women at Workplace'], 'Section', '9', 'Written complaint to the Internal / Local Committee within three months of the incident.', 'घटना के तीन माह के भीतर आंतरिक / स्थानीय समिति को लिखित शिकायत।'),
];

export const LAW_REF_BY_KEY: Record<string, LawRef> = Object.fromEntries(LAW_REFS.map((r) => [r.key, r]));

export function formatLawRef(r: LawRef, lang: 'en' | 'hi'): string {
  const label =
    r.provision === 'Article'
      ? lang === 'hi'
        ? `अनुच्छेद ${r.number}`
        : `Article ${r.number}`
      : r.provision === 'Order'
        ? lang === 'hi'
          ? `आदेश ${r.number}`
          : `Order ${r.number}`
        : r.provision === 'Section'
          ? lang === 'hi'
            ? `धारा ${r.number}`
            : `Section ${r.number}`
          : r.number;
  return lang === 'hi' ? `${r.actHi} — ${label}: ${r.hi}` : `${r.act} — ${label}: ${r.en}`;
}
