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

  it('parses module routes and falls back safely on unknown routes', () => {
    expect(parseHashRoute('#/railway-parivahan').view).toBe('railway-parivahan');
    expect(parseHashRoute('#/does-not-exist').view).toBe('landing');
  });
});
