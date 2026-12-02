import { describe, expect, it } from 'vitest';
import {
  ALL_CRIMINAL_MAPPINGS,
  ALL_PROVISIONS,
  ALL_SMART_STUDY_CHAPTERS,
  ALL_STATUTES,
  CATALOG_COUNTS,
  FLASHCARDS_DATA,
  LANDMARK_CASES,
  LEGAL_COMPARISONS,
  LEGAL_MAXIMS,
  MCQ_QUESTIONS,
  STATUTE_BY_ID,
  STATUTE_VERIFICATION,
} from '../data';
import {
  loadAllBareActs,
  loadConstitutionBareAct,
  loadGazetteIpcBnsMap,
  searchBareActs,
} from '../utils/lawSearch';
import { runLegalAiAssistant } from '../utils/legalAiEngine';
import { buildHashRoute, parseHashRoute } from '../utils/router';

describe('VidhiSanhita Statutory Data Integrity', () => {
  it('matches CATALOG_COUNTS with actual dataset lengths so initial-load counters stay 100% accurate', () => {
    expect(ALL_STATUTES.length).toBe(CATALOG_COUNTS.statutes);
    expect(ALL_PROVISIONS.length).toBe(CATALOG_COUNTS.provisions);
    expect(ALL_CRIMINAL_MAPPINGS.length).toBe(CATALOG_COUNTS.criminalMappings);
    expect(LANDMARK_CASES.length).toBe(CATALOG_COUNTS.landmarkCases);
    expect(LEGAL_COMPARISONS.length).toBe(CATALOG_COUNTS.comparisons);
    expect(LEGAL_MAXIMS.length).toBe(CATALOG_COUNTS.maxims);
    expect(FLASHCARDS_DATA.length).toBe(CATALOG_COUNTS.flashcards);
    expect(MCQ_QUESTIONS.length).toBe(CATALOG_COUNTS.mcqs);
    expect(ALL_SMART_STUDY_CHAPTERS.length).toBe(CATALOG_COUNTS.smartStudyChapters);
  });

  it('loads all 2,396 Bare-Act JSON units, 465 Constitution Articles, and 86 Gazette IPC->BNS mappings', async () => {
    const coi = await loadConstitutionBareAct();
    const allBare = await loadAllBareActs();
    const gazette = await loadGazetteIpcBnsMap();

    expect(coi.length).toBe(CATALOG_COUNTS.constitutionArticles);
    expect(allBare.length).toBe(CATALOG_COUNTS.bareActUnits);
    expect(gazette.length).toBe(CATALOG_COUNTS.gazetteIpcBnsMappings);
  });

  it('searches exact section & article numbers accurately via lawSearch.ts', async () => {
    const ipc420 = await searchBareActs('IPC 420', { limit: 3 });
    expect(ipc420[0].actCode).toBe('IPC');
    expect(ipc420[0].number).toBe('420');
    expect(ipc420[0].replacement).toContain('318');

    const art21 = await searchBareActs('Article 21', { limit: 3 });
    expect(art21[0].actCode).toBe('COI');
    expect(art21[0].number).toBe('21');

    const nia138 = await searchBareActs('NIA 138', { limit: 3 });
    expect(nia138[0].actCode).toBe('NIA');
    expect(nia138[0].number).toBe('138');
  });

  it('grounds Offline RAG Study Assistant on Bare-Act JSON for uncurated sections (zero hallucination)', async () => {
    const barePool = await loadAllBareActs();
    const res = runLegalAiAssistant({
      mode: 'explain-section',
      prompt: 'IPC 379',
      statuteFilter: 'all',
      lang: 'en',
      bareActPool: barePool,
    });
    expect(res.title).toContain('379');
    expect(res.sections[0].body.join(' ').toLowerCase()).toContain('theft');
  });

  it('ensures every statute has unique ID, bilingual title, and India Code verification URL', () => {
    const ids = new Set<string>();
    for (const st of ALL_STATUTES) {
      expect(ids.has(st.id)).toBe(false);
      ids.add(st.id);
      expect(st.title.length).toBeGreaterThan(3);
      expect(st.hindiTitle.length).toBeGreaterThan(2);
      const ver = STATUTE_VERIFICATION[st.id];
      expect(ver).toBeDefined();
      expect(ver.officialUrl).toMatch(/^https:\/\//);
    }
  });

  it('ensures every statutory provision has a unique ID, valid statuteId, and non-empty text', () => {
    const ids = new Set<string>();
    for (const prov of ALL_PROVISIONS) {
      expect(ids.has(prov.id)).toBe(false);
      ids.add(prov.id);
      expect(STATUTE_BY_ID[prov.statuteId]).toBeDefined();
      expect(prov.sectionLabel.trim().length).toBeGreaterThan(0);
      expect(prov.statutoryText.trim().length).toBeGreaterThan(20);
      expect(prov.simplifiedPoints.length).toBeGreaterThan(0);
    }
  });

  it('verifies core 2023 Criminal Sanhita mappings (FIR, Murder, Cheating, Electronic Evidence)', () => {
    const joined = ALL_CRIMINAL_MAPPINGS.map(
      (m) => `${m.oldAct} ${m.oldSection} -> ${m.newAct} ${m.newSection}`
    ).join('\n');
    expect(joined).toContain('154');
    expect(joined).toContain('173');
    expect(joined).toContain('302');
    expect(joined).toContain('103');
    expect(joined).toContain('65B');
    expect(joined).toContain('63');
  });

  it('ensures every MCQ question has valid options and in-bounds correctIndex', () => {
    const mcqIds = new Set<string>();
    for (const q of MCQ_QUESTIONS) {
      expect(mcqIds.has(q.id)).toBe(false);
      mcqIds.add(q.id);
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(10);
    }
  });
});

describe('VidhiSanhita Deep-Link Hash Router', () => {
  it('parses empty and root hashes to landing view', () => {
    expect(parseHashRoute('')).toEqual({
      view: 'landing',
      statute: 'all',
      provisionId: null,
    });
    expect(parseHashRoute('#/')).toEqual({
      view: 'landing',
      statute: 'all',
      provisionId: null,
    });
  });

  it('round-trips statute and provision deep links accurately', () => {
    const hash = buildHashRoute('reader', 'bnss', 'bnss-sec-173');
    expect(hash).toBe('#/reader/bnss/bnss-sec-173');
    expect(parseHashRoute(hash)).toEqual({
      view: 'reader',
      statute: 'bnss',
      provisionId: 'bnss-sec-173',
    });
  });

  it('round-trips Legal Draft Generator template routes (#/drafts/cheque138, #/drafts/rti)', () => {
    const hash = buildHashRoute('drafts', 'all', null, 'cheque138');
    expect(hash).toBe('#/drafts/cheque138');
    expect(parseHashRoute(hash)).toEqual({
      view: 'drafts',
      statute: 'all',
      provisionId: null,
      draftTemplate: 'cheque138',
    });
  });

  it('parses module routes and falls back safely on unknown routes', () => {
    expect(parseHashRoute('#/railway-parivahan').view).toBe('railway-parivahan');
    expect(parseHashRoute('#/does-not-exist').view).toBe('landing');
  });
});

describe('Adopted Reference Utilities (URL Safety, Query Bounds, Cue Normalization & Cache Workflow)', () => {
  it('enforces http/https/mailto protocol allowlist in isAllowedExternalUrl', async () => {
    const { isAllowedExternalUrl } = await import('../utils/pdfAdoptedHelpers');
    expect(isAllowedExternalUrl('https://www.indiacode.nic.in/')).toBe(true);
    expect(isAllowedExternalUrl('mailto:help@nalsa.gov.in')).toBe(true);
    expect(isAllowedExternalUrl('javascript:alert(1)')).toBe(false);
    expect(isAllowedExternalUrl('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isAllowedExternalUrl('not-a-valid-url')).toBe(false);
  });

  it('bounds search queries, normalizes follow-up cues, and dispatches quiz review events', async () => {
    const {
      normalizeSearchQuery,
      normalizeCueUserOptions,
      emitQuizReviewed,
      onQuizReviewed,
      runClearOfflineCache,
    } = await import('../utils/pdfAdoptedHelpers');
    expect(normalizeSearchQuery(`   ${'a'.repeat(550)}   `).length).toBe(400);
    expect(
      normalizeCueUserOptions(['  Article 21  ', 'Article 21', '', 'BNS 103', 'BNSS 173', 'NIA 138', 'Extra'])
    ).toEqual(['Article 21', 'BNS 103', 'BNSS 173', 'NIA 138']);
    expect(normalizeCueUserOptions(['OnlyOne'])).toBeUndefined();

    const received: Array<[string, number]> = [];
    const unsub = onQuizReviewed((id, pct) => received.push([id, pct]));
    emitQuizReviewed('bnss-quiz', 90);
    unsub();
    emitQuizReviewed('ignored', 50);
    expect(received).toEqual([['bnss-quiz', 90]]);

    const stepsCalled: string[] = [];
    await runClearOfflineCache({
      clearServiceWorkerCaches: async () => {
        stepsCalled.push('caches');
      },
      unregisterServiceWorkers: async () => {
        stepsCalled.push('sw');
      },
      clearSessionStorage: () => {
        stepsCalled.push('session');
      },
    });
    expect(stepsCalled).toEqual(['caches', 'sw', 'session']);
  });

  it('selects hi-IN and en-IN voices preferentially in pickPreferredLegalVoice', async () => {
    const { pickPreferredLegalVoice } = await import('../utils/browserSpeech');
    const mockVoices = [
      { lang: 'en-US', name: 'US Voice', voiceURI: 'us' },
      { lang: 'en-IN', name: 'Indian English', voiceURI: 'en-in' },
      { lang: 'hi-IN', name: 'Hindi India', voiceURI: 'hi-in' },
    ] as unknown as SpeechSynthesisVoice[];

    expect(pickPreferredLegalVoice(mockVoices, 'hi')?.lang).toBe('hi-IN');
    expect(pickPreferredLegalVoice(mockVoices, 'en')?.lang).toBe('en-IN');
  });
});

