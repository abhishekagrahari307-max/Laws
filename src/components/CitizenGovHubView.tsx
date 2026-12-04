import React, { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Calculator,
  Copy,
  ExternalLink,
  FileCheck2,
  FileSignature,
  Globe,
  MapPin,
  Printer,
  Scale,
  Scroll,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  CITIZEN_RIGHTS_CHARTER,
  DEPARTMENT_DIRECTORY,
  GOV_RULES_NOTIFICATIONS,
  LEGAL_FORMS_LIBRARY,
  STATE_LAWS_EXPLORER,
} from '../data';
import { OPEN_LEGAL_DATA_PORTALS } from '../data/catalogMeta';
import { CITIZEN_RIGHTS_MODULES, CitizenRightsModule } from '../data/govDirectoryExtended';
import { HIGH_COURTS } from '../data/judiciaryData';
import { AppView, CitizenHubTab, DraftTemplateId, LanguageMode } from '../types/legal';
import { exportAsPrintablePdf } from '../utils/printExport';

interface CitizenGovHubViewProps {
  lang: LanguageMode;
  onNavigate?: (view: AppView, statute?: 'all', draftTemplate?: DraftTemplateId) => void;
  /** Tab requested by the URL (`#/citizen-gov-hub/states`) or the 3.0 mega menu. */
  initialTab?: CitizenHubTab;
  /** Reports user tab switches so the URL stays shareable. */
  onTabChange?: (tab: CitizenHubTab) => void;
}

