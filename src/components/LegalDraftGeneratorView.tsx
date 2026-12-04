import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileSignature,
  FileText,
  Printer,
  ShieldAlert,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { DraftTemplateId, LanguageMode } from '../types/legal';
import { useSpeechAloud } from '../utils/browserSpeech';
import { isAllowedExternalUrl } from '../utils/pdfAdoptedHelpers';
import { exportAsPrintablePdf } from '../utils/printExport';

interface LegalDraftGeneratorViewProps {
  lang: LanguageMode;
  initialTemplate?: DraftTemplateId;
}

interface TemplateMeta {
  id: DraftTemplateId;
  badge: string;
  enTitle: string;
  hiTitle: string;
  statuteRef: string;
  portalUrl?: string;
  portalLabel?: string;
}

const TEMPLATES: TemplateMeta[] = [
  {
    id: 'rti',
    badge: 'RTI Sec. 6(1)',
    enTitle: 'RTI Application',
    hiTitle: 'आरटीआई (RTI) आवेदन',
    statuteRef: 'Right to Information Act, 2005 — Sec. 6(1) & 7(1)',
    portalUrl: 'https://rtionline.gov.in/',
    portalLabel: 'RTI Online Portal',
  },
  {
    id: 'cheque138',
    badge: 'NI Act Sec. 138',
    enTitle: 'Cheque Bounce Notice',
    hiTitle: 'धारा 138 चेक बाउंस नोटिस',
    statuteRef: 'Negotiable Instruments Act, 1881 — Sec. 138 & 142',
    portalUrl: 'https://services.ecourts.gov.in/',
    portalLabel: 'eCourts Case Portal',
  },
  {
    id: 'cyber1930',
    badge: '1930 Emergency',
    enTitle: 'Cyber Fraud & Bank Freeze',
    hiTitle: 'साइबर ठगी (1930) व बैंक नोटिस',
    statuteRef: 'RBI Zero-Liability Circular + BNS Sec. 318(4) / IT Act Sec. 66D',
    portalUrl: 'https://cybercrime.gov.in/',
    portalLabel: 'cybercrime.gov.in',
  },
  {
    id: 'consumer',
    badge: 'CPA 2019',
    enTitle: 'Consumer Deficiency Notice',
    hiTitle: 'उपभोक्ता शिकायत नोटिस',
    statuteRef: 'Consumer Protection Act, 2019 — Sec. 2(11), 34 & 35',
    portalUrl: 'https://edaakhil.nic.in/',
    portalLabel: 'e-Daakhil / e-Jagriti',
  },
  {
    id: 'fir',
    badge: 'BNSS Sec. 173',
    enTitle: 'Zero FIR Police Complaint',
    hiTitle: 'ज़ीरो एफआईआर (Zero FIR) शिकायत',
    statuteRef: 'Bharatiya Nagarik Suraksha Sanhita, 2023 — Sec. 173(1)',
  },
  {
    id: 'rent',
    badge: '11-Month Leave',
    enTitle: 'Rent / Leave Agreement',
    hiTitle: 'किरायानामा (11 माह अनुबंध)',
    statuteRef: 'Transfer of Property Act, 1882 & Registration Act Sec. 17',
  },
];

