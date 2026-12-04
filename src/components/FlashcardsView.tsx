import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Map as MapIcon,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_STATUTES,
  FLASHCARDS_DATA,
  INFOGRAPHIC_BY_STATUTE,
  TOPIC_INFOGRAPHICS,
  TOTAL_INFOGRAPHIC_NODES,
  getHighlightedNodeIdsForCard,
} from '../data';
import { LanguageMode, StatuteId } from '../types/legal';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useSpeechAloud } from '../utils/browserSpeech';
import { InteractiveFlashcardInfographic } from './InteractiveFlashcardInfographic';

interface FlashcardsViewProps {
  lang: LanguageMode;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onJumpToProvision?: (statuteId: StatuteId, provisionId: string) => void;
}

type FlashcardMode = 'deck' | 'atlas';

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  lang,
  masteredIds,
  onToggleMastered,
  onJumpToProvision,
}) => {
  const [mode, setMode] = useLocalStorage<FlashcardMode>('laws_flashcard_mode', 'deck');
  const [viewedNodeIds, setViewedNodeIds] = useLocalStorage<string[]>('laws_infographic_viewed_nodes', []);
  const [subject, setSubject] = useState<StatuteId | 'all'>('all');
  const [atlasTopic, setAtlasTopic] = useState<StatuteId>('constitution');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showCardInfographic, setShowCardInfographic] = useState(true);
  const { supported: ttsSupported, speakingId, speak, stop } = useSpeechAloud();

  const topicStats = useMemo(() => {
    const stats = new Map<StatuteId, { total: number; mastered: number; viewed: number }>();
    for (const s of ALL_STATUTES) {
      const cards = FLASHCARDS_DATA.filter((c) => c.statuteId === s.id);
      const nodes = INFOGRAPHIC_BY_STATUTE[s.id]?.nodes ?? [];
      stats.set(s.id, {
        total: cards.length,
        mastered: cards.filter((c) => masteredIds.includes(c.id)).length,
        viewed: nodes.filter((n) => viewedNodeIds.includes(n.id)).length,
      });
    }
    return stats;
  }, [masteredIds, viewedNodeIds]);

  const deck = useMemo(() => {
    let list = FLASHCARDS_DATA.filter((fc) => {
      if (subject !== 'all' && fc.statuteId !== subject) return false;
      if (onlyUnmastered && masteredIds.includes(fc.id)) return false;
      return true;
    });

    if (shuffledOrder) {
      const orderMap = new Map(shuffledOrder.map((id, idx) => [id, idx]));
      list = [...list].sort(
        (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
      );
    }
    return list;
  }, [subject, onlyUnmastered, masteredIds, shuffledOrder]);

  useEffect(() => {
    setIndex(0);
    setFlipped(false);
  }, [subject, onlyUnmastered]);

  const safeIndex = deck.length > 0 ? Math.min(index, deck.length - 1) : 0;
  const currentCard = deck[safeIndex];

  useEffect(() => {
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCard?.id, mode]);

  const currentBlueprint = currentCard ? INFOGRAPHIC_BY_STATUTE[currentCard.statuteId] : undefined;
  const currentHighlights = useMemo(
    () => (currentCard ? getHighlightedNodeIdsForCard(currentCard) : []),
    [currentCard]
  );
  const atlasBlueprint = INFOGRAPHIC_BY_STATUTE[atlasTopic] ?? TOPIC_INFOGRAPHICS[0];

  const markNodeViewed = useCallback(
    (nodeId: string) => {
      setViewedNodeIds((prev) => (prev.includes(nodeId) ? prev : [...prev, nodeId]));
    },
    [setViewedNodeIds]
  );

  const selectTopic = (id: StatuteId | 'all') => {
    setSubject(id);
    if (id !== 'all') setAtlasTopic(id);
  };

  const handleShuffle = () => {
    const ids = FLASHCARDS_DATA.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffledOrder(ids);
    setIndex(0);
    setFlipped(false);
  };

  useEffect(() => {
    if (mode !== 'deck') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.closest?.('[data-infographic="true"]') ||
        target?.closest?.('[role="dialog"]')
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i + 1) % deck.length);
      } else if (e.key === 'ArrowLeft' && deck.length > 0) {
        setFlipped(false);
        setIndex((i) => (i - 1 + deck.length) % deck.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deck.length, mode]);

  const cardSpeech = (side: 'front' | 'back') => {
    if (!currentCard) return '';
    if (side === 'front') return lang === 'hi' ? currentCard.hindiFrontPrompt : currentCard.frontPrompt;
    return lang === 'hi'
      ? `${currentCard.hindiBackAnswer} ${currentCard.hindiTakeaway ?? ''}`
      : `${currentCard.backAnswer} Exam key: ${currentCard.keyTakeaway}`;
  };

  const renderListen = (side: 'front' | 'back') => {
    if (!ttsSupported || !currentCard) return null;
    const id = `${currentCard.id}-${side}`;
    const active = speakingId === id;
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          speak(id, cardSpeech(side), lang === 'hi' ? 'hi' : 'en');
        }}
        onKeyDown={(e) => e.stopPropagation()}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        aria-label={active ? 'Stop reading' : 'Read aloud'}
      >
        {active ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        <span>{active ? (lang === 'hi' ? 'रोकें' : 'Stop') : lang === 'hi' ? 'सुनें' : 'Listen'}</span>
      </button>
    );
  };

  const modeBtn = (value: FlashcardMode, label: string, Icon: typeof Layers) => (
    <button
      type="button"
      onClick={() => setMode(value)}
      aria-pressed={mode === value}
      className={`flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
        mode === value
          ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] shadow-md'
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
      }`}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="space-y-6 pb-16 max-w-5xl mx-auto">
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-emerald-400">
            <Layers className="w-4 h-4" />
            <span>
              {mode === 'deck'
                ? 'Active Recall · Space to Flip · ← / → to Navigate'
                : `Visual Learning · ${TOPIC_INFOGRAPHICS.length} Topics · ${TOTAL_INFOGRAPHIC_NODES} Points`}
            </span>
          </div>
          <h1 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            {mode === 'deck'
              ? lang === 'hi'
                ? '3D फ्लैशकार्ड + विज़ुअल इन्फोग्राफ़िक'
                : '3D Legal Flashcards + Visual Infographics'
              : lang === 'hi'
              ? 'सभी 21 विषयों का इंटरैक्टिव इन्फोग्राफ़िक एटलस'
              : 'Interactive Infographic Atlas — All 21 Topics'}
          </h1>
        </div>

        <div className="text-right font-mono-code text-xs space-y-1">
          <div className="text-[var(--accent-teal)] font-bold">
            {masteredIds.filter((id) => FLASHCARDS_DATA.some((c) => c.id === id)).length} / {FLASHCARDS_DATA.length}{' '}
            {lang === 'hi' ? 'कार्ड सिद्ध ✓' : 'Cards Mastered ✓'}
          </div>
          <div className="text-[var(--accent-gold)] font-bold">
            {viewedNodeIds.length} / {TOTAL_INFOGRAPHIC_NODES} {lang === 'hi' ? 'बिंदु देखे' : 'Points Explored'}
          </div>
        </div>
      </div>

      {/* Mode switch */}
      <div className="flex gap-1 p-1 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] w-full sm:w-fit">
        {modeBtn('deck', lang === 'hi' ? '🎴 कार्ड + इन्फोग्राफ़िक' : '🎴 3D Card + Infographic', Layers)}
        {modeBtn('atlas', lang === 'hi' ? '🗺️ 21 विषय एटलस' : '🗺️ All 21 Topics Atlas', MapIcon)}
      </div>

      {/* 21-topic selector pills */}
      <div className="glass-card rounded-2xl p-3">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-mono-code font-bold text-[var(--text-muted)] uppercase tracking-wide">
            {lang === 'hi' ? 'विषय चुनें (21)' : 'Choose Topic (21)'}
          </span>
          {mode === 'deck' && subject !== 'all' && (
            <button
              type="button"
              onClick={() => selectTopic('all')}
              className="text-[11px] font-semibold text-[var(--accent-teal)] cursor-pointer"
            >
              {lang === 'hi' ? 'सभी विषय दिखाएँ' : 'Show all subjects'}
            </button>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 snap-x">
          {mode === 'deck' && (
            <button
              type="button"
              onClick={() => selectTopic('all')}
              className={`snap-start shrink-0 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition ${
                subject === 'all'
                  ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                  : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {lang === 'hi' ? '✨ सभी' : '✨ All'} · {FLASHCARDS_DATA.length}
            </button>
          )}
          {TOPIC_INFOGRAPHICS.map((topic) => {
            const statute = ALL_STATUTES.find((s) => s.id === topic.statuteId);
            const stat = topicStats.get(topic.statuteId);
            const active = mode === 'deck' ? subject === topic.statuteId : atlasTopic === topic.statuteId;
            const label = (lang === 'hi' ? statute?.hindiShortName : statute?.shortName) ?? topic.theme;
            return (
              <button
                key={topic.statuteId}
                type="button"
                onClick={() => selectTopic(topic.statuteId)}
                className={`snap-start shrink-0 text-left px-3 py-2 rounded-xl text-xs border cursor-pointer transition max-w-[220px] ${
                  active
                    ? 'text-white border-transparent shadow-md'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
                style={active ? { backgroundColor: topic.color } : { borderLeft: `3px solid ${topic.color}` }}
                title={topic.theme}
              >
                <div className="font-semibold truncate">
                  {label.startsWith(topic.icon) ? label : `${topic.icon} ${label}`}
                </div>
                <div className={`font-mono-code text-[10px] ${active ? 'text-white/85' : 'text-[var(--text-muted)]'}`}>
                  🎴 {stat?.mastered ?? 0}/{stat?.total ?? 0} · 🗺️ {stat?.viewed ?? 0}/6
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {mode === 'atlas' ? (
        <section className="space-y-4" aria-label="Interactive infographic atlas">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
                {atlasBlueprint.icon} {lang === 'hi' ? atlasBlueprint.hiTheme : atlasBlueprint.theme}
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                {lang === 'hi'
                  ? 'किसी भी बिंदु/धारा पर टैप करें — विवरण, परीक्षा ट्रिक, ऑडियो और रीडर लिंक नीचे दिखेगा।'
                  : 'Tap any point / section node — details, exam trick, audio & reader link appear below.'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {(() => {
                const idx = TOPIC_INFOGRAPHICS.findIndex((t) => t.statuteId === atlasBlueprint.statuteId);
                const go = (d: number) => {
                  const next = TOPIC_INFOGRAPHICS[(idx + d + TOPIC_INFOGRAPHICS.length) % TOPIC_INFOGRAPHICS.length];
                  selectTopic(next.statuteId);
                };
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl glass-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      {lang === 'hi' ? 'पिछला विषय' : 'Prev Topic'}
                    </button>
                    <span className="font-mono-code text-xs text-[var(--text-muted)]">
                      {idx + 1}/{TOPIC_INFOGRAPHICS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl glass-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                    >
                      {lang === 'hi' ? 'अगला विषय' : 'Next Topic'}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                );
              })()}
            </div>
          </div>

          <InteractiveFlashcardInfographic
            blueprint={atlasBlueprint}
            lang={lang}
            viewedNodeIds={viewedNodeIds}
            onNodeViewed={markNodeViewed}
            onJumpToProvision={onJumpToProvision}
          />

          <button
            type="button"
            onClick={() => {
              setSubject(atlasBlueprint.statuteId);
              setMode('deck');
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            {lang === 'hi'
              ? `इस विषय के ${topicStats.get(atlasBlueprint.statuteId)?.total ?? 0} फ्लैशकार्ड अभ्यास करें →`
              : `Practise ${topicStats.get(atlasBlueprint.statuteId)?.total ?? 0} flashcard(s) for this topic →`}
          </button>
        </section>
      ) : (
        <>
          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={subject}
                onChange={(e) => selectTopic(e.target.value as StatuteId | 'all')}
                className="px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none"
                aria-label="Filter by subject"
              >
                <option value="all">{lang === 'hi' ? 'सभी विषय' : 'All Subjects'}</option>
                {ALL_STATUTES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.shortName}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlyUnmastered((v) => !v)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  onlyUnmastered
                    ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {lang === 'hi' ? 'केवल शेष कार्ड' : 'Review Needed Only'}
              </button>
            </div>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'शफल करें' : 'Shuffle Deck'}</span>
            </button>
          </div>

          {/* 3D Flip Card */}
          {currentCard ? (
            <div className="space-y-5">
              <div
                onClick={() => setFlipped((f) => !f)}
                className="flashcard-scene cursor-pointer select-none"
              >
                <div className={`flashcard-inner ${flipped ? 'is-flipped' : ''}`}>
                  {/* FRONT FACE */}
                  <div
                    className="flashcard-face glass-card rounded-3xl p-6 sm:p-10 flex flex-col justify-between border-2 border-[var(--border-strong)]"
                    aria-hidden={flipped}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
                        {currentBlueprint?.icon} {currentCard.badge}
                      </span>
                      <div className="flex items-center gap-2">
                        {renderListen('front')}
                        <span className="font-mono-code text-xs text-[var(--text-muted)] whitespace-nowrap">
                          Card {safeIndex + 1} / {deck.length}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 my-auto py-4">
                      {lang !== 'hi' && (
                        <h2 className="font-legal-serif text-xl sm:text-3xl font-bold text-[var(--text-primary)] leading-snug">
                          {currentCard.frontPrompt}
                        </h2>
                      )}
                      {(lang === 'hi' || lang === 'bilingual') && (
                        <p
                          className={`font-hindi font-bold ${
                            lang === 'hi'
                              ? 'text-xl sm:text-2xl text-[var(--text-primary)]'
                              : 'text-base sm:text-lg text-[var(--accent-gold)]'
                          }`}
                        >
                          {currentCard.hindiFrontPrompt}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-[var(--text-muted)] pt-3 border-t border-[var(--border-subtle)]">
                      <span>
                        {lang === 'hi'
                          ? 'उत्तर देखने के लिए कार्ड पर क्लिक करें या Space दबाएँ'
                          : 'Click card or press Spacebar to reveal statutory answer'}
                      </span>
                      <RotateCcw className="w-4 h-4 text-[var(--accent-teal)]" />
                    </div>
                  </div>

                  {/* BACK FACE */}
                  <div
                    className="flashcard-face flashcard-back glass-card rounded-3xl p-6 sm:p-10 flex flex-col justify-between border-2 border-[var(--accent-gold)]/50"
                    aria-hidden={!flipped}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
                        STATUTORY ANSWER · उत्तर
                      </span>
                      <div className="flex items-center gap-2">
                        {renderListen('back')}
                        <span className="hidden sm:inline font-mono-code text-xs text-[var(--text-muted)]">
                          {currentCard.badge}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 my-auto py-3">
                      {lang !== 'hi' && (
                        <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-medium">
                          {currentCard.backAnswer}
                        </p>
                      )}
                      {(lang === 'hi' || lang === 'bilingual') && (
                        <p className="font-hindi text-sm sm:text-base text-[var(--accent-teal)] leading-relaxed font-medium">
                          {currentCard.hindiBackAnswer}
                        </p>
                      )}
                    </div>

                    <div className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--accent-gold)]">Exam Key: </strong>
                      {lang === 'hi' && currentCard.hindiTakeaway
                        ? currentCard.hindiTakeaway
                        : currentCard.keyTakeaway}
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation & Mastery Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i - 1 + deck.length) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'पिछला' : 'Previous'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleMastered(currentCard.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer border ${
                    masteredIds.includes(currentCard.id)
                      ? 'bg-emerald-500 text-white border-transparent shadow-md'
                      : 'bg-[var(--bg-input)] text-[var(--text-primary)] border-[var(--border-strong)] hover:bg-emerald-500/15'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {masteredIds.includes(currentCard.id)
                      ? lang === 'hi'
                        ? 'याद हो गया ✓ (Mastered)'
                        : 'Mastered ✓'
                      : lang === 'hi'
                      ? '✓ याद हो गया चिह्नित करें'
                      : 'Mark as Mastered ✓'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFlipped(false);
                    setIndex((i) => (i + 1) % deck.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  <span>{lang === 'hi' ? 'अगला' : 'Next'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Visual infographic for the current card */}
              {currentBlueprint && (
                <section className="space-y-3" aria-label="Visual infographic for this flashcard">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                        🗺️ {lang === 'hi' ? 'इस कार्ड का विज़ुअल इन्फोग्राफ़िक' : 'Visual Infographic for this Card'}
                      </h2>
                      <p className="text-xs text-[var(--text-muted)]">
                        {lang === 'hi'
                          ? `${currentBlueprint.hiTheme} — ★ चिह्नित बिंदु इस कार्ड में पूछे गए हैं; सभी 6 बिंदु व धाराएँ एक साथ याद करें।`
                          : `${currentBlueprint.theme} — ★ marked points are tested on this card; learn all 6 points & sections together.`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCardInfographic((v) => !v)}
                      className="px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
                      aria-expanded={showCardInfographic}
                    >
                      {showCardInfographic
                        ? lang === 'hi'
                          ? 'छिपाएँ'
                          : 'Hide'
                        : lang === 'hi'
                        ? 'दिखाएँ'
                        : 'Show'}
                    </button>
                  </div>
                  {showCardInfographic && (
                    <InteractiveFlashcardInfographic
                      blueprint={currentBlueprint}
                      lang={lang}
                      highlightNodeIds={currentHighlights}
                      viewedNodeIds={viewedNodeIds}
                      onNodeViewed={markNodeViewed}
                      onJumpToProvision={onJumpToProvision}
                      compact
                    />
                  )}
                </section>
              )}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-10 text-center space-y-3">
              <p className="text-lg font-bold text-emerald-400">
                {lang === 'hi'
                  ? 'शानदार! इस श्रेणी के सभी कार्ड आपने सिद्ध कर लिए हैं!'
                  : 'All cards in this filter are mastered!'}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyUnmastered(false)}
                  className="px-4 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-semibold cursor-pointer"
                >
                  {lang === 'hi' ? 'सभी कार्ड दिखाएँ' : 'Show Full Deck'}
                </button>
                {subject !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setMode('atlas')}
                    className="px-4 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-[var(--text-primary)] text-xs font-semibold cursor-pointer"
                  >
                    {lang === 'hi' ? '🗺️ इन्फोग्राफ़िक से दोहराएँ' : '🗺️ Revise via Infographic'}
                  </button>
                )}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
