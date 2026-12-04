import React, { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  Car,
  PhoneCall,
  Search,
  ShieldCheck,
  Train,
} from 'lucide-react';
import { TRAFFIC_CHALLAN_RATES } from '../data';
import { AppView, LanguageMode, StatuteId } from '../types/legal';

interface RailwayParivahanViewProps {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
}

export const RailwayParivahanView: React.FC<RailwayParivahanViewProps> = ({
  lang,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'railway' | 'parivahan'>('railway');
  const [challanQuery, setChallanQuery] = useState('');

  const filteredChallans = TRAFFIC_CHALLAN_RATES.filter((c) =>
    `${c.section} ${c.offenceEn} ${c.offenceHi} ${c.penaltyEn}`
      .toLowerCase()
      .includes(challanQuery.trim().toLowerCase())
  );

  return (
    <div className="space-y-7 pb-16">
      {/* Hero Switcher */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-code text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
            Level 3 Departmental Mobility &amp; Citizen Laws
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('citizen-gov-hub')}
              className="px-3.5 py-2 rounded-xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-bold cursor-pointer"
            >
              {lang === 'hi' ? 'रिफंड कैलकुलेटर खोलें →' : 'Open Refund Calculator →'}
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('reader', activeTab === 'railway' ? 'railway' : 'parivahan')
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'धाराएँ पढ़ें' : 'Read Full Sections'}</span>
            </button>
          </div>
        </div>

        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'भारतीय रेलवे एवं सड़क परिवहन (Parivahan) विधि केंद्र'
            : 'Indian Railway & Parivahan Transport Law Explorer'}
        </h1>

        <div className="grid grid-cols-2 gap-3 pt-1 max-w-xl">
          <button
            type="button"
            onClick={() => setActiveTab('railway')}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
              activeTab === 'railway'
                ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-lg'
                : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Train className="w-4 h-4" />
            <span>{lang === 'hi' ? '🚆 रेलवे कानून (Railway)' : '🚆 Railway Law Explorer'}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('parivahan')}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition cursor-pointer ${
              activeTab === 'parivahan'
                ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-lg'
                : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <Car className="w-4 h-4" />
            <span>{lang === 'hi' ? '🚗 परिवहन व चालान (Parivahan)' : '🚗 Parivahan Law Explorer'}</span>
          </button>
        </div>
      </div>

      {/* ================= RAILWAY TAB ================= */}
      {activeTab === 'railway' && (
        <div className="space-y-6">
          {/* 3 Highlight Cards */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-[var(--accent-gold)]">
              <div className="font-mono-code text-xs text-[var(--accent-gold)] font-bold">
                SEC. 124 &amp; 124A · RCT ACT 1987
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                ₹8,00,000 Accident / Fall Claim
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                रेल दुर्घटना या चलती ट्रेन से दुर्घटनावश गिरने (Untoward Incident — रीना देवी केस) में मृत्यु या पूर्ण दिव्यांगता पर बिना रेलवे की गलती साबित किए <strong>₹8 लाख + ब्याज</strong> मुआवजा रेल दावा अधिकरण (RCT) से मिलता है।
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-[var(--accent-teal)]">
              <div className="font-mono-code text-xs text-[var(--accent-teal)] font-bold">
                REFUND RULES, 2015
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                &gt;3 Hrs Delay = 100% Full Refund
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                ट्रेन <strong>3 घंटे से अधिक लेट</strong> होने पर यात्रा न करने वाले यात्री को ट्रेन छूटने से पूर्व TDR भरने पर <strong>100% पूरा किराया</strong> वापस मिलता है (तत्काल कन्फर्म टिकट पर भी!)।
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-emerald-500">
              <div className="font-mono-code text-xs text-emerald-400 font-bold">
                HELPLINE 139 · RPF vs GRP
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                In-Train Zero FIR &amp; RailMadad
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                चलती ट्रेन में चोरी/छेड़छाड़/मेडिकल संकट पर <strong>139</strong> डायल करें। टीटीई व RPF एस्कॉर्ट के पास चलती ट्रेन में ही <strong>Zero FIR फॉर्म</strong> उपलब्ध रहता है जिसे अगले स्टेशन पर GRP दर्ज करती है।
              </p>
            </div>
          </div>

          {/* Ticket Cancellation & Refund Slabs Table */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {lang === 'hi'
                ? 'रेलवे टिकट रद्दीकरण एवं रिफंड चार्ट (Refund Rules, 2015)'
                : 'Statutory Railway Ticket Cancellation & Refund Matrix'}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-[var(--accent-teal)] font-mono-code">
                    <th className="py-3 pr-4">Time Before Scheduled Departure</th>
                    <th className="py-3 pr-4">Ticket Type</th>
                    <th className="py-3">Statutory Deduction / Refund Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] text-[var(--text-secondary)] font-hindi">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">More than 48 Hours (&gt;48h)</td>
                    <td className="py-3 pr-4">Confirmed</td>
                    <td className="py-3">Flat fee only: 1AC/Exec ₹240 · 2AC ₹200 · 3AC/CC ₹180 · Sleeper ₹120 · 2S ₹60</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">48 Hours to 12 Hours</td>
                    <td className="py-3 pr-4">Confirmed</td>
                    <td className="py-3">25% of base fare deducted (subject to minimum flat fee above)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">12 Hours to 4 Hours</td>
                    <td className="py-3 pr-4">Confirmed</td>
                    <td className="py-3">50% of base fare deducted (no voluntary refund if &lt;4 hours)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[var(--text-primary)]">Up to 30 Minutes Before Departure</td>
                    <td className="py-3 pr-4">RAC / Waitlisted</td>
                    <td className="py-3">Full refund minus ₹60 clerkage per passenger (e-WL auto-refunds on chart!)</td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-emerald-400">Train Delayed &gt; 3 Hours</td>
                    <td className="py-3 pr-4">All (incl. Tatkal)</td>
                    <td className="py-3 text-emerald-400 font-semibold">100% FULL FARE REFUND (Zero deduction via TDR before departure)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* All 10 Railway Sub-Laws Covered */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
              10 Railway Acts &amp; Rules Covered in VidhiSanhita
            </h3>
            <div className="grid sm:grid-cols-2 gap-2.5 text-xs text-[var(--text-secondary)] font-hindi">
              {[
                '1. Railways Act, 1989 (Secs. 50, 55, 123–124A, 137–156)',
                '2. Railway Claims Tribunal (RCT) Act, 1987 (Secs. 13, 16, 17)',
                '3. Railway Protection Force (RPF) Act, 1957 (Passenger & Asset Security)',
                '4. Railway Property (Unlawful Possession) Act, 1966 (Sec. 3 Penalty)',
                '5. Railway Accidents & Untoward Incidents Compensation Rules (₹8 Lakh)',
                '6. Passenger Rights Charter (Free Medical Aid, Coach AC Differential Refund)',
                '7. Cancellation of Ticket & Refund of Fare Rules, 2015',
                '8. Railway Servants (Discipline & Appeal) Rules, 1968 + Art. 311',
                '9. RRB Recruitment & Public Examinations (Prevention of Unfair Means) Act, 2024',
                '10. RailMadad 139 & Consumer Commission Deficiency Remedies',
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= PARIVAHAN TAB ================= */}
      {activeTab === 'parivahan' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-[var(--accent-teal)]">
              <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--accent-teal)] font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>CMVR RULE 139</span>
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                DigiLocker &amp; mParivahan Legal Right
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                केंद्रीय मोटर वाहन नियम 139 के अंतर्गत <strong>DigiLocker</strong> या <strong>mParivahan</strong> ऐप में दिखाए गए डिजिटल DL, RC, बीमा व PUC मूल कागज़ी प्रमाणपत्रों के 100% बराबर मान्य हैं।
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-[var(--accent-gold)]">
              <div className="flex items-center gap-1.5 font-mono-code text-xs text-[var(--accent-gold)] font-bold">
                <PhoneCall className="w-4 h-4" />
                <span>MV ACT SEC. 134A</span>
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                Good Samaritan Legal Immunity
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                सड़क दुर्घटना में घायल व्यक्ति को अस्पताल पहुँचाने वाले मददगार पर कोई दीवानी/फौजदारी केस नहीं चल सकता और न अस्पताल उससे एडमिशन फीस माँग सकता है।
              </p>
            </div>

            <div className="glass-card rounded-2xl p-5 space-y-2 border-t-4 border-rose-500">
              <div className="flex items-center gap-1.5 font-mono-code text-xs text-rose-400 font-bold">
                <AlertCircle className="w-4 h-4" />
                <span>SECS. 161 · 164 · 166</span>
              </div>
              <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                3-Tier Accident Compensation
              </h3>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                <strong>Hit &amp; Run (अज्ञात वाहन):</strong> ₹2 लाख मृत्यु / ₹50k चोट · <strong>No-Fault (धारा 164):</strong> ₹5 लाख / ₹2.5 लाख · <strong>MACT (धारा 166):</strong> आय गुणक के अनुसार पूर्ण मुआवजा (6 माह में दावा)।
              </p>
            </div>
          </div>

          {/* Searchable 2019 Traffic E-Challan Penalties Table */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                {lang === 'hi'
                  ? 'ट्रैफिक ई-चालान जुर्माना तालिका (MV संशोधन अधिनियम, 2019)'
                  : 'Traffic E-Challan Statutory Fines (MV Amendment Act, 2019)'}
              </h2>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={challanQuery}
                  onChange={(e) => setChallanQuery(e.target.value)}
                  placeholder="Search helmet, drunk, DL, minor..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] focus:outline-none"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-strong)] text-[var(--accent-teal)] font-mono-code">
                    <th className="py-3 pr-4">Section</th>
                    <th className="py-3 pr-4">Traffic Offence</th>
                    <th className="py-3">Statutory Fine / Punishment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)] font-hindi">
                  {filteredChallans.map((row) => (
                    <tr key={row.section}>
                      <td className="py-3 pr-4 font-mono-code font-bold text-[var(--accent-gold)] whitespace-nowrap">
                        {row.section}
                      </td>
                      <td className="py-3 pr-4 text-[var(--text-primary)]">
                        {lang === 'hi'
                          ? row.offenceHi
                          : lang === 'en'
                          ? row.offenceEn
                          : `${row.offenceEn} · ${row.offenceHi}`}
                      </td>
                      <td className="py-3 text-[var(--text-secondary)] font-medium">
                        {lang === 'hi' ? row.penaltyHi : row.penaltyEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
