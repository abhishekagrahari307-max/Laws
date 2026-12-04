import { AppView, CitizenHubTab, DraftTemplateId, StatuteId } from '../types/legal';
import { ALL_STATUTES, CATALOG_COUNTS, STATUTE_BY_ID } from '../data/catalogMeta';

export interface RouteState {
  view: AppView;
  statute: StatuteId | 'all';
  provisionId: string | null;
  draftTemplate?: DraftTemplateId;
  /** Sub-section of a view; currently the Citizen & Government Services hub tab. */
  section?: CitizenHubTab;
}

const VALID_VIEWS = new Set<AppView>([
  'landing',
  'ai-assistant',
  'smart-study',
  'reader',
  'mapper',
  'constitution-explorer',
  'railway-parivahan',
  'citizen-gov-hub',
  'judiciary',
  'drafts',
  'draft-studio',
  'cases',
  'dictionary',
  'comparisons',
  'maxims',
  'flashcards',
  'mcq',
  'workspace',
]);

export const CITIZEN_HUB_TABS: readonly CitizenHubTab[] = [
  'rights',
  'calculators',
  'forms',
  'portals',
  'departments',
  'rules',
  'states',
];
const VALID_HUB_TABS = new Set<string>(CITIZEN_HUB_TABS);

export function isCitizenHubTab(value: unknown): value is CitizenHubTab {
  return typeof value === 'string' && VALID_HUB_TABS.has(value);
}

const VALID_DRAFTS = new Set<DraftTemplateId>([
  'rti',
  'cheque138',
  'cyber1930',
  'consumer',
  'fir',
  'rent',
]);

const VALID_STATUTES = new Set<string>(ALL_STATUTES.map((s) => s.id));

