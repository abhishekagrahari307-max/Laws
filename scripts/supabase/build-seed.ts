/**
 * Builds supabase/seed/vidhi_seed.json from the app's TypeScript datasets so the
 * Supabase reference tables always mirror exactly what the frontend ships.
 *
 *   npx tsx scripts/supabase/build-seed.ts
 *
 * Every row has the uniform shape { id, title_en, title_hi, category, url, sort, data }.
 * The database function public.vidhi_seed_from_json(payload) upserts these rows.
 */
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_PROVISIONS } from '../../src/data';
import { ALL_STATUTES, OPEN_LEGAL_DATA_PORTALS } from '../../src/data/catalogMeta';
import {
  CITIZEN_RIGHTS_CHARTER,
  DEPARTMENT_DIRECTORY,
  STATE_LAWS_EXPLORER,
} from '../../src/data/citizenAndGovData';
import { CITIZEN_RIGHTS_MODULES } from '../../src/data/govDirectoryExtended';
import {
  COURT_FORUMS,
  COURT_TERMINOLOGY,
  HIGH_COURTS,
  JUDICIARY_QUICK_LINKS,
  SUPREME_COURT,
} from '../../src/data/judiciaryData';
import { CLAUSE_LIBRARY } from '../../src/data/draftStudio/clauses';
import { DRAFT_COURTS } from '../../src/data/draftStudio/courts';
import { LAW_REFS } from '../../src/data/draftStudio/lawRefs';
import { DRAFT_RESOURCES, STATE_REGISTRATION_INFO } from '../../src/data/draftStudio/registrationInfo';
import { DRAFT_CATEGORIES, DRAFT_TEMPLATES } from '../../src/data/draftStudio/templates';

export interface SeedRow {
  id: string;
  title_en: string;
  title_hi: string | null;
  category: string | null;
  url: string | null;
  sort: number;
  data: unknown;
}

const row = (
  id: string,
  title_en: string,
  title_hi: string | null | undefined,
  category: string | null | undefined,
  url: string | null | undefined,
  sort: number,
  data: unknown
): SeedRow => ({
  id,
  title_en,
  title_hi: title_hi ?? null,
  category: category ?? null,
  url: url && /^https:\/\//.test(url) ? url : null,
  sort,
  data,
});