type HubTab = CitizenHubTab;

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return '—';
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export const CitizenGovHubView: React.FC<CitizenGovHubViewProps> = ({
  lang,
  onNavigate,
  initialTab,
  onTabChange,
}) => {
  const [tab, setTabState] = useState<HubTab>(initialTab ?? 'rights');
  // Follow external navigation (mega menu / back-forward) to another hub tab.
  useEffect(() => {
    if (initialTab) setTabState(initialTab);
  }, [initialTab]);
  const setTab = (next: HubTab) => {
    setTabState(next);
    onTabChange?.(next);
  };

  // Calculator 1: Cheque Bounce Sec 138
  const [dishonourDate, setDishonourDate] = useState('2026-12-01');
  const [noticeReceiptDate, setNoticeReceiptDate] = useState('2026-12-15');

  // Calculator 2: Railway Ticket Refund
  const [railFare, setRailFare] = useState(1200);
  const [railClass, setRailClass] = useState<'SL' | '3AC' | '2AC' | '1AC'>('3AC');
  const [railWindow, setRailWindow] = useState<'>48h' | '48-12h' | '12-4h' | 'WL-RAC' | 'DELAY3H'>(
    '48-12h'
  );

  // Calculator 3: Consumer Forum Jurisdiction
  const [paidAmount, setPaidAmount] = useState(650000);

  // Calculator 4: Gratuity Estimator
  const [lastBasicDa, setLastBasicDa] = useState(45000);
  const [serviceYears, setServiceYears] = useState(6);
  const [isFixedTerm, setIsFixedTerm] = useState(false);

  // Forms, Rules & States state
  const [copiedFormId, setCopiedFormId] = useState<string | null>(null);
  const [ruleCat, setRuleCat] = useState<string>('ALL');
  const [selectedState, setSelectedState] = useState<string>('UP');
  const [stateQuery, setStateQuery] = useState('');
  const [stateKind, setStateKind] = useState<'all' | 'state' | 'ut'>('all');

  // Rights & Department filters
  const [rightsModule, setRightsModule] = useState<CitizenRightsModule | 'all'>('all');
  const [rightsQuery, setRightsQuery] = useState('');
  const [deptQuery, setDeptQuery] = useState('');

  const filteredRights = useMemo(() => {
    const q = rightsQuery.trim().toLowerCase();
    return CITIZEN_RIGHTS_CHARTER.filter((c) => {
      if (rightsModule !== 'all' && !(c.modules || []).includes(rightsModule)) return false;
      if (!q) return true;
      return [c.sector, c.titleEn, c.titleHi, c.lawRef, c.helpline, ...c.pointsEn, ...c.pointsHi]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [rightsModule, rightsQuery]);

  const filteredDepartments = useMemo(() => {
    const q = deptQuery.trim().toLowerCase();
    if (!q) return DEPARTMENT_DIRECTORY;
    return DEPARTMENT_DIRECTORY.filter((d) =>
      [d.ministryOrBody, d.hindiName, d.governingLaw, d.portalOrHelpline, d.citizenServices, d.hindiServices]
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  }, [deptQuery]);

  const filteredStates = useMemo(() => {
    const q = stateQuery.trim().toLowerCase();
    return STATE_LAWS_EXPLORER.filter((st) => {
      if (stateKind !== 'all' && st.kind !== stateKind) return false;
      if (!q) return true;
      return [
        st.stateCode,
        st.stateNameEn,
        st.stateNameHi,
        st.capital,
        st.highCourt,
        st.landAndRevenueLaw,
        st.rentAndUrbanLaw,
        st.citizenServiceGuaranteeLaw,
        ...st.specialStateActs,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [stateQuery, stateKind]);

  const railCalcResult = useMemo(() => {
    const flatMap = { SL: 120, '3AC': 180, '2AC': 200, '1AC': 240 };
    const minFlat = flatMap[railClass];
    if (railWindow === 'DELAY3H') {
      return { deduction: 0, refund: railFare, note: '100% Full Refund on >3h Train Delay via TDR!' };
    }
    if (railWindow === 'WL-RAC') {
      const ded = Math.min(railFare, 60);
      return { deduction: ded, refund: Math.max(0, railFare - ded), note: '₹60 Clerkage only (up to 30 mins before departure)' };
    }
    if (railWindow === '>48h') {
      const ded = Math.min(railFare, minFlat);
      return { deduction: ded, refund: Math.max(0, railFare - ded), note: `Flat class fee ₹${minFlat} (>48 hours before departure)` };
    }
    if (railWindow === '48-12h') {
      const ded = Math.min(railFare, Math.max(minFlat, Math.round(railFare * 0.25)));
      return { deduction: ded, refund: Math.max(0, railFare - ded), note: '25% of fare (subject to class flat minimum)' };
    }
    const ded = Math.min(railFare, Math.max(minFlat, Math.round(railFare * 0.5)));
    return { deduction: ded, refund: Math.max(0, railFare - ded), note: '50% of fare (12 hours to 4 hours prior)' };
  }, [railFare, railClass, railWindow]);

  const consumerForumResult = useMemo(() => {
    if (paidAmount <= 5_000_000) {
      return {
        forum: 'District Consumer Disputes Redressal Commission (जिला उपभोक्ता आयोग)',
        rule: 'Consideration paid ≤ ₹50 Lakh (2021 Jurisdiction Rules)',
        feeNote: paidAmount <= 500_000 ? '₹0 Court Fee (Free up to ₹5 Lakh!)' : 'Nominal slab fee ₹200–₹2,000 via e-Daakhil',
      };
    }
    if (paidAmount <= 20_000_000) {
      return {
        forum: 'State Consumer Disputes Redressal Commission (राज्य उपभोक्ता आयोग)',
        rule: 'Consideration paid > ₹50 Lakh up to ₹2 Crore (2021 Rules)',
        feeNote: 'Statutory slab fee ₹2,500–₹4,000 via e-Daakhil',
      };
    }
    return {
      forum: 'National Consumer Disputes Redressal Commission — NCDRC (राष्ट्रीय आयोग, नई दिल्ली)',
      rule: 'Consideration paid > ₹2 Crore (2021 Rules)',
      feeNote: 'Statutory fee ₹7,500 via e-Daakhil',
    };
  }, [paidAmount]);

  const gratuityResult = useMemo(() => {
    const eligible = isFixedTerm ? serviceYears >= 1 : serviceYears >= 5;
    const raw = Math.round((lastBasicDa * 15 * serviceYears) / 26);
    const capped = Math.min(raw, 2_000_000);
    return { eligible, amount: capped };
  }, [lastBasicDa, serviceYears, isFixedTerm]);

  const activeStateProfile =
    filteredStates.find((s) => s.stateCode === selectedState) ||
    filteredStates[0] ||
    STATE_LAWS_EXPLORER.find((s) => s.stateCode === selectedState) ||
    STATE_LAWS_EXPLORER[0];
  const activeStateHighCourts = HIGH_COURTS.filter((hc) =>
    hc.jurisdiction.includes(activeStateProfile.stateCode)
  );

  const searchBoxCls =
    'w-full pl-9 pr-3 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]';
  const filterChipCls = (active: boolean) =>
    `px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer whitespace-nowrap ${
      active
        ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
        : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
    }`;
  const emptyState = (en: string, hi: string) => (
    <div className="glass-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">
      {lang === 'hi' ? hi : en}
    </div>
  );

  const tabs: { id: HubTab; icon: React.ReactNode; en: string; hi: string }[] = [
    { id: 'rights', icon: <ShieldAlert className="w-4 h-4" />, en: 'Citizen Rights', hi: 'नागरिक अधिकार' },
    { id: 'calculators', icon: <Calculator className="w-4 h-4" />, en: 'Legal Calculators', hi: 'विधिक कैलकुलेटर' },
    { id: 'forms', icon: <FileCheck2 className="w-4 h-4" />, en: 'Legal Forms Library', hi: 'आवेदन प्रारूप' },
    { id: 'portals', icon: <Globe className="w-4 h-4" />, en: 'eCourts & Open Justice Data', hi: 'ई-कोर्ट्स व न्यायिक पोर्टल' },
    { id: 'departments', icon: <Building2 className="w-4 h-4" />, en: 'Dept. Directory', hi: 'मंत्रालय व विभाग' },
    { id: 'rules', icon: <Scroll className="w-4 h-4" />, en: 'Rules & Repeals', hi: 'नियम व संशोधन' },
    { id: 'states', icon: <MapPin className="w-4 h-4" />, en: 'State Laws Explorer', hi: 'राज्यवार कानून' },
  ];

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono-code text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
            Level 4 · Citizen Services, Statutory Calculators, Forms, Open Justice Portals &amp; State Laws
          </span>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('drafts', 'all', 'rti')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold shadow-sm cursor-pointer"
            >
              <FileSignature className="w-4 h-4" />
              <span>
                {lang === 'hi'
                  ? 'ऑटो ड्राफ्ट जनरेटर खोलें (RTI / धारा 138 / साइबर 1930) →'
                  : 'Open Guided Draft Generator (RTI / Sec. 138 / Cyber 1930) →'}
              </span>
            </button>
          )}
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'नागरिक अधिकार, विधिक कैलकुलेटर, सरकारी विभाग, प्रारूप एवं राज्य कानून केंद्र'
            : 'Citizen Rights, Legal Calculators, Govt Rules, Forms & State Laws Hub'}
        </h1>

        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
          {tabs.map((tItem) => {
            const active = tab === tItem.id;
            return (
              <button
                key={tItem.id}
                type="button"
                onClick={() => setTab(tItem.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  active
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-md'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tItem.icon}
                <span>{lang === 'hi' ? tItem.hi : tItem.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CITIZEN RIGHTS PORTAL */}
      {tab === 'rights' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={rightsQuery}
                onChange={(e) => setRightsQuery(e.target.value)}
                aria-label={lang === 'hi' ? 'नागरिक अधिकार खोजें' : 'Search citizen rights'}
                placeholder={lang === 'hi' ? 'जैसे FIR, 1930, RTI, ग्रेच्युटी, वरिष्ठ नागरिक…' : 'e.g. FIR, 1930, RTI, gratuity, senior citizen…'}
                className={searchBoxCls}
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Citizen rights modules">
              <button type="button" onClick={() => setRightsModule('all')} className={filterChipCls(rightsModule === 'all')}>
                {lang === 'hi' ? 'सभी' : 'All'} <span className="opacity-70">{CITIZEN_RIGHTS_CHARTER.length}</span>
              </button>
              {CITIZEN_RIGHTS_MODULES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setRightsModule(m.id)}
                  className={filterChipCls(rightsModule === m.id)}
                >
                  {lang === 'hi' ? m.hi : lang === 'bilingual' ? `${m.en} · ${m.hi}` : m.en}{' '}
                  <span className="opacity-70">
                    {CITIZEN_RIGHTS_CHARTER.filter((c) => (c.modules || []).includes(m.id)).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
          {filteredRights.length === 0 &&
            emptyState('No rights card matches this filter.', 'इस फ़िल्टर से कोई अधिकार कार्ड नहीं मिला।')}
        <div className="grid md:grid-cols-2 gap-5">
          {filteredRights.map((card) => (
            <div
              key={card.id}
              className="glass-card rounded-2xl p-6 space-y-3 border-l-4 border-[var(--accent-teal)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--accent-teal)]">{card.sector}</span>
                <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold">
                  {card.helpline}
                </span>
              </div>
              <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                {lang === 'hi' ? card.titleHi : card.titleEn}
              </h2>
              <div className="font-mono-code text-[11px] text-[var(--text-muted)]">
                {card.lawRef}
              </div>
              <ul className="space-y-2 pt-1 font-hindi text-xs sm:text-sm text-[var(--text-secondary)] list-disc pl-4">
                {(lang === 'hi' ? card.pointsHi : card.pointsEn).map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
              {card.officialSources && card.officialSources.length > 0 && (
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 border-t border-[var(--border-subtle)]">
                  <span className="text-[10px] font-mono-code uppercase text-[var(--text-muted)] font-bold w-full">
                    {lang === 'hi' ? 'आधिकारिक स्रोत' : 'Official sources'}
                  </span>
                  {card.officialSources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline"
                    >
                      {src.label}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        </div>
      )}

      {/* TAB 2: STATUTORY LEGAL CALCULATORS */}
      {tab === 'calculators' && (
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Calc 1: Sec 138 Cheque Bounce */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="font-mono-code text-xs text-[var(--accent-gold)] font-bold">
              CALCULATOR 1 · SECTION 138 &amp; 142 NI ACT, 1881
            </div>
            <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
              Cheque Bounce Statutory Deadline Calculator
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Bank Return Memo Date:</span>
                <input
                  type="date"
                  value={dishonourDate}
                  onChange={(e) => setDishonourDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Notice Received by Drawer:</span>
                <input
                  type="date"
                  value={noticeReceiptDate}
                  onChange={(e) => setNoticeReceiptDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                />
              </label>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5 text-xs font-mono-code">
              <div>
                1. Last Date to Dispatch 30-Day Demand Notice:{' '}
                <strong className="text-[var(--accent-teal)]">{addDays(dishonourDate, 30)}</strong>
              </div>
              <div>
                2. 15-Day Payment Grace Expires On:{' '}
                <strong className="text-[var(--accent-gold)]">{addDays(noticeReceiptDate, 15)}</strong>
              </div>
              <div>
                3. Last Date to File Magistrate Complaint (+30d):{' '}
                <strong className="text-emerald-400">{addDays(noticeReceiptDate, 45)}</strong>
              </div>
            </div>
          </div>

          {/* Calc 2: Railway Ticket Refund */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="font-mono-code text-xs text-[var(--accent-teal)] font-bold">
              CALCULATOR 2 · RAILWAY REFUND RULES, 2015
            </div>
            <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
              Railway Ticket Cancellation &amp; Refund Estimator
            </h3>
            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Ticket Fare (₹):</span>
                <input
                  type="number"
                  min={50}
                  value={railFare}
                  onChange={(e) => setRailFare(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Coach Class:</span>
                <select
                  value={railClass}
                  onChange={(e) => setRailClass(e.target.value as 'SL' | '3AC' | '2AC' | '1AC')}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                >
                  <option value="SL">Sleeper (SL)</option>
                  <option value="3AC">AC 3-Tier / CC</option>
                  <option value="2AC">AC 2-Tier</option>
                  <option value="1AC">AC First / Exec</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Cancellation Window:</span>
                <select
                  value={railWindow}
                  onChange={(e) =>
                    setRailWindow(
                      e.target.value as '>48h' | '48-12h' | '12-4h' | 'WL-RAC' | 'DELAY3H'
                    )
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                >
                  <option value=">48h">Confirmed &gt; 48h</option>
                  <option value="48-12h">Confirmed 48h–12h</option>
                  <option value="12-4h">Confirmed 12h–4h</option>
                  <option value="WL-RAC">RAC / Waitlist (&gt;30m)</option>
                  <option value="DELAY3H">Train Delayed &gt; 3 Hrs</option>
                </select>
              </label>
            </div>
            <div className="p-4 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1 text-xs">
              <div className="flex justify-between font-mono-code">
                <span>Deduction: ₹{railCalcResult.deduction}</span>
                <strong className="text-emerald-400 text-sm">
                  Net Refund: ₹{railCalcResult.refund}
                </strong>
              </div>
              <p className="text-[var(--text-muted)]">{railCalcResult.note}</p>
            </div>
          </div>

          {/* Calc 3: Consumer Commission Jurisdiction Finder */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="font-mono-code text-xs text-emerald-400 font-bold">
              CALCULATOR 3 · CONSUMER PROTECTION (JURISDICTION) RULES, 2021
            </div>
            <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
              Consumer Commission Pecuniary Forum Finder
            </h3>
            <label className="block space-y-1 text-xs">
              <span className="text-[var(--text-muted)]">
                Actual Consideration Paid for Goods / Service (₹):
              </span>
              <input
                type="number"
                min={0}
                step={50000}
                value={paidAmount}
                onChange={(e) => setPaidAmount(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm font-mono-code text-[var(--text-primary)]"
              />
            </label>
            <div className="p-4 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] space-y-1 text-xs font-hindi">
              <div className="font-bold text-[var(--accent-teal)] text-sm">
                {consumerForumResult.forum}
              </div>
              <div className="text-[var(--text-primary)]">{consumerForumResult.rule}</div>
              <div className="text-[var(--accent-gold)] font-semibold">
                {consumerForumResult.feeNote} · Limitation: 2 Years (Sec. 69)
              </div>
            </div>
          </div>

          {/* Calc 4: Employee Gratuity Estimator */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="font-mono-code text-xs text-[var(--accent-gold)] font-bold">
              CALCULATOR 4 · SOCIAL SECURITY CODE / PAYMENT OF GRATUITY ACT
            </div>
            <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
              Statutory Employee Gratuity Calculator (15/26 Formula)
            </h3>
            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Last Drawn Basic + DA (₹):</span>
                <input
                  type="number"
                  min={0}
                  value={lastBasicDa}
                  onChange={(e) => setLastBasicDa(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[var(--text-muted)]">Completed Years of Service:</span>
                <input
                  type="number"
                  min={1}
                  max={45}
                  value={serviceYears}
                  onChange={(e) => setServiceYears(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
                />
              </label>
            </div>
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={isFixedTerm}
                onChange={(e) => setIsFixedTerm(e.target.checked)}
              />
              <span>Fixed-Term Contract Employee (Eligible after 1 Year under New Labour Code!)</span>
            </label>
            <div className="p-4 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-mono-code">
              {gratuityResult.eligible ? (
                <div className="text-emerald-400 font-bold text-sm">
                  Eligible Statutory Gratuity: ₹{gratuityResult.amount.toLocaleString('en-IN')}
                </div>
              ) : (
                <div className="text-amber-400">
                  Regular employees require 5 years continuous service (Fixed-Term requires 1 year).
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LEGAL FORMS & APPLICATION TEMPLATES */}
      {tab === 'forms' && (
        <div className="space-y-5">
          {LEGAL_FORMS_LIBRARY.map((f) => (
            <div key={f.id} className="glass-card rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <span className="font-mono-code text-xs text-[var(--accent-teal)] font-bold">
                    {f.category} · {f.lawSection}
                  </span>
                  <h3 className="font-legal-serif text-xl font-bold text-[var(--text-primary)] mt-0.5">
                    {lang === 'hi' ? f.titleHi : f.titleEn}
                  </h3>
                  <p className="text-xs text-[var(--accent-gold)] font-medium mt-0.5">
                    {f.feeAndTimeline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(f.templateBody);
                      setCopiedFormId(f.id);
                      setTimeout(() => setCopiedFormId(null), 1800);
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedFormId === f.id ? 'Copied ✓' : 'Copy Draft'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      exportAsPrintablePdf(f.titleEn, f.lawSection, [
                        { heading: f.titleHi, badge: f.feeAndTimeline, paragraphs: [f.templateBody] },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>PDF / Print</span>
                  </button>
                </div>
              </div>

              <pre className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-secondary)] whitespace-pre-wrap overflow-x-auto leading-relaxed">
                {f.templateBody}
              </pre>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: DEPARTMENT DIRECTORY */}
      {tab === 'departments' && (
        <div className="space-y-4">
          <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={deptQuery}
                onChange={(e) => setDeptQuery(e.target.value)}
                aria-label={lang === 'hi' ? 'मंत्रालय / विभाग खोजें' : 'Search ministries & departments'}
                placeholder={lang === 'hi' ? 'जैसे आयकर, स्वास्थ्य, शिक्षा, बिजली…' : 'e.g. income tax, health, education, electricity…'}
                className={searchBoxCls}
              />
            </div>
            <span className="font-mono-code text-xs text-[var(--text-muted)]">
              {filteredDepartments.length} / {DEPARTMENT_DIRECTORY.length}
            </span>
          </div>
          {filteredDepartments.length === 0 &&
            emptyState('No department matches your search.', 'कोई विभाग नहीं मिला।')}
        <div className="grid md:grid-cols-2 gap-4">
          {filteredDepartments.map((d) => (
            <div key={d.id} className="glass-card rounded-2xl p-5 space-y-2">
              <div className="font-mono-code text-[11px] text-[var(--accent-gold)] font-bold">
                {d.portalOrHelpline}
              </div>
              <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                {lang === 'hi' ? d.hindiName : d.ministryOrBody}
              </h3>
              <div className="text-[11px] font-mono-code text-[var(--accent-teal)]">
                {d.governingLaw}
              </div>
              <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'hi' ? d.hindiServices : d.citizenServices}
              </p>
              {d.website && (
                <a
                  href={d.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline"
                >
                  {d.website.replace(/^https:\/\//, '').replace(/\/$/, '')}
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
        </div>
      )}

      {/* TAB 5: GOVERNMENT RULES, NOTIFICATIONS & REPEALED LAWS */}
      {tab === 'rules' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              'ALL',
              'Central Act',
              'Rules',
              'Regulations',
              'Departmental Notification',
              'Repealed / Replaced',
            ].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setRuleCat(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                  ruleCat === cat
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {GOV_RULES_NOTIFICATIONS.filter(
              (r) => ruleCat === 'ALL' || r.category === ruleCat
            ).map((r) => (
              <div key={r.id} className="glass-card rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono-code text-[11px] px-2.5 py-0.5 rounded-full font-bold ${
                      r.category === 'Repealed / Replaced'
                        ? 'bg-rose-500/20 text-rose-400'
                        : 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                    }`}
                  >
                    {r.category}
                  </span>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {r.year}
                  </span>
                </div>
                <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                  {lang === 'hi' ? r.titleHi : r.titleEn}
                </h3>
                <div className="text-xs text-[var(--accent-gold)]">{r.department}</div>
                <p className="font-hindi text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'hi' ? r.summaryHi : r.summaryEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: STATE LAWS EXPLORER */}
      {tab === 'states' && (
        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[220px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={stateQuery}
                onChange={(e) => setStateQuery(e.target.value)}
                aria-label={lang === 'hi' ? 'राज्य / संघ राज्य क्षेत्र खोजें' : 'Search States & UTs'}
                placeholder={lang === 'hi' ? 'राज्य, राजधानी या कानून खोजें (जैसे Lucknow, tenancy)…' : 'Search state, capital or law (e.g. Lucknow, tenancy, RERA)…'}
                className={searchBoxCls}
              />
            </div>
            {(
              [
                { id: 'all', en: `All (${STATE_LAWS_EXPLORER.length})`, hi: `सभी (${STATE_LAWS_EXPLORER.length})` },
                { id: 'state', en: `States (${STATE_LAWS_EXPLORER.filter((x) => x.kind === 'state').length})`, hi: `राज्य (${STATE_LAWS_EXPLORER.filter((x) => x.kind === 'state').length})` },
                { id: 'ut', en: `UTs (${STATE_LAWS_EXPLORER.filter((x) => x.kind === 'ut').length})`, hi: `संघ राज्य क्षेत्र (${STATE_LAWS_EXPLORER.filter((x) => x.kind === 'ut').length})` },
              ] as const
            ).map((k) => (
              <button key={k.id} type="button" onClick={() => setStateKind(k.id)} className={filterChipCls(stateKind === k.id)}>
                {lang === 'hi' ? k.hi : k.en}
              </button>
            ))}
          </div>
          {filteredStates.length === 0 &&
            emptyState('No State / UT matches your search.', 'कोई राज्य / संघ राज्य क्षेत्र नहीं मिला।')}
          <div className="flex flex-wrap gap-2">
            {filteredStates.map((st) => (
              <button
                key={st.stateCode}
                type="button"
                onClick={() => setSelectedState(st.stateCode)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  activeStateProfile.stateCode === st.stateCode
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {st.stateCode} · {lang === 'hi' ? st.stateNameHi : st.stateNameEn}
              </button>
            ))}
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border border-[var(--border-strong)]">
            <div className="border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono-code text-xs text-[var(--accent-gold)] font-bold">
                STATE LAWS PROFILE · {activeStateProfile.highCourt}
              </span>
              <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
                {activeStateProfile.stateNameEn} ({activeStateProfile.stateNameHi})
                <span className="ml-2 align-middle font-mono-code text-[11px] px-2 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
                  {activeStateProfile.kind === 'ut' ? 'UT' : 'STATE'} · {activeStateProfile.capital}
                </span>
              </h2>
              <p className="font-hindi text-sm text-[var(--accent-teal)] mt-1">
                {activeStateProfile.hindiSummary}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                  1. LAND &amp; REVENUE CODE
                </div>
                <p className="text-[var(--text-primary)] leading-relaxed">
                  {activeStateProfile.landAndRevenueLaw}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-mono-code text-xs font-bold text-[var(--accent-gold)]">
                  2. RENT &amp; URBAN HOUSING LAW
                </div>
                <p className="text-[var(--text-primary)] leading-relaxed">
                  {activeStateProfile.rentAndUrbanLaw}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5">
                <div className="font-mono-code text-xs font-bold text-emerald-400">
                  3. RIGHT TO PUBLIC SERVICES
                </div>
                <p className="text-[var(--text-primary)] leading-relaxed">
                  {activeStateProfile.citizenServiceGuaranteeLaw}
                </p>
              </div>
            </div>

            {activeStateHighCourts.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                <Scale className="w-4 h-4 text-[var(--accent-gold)]" />
                {activeStateHighCourts.map((hc) => (
                  <a
                    key={hc.id}
                    href={hc.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-teal)] hover:underline"
                  >
                    {lang === 'hi' ? hc.nameHi : hc.nameEn} — {hc.principalSeat}
                    {hc.benches.length > 0 ? ` (+ ${hc.benches.join(', ')})` : ''}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('judiciary')}
                    className="ml-auto text-xs font-bold text-[var(--accent-gold)] hover:underline cursor-pointer"
                  >
                    {lang === 'hi' ? 'न्यायपालिका दर्पण →' : 'Judiciary Explorer →'}
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2">
              <h3 className="text-xs font-mono-code uppercase text-[var(--text-muted)] font-bold">
                Special State Enactments
              </h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {activeStateProfile.specialStateActs.map((act, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-medium text-[var(--text-primary)]"
                  >
                    • {act}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB: OPEN LEGAL DATA & OFFICIAL JUDICIAL PORTALS */}
      {tab === 'portals' && (
        <div className="grid md:grid-cols-2 gap-4">
          {OPEN_LEGAL_DATA_PORTALS.map((portal) => (
            <div
              key={portal.id}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-semibold">
                    {portal.category}
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">{portal.authority}</span>
                </div>
                <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                  {lang === 'hi' ? portal.hindiTitle : portal.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {lang === 'hi' ? portal.hindiDescription : portal.description}
                </p>
              </div>
              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-xs font-semibold text-[var(--accent-teal)] transition"
              >
                <span>Open Official Portal ({portal.url.replace(/^https:\/\//, '')})</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
