import { describe, expect, it } from 'vitest';
import { LAW_REFS, LAW_REF_BY_KEY } from '../data/draftStudio/lawRefs';
import { CLAUSE_BY_ID, CLAUSE_LIBRARY } from '../data/draftStudio/clauses';
import { DRAFT_COURTS, DRAFT_COURT_BY_ID } from '../data/draftStudio/courts';
import { DRAFT_CATEGORIES, DRAFT_STATES, DRAFT_TEMPLATES, DRAFT_TEMPLATE_BY_ID } from '../data/draftStudio/templates';
import { STATE_REGISTRATION_INFO } from '../data/draftStudio/registrationInfo';
import { RELATED_APPS, VIDHI_DRAFT_LINKS } from '../data/relatedApps';
import { autoNumber, composeBilingual, composeDraft, defaultValues, fieldsForTemplate, parseDraftText, PLACEHOLDER } from '../utils/draftComposer';
import { reviewDraft } from '../utils/draftVerifier';
import { buildValuesFromAssistant, extractFacts, suggestTemplates, summarizeDraft } from '../utils/draftAssistant';
import { buildDocxDocumentXml, buildZip, crc32, diffLines, DEFAULT_PAGE_SETTINGS } from '../utils/draftExport';

describe('VidhiDraft data integrity', () => {
  it('law references have unique keys and official https sources', () => {
    const keys = new Set<string>();
    for (const r of LAW_REFS) {
      expect(keys.has(r.key), `duplicate law key ${r.key}`).toBe(false);
      keys.add(r.key);
      expect(r.sourceUrl.startsWith('https://'), r.key).toBe(true);
      expect(r.sourceLabel.length).toBeGreaterThan(2);
      expect(r.en.length).toBeGreaterThan(5);
      expect(r.hi.length).toBeGreaterThan(3);
    }
    expect(LAW_REFS.length).toBeGreaterThanOrEqual(100);
  });

  it('every template references only existing law keys, clauses and courts', () => {
    const ids = new Set<string>();
    for (const t of DRAFT_TEMPLATES) {
      expect(ids.has(t.id), `duplicate template ${t.id}`).toBe(false);
      ids.add(t.id);
      for (const k of t.laws) expect(LAW_REF_BY_KEY[k], `${t.id} → law ${k}`).toBeDefined();
      for (const c of t.clauses ?? []) expect(CLAUSE_BY_ID[c], `${t.id} → clause ${c}`).toBeDefined();
      for (const c of t.courts ?? []) expect(DRAFT_COURT_BY_ID[c], `${t.id} → court ${c}`).toBeDefined();
      if (t.kind === 'agreement') expect((t.clauses ?? []).length, `${t.id} has clauses`).toBeGreaterThan(0);
      if (t.kind === 'notice' && t.id !== 'reply-to-notice') expect(t.replyDays, `${t.id} has reply period`).toBeGreaterThan(0);
    }
    expect(DRAFT_TEMPLATE_BY_ID['cheque-bounce-notice']).toBeDefined();
  });

  it('meets the dashboard category targets', () => {
    const count = (c: string) => DRAFT_TEMPLATES.filter((t) => t.category === c).length;
    expect(DRAFT_CATEGORIES).toHaveLength(7);
    expect(count('court')).toBeGreaterThanOrEqual(25);
    expect(count('notice')).toBeGreaterThanOrEqual(15);
    expect(count('business')).toBeGreaterThanOrEqual(20);
    expect(count('property')).toBeGreaterThanOrEqual(15);
    expect(count('government')).toBeGreaterThanOrEqual(20);
    expect(count('tax')).toBeGreaterThanOrEqual(15);
    expect(DRAFT_TEMPLATES.filter((t) => t.state === 'UP').length).toBeGreaterThanOrEqual(9);
  });

  it('other-state templates exist, use valid state codes and official https portals', () => {
    const codes = new Set(DRAFT_STATES.map((s) => s.code));
    expect(DRAFT_STATES[0].code).toBe('UP');
    const stateTemplates = DRAFT_TEMPLATES.filter((t) => t.state);
    for (const t of stateTemplates) {
      expect(codes.has(t.state!), `${t.id} state ${t.state}`).toBe(true);
      if (t.portal || t.state !== 'UP') expect(t.portal?.url.startsWith('https://'), `${t.id} portal`).toBe(true);
      expect(t.officer?.[0].length, t.id).toBeGreaterThan(5);
      expect(t.officer?.[1].length, t.id).toBeGreaterThan(5);
      for (const k of t.laws) expect(LAW_REF_BY_KEY[k], `${t.id} → ${k}`).toBeDefined();
    }
    for (const code of ['BR', 'MP', 'RJ', 'MH', 'DL'] as const) {
      const list = stateTemplates.filter((t) => t.state === code);
      expect(list.length, code).toBeGreaterThanOrEqual(2);
      // Each state must have both a RERA complaint and a public-grievance template.
      expect(list.some((t) => t.id === `${code.toLowerCase()}-rera-complaint`), code).toBe(true);
      expect(list.some((t) => t.id === `${code.toLowerCase()}-public-grievance`), code).toBe(true);
    }
    // Other-state drafts compose without unresolved {{tokens}} in both languages.
    for (const t of stateTemplates.filter((x) => x.state !== 'UP')) {
      for (const lang of ['en', 'hi'] as const) {
        const text = composeDraft(t, defaultValues(t, lang), { lang });
        expect(text, `${t.id} ${lang}`).not.toMatch(/\{\{/);
      }
    }
  });

  it('sister-app cross links use https and point at the right hosts', () => {
    expect(RELATED_APPS.length).toBeGreaterThan(0);
    for (const a of RELATED_APPS) {
      expect(a.primaryUrl).toMatch(/^https:\/\/[a-z0-9-]+\.vercel\.app\/$/);
      expect(a.mirrorUrl).toMatch(/^https:\/\/abhishekagrahari307-max\.github\.io\/[A-Za-z0-9-]+\/$/);
    }
    expect(VIDHI_DRAFT_LINKS.primaryUrl.endsWith('/#/draft-studio')).toBe(true);
    expect(VIDHI_DRAFT_LINKS.mirrorUrl).toBe('https://abhishekagrahari307-max.github.io/Laws/#/draft-studio');
  });

  it('courts, clauses and state registration info are well-formed', () => {
    expect(DRAFT_COURT_BY_ID.sc).toBeDefined();
    expect(DRAFT_COURT_BY_ID['hc-allahabad']).toBeDefined();
    expect(DRAFT_COURT_BY_ID['hc-delhi']).toBeDefined();
    for (const c of DRAFT_COURTS) {
      expect(c.rulesUrl.startsWith('https://'), c.id).toBe(true);
      expect(c.filingNotesEn.length).toBe(c.filingNotesHi.length);
    }
    expect(new Set(CLAUSE_LIBRARY.map((c) => c.id)).size).toBe(CLAUSE_LIBRARY.length);
    expect(STATE_REGISTRATION_INFO[0].code).toBe('UP');
    for (const s of STATE_REGISTRATION_INFO) expect(s.portalUrl.startsWith('https://')).toBe(true);
  });
});

describe('VidhiDraft composer', () => {
  it('composes every template in Hindi and English without leftover placeholders', () => {
    for (const t of DRAFT_TEMPLATES) {
      for (const lang of ['en', 'hi'] as const) {
        const text = composeDraft(t, defaultValues(t, lang), { lang });
        expect(text, `${t.id}/${lang}`).not.toMatch(/\{\{|undefined|NaN/);
        expect(parseDraftText(text).some((b) => b.type === 'title' || b.type === 'heading'), `${t.id} has heading`).toBe(true);
      }
    }
  });

  it('only cites provisions from the template’s verified list, with sources', () => {
    const t = DRAFT_TEMPLATE_BY_ID['cheque-bounce-notice'];
    const text = composeDraft(t, {}, { lang: 'en' });
    expect(text).toContain('Section 138');
    expect(text).toContain('indiacode.nic.in');
    expect(text).toContain('within 15 days');
    expect(text).toContain(PLACEHOLDER);
  });

  it('builds the 7-part notice structure from user values', () => {
    const t = DRAFT_TEMPLATE_BY_ID['payment-demand'];
    const text = composeDraft(
      t,
      { senderName: 'Ramesh Kumar', senderAddress: 'Lucknow', recipientName: 'Suresh Verma', recipientAddress: 'Kanpur', subject: 'Unpaid invoice', facts: 'Goods supplied on 01-10-2026', amount: '125000', place: 'Lucknow', date: '2026-12-02' },
      { lang: 'en' }
    );
    for (const part of ['LEGAL NOTICE', 'Ramesh Kumar', 'Suresh Verma', '## Facts', '## Relevant Legal Provisions', '## Demand', 'Time Limit', 'Date: 02-12-2026', '(Signature)']) {
      expect(text, part).toContain(part);
    }
    expect(text).toContain('1,25,000');
  });

  it('adds the court heading and verification for pleadings', () => {
    const t = DRAFT_TEMPLATE_BY_ID['writ-petition'];
    const text = composeDraft(t, { petitionerName: 'A', respondentName: 'State of UP' }, { lang: 'en', courtId: 'hc-allahabad' });
    expect(text).toMatch(/HIGH COURT/i);
    expect(text).toContain('## Verification');
    expect(text).toContain('VERSUS');
  });

  it('bilingual output contains Hindi then English separated by a page break', () => {
    const t = DRAFT_TEMPLATE_BY_ID['rti-application'];
    const text = composeBilingual(t, {}, {});
    const idx = text.indexOf('\n---\n');
    expect(idx).toBeGreaterThan(0);
    expect(text.slice(0, idx)).toMatch(/[\u0900-\u097F]/);
    expect(text.slice(idx)).toContain('Subject');
  });

  it('required fields exist for every template', () => {
    for (const t of DRAFT_TEMPLATES) {
      const f = fieldsForTemplate(t);
      expect(new Set(f.map((x) => x.id)).size, `${t.id} unique field ids`).toBe(f.length);
      expect(f.some((x) => x.id === 'date')).toBe(true);
    }
  });

  it('auto-numbers paragraphs and restarts after headings', () => {
    expect(autoNumber('## A\n5. x\n9. y\n## B\n3. z')).toBe('## A\n1. x\n2. y\n## B\n1. z');
  });
});

describe('VidhiDraft verifier & assistant', () => {
  it('flags unknown sections, repealed codes and missing info', () => {
    const r = reviewDraft('# NOTICE\nUnder Section 999 of IPC you must pay.\n1. That [__________].');
    const sec = r.issues.find((i) => i.category === 'section');
    expect(sec?.en).toContain('Section 999');
    expect(r.issues.some((i) => i.category === 'law' && /BNS/.test(i.en))).toBe(true);
    expect(r.issues.some((i) => i.category === 'missing' && i.severity === 'error')).toBe(true);
    expect(r.score).toBeLessThan(80);
  });

  it('recognises verified sections and numbering gaps', () => {
    const r = reviewDraft('# X\n1. Section 138 of the NI Act.\n3. Next.\nDate: 01-01-2026\nPlace: Lucknow\n> (Signature)');
    expect(r.sectionRefsFound.find((s) => s.raw.includes('138'))?.verified).toBe(true);
    expect(r.issues.some((i) => i.category === 'formatting' && /numbering/i.test(i.en))).toBe(true);
  });

  it('suggests templates from Hinglish and extracts amounts / dates', () => {
    expect(suggestTemplates('mera cheque bounce ho gaya')[0]?.template.id).toBe('cheque-bounce-notice');
    expect(suggestTemplates('kirayedar kiraya nahi de raha').map((s) => s.template.id)).toContain('rent-default-notice');
    const f = extractFacts('Rs. 2 lakh diye the 05/03/2026 ko, phone 9876543210');
    expect(f.amounts).toContain(200000);
    expect(f.dates).toContain('2026-03-05');
    expect(f.phones).toContain('9876543210');
  });

  it('assistant maps inputs without inventing values', () => {
    const t = DRAFT_TEMPLATE_BY_ID['legal-notice'];
    const v = buildValuesFromAssistant({ template: t, subject: 'S', partyA: 'A', partyAAddress: 'X', partyB: 'B', partyBAddress: 'Y', payment: '', keyDates: '', description: 'One. Two.' });
    expect(v.senderName).toBe('A');
    expect(v.recipientName).toBe('B');
    expect(v.facts).toBe('One.\nTwo.');
    expect(v.amount).toBeUndefined();
    const s = summarizeDraft(composeDraft(t, v, { lang: 'en' }));
    expect(s.parties).toContain('A');
  });
});

describe('VidhiDraft export', () => {
  it('crc32 matches the reference value', () => {
    expect(crc32(new TextEncoder().encode('123456789'))).toBe(0xcbf43926);
  });

  it('builds a valid zip container and docx xml', () => {
    const zip = buildZip([{ name: 'a.txt', data: new TextEncoder().encode('hello') }]);
    expect(new DataView(zip.buffer).getUint32(0, true)).toBe(0x04034b50);
    expect(new DataView(zip.buffer).getUint32(zip.length - 22, true)).toBe(0x06054b50);
    const xml = buildDocxDocumentXml('# T & <C>\n1. Para\n---\n> Sign', DEFAULT_PAGE_SETTINGS);
    expect(xml).toContain('T &amp; &lt;C&gt;');
    expect(xml).toContain('w:type="page"');
    expect(xml).toContain('<w:jc w:val="right"/>');
  });

  it('diffs versions line by line', () => {
    const d = diffLines('a\nb\nc', 'a\nx\nc');
    expect(d.filter((x) => x.type === 'del').map((x) => x.text)).toEqual(['b']);
    expect(d.filter((x) => x.type === 'add').map((x) => x.text)).toEqual(['x']);
  });
});
