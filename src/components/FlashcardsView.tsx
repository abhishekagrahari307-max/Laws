import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { ALL_STATUTES, FLASHCARDS_DATA } from '../data';
import { LanguageMode, StatuteId } from '../types/legal';

interface FlashcardsViewProps {
  lang: LanguageMode;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
}

export const FlashcardsView: React.FC<FlashcardsViewProps> = ({
  lang,
  masteredIds,
  onToggleMastered,
}) => {
  const [subject, setSubject] = useState<StatuteId | 'all'>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [shuffledOrder, setShuffledOrder] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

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
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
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
  }, [deck.length]);

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono-code text-emerald-400">
            <Layers className="w-4 h-4" />
            <span>Active Recall · Space to Flip · ← / → to Navigate</span>
          </div>
          <h1 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            {lang === 'hi' ? '3D फ्लैशकार्ड त्वरित रिवीजन डेक' : '3D Legal Flashcards Deck'}
          </h1>
        </div>

        <div className="text-right font-mono-code text-xs text-[var(--accent-teal)] font-bold">
          {masteredIds.length} / {FLASHCARDS_DATA.length}{' '}
          {lang === 'hi' ? 'सिद्ध (Mastered ✓)' : 'Mastered ✓'}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as StatuteId | 'all')}
            className="px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none"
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
              <div className="flashcard-face glass-card rounded-3xl p-6 sm:p-10 flex flex-col justify-between border-2 border-[var(--border-strong)]">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
                    {currentCard.badge}
                  </span>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    Card {safeIndex + 1} / {deck.length}
                  </span>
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
              <div className="flashcard-face flashcard-back glass-card rounded-3xl p-6 sm:p-10 flex flex-col justify-between border-2 border-[var(--accent-gold)]/50">
                <div className="flex items-center justify-between">
                  <span className="font-mono-code text-xs px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
                    STATUTORY ANSWER · उत्तर
                  </span>
                  <span className="font-mono-code text-xs text-[var(--text-muted)]">
                    {currentCard.badge}
                  </span>
                </div>

                <div className="space-y-3 my-auto py-3 overflow-y-auto">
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
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-lg font-bold text-emerald-400">
            {lang === 'hi'
              ? 'शानदार! इस श्रेणी के सभी कार्ड आपने सिद्ध कर लिए हैं!'
              : 'All cards in this filter are mastered!'}
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="px-4 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs font-semibold cursor-pointer"
          >
            {lang === 'hi' ? 'सभी कार्ड दिखाएँ' : 'Show Full Deck'}
          </button>
        </div>
      )}
    </div>
  );
};
