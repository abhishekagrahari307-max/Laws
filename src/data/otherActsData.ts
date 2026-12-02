import { LegalProvision } from '../types/legal';

export const OTHER_ACTS_PROVISIONS: LegalProvision[] = [
  // ================= INDIAN PARTNERSHIP ACT, 1932 =================
  {
    id: 'ipa-sec-4-6-7',
    statuteId: 'partnership',
    sectionLabel: 'Sections 4, 5, 6 & 7',
    hindiSectionLabel: 'धारा 4, 5, 6 एवं 7',
    numberKey: '4',
    chapter: 'Chapters I & II — Nature of Partnership & Mutual Agency (Secs. 1–8)',
    hindiChapter: 'अध्याय 1 एवं 2 — भागीदारी की प्रकृति एवं पारस्परिक अभिकरण (धारा 1–8)',
    title: 'Definition of Partnership, True Test (Mutual Agency) & Partnership at Will',
    hindiTitle: 'भागीदारी की परिभाषा, वास्तविक कसौटी (पारस्परिक अभिकरण) एवं इच्छाधीन भागीदारी',
    importance: 'landmark',
    statutoryText:
      'Sec. 4: "Partnership" is the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all. Sec. 5: Partnership arises from CONTRACT and NOT from status (unlike HUF). Sec. 6: Mode of determining existence of partnership—regard shall be had to the real relation between the parties as shown by all relevant facts taken together; receipt of a share of profits is strong prima facie evidence, NOT conclusive proof. Sec. 7: Where no provision is made by contract for the duration of their partnership or for the determination of their partnership, it is a "Partnership at Will" (dissolvable by written notice under Sec. 43).',
    hindiText:
      'धारा 4: "भागीदारी" उन व्यक्तियों के बीच का संबंध है जिन्होंने ऐसे कारबार के लाभों में अंश पाना स्वीकार किया है जो उन सबके द्वारा, या उनमें से उन सबकी ओर से कार्य करते हुए किसी के द्वारा चलाया जाता है। धारा 5: भागीदारी संविदा से उत्पन्न होती है, प्रास्थिति (Status) से नहीं। धारा 6: भागीदारी की वास्तविक कसौटी पारस्परिक अभिकरण (Mutual Agency) है, केवल लाभ बाँटना नहीं। धारा 7: अवधि निर्धारित न होने पर "इच्छाधीन भागीदारी" होती है।',
    simplifiedPoints: [
      'Cardinal Test = MUTUAL AGENCY ("carried on by all or any of them acting for all"): every partner is simultaneously BOTH an Agent and a Principal of his co-partners (Cox v. Hickman)!',
      'Sharing of losses is NOT mandatory for valid partnership (a partner in profits only is recognized), though in absence of contract partners share profits and losses equally (Sec. 13(b)).',
      'Maximum number of partners is governed NOT by the Partnership Act, 1932, but by Section 464 of the Companies Act, 2013 read with Rule 10 (currently capped at 50 partners; beyond 50 without incorporation becomes an Illegal Association!).',
    ],
    hindiPoints: [
      'भागीदारी की सर्वोच्च कसौटी "पारस्परिक अभिकरण" (Mutual Agency) है—प्रत्येक भागीदार अन्य भागीदारों का अभिकर्ता भी है और मालिक भी (कॉक्स बनाम हिकमैन)।',
      'अधिकतम भागीदारों की संख्या कंपनी अधिनियम, 2013 की धारा 464 व नियम 10 के अंतर्गत 50 निर्धारित है।',
    ],
    landmarkCase: {
      name: 'Cox v. Hickman & Santiranjan Das Gupta v. Dasuram Murzamull',
      citation: '(1860) 8 HLC 268 / (1973) 3 SCC 463',
      principle: 'Creditors receiving a share of business profits towards debt repayment are NOT partners because mutual agency is absent (Cox v. Hickman).',
      hindiPrinciple: 'केवल ऋण चुकाने हेतु लाभ का हिस्सा पाने वाले लेनदार भागीदार नहीं बनते क्योंकि पारस्परिक अभिकरण अनुपस्थित है।',
    },
    tags: ['Mutual Agency', 'Cox v Hickman', 'Partnership at Will', '50 Partners Cap'],
  },
  {
    id: 'ipa-sec-19-25-28-30',
    statuteId: 'partnership',
    sectionLabel: 'Sections 19, 25, 28 & 30',
    hindiSectionLabel: 'धारा 19, 25, 28 एवं 30',
    numberKey: '30',
    chapter: 'Chapter IV — Relations of Partners to Third Parties & Minors (Secs. 18–30)',
    hindiChapter: 'अध्याय 4 — पर-व्यक्तियों से संबंध, विबंध एवं अवयस्क की स्थिति (धारा 18–30)',
    title: 'Implied Authority, Unlimited Joint & Several Liability, Holding Out & Minor Admitted to Benefits',
    hindiTitle: 'विवक्षित प्राधिकार, संयुक्त व पृथक् असीमित दायित्व, व्यपदेशन (Holding Out) एवं लाभों में सम्मिलित अवयस्क',
    importance: 'landmark',
    statutoryText:
      'Sec. 19(2) lists 8 acts OUTSIDE a partner’s implied authority (submitting dispute to arbitration, opening bank account in own name, compromising/relinquishing claim, withdrawing suit, admitting liability in suit, acquiring/transferring immovable property, entering partnership on behalf of firm). Sec. 25: Every partner is liable, jointly with all other partners and also severally, for all acts of the firm done while he is a partner. Sec. 28: Partner by Holding Out (Estoppel). Sec. 30: A minor CANNOT become a partner, but with the consent of ALL partners for the time being, he may be admitted to the benefits of an existing partnership. Within 6 months of attaining majority (or obtaining knowledge), he must give public notice electing whether to become a partner or not—failing which he automatically becomes a full partner!',
    hindiText:
      'धारा 19(2) में 8 कार्य भागीदार के विवक्षित प्राधिकार से बाहर हैं (जैसे माध्यस्थम, अचल संपत्ति का क्रय-विक्रय, वाद में दायित्व स्वीकार करना)। धारा 25: सभी भागीदारों का दायित्व संयुक्त और पृथक् (असीमित) होता है। धारा 28: व्यपदेशन द्वारा भागीदार (Holding Out)। धारा 30: अवयस्क पूर्ण भागीदार नहीं बन सकता, पर सभी भागीदारों की सहमति से विद्यमान फर्म के "लाभों में सम्मिलित" हो सकता है और वयस्क होने के 6 माह के भीतर लोक सूचना देकर चुनाव करना होता है।',
    simplifiedPoints: [
      'During minority under Sec. 30(3): ONLY the minor’s share in the firm is liable for acts of the firm; the minor is NEVER personally liable!',
      'Crucial Liability Rule if Minor Elects to Become a Partner on Majority (Sec. 30(7)(a)): He becomes personally liable to third parties for ALL acts of the firm done SINCE HE WAS FIRST ADMITTED TO THE BENEFITS OF PARTNERSHIP (retrospective personal liability from date of admission)!',
    ],
    hindiPoints: [
      'अवयस्कता के दौरान केवल फर्म में अवयस्क का अंश ही दायी होता है, अवयस्क व्यक्तिगत रूप से कभी नहीं (धारा 30(3))।',
      'किंतु वयस्क होने पर यदि वह भागीदार बनना चुनता है (या 6 माह में सूचना नहीं देता), तो वह लाभों में प्रवेश की मूल तिथि से फर्म के सभी कार्यों हेतु व्यक्तिगत रूप से उत्तरदायी हो जाता है (धारा 30(7))!',
    ],
    tags: ['Implied Authority', 'Holding Out', 'Minor in Partnership', '6-Month Election'],
  },
  {
    id: 'ipa-sec-39-44-69',
    statuteId: 'partnership',
    sectionLabel: 'Sections 39–44 & Section 69',
    hindiSectionLabel: 'धारा 39–44 एवं धारा 69',
    numberKey: '69',
    chapter: 'Chapters VI & VII — Dissolution of a Firm & Effect of Non-Registration (Secs. 39–71)',
    hindiChapter: 'अध्याय 6 एवं 7 — फर्म का विघटन तथा अपंजीकरण के प्रभाव (धारा 39–71)',
    title: 'Dissolution of Firm vs. Partnership & Fatal Disabilities of Non-Registration (Sec. 69)',
    hindiTitle: 'फर्म का विघटन बनाम भागीदारी का विघटन तथा फर्म का पंजीकरण न कराने की निरर्हताएँ (धारा 69)',
    importance: 'core',
    statutoryText:
      'Sec. 39: Dissolution of partnership between ALL the partners of a firm is called "Dissolution of the Firm" (by agreement Sec. 40, compulsory Sec. 41, contingencies Sec. 42, notice Sec. 43, or by Court Sec. 44). Section 69: Registration of a partnership firm is optional, BUT an unregistered firm suffers crippling civil disabilities: (1) Partner cannot sue the firm or co-partners to enforce rights arising from contract/Act; (2) Firm cannot sue any third party to enforce a right arising from a contract; and (3) Bar applies to claims of Set-Off or other proceedings exceeding ₹100! Exceptions: Third parties CAN always sue an unregistered firm; partners CAN sue for dissolution, accounts of dissolved firm, realization of dissolved firm’s property, or enforcement of statutory/trademark non-contractual rights!',
    hindiText:
      'धारा 39: सभी भागीदारों के बीच संबंध समाप्त होना "फर्म का विघटन" है। धारा 69: फर्म का पंजीकरण अनिवार्य नहीं है, किंतु अपंजीकृत फर्म गंभीर विधिक अक्षमताओं से ग्रस्त रहती है: (1) भागीदार फर्म या सह-भागीदारों पर संविदात्मक वाद नहीं ला सकता; (2) फर्म किसी पर-व्यक्ति पर संविदा से उत्पन्न अधिकार हेतु वाद नहीं ला सकती (₹100 से अधिक के मुजरा/Set-off पर भी रोक)। अपवाद: विघटन व लेखा हेतु वाद, पर-व्यक्ति द्वारा फर्म पर वाद, और सांविधिक/अपकृत्य अधिकारों का प्रवर्तन मान्य है!',
    simplifiedPoints: [
      'Subsequent registration AFTER filing the suit CANNOT cure a defect under Section 69—the firm MUST be registered on the date of institution of the suit and the suing partners’ names must appear in the Register of Firms! (Suit must be withdrawn with leave and instituted afresh).',
      'Supreme Court in Haldiram Bhujiawala v. Anand Kumar Deepak Kumar (2000) clarified that Section 69(2) bars ONLY suits arising out of a CONTRACT entered into in the course of business—it does NOT bar an unregistered firm from suing for Trademark Infringement or Passing Off (statutory/common-law tort)!',
    ],
    hindiPoints: [
      'वाद संस्थित करने की तिथि पर फर्म का पंजीकृत होना अनिवार्य है; बाद में कराया गया पंजीकरण उस लंबित वाद के दोष को दूर नहीं करता।',
      'हल्दीराम भुजियावाला बनाम आनंद कुमार (2000): धारा 69(2) केवल संविदात्मक वादों को रोकती है—ट्रेडमार्क उल्लंघन या पासिंग-ऑफ जैसे सांविधिक/अपकृत्य वादों को नहीं!',
    ],
    landmarkCase: {
      name: 'Haldiram Bhujiawala v. Anand Kumar Deepak Kumar',
      citation: '(2000) 3 SCC 250',
      principle: 'An unregistered partnership firm can maintain a suit for trademark infringement and passing off since the right arises from statute/common law, not from a contract with the infringer.',
      hindiPrinciple: 'अपंजीकृत फर्म ट्रेडमार्क उल्लंघन व पासिंग-ऑफ का वाद ला सकती है क्योंकि यह अधिकार संविदा से नहीं अपितु सांविधिक विधि से उत्पन्न होता है।',
    },
    tags: ['Section 69 Disability', 'Unregistered Firm', 'Dissolution', 'Haldiram Case'],
  },

  // ================= COMPANIES ACT, 2013 =================
  {
    id: 'ca-sec-2-3-8-9',
    statuteId: 'companies',
    sectionLabel: 'Sections 2(62), 2(85), 3, 8 & 9',
    hindiSectionLabel: 'धारा 2(62), 2(85), 3, 8 एवं 9',
    numberKey: '9',
    chapter: 'Chapters I & II — Corporate Personality, Lifting of Veil, OPC & Section 8 Companies',
    hindiChapter: 'अध्याय 1 एवं 2 — पृथक् निगमित व्यक्तित्व, निगमन का आवरण हटाना, ओपीसी एवं धारा 8 कंपनियाँ',
    title: 'Salomon Separate Legal Entity, Lifting of Corporate Veil, One Person Company (OPC) & Non-Profit Co.',
    hindiTitle: 'सालोमन का पृथक् विधिक अस्तित्व, कॉर्पोरेट आवरण हटाना, एकल व्यक्ति कंपनी (OPC) एवं धारा 8 कंपनी',
    importance: 'landmark',
    statutoryText:
      'Sec. 9: Upon incorporation, a company becomes a body corporate having perpetual succession, power to acquire/hold property, and capacity to sue and be sued in its own name—completely distinct from its shareholders/promoters (Salomon v. Salomon & Co. Ltd.). Courts "lift/pierce the corporate veil" where corporate form is abused to evade taxes, perpetrate fraud, defeat welfare statutes, or conceal enemy character. Sec. 2(62) One Person Company (OPC): company with only ONE member (natural person who is an Indian citizen, whether resident or NRI). Sec. 8: Charitable/Non-profit company applying profits solely to promote commerce, art, science, sports, education, charity without paying dividend to members (exempt from using "Ltd." / "Pvt. Ltd.").',
    hindiText:
      'धारा 9: निगमन के पश्चात् कंपनी शाश्वत उत्तराधिकार वाली पृथक् विधिक व्यक्ति (Body Corporate) बन जाती है, जो अपने अंशधारियों से भिन्न होती है (सालोमन बनाम सालोमन)। कपट, कर-चोरी या लोक नीति के उल्लंघन पर न्यायालय "निगमन का आवरण हटाता" (Lifting of Corporate Veil) है। धारा 2(62) एकल व्यक्ति कंपनी (OPC): केवल एक सदस्य वाली कंपनी। धारा 8: लाभ को समाजसेवा/शिक्षा/कला में लगाने वाली गैर-लाभकारी कंपनी (लाभांश वितरण निषिद्ध)।',
    simplifiedPoints: [
      'Shareholders have ZERO insurable interest in the company’s assets because company property belongs to the company, not to even a 99.9% shareholder (Macaura v. Northern Assurance Co. Ltd.)!',
      'Perpetual Succession: Even if every single shareholder and director dies in a calamity, the company survives intact ("Members may come and members may go, but the company goes on forever").',
    ],
    hindiPoints: [
      'कंपनी की संपत्ति कंपनी की स्वयं की होती है, अंशधारियों की नहीं—अतः 99% अंशधारी का भी कंपनी की संपत्ति में बीमायोग्य हित नहीं होता (मैकौरा केस)।',
      'शाश्वत उत्तराधिकार: सभी सदस्यों की मृत्यु या दिवालिया होने पर भी कंपनी का अस्तित्व समाप्त नहीं होता।',
    ],
    landmarkCase: {
      name: 'Salomon v. A. Salomon & Co. Ltd. & Dinshaw Maneckjee Petit, Re',
      citation: '[1897] AC 22 / AIR 1927 Bom 371',
      principle: 'A duly incorporated company is at law a distinct legal person altogether separate from its subscribers (Salomon); veil lifted where shell companies were created solely as sham conduits to evade super-tax (Dinshaw Petit).',
      hindiPrinciple: 'वैध निगमित कंपनी अपने संस्थापकों से पूर्णतः पृथक् विधिक व्यक्ति है (सालोमन); कर-चोरी हेतु बनाई गई छद्म कंपनियों का आवरण न्यायालय हटा देता है (दिनशॉ पेटिट)।',
    },
    tags: ['Separate Legal Entity', 'Corporate Veil', 'OPC', 'Section 8 Company'],
  },
  {
    id: 'ca-sec-4-5-135-166',
    statuteId: 'companies',
    sectionLabel: 'Sections 4, 5, 135, 149 & 166',
    hindiSectionLabel: 'धारा 4, 5, 135, 149 एवं 166',
    numberKey: '135',
    chapter: 'Chapters II, IX & XI — MOA/AOA Doctrines, Mandatory CSR & Fiduciary Duties of Directors',
    hindiChapter: 'अध्याय 2, 9 एवं 11 — MOA/AOA सिद्धांत, अनिवार्य सीएसआर (CSR) एवं निदेशकों के कर्तव्य',
    title: 'Doctrine of Ultra Vires, Constructive Notice vs. Indoor Management (Turquand Rule), CSR & Directors',
    hindiTitle: 'अधिकार-बाह्य सिद्धांत (Ultra Vires), आंतरिक प्रबंधन का सिद्धांत (टरक्वांड नियम), सीएसआर एवं निदेशक कर्तव्य',
    importance: 'core',
    statutoryText:
      'Sec. 4 Memorandum of Association (MOA): charter defining scope of objects—any act beyond MOA objects is ULTRA VIRES and wholly void (cannot be ratified even by 100% unanimous shareholder vote — Ashbury Railway Carriage). Sec. 5 Articles of Association (AOA): internal governance rules (including entrenchment clauses). Outsiders dealing in good faith are protected by the Doctrine of Indoor Management (Turquand’s Rule). Sec. 135 Corporate Social Responsibility (CSR): companies with Net Worth ≥ ₹500 Cr, Turnover ≥ ₹1,000 Cr, OR Net Profit ≥ ₹5 Cr must spend at least 2% of average net profits of preceding 3 years on Schedule VII CSR activities. Sec. 149 mandates Board composition (min 3 Public, 2 Private, 1 OPC; Woman Director; Resident Director; Independent Directors). Sec. 166 codifies statutory fiduciary duties of Directors.',
    hindiText:
      'धारा 4 संगम ज्ञापन (MOA): इसके उद्देश्यों से बाहर किया गया कार्य अधिकार-बाह्य (Ultra Vires) एवं शून्य होता है, जिसका 100% अंशधारी भी अनुसमर्थन नहीं कर सकते (ऐशबरी रेलवे केस)। धारा 5 संगम अनुच्छेद (AOA): आंतरिक नियम; बाहरी सद्भावी व्यक्तियों की रक्षा "आंतरिक प्रबंधन के सिद्धांत" (टरक्वांड नियम) से होती है। धारा 135 सीएसआर (CSR): ₹500 करोड़ नेटवर्थ, ₹1000 करोड़ टर्नओवर या ₹5 करोड़ शुद्ध लाभ वाली कंपनियों को पिछले 3 वर्षों के औसत लाभ का न्यूनतम 2% खर्च करना अनिवार्य है। धारा 166 निदेशकों के कर्तव्यों को संहिताबद्ध करती है।',
    simplifiedPoints: [
      'Constructive Notice vs. Indoor Management: Constructive Notice protects the COMPANY against outsiders (deemed to have read public MOA/AOA), whereas Indoor Management (Royal British Bank v. Turquand) protects OUTSIDERS against the company (entitled to assume internal resolutions/quorums were properly complied with)—except in cases of forgery, knowledge of irregularity, or suspicion!',
    ],
    hindiPoints: [
      'आंतरिक प्रबंधन का नियम (रॉयल ब्रिटिश बैंक बनाम टरक्वांड) सद्भावी बाहरी व्यक्तियों की रक्षा करता है कि वे मान सकते हैं कि कंपनी की आंतरिक प्रक्रियाएँ पूर्ण की गई हैं—परंतु कूटरचना (Forgery) में यह लागू नहीं होता (रूबेन बनाम ग्रेट फिंगाल)।',
    ],
    landmarkCase: {
      name: 'Ashbury Railway Carriage & Iron Co. v. Riche & Royal British Bank v. Turquand',
      citation: '(1875) LR 7 HL 653 / (1856) 6 E & B 327',
      principle: 'An ultra vires contract beyond the MOA Objects Clause is void ab initio (Ashbury); outsiders need not inquire into the regularity of internal indoor proceedings (Turquand).',
      hindiPrinciple: 'MOA के बाहर किया गया कार्य प्रारंभ से ही शून्य है (ऐशबरी); बाहरी व्यक्ति को कंपनी की आंतरिक कार्यवाहियों की जाँच करने की बाध्यता नहीं है (टरक्वांड)।',
    },
    tags: ['Ultra Vires', 'Turquand Rule', 'CSR Section 135', 'Directors Duties'],
  },

  // ================= NEGOTIABLE INSTRUMENTS ACT, 1881 =================
  {
    id: 'nia-sec-4-5-6-9-118',
    statuteId: 'nia',
    sectionLabel: 'Sections 4, 5, 6, 9 & 118',
    hindiSectionLabel: 'धारा 4, 5, 6, 9 एवं 118',
    numberKey: '6',
    chapter: 'Chapters II, III & XIII — Promissory Note, Bill of Exchange, Cheque, HDC & Presumptions',
    hindiChapter: 'अध्याय 2, 3 एवं 13 — वचन-पत्र, विनिमय-पत्र, चेक, यथाविधि धारक एवं विधिक उपधारणाएँ',
    title: 'Promissory Note (Unconditional Undertaking), Bill of Exchange, Cheque, Holder in Due Course & Sec. 118',
    hindiTitle: 'वचन-पत्र, विनिमय-पत्र, चेक (इलेक्ट्रॉनिक व ट्रंकेटेड सहित), यथाविधि धारक (HDC) एवं धारा 118',
    importance: 'core',
    statutoryText:
      'Sec. 4 Promissory Note: instrument in writing (not being a bank-note or currency-note) containing an UNCONDITIONAL UNDERTAKING signed by the maker to pay a certain sum of money to/order of a certain person (cannot be made payable to bearer on demand per Sec. 31 RBI Act!). Sec. 5 Bill of Exchange: written UNCONDITIONAL ORDER signed by drawer directing a certain person to pay. Sec. 6 Cheque: a bill of exchange drawn on a specified banker and not expressed to be payable otherwise than ON DEMAND—expressly including an electronic image of a truncated cheque and a cheque in electronic form. Sec. 9 Holder in Due Course (HDC): person who for consideration became possessor/payee/indorsee BEFORE maturity and WITHOUT having sufficient cause to believe any defect existed in transferor’s title (acquires title cleansed of all prior defects!). Sec. 118 raises statutory presumptions of consideration, date, time of acceptance/transfer, and HDC status.',
    hindiText:
      'धारा 4 वचन-पत्र (Promissory Note): रचयिता द्वारा हस्ताक्षरित लिखित "बिना शर्त वचन" (माँग पर वाहक को देय वचन-पत्र आरबीआई अधिनियम की धारा 31 द्वारा निषिद्ध है)। धारा 5 विनिमय-पत्र (Bill of Exchange): लिखित "बिना शर्त आदेश"। धारा 6 चेक: विनिर्दिष्ट बैंकर पर लिखा गया विनिमय-पत्र जो सदैव माँग पर देय होता है (इलेक्ट्रॉनिक व ट्रंकेटेड चेक सहित)। धारा 9 यथाविधि धारक (HDC): परिपक्वता से पूर्व, सप्रतिफल और सद्भावनापूर्वक प्राप्त करने वाला धारक, जिसे पूर्व दोषों से मुक्त श्रेष्ठ हक मिलता है।',
    simplifiedPoints: [
      'Mere acknowledgment of debt ("Mr. B, I.O.U. ₹10,000") is NOT a Promissory Note unless accompanied by an express promise to pay!',
      'Cheque vs. Bill of Exchange: A Cheque is ALWAYS drawn on a banker, ALWAYS payable on demand (requires no acceptance and gets zero days of grace; valid for 3 months per RBI directive), and can be crossed (Secs. 123–131: General, Special, Account Payee, and "Not Negotiable" crossing—Sec. 130 stops transferor from giving better title than he had!).',
    ],
    hindiPoints: [
      'केवल ऋण की अभिस्वीकृति ("I.O.U. ₹10,000") वचन-पत्र नहीं है जब तक भुगतान का स्पष्ट वचन न हो।',
      'धारा 130 ("अपरक्राम्य / Not Negotiable" रेखांकन): यह चेक के अंतरण को नहीं रोकता, पर उसकी विशेष परक्राम्यता समाप्त कर देता है (अंतरिती को अंतरक से बेहतर हक नहीं मिलता)।',
    ],
    tags: ['Promissory Note', 'Cheque', 'Holder in Due Course', 'Not Negotiable Crossing'],
  },
  {
    id: 'nia-sec-138-148',
    statuteId: 'nia',
    sectionLabel: 'Sections 138 – 148',
    hindiSectionLabel: 'धारा 138 – 148',
    numberKey: '138',
    chapter: 'Chapter XVII — Dishonour of Cheque for Insufficiency of Funds (Secs. 138–148)',
    hindiChapter: 'अध्याय 17 — खाते में अपर्याप्त राशि के कारण चेक का अनादरण (धारा 138–148)',
    title: 'Section 138 Cheque Bounce Timeline, Reverse Presumption (Sec. 139), Vicarious Corporate Liability & 20% Interim Relief',
    hindiTitle: 'धारा 138 चेक बाउंस की समय-सारणी, धारा 139 उपधारणा, कंपनी दायित्व (धारा 141) एवं 20% अंतरिम प्रतिकर',
    importance: 'landmark',
    statutoryText:
      'Section 138 penalizes dishonour of a cheque drawn for discharge (in whole or part) of any legally enforceable debt or liability with imprisonment up to 2 YEARS, or fine up to TWICE the cheque amount, or both—subject to strict statutory timelines: (a) Cheque presented within validity period (3 months); (b) Payee/HDC issues written Demand Notice within 30 DAYS of receipt of bank return memo; (c) Drawer fails to make payment within 15 DAYS of receipt of notice; and (d) Complaint filed before JMFC/MM within 1 MONTH from expiry of the 15-day grace period (Sec. 142, condonable for sufficient cause). Sec. 139 presumes cheque was received for legally enforceable debt. Sec. 141 governs offences by companies. Secs. 143A & 148 empower Trial/Appellate Courts to grant up to 20% interim compensation / minimum 20% appellate deposit!',
    hindiText:
      'धारा 138: वैध रूप से प्रवर्तनीय ऋण/दायित्व के भुगतान हेतु दिए गए चेक के अनादरण पर 2 वर्ष तक का कारावास या चेक राशि के दोगुने तक जुर्माना या दोनों। अनिवार्य समय-सीमा: (1) वैधता अवधि (3 माह) में प्रस्तुति; (2) बैंक मेमो प्राप्ति से 30 दिन में लिखित नोटिस; (3) नोटिस प्राप्ति से 15 दिन में भुगतान करने में विफलता; तथा (4) 15 दिन बीतने के 1 माह के भीतर मजिस्ट्रेट के समक्ष परिवाद (धारा 142)। धारा 143क व 148 में 20% अंतरिम प्रतिकर/जमा का प्रावधान है।',
    simplifiedPoints: [
      '"Stop Payment", "Account Closed", and "Signatures Differ" dishonours ALSO attract Section 138 liability (Modi Cements Ltd. v. Kuchil Kumar Nandi; Laxmi Dyechem v. State of Gujarat)!',
      'Territorial Jurisdiction Rule (Sec. 142(2), inserted by 2015 Amendment): For cheques delivered for collection through an account, ONLY the Court within whose local jurisdiction the branch of the PAYEE’S BANK (where payee maintains account) is situated has jurisdiction; for across-the-counter presentation, the drawee bank branch location governs.',
      'Dishonour of a cheque given purely as a gift/charity or time-barred debt (without written revival) does NOT attract Sec. 138 since there is no "legally enforceable debt or liability".',
    ],
    hindiPoints: [
      '"स्टॉप पेमेंट", "खाता बंद होना" या "हस्ताक्षर भिन्न होना" भी धारा 138 की परिधि में आते हैं (लक्ष्मी डाईकेम केस)।',
      '2015 संशोधन (धारा 142(2)) के अनुसार खाते के माध्यम से जमा चेक में क्षेत्राधिकार "पाने वाले (Payee) की बैंक शाखा" के स्थानीय न्यायालय का होता है।',
    ],
    landmarkCase: {
      name: 'Rangappa v. Sri Mohan & Dashrath Rupsingh Rathod (followed by 2015 Amendment)',
      citation: '(2010) 11 SCC 441',
      principle: 'Presumption under Section 139 includes a presumption that there exists a legally enforceable debt or liability, rebuttable by the accused on preponderance of probabilities (Rangappa).',
      hindiPrinciple: 'धारा 139 की उपधारणा में यह भी शामिल है कि विधिक रूप से प्रवर्तनीय ऋण विद्यमान है, जिसका खंडन अभियुक्त संभाव्यता की प्रबलता के आधार पर कर सकता है (रंगप्पा केस)।',
    },
    tags: ['Section 138 Cheque Bounce', '30-15-30 Timeline', 'Section 139 Presumption', 'Payee Bank Jurisdiction'],
  },

  // ================= CONSUMER PROTECTION, RTI & IT / DPDP LAWS =================
  {
    id: 'cpa-2019-core',
    statuteId: 'consumer-rti-cyber',
    sectionLabel: 'CPA 2019: Secs. 2, 10, 34–58 & 82',
    hindiSectionLabel: 'उपभोक्ता संरक्षण 2019: धारा 2, 10, 34–58 एवं 82',
    numberKey: '34',
    chapter: 'Consumer Protection Act, 2019 — Consumer Rights, Three-Tier Jurisdiction & Product Liability',
    hindiChapter: 'उपभोक्ता संरक्षण अधिनियम, 2019 — छह अधिकार, त्रि-स्तरीय आयोग एवं उत्पाद दायित्व',
    title: 'Six Consumer Rights, E-Commerce Inclusion, Revised Pecuniary Jurisdiction & Product Liability',
    hindiTitle: 'छह उपभोक्ता अधिकार, ई-कॉमर्स समावेशन, संशोधित आर्थिक क्षेत्राधिकार एवं उत्पाद दायित्व',
    importance: 'core',
    statutoryText:
      'Replaces CPA 1986. Sec. 2(7) defines "Consumer" to expressly include offline AND online transactions via electronic means, teleshopping, direct selling, or multi-level marketing—EXCLUDING persons buying goods/hiring services for resale or any commercial purpose (self-employment for livelihood is INCLUDED!). Sec. 2(9) codifies 6 Consumer Rights. Sec. 10 establishes the Central Consumer Protection Authority (CCPA) to investigate class violations, recall unsafe goods, and penalize misleading ads (including celebrity endorsers!). Revised Pecuniary Jurisdiction (2021 Rules based on CONSIDERATION ACTUALLY PAID, not inflated claim value!): District Commission up to ₹50 Lakh; State Commission >₹50 Lakh to ₹2 Crore; National Commission >₹2 Crore. Chapter VI (Secs. 82–87) introduces strict Product Liability against manufacturers, service providers, and product sellers.',
    hindiText:
      'धारा 2(7) "उपभोक्ता" में ऑनलाइन ई-कॉमर्स व टेलीशॉपिंग शामिल हैं (पुनर्विक्रय या वाणिज्यिक उद्देश्य बाहर हैं, किंतु स्व-रोजगार द्वारा आजीविका शामिल है)। धारा 2(9) में 6 उपभोक्ता अधिकार हैं। धारा 10 में केंद्रीय उपभोक्ता संरक्षण प्राधिकरण (CCPA) का गठन है। संशोधित आर्थिक क्षेत्राधिकार (वास्तविक चुकाए गए प्रतिफल के आधार पर): जिला आयोग ₹50 लाख तक; राज्य आयोग ₹50 लाख से ₹2 करोड़ तक; राष्ट्रीय आयोग ₹2 करोड़ से अधिक! परिवाद दाखिल करने की परिसीमा 2 वर्ष है (धारा 69), तथा अब उपभोक्ता अपने निवास या कार्यस्थल के आयोग में भी ई-दाखिल (e-Daakhil) कर सकता है!',
    simplifiedPoints: [
      'Major Citizen Relief: Unlike the 1986 Act where consumer had to sue where seller resided/cause of action arose, CPA 2019 allows filing a complaint where the COMPLAINANT RESIDES OR PERSONALLY WORKS FOR GAIN, plus online filing via e-Daakhil!',
      'Limitation Period (Sec. 69): 2 years from date on which cause of action arises (condonable for sufficient cause).',
      'Medical Services under Sec. 2(42) remain covered unless rendered completely free of charge everywhere (Indian Medical Association v. V.P. Shantha; Supreme Court in Bar of Indian Lawyers v. D.K. Gandhi, 2024 held advocates’ legal services are sui generis professional services NOT covered under CPA!).',
    ],
    hindiPoints: [
      'उपभोक्ता अब अपने स्वयं के निवास-स्थान या कार्यस्थल के जिला आयोग में भी ऑनलाइन (e-Daakhil) शिकायत दर्ज कर सकता है!',
      'बार ऑफ इंडियन लॉयर्स बनाम डी.के. गांधी (2024) में सर्वोच्च न्यायालय ने निर्णय दिया कि अधिवक्ताओं (Advocates) की विधिक सेवाएँ उपभोक्ता संरक्षण अधिनियम के दायरे में नहीं आतीं।',
    ],
    landmarkCase: {
      name: 'Indian Medical Association v. V.P. Shantha & Bar of Indian Lawyers v. D.K. Gandhi',
      citation: '(1995) 6 SCC 651 / 2024 INSC 410',
      principle: 'Paid medical healthcare falls under "service" in CPA (V.P. Shantha); advocates’ professional representation is a contract of personal service/sui generis profession outside CPA 2019 (D.K. Gandhi, 2024).',
      hindiPrinciple: 'सशुल्क चिकित्सा सेवा उपभोक्ता कानून के अधीन है (वी.पी. शांता); किंतु वकीलों की वकालत सेवा उपभोक्ता अधिनियम से बाहर है (डी.के. गांधी, 2024)।',
    },
    tags: ['Consumer Protection 2019', '50L-2Cr Jurisdiction', 'CCPA', 'Product Liability'],
  },
  {
    id: 'rti-2005-core',
    statuteId: 'consumer-rti-cyber',
    sectionLabel: 'RTI Act 2005: Secs. 3, 6, 7, 8, 19 & 20',
    hindiSectionLabel: 'सूचना का अधिकार 2005: धारा 3, 6, 7, 8, 19 एवं 20',
    numberKey: '7',
    chapter: 'Right to Information Act, 2005 — Citizen Transparency, 30-Day / 48-Hour Rule & Exemptions',
    hindiChapter: 'सूचना का अधिकार अधिनियम, 2005 — 30 दिन / 48 घंटे की समय-सीमा, अपवाद एवं शास्ति',
    title: 'No Reasons Required (Sec. 6), 30-Day & 48-Hour Life/Liberty Disposal (Sec. 7), Sec. 8 Exemptions & PIO Penalty',
    hindiTitle: 'कारण बताना अनावश्यक (धारा 6), 30 दिन व जीवन/स्वतंत्रता में 48 घंटे नियम (धारा 7), धारा 8 छूट एवं PIO दंड',
    importance: 'landmark',
    statutoryText:
      'Operationalizes the Fundamental Right to Know rooted in Article 19(1)(a). Sec. 3 grants all citizens the right to information held by Public Authorities (Sec. 2(h)). Sec. 6(2): An applicant making request for information SHALL NOT BE REQUIRED TO GIVE ANY REASON for requesting the information or any other personal details except contact details! Sec. 7(1): PIO shall provide information as expeditiously as possible and within 30 DAYS of receipt—PROVIDED that where information sought concerns the LIFE OR LIBERTY of a person, the same shall be provided within 48 HOURS! (BPL applicants pay ZERO fee; failure to reply in 30 days = deemed refusal, supplying info free of charge under Sec. 7(6)). Sec. 8(1)(a)–(j) lists exemptions (sovereignty, cabinet papers, trade secrets, fiduciary, personal privacy under 8(1)(j) unless larger public interest justifies). Sec. 19 provides First Appeal (within 30 days to Departmental Appellate Authority) & Second Appeal (within 90 days to CIC/SIC). Sec. 20 imposes ₹250/day penalty up to ₹25,000 personally on erring PIO!',
    hindiText:
      'अनुच्छेद 19(1)(क) में निहित जानने के अधिकार को साकार करता है। धारा 6(2): आवेदक को सूचना माँगने का कोई कारण बताने की आवश्यकता नहीं है! धारा 7(1): जन सूचना अधिकारी (PIO) को 30 दिन के भीतर सूचना देनी होती है—किंतु यदि सूचना किसी व्यक्ति के "जीवन या स्वतंत्रता" से संबंधित हो, तो 48 घंटे के भीतर देना अनिवार्य है! धारा 8(1) में 10 छूटें हैं। धारा 19 में प्रथम अपील (30 दिन) व द्वितीय अपील (90 दिन में CIC/SIC को) तथा धारा 20 में दोषी PIO पर ₹250 प्रतिदिन (अधिकतम ₹25,000) का अर्थदंड है।',
    simplifiedPoints: [
      'Office of the Chief Justice of India IS a "Public Authority" under the RTI Act, subject to balancing judicial independence and right to privacy/proportionality under Sec. 8(1)(j) (Central Public Information Officer, Supreme Court v. Subhash Chandra Agarwal, 2019 — 5-Judge Bench).',
      'Political parties & private bodies not substantially financed by government fall outside Sec. 2(h), whereas NGOs substantially financed directly/indirectly by government funds ARE Public Authorities (DAV College Trust v. Director of Public Instructions).',
    ],
    hindiPoints: [
      'भारत के मुख्य न्यायाधीश (CJI) का कार्यालय भी RTI के तहत "लोक प्राधिकारी" है, जहाँ न्यायिक स्वतंत्रता व निजता में संतुलन रखा जाता है (सुभाष चंद्र अग्रवाल केस, 2019)।',
    ],
    landmarkCase: {
      name: 'CPIO, Supreme Court of India v. Subhash Chandra Agarwal',
      citation: '(2020) 5 SCC 481',
      principle: '5-Judge Constitution Bench held transparency does not undermine judicial independence; CJI’s office is a public authority under RTI Act subject to Section 8(1)(j) proportionality balancing.',
      hindiPrinciple: 'पारदर्शिता न्यायिक स्वतंत्रता को कम नहीं करती; CJI का कार्यालय RTI अधिनियम के अधीन लोक प्राधिकारी है।',
    },
    tags: ['RTI Act 2005', '48 Hours Life & Liberty', 'No Reason Sec 6(2)', 'Rs 25000 PIO Penalty'],
  },
  {
    id: 'it-dpdp-core',
    statuteId: 'consumer-rti-cyber',
    sectionLabel: 'IT Act 2000 & DPDP Act 2023',
    hindiSectionLabel: 'आईटी अधिनियम 2000 एवं डीपीडीपी अधिनियम 2023',
    numberKey: '66',
    chapter: 'Cyber Law & Digital Personal Data Protection — Electronic Signatures, Cyber Fraud, Safe Harbour & Privacy',
    hindiChapter: 'साइबर विधि एवं डिजिटल व्यक्तिगत डेटा संरक्षण — साइबर अपराध, मध्यवर्ती संरक्षण एवं डेटा अधिकार',
    title: 'IT Act Cyber Offences (Secs. 43, 66, 66C, 66D, 66F, 67), Sec. 79 Safe Harbour & DPDP Act 2023 Data Rights',
    hindiTitle: 'आईटी अधिनियम साइबर अपराध (धारा 43, 66, 66C, 66D, 66F), धारा 79 संरक्षण एवं डीपीडीपी अधिनियम 2023',
    importance: 'core',
    statutoryText:
      'Information Technology Act, 2000 grants legal recognition to electronic records & digital/electronic signatures (Secs. 3–5). Key Cyber Provisions: Sec. 43 & 66 (unauthorized access/hacking/data theft — up to 3 yrs / ₹5L), Sec. 66C (Identity Theft — password/electronic signature misuse), Sec. 66D (Cheating by personation using computer resource — phishing/deepfake fraud), Sec. 66E (violation of bodily privacy), Sec. 66F (Cyber Terrorism — up to life imprisonment), Secs. 67/67A/67B (obscene/sexually explicit/CSAM content). Sec. 79 grants Conditional Safe Harbour to Intermediaries subject to due diligence and takedown upon Court/Government order (Shreya Singhal). Digital Personal Data Protection (DPDP) Act, 2023 regulates processing of digital personal data based on free, specific, informed, unconditional & unambiguous Consent (or legitimate uses), creates Data Principal Rights (access, correction, erasure, grievance redressal, nomination), imposes heightened duties on Significant Data Fiduciaries, bans tracking/behavioural monitoring of children, and empowers the Data Protection Board of India to levy civil penalties up to ₹250 CRORE for security-safeguard breaches!',
    hindiText:
      'सूचना प्रौद्योगिकी अधिनियम, 2000 इलेक्ट्रॉनिक अभिलेखों व डिजिटल हस्ताक्षरों को विधिक मान्यता देता है। प्रमुख धाराएँ: धारा 43 व 66 (हैकिंग/डेटा चोरी), धारा 66C (पहचान की चोरी), धारा 66D (कंप्यूटर द्वारा प्रतिरूपण से ठगी/फिशिंग), धारा 66F (साइबर आतंकवाद — आजीवन कारावास), और धारा 79 (सोशल मीडिया/मध्यवर्तियों को सशर्त सेफ हार्बर संरक्षण)। डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम, 2023 डेटा प्रिंसिपल (नागरिक) को सहमति, सुधार, विलोपन (Erasure) व नामांकन के अधिकार देता है और डेटा सुरक्षा भंग पर ₹250 करोड़ तक के दंड का प्रावधान करता है!',
    simplifiedPoints: [
      'Remember: Section 66A of the IT Act ("offensive online messages") was STRUCK DOWN IN ITS ENTIRETY as unconstitutional under Article 19(1)(a) in Shreya Singhal v. Union of India (2015)—no FIR can legally be registered under Sec. 66A!',
      'Under Section 79 IT Act (Shreya Singhal reading down), an intermediary loses Safe Harbour ONLY when it fails to expeditiously remove unlawful content after receiving an actual Court Order or Government notification (not private complaints alone, except specific urgent 24-hour non-consensual intimate imagery takedown rules under IT Rules 2021!).',
    ],
    hindiPoints: [
      'याद रखें: आईटी एक्ट की धारा 66A को सर्वोच्च न्यायालय ने श्रेया सिंघल बनाम भारत संघ (2015) में पूर्णतः असंवैधानिक घोषित कर निरस्त कर दिया है!',
      'DPDP अधिनियम, 2023 बच्चों के डेटा की ट्रैकिंग/व्यवहारगत निगरानी पर रोक लगाता है और डेटा सुरक्षा चूक पर ₹250 करोड़ तक की शास्ति निर्धारित करता है।',
    ],
    tags: ['Cyber Crime', 'Section 66C 66D', 'Safe Harbour Sec 79', 'DPDP Act 2023'],
  },
];
