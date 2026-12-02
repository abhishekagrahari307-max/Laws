import { describe, expect, it } from 'vitest';
import {
  ALL_PROVISIONS,
  ALL_STATUTES,
  CARD_NODE_LINKS,
  FLASHCARDS_DATA,
  INFOGRAPHIC_BY_STATUTE,
  TOPIC_INFOGRAPHICS,
  TOTAL_INFOGRAPHIC_NODES,
  extractSectionTokens,
  getHighlightedNodeIdsForCard,
} from '../data';
import { wrapSvgText } from '../components/InteractiveFlashcardInfographic';

describe('Flashcard Interactive Infographics — all 21 topics', () => {
  it('gives every one of the 21 statutes at least one flashcard', () => {
    const missing = ALL_STATUTES.filter((s) => !FLASHCARDS_DATA.some((c) => c.statuteId === s.id)).map((s) => s.id);
    expect(missing).toEqual([]);
  });

  it('has exactly one infographic blueprint per statute, in catalog order', () => {
    expect(TOPIC_INFOGRAPHICS.length).toBe(ALL_STATUTES.length);
    expect(TOPIC_INFOGRAPHICS.map((t) => t.statuteId)).toEqual(ALL_STATUTES.map((s) => s.id));
    for (const s of ALL_STATUTES) {
      expect(INFOGRAPHIC_BY_STATUTE[s.id], s.id).toBeDefined();
    }
  });

  it('gives every topic 6 bilingual point nodes with section badges, tricks and valid reader deep-links', () => {
    const provisionById = new Map(ALL_PROVISIONS.map((p) => [p.id, p]));
    const nodeIds = new Set<string>();
    for (const topic of TOPIC_INFOGRAPHICS) {
      expect(topic.nodes.length, topic.statuteId).toBe(6);
      expect(topic.keySections.length).toBeGreaterThanOrEqual(5);
      expect(topic.color).toMatch(/^#[0-9a-f]{6}$/i);
      for (const node of topic.nodes) {
        expect(nodeIds.has(node.id), `duplicate ${node.id}`).toBe(false);
        nodeIds.add(node.id);
        for (const field of ['section', 'hiSection', 'title', 'hiTitle', 'point', 'hiPoint', 'trick'] as const) {
          expect(node[field].trim().length, `${node.id}.${field}`).toBeGreaterThan(0);
        }
        expect(/[\u0900-\u097F]/.test(node.hiPoint), `${node.id} Hindi point`).toBe(true);
        const provision = provisionById.get(node.provisionId);
        expect(provision, `${node.id} → ${node.provisionId}`).toBeDefined();
        expect(provision?.statuteId).toBe(topic.statuteId);
      }
    }
    expect(TOTAL_INFOGRAPHIC_NODES).toBe(126);
  });

  it('highlights at least one infographic node for every flashcard, matching section numbers', () => {
    for (const card of FLASHCARDS_DATA) {
      const ids = getHighlightedNodeIdsForCard(card);
      expect(ids.length, card.id).toBeGreaterThan(0);
      const topicNodeIds = INFOGRAPHIC_BY_STATUTE[card.statuteId]!.nodes.map((n) => n.id);
      ids.forEach((id) => expect(topicNodeIds).toContain(id));
    }
    const bnss187 = FLASHCARDS_DATA.find((c) => c.id === 'fc-bnss-3')!;
    expect(getHighlightedNodeIdsForCard(bnss187)).toContain('bnss-n4');
    expect(extractSectionTokens('Sec. 176(3) & Art. 21A')).toEqual(['176', '21A']);
  });

  it('curates a card → node link for every flashcard pointing at its own topic', () => {
    for (const card of FLASHCARDS_DATA) {
      const links = CARD_NODE_LINKS[card.id];
      expect(links, card.id).toBeDefined();
      const topicNodeIds = INFOGRAPHIC_BY_STATUTE[card.statuteId]!.nodes.map((n) => n.id);
      links.forEach((id) => expect(topicNodeIds, `${card.id} → ${id}`).toContain(id));
    }
  });

  it('wraps SVG text within limits and adds an ellipsis on overflow', () => {
    const lines = wrapSvgText('one two three four five six seven eight nine ten eleven twelve', 12, 2);
    expect(lines.length).toBe(2);
    expect(lines[1].endsWith('…')).toBe(true);
    lines.forEach((l) => expect(l.length).toBeLessThanOrEqual(14));
    expect(wrapSvgText('short text', 40, 3)).toEqual(['short text']);
  });
});
