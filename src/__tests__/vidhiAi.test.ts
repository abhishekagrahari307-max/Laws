import { beforeAll, describe, expect, it } from 'vitest';
import type { BareActUnit } from '../types/legal';
import { ALL_PROVISIONS, ALL_CRIMINAL_MAPPINGS } from '../data';
import {
  LEGAL_INTENTS,
  OTHER_ACTS,
  detectLegalIntents,
  parseLegalReference,
} from '../utils/aiQueryIntent';
import { loadAllBareActs, loadGazetteIpcBnsMap, searchBareActsSync } from '../utils/lawSearch';
import { runLegalAiAssistant } from '../utils/legalAiEngine';

let pool: BareActUnit[] = [];
beforeAll(async () => {
  pool = await loadAllBareActs();
});

function ask(prompt: string, lang: 'en' | 'hi' | 'bilingual' = 'en') {
  return runLegalAiAssistant({ mode: 'ask', prompt, statuteFilter: 'all', lang, bareActPool: pool });
}

function allText(res: ReturnType<typeof ask>): string {
  return [res.title, ...res.sections.flatMap((s) => [s.heading, ...s.body])].join('\n');
}

describe('VidhiAI query understanding', () => {
  it('reads explicit references in English, Hinglish and Hindi', () => {
    expect(parseLegalReference('IPC 420')).toMatchObject({ number: '420', act: 'IPC' });
    expect(parseLegalReference('dhara 302 kya hai')).toMatchObject({ number: '302', act: null, kind: 'section' });
    expect(parseLegalReference('धारा 420')).toMatchObject({ number: '420', kind: 'section' });
    expect(parseLegalReference('अनुच्छेद 21')).toMatchObject({ number: '21', act: 'COI', kind: 'article' });
    expect(parseLegalReference('BNSS Section 173')).toMatchObject({ number: '173', newCode: 'BNSS' });
    expect(parseLegalReference('u/s 498A IPC')).toMatchObject({ number: '498a', act: 'IPC' });
    expect(parseLegalReference('Sec 6 HSA')?.otherAct?.name).toContain('Hindu Succession');
  });

  it('does not treat a number inside a sentence as a section', () => {
    expect(parseLegalReference('Train delayed 4 hours refund rule?')).toBeNull();
  });

  it('every intent / other-act points only at provisions and mappings that exist', () => {
    const provIds = new Set(ALL_PROVISIONS.map((p) => p.id));
    const mapIds = new Set(ALL_CRIMINAL_MAPPINGS.map((m) => m.id));
    for (const intent of LEGAL_INTENTS) {
      expect(intent.provisionIds.length).toBeGreaterThan(0);
      for (const id of intent.provisionIds) expect(provIds.has(id), `${intent.id} → ${id}`).toBe(true);
      for (const id of intent.mappingIds || []) expect(mapIds.has(id), `${intent.id} → ${id}`).toBe(true);
      for (const b of intent.bare || []) {
        const hit = pool.find((u) => u.actCode === b.act && u.number.toLowerCase() === b.number.toLowerCase());
        expect(hit, `${intent.id} → ${b.act} ${b.number}`).toBeDefined();
      }
    }
    for (const act of OTHER_ACTS) {
      for (const id of act.provisionIds) expect(provIds.has(id), `${act.name} → ${id}`).toBe(true);
    }
  });

  it('prefers the specific topic over a generic word', () => {
    expect(detectLegalIntents('online fraud')[0].intent.id).toBe('cyber');
    expect(detectLegalIntents('UPI fraud ho gaya')[0].intent.id).toBe('upi-refund');
    expect(detectLegalIntents('hatya ka prayas')[0].intent.id).toBe('attempt-murder');
    expect(detectLegalIntents('dahej hatya')[0].intent.id).toBe('dowry-death');
  });
});