export function parseHashRoute(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#\/?/, '').split('?')[0].trim();
  if (!cleaned) {
    return { view: 'landing', statute: 'all', provisionId: null };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const first = parts[0] as AppView;

  if (!VALID_VIEWS.has(first)) {
    return { view: 'landing', statute: 'all', provisionId: null };
  }

  if (first === 'reader') {
    const second = parts[1];
    const third = parts[2] || null;
    if (second && VALID_STATUTES.has(second)) {
      return {
        view: 'reader',
        statute: second as StatuteId,
        provisionId: third ? decodeURIComponent(third) : null,
      };
    }
    return {
      view: 'reader',
      statute: 'all',
      provisionId: second && second !== 'all' ? decodeURIComponent(second) : null,
    };
  }

  if (first === 'drafts') {
    const second = parts[1] as DraftTemplateId | undefined;
    return {
      view: 'drafts',
      statute: 'all',
      provisionId: null,
      draftTemplate: second && VALID_DRAFTS.has(second) ? second : undefined,
    };
  }

  if (first === 'citizen-gov-hub') {
    const second = parts[1];
    return {
      view: first,
      statute: 'all',
      provisionId: null,
      section: isCitizenHubTab(second) ? second : undefined,
    };
  }

  return { view: first, statute: 'all', provisionId: null };
}

export function buildHashRoute(
  view: AppView,
  statute: StatuteId | 'all' = 'all',
  provisionId?: string | null,
  draftTemplate?: DraftTemplateId,
  section?: CitizenHubTab
): string {
  if (view === 'landing') return '#/';
  if (view === 'citizen-gov-hub' && section && isCitizenHubTab(section)) {
    return `#/citizen-gov-hub/${section}`;
  }
  if (view === 'reader') {
    if (statute !== 'all' && provisionId) {
      return `#/reader/${statute}/${encodeURIComponent(provisionId)}`;
    }
    if (statute !== 'all') {
      return `#/reader/${statute}`;
    }
    if (provisionId) {
      return `#/reader/all/${encodeURIComponent(provisionId)}`;
    }
    return '#/reader';
  }
  if (view === 'drafts' && draftTemplate) {
    return `#/drafts/${draftTemplate}`;
  }
  return `#/${view}`;
}

export function buildShareableUrl(
  view: AppView,
  statute: StatuteId | 'all' = 'all',
  provisionId?: string | null
): string {
  const base =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://vidhisanhita-indian-laws.vercel.app/';
  return `${base.replace(/\/?$/, '/')}${buildHashRoute(view, statute, provisionId)}`;
}

const VIEW_TITLES: Record<AppView, string> = {
  landing: 'VidhiSanhita — Indian Laws, Constitution, BNSS 2023 & Citizen Rights Encyclopedia',
  'ai-assistant': 'Smart Legal Study Assistant (Offline RAG) | VidhiSanhita',
  'smart-study': '15 Visual Sticky-Notes Posters, Hinglish & 10 Exam Tricks | VidhiSanhita',
  reader: 'All 21 Indian Laws & 2,396 Bare Act Sections (EN + हिंदी) | VidhiSanhita',
  mapper: 'CrPC/IPC/IEA to BNSS/BNS/BSA 2023 Section Converter | VidhiSanhita',
  'constitution-explorer': 'Constitution of India — All 465 Articles, 25 Parts & 12 Schedules | VidhiSanhita',
  'railway-parivahan': 'Railway Refund Rules & Parivahan Traffic Fines Explorer | VidhiSanhita',
  'citizen-gov-hub': 'Citizen Rights, Legal Calculators, Helplines & Open Portals | VidhiSanhita',
  judiciary: 'Judiciary Explorer — Supreme Court, 25 High Courts, Tribunals & Case Status | VidhiSanhita',
  'draft-studio': `VidhiDraft — Legal Drafting Studio: ${CATALOG_COUNTS.draftTemplates} Court, Notice, Business, Property, Govt, Tax & Family Templates | VidhiSanhita`,
  drafts: 'Legal Draft Generator — RTI, Sec. 138 Cheque Notice, Cyber 1930 & Consumer | VidhiSanhita',
  cases: 'Landmark Supreme Court & Privy Council Judgments | VidhiSanhita',
  dictionary: 'Bilingual Legal Dictionary (English + हिंदी) | VidhiSanhita',
  comparisons: 'Side-by-Side Legal Distinctions for Exams | VidhiSanhita',
  maxims: 'Latin Legal Maxims with Indian Statutory Examples | VidhiSanhita',
  flashcards: '3D Active-Recall Legal Flashcards | VidhiSanhita',
  mcq: 'Judiciary, LLB, UPSC & AIBE PYQ Mock Quiz | VidhiSanhita',
  workspace: 'Personal Study Workspace, Bookmarks & Revision Planner | VidhiSanhita',
};

export function syncDocumentMeta(route: RouteState): void {
  if (typeof document === 'undefined') return;

  // Pre-rendered SEO pages ship a hand-written title/description for their route
  // (see src/data/seoRoutes.ts). Keep them while the visitor is still on that route.
  const html = document.documentElement;
  const prerendered = html.dataset.spaRoute;
  if (prerendered) {
    const current = buildHashRoute(route.view, route.statute, route.provisionId, route.draftTemplate, route.section);
    if (prerendered === current) return;
    delete html.dataset.spaRoute;
  }

  let title = VIEW_TITLES[route.view] || VIEW_TITLES.landing;
  let description =
    'Complete 4-Level Indian Laws & Citizen Services Encyclopedia in English, Hindi & Bilingual.';

  if (route.view === 'reader' && route.statute !== 'all') {
    const meta = STATUTE_BY_ID[route.statute];
    if (meta) {
      title = `${meta.title} (${meta.shortName}) — Sections & Notes | VidhiSanhita`;
      description = `${meta.title} (${meta.actNumber}): ${meta.tagline}`;
    }
  }

  document.title = title;
  const descEl = document.querySelector('meta[name="description"]');
  if (descEl) {
    descEl.setAttribute('content', description);
  }
}
