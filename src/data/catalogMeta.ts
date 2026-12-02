import { StatuteId, StatuteMeta } from '../types/legal';
import { STATUTES_META } from './statutesMeta';
import { STATUTES_HINDI_PATCH } from './statutesHindiPatch';

export const ALL_STATUTES: StatuteMeta[] = STATUTES_META.map((s) => ({
  ...s,
  ...(STATUTES_HINDI_PATCH[s.id] ?? {}),
}));

export const STATUTE_BY_ID: Record<StatuteId, StatuteMeta> = ALL_STATUTES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<StatuteId, StatuteMeta>
);

export interface StatuteVerificationInfo {
  officialPortalName: string;
  officialUrl: string;
  lastVerified: string;
}

export const STATUTE_VERIFICATION: Record<StatuteId, StatuteVerificationInfo> = {
  constitution: {
    officialPortalName: 'Legislative Dept — Constitution of India',
    officialUrl: 'https://legislative.gov.in/constitution-of-india/',
    lastVerified: 'Dec 2026',
  },
  bnss: {
    officialPortalName: 'India Code / MHA — BNSS Act 46 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20099',
    lastVerified: 'Dec 2026',
  },
  bns: {
    officialPortalName: 'India Code / MHA — BNS Act 45 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20062',
    lastVerified: 'Dec 2026',
  },
  bsa: {
    officialPortalName: 'India Code / MHA — BSA Act 47 of 2023',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/20063',
    lastVerified: 'Dec 2026',
  },
  contract: {
    officialPortalName: 'India Code — Indian Contract Act, 1872',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2187',
    lastVerified: 'Dec 2026',
  },
  soga: {
    officialPortalName: 'India Code — Sale of Goods Act, 1930',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2390',
    lastVerified: 'Dec 2026',
  },
  partnership: {
    officialPortalName: 'India Code — Indian Partnership Act, 1932',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/19863',
    lastVerified: 'Dec 2026',
  },
  companies: {
    officialPortalName: 'MCA / India Code — Companies Act, 2013',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2114',
    lastVerified: 'Dec 2026',
  },
  nia: {
    officialPortalName: 'India Code — Negotiable Instruments Act, 1881',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2189',
    lastVerified: 'Dec 2026',
  },
  'consumer-rti-cyber': {
    officialPortalName: 'India Code — Consumer Protection, RTI & DPDP Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/15256',
    lastVerified: 'Dec 2026',
  },
  railway: {
    officialPortalName: 'India Code — Railways Act, 1989',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1924',
    lastVerified: 'Dec 2026',
  },
  parivahan: {
    officialPortalName: 'India Code / MoRTH — Motor Vehicles Act, 1988',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1798',
    lastVerified: 'Dec 2026',
  },
  aviation: {
    officialPortalName: 'India Code / DGCA — Bharatiya Vayuyan Vidheyak, 2024',
    officialUrl: 'https://www.indiacode.nic.in/',
    lastVerified: 'Dec 2026',
  },
  maritime: {
    officialPortalName: 'India Code — Merchant Shipping & Inland Vessels Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1551',
    lastVerified: 'Dec 2026',
  },
  banking: {
    officialPortalName: 'RBI / India Code — Banking, SARFAESI & IBC Laws',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2006',
    lastVerified: 'Dec 2026',
  },
  'admin-gov': {
    officialPortalName: 'India Code — Administrative Tribunals & Lokpal Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1832',
    lastVerified: 'Dec 2026',
  },
  property: {
    officialPortalName: 'India Code — Transfer of Property & RERA, 2016',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2338',
    lastVerified: 'Dec 2026',
  },
  family: {
    officialPortalName: 'India Code — Personal, Marriage, Succession & DV Laws',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1560',
    lastVerified: 'Dec 2026',
  },
  'cyber-ip': {
    officialPortalName: 'India Code — IT Act 2000, DPDP 2023 & IPR Statutes',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1999',
    lastVerified: 'Dec 2026',
  },
  'health-medical': {
    officialPortalName: 'India Code — NMC, Mental Healthcare & FSSAI Acts',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/2249',
    lastVerified: 'Dec 2026',
  },
  'env-edu-labour': {
    officialPortalName: 'India Code — Environment, RTE & 4 Labour Codes',
    officialUrl: 'https://www.indiacode.nic.in/handle/123456789/1876',
    lastVerified: 'Dec 2026',
  },
};

export function buildErrorReportUrl(contextTitle: string, sectionId?: string): string {
  const title = encodeURIComponent(
    `[Content Correction] ${contextTitle}${sectionId ? ` (${sectionId})` : ''}`
  );
  const body = encodeURIComponent(
    `### Provision / Module\n- **Title:** ${contextTitle}\n- **ID / URL:** ${
      sectionId || 'General'
    } (${typeof window !== 'undefined' ? window.location.href : ''})\n\n### What needs correction?\n- Describe the section number, typo, or latest amendment:\n\n### Official Source Link (India Code / Gazette / Judgment)\n- `
  );
  return `https://github.com/abhishekagrahari307-max/Laws/issues/new?title=${title}&body=${body}`;
}

// Verified exact catalog counts (asserted in unit tests against full data arrays)
export const CATALOG_COUNTS = {
  statutes: 21,
  provisions: 97,
  criminalMappings: 40,
  landmarkCases: 22,
  comparisons: 8,
  maxims: 12,
  flashcards: 28,
  mcqs: 34,
  smartStudyChapters: 15,
} as const;