describe('VidhiAI answers (regression: irrelevant matches)', () => {
  it('punishment for cheating → IPC 420 / BNS 318(4), not BNS Sec. 4', () => {
    const res = ask('What is the punishment for cheating');
    expect(res.title).toContain('420');
    expect(res.title).toContain('318(4)');
    expect(res.title).not.toMatch(/Section 4\b/);
  });

  it('cheque bounce → NI Act Sec. 138, not Sec. 6', () => {
    const res = ask('cheque bounce');
    expect(res.title).toContain('138');
  });

  it('dhara 302 → IPC 302 → BNS 103(1), not Article 302', () => {
    const res = ask('dhara 302 kya hai');
    expect(res.title).toContain('IPC Sec. 302');
    expect(res.title).toContain('103(1)');
    expect(res.title).not.toContain('Article');
  });

  it('a bare famous number still finds the Constitution article (21) and IPC section (302)', () => {
    expect(ask('21').title).toContain('Article 21');
    expect(ask('302').title).toContain('IPC Sec. 302');
  });

  it('Article 302 is answered from the Constitution when the user says article', () => {
    expect(ask('Article 302').title).toContain('Article 302');
  });

  it('divorce / talaq → Hindu Marriage Act card, not Divorce Act bar to divorce a mensa et toro', () => {
    for (const q of ['divorce kaise le', 'talaq']) {
      const res = ask(q);
      expect(res.title).toContain('HMA');
      expect(allText(res)).not.toContain('mensa et toro');
    }
  });

  it('gibberish gets an honest "no confident match", not Article 1', () => {
    const res = ask('xyzabc random');
    expect(res.title).toMatch(/No confident match/);
    expect(res.title).not.toContain('Article 1');
    expect(ask('xyzabc random', 'hi').title).toContain('सटीक प्रावधान नहीं मिला');
  });

  it('empty prompt asks the user to type instead of answering', () => {
    expect(ask('   ').title).toMatch(/No confident match/);
  });

  it('BNS / BNSS / BSA numbers resolve through the official cross-reference', () => {
    expect(ask('BNS 318').title).toContain('BNS 318');
    expect(ask('BNSS 482').title).toContain('BNSS 482');
    expect(ask('BSA 63').title).toContain('BSA 63');
    expect(ask('BNS 999').title).toMatch(/No confident match/);
  });

  it('famous CrPC numbers ("section 144") go to CrPC → BNSS, not IPC', () => {
    const res = ask('section 144');
    expect(res.title).toContain('CrPC Sec. 144');
    expect(res.title).toContain('BNSS 2023 Sec. 163');
  });

  it('acts outside the bare library never fall through to the IPC section with the same number', () => {
    expect(ask('Daughters ancestral property share Sec 6 HSA').title).toContain('Hindu Succession Act');
    expect(ask('Section 124A Railways Act Untoward Incident').title).toContain('Railways Act');
    expect(ask('SARFAESI 13').title).not.toContain('IPC');
    expect(ask('Section 9 HMA').title).not.toContain('IPC');
  });

  it('Hinglish topics are understood', () => {
    expect(ask('zamanat kaise milegi').title).toContain('BNSS 2023 Sec. 482');
    expect(ask('murder ki saza').title).toContain('103(1)');
    expect(ask('Train delayed 4 hours refund rule?').badges[0]).toContain('Railway');
  });

  it('shows the repeal status and new section for old-code questions (Hindi too)', () => {
    const text = allText(ask('IPC 379', 'hi'));
    expect(text).toContain('303(2)');
    expect(text).toContain('निरस्त');
  });

  it('dictionary concepts answer from the legal dictionary', () => {
    expect(ask('what is mens rea').title).toContain('Mens Rea');
  });
});

describe('IPC → BNS cross-reference accuracy (NCRB / BPR&D correspondence)', () => {
  const expected: Record<string, string> = {
    '107': '45',
    '120B': '61(2)',
    '147': '191(2)',
    '153A': '196',
    '302': '103(1)',
    '323': '115(2)',
    '324': '118(1)',
    '325': '117(2)',
    '326': '118(2)',
    '366': '87',
    '379': '303(2)',
    '380': '305',
    '392': '309(4)',
    '406': '316(2)',
    '409': '316(5)',
    '420': '318(4)',
    '467': '338',
    '468': '336(3)',
    '471': '340(2)',
    '498A': '85',
    '500': '356(2)',
  };

  it('quick-reference table carries the corrected BNS numbers', async () => {
    const table = await loadGazetteIpcBnsMap();
    for (const [ipc, bns] of Object.entries(expected)) {
      const row = table.find((r) => r.oldSection === `Sec. ${ipc}`);
      expect(row, `IPC ${ipc}`).toBeDefined();
      expect(row!.newSection, `IPC ${ipc}`).toBe(`Sec. ${bns}`);
    }
  });

  it('bare-act units carry the same replacement', () => {
    for (const [ipc, bns] of Object.entries(expected)) {
      const unit = pool.find((u) => u.actCode === 'IPC' && u.number === ipc);
      expect(unit?.replacement, `IPC ${ipc}`).toMatch(new RegExp(`^BNS 2023 Sec\\. ${bns.replace(/[()]/g, '\\$&')}`));
    }
  });

  it('repealed / inoperative bare-act units are never labelled "In Force"', () => {
    const repealedText = pool.filter((u) => /^\s*(?:\d+\[)*\s*(?:\[[^\]]*\]\.?\s*)?(Rep\.|Omitted)\s+by\b/i.test(u.text));
    expect(repealedText.length).toBeGreaterThan(5);
    for (const u of repealedText) expect(u.status, u.id).not.toBe('In Force');
    expect(pool.find((u) => u.id === 'coi-art-370')?.status).toMatch(/Inoperative/);
  });

  it('section search is act-aware ("section 302" never returns Article 302 first)', () => {
    expect(searchBareActsSync(pool, 'section 302', { limit: 1 })[0].actCode).toBe('IPC');
    expect(searchBareActsSync(pool, 'BNS 318', { limit: 1 })[0].replacement).toMatch(/^BNS 2023 Sec\. 318/);
  });
});
