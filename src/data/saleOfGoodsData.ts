import { LegalProvision } from '../types/legal';

export const SALE_OF_GOODS_PROVISIONS: LegalProvision[] = [
  {
    id: 'soga-sec-2',
    statuteId: 'soga',
    sectionLabel: 'Section 2',
    hindiSectionLabel: 'धारा 2',
    numberKey: '2',
    chapter: 'Chapter I — Preliminary & Definitions (Secs. 1–3)',
    hindiChapter: 'अध्याय 1 — प्रारंभिक एवं परिभाषाएँ (धारा 1–3)',
    title: 'Key Definitions: Goods, Delivery, Document of Title, Mercantile Agent, Price & Property',
    hindiTitle: 'प्रमुख परिभाषाएँ: माल (Goods), परिदान, हक की दस्तावेज, वाणिज्यिक अभिकर्ता, कीमत एवं संपत्ति',
    importance: 'core',
    statutoryText:
      'Sec. 2(7) "Goods" means every kind of movable property OTHER THAN actionable claims and money; and INCLUDES stock and shares, growing crops, grass, and things attached to or forming part of the land which are agreed to be severed before sale or under the contract of sale. Sec. 2(2) "Delivery" means voluntary transfer of possession from one person to another. Sec. 2(4) "Document of Title to Goods" includes Bill of Lading, Dock-Warrant, Warehouse-keeper’s Certificate, Wharfinger’s Certificate, Railway Receipt (RR), Multimodal Transport Document, Delivery Order. Sec. 2(10) "Price" means money consideration for a sale of goods. Sec. 2(11) "Property" means the general property (ownership) in goods, and not merely a special property.',
    hindiText:
      'धारा 2(7) "माल" (Goods): अनुयोज्य दावों (Actionable claims) और चालू मुद्रा को छोड़कर हर प्रकार की जंगम (चल) संपत्ति; और इसमें स्टॉक व शेयर, उगती फसलें, घास तथा भूमि से बद्ध वे वस्तुएँ सम्मिलित हैं जिन्हें विक्रय से पूर्व पृथक करने का करार हो। धारा 2(2) "परिदान": कब्जे का स्वैच्छिक अंतरण। धारा 2(4) "माल के हक की दस्तावेज": बिल ऑफ लैडिंग, रेलवे रसीद आदि। धारा 2(10) "कीमत": धन रूपी प्रतिफल। धारा 2(11) "संपत्ति": सामान्य स्वामित्व।',
    simplifiedPoints: [
      'Stock & shares, goodwill, trademarks, copyrights, patents, water, gas, electricity, and rare/collector antique coins ARE "Goods" under Section 2(7)!',
      'Immovable property (governed by Transfer of Property Act, 1882), actionable claims (unsecured book debts), and current legal tender money are EXCLUDED from "Goods".',
      'Barter (goods solely for goods without money) is NOT a "Sale" under SOGA, though part-money + part-goods (e.g., old car exchange + cash balance for new car) IS a valid Contract of Sale (Aldridge v. Johnson)!',
      'Classification of Goods (Sec. 6): (1) Existing Goods (Specific, Ascertained, Unascertained), (2) Future Goods (Sec. 2(6) — always operates as an Agreement to Sell!), and (3) Contingent Goods (Sec. 6(2)).',
    ],
    hindiPoints: [
      'शेयर, स्टॉक, कॉपीराइट, ट्रेडमार्क, बिजली, गैस, उगती फसलें तथा दुर्लभ/पुराने सिक्के "माल" (Goods) की श्रेणी में आते हैं।',
      'अचल संपत्ति, चालू मुद्रा और अनुयोज्य दावे "माल" नहीं हैं; केवल वस्तु के बदले वस्तु (Barter) विक्रय नहीं है, परंतु आंशिक धन + पुरानी वस्तु का विनिमय वैध विक्रय है।',
      'भावी माल (Future Goods) का संव्यवहार सदैव "विक्रय करने के करार" (Agreement to Sell) के रूप में कार्य करता है।',
    ],
    landmarkCase: {
      name: 'Commissioner of Sales Tax v. Madhya Pradesh Electricity Board',
      citation: 'AIR 1970 SC 732',
      principle: 'Electricity is capable of abstraction, consumption, transmission, and transfer—hence it constitutes "Goods" within Section 2(7).',
      hindiPrinciple: 'विद्युत (Electricity) का उपभोग एवं पारेषण संभव होने से वह धारा 2(7) के अंतर्गत "माल" है।',
    },
    tags: ['Goods Definition', 'Document of Title', 'Price', 'Future Goods'],
  },
  {
    id: 'soga-sec-4-10',
    statuteId: 'soga',
    sectionLabel: 'Sections 4 – 10',
    hindiSectionLabel: 'धारा 4 – 10',
    numberKey: '4',
    chapter: 'Chapter II — Formation of the Contract of Sale (Secs. 4–10)',
    hindiChapter: 'अध्याय 2 — विक्रय संविदा का निर्माण: विक्रय एवं विक्रय करने का करार (धारा 4–10)',
    title: 'Sale (Executed Jus in Rem) vs. Agreement to Sell (Executory Jus in Personam) & Perishing of Goods',
    hindiTitle: 'विक्रय (Sale) बनाम विक्रय करने का करार (Agreement to Sell) तथा माल का नष्ट होना',
    importance: 'landmark',
    statutoryText:
      'Section 4(1): A contract of sale of goods is a contract whereby the seller transfers or agrees to transfer the property in goods to the buyer for a price. Section 4(3): Where under a contract of sale the property (ownership) in the goods is transferred from the seller to the buyer, the contract is called a "Sale"; where transfer of property is to take place at a future time or subject to some condition thereafter to be fulfilled, it is called an "Agreement to Sell". Sec. 7: Specific goods perishing before making of contract without seller’s knowledge → Void. Sec. 8: Specific goods perishing after Agreement to Sell before risk passes without fault of either party → Agreement avoided.',
    hindiText:
      'धारा 4(1): माल के विक्रय की संविदा वह संविदा है जिसके द्वारा विक्रेता कीमत के बदले माल में संपत्ति (स्वामित्व) क्रेता को अंतरित करता है या अंतरित करने का करार करता है। जहाँ स्वामित्व तुरंत अंतरित हो जाता है उसे "विक्रय" (Sale) कहते हैं; और जहाँ स्वामित्व भविष्य में या किसी शर्त की पूर्ति पर अंतरित होना हो उसे "विक्रय करने का करार" (Agreement to Sell) कहते हैं। धारा 7 व 8 विशिष्ट माल के नष्ट होने के प्रभाव बताती हैं।',
    simplifiedPoints: [
      'Sale creates a Jus in Rem (right against the whole world over the goods) and passes immediate ownership & risk to the buyer; Agreement to Sell creates a Jus in Personam (personal contractual right against the seller).',
      'No special formalities required (Sec. 5): A contract of sale may be in writing, by word of mouth, partly both, or implied from conduct.',
      'Ascertainment of Price (Secs. 9–10): Price may be fixed by contract, left to an agreed manner/course of dealing, or else buyer pays a REASONABLE PRICE. Where third-party valuer fails to value, the agreement is avoided (except buyer pays reasonable price for goods already delivered and appropriated).',
    ],
    hindiPoints: [
      'विक्रय (Sale) सर्वबंधी अधिकार (Jus in rem) उत्पन्न करता है और जोखिम क्रेता पर चला जाता है; विक्रय का करार केवल व्यक्तिबंधी अधिकार (Jus in personam) बनाता है।',
      'यदि संविदा में कीमत निर्धारित न हो तो क्रेता "युक्तियुक्त कीमत" (Reasonable Price — धारा 9) देने को बाध्य है।',
    ],
    illustration:
      'A agrees to sell B a specific racehorse, delivery and passing of ownership next Monday. On Sunday night, the horse dies in a stable fire without fault of A or B. Under Section 8, the agreement is avoided and neither party is liable.',
    hindiIllustration:
      'A अगले सोमवार को स्वामित्व अंतरण की शर्त पर विशिष्ट घोड़ा B को बेचने का करार करता है। रविवार को बिना किसी के दोष के आग में घोड़ा मर जाता है। धारा 8 के तहत करार शून्य हो जाता है।',
    landmarkCase: {
      name: 'State of Madras v. Gannon Dunkerley & Co. & Helby v. Matthews',
      citation: 'AIR 1958 SC 560 / [1895] AC 471',
      principle: 'Essential elements of "Sale" require competent parties, mutual assent, movable goods, transfer of property, and money price (Gannon Dunkerley); hire-purchase with option to return is NOT an agreement to buy (Helby).',
      hindiPrinciple: 'वैध विक्रय हेतु पक्षकारों की सहमति, चल माल, स्वामित्व अंतरण एवं धन कीमत अनिवार्य हैं; लौटाने के विकल्प वाला भाड़ा-क्रय (Hire-Purchase) विक्रय करार नहीं है।',
    },
    tags: ['Sale vs Agreement to Sell', 'Jus in Rem', 'Perishing of Goods', 'Hire Purchase'],
  },
  {
    id: 'soga-sec-11-17',
    statuteId: 'soga',
    sectionLabel: 'Sections 11 – 17',
    hindiSectionLabel: 'धारा 11 – 17',
    numberKey: '16',
    chapter: 'Chapter II — Conditions, Warranties & Doctrine of Caveat Emptor (Secs. 11–17)',
    hindiChapter: 'अध्याय 2 — शर्तें, वारंटियाँ एवं "क्रेता सावधान रहे" (Caveat Emptor) का सिद्धांत (धारा 11–17)',
    title: 'Condition vs. Warranty, Implied Conditions (Title, Description, Sample) & Caveat Emptor Exceptions',
    hindiTitle: 'शर्त बनाम वारंटी, विवक्षित शर्तें (हक, वर्णन, नमूना) तथा क्रेता सावधान रहे के अपवाद',
    importance: 'landmark',
    statutoryText:
      'Sec. 11: Stipulation as to time of payment is NOT deemed of the essence unless different intention appears. Sec. 12(2) Condition: stipulation essential to the main purpose of the contract, breach of which gives a right to treat the contract as repudiated. Sec. 12(3) Warranty: stipulation collateral to the main purpose, breach of which gives rise to a claim for damages ONLY, not a right to reject goods. Implied Conditions: Title (Sec. 14(a)), Sale by Description (Sec. 15), Sale by Sample (Sec. 17), Sample + Description (must correspond with BOTH!). Sec. 16 codifies Caveat Emptor ("Let the buyer beware") AND its crucial statutory exceptions: Fitness for Buyer’s Particular Purpose (Sec. 16(1)) and Merchantable Quality (Sec. 16(2)).',
    hindiText:
      'धारा 12(2) शर्त (Condition): मुख्य प्रयोजन के लिए आवश्यक अनुबंध, जिसके भंग पर संविदा विखंडित करने का अधिकार मिलता है। धारा 12(3) वारंटी: मुख्य प्रयोजन के सांपाश्विक अनुबंध, जिसके भंग पर केवल नुकसानी का दावा होता है, माल अस्वीकार करने का नहीं। विवक्षित शर्तें: विक्रेता का हक (धारा 14), वर्णन द्वारा विक्रय (धारा 15), नमूने द्वारा विक्रय (धारा 17)। धारा 16 "क्रेता सावधान रहे" (Caveat Emptor) तथा विशिष्ट प्रयोजन हेतु उपयुक्तता और वाणिज्यिक गुणवत्ता के अपवाद बताती है।',
    simplifiedPoints: [
      'When Condition is Treated as Warranty (Sec. 13): (1) Voluntary waiver by buyer, (2) Buyer elects to treat breach of condition as breach of warranty, OR (3) Compulsory conversion where contract is non-severable and buyer has accepted the goods or part thereof.',
      'Implied Warranties: (1) Quiet Possession (Sec. 14(b)), (2) Freedom from undisclosed Encumbrances (Sec. 14(c)), (3) Disclosure of dangerous nature of goods to ignorant buyer, and (4) Usage of trade (Sec. 16(3)).',
      'Caveat Emptor Exceptions under Sec. 16: If buyer makes known his particular purpose, relies on seller’s skill & judgment, and seller deals in such goods → Implied Condition of Fitness (Sec. 16(1) — Priest v. Last), UNLESS bought under a Patent or Trade Name proviso! Under Sec. 16(2), goods bought by description from a dealer must be of Merchantable Quality (except patent defects discoverable upon actual examination).',
    ],
    hindiPoints: [
      'धारा 15 के अंतर्गत "वर्णन एवं नमूने" (Sample as well as Description) दोनों से विक्रय होने पर माल का केवल नमूने से मिलना पर्याप्त नहीं है—उसे वर्णन और नमूने दोनों से मिलना अनिवार्य है!',
      'विवक्षित वारंटियाँ: शांतिपूर्ण कब्जा (धारा 14(ख)), भार-मुक्त होना (धारा 14(ग)), और खतरनाक प्रकृति के माल की चेतावनी देना।',
      'यदि क्रेता अपना विशेष प्रयोजन बताकर विक्रेता के कौशल और निर्णय पर भरोसा करता है, तो माल की उपयुक्तता की विवक्षित शर्त लागू होती है (प्रीस्ट बनाम लास्ट — धारा 16(1))।',
    ],
    illustration:
      'A buys a hot-water bottle from a chemist asking if it is suitable for holding boiling water; it bursts and scalds A’s wife. Under Section 16(1), there is breach of implied condition as to fitness (Priest v. Last).',
    hindiIllustration:
      'A केमिस्ट से गर्म पानी की बोतल विशेष प्रयोजन पूछकर खरीदता है; बोतल फट जाती है और A की पत्नी जल जाती है। धारा 16(1) के अंतर्गत उपयुक्तता की विवक्षित शर्त का भंग हुआ (प्रीस्ट बनाम लास्ट)।',
    landmarkCase: {
      name: 'Priest v. Last & Grant v. Australian Knitting Mills Ltd.',
      citation: '[1903] 2 KB 148 / [1936] AC 85',
      principle: 'Reliance on seller’s skill triggers implied fitness condition (Priest); latent chemical sulphite defect in woollen garments breached both fitness and merchantable quality under Sec. 16 (Grant).',
      hindiPrinciple: 'विक्रेता के कौशल पर निर्भरता से उपयुक्तता की शर्त लागू होती है (प्रीस्ट); ऊनी वस्त्रों में छिपा रासायनिक दोष वाणिज्यिक गुणवत्ता व उपयुक्तता दोनों का भंग है (ग्रांट)।',
    },
    tags: ['Condition vs Warranty', 'Caveat Emptor', 'Merchantable Quality', 'Sale by Sample'],
  },
  {
    id: 'soga-sec-18-26',
    statuteId: 'soga',
    sectionLabel: 'Sections 18 – 26',
    hindiSectionLabel: 'धारा 18 – 26',
    numberKey: '26',
    chapter: 'Chapter III — Passing of Property & Risk (Secs. 18–26)',
    hindiChapter: 'अध्याय 3 — स्वामित्व (Property) एवं जोखिम का अंतरण (धारा 18–26)',
    title: 'When Ownership Passes (Specific, Unascertained & Sale-on-Approval Goods) & Risk Follows Property',
    hindiTitle: 'स्वामित्व कब अंतरित होता है (विशिष्ट, अनिश्चित एवं अनुमोदनार्थ माल) तथा जोखिम स्वामित्व के साथ चलता है',
    importance: 'landmark',
    statutoryText:
      'Sec. 18: No property passes in unascertained goods until the goods are ascertained. Sec. 19: Property in specific/ascertained goods passes when parties intend. Statutory Rules (Secs. 20–24): Sec. 20 Specific goods in deliverable state (unconditional contract) → passes IMMEDIATELY when contract is made (irrespective of postponement of payment or delivery!). Sec. 21 Specific goods to be put into deliverable state by seller → when done AND buyer has notice. Sec. 22 Weighing/measuring by seller to ascertain price → when done AND buyer has notice. Sec. 23 Unascertained/future goods → upon unconditional appropriation with mutual assent. Sec. 24 Sale on Approval / Return → passes on approval, adopting transaction (e.g. pledging), or retaining beyond fixed/reasonable time without rejection. Sec. 26: Risk prima facie passes with property (res perit domino), whether delivery has been made or not!',
    hindiText:
      'धारा 18: अनिश्चित माल में स्वामित्व तब तक अंतरित नहीं होता जब तक माल निश्चित न हो जाए। धारा 20: परिदेय स्थिति में विशिष्ट माल की बिना शर्त संविदा में स्वामित्व संविदा बनते ही तुरंत अंतरित हो जाता है (चाहे परिदान या भुगतान स्थगित हो)। धारा 21 व 22 में कार्य पूर्ण होने तथा क्रेता को सूचना मिलने पर अंतरण होता है। धारा 23: अनिश्चित माल का बिना शर्त विनियोजन। धारा 24: अनुमोदनार्थ माल। धारा 26: जोखिम प्रथमदृष्ट्या स्वामित्व के साथ अंतरित होता है (चाहे परिदान हुआ हो या नहीं)।',
    simplifiedPoints: [
      'Exam Favourite (Sec. 20): If A buys a specific ready-to-wear table at B’s shop with payment & delivery next week, OWNERSHIP and RISK pass to A IMMEDIATELY at the moment of contract!',
      'Exceptions to "Risk Passes with Property" (Proviso to Sec. 26): (1) Express agreement separating risk from ownership (e.g., FOB/CIF shipping terms), (2) Delay in delivery due to fault of either buyer or seller (party at fault bears loss resulting from delay — Demby Hamilton & Co. v. Barden), and (3) Bailee duties of custodian.',
      'Reservation of Right of Disposal (Sec. 25): If seller takes Railway Receipt / Bill of Lading in his own order or sends RR with Bank Draft (hundi), property does NOT pass until buyer honours/pays the draft!',
    ],
    hindiPoints: [
      'परीक्षा हेतु महत्वपूर्ण (धारा 20): परिदेय स्थिति के विशिष्ट माल में संविदा होते ही स्वामित्व व जोखिम क्रेता को चला जाता है, भले ही माल अभी विक्रेता की दुकान में ही रखा हो!',
      'धारा 26 के अपवाद: (1) विपरीत विशेष करार, (2) किसी पक्षकार के दोष से परिदान में विलंब होने पर दोषी पक्षकार ही जोखिम उठाएगा।',
    ],
    illustration:
      'A delivers a diamond ring to B on "Sale or Return within 7 days". On the 3rd day, B pledges the ring with a pawnbroker C. By pledging, B has "adopted the transaction" under Sec. 24(a); ownership passed to B, so A cannot recover the ring from C and can only sue B for its price (Kirkham v. Attenborough).',
    hindiIllustration:
      'A, B को "7 दिन में पसंद या वापसी" पर हीरे की अँगूठी देता है। B तीसरे दिन अँगूठी C के पास गिरवी रख देता है। गिरवी रखने से B ने संव्यवहार अपना लिया (धारा 24); स्वामित्व B को मिल गया, अतः A केवल B से कीमत वसूल सकता है।',
    landmarkCase: {
      name: 'Kirkham v. Attenborough & Tarling v. Baxter',
      citation: '[1897] 1 QB 201 / (1827) 6 B & C 360',
      principle: 'Pledging goods held on approval adopts the sale under Sec. 24 (Kirkham); haystack in deliverable state passed ownership and fire risk immediately upon contract under Sec. 20 (Tarling).',
      hindiPrinciple: 'अनुमोदन पर लिए माल को गिरवी रखना विक्रय को स्वीकार करना है (किर्कहम); परिदेय स्थिति के विशिष्ट माल में संविदा होते ही स्वामित्व व अग्नि-जोखिम क्रेता पर चला जाता है (टार्लिंग)।',
    },
    tags: ['Passing of Property', 'Res Perit Domino', 'Sale on Approval', 'Appropriation'],
  },
  {
    id: 'soga-sec-27-30',
    statuteId: 'soga',
    sectionLabel: 'Sections 27 – 30',
    hindiSectionLabel: 'धारा 27 – 30',
    numberKey: '27',
    chapter: 'Chapter III — Transfer of Title: Nemo Dat Quod Non Habet & Exceptions (Secs. 27–30)',
    hindiChapter: 'अध्याय 3 — हक का अंतरण: "कोई व्यक्ति अपने से बेहतर हक नहीं दे सकता" एवं अपवाद (धारा 27–30)',
    title: 'Nemo Dat Quod Non Habet (Sale by Non-Owner) & Eight Statutory Exceptions Protecting Bona Fide Buyers',
    hindiTitle: 'नेमो दत क्वॉड नॉन हैबेट (गैर-स्वामी द्वारा विक्रय) एवं सद्भावी क्रेता की रक्षा करने वाले आठ अपवाद',
    importance: 'landmark',
    statutoryText:
      'Section 27 General Rule (Nemo dat quod non habet — no one can give what they do not have): Where goods are sold by a person who is NOT the owner thereof and who does not sell under the authority or with the consent of the owner, the buyer acquires NO better title to the goods than the seller had. Statutory Exceptions conferring GOOD TITLE on a bona fide buyer for value without notice: (1) Title by Estoppel (Sec. 27), (2) Sale by Mercantile Agent in possession with owner’s consent in ordinary course of business (Proviso to Sec. 27), (3) Sale by one of several Joint Owners in sole possession by permission (Sec. 28), (4) Sale by person in possession under a Voidable Contract BEFORE rescission (Sec. 29), (5) Seller in possession after sale (Sec. 30(1)), (6) Buyer in possession before property passes with consent (Sec. 30(2)), (7) Resale by Unpaid Seller (Sec. 54(3)), and (8) Finder of lost goods (Sec. 169 ICA) / Pawnee (Sec. 176 ICA) / Official Receiver.',
    hindiText:
      'धारा 27 सामान्य नियम (Nemo dat quod non habet): कोई भी व्यक्ति उससे बेहतर स्वत्व (Title) अंतरित नहीं कर सकता जो उसके पास स्वयं है। किंतु सद्भावी सप्रतिफल क्रेता (बिना सूचना के) को इन अपवादों में पूर्ण वैध हक मिलता है: (1) विबंध द्वारा हक (धारा 27), (2) वाणिज्यिक अभिकर्ता द्वारा विक्रय, (3) सह-स्वामी द्वारा विक्रय (धारा 28), (4) शून्यकरणीय संविदा के अधीन विखंडन से पूर्व विक्रय (धारा 29), (5) विक्रय के पश्चात् कब्जाधारी विक्रेता या क्रेता द्वारा विक्रय (धारा 30), तथा (6) असंदत्त विक्रेता द्वारा पुनर्विक्रय (धारा 54(3))।',
    simplifiedPoints: [
      'A thief NEVER has title, so even an innocent bona fide purchaser from a thief gets ZERO title and must restore the stolen goods to the true owner!',
      'Contrast Void vs. Voidable Title (Sec. 29): If X obtains a ring by Fraud/Coercion (voidable under Sec. 19 ICA) and sells it to innocent buyer Y BEFORE the true owner rescinds the contract, Y gets a PERFECT GOOD TITLE (Phillips v. Brooks)! Conversely, if the original agreement was VOID ab initio (e.g. bilateral mistake of identity), non-owner passes no title.',
    ],
    hindiPoints: [
      'चोर के पास कोई स्वत्व नहीं होता, इसलिए चोर से सद्भावनापूर्वक खरीदने वाले को भी कोई वैध हक नहीं मिलता।',
      'किंतु कपट/प्रपीड़न से प्राप्त माल (शून्यकरणीय संविदा) को यदि मूल स्वामी द्वारा संविदा विखंडित करने से पहले किसी निर्दोष क्रेता को बेच दिया जाए, तो क्रेता को धारा 29 के तहत वैध हक मिल जाता है (फिलिप्स बनाम ब्रूक्स)।',
    ],
    landmarkCase: {
      name: 'Phillips v. Brooks Ltd. & Folkes v. King',
      citation: '[1919] 2 KB 243 / [1923] 1 KB 282',
      principle: 'Rogue buying ring face-to-face under fraudulent pretence acquired voidable title and passed valid title to innocent pledgee before rescission under Sec. 29 (Phillips); mercantile agent entrusted with car passed good title despite secret minimum-price restriction (Folkes).',
      hindiPrinciple: 'कपट से प्राप्त शून्यकरणीय हक वाले व्यक्ति से विखंडन पूर्व लेने वाले सद्भावी व्यक्ति को वैध हक मिलता है (फिलिप्स बनाम ब्रूक्स)।',
    },
    tags: ['Nemo Dat', 'Bona Fide Purchaser', 'Mercantile Agent', 'Voidable Title Sec 29'],
  },
  {
    id: 'soga-sec-31-44',
    statuteId: 'soga',
    sectionLabel: 'Sections 31 – 44',
    hindiSectionLabel: 'धारा 31 – 44',
    numberKey: '33',
    chapter: 'Chapter IV — Performance of the Contract: Delivery & Acceptance Rules (Secs. 31–44)',
    hindiChapter: 'अध्याय 4 — संविदा का पालन: परिदान के प्रकार, नियम एवं प्रतिग्रहण (धारा 31–44)',
    title: 'Concurrent Payment & Delivery, Three Modes of Delivery, Wrong Quantity & Buyer’s Right of Examination',
    hindiTitle: 'संदाय एवं परिदान की समवर्ती शर्तें, परिदान के तीन प्रकार, गलत मात्रा एवं परीक्षण का अधिकार',
    importance: 'core',
    statutoryText:
      'Sec. 31: Duty of seller to deliver goods and of buyer to accept and pay. Sec. 32: Unless otherwise agreed, delivery of the goods and payment of the price are CONCURRENT CONDITIONS. Sec. 33: Modes of Delivery—doing anything which the parties agree shall be treated as delivery or which has the effect of putting the goods in the possession of the buyer (Actual, Symbolic, or Constructive/Attornment). Sec. 35: Apart from express contract, seller is NOT bound to deliver until buyer applies for delivery! Sec. 37: Delivery of Wrong Quantity (Short, Excess, or Mixed). Sec. 38: Buyer is NOT bound to accept delivery by instalments unless agreed. Sec. 39: Delivery to carrier/wharfinger is prima facie delivery to buyer. Secs. 41–42: Buyer’s reasonable opportunity of examining goods and three ways of Acceptance.',
    hindiText:
      'धारा 32: विपरीत करार के अभाव में माल का परिदान और कीमत का भुगतान समवर्ती शर्तें (Concurrent Conditions) हैं। धारा 33: परिदान के तीन रूप—वास्तविक (Actual), प्रतीकात्मक (Symbolic — जैसे गोदाम की चाबी या बिल ऑफ लैडिंग सौंपना), और प्रलक्षित/आन्गिक (Constructive)। धारा 35: क्रेता द्वारा परिदान के लिए आवेदन करना आवश्यक है। धारा 37: कम, अधिक या मिश्रित मात्रा का परिदान। धारा 41–42: क्रेता का माल-परीक्षण का अधिकार और स्वीकृति।',
    simplifiedPoints: [
      'Three Modes of Delivery (Sec. 33): (1) Actual (handing over physical laptop), (2) Symbolic (handing over warehouse key or Bill of Lading), and (3) Constructive / Delivery by Attornment (warehouseman holding A’s wheat acknowledges he now holds it on behalf of buyer B).',
      'Wrong Quantity Rules (Sec. 37): Short delivery → reject all OR accept & pay at contract rate. Excess delivery → accept contracted quantity & reject rest, OR reject the whole, OR accept the whole and pay at contract rate! (Subject to de minimis non curat lex — trifling microscopic variations ignored).',
      'Acceptance occurs (Sec. 42) when buyer: (1) intimates acceptance, (2) does an act inconsistent with seller’s ownership after delivery, OR (3) retains goods beyond reasonable time without intimating rejection.',
    ],
    hindiPoints: [
      'कम मात्रा के परिदान पर क्रेता पूरा अस्वीकार कर सकता है या प्राप्त माल को संविदा-दर पर रख सकता है; अधिक मात्रा पर केवल संविदा मात्रा रखे, या पूरा अस्वीकार करे, या पूरा रखकर संविदा-दर दे (धारा 37)।',
      'किस्तों में परिदान स्वीकार करने के लिए क्रेता बाध्य नहीं है जब तक पूर्व करार न हो (धारा 38)।',
    ],
    tags: ['Concurrent Conditions', 'Symbolic Delivery', 'Wrong Quantity', 'Section 42 Acceptance'],
  },
  {
    id: 'soga-sec-45-54',
    statuteId: 'soga',
    sectionLabel: 'Sections 45 – 54',
    hindiSectionLabel: 'धारा 45 – 54',
    numberKey: '46',
    chapter: 'Chapter V — Rights of Unpaid Seller Against the Goods (Secs. 45–54)',
    hindiChapter: 'अध्याय 5 — माल के विरुद्ध असंदत्त विक्रेता (Unpaid Seller) के अधिकार (धारा 45–54)',
    title: 'Unpaid Seller Definition, Right of Lien, Right of Stoppage in Transit & Right of Resale',
    hindiTitle: 'असंदत्त विक्रेता की परिभाषा, धारणाधिकार (Lien), मार्गस्थ माल को रोकने का अधिकार एवं पुनर्विक्रय का अधिकार',
    importance: 'landmark',
    statutoryText:
      'Sec. 45: A seller is an "Unpaid Seller" when (a) the whole of the price has not been paid or tendered, OR (b) a bill of exchange or other negotiable instrument received as conditional payment has been dishonoured. Sec. 46 confers THREE formidable rights against the goods (even where ownership has already passed to the buyer!): (1) Right of Lien while in possession (Secs. 47–49: cash sale, expired credit, or buyer’s insolvency); (2) Right of Stoppage in Transit AFTER parting with possession, ONLY IF buyer becomes INSOLVENT while goods are in course of transit with an independent middleman carrier (Secs. 50–52); and (3) Right of Resale (Sec. 54: without notice if perishable; AFTER notice to buyer for non-perishable goods, recovering deficit damages while keeping any surplus if notice was given!).',
    hindiText:
      'धारा 45: विक्रेता "असंदत्त विक्रेता" (Unpaid Seller) है जब पूरी कीमत अदा न हुई हो या शर्तयुक्त भुगतान के रूप में मिला चेक/बिल अनादरित हो गया हो। धारा 46 के अंतर्गत माल पर स्वामित्व क्रेता को चले जाने पर भी उसके पास तीन प्रमुख अधिकार हैं: (1) कब्जे में रहते हुए धारणाधिकार (Lien — धारा 47–49), (2) क्रेता के दिवालिया होने पर मार्ग में माल रोकने का अधिकार (Stoppage in Transit — धारा 50–52), और (3) पुनर्विक्रय का अधिकार (Right of Resale — धारा 54)।',
    simplifiedPoints: [
      'Golden Link between Lien & Stoppage in Transit: "Stoppage in transit begins where Lien ends (seller parts with possession to an independent carrier), and ends the moment the buyer or his agent obtains delivery!"',
      'Notice of Resale Nuance (Sec. 54(2)): For non-perishable goods, if the unpaid seller gives notice of intention to resell and buyer still fails to pay: Seller recovers ANY LOSS on resale AND keeps ANY PROFIT! Conversely, if seller resells WITHOUT giving required notice, seller CANNOT recover loss AND must hand over any surplus profit to the defaulting buyer—yet the new second buyer STILL gets a valid title under Sec. 54(3)!',
      'Sub-sale / Pledge by Buyer (Sec. 53): Mere sub-sale by buyer does NOT defeat unpaid seller’s Lien or Stoppage in Transit—UNLESS seller assented OR a Document of Title was lawfully transferred to a bona fide transferee for value!',
    ],
    hindiPoints: [
      'धारणाधिकार (Lien) कब्जे पर निर्भर है, जबकि मार्ग में रोकने का अधिकार (Stoppage in Transit) कब्जा छोड़ने के बाद केवल क्रेता के दिवालिया होने पर स्वतंत्र वाहक के पास माल रहते हुए मिलता है।',
      'धारा 54(2) का महत्वपूर्ण नियम: अनश्वर माल में पुनर्विक्रय की पूर्व सूचना देने पर विक्रेता घाटा वसूल सकता है और मुनाफा स्वयं रख सकता है; बिना सूचना बेचे तो घाटा नहीं मांग सकता और मुनाफा क्रेता को लौटाना पड़ेगा (फिर भी नए क्रेता को धारा 54(3) में वैध हक मिलेगा)!',
    ],
    illustration:
      'A sells 100 bales of cotton to B on credit and hands them to Railways for transit to B. Mid-journey, A learns B has become insolvent. Under Section 50, A can instruct the Railways to stop delivery in transit and regain possession.',
    hindiIllustration:
      'A उधार पर B को 100 गाँठ रुई बेचकर रेलवे को सौंपता है। रास्ते में पता चलता है कि B दिवालिया हो गया है। धारा 50 के अंतर्गत A रेलवे को सूचना देकर मार्ग में ही परिदान रुकवा सकता है।',
    tags: ['Unpaid Seller', 'Seller Lien', 'Stoppage in Transit', 'Right of Resale'],
  },
  {
    id: 'soga-sec-55-64',
    statuteId: 'soga',
    sectionLabel: 'Sections 55 – 64',
    hindiSectionLabel: 'धारा 55 – 64',
    numberKey: '64',
    chapter: 'Chapter VI & VII — Breach Suits & Auction Sale Rules (Secs. 55–66)',
    hindiChapter: 'अध्याय 6 एवं 7 — संविदा-भंग हेतु वाद तथा नीलामी विक्रय के नियम (धारा 55–66)',
    title: 'Suit for Price, Damages for Non-Acceptance/Non-Delivery, Specific Performance, Anticipatory Breach & Auction Sales',
    hindiTitle: 'कीमत हेतु वाद, अस्वीकृति/अपरिदान की नुकसानी, विनिर्दिष्ट पालन, पूर्वकालिक भंग एवं नीलामी विक्रय (धारा 64)',
    importance: 'core',
    statutoryText:
      'Seller’s Personal Remedies: Suit for Price (Sec. 55) & Damages for Non-Acceptance (Sec. 56). Buyer’s Remedies: Damages for Non-Delivery (Sec. 57), Suit for Specific Performance for specific/ascertained goods (Sec. 58), Remedy for Breach of Warranty by diminution/extinction of price or damages (Sec. 59), Repudiation before due date / Anticipatory Breach (Sec. 60 — treat as ended immediately OR wait till due date at risk of supervening impossibility), and Interest/Refund of price (Sec. 61). Section 64 codifies Auction Sale Rules: each lot is a separate contract; sale is complete on fall of the auctioneer’s hammer (until then any bidder may retract his bid!); seller cannot bid or employ a puffer unless right to bid is expressly notified (pretended bidding makes sale voidable as fraudulent at buyer’s option); reserve/upset price may be notified.',
    hindiText:
      'विक्रेता के व्यक्तिगत उपचार: कीमत हेतु वाद (धारा 55) एवं अस्वीकृति की नुकसानी (धारा 56)। क्रेता के उपचार: अपरिदान की नुकसानी (धारा 57), विनिर्दिष्ट पालन (धारा 58), वारंटी भंग पर कीमत में कटौती या नुकसानी (धारा 59), नियत तिथि से पूर्व संविदा-त्याग (धारा 60) और ब्याज सहित धन-वापसी (धारा 61)। धारा 64 नीलामी विक्रय के नियम निर्धारित करती है: नीलामकर्ता का हथौड़ा गिरने पर ही विक्रय पूर्ण होता है (उससे पूर्व बोली वापस ली जा सकती है); बिना पूर्व सूचना नकली बोली लगवाना (Puffer) क्रेता के विकल्प पर कपटपूर्ण व शून्यकरणीय है।',
    simplifiedPoints: [
      'Auction Hammer Rule (Sec. 64(2)): In an auction, the auctioneer’s announcement is an Invitation to Offer; each bid is an Offer; the fall of the hammer (or customary manner) is Acceptance! Hence a bidder can always withdraw his bid BEFORE the hammer falls (Payne v. Cave).',
      'Anticipatory Breach (Sec. 60, mirroring Sec. 39 ICA — Frost v. Knight / Hochster v. De La Tour): If aggrieved party elects to keep the contract alive until the due date and supervening impossibility intervenes (e.g., war/export ban), the contract gets discharged for BOTH parties!',
    ],
    hindiPoints: [
      'नीलामी में प्रत्येक बोली एक "प्रस्ताव" है और हथौड़ा गिरना "स्वीकृति"—अतः हथौड़ा गिरने से पूर्व बोलीदाता अपनी बोली कभी भी वापस ले सकता है (पेन बनाम केव — धारा 64(2))।',
      'बिना पूर्व सूचना कीमत बढ़ाने हेतु नकली बोलीदाता (Puffer) नियुक्त करना कपटपूर्ण है (धारा 64(6))।',
    ],
    landmarkCase: {
      name: 'Payne v. Cave & Hochster v. De La Tour',
      citation: '(1789) 3 TR 148 / (1853) 2 E & B 678',
      principle: 'A bidder at an auction may retract his bid at any time before the fall of the auctioneer’s hammer (Payne); upon anticipatory repudiation, promisee may sue immediately without waiting for performance date (Hochster).',
      hindiPrinciple: 'नीलामी में हथौड़ा गिरने से पहले बोली वापस ली जा सकती है (पेन बनाम केव); पूर्वकालिक संविदा-भंग पर नियत तिथि की प्रतीक्षा किए बिना तुरंत वाद लाया जा सकता है (होचस्टर)।',
    },
    tags: ['Suit for Price', 'Specific Performance', 'Anticipatory Breach', 'Auction Sale Sec 64'],
  },
];
