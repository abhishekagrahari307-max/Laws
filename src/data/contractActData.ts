import { LegalProvision } from '../types/legal';

export const CONTRACT_ACT_PROVISIONS: LegalProvision[] = [
  {
    id: 'ica-sec-2',
    statuteId: 'contract',
    sectionLabel: 'Section 2(a)–2(j)',
    hindiSectionLabel: 'धारा 2(क)–2(ञ)',
    numberKey: '2',
    chapter: 'Preliminary — Interpretation Clause (Secs. 1–2)',
    hindiChapter: 'प्रारंभिक — निर्वचन खंड (धारा 1–2)',
    title: 'Foundational Definitions: Proposal, Promise, Consideration, Agreement, Contract, Void & Voidable',
    hindiTitle: 'मूलभूत परिभाषाएँ: प्रस्थापना (प्रस्ताव), वचन, प्रतिफल, करार, संविदा, शून्य एवं शून्यकरणीय',
    importance: 'landmark',
    statutoryText:
      'Sec. 2(a) Proposal/Offer: signifying willingness to do or abstain with a view to obtaining assent. Sec. 2(b) Promise: accepted proposal. Sec. 2(d) Consideration: when, at the desire of the promisor, the promisee or any other person has done/abstained, does/abstains, or promises to do/abstain from doing something. Sec. 2(e) Agreement: every promise and every set of promises forming the consideration for each other. Sec. 2(g) Void Agreement: an agreement not enforceable by law. Sec. 2(h) Contract: an agreement enforceable by law. Sec. 2(i) Voidable Contract: enforceable by law at the option of one or more parties, not at the option of the other(s). Sec. 2(j): A contract which ceases to be enforceable by law becomes void when it ceases to be enforceable.',
    hindiText:
      'धारा 2(क) प्रस्थापना (Offer): दूसरे की अनुमति प्राप्त करने की दृष्टि से किसी कार्य को करने या न करने की रजामंदी संज्ञापित करना। धारा 2(ख) वचन: स्वीकृत प्रस्थापना। धारा 2(घ) प्रतिफल (Consideration): वचनदाता की वांछा पर वचनग्रहीता या किसी अन्य व्यक्ति द्वारा भूत, वर्तमान या भविष्य में किया गया कार्य/प्रविरति। धारा 2(ङ) करार (Agreement): वचन + पारस्परिक प्रतिफल। धारा 2(ज) संविदा (Contract): विधि द्वारा प्रवर्तनीय करार। धारा 2(झ) शून्यकरणीय संविदा और धारा 2(ञ) प्रवर्तनीय न रहने पर शून्य हो जाने वाली संविदा।',
    simplifiedPoints: [
      'Core Formula: Contract [Sec. 2(h)] = Agreement [Sec. 2(e)] + Enforceability by Law [Sec. 10].',
      'All contracts are agreements, but all agreements are NOT contracts (social/domestic agreements lack intention to create legal relations).',
      'Under Indian Law (Sec. 2(d)), consideration may move from the promisee OR "any other person" (stranger to consideration can sue if party to contract — Chinnaya v. Ramayya), unlike strict English Law.',
      'Past, Present (Executed), and Future (Executory) consideration are ALL valid in India, unlike English Law where past consideration is generally no consideration.',
    ],
    hindiPoints: [
      'मूल सूत्र: संविदा [धारा 2(ज)] = करार [धारा 2(ङ)] + विधिक प्रवर्तनीयता [धारा 10]।',
      'सभी संविदाएँ करार होती हैं, किंतु सभी करार संविदा नहीं होते (सामाजिक/पारिवारिक करारों में विधिक संबंध बनाने का आशय नहीं होता)।',
      'भारतीय विधि में प्रतिफल वचनग्रहीता या किसी अन्य व्यक्ति (तीसरे व्यक्ति) की ओर से भी दिया जा सकता है (चिन्नैया बनाम रमैया), और भूतकालीन प्रतिफल भी मान्य है।',
    ],
    illustration:
      'A invites B to dinner; B accepts, but A fails to host. This is a social agreement, not a contract under Sec. 2(h), because there was no intention to create legal obligations.',
    hindiIllustration:
      'A, B को रात्रिभोज पर आमंत्रित करता है और B स्वीकार करता है, पर A भोजन नहीं कराता। यह केवल सामाजिक करार है, धारा 2(ज) के अधीन संविदा नहीं।',
    landmarkCase: {
      name: 'Balfour v. Balfour & Chinnaya v. Ramayya',
      citation: '[1919] 2 KB 571 / (1882) ILR 4 Mad 137',
      principle: 'Domestic agreements presume no legal intention (Balfour); in India, consideration may move from a third party at the desire of the promisor (Chinnaya).',
      hindiPrinciple: 'घरेलू करारों में विधिक आशय की उपधारणा नहीं होती (बाल्फोर); भारत में प्रतिफल तीसरे व्यक्ति से भी आ सकता है (चिन्नैया)।',
    },
    tags: ['Definitions', 'Offer', 'Consideration', 'Contract Formula'],
  },
  {
    id: 'ica-sec-3-9',
    statuteId: 'contract',
    sectionLabel: 'Sections 3 – 9',
    hindiSectionLabel: 'धारा 3 – 9',
    numberKey: '4',
    chapter: 'Chapter I — Communication, Acceptance and Revocation of Proposals (Secs. 3–9)',
    hindiChapter: 'अध्याय 1 — प्रस्थापनाओं की संसूचना, प्रतिग्रहण एवं प्रतिसंहरण (धारा 3–9)',
    title: 'General Offer, Invitation to Offer, Postal Rule of Communication & Revocation',
    hindiTitle: 'सामान्य प्रस्ताव, प्रस्ताव हेतु आमंत्रण, संसूचना का डाक नियम एवं प्रतिसंहरण',
    importance: 'landmark',
    statutoryText:
      'Communication of proposal is complete when it comes to the knowledge of the person to whom it is made (Sec. 4). Communication of acceptance is complete—as against the proposer, when put in a course of transmission to him so as to be out of the power of the acceptor; as against the acceptor, when it comes to the knowledge of the proposer (Sec. 4). A proposal may be revoked at any time before communication of its acceptance is complete as against the proposer, but not afterwards (Sec. 5). Acceptance must be absolute and unqualified (Sec. 7 — Mirror Image Rule). Performance of conditions of a proposal is acceptance (Sec. 8). Promises may be express or implied (Sec. 9).',
    hindiText:
      'प्रस्ताव की संसूचना तब पूर्ण होती है जब वह उस व्यक्ति के ज्ञान में आ जाए जिसे वह किया गया है (धारा 4)। प्रतिग्रहण (Acceptance) की संसूचना प्रस्तावक के विरुद्ध तब पूर्ण होती है जब स्वीकर्ता उसे पारेषण (डाक) के अनुक्रम में डाल देता है; और स्वीकर्ता के विरुद्ध तब जब वह प्रस्तावक के ज्ञान में आ जाए। प्रतिग्रहण आत्यंतिक और अविशेषित होना चाहिए (धारा 7)। प्रस्ताव की शर्तों का पालन ही प्रतिग्रहण है (धारा 8)।',
    simplifiedPoints: [
      'Offer vs. Invitation to Offer: Price tags in a self-service store, auction notices, menus, and company prospectuses are Invitations to Offer, NOT offers (Pharmaceutical Society v. Boots Cash Chemists; Harvey v. Facey).',
      'General Offer (Carlill v. Carbolic Smoke Ball Co.): Offer made to the public at large can be accepted by anyone who performs its stipulated conditions with knowledge of the offer (Sec. 8).',
      'An acceptance without knowledge of the offer is NO acceptance (Lalman Shukla v. Gauri Dutt).',
      'Mere mental resolve or silence cannot be prescribed as a mode of acceptance (Felthouse v. Bindley).',
      'Instantaneous Communication (Telephone/Telex/Email): Contract is concluded where and when acceptance is actually received/heard by the offeror (Bhagwandas Goverdhandas Kedia v. Girdharilal Parshottamdas).',
    ],
    hindiPoints: [
      'प्रस्ताव बनाम प्रस्ताव का आमंत्रण: दुकान में मूल्य-सूची, नीलामी की सूचना या प्रॉस्पेक्टस केवल प्रस्ताव का आमंत्रण हैं, प्रस्ताव नहीं।',
      'सामान्य प्रस्ताव (कार्लिल केस): आम जनता को किए गए प्रस्ताव की शर्तों का ज्ञानपूर्वक पालन करना ही वैध स्वीकृति है (धारा 8)।',
      'प्रस्ताव की जानकारी के बिना किया गया कार्य वैध प्रतिग्रहण नहीं होता (लालमन शुक्ला बनाम गौरी दत्त)।',
      'टेलीफोन/त्वरित माध्यम में संविदा वहीं पूर्ण होती है जहाँ प्रस्तावक को स्वीकृति प्राप्त/सुनाई होती है (भगवानदास केडिया केस)।',
    ],
    illustration:
      'A proposes by letter to sell his house to B. B posts his letter of acceptance on 10th May, which reaches A on 14th May. A is bound on 10th May; B is bound on 14th May.',
    hindiIllustration:
      'A पत्र द्वारा B को मकान बेचने का प्रस्ताव भेजता है। B 10 मई को स्वीकृति-पत्र डाक में डालता है जो A को 14 मई को मिलता है। A 10 मई से तथा B 14 मई से आबद्ध होता है।',
    landmarkCase: {
      name: 'Carlill v. Carbolic Smoke Ball Co. & Lalman Shukla v. Gauri Dutt',
      citation: '[1893] 1 QB 256 / (1913) 11 ALJ 489',
      principle: 'General offer is accepted by performing conditions (Carlill); acting in ignorance of a reward offer confers no contractual right (Lalman Shukla).',
      hindiPrinciple: 'सामान्य प्रस्ताव शर्तों के पालन से स्वीकार होता है (कार्लिल); प्रस्ताव के ज्ञान के बिना इनाम का दावा नहीं किया जा सकता (लालमन शुक्ला)।',
    },
    tags: ['General Offer', 'Postal Rule', 'Invitation to Offer', 'Revocation'],
  },
  {
    id: 'ica-sec-10-12',
    statuteId: 'contract',
    sectionLabel: 'Sections 10, 11 & 12',
    hindiSectionLabel: 'धारा 10, 11 एवं 12',
    numberKey: '11',
    chapter: 'Chapter II — Essential Elements & Capacity to Contract (Secs. 10–12)',
    hindiChapter: 'अध्याय 2 — वैध संविदा के आवश्यक तत्व एवं सक्षमता (धारा 10–12)',
    title: 'What Agreements Are Contracts & Minor’s Agreement Void Ab Initio',
    hindiTitle: 'कौन से करार संविदा हैं तथा अवयस्क (Minor) का करार प्रारंभ से ही शून्य (Void ab initio)',
    importance: 'landmark',
    statutoryText:
      'All agreements are contracts if they are made by the free consent of parties competent to contract, for a lawful consideration and with a lawful object, and are not hereby expressly declared to be void (Sec. 10). Every person is competent to contract who is of the age of majority according to the law to which he is subject (18 years under Indian Majority Act, 1875), and who is of sound mind (Sec. 12), and is not disqualified from contracting by any law (Sec. 11).',
    hindiText:
      'सभी करार संविदा हैं यदि वे संविदा करने के लिए सक्षम पक्षकारों की स्वतंत्र सम्मति से, विधिपूर्ण प्रतिफल और विधिपूर्ण उद्देश्य के लिए किए जाते हैं, और इस अधिनियम द्वारा अभिव्यक्त रूप से शून्य घोषित नहीं हैं (धारा 10)। प्रत्येक व्यक्ति जो वयस्क हो (18 वर्ष), स्वस्थचित्त हो (धारा 12) तथा विधि द्वारा निरर्हित न हो, संविदा के लिए सक्षम है (धारा 11)।',
    simplifiedPoints: [
      'A Minor’s agreement is absolutely VOID AB INITIO (void from the very beginning), NOT merely voidable (Mohori Bibee v. Dharmodas Ghose, 1903).',
      'No Ratification on attaining majority: Since a minor’s agreement is dead from inception, it cannot be ratified at age 18.',
      'No Estoppel against a Minor: Even if a minor fraudulently misrepresents age, he can still plead minority, though under Specific Relief Act Sec. 33 the Court may equitably order restitution of traceable benefits/property.',
      'A minor CAN be a beneficiary/promisee (e.g., mortgagee in whose favour full consideration has already moved), admitted to benefits of partnership (Sec. 30 Partnership Act), or bind his estate for "Necessaries" supplied under Section 68.',
    ],
    hindiPoints: [
      'अवयस्क (Minor) के साथ किया गया करार प्रारंभ से ही पूर्णतः शून्य (Void ab initio) होता है, केवल शून्यकरणीय नहीं (मोहोरी बीबी बनाम धर्मदास घोष)।',
      'वयस्क होने पर पूर्व के शून्य करार का अनुसमर्थन (Ratification) नहीं किया जा सकता।',
      'अवयस्क के विरुद्ध विबंध (Estoppel) लागू नहीं होता; किंतु अवयस्क लाभार्थी (Beneficiary) बन सकता है और जीवन-आवश्यक वस्तुओं (धारा 68) हेतु उसकी संपत्ति उत्तरदायी होती है।',
    ],
    landmarkCase: {
      name: 'Mohori Bibee v. Dharmodas Ghose',
      citation: '(1903) 30 IA 114 (Privy Council)',
      principle: 'Settled forever that under Sections 10 and 11 of the Indian Contract Act, a contract by a minor is absolutely void ab initio and wholly unenforceable.',
      hindiPrinciple: 'प्रिवी काउंसिल ने स्थापित किया कि अवयस्क द्वारा की गई संविदा प्रारंभ से ही पूर्णतः शून्य (Void ab initio) होती है।',
    },
    tags: ['Capacity', 'Minor Agreement', 'Mohori Bibee', 'Sound Mind'],
  },
  {
    id: 'ica-sec-13-22',
    statuteId: 'contract',
    sectionLabel: 'Sections 13 – 22',
    hindiSectionLabel: 'धारा 13 – 22',
    numberKey: '14',
    chapter: 'Chapter II — Free Consent & Vitiating Factors (Secs. 13–22)',
    hindiChapter: 'अध्याय 2 — स्वतंत्र सम्मति एवं दूषित करने वाले तत्व (धारा 13–22)',
    title: 'Consensus Ad Idem & Free Consent: Coercion, Undue Influence, Fraud, Misrepresentation & Mistake',
    hindiTitle: 'सम्मति एवं स्वतंत्र सम्मति: प्रपीड़न, असम्यक् असर, कपट, दुर्व्यपदेशन एवं भूल',
    importance: 'landmark',
    statutoryText:
      'Consent (Sec. 13): agreeing upon the same thing in the same sense (consensus ad idem). Consent is Free (Sec. 14) when NOT caused by: (1) Coercion (Sec. 15 — committing/threatening any act forbidden by Penal Code or unlawful detaining of property); (2) Undue Influence (Sec. 16 — dominating the will of the other for unfair advantage); (3) Fraud (Sec. 17 — active concealment, promise made without intention of performing, intentional deception); (4) Misrepresentation (Sec. 18 — innocent unwarranted assertion or breach of duty without intent to deceive); or (5) Mistake (Secs. 20–22).',
    hindiText:
      'सम्मति (धारा 13): एक ही बात पर एक ही भाव में सहमत होना। सम्मति स्वतंत्र (धारा 14) तब कहलाती है जब वह इन पाँच से कारित न हो: (1) प्रपीड़न (धारा 15 — दंड संहिता द्वारा निषिद्ध कार्य या संपत्ति का अवैध निरोध), (2) असम्यक् असर (धारा 16 — इच्छा को अधिशासित कर अनुचित लाभ), (3) कपट (धारा 17 — धोखा देने के आशय से मिथ्या कथन या बिना पालन के आशय के वचन), (4) दुर्व्यपदेशन (धारा 18 — निर्दोष अज्ञानवश गलत कथन), या (5) भूल (धारा 20–22)।',
    simplifiedPoints: [
      'Effect on Contract: Coercion, Fraud & Misrepresentation make the contract VOIDABLE at the option of the aggrieved party (Sec. 19); Undue Influence makes it VOIDABLE under Sec. 19A.',
      'Threat to commit suicide amounts to Coercion under Section 15 (Chikkam Ammiraju v. Chikkam Seshamma); Coercion may proceed from or be directed against a stranger, and Penal Code need not be in force at the place where coercion is employed.',
      'Mere silence is NOT fraud unless there is a legal duty to speak (uberrimae fidei contracts like insurance) or silence is itself equivalent to speech (Explanation to Sec. 17).',
      'Bilateral Mistake of Essential Fact (Sec. 20) renders the agreement VOID, whereas Unilateral Mistake of Fact (Sec. 22) and Mistake of Indian Law (Sec. 21) do NOT make a contract voidable (Mistake of Foreign Law is treated like Mistake of Fact!).',
    ],
    hindiPoints: [
      'प्रपीड़न, असम्यक् असर, कपट और दुर्व्यपदेशन से प्रभावित संविदा पीड़ित पक्षकार के विकल्प पर शून्यकरणीय (Voidable) होती है (धारा 19, 19क)।',
      'आत्महत्या की धमकी देना धारा 15 के अंतर्गत प्रपीड़न (Coercion) माना गया है (चिक्कम अम्मीराजू केस)।',
      'केवल मौन रहना सामान्यतः कपट नहीं है, जब तक बोलने का विधिक कर्तव्य न हो या मौन स्वयं कथन के समतुल्य न हो।',
      'उभयपक्षीय आवश्यक तथ्य की भूल से करार शून्य (धारा 20) होता है; परंतु एकपक्षीय भूल (धारा 22) या भारतीय विधि की भूल (धारा 21) से संविदा शून्य नहीं होती।',
    ],
    illustration:
      'A agrees to buy from B a certain horse. Unknown to both parties, the horse was dead at the time of the bargain. The agreement is VOID under Section 20 due to bilateral mistake of essential fact.',
    hindiIllustration:
      'A, B से एक विशिष्ट घोड़ा खरीदने का करार करता है। सौदे के समय दोनों पक्षों की जानकारी के बिना घोड़ा मर चुका था। आवश्यक तथ्य की द्विपक्षीय भूल के कारण करार धारा 20 के अधीन शून्य है।',
    landmarkCase: {
      name: 'Chikkam Ammiraju v. Chikkam Seshamma & Derry v. Peek',
      citation: '(1917) ILR 41 Mad 33 / (1889) 14 AC 337',
      principle: 'Threat to commit suicide constitutes Coercion under Sec. 15; Fraud requires false statement made knowingly, without belief in its truth, or recklessly (Derry v. Peek).',
      hindiPrinciple: 'आत्महत्या की धमकी प्रपीड़न है; कपट के लिए जानबूझकर या सत्यता में विश्वास के बिना मिथ्या कथन आवश्यक है।',
    },
    tags: ['Free Consent', 'Coercion', 'Undue Influence', 'Fraud', 'Mistake'],
  },
  {
    id: 'ica-sec-23-25',
    statuteId: 'contract',
    sectionLabel: 'Sections 23, 24 & 25',
    hindiSectionLabel: 'धारा 23, 24 एवं 25',
    numberKey: '25',
    chapter: 'Chapter II — Lawful Object & "No Consideration, No Contract" Exceptions (Secs. 23–25)',
    hindiChapter: 'अध्याय 2 — विधिपूर्ण उद्देश्य एवं "बिना प्रतिफल संविदा शून्य" के अपवाद (धारा 23–25)',
    title: 'Unlawful Consideration/Object (Public Policy) & Three Statutory Exceptions to Consideration',
    hindiTitle: 'अविधिपूर्ण प्रतिफल/लोक नीति एवं बिना प्रतिफल वैध संविदा के अपवाद',
    importance: 'core',
    statutoryText:
      'Section 23 declares consideration or object unlawful if it is forbidden by law, defeats any law, is fraudulent, involves injury to person/property, or the Court regards it as immoral or opposed to public policy (e.g., trading with enemy, stifling criminal prosecution, trafficking in public offices, marriage brokerage). Section 25 states an agreement made without consideration is VOID (ex nudo pacto non oritur actio), UNLESS: (1) Written & registered out of natural love and affection between near relatives; (2) Promise to compensate wholly/partly for past voluntary service; or (3) Written & signed promise to pay a time-barred debt.',
    hindiText:
      'धारा 23 के अनुसार प्रतिफल या उद्देश्य अविधिपूर्ण है यदि वह विधि द्वारा निषिद्ध है, कपटपूर्ण है, अनैतिक है या लोक नीति (Public Policy) के विरुद्ध है। धारा 25 के अनुसार प्रतिफल के बिना करार शून्य है, सिवाय: (1) निकट संबंधियों के बीच नैसर्गिक प्रेम और स्नेह से लिखित व पंजीकृत करार; (2) भूतकालीन स्वैच्छिक सेवा की प्रतिपूर्ति का वचन; (3) परिसीमा-बाधित (Time-barred) ऋण चुकाने का लिखित व हस्ताक्षरित वचन।',
    simplifiedPoints: [
      'Other recognized exceptions where no consideration is required: Completed Gifts (Explanation 1 to Sec. 25), Creation of Agency (Sec. 185), Bailment (gratuitous bailment), and Remission/Promise to extend time (Sec. 63).',
      'Under Section 25(1), BOTH nearness of relationship AND natural love and affection must coexist—a written registered promise executed amidst bitter marital quarrels failed in Rajlukhy Dabee v. Bhootnath Mookerjee!',
      'Under Section 25(3), an oral promise to pay a time-barred debt is void; it MUST be in writing and signed by the debtor or authorized agent.',
    ],
    hindiPoints: [
      'अन्य अपवाद: पूर्ण हो चुका दान (दान में प्रतिफल आवश्यक नहीं), अभिकरण/एजेंसी का सृजन (धारा 185), और परिहार (धारा 63)।',
      'धारा 25(1) में निकट संबंध और स्वाभाविक प्रेम व स्नेह दोनों अनिवार्य हैं (कलह के कारण लिखा गया करार राजलखी देवी केस में अमान्य ठहराया गया)।',
      'काल-बाधित ऋण चुकाने का वचन लिखित एवं हस्ताक्षरित होना अनिवार्य है (धारा 25(3))।',
    ],
    landmarkCase: {
      name: 'Central Inland Water Transport Corp. v. Brojo Nath Ganguly',
      citation: '(1986) 3 SCC 156',
      principle: 'Unconscionable "hire and fire" clauses imposed by parties with grossly unequal bargaining power are void as opposed to Public Policy under Section 23.',
      hindiPrinciple: 'असमान सौदेबाजी की शक्ति वाले पक्षकारों पर थोपी गई मनमानी शर्तें धारा 23 के अंतर्गत लोक नीति के विरुद्ध एवं शून्य हैं।',
    },
    tags: ['Public Policy', 'Nudum Pactum', 'Natural Love & Affection', 'Time-Barred Debt'],
  },
  {
    id: 'ica-sec-26-30',
    statuteId: 'contract',
    sectionLabel: 'Sections 26 – 30',
    hindiSectionLabel: 'धारा 26 – 30',
    numberKey: '27',
    chapter: 'Chapter II — Expressly Declared Void Agreements (Secs. 26–30)',
    hindiChapter: 'अध्याय 2 — अभिव्यक्त रूप से शून्य घोषित करार (धारा 26–30)',
    title: 'Restraint of Marriage, Restraint of Trade, Restraint of Legal Proceedings, Uncertainty & Wagering Agreements',
    hindiTitle: 'विवाह का अवरोध, व्यापार का अवरोध, विधिक कार्यवाहियों का अवरोध, अनिश्चितता एवं पण्य (शर्त/जुआ) करार',
    importance: 'core',
    statutoryText:
      'Sec. 26: Agreement in restraint of marriage of any person (other than a minor) is void. Sec. 27: Every agreement by which anyone is restrained from exercising a lawful profession, trade or business of any kind is to that extent void (Exception: sale of goodwill within reasonable local limits). Sec. 28: Agreements restricting enforcement of legal rights in ordinary tribunals or curtailing statutory limitation periods are void (arbitration clauses & choosing one of two competent courts are valid). Sec. 29: Uncertain agreements are void. Sec. 30: Agreements by way of wager are void (and illegal in states like Maharashtra & Gujarat).',
    hindiText:
      'धारा 26: अवयस्क से भिन्न किसी व्यक्ति के विवाह के अवरोधार्थ करार शून्य है। धारा 27: किसी विधिपूर्ण वृत्ति, व्यापार या कारबार से रोकने वाला करार उस विस्तार तक शून्य है (अपवाद: गुडविल/सुनाम का विक्रय)। धारा 28: विधिक कार्यवाहियों या परिसीमा काल को कम करने वाले करार शून्य हैं (माध्यस्थम/Arbitration वैध है)। धारा 29: अनिश्चित अर्थ वाले करार शून्य हैं। धारा 30: शर्त या बाजी (Wager) के तौर के करार शून्य हैं।',
    simplifiedPoints: [
      'Section 27 in India makes BOTH partial and total restraints of post-employment trade void (unlike English Nordenfelt reasonableness rule), though negative covenants operating DURING active employment are valid (Niranjan Shankar Golikari v. Century Spinning Co.).',
      'Jurisdiction Clauses under Section 28: Parties CANNOT confer jurisdiction on a court that inherently lacks it, but where two or more courts have concurrent jurisdiction, choosing one exclusively ("Courts at Mumbai alone") is valid (A.B.C. Laminart v. A.P. Agencies).',
      'Wagering Agreement (Sec. 30) vs. Insurance Contract: Insurance requires insurable interest and indemnifies actual loss (valid contingent contract); a wager involves pure chance of gain or loss with zero independent interest (void). Collateral transactions to a wager remain valid outside Maharashtra/Gujarat (Gherulal Parakh v. Mahadeodas Maiya).',
    ],
    hindiPoints: [
      'नौकरी छोड़ने के बाद समान व्यवसाय न करने की शर्त (Post-employment non-compete) भारत में धारा 27 के तहत शून्य है, किंतु सेवाकाल के दौरान की शर्त वैध है (निरंजन शंकर गोलिकारी केस)।',
      'जहाँ दो न्यायालयों को क्षेत्राधिकार प्राप्त हो, वहाँ किसी एक को चुनना धारा 28 का उल्लंघन नहीं है (ए.बी.सी. लैमिनार्ट केस)।',
      'बीमा संविदा समाश्रित संविदा (वैध) है, जबकि बाजी/सट्टा करार (Wager) धारा 30 के तहत शून्य है।',
    ],
    landmarkCase: {
      name: 'Niranjan Shankar Golikari v. Century Spinning & Mfg. Co.',
      citation: 'AIR 1967 SC 1098',
      principle: 'Reasonable negative covenants binding an employee during the subsistence of the employment contract do not offend Section 27.',
      hindiPrinciple: 'नियोजन की अवधि के दौरान कर्मचारी को पाबंद करने वाली युक्तियुक्त नकारात्मक शर्तें धारा 27 से बाधित नहीं होतीं।',
    },
    tags: ['Restraint of Trade', 'Wagering', 'Jurisdiction Clause', 'Void Agreements'],
  },
  {
    id: 'ica-sec-31-36-56',
    statuteId: 'contract',
    sectionLabel: 'Sections 31–36 & Section 56',
    hindiSectionLabel: 'धारा 31–36 एवं धारा 56',
    numberKey: '56',
    chapter: 'Chapters III & IV — Contingent Contracts & Doctrine of Frustration (Secs. 31–67)',
    hindiChapter: 'अध्याय 3 एवं 4 — समाश्रित संविदाएँ एवं नैराश्य का सिद्धांत / असंभवता (धारा 31–67)',
    title: 'Contingent Contracts & Supervening Impossibility / Doctrine of Frustration (Sec. 56)',
    hindiTitle: 'समाश्रित संविदाएँ तथा पश्चात्वर्ती असंभवता / नैराश्य का सिद्धांत (धारा 56)',
    importance: 'landmark',
    statutoryText:
      'A Contingent Contract (Sec. 31) is a contract to do or not to do something, if some event, collateral to such contract, does or does not happen (e.g., fire/marine indemnity insurance). Section 56 Para 1: An agreement to do an act impossible in itself is void. Section 56 Para 2 (Doctrine of Frustration): A contract to do an act which, after the contract is made, becomes impossible, or, by reason of some event which the promisor could not prevent, unlawful, becomes VOID when the act becomes impossible or unlawful.',
    hindiText:
      'समाश्रित संविदा (धारा 31) किसी सांपाश्विक अनिश्चित घटना के घटित होने या न होने पर निर्भर वैध संविदा है (जैसे बीमा)। धारा 56 पैरा 1: स्वतः असंभव कार्य करने का करार शून्य है। धारा 56 पैरा 2 (नैराश्य का सिद्धांत): संविदा बनने के पश्चात् यदि कार्य करना असंभव या अविधिपूर्ण हो जाए, तो ऐसी संविदा शून्य हो जाती है।',
    simplifiedPoints: [
      'In Satyabrata Ghose v. Mugneeram Bangur & Co. (1954), the Supreme Court held that "impossible" in Section 56 is NOT restricted to physical or literal impossibility—it includes practical impracticability where an untoward event totally upsets the foundation/object of the contract.',
      'Commercial Hardship ≠ Frustration: Mere rise in raw material prices, strike, freight hike, or reduced profit margin does NOT discharge a contract under Section 56 (Alopi Parshad & Sons v. Union of India; Energy Watchdog v. CERC).',
      'Section 62 (Novation, Rescission & Alteration): Substituting a new contract discharges the original contract by mutual consent.',
    ],
    hindiPoints: [
      'सत्यव्रत घोष बनाम मुगनीराम बांगुर (1954) में सर्वोच्च न्यायालय ने कहा कि धारा 56 में "असंभव" का अर्थ केवल भौतिक असंभवता नहीं, बल्कि संविदा के मूल आधार का नष्ट हो जाना भी है।',
      'व्यापारिक कठिनाई (महँगाई बढ़ना या लाभ कम होना) से संविदा धारा 56 के अंतर्गत शून्य नहीं होती (अलोपी प्रसाद केस; एनर्जी वॉचडॉग केस)।',
    ],
    illustration:
      'A contracts to sing for B at a concert for ₹50,000, which is paid in advance. A becomes too seriously ill to sing on the concert day. Under Sec. 56, the contract becomes void, and under Sec. 65 A must refund the ₹50,000 advance (restitution).',
    hindiIllustration:
      'A संगीत कार्यक्रम में गाने के लिए ₹50,000 अग्रिम लेता है, पर कार्यक्रम के दिन गंभीर बीमारी से गा नहीं पाता। धारा 56 से संविदा शून्य हो जाती है और धारा 65 के तहत A को ₹50,000 लौटाने होंगे।',
    landmarkCase: {
      name: 'Satyabrata Ghose v. Mugneeram Bangur & Co. & Taylor v. Caldwell',
      citation: 'AIR 1954 SC 44 / (1863) 3 B & S 826',
      principle: 'Section 56 lays down a positive rule of statutory law in India (not dependent on implied terms); destruction of subject-matter or frustration of core foundation discharges the contract.',
      hindiPrinciple: 'धारा 56 भारत में सकारात्मक सांविधिक नियम है; विषय-वस्तु के नष्ट होने या मूल उद्देश्य के विफल होने पर संविदा समाप्त हो जाती है।',
    },
    tags: ['Contingent Contract', 'Doctrine of Frustration', 'Section 56', 'Restitution Sec 65'],
  },
  {
    id: 'ica-sec-68-72',
    statuteId: 'contract',
    sectionLabel: 'Sections 68 – 72',
    hindiSectionLabel: 'धारा 68 – 72',
    numberKey: '68',
    chapter: 'Chapter V — Certain Relations Resembling Those Created by Contract / Quasi-Contracts (Secs. 68–72)',
    hindiChapter: 'अध्याय 5 — संविदा-सदृश संबंध / अर्ध-संविदाएँ (धारा 68–72)',
    title: 'Five Statutory Quasi-Contracts Based on Prevention of Unjust Enrichment',
    hindiTitle: 'अनुचित समृद्धि को रोकने पर आधारित पाँच सांविधिक अर्ध-संविदाएँ',
    importance: 'core',
    statutoryText:
      'Founded on equity and Lord Mansfield’s principle against Unjust Enrichment (nemo debet locupletari ex aliena jactura): Sec. 68: Claim for necessaries supplied to person incapable of contracting (reimbursed from property, not personal liability). Sec. 69: Reimbursement of person paying money due by another in payment of which he is interested. Sec. 70: Obligation of person enjoying benefit of non-gratuitous act. Sec. 71: Responsibility of finder of lost goods (same as a bailee). Sec. 72: Liability of person to whom money is paid or thing delivered by mistake or under coercion.',
    hindiText:
      'अनुचित समृद्धि (Unjust Enrichment) को रोकने के साम्यापूर्ण सिद्धांत पर आधारित पाँच अर्ध-संविदाएँ: धारा 68: अक्षम व्यक्ति को जीवन-आवश्यक वस्तुओं की आपूर्ति (केवल उसकी संपत्ति से वसूली); धारा 69: हितबद्ध व्यक्ति द्वारा दूसरे के देय धन का संदाय; धारा 70: निःशुल्क न किए गए कार्य के लाभ का उपभोग करने वाले का दायित्व; धारा 71: खोए हुए माल को पाने वाले का दायित्व (उपनिहिती के समान); धारा 72: भूल या प्रपीड़न के अधीन दिए गए धन/वस्तु को लौटाने का दायित्व।',
    simplifiedPoints: [
      'Under Sec. 68, a minor is NEVER personally liable; only his estate/property is liable for reasonable reimbursement of necessaries suited to his condition in life (food, shelter, medical care, education, legal defence).',
      'Under Sec. 70, three essentials apply: (1) lawful act/delivery, (2) not intended to be done gratuitously, and (3) the other party enjoys the benefit.',
      'Under Sec. 72, "mistake" includes BOTH mistake of fact AND mistake of law—so taxes paid under an unconstitutional/ultra vires levy are refundable subject to unjust-enrichment proof (Sales Tax Officer v. Kanhaiya Lal; Mafatlal Industries v. UOI).',
    ],
    hindiPoints: [
      'धारा 68 के अंतर्गत अवयस्क व्यक्तिगत रूप से कभी उत्तरदायी नहीं होता, केवल उसकी संपत्ति ही दायी होती है।',
      'धारा 72 में "भूल" शब्द में तथ्य की भूल और विधि की भूल दोनों सम्मिलित हैं (कन्हैया लाल केस)।',
    ],
    illustration:
      'A tradesman accidentally leaves goods at B’s house instead of C’s house. B treats the goods as his own and consumes them. Under Section 70, B is bound to pay A for them.',
    hindiIllustration:
      'एक व्यापारी गलती से C के बजाय B के घर सामान छोड़ जाता है और B उसका उपभोग कर लेता है। धारा 70 के अंतर्गत B उसका मूल्य चुकाने के लिए बाध्य है।',
    landmarkCase: {
      name: 'State of West Bengal v. B.K. Mondal & Sons',
      citation: 'AIR 1962 SC 779',
      principle: 'Even where a government contract failed mandatory formal execution under Art. 299, the State enjoying non-gratuitous construction work was bound to compensate under Section 70.',
      hindiPrinciple: 'औपचारिक सरकारी संविदा विफल होने पर भी, निःशुल्क न किए गए निर्माण कार्य का लाभ लेने पर राज्य धारा 70 के अधीन प्रतिकर देने को बाध्य है।',
    },
    tags: ['Quasi-Contract', 'Unjust Enrichment', 'Finder of Goods', 'Section 70'],
  },
  {
    id: 'ica-sec-73-75',
    statuteId: 'contract',
    sectionLabel: 'Sections 73, 74 & 75',
    hindiSectionLabel: 'धारा 73, 74 एवं 75',
    numberKey: '73',
    chapter: 'Chapter VI — Consequences of Breach of Contract / Damages (Secs. 73–75)',
    hindiChapter: 'अध्याय 6 — संविदा-भंग के परिणाम एवं नुकसानी (धारा 73–75)',
    title: 'Unliquidated Damages, Remoteness Rule (Hadley v. Baxendale) & Liquidated Damages / Penalty',
    hindiTitle: 'अपरिनिर्धारित नुकसानी, दूरस्थता का नियम (हैडली बनाम बैक्सेंडेल) एवं परिनिर्धारित नुकसानी / शास्ति',
    importance: 'landmark',
    statutoryText:
      'Section 73: When a contract has been broken, the party who suffers by such breach is entitled to receive compensation for any loss or damage which naturally arose in the usual course of things from such breach, OR which the parties knew, when they made the contract, to be likely to result from the breach. Such compensation is NOT to be given for any remote and indirect loss or damage. Duty to mitigate loss applies. Section 74: Where a sum is named in the contract or any other stipulation by way of penalty is made, the aggrieved party is entitled (whether or not actual loss is proved in difficult-to-assess cases) to REASONABLE COMPENSATION not exceeding the amount so named. Section 75 entitles a party rightfully rescinding a contract to compensation.',
    hindiText:
      'धारा 73: संविदा-भंग होने पर पीड़ित पक्षकार को ऐसी हानि या नुकसान के लिए प्रतिकर मिलता है जो सामान्य अनुक्रम में स्वाभाविक रूप से उत्पन्न हुई हो या संविदा करते समय पक्षकारों के ज्ञान में संभावित थी। दूरस्थ एवं अप्रत्यक्ष हानि के लिए प्रतिकर देय नहीं है। धारा 74: यदि संविदा में पूर्व-निर्धारित राशि या शास्ति (Penalty) का उल्लेख हो, तो न्यायालय नामित राशि से अनधिक युक्तियुक्त प्रतिकर (Reasonable Compensation) दिलाता है।',
    simplifiedPoints: [
      'Section 73 codifies the two limbs of Hadley v. Baxendale (1854): (1) General/Natural Damages arising in the usual course of things, and (2) Special Damages recoverable ONLY if special circumstances were communicated at the time of making the contract.',
      'Contractual damages in India are COMPENSATORY, not punitive/vindictive.',
      'Section 74 abolishes the rigid English technical distinction between "Liquidated Damages" and "Penalty": the named sum acts as an UPPER CEILING, and courts award reasonable compensation up to that ceiling (Fateh Chand v. Balkishan Dass; Kailash Nath Associates v. DDA).',
    ],
    hindiPoints: [
      'धारा 73 हैडली बनाम बैक्सेंडेल के दोनों नियमों को संहिताबद्ध करती है: (1) सामान्य/स्वाभाविक नुकसानी, और (2) विशेष नुकसानी (केवल तभी जब विशेष परिस्थितियों की पूर्व सूचना संविदा बनाते समय दी गई हो)।',
      'धारा 74 में नामित राशि अधिकतम सीमा होती है; न्यायालय वास्तविक परिस्थितियों के अनुसार युक्तियुक्त प्रतिकर दिलाता है (कैलाश नाथ एसोसिएट्स बनाम डीडीए)।',
    ],
    landmarkCase: {
      name: 'Hadley v. Baxendale & Kailash Nath Associates v. DDA',
      citation: '(1854) 9 Exch 341 / (2015) 4 SCC 136',
      principle: 'Special loss of mill profits not recoverable without prior notice of lack of spare shaft (Hadley); under Sec. 74, proof of loss is required wherever quantifiable, and forfeiture of earnest money must be reasonable (Kailash Nath).',
      hindiPrinciple: 'पूर्व सूचना के बिना विशेष लाभ-हानि की वसूली नहीं हो सकती (हैडली); जहाँ हानि की गणना संभव हो वहाँ उसका प्रमाण आवश्यक है (कैलाश नाथ)।',
    },
    tags: ['Breach of Contract', 'Hadley v Baxendale', 'Liquidated Damages', 'Mitigation'],
  },
  {
    id: 'ica-sec-124-147',
    statuteId: 'contract',
    sectionLabel: 'Sections 124 – 147',
    hindiSectionLabel: 'धारा 124 – 147',
    numberKey: '126',
    chapter: 'Chapter VIII — Of Indemnity and Guarantee (Secs. 124–147)',
    hindiChapter: 'अध्याय 8 — क्षतिपूर्ति तथा प्रत्याभूति की संविदा (धारा 124–147)',
    title: 'Contract of Indemnity (2 Parties) vs. Contract of Guarantee (3 Parties) & Surety’s Co-Extensive Liability',
    hindiTitle: 'क्षतिपूर्ति की संविदा (2 पक्षकार) बनाम प्रत्याभूति/गारंटी की संविदा (3 पक्षकार) एवं प्रतिभू का सह-विस्तारी दायित्व',
    importance: 'core',
    statutoryText:
      'Sec. 124 Contract of Indemnity: promise to save the other from loss caused by the conduct of the promisor himself or by the conduct of any other person (English common law widens this to non-human/accidental fire & marine perils — Gajanan Moreshwar). Sec. 126 Contract of Guarantee: contract to perform the promise or discharge the liability of a third person in case of his default—involving three parties: Surety, Principal Debtor, and Creditor. Sec. 128: The liability of the surety is CO-EXTENSIVE with that of the principal debtor, unless otherwise provided by the contract. Sec. 140–141 codify the Surety’s Right of Subrogation and right to Creditor’s securities.',
    hindiText:
      'धारा 124 क्षतिपूर्ति संविदा: स्वयं वचनदाता या किसी अन्य व्यक्ति के आचरण से होने वाली हानि से बचाने का वचन (2 पक्षकार)। धारा 126 प्रत्याभूति (Guarantee) संविदा: किसी तीसरे व्यक्ति के व्यतिक्रम की दशा में उसका दायित्व निभाने की संविदा—जिसमें तीन पक्षकार होते हैं: प्रतिभू (Surety), मूल ऋणी (Principal Debtor), और लेनदार (Creditor)। धारा 128: प्रतिभू का दायित्व मूल ऋणी के दायित्व के सह-विस्तारी (Co-extensive) होता है।',
    simplifiedPoints: [
      'Creditor can sue the Surety DIRECTLY upon default without first exhausting remedies against the Principal Debtor (Bank of Bihar v. Damodar Prasad)!',
      'Discharge of Surety (Secs. 133–139): Variance in terms of contract without surety’s consent discharges surety as to subsequent transactions (Sec. 133); release/discharge of principal debtor (Sec. 134 — though involuntary operation of insolvency/IBC resolution plan does NOT discharge personal guarantors: Lalit Kumar Jain v. UOI, 2021!); compounding/giving time without assent (Sec. 135); impairing surety’s eventual remedy (Sec. 139). Mere forbearance to sue by creditor does NOT discharge surety (Sec. 137).',
      'Right of Subrogation (Sec. 140): Upon paying off the guaranteed debt, the Surety steps straight into the shoes of the Creditor.',
    ],
    hindiPoints: [
      'लेनदार व्यतिक्रम होने पर मूल ऋणी पर पहले वाद चलाए बिना सीधे प्रतिभू (Surety) से वसूली कर सकता है (बैंक ऑफ बिहार बनाम दामोदर प्रसाद)।',
      'प्रतिभू की सहमति के बिना संविदा की शर्तों में परिवर्तन करने से प्रतिभू पश्चात्वर्ती संव्यवहारों के लिए उन्मोचित हो जाता है (धारा 133); किंतु IBC समाधान योजना से व्यक्तिगत गारंटर मुक्त नहीं होता (ललित कुमार जैन केस)।',
      'ऋण चुकाने के बाद प्रतिभू को प्रत्यासन का अधिकार (Right of Subrogation — धारा 140) प्राप्त होता है।',
    ],
    landmarkCase: {
      name: 'Gajanan Moreshwar v. Moreshwar Madan & Lalit Kumar Jain v. Union of India',
      citation: 'AIR 1942 Bom 302 / (2021) 9 SCC 321',
      principle: 'Indemnity-holder need not wait to suffer actual pocket outgo before calling upon indemnifier once liability becomes absolute (Gajanan); approval of corporate insolvency resolution plan does not ipso facto discharge personal guarantors under Sec. 134 (Lalit Kumar Jain).',
      hindiPrinciple: 'दायित्व निश्चित होते ही क्षतिपूर्तिधारी भुगतान से पूर्व भी संरक्षण माँग सकता है (गजानन मोरेश्वर); कॉर्पोरेट दिवाला समाधान से व्यक्तिगत प्रतिभू स्वतः उन्मोचित नहीं होते (ललित कुमार जैन)।',
    },
    tags: ['Indemnity', 'Guarantee', 'Co-Extensive Liability', 'Subrogation'],
  },
  {
    id: 'ica-sec-148-181',
    statuteId: 'contract',
    sectionLabel: 'Sections 148 – 181',
    hindiSectionLabel: 'धारा 148 – 181',
    numberKey: '148',
    chapter: 'Chapter IX — Of Bailment and Pledge (Secs. 148–181)',
    hindiChapter: 'अध्याय 9 — उपनिधान तथा गिरवी (धारा 148–181)',
    title: 'Bailment, Bailee’s Reasonable Care, Particular vs. General Lien & Pledge (Pawn)',
    hindiTitle: 'उपनिधान (Bailment), उपनिहिती की युक्तियुक्त देखभाल, विशिष्ट व सामान्य धारणाधिकार एवं गिरवी (Pledge)',
    importance: 'core',
    statutoryText:
      'Sec. 148 Bailment: delivery of movable goods by one person (Bailor) to another (Bailee) for some purpose, upon a contract that they shall, when the purpose is accomplished, be returned or otherwise disposed of according to directions. Sec. 151: Bailee must take as much care of bailed goods as a man of ordinary prudence would take of his own goods. Sec. 170: Bailee’s Particular Lien for skill and labour expended. Sec. 171: General Lien of Bankers, Factors, Wharfingers, Attorneys of High Court, and Policy-brokers. Sec. 172 Pledge: bailment of goods as security for payment of a debt or performance of a promise (Pawnor & Pawnee). Sec. 176: Pawnee may sue OR sell pledged goods AFTER giving reasonable notice of sale.',
    hindiText:
      'धारा 148 उपनिधान (Bailment): किसी प्रयोजन के लिए जंगम माल का परिदान कि प्रयोजन पूरा होने पर उसे लौटा दिया जाएगा। धारा 151: उपनिहिती को सामान्य प्रज्ञावान व्यक्ति जितनी देखभाल करनी होती है। धारा 170: कौशल व श्रम हेतु विशिष्ट धारणाधिकार; धारा 171: बैंकर, फैक्टर, घाटवाल, अटॉर्नी व बीमा-दलाल का सामान्य धारणाधिकार। धारा 172 गिरवी (Pledge): ऋण के संदाय की प्रतिभूति के रूप में माल का उपनिधान। धारा 176: गिरवीग्राही युक्तियुक्त सूचना देकर माल बेच सकता है।',
    simplifiedPoints: [
      'Money deposited in a bank savings/current account is NOT bailment (since identical coins/notes are not returned), whereas ornaments kept in a bank locker/sealed box handed over to bank custody can constitute bailment depending on exclusive possession.',
      'Particular Lien (Sec. 170 — e.g., tailor stitching a suit, mechanic repairing a car) confers ONLY a right to retain possession until charges are paid, NOT a right to sell; whereas a Pawnee under Pledge (Sec. 176) HAS a statutory right to sell after giving reasonable mandatory notice!',
    ],
    hindiPoints: [
      'बैंक खाते में जमा धन उपनिधान नहीं है (वह ऋणदाता-ऋणी संबंध है)।',
      'धारा 170 का धारणाधिकार केवल कब्जा रोके रखने का अधिकार देता है, बेचने का नहीं; जबकि गिरवी (धारा 176) में पूर्व युक्तियुक्त सूचना देकर माल बेचने का अधिकार होता है।',
    ],
    landmarkCase: {
      name: 'Kaliaperumal Pillai v. Visalakshmi & Lallan Prasad v. Rahmat Ali',
      citation: 'AIR 1938 Mad 32 / AIR 1967 SC 1322',
      principle: 'Where lady kept key of locked jewel box in goldsmith’s room each evening, possession never passed—no bailment (Kaliaperumal); a pawnee cannot sue on the debt AND refuse/be unable to return the pledged security (Lallan Prasad).',
      hindiPrinciple: 'कब्जे के अंतरण के बिना उपनिधान नहीं होता (कलियापेरुमल); गिरवी रखी वस्तु लौटाने में असमर्थ गिरवीग्राही ऋण की डिक्री नहीं पा सकता (लल्लन प्रसाद)।',
    },
    tags: ['Bailment', 'Pledge', 'Banker General Lien', 'Reasonable Care'],
  },
  {
    id: 'ica-sec-182-238',
    statuteId: 'contract',
    sectionLabel: 'Sections 182 – 238',
    hindiSectionLabel: 'धारा 182 – 238',
    numberKey: '182',
    chapter: 'Chapter X — Agency (Secs. 182–238)',
    hindiChapter: 'अध्याय 10 — अभिकरण / एजेंसी (धारा 182–238)',
    title: 'Principal & Agent, Creation, Ratification, Sub-Agent vs. Substituted Agent & Irrevocable Agency',
    hindiTitle: 'मालिक एवं अभिकर्ता (Agent), अनुसमर्थन, उपाभिकर्ता बनाम प्रतिस्थापित अभिकर्ता एवं अप्रतिसंहरणीय अभिकरण',
    importance: 'core',
    statutoryText:
      'Sec. 182: An "Agent" is a person employed to do any act for another or to represent another in dealings with third persons ("Principal"). Based on Qui facit per alium facit per se (he who acts through another acts himself). Sec. 185: NO consideration is necessary to create an agency. Sec. 190: Delegatus non potest delegare (an agent cannot lawfully employ another to perform acts he has undertaken personally, except trade custom or nature of agency). Sec. 191 vs. 194 distinguishes Sub-Agent from Substituted Agent. Secs. 196–200 govern Agency by Ratification. Sec. 202: Where the agent has himself an interest in the property forming the subject-matter of the agency, the agency CANNOT, in the absence of an express contract, be terminated to the prejudice of such interest.',
    hindiText:
      'धारा 182: अभिकर्ता (Agent) वह व्यक्ति है जो दूसरे (मालिक/Principal) की ओर से कार्य करने या पर-व्यक्तियों के साथ व्यवहार में उसका प्रतिनिधित्व करने हेतु नियोजित है। धारा 185: अभिकरण के सृजन के लिए प्रतिफल आवश्यक नहीं है। धारा 196–200: पश्चात्वर्ती अनुसमर्थन (Ratification) द्वारा अभिकरण। धारा 202: हित-सहित अभिकरण (Agency coupled with interest) मालिक की मृत्यु या इच्छा मात्र से समाप्त नहीं किया जा सकता।',
    simplifiedPoints: [
      'Capacity Nuance (Secs. 183–184): The Principal MUST be competent to contract (major & sound mind); anyone can become an Agent as between Principal and third parties, though a minor agent is NOT personally responsible to the Principal!',
      'Essentials of Valid Ratification (Secs. 196–200): Agent must have purported to act on behalf of an identifiable Principal in existence at that time; Principal must have full knowledge of facts (Sec. 198); must ratify the whole transaction (Sec. 199); and cannot injure third-party vested rights (Sec. 200).',
      'Personal Liability of Agent (Sec. 230): Presumed in three classic cases—(1) contract for a foreign merchant/principal, (2) undisclosed principal, or (3) principal who though disclosed cannot be sued.',
    ],
    hindiPoints: [
      'मालिक का वयस्क व सक्षम होना अनिवार्य है (धारा 183); कोई भी व्यक्ति अभिकर्ता बन सकता है, पर अवयस्क अभिकर्ता मालिक के प्रति व्यक्तिगत रूप से उत्तरदायी नहीं होता (धारा 184)।',
      'वैध अनुसमर्थन के लिए कार्य मालिक के नाम से किया जाना, मालिक का उस समय अस्तित्व में होना तथा पूर्ण तथ्यों का ज्ञान (धारा 198) आवश्यक है।',
    ],
    landmarkCase: {
      name: 'Kelner v. Baxter & Pannalal Jankidas v. Mohanlal',
      citation: '(1866) LR 2 CP 174 / AIR 1951 SC 144',
      principle: 'A company not yet incorporated when pre-incorporation contract was signed cannot ratify it under general agency principles (Kelner, subject now to Specific Relief Act Sec. 15(h)/19(e)).',
      hindiPrinciple: 'निगमन से पूर्व अस्तित्वहीन कंपनी सामान्य अभिकरण सिद्धांतों के अंतर्गत पूर्व-संविदा का अनुसमर्थन नहीं कर सकती।',
    },
    tags: ['Agency', 'Ratification', 'Agency Coupled with Interest', 'Qui Facit Per Alium'],
  },
];
