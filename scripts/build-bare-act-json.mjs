import fs from 'node:fs';
import path from 'node:path';
import { IPC_BNS_CORRECTIONS, deriveUnitStatus } from './ipcBnsCorrections.mjs';

const RAW_DIR = '/tmp/raw_laws';
const OUT_DIR = path.resolve('src/data/bareActs');
fs.mkdirSync(OUT_DIR, { recursive: true });

function cleanText(str) {
  if (!str) return '';
  return String(str)
    .replace(/\r\n/g, '\n')
    .replace(/\t+/g, ' ')
    .replace(/[ ]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// 1. Official Gazette IPC -> BNS Mapping DB (MIT, LexTransition-AI)
const rawMapping = JSON.parse(
  fs.readFileSync(path.join(RAW_DIR, 'LexTransition-AI-main/mapping_db.json'), 'utf8')
);
const ipcToBnsMap = {};
const ipcToBnsList = [];
for (const [ipcSec, val] of Object.entries(rawMapping)) {
  if (ipcSec === '_metadata' || !val || typeof val !== 'object') continue;
  const fix = IPC_BNS_CORRECTIONS[String(ipcSec).toUpperCase()];
  if (fix) {
    val.bns_section = fix[0];
    val.notes = fix[1];
  }
  const bnsSec = String(val.bns_section || '').replace(/^BNS\s+/i, '').trim();
  ipcToBnsMap[String(ipcSec).toUpperCase()] = {
    bnsSection: bnsSec,
    category: val.category || 'Penal Provision',
    notes: cleanText(val.notes || ''),
  };
  ipcToBnsList.push({
    oldAct: 'IPC 1860',
    oldSection: `Sec. ${ipcSec}`,
    newAct: 'BNS 2023',
    newSection: bnsSec ? `Sec. ${bnsSec}` : 'Omitted / Merged',
    category: val.category || 'Penal Provision',
    notes: cleanText(val.notes || ''),
  });
}

// Core CrPC -> BNSS & IEA -> BSA quick cross-reference map
const crpcToBnssMap = {
  '41': '35',
  '41A': '35(3)',
  '41D': '38',
  '50': '47',
  '57': '58',
  '125': '144',
  '144': '163',
  '154': '173 (Zero FIR & e-FIR)',
  '156': '175',
  '161': '180',
  '164': '183',
  '167': '187',
  '173': '193',
  '190': '210',
  '197': '218',
  '200': '223',
  '227': '250',
  '239': '262',
  '313': '351',
  '320': '359',
  '357A': '396',
  '374': '415',
  '428': '468',
  '436': '478',
  '437': '480',
  '438': '482 (Anticipatory Bail)',
  '439': '483',
  '468': '514',
  '482': '528 (Inherent Powers of High Court)',
};

const ieaToBsaMap = {
  '3': '2(1)',
  '8': '6',
  '9': '7',
  '11': '9',
  '17': '15',
  '24': '22',
  '25': '23(1)',
  '26': '23(2)',
  '27': '23(2) Proviso',
  '32': '26 (Dying Declaration)',
  '45': '39 (Expert Opinion)',
  '59': '54',
  '60': '55',
  '62': '57 (Primary Evidence incl. Electronic)',
  '63': '58',
  '65A': '62',
  '65B': '63 (Electronic Record Certificate)',
  '101': '104',
  '106': '109',
  '113A': '117',
  '113B': '118',
  '114A': '120',
  '115': '121 (Estoppel)',
};

// 2. Constitution of India (465 Articles)
const rawCoi = JSON.parse(
  fs.readFileSync(
    path.join(RAW_DIR, 'constitution-of-india-main/constitution_of_india.json'),
    'utf8'
  )
);
const constitutionArticles = rawCoi.map((item) => {
  const artNum = String(item.article);
  return {
    id: `coi-art-${artNum.toLowerCase()}`,
    actCode: 'COI',
    actName: 'Constitution of India, 1950',
    statuteId: 'constitution',
    unitType: artNum === '0' ? 'Preamble' : 'Article',
    number: artNum,
    label: artNum === '0' ? 'Preamble' : `Article ${artNum}`,
    title: cleanText(item.title),
    text: cleanText(item.description),
    status: deriveUnitStatus(`coi-art-${artNum.toLowerCase()}`, cleanText(item.description), 'In Force'),
  };
});

// 3. Helper for standard bare acts
function normalizeAct(rawArr, meta) {
  const out = [];
  const seen = new Set();
  for (const row of rawArr) {
    const secRaw = row.Section ?? row.section;
    if (secRaw === undefined || secRaw === null || String(secRaw).trim() === '') continue;
    const secStr = String(secRaw).trim();
    const id = `${meta.actCode.toLowerCase()}-sec-${secStr.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    if (seen.has(id)) continue;
    seen.add(id);

    const title = cleanText(row.section_title ?? row.title ?? `Section ${secStr}`);
    const text = cleanText(row.section_desc ?? row.description ?? '');
    if (!title && !text) continue;

    let replacement = undefined;
    if (meta.actCode === 'IPC') {
      const m = ipcToBnsMap[secStr.toUpperCase()];
      if (m) {
        replacement = m.bnsSection ? `BNS 2023 Sec. ${m.bnsSection} (${m.notes})` : `BNS 2023: ${m.notes}`;
      }
    } else if (meta.actCode === 'CRPC') {
      const m = crpcToBnssMap[secStr.toUpperCase()];
      if (m) replacement = `BNSS 2023 Sec. ${m}`;
    } else if (meta.actCode === 'IEA') {
      const m = ieaToBsaMap[secStr.toUpperCase()];
      if (m) replacement = `BSA 2023 Sec. ${m}`;
    }

    out.push({
      id,
      actCode: meta.actCode,
      actName: meta.actName,
      statuteId: meta.statuteId,
      unitType: 'Section',
      number: secStr,
      label: `${meta.shortPrefix} Sec. ${secStr}`,
      chapter: row.chapter ? `Chapter ${row.chapter}${row.chapter_title ? ` — ${cleanText(row.chapter_title)}` : ''}` : undefined,
      title,
      text,
      status: meta.status === 'In Force' ? deriveUnitStatus(id, text, meta.status) : meta.status,
      replacement,
    });
  }
  return out;
}

const ipcSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/ipc.json'), 'utf8')),
  {
    actCode: 'IPC',
    shortPrefix: 'IPC',
    actName: 'Indian Penal Code, 1860 (Replaced by BNS 2023 w.e.f. 1 July 2024)',
    statuteId: 'bns',
    status: 'Replaced by BNS 2023 (1 July 2024)',
  }
);

const crpcSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/crpc.json'), 'utf8')),
  {
    actCode: 'CRPC',
    shortPrefix: 'CrPC',
    actName: 'Code of Criminal Procedure, 1973 (Replaced by BNSS 2023 w.e.f. 1 July 2024)',
    statuteId: 'bnss',
    status: 'Replaced by BNSS 2023 (1 July 2024)',
  }
);

const ieaSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/iea.json'), 'utf8')),
  {
    actCode: 'IEA',
    shortPrefix: 'IEA',
    actName: 'Indian Evidence Act, 1872 (Replaced by BSA 2023 w.e.f. 1 July 2024)',
    statuteId: 'bsa',
    status: 'Replaced by BSA 2023 (1 July 2024)',
  }
);

const cpcSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/cpc.json'), 'utf8')),
  {
    actCode: 'CPC',
    shortPrefix: 'CPC',
    actName: 'Code of Civil Procedure, 1908',
    statuteId: 'admin-gov',
    status: 'In Force',
  }
);

const mvaSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/MVA.json'), 'utf8')),
  {
    actCode: 'MVA',
    shortPrefix: 'MVA',
    actName: 'Motor Vehicles Act, 1988 (with 2019 Amendments)',
    statuteId: 'parivahan',
    status: 'In Force',
  }
);

const niaSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/nia.json'), 'utf8')),
  {
    actCode: 'NIA',
    shortPrefix: 'NI Act',
    actName: 'Negotiable Instruments Act, 1881',
    statuteId: 'nia',
    status: 'In Force',
  }
);

const idaSections = normalizeAct(
  JSON.parse(fs.readFileSync(path.join(RAW_DIR, 'Indian-Law-Penal-Code-Json-main/ida.json'), 'utf8')),
  {
    actCode: 'IDA',
    shortPrefix: 'Divorce Act',
    actName: 'Indian Divorce Act, 1869',
    statuteId: 'family',
    status: 'In Force',
  }
);

const penalAndProcedural = [...ipcSections, ...crpcSections, ...ieaSections];
const civilAndSectoral = [...cpcSections, ...mvaSections, ...niaSections, ...idaSections];

fs.writeFileSync(
  path.join(OUT_DIR, 'constitution.json'),
  JSON.stringify(constitutionArticles),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'penalAndProcedural.json'),
  JSON.stringify(penalAndProcedural),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'civilAndSectoral.json'),
  JSON.stringify(civilAndSectoral),
  'utf8'
);
fs.writeFileSync(
  path.join(OUT_DIR, 'ipcToBnsGazette.json'),
  JSON.stringify(ipcToBnsList, null, 2),
  'utf8'
);

console.log({
  constitutionArticles: constitutionArticles.length,
  penalAndProcedural: penalAndProcedural.length,
  civilAndSectoral: civilAndSectoral.length,
  totalBareActUnits:
    constitutionArticles.length + penalAndProcedural.length + civilAndSectoral.length,
  ipcToBnsGazetteMappings: ipcToBnsList.length,
});
