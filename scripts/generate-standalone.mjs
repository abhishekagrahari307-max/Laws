import fs from 'node:fs';
import path from 'node:path';

// Build a rich, 100% self-contained single-file Standalone HTML version of VidhiSanhita 2.0
// that works offline via file:// or any browser with interactive tabs, search, EN/HI/Bilingual toggle,
// 4-Level Law Explorer, Railway & Parivahan Tables, and Statutory Legal Calculators.

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VidhiSanhita 2.0 — Complete Standalone Offline Indian Laws & Citizen Services Encyclopedia</title>
  <style>
    :root {
      --bg: #070d19; --card: rgba(15, 25, 45, 0.85); --border: rgba(45, 212, 191, 0.25);
      --text: #f8fafc; --muted: #94a3b8; --teal: #2dd4bf; --teal-strong: #0d9488; --gold: #fbbf24;
    }
    [data-theme="light"] {
      --bg: #f8fafc; --card: rgba(255, 255, 255, 0.94); --border: rgba(13, 148, 136, 0.28);
      --text: #0f172a; --muted: #475569; --teal: #0f766e; --teal-strong: #0f766e; --gold: #b45309;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: system-ui, -apple-system, 'Segoe UI', sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
    header { position: sticky; top: 0; z-index: 20; backdrop-filter: blur(16px); background: var(--card); border-bottom: 1px solid var(--border); padding: 14px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; }
    .brand { font-family: Georgia, serif; font-size: 1.35rem; font-weight: 700; display: flex; align-items: center; gap: 8px; }
    .badge { font-family: monospace; font-size: 0.72rem; padding: 3px 9px; border-radius: 999px; background: rgba(45,212,191,0.14); color: var(--teal); border: 1px solid var(--border); font-weight: 700; }
    .gold-badge { background: rgba(251,191,36,0.15); color: var(--gold); border-color: rgba(251,191,36,0.35); }
    .container { max-width: 1240px; margin: 0 auto; padding: 24px 16px 64px; }
    .hero { background: linear-gradient(135deg, rgba(13,148,136,0.16), rgba(251,191,36,0.1)); border: 1px solid var(--border); border-radius: 24px; padding: 28px; margin-bottom: 24px; }
    h1, h2, h3 { font-family: Georgia, serif; margin-top: 0; }
    .tabs { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; margin-bottom: 20px; }
    button { cursor: pointer; border: 1px solid var(--border); background: var(--card); color: var(--text); padding: 9px 15px; border-radius: 12px; font-weight: 600; font-size: 0.82rem; transition: transform .15s ease; }
    button:hover { transform: translateY(-1px); }
    button.active { background: var(--teal-strong); color: #fff; border-color: transparent; }
    input, select { background: var(--card); color: var(--text); border: 1px solid var(--border); padding: 10px 14px; border-radius: 12px; font-size: 0.9rem; width: 100%; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 16px; }
    .card { background: var(--card); border: 1px solid var(--border); border-radius: 18px; padding: 20px; box-shadow: 0 10px 26px rgba(0,0,0,0.18); transition: transform .18s ease; }
    .card:hover { transform: translateY(-3px); }
    .sticky-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; }
    .sticky { background: #fef08a; color: #0f172a; border-radius: 14px; padding: 16px; border-bottom: 4px solid #ca8a04; }
    .sticky:nth-child(2n) { background: #bae6fd; border-bottom-color: #0284c7; }
    .sticky:nth-child(3n) { background: #bbf7d0; border-bottom-color: #16a34a; }
    table { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
    th, td { text-align: left; padding: 10px; border-bottom: 1px solid var(--border); }
    th { color: var(--teal); font-family: monospace; }
    .disclaimer { font-size: 0.78rem; padding: 12px 16px; border-radius: 14px; background: rgba(251,191,36,0.12); border: 1px solid rgba(251,191,36,0.35); margin-bottom: 18px; }
    .hidden { display: none; }
  </style>
</head>
<body>
  <header>
    <div class="brand">⚖️ VidhiSanhita 2.0 <span class="badge gold-badge">Standalone Offline Edition</span></div>
    <div style="display:flex; gap:8px; align-items:center;">
      <select id="langSelect" style="width:auto;" onchange="renderAll()">
        <option value="bilingual">Bilingual (EN + हिंदी)</option>
        <option value="en">English Only</option>
        <option value="hi">हिंदी (Hindi)</option>
      </select>
      <button onclick="toggleTheme()">🌗 Dark/Light</button>
      <button onclick="window.print()">🖨️ Print / PDF</button>
    </div>
  </header>

  <div class="container">
    <div class="hero">
      <span class="badge">Levels 1–4 · 21 Statute Groups · 12 Expanded Sectors · Zero Internet Needed</span>
      <h1 style="margin:10px 0 8px; font-size:clamp(1.5rem, 3vw, 2.4rem);">
        Complete Indian Laws, Railway &amp; Parivahan, Citizen Rights &amp; Visual Study Encyclopedia
      </h1>
      <p style="margin:0; color:var(--muted); font-size:0.95rem;">
        संविधान, BNS/BNSS/BSA 2023, संविदा, रेलवे, परिवहन, विमानन, समुद्री, बैंकिंग, प्रशासनिक, प्रॉपर्टी, पारिवारिक, साइबर, स्वास्थ्य, पर्यावरण और श्रम कानून — एकल ऑफलाइन HTML फ़ाइल में।
      </p>
    </div>

    <div class="disclaimer">
      <strong>शैक्षणिक सूचना (Academic Disclaimer):</strong> यह पोर्टल विधिक शिक्षा, परीक्षा तैयारी और नागरिक साक्षरता हेतु है—इसे व्यक्तिगत कानूनी सलाह (Personal Legal Advice) न मानें। नि:शुल्क विधिक सहायता हेतु NALSA हेल्पलाइन <strong>15100</strong> पर संपर्क करें।
    </div>

    <div class="tabs">
      <button class="tab-btn active" onclick="switchTab('laws', this)">📚 4-Level Laws Directory (21)</button>
      <button class="tab-btn" onclick="switchTab('sticky', this)">📌 6-Sticky-Notes + Hinglish</button>
      <button class="tab-btn" onclick="switchTab('rail', this)">🚆 Railway &amp; 🚗 Parivahan</button>
      <button class="tab-btn" onclick="switchTab('calc', this)">🧮 Legal Calculators</button>
      <button class="tab-btn" onclick="switchTab('helplines', this)">🏛️ Citizen Rights &amp; Helplines</button>
    </div>

    <!-- TAB 1: 4-LEVEL LAWS -->
    <section id="tab-laws">
      <input id="lawSearch" type="text" placeholder="Search any Law, Sector, Article or Section (e.g. Railway, BNSS, Property, Aviation, Labour, 138)..." oninput="renderLaws()" style="margin-bottom:16px;" />
      <div id="lawsGrid" class="grid"></div>
    </section>

    <!-- TAB 2: VISUAL STICKY NOTES -->
    <section id="tab-sticky" class="hidden">
      <div class="sticky-grid" id="stickyWall"></div>
    </section>

    <!-- TAB 3: RAILWAY & PARIVAHAN -->
    <section id="tab-rail" class="hidden">
      <div class="grid">
        <div class="card">
          <span class="badge gold-badge">Railways Act 1989 + RCT Act 1987</span>
          <h3>🚆 Railway Passenger Rights &amp; Refund Rules</h3>
          <ul>
            <li><strong>₹8,00,000 Compensation (Sec. 124A):</strong> No-fault statutory payout by Railway Claims Tribunal for death/total disability in train accident or accidental fall (<em>Rina Devi SC Rule</em>).</li>
            <li><strong>100% Refund on &gt;3 Hours Delay:</strong> File e-TDR before departure for zero-deduction full refund (even on confirmed Tatkal!).</li>
            <li><strong>Cancellation Slabs:</strong> &gt;48h flat class fee (SL ₹120 / 3AC ₹180 / 2AC ₹200 / 1AC ₹240) · 48h–12h: 25% · 12h–4h: 50% · RAC/WL up to 30m prior: ₹60 clerkage.</li>
            <li><strong>RailMadad &amp; Security:</strong> Dial <strong>139</strong>; in-train Zero FIR form available with TTE/RPF escort.</li>
          </ul>
        </div>
        <div class="card">
          <span class="badge">MV Amendment Act 2019 + CMVR Rule 139</span>
          <h3>🚗 Parivahan, DigiLocker &amp; E-Challan Rules</h3>
          <table>
            <thead><tr><th>Section</th><th>Offence</th><th>Statutory Fine</th></tr></thead>
            <tbody>
              <tr><td>CMVR 139</td><td>DigiLocker / mParivahan DL &amp; RC</td><td>100% Legally Valid (No paper seizure)</td></tr>
              <tr><td>Sec. 134A</td><td>Good Samaritan Helping Victim</td><td>Full Civil/Criminal Legal Immunity</td></tr>
              <tr><td>Sec. 185</td><td>Drunk Driving (BAC &gt;30mg/100ml)</td><td>₹10,000 / 6m Jail (₹15k repeat)</td></tr>
              <tr><td>Sec. 194D</td><td>Riding Without BIS Helmet</td><td>₹1,000 + 3-Month DL Disqualification</td></tr>
              <tr><td>Sec. 194E</td><td>Blocking Ambulance / Fire Engine</td><td>₹10,000 Fine</td></tr>
              <tr><td>Sec. 199A</td><td>Juvenile Driving Motor Vehicle</td><td>₹25,000 on Guardian + RC Cancel 12m</td></tr>
              <tr><td>Sec. 161/164</td><td>Hit &amp; Run / No-Fault Death Claim</td><td>₹2 Lakh (Hit &amp; Run) / ₹5 Lakh (Sec. 164)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- TAB 4: CALCULATORS -->
    <section id="tab-calc" class="hidden">
      <div class="grid">
        <div class="card">
          <h3>🧮 Consumer Commission Forum Finder (2021 Rules)</h3>
          <label>Consideration Paid (₹): <input id="cPaid" type="number" value="650000" oninput="calcConsumer()" /></label>
          <p id="cOut" style="font-weight:700; color:var(--teal); margin-top:12px;"></p>
        </div>
        <div class="card">
          <h3>🧮 Employee Gratuity Estimator (15/26 Formula)</h3>
          <label>Last Basic + DA (₹): <input id="gWage" type="number" value="45000" oninput="calcGratuity()" /></label>
          <label style="display:block; margin-top:8px;">Years of Service: <input id="gYears" type="number" value="6" oninput="calcGratuity()" /></label>
          <p id="gOut" style="font-weight:700; color:var(--gold); margin-top:12px;"></p>
        </div>
      </div>
    </section>

    <!-- TAB 5: CITIZEN HELPLINES -->
    <section id="tab-helplines" class="hidden">
      <div class="card">
        <h3>🏛️ Official Statutory Portals &amp; National Emergency Helplines</h3>
        <table>
          <thead><tr><th>Sector / Department</th><th>Governing Law</th><th>Official Portal / Helpline</th></tr></thead>
          <tbody>
            <tr><td>Cyber Financial &amp; UPI Fraud</td><td>IT Act + RBI Zero Liability Circular</td><td>Dial <strong>1930</strong> · cybercrime.gov.in (Report within 3 days!)</td></tr>
            <tr><td>Free Legal Aid (NALSA / DLSA)</td><td>Art. 39A + Legal Services Authorities Act</td><td>Dial <strong>15100</strong> · nalsa.gov.in</td></tr>
            <tr><td>Railway Security &amp; Refund</td><td>Railways Act, 1989 + RCT Act, 1987</td><td>Dial <strong>139</strong> · railmadad.indianrailways.gov.in</td></tr>
            <tr><td>Consumer Redressal &amp; E-Commerce</td><td>Consumer Protection Act, 2019</td><td>Dial <strong>1915</strong> · edaakhil.nic.in</td></tr>
            <tr><td>Banking / NBFC / UPI Ombudsman</td><td>RBI Integrated Ombudsman Scheme</td><td>cms.rbi.org.in (after 30d bank grievance)</td></tr>
            <tr><td>RTI Online &amp; Public Grievance</td><td>RTI Act, 2005 (Sec. 6 — ₹10 / 30d; 48h life)</td><td>rtionline.gov.in · pgportal.gov.in</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>

  <script>
    const LAWS = [
      { lvl: 1, en: "Constitution of India, 1950", hi: "भारतीय संविधान, 1950", key: "Art. 12–35 FRs, Art. 32/226 Writs, Basic Structure (Kesavananda Bharati), 106 Amendments." },
      { lvl: 1, en: "Administrative, RTI & Lokpal Laws", hi: "प्रशासनिक, RTI 2005 एवं लोकपाल कानून", key: "RTI Sec. 6 (₹10, 30 days / 48h life & liberty), Lokpal 2013, CVC 2003, PCA 1988, CAT Art. 323A." },
      { lvl: 2, en: "Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023", hi: "भारतीय नागरिक सुरक्षा संहिता, 2023", key: "Replaces CrPC 1973: Zero FIR & e-FIR (Sec. 173), Arrest Notice (Sec. 35), Mandatory Forensics >=7yr, Default Bail 60/90d (Sec. 187)." },
      { lvl: 2, en: "Bharatiya Nyaya Sanhita (BNS), 2023", hi: "भारतीय न्याय संहिता, 2023", key: "Replaces IPC 1860: 358 Sections, Murder Sec. 103, Cheating Sec. 318, Snatching Sec. 304, Community Service." },
      { lvl: 2, en: "Bharatiya Sakshya Adhiniyam (BSA), 2023", hi: "भारतीय साक्ष्य अधिनियम, 2023", key: "Replaces Evidence Act 1872: Electronic records primary evidence (Sec. 57) + Sec. 63 Certificate." },
      { lvl: 2, en: "Indian Contract Act, 1872 & Sale of Goods Act, 1930", hi: "भारतीय संविदा 1872 एवं माल विक्रय अधिनियम 1930", key: "Sec. 10 Essentials, Minor agreement void ab initio (Mohori Bibee), Frustration Sec. 56, Damages Sec. 73, Caveat Emptor Sec. 16." },
      { lvl: 2, en: "Partnership 1932, Companies 2013 & NI Act 1881", hi: "भागीदारी, कंपनी अधिनियम 2013 एवं परक्राम्य लिखत 1881", key: "Mutual Agency Sec. 4, CSR Sec. 135, Cheque Bounce Sec. 138 (30d Notice -> 15d Pay -> 30d Complaint)." },
      { lvl: 3, en: "Railway Laws (1989 Act, RCT 1987, RPF, Refund Rules)", hi: "रेलवे कानून, दावा अधिकरण एवं रिफंड नियम", key: "Sec. 124A ₹8 Lakh Untoward Incident payout, >3h delay 100% refund, RPF vs GRP, Helpline 139." },
      { lvl: 3, en: "Parivahan & Motor Vehicles Laws (1988/2019 Amend)", hi: "परिवहन एवं मोटर वाहन कानून (2019 संशोधन)", key: "CMVR Rule 139 DigiLocker DL/RC, Sec. 134A Good Samaritan, Hit & Run ₹2L, MACT Sec. 166, NH Act 1956." },
      { lvl: 3, en: "Aviation Laws (Bharatiya Vayuyan Adhiniyam, 2024)", hi: "विमानन कानून (भारतीय वायुयान अधिनियम, 2024)", key: "Repeals Aircraft Act 1934: DGCA, AAIB, AERA, Montreal Convention Baggage/Injury & DGCA CAR Boarding Refund." },
      { lvl: 3, en: "Maritime, Ports, Inland Vessels & Admiralty Laws", hi: "समुद्री नौवहन, महापत्तन एवं एडमिरल्टी कानून", key: "Admiralty Act 2017 Ship Arrest (in rem), Major Port Authorities 2021, Inland Vessels 2021, MARPOL." },
      { lvl: 3, en: "Banking, RBI, SARFAESI, IBC & UPI Laws", hi: "बैंकिंग, RBI, सरफेसी 2002, IBC 2016 एवं UPI नियम", key: "SARFAESI Sec. 13(2) 60-day NPA notice, IBC 330-day CIRP, RBI 3-day Zero Liability on UPI fraud, PMLA." },
      { lvl: 3, en: "Property, TPA 1882, Registration & RERA 2016", hi: "संपत्ति अंतरण, रजिस्ट्री एवं रेरा (RERA) 2016", key: "Sec. 54 Registered Sale Deed (GPA is NOT sale — Suraj Lamp), RERA 70% Escrow & Sec. 18 Refund + Interest." },
      { lvl: 3, en: "Family, Marriage, Succession, DV & Maintenance Laws", hi: "पारिवारिक, विवाह, उत्तराधिकार एवं भरण-पोषण कानून", key: "HSA Sec. 6 Daughters equal coparcenary by birth (Vineeta Sharma), PWDVA Residence Order, BNSS Sec. 144 Maintenance." },
      { lvl: 4, en: "Cyber, DPDP 2023 & Intellectual Property (Patent/TM/Copyright)", hi: "साइबर कानून, डिजिटल डेटा संरक्षण 2023 एवं बौद्धिक संपदा", key: "Shreya Singhal struck Sec. 66A, DPDP ₹250 Cr penalty, Patent 20yr (Sec. 3(d) Novartis), TM 10yr renewable, Copyright Life+60yr." },
      { lvl: 4, en: "Health, NMC 2019, Drugs, Mental Health, MTP & FSSAI", hi: "चिकित्सा, NMC 2019, औषधि, मानसिक स्वास्थ्य एवं खाद्य सुरक्षा", key: "Emergency care duty (Pt. Parmanand Katara), MTP up to 20/24 wks, Jacob Mathew medical negligence Bolam rule." },
      { lvl: 4, en: "Environment, Wildlife, Agriculture & 4 New Labour Codes", hi: "पर्यावरण, वन्यजीव, कृषि एवं 4 नई श्रम संहिताएँ", key: "Absolute Liability (Oleum Gas), NGT 2010, RTE 2009 (6–14 yrs), 4 Labour Codes (50% Basic Wage rule, 1-yr FTE Gratuity)." }
    ];

    const STICKIES = [
      { tag: "CONSTITUTION", head: "Art. 32 Heart & Soul + Basic Structure", body: "5 Writs (Habeas Corpus, Mandamus, Prohibition, Certiorari, Quo Warranto). Parliament can amend via Art. 368 but NEVER destroy Basic Structure (1973)." },
      { tag: "BNSS / BNS 2023", head: "Zero FIR (173) + 60/90d Bail (187)", body: "File FIR at ANY police station regardless of territory! Mandatory forensic team visit for offences punishable with 7+ years." },
      { tag: "RAILWAY LAW", head: "₹8 Lakh Claim + >3h Delay 100% Refund", body: "Sec. 124A strict liability compensation for train accident/fall via RCT. Train >3 hours late = 100% full refund via TDR before departure." },
      { tag: "PARIVAHAN", head: "DigiLocker Rule 139 + Good Samaritan", body: "Digital DL/RC on DigiLocker or mParivahan is 100% legally valid. Bystanders helping road crash victims have complete immunity (Sec. 134A)." },
      { tag: "BANKING & CYBER", head: "Dial 1930 + 3-Day Zero Liability", body: "Report unauthorized UPI/card cyber fraud within 3 working days for ₹0 customer liability under RBI circular." },
      { tag: "PROPERTY & FAMILY", head: "No GPA Sale + Daughters Equal Share", body: "GPA is NOT a valid conveyance deed (Suraj Lamp SC); register Sale Deed & verify RERA. Daughters are equal coparceners by birth (HSA Sec. 6)." }
    ];

    function switchTab(id, btn) {
      document.querySelectorAll('section[id^="tab-"]').forEach(el => el.classList.add('hidden'));
      document.getElementById('tab-' + id).classList.remove('hidden');
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }

    function toggleTheme() {
      const root = document.documentElement;
      root.setAttribute('data-theme', root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    }

    function renderLaws() {
      const lang = document.getElementById('langSelect').value;
      const q = (document.getElementById('lawSearch').value || '').toLowerCase();
      const box = document.getElementById('lawsGrid');
      box.innerHTML = LAWS.filter(l => (l.en + ' ' + l.hi + ' ' + l.key).toLowerCase().includes(q)).map(l => \`
        <div class="card">
          <span class="badge \${l.lvl >= 3 ? 'gold-badge' : ''}">Level \${l.lvl}</span>
          <h3 style="margin:10px 0 4px;">\${lang === 'hi' ? l.hi : l.en}</h3>
          \${lang === 'bilingual' ? \`<div style="color:var(--gold); font-size:0.86rem; font-weight:600; margin-bottom:6px;">\${l.hi}</div>\` : ''}
          <p style="margin:0; font-size:0.86rem; color:var(--muted);">\${l.key}</p>
        </div>
      \`).join('');
    }

    function renderStickies() {
      document.getElementById('stickyWall').innerHTML = STICKIES.map((s, i) => \`
        <div class="sticky">
          <div style="font-family:monospace; font-size:0.75rem; font-weight:700;">#\${i+1} · \${s.tag}</div>
          <h3 style="margin:6px 0; font-size:1.05rem;">\${s.head}</h3>
          <p style="margin:0; font-size:0.86rem;">\${s.body}</p>
        </div>
      \`).join('');
    }

    function calcConsumer() {
      const v = Number(document.getElementById('cPaid').value || 0);
      const out = document.getElementById('cOut');
      if (v <= 5000000) out.textContent = 'Forum: District Consumer Commission (≤ ₹50 Lakh) · ' + (v <= 500000 ? '₹0 Court Fee!' : 'Nominal e-Daakhil fee');
      else if (v <= 20000000) out.textContent = 'Forum: State Consumer Commission (> ₹50 Lakh to ₹2 Crore)';
      else out.textContent = 'Forum: National Consumer Commission — NCDRC (> ₹2 Crore)';
    }

    function calcGratuity() {
      const w = Number(document.getElementById('gWage').value || 0);
      const y = Number(document.getElementById('gYears').value || 0);
      const amt = Math.min(2000000, Math.round((w * 15 * y) / 26));
      document.getElementById('gOut').textContent = 'Estimated Statutory Gratuity: ₹' + amt.toLocaleString('en-IN') + ' (Regular: 5 yrs / Fixed-Term: 1 yr)';
    }

    function renderAll() { renderLaws(); renderStickies(); calcConsumer(); calcGratuity(); }
    renderAll();
  </script>
</body>
</html>`;

fs.mkdirSync(path.resolve('public'), { recursive: true });
fs.mkdirSync(path.resolve('standalone'), { recursive: true });
fs.writeFileSync(path.resolve('public/VidhiSanhita-Standalone.html'), html, 'utf8');
fs.writeFileSync(path.resolve('standalone/VidhiSanhita-Standalone.html'), html, 'utf8');
console.log('Generated standalone/VidhiSanhita-Standalone.html and public/VidhiSanhita-Standalone.html');