function addDaysIso(isoDate: string, days: number): string {
  if (!isoDate) return '—';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '—';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export const LegalDraftGeneratorView: React.FC<LegalDraftGeneratorViewProps> = ({
  lang,
  initialTemplate = 'rti',
}) => {
  const [draftType, setDraftType] = useState<DraftTemplateId>(initialTemplate);
  const [draftLang, setDraftLang] = useState<'hi' | 'en'>(
    lang === 'en' ? 'en' : 'hi'
  );
  const [copied, setCopied] = useState(false);
  const [isBplRti, setIsBplRti] = useState(false);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [formData, setFormData] = useState({
    senderName: '',
    senderAddress: '',
    senderContact: '',
    recipientTitle: '',
    recipientAddress: '',
    subjectDetail: '',
    amountOrFee: '₹10 Postal Order / UPI Online',
    dateRef: todayIso,
    extraRef: '',
  });

  useEffect(() => {
    if (initialTemplate) {
      setDraftType(initialTemplate);
      if (initialTemplate === 'cheque138') {
        setDraftLang('en');
        setFormData((prev) => ({
          ...prev,
          amountOrFee: prev.amountOrFee.includes('Postal') ? '50000' : prev.amountOrFee,
        }));
      } else if (initialTemplate === 'rti') {
        setDraftLang(lang === 'en' ? 'en' : 'hi');
        setFormData((prev) => ({
          ...prev,
          amountOrFee: '₹10 Postal Order / Online Fee',
        }));
      }
    }
  }, [initialTemplate, lang]);

  const handleSelectTemplate = (id: DraftTemplateId) => {
    setDraftType(id);
    if (id === 'cheque138') {
      setDraftLang('en');
      setFormData((p) => ({
        ...p,
        amountOrFee: p.amountOrFee.includes('Postal') ? '50000' : p.amountOrFee,
      }));
    } else if (id === 'rti') {
      setFormData((p) => ({
        ...p,
        amountOrFee: '₹10 Postal Order / Online Fee',
      }));
    } else if (id === 'consumer' || id === 'cyber1930' || id === 'rent') {
      setFormData((p) => ({
        ...p,
        amountOrFee: p.amountOrFee.includes('Postal') ? '25000' : p.amountOrFee,
      }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const speech = useSpeechAloud();

  // Statutory Timeline Calculator for Sec 138 Cheque Bounce
  const chequeDeadlines = useMemo(() => {
    const returnMemoDate = formData.dateRef || todayIso;
    const noticeMustSendBy = addDaysIso(returnMemoDate, 30);
    const assumedReceipt = addDaysIso(returnMemoDate, 7);
    const cureWindowEnds = addDaysIso(assumedReceipt, 15);
    const complaintDeadline = addDaysIso(cureWindowEnds, 30);
    return {
      returnMemoDate,
      noticeMustSendBy,
      cureWindowEnds,
      complaintDeadline,
    };
  }, [formData.dateRef, todayIso]);

  // Consumer Commission Auto-Detector
  const consumerCommission = useMemo(() => {
    const numeric = Number(String(formData.amountOrFee).replace(/[^0-9.]/g, '')) || 0;
    if (numeric <= 5_000_000) {
      return {
        forumEn: 'District Consumer Disputes Redressal Commission',
        forumHi: 'जिला उपभोक्ता विवाद प्रतितोष आयोग',
        feeNote: numeric <= 500_000 ? '₹0 Court Fee (Up to ₹5 Lakh)' : 'Slab Fee via e-Daakhil',
      };
    }
    if (numeric <= 20_000_000) {
      return {
        forumEn: 'State Consumer Disputes Redressal Commission',
        forumHi: 'राज्य उपभोक्ता विवाद प्रतितोष आयोग',
        feeNote: 'Paid consideration ₹50 Lakh – ₹2 Crore',
      };
    }
    return {
      forumEn: 'National Consumer Disputes Redressal Commission (NCDRC)',
      forumHi: 'राष्ट्रीय उपभोक्ता विवाद प्रतितोष आयोग (NCDRC)',
      feeNote: 'Paid consideration above ₹2 Crore',
    };
  }, [formData.amountOrFee]);

  const generatedText = useMemo(() => {
    const todayFormatted =
      draftLang === 'hi'
        ? new Date().toLocaleDateString('hi-IN')
        : new Date().toLocaleDateString('en-IN');

    if (draftType === 'rti') {
      if (draftLang === 'hi') {
        return `सेवा में,
जन सूचना अधिकारी (Public Information Officer - PIO),
${formData.recipientTitle || '[विभाग / कार्यालय का नाम]'}
${formData.recipientAddress || '[कार्यालय का पूरा पता]'}

विषय: सूचना का अधिकार अधिनियम, 2005 (RTI Act, 2005) की धारा 6(1) के अंतर्गत सूचना प्राप्त करने हेतु आवेदन।

महोदय / महोदया,
मैं, ${formData.senderName || '[आपका पूरा नाम]'}, निवासी ${formData.senderAddress || '[आपका पूरा पता]'} (संपर्क: ${formData.senderContact || '[मोबाइल / ईमेल]'}), भारतीय नागरिक होने के नाते उपरोक्त अधिनियम की धारा 6(1) के अंतर्गत निम्नलिखित बिंदुओं पर प्रमाणित सूचना चाहता/चाहती हूँ:

1. ${formData.subjectDetail || '[यहाँ अपने प्रश्न या मांगी गई सूचना का स्पष्ट बिंदुवार विवरण लिखें]'}
2. उपरोक्त विषय से संबंधित फाइल नोटिंग्स (File Notings), आदेशों एवं पत्राचार की प्रमाणित प्रतिलिपि (Certified Copies) उपलब्ध कराई जाए।
3. यदि मांगी गई सूचना का कोई भाग किसी अन्य लोक प्राधिकारी से संबंधित हो, तो कृपया धारा 6(3) के अंतर्गत इस आवेदन को 5 दिनों के भीतर संबंधित अधिकारी को अंतरित करें।

आवेदन शुल्क विवरण: ${
          isBplRti
            ? 'आवेदक गरीबी रेखा से नीचे (BPL) श्रेणी का है, अतः धारा 7(5) के अंतर्गत शुल्क से मुक्त है (BPL प्रमाण-पत्र संलग्न)।'
            : `${formData.amountOrFee || '₹10 भारतीय पोस्टल ऑर्डर / ऑनलाइन रसीद'} संलग्न है।`
        }
कृपया अधिनियम की धारा 7(1) के अनुसार 30 दिनों की वैधानिक समय-सीमा के भीतर सूचना उपलब्ध कराने की कृपा करें।

दिनांक: ${formData.dateRef || todayFormatted}
भवदीय,

हस्ताक्षर: ____________________
नाम: ${formData.senderName || '[हस्ताक्षर व नाम]'}
पता: ${formData.senderAddress || '[पता]'}`;
      }

      return `To,
The Central / State Public Information Officer (PIO),
${formData.recipientTitle || '[Name of Public Authority / Department]'}
${formData.recipientAddress || '[Full Office Address]'}

Subject: Application seeking information under Section 6(1) of the Right to Information Act, 2005.

Sir / Madam,
I, ${formData.senderName || '[Applicant Full Name]'}, citizen of India, residing at ${formData.senderAddress || '[Full Postal Address]'} (Contact: ${formData.senderContact || '[Mobile / Email]'}), hereby request certified copies / point-wise information on the following matters under Section 6(1) of the RTI Act, 2005:

1. ${formData.subjectDetail || '[State specific, dated questions / file numbers / details sought]'}
2. Certified copies of all file notings, action-taken reports, orders, and official correspondence concerning the above matter.
3. If any part of this information is held by another public authority, kindly transfer that part within 5 days under Section 6(3) of the RTI Act, 2005.

Application Fee: ${
        isBplRti
          ? 'Exempted under Proviso to Section 7(5) as Applicant belongs to BPL category (BPL proof attached).'
          : `${formData.amountOrFee || '₹10 IPO / Court Fee / Online Receipt'} enclosed (${formData.extraRef || 'Receipt / IPO No.'}).`
      }
Kindly furnish the requested information within the statutory period of 30 days under Section 7(1).

Date: ${formData.dateRef || todayFormatted}
Yours faithfully,

Signature: ____________________
Name: ${formData.senderName || '[Applicant Name]'}`;
    }

    if (draftType === 'cheque138') {
      if (draftLang === 'hi') {
        return `पंजीकृत डाक (रसीद सहित) / स्पीड पोस्ट
परक्राम्य लिखत अधिनियम, 1881 (N.I. Act, 1881) की धारा 138 के अंतर्गत वैधानिक मांग नोटिस

दिनांक: ${todayFormatted}

प्रति,
${formData.recipientTitle || '[चेक जारीकर्ता / विपक्षी का नाम]'}
${formData.recipientAddress || '[विपक्षी का पूरा पता]'}

विषय: चेक अनादरण (Cheque Bounce) होने पर परक्राम्य लिखत अधिनियम, 1881 की धारा 138 के अधीन 15-दिवसीय वैधानिक मांग नोटिस।

महोदय,
मैं / मेरे मुवक्किल ${formData.senderName || '[आपका नाम]'}, निवासी ${formData.senderAddress || '[आपका पूरा पता]'} की ओर से आपको यह वैधानिक नोटिस प्रेषित किया जाता है:

1. यह कि आपने वैध ऋण / देनदारी के भुगतान स्वरूप चेक विवरण: ${formData.subjectDetail || '[चेक संख्या, दिनांक एवं बैंक शाखा का नाम]'}, राशि ₹${formData.amountOrFee || '[राशि]'} मेरे पक्ष में जारी किया था।
2. यह कि उक्त चेक बैंक में प्रस्तुत करने पर दिनांक ${formData.dateRef || '[बैंक रिटर्न मेमो दिनांक]'} को "Funds Insufficient / Account Closed" की टिप्पणी के साथ अनादरित (Dishonour) होकर वापस आ गया।
3. अतः इस नोटिस की प्राप्ति के 15 (पंद्रह) दिनों के भीतर चेक राशि ₹${formData.amountOrFee || '[राशि]'} का भुगतान सुनिश्चित करें; अन्यथा आपके विरुद्ध धारा 138 N.I. Act, 1881 के अंतर्गत सक्षम न्यायालय में आपराधिक परिवाद संस्थित किया जाएगा (जिसमें 2 वर्ष तक का कारावास अथवा चेक राशि के दोगुने तक जुर्माना या दोनों का प्रावधान है), जिसके समस्त व्यय व परिणाम के उत्तरदायी आप स्वयं होंगे।

भवदीय,
${formData.senderName || '[हस्ताक्षर व नाम]'}
संपर्क: ${formData.senderContact || '[मोबाइल नंबर]'}`;
      }

      return `REGISTERED A.D. / SPEED POST / WHATSAPP & EMAIL
STATUTORY DEMAND NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881

Date: ${todayFormatted}

To,
${formData.recipientTitle || '[Name of Drawer / Accused]'}
${formData.recipientAddress || '[Full Address of Accused]'}

Subject: Statutory Legal Demand Notice under Section 138(b) of the Negotiable Instruments Act, 1881 for dishonour of Cheque.

Sir / Madam,
Under instructions from my client / On my own behalf, ${formData.senderName || '[Payee / Complainant Name]'}, resident of ${formData.senderAddress || '[Full Address]'} (Contact: ${formData.senderContact || '[Phone / Email]'}), I hereby serve upon you the following statutory notice:

1. That towards discharge of a legally enforceable debt / liability, you issued Cheque Details: ${formData.subjectDetail || '[Cheque No., Cheque Date & Drawee Bank Name]'} for a sum of ₹${formData.amountOrFee || '[Amount]'} in favour of the undersigned.
2. That when presented within its validity period, the said cheque was returned unpaid / dishonoured by the banker vide Return Memo dated ${formData.dateRef || '[Bank Return Memo Date]'} with endorsement "${formData.extraRef || 'Funds Insufficient / Exceeds Arrangement'}".
3. That this Statutory Notice is being dispatched within 30 days of receipt of bank dishonour intimation as mandated under Proviso (b) to Section 138 of the N.I. Act, 1881.
4. You are hereby called upon to pay the dishonoured cheque amount of ₹${formData.amountOrFee || '[Amount]'} within 15 (fifteen) days from the receipt of this notice, failing which criminal prosecution under Section 138 read with Section 142 of the Negotiable Instruments Act, 1881 (punishable with imprisonment up to 2 years, or fine up to twice the cheque amount, or both, plus interim compensation under Section 143A) shall be instituted against you at your sole risk, cost, and consequence.

Yours faithfully,

Signature: ____________________
${formData.senderName || '[Signature & Name of Payee / Counsel]'}`;
    }

    if (draftType === 'cyber1930') {
      return `URGENT — GOLDEN HOUR CYBER FRAUD FREEZE & RBI ZERO-LIABILITY INTIMATION
(Reported within 72 Hours under RBI Circular DBR.No.Leg.BC.78/09.07.005/2017-18 & BNS Sec. 318(4) / IT Act Sec. 66D)

Date: ${todayFormatted}

To,
1. The Nodal Officer / Branch Manager, ${formData.recipientTitle || '[Your Bank / PSP App Name]'}, ${formData.recipientAddress || '[Branch / Email]'}
2. Station House Officer, Cyber Crime Police Cell (NCRP 1930 Acknowledgement Ref: ${formData.extraRef || '[1930 Complaint Ack. No.]'})

Subject: Immediate Lien / Freeze Request & Zero-Customer-Liability Claim for Unauthorized Cyber Fraud of ₹${formData.amountOrFee || '[Amount]'}.

Sir / Madam,
I, ${formData.senderName || '[Account Holder Name]'}, residing at ${formData.senderAddress || '[Address]'} (Registered Mobile: ${formData.senderContact || '[Mobile No.]'}), urgently report an unauthorized fraudulent debit from my account / UPI:

1. Fraud Transaction Details (UTR / Date / Time / Beneficiary): ${formData.subjectDetail || '[Enter 12-digit UTR No., Date, Time, Account last 4 digits & Modus Operandi]'}
2. Total Defrauded Amount: ₹${formData.amountOrFee || '[Amount]'} on ${formData.dateRef || '[Date of Fraud]'}.
3. I have already called the National Cyber Crime Helpline 1930 / filed on cybercrime.gov.in (Ack No.: ${formData.extraRef || '[Ack No.]'}).
4. Under Paragraphs 6–9 of the RBI Master Circular on Customer Protection — Limiting Liability of Customers in Unauthorised Electronic Banking Transactions, since I am reporting this unauthorized transaction promptly within 3 working days, I request:
   (a) Immediate debit-freeze / lien recall via NPCI / beneficiary bank on the disputed UTR; and
   (b) Shadow credit / reversal of the disputed amount within 10 working days as mandated by RBI.

Yours faithfully,
${formData.senderName || '[Signature & Name]'}`;
    }

    if (draftType === 'consumer') {
      return `PRE-LITIGATION CONSUMER DEFICIENCY NOTICE
(Under Consumer Protection Act, 2019 — Prior to e-Daakhil / ${consumerCommission.forumEn})

Date: ${todayFormatted}

To,
${formData.recipientTitle || '[Seller / E-Commerce Company / Service Provider]'}
${formData.recipientAddress || '[Registered Office / Grievance Officer Address]'}

Subject: Final Legal Notice for Refund / Replacement & Compensation for Defective Goods / Deficiency in Service (Order/Invoice: ${formData.extraRef || '[Invoice / Order ID]'}).

Sir / Madam,
I, ${formData.senderName || '[Consumer Name]'}, resident of ${formData.senderAddress || '[Full Address]'} (Contact: ${formData.senderContact || '[Mobile / Email]'}), state as follows:

1. That on ${formData.dateRef || '[Purchase Date]'}, I paid ₹${formData.amountOrFee || '[Paid Amount]'} towards: ${formData.subjectDetail || '[Product / Service Description & Specific Defect / Unfair Trade Practice]'}.
2. That despite repeated complaints, you have failed to rectify the defect / refund the amount, constituting "Deficiency" under Section 2(11) and "Unfair Trade Practice" under Section 2(47) of the Consumer Protection Act, 2019.
3. Take notice that if full refund/rectification of ₹${formData.amountOrFee || '[Amount]'} along with compensation for mental harassment is not processed within 15 days, I shall file an online complaint on e-Daakhil / e-Jagriti before the ${consumerCommission.forumEn} (${consumerCommission.feeNote}).

Yours sincerely,
${formData.senderName || '[Consumer Signature & Name]'}`;
    }

    if (draftType === 'fir') {
      return `सेवा में,
थाना प्रभारी अधिकारी (Station House Officer - SHO),
${formData.recipientTitle || '[पुलिस थाना का नाम — किसी भी थाने में Zero FIR दर्ज हो सकती है]'}
${formData.recipientAddress || '[जिला व राज्य]'}

विषय: भारतीय नागरिक सुरक्षा संहिता, 2023 (BNSS, 2023) की धारा 173(1) के अंतर्गत संज्ञेय अपराध की प्रथम सूचना रिपोर्ट (FIR / Zero FIR) दर्ज करने हेतु आवेदन।

महोदय,
मैं, ${formData.senderName || '[शिकायतकर्ता का नाम]'}, निवासी ${formData.senderAddress || '[पूरा पता]'} (मोबाइल: ${formData.senderContact || '[मोबाइल नंबर]'}), निवेदन करता/करती हूँ कि:

1. घटना की दिनांक, समय व स्थान: ${formData.dateRef || '[दिनांक व समय]'} — ${formData.extraRef || '[घटनास्थल]'}.
2. घटना का विस्तृत विवरण व आरोपी (यदि ज्ञात हो): ${formData.subjectDetail || '[यहाँ घटना का क्रमवार, स्पष्ट व सत्य विवरण लिखें]'}.
3. अनुमानित क्षति / चोरी गई संपत्ति (यदि कोई हो): ${formData.amountOrFee || 'लागू नहीं'}.

अतः BNSS, 2023 की धारा 173(1) व धारा 173(2) के तहत तत्काल FIR / Zero FIR पंजीकृत कर मुझे उसकी निःशुल्क प्रतिलिपि (Free Copy of FIR) प्रदान करने की कृपा करें।

दिनांक: ${todayFormatted}
प्रार्थी / शिकायतकर्ता:
${formData.senderName || '[हस्ताक्षर व नाम]'}`;
    }

    return `LEAVE AND LICENCE / 11-MONTH RESIDENTIAL RENT AGREEMENT SUMMARY DRAFT

This Leave and Licence Agreement is executed on ${todayFormatted} at ${formData.recipientAddress || '[City / State]'} BETWEEN:

LICENSOR / LANDLORD: ${formData.recipientTitle || '[Landlord Full Name]'}, residing at ${formData.recipientAddress || '[Property / Landlord Address]'}
AND
LICENSEE / TENANT: ${formData.senderName || '[Tenant Full Name]'}, permanent resident of ${formData.senderAddress || '[Tenant Permanent Address]'} (Contact: ${formData.senderContact || '[Mobile]'}).

KEY TERMS AGREED:
1. Licensed Premises: ${formData.subjectDetail || '[Flat / House No., Floor, Society, City & Electricity Meter Reading]'}.
2. Term: 11 (Eleven) Months commencing from ${formData.dateRef || todayIso} (renewable only by mutual written consent).
3. Monthly Licence Fee (Rent): ₹${formData.amountOrFee || '[Monthly Rent]'} payable on or before the 7th day of every calendar month, excluding electricity & maintenance charges.
4. Interest-Free Refundable Security Deposit: ₹${formData.extraRef || '[Security Deposit Amount]'} refundable upon peaceful handover of vacant possession.
5. Termination Notice: Either party may terminate this agreement by giving 1 (one) month prior written notice.

WITNESSES:
1. ____________________          Licensor Signature: ____________________
2. ____________________          Licensee Signature: ____________________`;
  }, [
    consumerCommission.feeNote,
    consumerCommission.forumEn,
    draftLang,
    draftType,
    formData,
    isBplRti,
    todayIso,
  ]);

  const activeMeta = TEMPLATES.find((t) => t.id === draftType) || TEMPLATES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback textarea copy
      const el = document.createElement('textarea');
      el.value = generatedText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([generatedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vidhisanhita-${draftType}-draft.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadWordDoc = () => {
    const escaped = generatedText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');
    const docHtml = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>${activeMeta.enTitle}</title></head>
<body style="font-family: 'Noto Sans Devanagari', 'Times New Roman', serif; font-size: 12pt; line-height: 1.65; margin: 1in;">
${escaped}
</body></html>`;
    const blob = new Blob(['\ufeff', docHtml], {
      type: 'application/msword;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vidhisanhita-${draftType}-draft.doc`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handlePrintPdf = () => {
    exportAsPrintablePdf(`${activeMeta.enTitle} (${activeMeta.badge})`, activeMeta.statuteRef, [
      {
        heading: `${activeMeta.enTitle} · ${activeMeta.hiTitle}`,
        badge: activeMeta.badge,
        paragraphs: [generatedText],
      },
    ]);
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header Banner */}
      <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 text-xs font-semibold text-[var(--accent-gold)]">
            <FileSignature className="w-3.5 h-3.5" />
            <span>Docassemble-Style Guided Legal Document Automation · 100% Offline &amp; Private</span>
          </div>
          {activeMeta.portalUrl && isAllowedExternalUrl(activeMeta.portalUrl) && (
            <a
              href={activeMeta.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--accent-teal)] hover:underline"
            >
              <span>Official Filing: {activeMeta.portalLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <h1 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'विधिक ड्राफ्ट व नोटिस जनरेटर — RTI, धारा 138 चेक बाउंस, साइबर 1930 व Zero FIR'
            : 'Guided Legal Draft & Notice Generator — RTI, Sec. 138, Cyber 1930 & Zero FIR'}
        </h1>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'फॉर्म में अपनी जानकारी भरें (सब कुछ केवल आपके ब्राउज़र में सुरक्षित रहता है, किसी सर्वर पर नहीं जाता) और तुरंत PDF, MS Word (.doc) या टेक्स्ट में डाउनलोड करें।'
            : 'Fill the guided interview fields on the left (100% client-side in your browser — zero server upload) and export instantly as Printable PDF, MS Word (.doc), or Plain Text.'}
        </p>

        {/* Template Selector Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
          {TEMPLATES.map((tpl) => {
            const active = draftType === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl.id)}
                className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)] text-[var(--text-primary)] shadow-sm'
                    : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono-code text-[10px] font-bold text-[var(--accent-gold)]">
                  {tpl.badge}
                </div>
                <div className="text-xs font-semibold mt-0.5 truncate">
                  {lang === 'hi' ? tpl.hiTitle : tpl.enTitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Context Banner: Cyber 1930 Golden 2-Hour Workflow OR Sec 138 Statutory Deadlines */}
      {draftType === 'cyber1930' && (
        <div className="rounded-2xl p-4 sm:p-5 bg-rose-500/10 border border-rose-500/35 space-y-2">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-400">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>
              First 2-Hour Golden Action Workflow for UPI / Bank Cyber Fraud (प्रथम 2 घंटे का गोल्डन एक्शन)
            </span>
          </div>
          <ol className="grid sm:grid-cols-3 gap-2.5 text-xs text-[var(--text-primary)] list-decimal list-inside">
            <li className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <strong>Minute 0–15:</strong> Dial <strong>1930</strong> immediately &amp; keep the 12-digit UTR number ready so I4C freezes the recipient mule bank account.
            </li>
            <li className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <strong>Hour 1–2:</strong> Lodge complaint on <strong>cybercrime.gov.in</strong> with screenshots &amp; bank SMS, and note the Acknowledgement Number below.
            </li>
            <li className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <strong>Within 72 Hours:</strong> Serve the RBI Zero-Liability Notice below on your Bank Nodal Officer for mandatory 10-day shadow reversal.
            </li>
          </ol>
        </div>
      )}

      {draftType === 'cheque138' && (
        <div className="rounded-2xl p-4 sm:p-5 bg-amber-500/10 border border-amber-500/35 space-y-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
            <CalendarClock className="w-4 h-4 shrink-0" />
            <span>
              Live Section 138 &amp; 142 NI Act Statutory Limitation Calculator (Based on Return Memo Date: {chequeDeadlines.returnMemoDate})
            </span>
          </div>
          <div className="grid sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <span className="text-[var(--text-muted)] block">1. Dispatch Legal Notice By (+30d)</span>
              <strong className="font-mono-code text-sm text-[var(--accent-teal)]">
                {chequeDeadlines.noticeMustSendBy}
              </strong>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <span className="text-[var(--text-muted)] block">2. 15-Day Drawer Cure Window Ends (~)</span>
              <strong className="font-mono-code text-sm text-[var(--accent-gold)]">
                {chequeDeadlines.cureWindowEnds}
              </strong>
            </div>
            <div className="p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
              <span className="text-[var(--text-muted)] block">3. File Sec. 142 Court Complaint By (+30d)</span>
              <strong className="font-mono-code text-sm text-rose-400">
                {chequeDeadlines.complaintDeadline}
              </strong>
            </div>
          </div>
        </div>
      )}

      {/* Main Split Grid: Guided Form (Left) + Live Legal Document Preview (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Guided Form */}
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                {lang === 'hi' ? '1. विवरण भरें (Guided Inputs)' : '1. Fill Guided Details'}
              </h2>
              <p className="text-[11px] text-[var(--text-muted)]">{activeMeta.statuteRef}</p>
            </div>

            {(draftType === 'rti' || draftType === 'cheque138') && (
              <div
                role="group"
                aria-label="Draft Output Language"
                className="flex items-center p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() => setDraftLang('hi')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    draftLang === 'hi'
                      ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  हिंदी ड्राफ्ट
                </button>
                <button
                  type="button"
                  onClick={() => setDraftLang('en')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${
                    draftLang === 'en'
                      ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  English Draft
                </button>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="draft-senderName"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {draftType === 'rent'
                  ? 'Tenant / Licensee Full Name (किरायेदार का नाम)'
                  : 'Your Full Name / Applicant / Complainant (आपका पूरा नाम)'}
              </label>
              <input
                id="draft-senderName"
                name="senderName"
                value={formData.senderName}
                onChange={handleChange}
                placeholder="e.g. राजेश कुमार शर्मा / Rajesh Kumar Sharma"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="draft-senderAddress"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  Your Full Postal Address (आपका पता)
                </label>
                <input
                  id="draft-senderAddress"
                  name="senderAddress"
                  value={formData.senderAddress}
                  onChange={handleChange}
                  placeholder="House No., Street, District, PIN"
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
                />
              </div>
              <div>
                <label
                  htmlFor="draft-senderContact"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  Mobile / Email (मोबाइल व ईमेल)
                </label>
                <input
                  id="draft-senderContact"
                  name="senderContact"
                  value={formData.senderContact}
                  onChange={handleChange}
                  placeholder="+91-98XXXXXXXX / email"
                  className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="draft-recipientTitle"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {draftType === 'rti'
                  ? 'Department / Office Name (विभाग / कार्यालय का नाम)'
                  : draftType === 'cheque138'
                  ? 'Accused / Cheque Drawer Name (विपक्षी का नाम)'
                  : draftType === 'cyber1930'
                  ? 'Your Bank / UPI App Name (बैंक का नाम)'
                  : draftType === 'consumer'
                  ? 'Company / Seller Name (कंपनी / विक्रेता का नाम)'
                  : draftType === 'fir'
                  ? 'Police Station Name (थाना — Zero FIR हेतु कोई भी थाना)'
                  : 'Landlord / Licensor Full Name (मकान मालिक का नाम)'}
              </label>
              <input
                id="draft-recipientTitle"
                name="recipientTitle"
                value={formData.recipientTitle}
                onChange={handleChange}
                placeholder={
                  draftType === 'rti'
                    ? 'जैसे: कार्यालय जिलाधिकारी / नगर निगम / तहसीलदार'
                    : 'Enter Recipient / Authority / Opposite Party Name'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            <div>
              <label
                htmlFor="draft-recipientAddress"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {draftType === 'rent'
                  ? 'Property / Landlord Address (संपत्ति व शहर का पता)'
                  : 'Department / Opposite Party Full Address (विभाग या विपक्षी का पता)'}
              </label>
              <input
                id="draft-recipientAddress"
                name="recipientAddress"
                value={formData.recipientAddress}
                onChange={handleChange}
                placeholder="Full Office / Opposite Party Postal Address & PIN"
                className="w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            <div>
              <label
                htmlFor="draft-subjectDetail"
                className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
              >
                {draftType === 'rti'
                  ? 'Specific Information Points Sought (मांगी गई सूचना के बिंदु)'
                  : draftType === 'cheque138'
                  ? 'Cheque No., Cheque Date & Bank Branch (चेक नंबर, तारीख व बैंक)'
                  : draftType === 'cyber1930'
                  ? '12-Digit UTR No., Time & Fraud Details (UTR नंबर व ठगी का विवरण)'
                  : draftType === 'consumer'
                  ? 'Product / Service & Specific Defect (उत्पाद व सेवा में कमी का विवरण)'
                  : draftType === 'fir'
                  ? 'Chronological Incident Facts (घटना का पूरा विवरण)'
                  : 'Flat / House Description & Fixtures (मकान का विवरण)'}
              </label>
              <textarea
                id="draft-subjectDetail"
                name="subjectDetail"
                rows={3}
                value={formData.subjectDetail}
                onChange={handleChange}
                placeholder={
                  draftType === 'rti'
                    ? 'मांगी गई सूचना के स्पष्ट बिंदु लिखें...'
                    : draftType === 'cheque138'
                    ? 'e.g. Cheque No. 458912 dated 15-11-2026 drawn on SBI Hazratganj Branch'
                    : 'Enter clear factual details, dates, and reference numbers...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="draft-amountOrFee"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {draftType === 'rti'
                    ? 'RTI Fee (शुल्क)'
                    : draftType === 'rent'
                    ? 'Monthly Rent ₹'
                    : 'Amount Involved (₹)'}
                </label>
                <input
                  id="draft-amountOrFee"
                  name="amountOrFee"
                  value={formData.amountOrFee}
                  onChange={handleChange}
                  disabled={draftType === 'rti' && isBplRti}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-dateRef"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {draftType === 'cheque138'
                    ? 'Return Memo Date'
                    : draftType === 'rent'
                    ? 'Start Date'
                    : 'Key Date (दिनांक)'}
                </label>
                <input
                  id="draft-dateRef"
                  type="date"
                  name="dateRef"
                  value={formData.dateRef}
                  onChange={handleChange}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
                />
              </div>

              <div>
                <label
                  htmlFor="draft-extraRef"
                  className="block text-xs font-medium text-[var(--text-secondary)] mb-1"
                >
                  {draftType === 'cheque138'
                    ? 'Dishonour Reason'
                    : draftType === 'cyber1930'
                    ? '1930 Ack No.'
                    : draftType === 'consumer'
                    ? 'Invoice / Order ID'
                    : draftType === 'rent'
                    ? 'Security Deposit ₹'
                    : 'IPO / Place Ref'}
                </label>
                <input
                  id="draft-extraRef"
                  name="extraRef"
                  value={formData.extraRef}
                  onChange={handleChange}
                  placeholder="Optional ref..."
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
                />
              </div>
            </div>

            {draftType === 'rti' && (
              <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBplRti}
                  onChange={(e) => setIsBplRti(e.target.checked)}
                  className="rounded accent-[var(--accent-teal-strong)]"
                />
                <span>
                  BPL Applicant — Claim ₹0 Fee Exemption under Proviso to Section 7(5) RTI Act
                </span>
              </label>
            )}
          </div>
        </div>

        {/* Right: Live Formatted Legal Draft Preview + One-Click Exports */}
        <div className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[var(--accent-gold)]" />
                <span className="text-xs font-mono-code uppercase tracking-wider font-semibold text-[var(--accent-gold)]">
                  Live Legal Draft Preview
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {speech.supported && (
                  <button
                    type="button"
                    onClick={() =>
                      speech.speak(
                        `draft-${draftType}`,
                        generatedText,
                        draftLang === 'hi' ? 'hi' : 'en'
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--accent-gold)] transition cursor-pointer"
                  >
                    {speech.speakingId === `draft-${draftType}` ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-input)] hover:border-[var(--border-strong)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrintPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-semibold transition cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / PDF</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadWordDoc}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/40 text-xs font-semibold text-[var(--accent-gold)] transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>.DOC (Word)</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer"
                >
                  <span>.TXT</span>
                </button>
              </div>
            </div>

            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[var(--text-primary)] bg-[var(--bg-primary)] p-4 sm:p-5 rounded-xl border border-[var(--border-subtle)] leading-relaxed max-h-[520px] overflow-y-auto">
              {generatedText}
            </pre>
          </div>

          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-[11px] text-[var(--text-secondary)]">
            <AlertTriangle className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
            <span>
              <strong>Educational Template Notice:</strong> Verify dates, addresses, and limitation periods carefully before dispatch. For formal court litigation or free legal representation, contact a licensed Advocate or <strong>NALSA Toll-Free Legal Aid Helpline 15100</strong>.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
