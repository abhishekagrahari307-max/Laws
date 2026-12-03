import{r as i,j as e}from"./vendor-react-DjJscguq.js";import{u as w}from"./browserSpeech-BAoA1OlO.js";import{i as E}from"./pdfAdoptedHelpers-7q6djDJT.js";import{e as P}from"./printExport-CM5CxGw0.js";import{F as O,W as L,g as k,af as B,Z as M,V as U,K as q,ag as H,N as G,_ as Y,a1 as Z,T as W}from"./vendor-icons-C42XPIAE.js";const R=[{id:"rti",badge:"RTI Sec. 6(1)",enTitle:"RTI Application",hiTitle:"आरटीआई (RTI) आवेदन",statuteRef:"Right to Information Act, 2005 — Sec. 6(1) & 7(1)",portalUrl:"https://rtionline.gov.in/",portalLabel:"RTI Online Portal"},{id:"cheque138",badge:"NI Act Sec. 138",enTitle:"Cheque Bounce Notice",hiTitle:"धारा 138 चेक बाउंस नोटिस",statuteRef:"Negotiable Instruments Act, 1881 — Sec. 138 & 142",portalUrl:"https://services.ecourts.gov.in/",portalLabel:"eCourts Case Portal"},{id:"cyber1930",badge:"1930 Emergency",enTitle:"Cyber Fraud & Bank Freeze",hiTitle:"साइबर ठगी (1930) व बैंक नोटिस",statuteRef:"RBI Zero-Liability Circular + BNS Sec. 318(4) / IT Act Sec. 66D",portalUrl:"https://cybercrime.gov.in/",portalLabel:"cybercrime.gov.in"},{id:"consumer",badge:"CPA 2019",enTitle:"Consumer Deficiency Notice",hiTitle:"उपभोक्ता शिकायत नोटिस",statuteRef:"Consumer Protection Act, 2019 — Sec. 2(11), 34 & 35",portalUrl:"https://edaakhil.nic.in/",portalLabel:"e-Daakhil / e-Jagriti"},{id:"fir",badge:"BNSS Sec. 173",enTitle:"Zero FIR Police Complaint",hiTitle:"ज़ीरो एफआईआर (Zero FIR) शिकायत",statuteRef:"Bharatiya Nagarik Suraksha Sanhita, 2023 — Sec. 173(1)"},{id:"rent",badge:"11-Month Leave",enTitle:"Rent / Leave Agreement",hiTitle:"किरायानामा (11 माह अनुबंध)",statuteRef:"Transfer of Property Act, 1882 & Registration Act Sec. 17"}];function j(o,c){if(!o)return"—";const a=new Date(o);return Number.isNaN(a.getTime())?"—":(a.setDate(a.getDate()+c),a.toISOString().slice(0,10))}const Q=({lang:o,initialTemplate:c="rti"})=>{const[a,C]=i.useState(c),[l,p]=i.useState(o==="en"?"en":"hi"),[A,N]=i.useState(!1),[f,S]=i.useState(!1),b=i.useMemo(()=>new Date().toISOString().slice(0,10),[]),[t,x]=i.useState({senderName:"",senderAddress:"",senderContact:"",recipientTitle:"",recipientAddress:"",subjectDetail:"",amountOrFee:"₹10 Postal Order / UPI Online",dateRef:b,extraRef:""});i.useEffect(()=>{c&&(C(c),c==="cheque138"?(p("en"),x(r=>({...r,amountOrFee:r.amountOrFee.includes("Postal")?"50000":r.amountOrFee}))):c==="rti"&&(p(o==="en"?"en":"hi"),x(r=>({...r,amountOrFee:"₹10 Postal Order / Online Fee"}))))},[c,o]);const D=r=>{C(r),r==="cheque138"?(p("en"),x(n=>({...n,amountOrFee:n.amountOrFee.includes("Postal")?"50000":n.amountOrFee}))):r==="rti"?x(n=>({...n,amountOrFee:"₹10 Postal Order / Online Fee"})):(r==="consumer"||r==="cyber1930"||r==="rent")&&x(n=>({...n,amountOrFee:n.amountOrFee.includes("Postal")?"25000":n.amountOrFee}))},d=r=>{x(n=>({...n,[r.target.name]:r.target.value}))},_=w(),y=i.useMemo(()=>{const r=t.dateRef||b,n=j(r,30),m=j(r,7),g=j(m,15),v=j(g,30);return{returnMemoDate:r,noticeMustSendBy:n,cureWindowEnds:g,complaintDeadline:v}},[t.dateRef,b]),h=i.useMemo(()=>{const r=Number(String(t.amountOrFee).replace(/[^0-9.]/g,""))||0;return r<=5e6?{forumEn:"District Consumer Disputes Redressal Commission",forumHi:"जिला उपभोक्ता विवाद प्रतितोष आयोग",feeNote:r<=5e5?"₹0 Court Fee (Up to ₹5 Lakh)":"Slab Fee via e-Daakhil"}:r<=2e7?{forumEn:"State Consumer Disputes Redressal Commission",forumHi:"राज्य उपभोक्ता विवाद प्रतितोष आयोग",feeNote:"Paid consideration ₹50 Lakh – ₹2 Crore"}:{forumEn:"National Consumer Disputes Redressal Commission (NCDRC)",forumHi:"राष्ट्रीय उपभोक्ता विवाद प्रतितोष आयोग (NCDRC)",feeNote:"Paid consideration above ₹2 Crore"}},[t.amountOrFee]),u=i.useMemo(()=>{const r=l==="hi"?new Date().toLocaleDateString("hi-IN"):new Date().toLocaleDateString("en-IN");return a==="rti"?l==="hi"?`सेवा में,
जन सूचना अधिकारी (Public Information Officer - PIO),
${t.recipientTitle||"[विभाग / कार्यालय का नाम]"}
${t.recipientAddress||"[कार्यालय का पूरा पता]"}

विषय: सूचना का अधिकार अधिनियम, 2005 (RTI Act, 2005) की धारा 6(1) के अंतर्गत सूचना प्राप्त करने हेतु आवेदन।

महोदय / महोदया,
मैं, ${t.senderName||"[आपका पूरा नाम]"}, निवासी ${t.senderAddress||"[आपका पूरा पता]"} (संपर्क: ${t.senderContact||"[मोबाइल / ईमेल]"}), भारतीय नागरिक होने के नाते उपरोक्त अधिनियम की धारा 6(1) के अंतर्गत निम्नलिखित बिंदुओं पर प्रमाणित सूचना चाहता/चाहती हूँ:

1. ${t.subjectDetail||"[यहाँ अपने प्रश्न या मांगी गई सूचना का स्पष्ट बिंदुवार विवरण लिखें]"}
2. उपरोक्त विषय से संबंधित फाइल नोटिंग्स (File Notings), आदेशों एवं पत्राचार की प्रमाणित प्रतिलिपि (Certified Copies) उपलब्ध कराई जाए।
3. यदि मांगी गई सूचना का कोई भाग किसी अन्य लोक प्राधिकारी से संबंधित हो, तो कृपया धारा 6(3) के अंतर्गत इस आवेदन को 5 दिनों के भीतर संबंधित अधिकारी को अंतरित करें।

आवेदन शुल्क विवरण: ${f?"आवेदक गरीबी रेखा से नीचे (BPL) श्रेणी का है, अतः धारा 7(5) के अंतर्गत शुल्क से मुक्त है (BPL प्रमाण-पत्र संलग्न)।":`${t.amountOrFee||"₹10 भारतीय पोस्टल ऑर्डर / ऑनलाइन रसीद"} संलग्न है।`}
कृपया अधिनियम की धारा 7(1) के अनुसार 30 दिनों की वैधानिक समय-सीमा के भीतर सूचना उपलब्ध कराने की कृपा करें।

दिनांक: ${t.dateRef||r}
भवदीय,

हस्ताक्षर: ____________________
नाम: ${t.senderName||"[हस्ताक्षर व नाम]"}
पता: ${t.senderAddress||"[पता]"}`:`To,
The Central / State Public Information Officer (PIO),
${t.recipientTitle||"[Name of Public Authority / Department]"}
${t.recipientAddress||"[Full Office Address]"}

Subject: Application seeking information under Section 6(1) of the Right to Information Act, 2005.

Sir / Madam,
I, ${t.senderName||"[Applicant Full Name]"}, citizen of India, residing at ${t.senderAddress||"[Full Postal Address]"} (Contact: ${t.senderContact||"[Mobile / Email]"}), hereby request certified copies / point-wise information on the following matters under Section 6(1) of the RTI Act, 2005:

1. ${t.subjectDetail||"[State specific, dated questions / file numbers / details sought]"}
2. Certified copies of all file notings, action-taken reports, orders, and official correspondence concerning the above matter.
3. If any part of this information is held by another public authority, kindly transfer that part within 5 days under Section 6(3) of the RTI Act, 2005.

Application Fee: ${f?"Exempted under Proviso to Section 7(5) as Applicant belongs to BPL category (BPL proof attached).":`${t.amountOrFee||"₹10 IPO / Court Fee / Online Receipt"} enclosed (${t.extraRef||"Receipt / IPO No."}).`}
Kindly furnish the requested information within the statutory period of 30 days under Section 7(1).

Date: ${t.dateRef||r}
Yours faithfully,

Signature: ____________________
Name: ${t.senderName||"[Applicant Name]"}`:a==="cheque138"?l==="hi"?`पंजीकृत डाक (रसीद सहित) / स्पीड पोस्ट
परक्राम्य लिखत अधिनियम, 1881 (N.I. Act, 1881) की धारा 138 के अंतर्गत वैधानिक मांग नोटिस

दिनांक: ${r}

प्रति,
${t.recipientTitle||"[चेक जारीकर्ता / विपक्षी का नाम]"}
${t.recipientAddress||"[विपक्षी का पूरा पता]"}

विषय: चेक अनादरण (Cheque Bounce) होने पर परक्राम्य लिखत अधिनियम, 1881 की धारा 138 के अधीन 15-दिवसीय वैधानिक मांग नोटिस।

महोदय,
मैं / मेरे मुवक्किल ${t.senderName||"[आपका नाम]"}, निवासी ${t.senderAddress||"[आपका पूरा पता]"} की ओर से आपको यह वैधानिक नोटिस प्रेषित किया जाता है:

1. यह कि आपने वैध ऋण / देनदारी के भुगतान स्वरूप चेक विवरण: ${t.subjectDetail||"[चेक संख्या, दिनांक एवं बैंक शाखा का नाम]"}, राशि ₹${t.amountOrFee||"[राशि]"} मेरे पक्ष में जारी किया था।
2. यह कि उक्त चेक बैंक में प्रस्तुत करने पर दिनांक ${t.dateRef||"[बैंक रिटर्न मेमो दिनांक]"} को "Funds Insufficient / Account Closed" की टिप्पणी के साथ अनादरित (Dishonour) होकर वापस आ गया।
3. अतः इस नोटिस की प्राप्ति के 15 (पंद्रह) दिनों के भीतर चेक राशि ₹${t.amountOrFee||"[राशि]"} का भुगतान सुनिश्चित करें; अन्यथा आपके विरुद्ध धारा 138 N.I. Act, 1881 के अंतर्गत सक्षम न्यायालय में आपराधिक परिवाद संस्थित किया जाएगा (जिसमें 2 वर्ष तक का कारावास अथवा चेक राशि के दोगुने तक जुर्माना या दोनों का प्रावधान है), जिसके समस्त व्यय व परिणाम के उत्तरदायी आप स्वयं होंगे।

भवदीय,
${t.senderName||"[हस्ताक्षर व नाम]"}
संपर्क: ${t.senderContact||"[मोबाइल नंबर]"}`:`REGISTERED A.D. / SPEED POST / WHATSAPP & EMAIL
STATUTORY DEMAND NOTICE UNDER SECTION 138 OF THE NEGOTIABLE INSTRUMENTS ACT, 1881

Date: ${r}

To,
${t.recipientTitle||"[Name of Drawer / Accused]"}
${t.recipientAddress||"[Full Address of Accused]"}

Subject: Statutory Legal Demand Notice under Section 138(b) of the Negotiable Instruments Act, 1881 for dishonour of Cheque.

Sir / Madam,
Under instructions from my client / On my own behalf, ${t.senderName||"[Payee / Complainant Name]"}, resident of ${t.senderAddress||"[Full Address]"} (Contact: ${t.senderContact||"[Phone / Email]"}), I hereby serve upon you the following statutory notice:

1. That towards discharge of a legally enforceable debt / liability, you issued Cheque Details: ${t.subjectDetail||"[Cheque No., Cheque Date & Drawee Bank Name]"} for a sum of ₹${t.amountOrFee||"[Amount]"} in favour of the undersigned.
2. That when presented within its validity period, the said cheque was returned unpaid / dishonoured by the banker vide Return Memo dated ${t.dateRef||"[Bank Return Memo Date]"} with endorsement "${t.extraRef||"Funds Insufficient / Exceeds Arrangement"}".
3. That this Statutory Notice is being dispatched within 30 days of receipt of bank dishonour intimation as mandated under Proviso (b) to Section 138 of the N.I. Act, 1881.
4. You are hereby called upon to pay the dishonoured cheque amount of ₹${t.amountOrFee||"[Amount]"} within 15 (fifteen) days from the receipt of this notice, failing which criminal prosecution under Section 138 read with Section 142 of the Negotiable Instruments Act, 1881 (punishable with imprisonment up to 2 years, or fine up to twice the cheque amount, or both, plus interim compensation under Section 143A) shall be instituted against you at your sole risk, cost, and consequence.

Yours faithfully,

Signature: ____________________
${t.senderName||"[Signature & Name of Payee / Counsel]"}`:a==="cyber1930"?`URGENT — GOLDEN HOUR CYBER FRAUD FREEZE & RBI ZERO-LIABILITY INTIMATION
(Reported within 72 Hours under RBI Circular DBR.No.Leg.BC.78/09.07.005/2017-18 & BNS Sec. 318(4) / IT Act Sec. 66D)

Date: ${r}

To,
1. The Nodal Officer / Branch Manager, ${t.recipientTitle||"[Your Bank / PSP App Name]"}, ${t.recipientAddress||"[Branch / Email]"}
2. Station House Officer, Cyber Crime Police Cell (NCRP 1930 Acknowledgement Ref: ${t.extraRef||"[1930 Complaint Ack. No.]"})

Subject: Immediate Lien / Freeze Request & Zero-Customer-Liability Claim for Unauthorized Cyber Fraud of ₹${t.amountOrFee||"[Amount]"}.

Sir / Madam,
I, ${t.senderName||"[Account Holder Name]"}, residing at ${t.senderAddress||"[Address]"} (Registered Mobile: ${t.senderContact||"[Mobile No.]"}), urgently report an unauthorized fraudulent debit from my account / UPI:

1. Fraud Transaction Details (UTR / Date / Time / Beneficiary): ${t.subjectDetail||"[Enter 12-digit UTR No., Date, Time, Account last 4 digits & Modus Operandi]"}
2. Total Defrauded Amount: ₹${t.amountOrFee||"[Amount]"} on ${t.dateRef||"[Date of Fraud]"}.
3. I have already called the National Cyber Crime Helpline 1930 / filed on cybercrime.gov.in (Ack No.: ${t.extraRef||"[Ack No.]"}).
4. Under Paragraphs 6–9 of the RBI Master Circular on Customer Protection — Limiting Liability of Customers in Unauthorised Electronic Banking Transactions, since I am reporting this unauthorized transaction promptly within 3 working days, I request:
   (a) Immediate debit-freeze / lien recall via NPCI / beneficiary bank on the disputed UTR; and
   (b) Shadow credit / reversal of the disputed amount within 10 working days as mandated by RBI.

Yours faithfully,
${t.senderName||"[Signature & Name]"}`:a==="consumer"?`PRE-LITIGATION CONSUMER DEFICIENCY NOTICE
(Under Consumer Protection Act, 2019 — Prior to e-Daakhil / ${h.forumEn})

Date: ${r}

To,
${t.recipientTitle||"[Seller / E-Commerce Company / Service Provider]"}
${t.recipientAddress||"[Registered Office / Grievance Officer Address]"}

Subject: Final Legal Notice for Refund / Replacement & Compensation for Defective Goods / Deficiency in Service (Order/Invoice: ${t.extraRef||"[Invoice / Order ID]"}).

Sir / Madam,
I, ${t.senderName||"[Consumer Name]"}, resident of ${t.senderAddress||"[Full Address]"} (Contact: ${t.senderContact||"[Mobile / Email]"}), state as follows:

1. That on ${t.dateRef||"[Purchase Date]"}, I paid ₹${t.amountOrFee||"[Paid Amount]"} towards: ${t.subjectDetail||"[Product / Service Description & Specific Defect / Unfair Trade Practice]"}.
2. That despite repeated complaints, you have failed to rectify the defect / refund the amount, constituting "Deficiency" under Section 2(11) and "Unfair Trade Practice" under Section 2(47) of the Consumer Protection Act, 2019.
3. Take notice that if full refund/rectification of ₹${t.amountOrFee||"[Amount]"} along with compensation for mental harassment is not processed within 15 days, I shall file an online complaint on e-Daakhil / e-Jagriti before the ${h.forumEn} (${h.feeNote}).

Yours sincerely,
${t.senderName||"[Consumer Signature & Name]"}`:a==="fir"?`सेवा में,
थाना प्रभारी अधिकारी (Station House Officer - SHO),
${t.recipientTitle||"[पुलिस थाना का नाम — किसी भी थाने में Zero FIR दर्ज हो सकती है]"}
${t.recipientAddress||"[जिला व राज्य]"}

विषय: भारतीय नागरिक सुरक्षा संहिता, 2023 (BNSS, 2023) की धारा 173(1) के अंतर्गत संज्ञेय अपराध की प्रथम सूचना रिपोर्ट (FIR / Zero FIR) दर्ज करने हेतु आवेदन।

महोदय,
मैं, ${t.senderName||"[शिकायतकर्ता का नाम]"}, निवासी ${t.senderAddress||"[पूरा पता]"} (मोबाइल: ${t.senderContact||"[मोबाइल नंबर]"}), निवेदन करता/करती हूँ कि:

1. घटना की दिनांक, समय व स्थान: ${t.dateRef||"[दिनांक व समय]"} — ${t.extraRef||"[घटनास्थल]"}.
2. घटना का विस्तृत विवरण व आरोपी (यदि ज्ञात हो): ${t.subjectDetail||"[यहाँ घटना का क्रमवार, स्पष्ट व सत्य विवरण लिखें]"}.
3. अनुमानित क्षति / चोरी गई संपत्ति (यदि कोई हो): ${t.amountOrFee||"लागू नहीं"}.

अतः BNSS, 2023 की धारा 173(1) व धारा 173(2) के तहत तत्काल FIR / Zero FIR पंजीकृत कर मुझे उसकी निःशुल्क प्रतिलिपि (Free Copy of FIR) प्रदान करने की कृपा करें।

दिनांक: ${r}
प्रार्थी / शिकायतकर्ता:
${t.senderName||"[हस्ताक्षर व नाम]"}`:`LEAVE AND LICENCE / 11-MONTH RESIDENTIAL RENT AGREEMENT SUMMARY DRAFT

This Leave and Licence Agreement is executed on ${r} at ${t.recipientAddress||"[City / State]"} BETWEEN:

LICENSOR / LANDLORD: ${t.recipientTitle||"[Landlord Full Name]"}, residing at ${t.recipientAddress||"[Property / Landlord Address]"}
AND
LICENSEE / TENANT: ${t.senderName||"[Tenant Full Name]"}, permanent resident of ${t.senderAddress||"[Tenant Permanent Address]"} (Contact: ${t.senderContact||"[Mobile]"}).

KEY TERMS AGREED:
1. Licensed Premises: ${t.subjectDetail||"[Flat / House No., Floor, Society, City & Electricity Meter Reading]"}.
2. Term: 11 (Eleven) Months commencing from ${t.dateRef||b} (renewable only by mutual written consent).
3. Monthly Licence Fee (Rent): ₹${t.amountOrFee||"[Monthly Rent]"} payable on or before the 7th day of every calendar month, excluding electricity & maintenance charges.
4. Interest-Free Refundable Security Deposit: ₹${t.extraRef||"[Security Deposit Amount]"} refundable upon peaceful handover of vacant possession.
5. Termination Notice: Either party may terminate this agreement by giving 1 (one) month prior written notice.

WITNESSES:
1. ____________________          Licensor Signature: ____________________
2. ____________________          Licensee Signature: ____________________`},[h.feeNote,h.forumEn,l,a,t,f,b]),s=R.find(r=>r.id===a)||R[0],T=async()=>{try{await navigator.clipboard.writeText(u),N(!0),setTimeout(()=>N(!1),2400)}catch{const r=document.createElement("textarea");r.value=u,document.body.appendChild(r),r.select(),document.execCommand("copy"),document.body.removeChild(r),N(!0),setTimeout(()=>N(!1),2400)}},F=()=>{const r=new Blob([u],{type:"text/plain;charset=utf-8"}),n=URL.createObjectURL(r),m=document.createElement("a");m.href=n,m.download=`vidhisanhita-${a}-draft.txt`,m.click(),URL.revokeObjectURL(n)},I=()=>{const r=u.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\n/g,"<br/>"),n=`<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>${s.enTitle}</title></head>
<body style="font-family: 'Noto Sans Devanagari', 'Times New Roman', serif; font-size: 12pt; line-height: 1.65; margin: 1in;">
${r}
</body></html>`,m=new Blob(["\uFEFF",n],{type:"application/msword;charset=utf-8"}),g=URL.createObjectURL(m),v=document.createElement("a");v.href=g,v.download=`vidhisanhita-${a}-draft.doc`,v.click(),URL.revokeObjectURL(g)},$=()=>{P(`${s.enTitle} (${s.badge})`,s.statuteRef,[{heading:`${s.enTitle} · ${s.hiTitle}`,badge:s.badge,paragraphs:[u]}])};return e.jsxs("div",{className:"space-y-6 pb-16",children:[e.jsxs("div",{className:"glass-card rounded-2xl p-5 sm:p-6 space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-3",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 text-xs font-semibold text-[var(--accent-gold)]",children:[e.jsx(O,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Docassemble-Style Guided Legal Document Automation · 100% Offline & Private"})]}),s.portalUrl&&E(s.portalUrl)&&e.jsxs("a",{href:s.portalUrl,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--accent-teal)] hover:underline",children:[e.jsxs("span",{children:["Official Filing: ",s.portalLabel]}),e.jsx(L,{className:"w-3.5 h-3.5"})]})]}),e.jsx("h1",{className:"font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)]",children:o==="hi"?"विधिक ड्राफ्ट व नोटिस जनरेटर — RTI, धारा 138 चेक बाउंस, साइबर 1930 व Zero FIR":"Guided Legal Draft & Notice Generator — RTI, Sec. 138, Cyber 1930 & Zero FIR"}),e.jsx("p",{className:"text-xs sm:text-sm text-[var(--text-secondary)]",children:o==="hi"?"फॉर्म में अपनी जानकारी भरें (सब कुछ केवल आपके ब्राउज़र में सुरक्षित रहता है, किसी सर्वर पर नहीं जाता) और तुरंत PDF, MS Word (.doc) या टेक्स्ट में डाउनलोड करें।":"Fill the guided interview fields on the left (100% client-side in your browser — zero server upload) and export instantly as Printable PDF, MS Word (.doc), or Plain Text."}),e.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1",children:R.map(r=>{const n=a===r.id;return e.jsxs("button",{type:"button",onClick:()=>D(r.id),className:`p-2.5 rounded-xl border text-left transition cursor-pointer ${n?"bg-[var(--accent-teal-soft)] border-[var(--accent-teal)] text-[var(--text-primary)] shadow-sm":"bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"}`,children:[e.jsx("div",{className:"font-mono-code text-[10px] font-bold text-[var(--accent-gold)]",children:r.badge}),e.jsx("div",{className:"text-xs font-semibold mt-0.5 truncate",children:o==="hi"?r.hiTitle:r.enTitle})]},r.id)})})]}),a==="cyber1930"&&e.jsxs("div",{className:"rounded-2xl p-4 sm:p-5 bg-rose-500/10 border border-rose-500/35 space-y-2",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-400",children:[e.jsx(k,{className:"w-4 h-4 shrink-0"}),e.jsx("span",{children:"First 2-Hour Golden Action Workflow for UPI / Bank Cyber Fraud (प्रथम 2 घंटे का गोल्डन एक्शन)"})]}),e.jsxs("ol",{className:"grid sm:grid-cols-3 gap-2.5 text-xs text-[var(--text-primary)] list-decimal list-inside",children:[e.jsxs("li",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("strong",{children:"Minute 0–15:"})," Dial ",e.jsx("strong",{children:"1930"})," immediately & keep the 12-digit UTR number ready so I4C freezes the recipient mule bank account."]}),e.jsxs("li",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("strong",{children:"Hour 1–2:"})," Lodge complaint on ",e.jsx("strong",{children:"cybercrime.gov.in"})," with screenshots & bank SMS, and note the Acknowledgement Number below."]}),e.jsxs("li",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("strong",{children:"Within 72 Hours:"})," Serve the RBI Zero-Liability Notice below on your Bank Nodal Officer for mandatory 10-day shadow reversal."]})]})]}),a==="cheque138"&&e.jsxs("div",{className:"rounded-2xl p-4 sm:p-5 bg-amber-500/10 border border-amber-500/35 space-y-2.5",children:[e.jsxs("div",{className:"flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--accent-gold)]",children:[e.jsx(B,{className:"w-4 h-4 shrink-0"}),e.jsxs("span",{children:["Live Section 138 & 142 NI Act Statutory Limitation Calculator (Based on Return Memo Date: ",y.returnMemoDate,")"]})]}),e.jsxs("div",{className:"grid sm:grid-cols-3 gap-2.5 text-xs",children:[e.jsxs("div",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("span",{className:"text-[var(--text-muted)] block",children:"1. Dispatch Legal Notice By (+30d)"}),e.jsx("strong",{className:"font-mono-code text-sm text-[var(--accent-teal)]",children:y.noticeMustSendBy})]}),e.jsxs("div",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("span",{className:"text-[var(--text-muted)] block",children:"2. 15-Day Drawer Cure Window Ends (~)"}),e.jsx("strong",{className:"font-mono-code text-sm text-[var(--accent-gold)]",children:y.cureWindowEnds})]}),e.jsxs("div",{className:"p-2.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",children:[e.jsx("span",{className:"text-[var(--text-muted)] block",children:"3. File Sec. 142 Court Complaint By (+30d)"}),e.jsx("strong",{className:"font-mono-code text-sm text-rose-400",children:y.complaintDeadline})]})]})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"glass-card rounded-2xl p-5 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]",children:[e.jsxs("div",{children:[e.jsx("h2",{className:"text-sm font-bold text-[var(--text-primary)]",children:o==="hi"?"1. विवरण भरें (Guided Inputs)":"1. Fill Guided Details"}),e.jsx("p",{className:"text-[11px] text-[var(--text-muted)]",children:s.statuteRef})]}),(a==="rti"||a==="cheque138")&&e.jsxs("div",{role:"group","aria-label":"Draft Output Language",className:"flex items-center p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]",children:[e.jsx("button",{type:"button",onClick:()=>p("hi"),className:`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${l==="hi"?"bg-[var(--accent-gold)] text-slate-950":"text-[var(--text-secondary)]"}`,children:"हिंदी ड्राफ्ट"}),e.jsx("button",{type:"button",onClick:()=>p("en"),className:`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer ${l==="en"?"bg-[var(--accent-teal-strong)] text-white":"text-[var(--text-secondary)]"}`,children:"English Draft"})]})]}),e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-senderName",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="rent"?"Tenant / Licensee Full Name (किरायेदार का नाम)":"Your Full Name / Applicant / Complainant (आपका पूरा नाम)"}),e.jsx("input",{id:"draft-senderName",name:"senderName",value:t.senderName,onChange:d,placeholder:"e.g. राजेश कुमार शर्मा / Rajesh Kumar Sharma",className:"w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{className:"grid sm:grid-cols-2 gap-3",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-senderAddress",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:"Your Full Postal Address (आपका पता)"}),e.jsx("input",{id:"draft-senderAddress",name:"senderAddress",value:t.senderAddress,onChange:d,placeholder:"House No., Street, District, PIN",className:"w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-senderContact",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:"Mobile / Email (मोबाइल व ईमेल)"}),e.jsx("input",{id:"draft-senderContact",name:"senderContact",value:t.senderContact,onChange:d,placeholder:"+91-98XXXXXXXX / email",className:"w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-recipientTitle",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="rti"?"Department / Office Name (विभाग / कार्यालय का नाम)":a==="cheque138"?"Accused / Cheque Drawer Name (विपक्षी का नाम)":a==="cyber1930"?"Your Bank / UPI App Name (बैंक का नाम)":a==="consumer"?"Company / Seller Name (कंपनी / विक्रेता का नाम)":a==="fir"?"Police Station Name (थाना — Zero FIR हेतु कोई भी थाना)":"Landlord / Licensor Full Name (मकान मालिक का नाम)"}),e.jsx("input",{id:"draft-recipientTitle",name:"recipientTitle",value:t.recipientTitle,onChange:d,placeholder:a==="rti"?"जैसे: कार्यालय जिलाधिकारी / नगर निगम / तहसीलदार":"Enter Recipient / Authority / Opposite Party Name",className:"w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-recipientAddress",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="rent"?"Property / Landlord Address (संपत्ति व शहर का पता)":"Department / Opposite Party Full Address (विभाग या विपक्षी का पता)"}),e.jsx("input",{id:"draft-recipientAddress",name:"recipientAddress",value:t.recipientAddress,onChange:d,placeholder:"Full Office / Opposite Party Postal Address & PIN",className:"w-full px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-subjectDetail",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="rti"?"Specific Information Points Sought (मांगी गई सूचना के बिंदु)":a==="cheque138"?"Cheque No., Cheque Date & Bank Branch (चेक नंबर, तारीख व बैंक)":a==="cyber1930"?"12-Digit UTR No., Time & Fraud Details (UTR नंबर व ठगी का विवरण)":a==="consumer"?"Product / Service & Specific Defect (उत्पाद व सेवा में कमी का विवरण)":a==="fir"?"Chronological Incident Facts (घटना का पूरा विवरण)":"Flat / House Description & Fixtures (मकान का विवरण)"}),e.jsx("textarea",{id:"draft-subjectDetail",name:"subjectDetail",rows:3,value:t.subjectDetail,onChange:d,placeholder:a==="rti"?"मांगी गई सूचना के स्पष्ट बिंदु लिखें...":a==="cheque138"?"e.g. Cheque No. 458912 dated 15-11-2026 drawn on SBI Hazratganj Branch":"Enter clear factual details, dates, and reference numbers...",className:"w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-3",children:[e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-amountOrFee",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="rti"?"RTI Fee (शुल्क)":a==="rent"?"Monthly Rent ₹":"Amount Involved (₹)"}),e.jsx("input",{id:"draft-amountOrFee",name:"amountOrFee",value:t.amountOrFee,onChange:d,disabled:a==="rti"&&f,className:"w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-dateRef",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="cheque138"?"Return Memo Date":a==="rent"?"Start Date":"Key Date (दिनांक)"}),e.jsx("input",{id:"draft-dateRef",type:"date",name:"dateRef",value:t.dateRef,onChange:d,className:"w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]}),e.jsxs("div",{children:[e.jsx("label",{htmlFor:"draft-extraRef",className:"block text-xs font-medium text-[var(--text-secondary)] mb-1",children:a==="cheque138"?"Dishonour Reason":a==="cyber1930"?"1930 Ack No.":a==="consumer"?"Invoice / Order ID":a==="rent"?"Security Deposit ₹":"IPO / Place Ref"}),e.jsx("input",{id:"draft-extraRef",name:"extraRef",value:t.extraRef,onChange:d,placeholder:"Optional ref...",className:"w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"})]})]}),a==="rti"&&e.jsxs("label",{className:"flex items-center gap-2 text-xs text-[var(--text-secondary)] pt-1 cursor-pointer",children:[e.jsx("input",{type:"checkbox",checked:f,onChange:r=>S(r.target.checked),className:"rounded accent-teal-600"}),e.jsx("span",{children:"BPL Applicant — Claim ₹0 Fee Exemption under Proviso to Section 7(5) RTI Act"})]})]})]}),e.jsxs("div",{className:"glass-card rounded-2xl p-5 flex flex-col justify-between gap-4",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--border-subtle)]",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(M,{className:"w-4 h-4 text-[var(--accent-gold)]"}),e.jsx("span",{className:"text-xs font-mono-code uppercase tracking-wider font-semibold text-[var(--accent-gold)]",children:"Live Legal Draft Preview"})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-1.5",children:[_.supported&&e.jsx("button",{type:"button",onClick:()=>_.speak(`draft-${a}`,u,l==="hi"?"hi":"en"),className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--accent-gold)] transition cursor-pointer",children:_.speakingId===`draft-${a}`?e.jsxs(e.Fragment,{children:[e.jsx(U,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Stop"})]}):e.jsxs(e.Fragment,{children:[e.jsx(q,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Listen"})]})}),e.jsx("button",{type:"button",onClick:T,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-input)] hover:border-[var(--border-strong)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] transition cursor-pointer",children:A?e.jsxs(e.Fragment,{children:[e.jsx(H,{className:"w-3.5 h-3.5 text-emerald-400"}),e.jsx("span",{className:"text-emerald-400",children:"Copied!"})]}):e.jsxs(e.Fragment,{children:[e.jsx(G,{className:"w-3.5 h-3.5 text-[var(--accent-teal)]"}),e.jsx("span",{children:"Copy"})]})}),e.jsxs("button",{type:"button",onClick:$,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-teal-strong)] text-white text-xs font-semibold transition cursor-pointer",children:[e.jsx(Y,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:"Print / PDF"})]}),e.jsxs("button",{type:"button",onClick:I,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/40 text-xs font-semibold text-[var(--accent-gold)] transition cursor-pointer",children:[e.jsx(Z,{className:"w-3.5 h-3.5"}),e.jsx("span",{children:".DOC (Word)"})]}),e.jsx("button",{type:"button",onClick:F,className:"inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition cursor-pointer",children:e.jsx("span",{children:".TXT"})})]})]}),e.jsx("pre",{className:"whitespace-pre-wrap font-sans text-xs sm:text-sm text-[var(--text-primary)] bg-[var(--bg-primary)] p-4 sm:p-5 rounded-xl border border-[var(--border-subtle)] leading-relaxed max-h-[520px] overflow-y-auto",children:u})]}),e.jsxs("div",{className:"p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-[11px] text-[var(--text-secondary)]",children:[e.jsx(W,{className:"w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Educational Template Notice:"})," Verify dates, addresses, and limitation periods carefully before dispatch. For formal court litigation or free legal representation, contact a licensed Advocate or ",e.jsx("strong",{children:"NALSA Toll-Free Legal Aid Helpline 15100"}),"."]})]})]})]})]})};export{Q as LegalDraftGeneratorView};