/** Collect every https URL in the datasets into an official-sources registry. */
function collectSources(): SeedRow[] {
  const seen = new Map<string, { label: string; category: string }>();
  const add = (url: string | undefined, label: string, category: string) => {
    if (!url || !/^https:\/\//.test(url)) return;
    if (!seen.has(url)) seen.set(url, { label, category });
  };
  for (const r of LAW_REFS) add(r.sourceUrl, r.sourceLabel, 'Law reference');
  for (const hc of HIGH_COURTS) add(hc.website, hc.nameEn, 'High Court');
  for (const l of SUPREME_COURT.links) add(l.url, `Supreme Court — ${l.label}`, 'Supreme Court');
  for (const f of COURT_FORUMS) add(f.website, f.nameEn, f.category);
  for (const q of JUDICIARY_QUICK_LINKS) add(q.url, q.en, 'e-Courts');
  for (const d of DEPARTMENT_DIRECTORY) add(d.website, d.ministryOrBody, 'Department');
  for (const p of OPEN_LEGAL_DATA_PORTALS) add(p.url, p.title, p.category);
  for (const c of CITIZEN_RIGHTS_CHARTER) for (const s of c.officialSources || []) add(s.url, s.label, 'Citizen rights');
  for (const c of DRAFT_COURTS) add(c.rulesUrl, `${c.nameEn} — rules`, 'Court rules');
  for (const s of STATE_REGISTRATION_INFO) add(s.portalUrl, s.portalLabel, 'Registration');
  for (const r of DRAFT_RESOURCES) for (const l of r.links) add(l.url, l.label, 'Drafting resource');
  return [...seen.entries()].map(([url, v], i) =>
    row(`src-${createHash('sha1').update(url).digest('hex').slice(0, 12)}`, v.label, null, v.category, url, i, { url, label: v.label })
  );
}

export function buildSeed() {
  const categoryHi = Object.fromEntries(DRAFT_CATEGORIES.map((c) => [c.id, c.hi]));
  const tables: Record<string, SeedRow[]> = {
    vidhi_statutes: ALL_STATUTES.map((s, i) => row(s.id, s.title, s.hindiTitle, s.category, null, i, s)),
    vidhi_provisions: ALL_PROVISIONS.map((p, i) =>
      row(p.id, `${p.sectionLabel} — ${p.title}`, p.hindiTitle ? `${p.hindiSectionLabel ?? p.sectionLabel} — ${p.hindiTitle}` : null, p.statuteId, null, i, p)
    ),
    vidhi_states: STATE_LAWS_EXPLORER.map((s, i) => row(s.stateCode, s.stateNameEn, s.stateNameHi, s.kind, null, i, s)),
    vidhi_high_courts: HIGH_COURTS.map((h, i) => row(h.id, h.nameEn, h.nameHi, 'High Court', h.website, i, h)),
    vidhi_court_forums: [
      row('sc', SUPREME_COURT.nameEn, SUPREME_COURT.nameHi, 'Supreme Court', SUPREME_COURT.links[0]?.url, 0, SUPREME_COURT),
      ...COURT_FORUMS.map((f, i) => row(f.id, f.nameEn, f.nameHi, f.category, f.website, i + 1, f)),
    ],
    vidhi_court_terms: COURT_TERMINOLOGY.map((t, i) =>
      row(`term-${t.term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`, t.term, t.hi, 'Terminology', null, i, t)
    ),
    vidhi_departments: DEPARTMENT_DIRECTORY.map((d, i) => row(d.id, d.ministryOrBody, d.hindiName, 'Department', d.website, i, d)),
    vidhi_rights_modules: CITIZEN_RIGHTS_MODULES.map((m, i) => row(m.id, m.en, m.hi, 'Module', null, i, m)),
    vidhi_rights_cards: CITIZEN_RIGHTS_CHARTER.map((c, i) =>
      row(c.id, c.titleEn, c.titleHi, (c.modules || []).join(','), c.officialSources?.[0]?.url, i, c)
    ),
    vidhi_portals: OPEN_LEGAL_DATA_PORTALS.map((p, i) => row(p.id, p.title, p.hindiTitle, p.category, p.url, i, p)),
    vidhi_law_refs: LAW_REFS.map((r, i) => row(r.key, `${r.act} — ${r.provision}: ${r.en}`, `${r.actHi} — ${r.hi}`, r.act, r.sourceUrl, i, r)),
    vidhi_draft_courts: DRAFT_COURTS.map((c, i) => row(c.id, c.nameEn, c.nameHi, c.group, c.rulesUrl, i, c)),
    vidhi_draft_templates: DRAFT_TEMPLATES.map((t, i) => row(t.id, t.en, t.hi, t.category, null, i, { ...t, categoryHi: categoryHi[t.category] })),
    vidhi_clauses: CLAUSE_LIBRARY.map((c, i) => row(c.id, c.titleEn, c.titleHi, c.group, null, i, c)),
    vidhi_registration_info: [
      ...STATE_REGISTRATION_INFO.map((s, i) => row(`reg-${s.code}`, s.state, s.stateHi, 'State registration', s.portalUrl, i, s)),
      ...DRAFT_RESOURCES.map((r, i) => row(r.id, r.titleEn, r.titleHi, 'Resource', r.links[0]?.url, 100 + i, r)),
    ],
    vidhi_sources: collectSources(),
  };
  for (const [name, rows] of Object.entries(tables)) {
    const ids = new Set(rows.map((r) => r.id));
    if (ids.size !== rows.length) throw new Error(`Duplicate ids in ${name}`);
  }
  return { schema: 'vidhi-seed/1', tables };
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const seed = buildSeed();
  const json = JSON.stringify(seed);
  const out = resolve(dirname(fileURLToPath(import.meta.url)), '../../supabase/seed/vidhi_seed.json');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, json + '\n');
  const sha = createHash('sha256').update(json + '\n').digest('hex');
  console.log(`wrote ${out} (${(json.length / 1024).toFixed(1)} KB) sha256=${sha}`);
  for (const [k, v] of Object.entries(seed.tables)) console.log(`  ${k}: ${v.length}`);
}
