import { describe, expect, it } from 'vitest';
import { CATALOG_COUNTS, OPEN_LEGAL_DATA_PORTALS } from '../data/catalogMeta';
import {
  CITIZEN_RIGHTS_CHARTER,
  DEPARTMENT_DIRECTORY,
  STATE_LAWS_EXPLORER,
} from '../data/citizenAndGovData';
import { CITIZEN_RIGHTS_MODULES } from '../data/govDirectoryExtended';
import {
  COURT_FORUMS,
  COURT_TERMINOLOGY,
  HIGH_COURTS,
  JUDICIARY_QUICK_LINKS,
  SUPREME_COURT,
} from '../data/judiciaryData';
import { DRAFT_TEMPLATES } from '../data/draftStudio/templates';
import { filterQuickActions } from '../utils/lawSearch';
import { MAX_RECENT_SEARCHES, pushRecent, sanitizeQuery } from '../utils/recentSearches';
import { buildHashRoute, parseHashRoute } from '../utils/router';
import { labelOf } from '../utils/i18n';

const isHttps = (u: string) => /^https:\/\/[^\s]+$/.test(u);

describe('VidhiSanhita 2.0 dashboard counters', () => {
  it('match the real dataset sizes', () => {
    expect(STATE_LAWS_EXPLORER.length).toBe(CATALOG_COUNTS.statesAndUts);
    expect(HIGH_COURTS.length).toBe(CATALOG_COUNTS.highCourts);
    expect(COURT_FORUMS.length).toBe(CATALOG_COUNTS.courtForums);
    expect(DRAFT_TEMPLATES.length).toBe(CATALOG_COUNTS.draftTemplates);
    expect(DEPARTMENT_DIRECTORY.length).toBe(CATALOG_COUNTS.departments);
    expect(CITIZEN_RIGHTS_MODULES.length).toBe(CATALOG_COUNTS.rightsModules);
    expect(CITIZEN_RIGHTS_CHARTER.length).toBe(CATALOG_COUNTS.rightsCards);
    expect(OPEN_LEGAL_DATA_PORTALS.length).toBe(CATALOG_COUNTS.openPortals);
  });

  it('covers exactly 28 States and 8 Union Territories with unique codes', () => {
    expect(STATE_LAWS_EXPLORER.filter((s) => s.kind === 'state')).toHaveLength(28);
    expect(STATE_LAWS_EXPLORER.filter((s) => s.kind === 'ut')).toHaveLength(8);
    expect(new Set(STATE_LAWS_EXPLORER.map((s) => s.stateCode)).size).toBe(36);
  });
});

describe('Judiciary Explorer data', () => {
  const codes = new Set(STATE_LAWS_EXPLORER.map((s) => s.stateCode));

  it('maps every State / UT to at least one High Court', () => {
    for (const code of codes) {
      expect(HIGH_COURTS.some((hc) => hc.jurisdiction.includes(code)), code).toBe(true);
    }
  });

  it('uses only valid State / UT codes in High Court jurisdictions', () => {
    for (const hc of HIGH_COURTS) {
      expect(hc.jurisdiction.length, hc.id).toBeGreaterThan(0);
      for (const c of hc.jurisdiction) expect(codes.has(c), `${hc.id}:${c}`).toBe(true);
    }
  });

  it('has unique ids and https official links everywhere', () => {
    expect(new Set(HIGH_COURTS.map((h) => h.id)).size).toBe(HIGH_COURTS.length);
    expect(new Set(COURT_FORUMS.map((f) => f.id)).size).toBe(COURT_FORUMS.length);
    for (const hc of HIGH_COURTS) expect(isHttps(hc.website), hc.id).toBe(true);
    for (const f of COURT_FORUMS) expect(isHttps(f.website), f.id).toBe(true);
    for (const q of JUDICIARY_QUICK_LINKS) expect(isHttps(q.url), q.id).toBe(true);
    for (const l of SUPREME_COURT.links) expect(isHttps(l.url), l.label).toBe(true);
    expect(SUPREME_COURT.jurisdictionEn.length).toBe(SUPREME_COURT.jurisdictionHi.length);
  });

  it('has bilingual terminology', () => {
    for (const t of COURT_TERMINOLOGY) {
      expect(t.hi.length).toBeGreaterThan(0);
      expect(t.meaningEn.length).toBeGreaterThan(10);
      expect(t.meaningHi.length).toBeGreaterThan(10);
    }
  });
});

describe('Citizen rights & departments', () => {
  it('every rights module has at least one card', () => {
    for (const m of CITIZEN_RIGHTS_MODULES) {
      expect(CITIZEN_RIGHTS_CHARTER.some((c) => (c.modules || []).includes(m.id)), m.id).toBe(true);
    }
  });

  it('every rights card cites at least one https official source', () => {
    for (const c of CITIZEN_RIGHTS_CHARTER) {
      expect(c.officialSources?.length ?? 0, c.id).toBeGreaterThan(0);
      for (const s of c.officialSources || []) expect(isHttps(s.url), `${c.id}:${s.url}`).toBe(true);
    }
  });

  it('every department has an https official website', () => {
    for (const d of DEPARTMENT_DIRECTORY) expect(isHttps(d.website || ''), d.id).toBe(true);
  });
});

describe('Recent searches', () => {
  it('de-duplicates case-insensitively and puts newest first', () => {
    expect(pushRecent(['RTI', 'Article 21'], 'rti')).toEqual(['rti', 'Article 21']);
  });

  it('ignores too-short queries and trims whitespace', () => {
    expect(pushRecent(['RTI'], ' a ')).toEqual(['RTI']);
    expect(sanitizeQuery('  BNS   318  ')).toBe('BNS 318');
  });

  it('caps the list', () => {
    let list: string[] = [];
    for (let i = 0; i < 20; i++) list = pushRecent(list, `query ${i}`);
    expect(list).toHaveLength(MAX_RECENT_SEARCHES);
    expect(list[0]).toBe('query 19');
  });
});

describe('Routing & search wiring', () => {
  it('parses and builds the judiciary route', () => {
    expect(parseHashRoute('#/judiciary').view).toBe('judiciary');
    expect(buildHashRoute('judiciary')).toBe('#/judiciary');
    expect(labelOf('judiciary', 'hi')).toBe('न्यायपालिका दर्पण');
  });

  it('surfaces Judiciary & Drafting Studio in universal search', () => {
    expect(filterQuickActions('high court').some((a) => a.targetView === 'judiciary')).toBe(true);
    expect(filterQuickActions('cnr').some((a) => a.targetView === 'judiciary')).toBe(true);
    expect(filterQuickActions('affidavit').some((a) => a.targetView === 'draft-studio')).toBe(true);
  });
});
