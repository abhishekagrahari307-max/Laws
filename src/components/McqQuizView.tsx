import React, { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  CheckSquare,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ALL_STATUTES, MCQ_QUESTIONS } from '../data';
import { LanguageMode, McqQuestion, StatuteId } from '../types/legal';

interface McqQuizViewProps {
  lang: LanguageMode;
  bestScorePct: number;
  onUpdateBestScore: (pct: number) => void;
}

export const McqQuizView: React.FC<McqQuizViewProps> = ({
  lang,
  bestScorePct,
  onUpdateBestScore,
}) => {
  const [stage, setStage] = useState<'start' | 'active' | 'summary'>('start');
  const [subject, setSubject] = useState<StatuteId | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [activeQuestions, setActiveQuestions] = useState<McqQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [missedQuestions, setMissedQuestions] = useState<McqQuestion[]>([]);

  const pool = useMemo(() => {
    return subject === 'all'
      ? MCQ_QUESTIONS
      : MCQ_QUESTIONS.filter((q) => q.statuteId === subject);
  }, [subject]);

  const startQuiz = (customPool?: McqQuestion[]) => {
    const base = customPool || pool;
    const shuffled = [...base].sort(() => Math.random() - 0.5);
    const sliced = customPool ? shuffled : shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setActiveQuestions(sliced);
    setCurrentIdx(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setMissedQuestions([]);
    setStage('active');
  };

  const currentQ = activeQuestions[currentIdx];

  const handleCheckAnswer = () => {
    if (selectedOption === null || checked || !currentQ) return;
    setChecked(true);
    if (selectedOption === currentQ.correctIndex) {
      setScore((s) => s + 1);
    } else {
      setMissedQuestions((prev) => [...prev, currentQ]);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setChecked(false);
    } else {
      const pct = Math.round((score / Math.max(1, activeQuestions.length)) * 100);
      if (pct > bestScorePct) {
        onUpdateBestScore(pct);
      }
      setStage('summary');
    }
  };

  return (
    <div className="space-y-6 pb-16 max-w-4xl mx-auto">
      {/* START SCREEN */}
      {stage === 'start' && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-teal)] font-semibold">
              <CheckSquare className="w-4 h-4" />
              <span>Judiciary · LLB · CA Foundation · UPSC Law Practice</span>
            </div>
            {bestScorePct > 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs font-mono-code px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
                <Award className="w-3.5 h-3.5" /> Best Score: {bestScorePct}%
              </span>
            )}
          </div>

          <div>
            <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {lang === 'hi'
                ? 'इंटरैक्टिव विधिक MCQ परीक्षा इंजन'
                : lang === 'en'
                ? 'Interactive Legal MCQ Practice & Exam Engine'
                : 'Legal MCQ Test Engine · विधिक प्रश्नोत्तरी परीक्षा'}
            </h1>
            <p className="text-sm text-[var(--text-secondary)] mt-2">
              {lang === 'hi'
                ? 'प्रत्येक प्रश्न के उत्तर की जाँच करने पर संबंधित धारा, अनुच्छेद और ऐतिहासिक केस लॉ की विस्तृत व्याख्या तुरंत देखें।'
                : 'Test your statutory mastery with scenario-based and bare-act MCQs featuring instant section-cited explanations.'}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === 'hi' ? 'विषय चुनें' : 'Select Subject / Act'}
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as StatuteId | 'all')}
                className="w-full px-4 py-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm font-semibold text-[var(--text-primary)] focus:outline-none"
              >
                <option value="all">
                  {lang === 'hi'
                    ? `सभी विषय (${MCQ_QUESTIONS.length} प्रश्न)`
                    : `All Subjects (${MCQ_QUESTIONS.length} Questions)`}
                </option>
                {ALL_STATUTES.map((s) => {
                  const cnt = MCQ_QUESTIONS.filter((q) => q.statuteId === s.id).length;
                  if (cnt === 0) return null;
                  return (
                    <option key={s.id} value={s.id}>
                      {s.shortName} ({cnt})
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                {lang === 'hi' ? 'प्रश्नों की संख्या' : 'Number of Questions'}
              </label>
              <div className="flex gap-2">
                {[5, 10, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`flex-1 py-3 rounded-xl font-mono-code text-xs font-bold border transition cursor-pointer ${
                      questionCount === num
                        ? 'bg-[var(--accent-teal-strong)] text-white border-transparent'
                        : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {num === 20 ? `All (${pool.length})` : `${Math.min(num, pool.length)} Qs`}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => startQuiz()}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--accent-teal-strong)] hover:opacity-95 text-white font-bold text-sm shadow-lg transition cursor-pointer"
          >
            <Play className="w-4 h-4" />
            <span>
              {lang === 'hi' ? 'परीक्षा शुरू करें (Start Quiz)' : 'Start Practice Test'}
            </span>
          </button>
        </div>
      )}

      {/* ACTIVE QUESTION VIEW */}
      {stage === 'active' && currentQ && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex items-center gap-2">
              <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
                Q {currentIdx + 1} / {activeQuestions.length}
              </span>
              <span className="font-mono-code text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-muted)]">
                {currentQ.sectionRef} · {currentQ.difficulty}
              </span>
            </div>
            <span className="font-mono-code text-xs font-bold text-[var(--accent-gold)]">
              Score: {score}
            </span>
          </div>

          {/* Question Stem */}
          <div className="space-y-2">
            {lang !== 'hi' && (
              <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                {currentQ.question}
              </h2>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <p
                className={`font-hindi font-semibold ${
                  lang === 'hi'
                    ? 'text-lg sm:text-xl text-[var(--text-primary)]'
                    : 'text-sm sm:text-base text-[var(--accent-gold)]'
                }`}
              >
                {currentQ.hindiQuestion}
              </p>
            )}
          </div>

          {/* 4 Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((optEn, idx) => {
              const optHi = currentQ.hindiOptions[idx];
              const isSelected = selectedOption === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let cardStyle =
                'bg-[var(--bg-input)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]';
              if (checked) {
                if (isCorrect) {
                  cardStyle = 'bg-emerald-500/15 border-emerald-500 text-[var(--text-primary)]';
                } else if (isSelected && !isCorrect) {
                  cardStyle = 'bg-rose-500/15 border-rose-500 text-[var(--text-primary)]';
                }
              } else if (isSelected) {
                cardStyle =
                  'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={checked}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full p-4 rounded-2xl border text-left flex items-start justify-between gap-3 transition cursor-pointer ${cardStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono-code text-xs font-bold w-6 h-6 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <div className="space-y-0.5">
                      {lang !== 'hi' && (
                        <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                          {optEn}
                        </div>
                      )}
                      {(lang === 'hi' || lang === 'bilingual') && (
                        <div
                          className={`font-hindi ${
                            lang === 'hi'
                              ? 'text-xs sm:text-sm font-medium text-[var(--text-primary)]'
                              : 'text-xs text-[var(--text-secondary)]'
                          }`}
                        >
                          {optHi}
                        </div>
                      )}
                    </div>
                  </div>

                  {checked && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  )}
                  {checked && isSelected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Statutory Explanation */}
          {checked && (
            <div className="mcq-explanation p-4 rounded-2xl bg-[var(--accent-teal-soft)] border-l-4 border-[var(--accent-teal)] space-y-2">
              <div className="text-xs font-mono-code uppercase font-bold text-[var(--accent-teal)]">
                Statutory Explanation · विधिक व्याख्या ({currentQ.sectionRef})
              </div>
              {lang !== 'hi' && (
                <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                  {currentQ.explanation}
                </p>
              )}
              {(lang === 'hi' || lang === 'bilingual') && (
                <p className="font-hindi text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                  {currentQ.hindiExplanation}
                </p>
              )}
            </div>
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStage('start')}
              className="text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {lang === 'hi' ? '← विषय बदलें' : '← Change Topic'}
            </button>

            {!checked ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleCheckAnswer}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] disabled:opacity-40 text-white text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                {lang === 'hi' ? 'उत्तर जाँचें (Check Answer)' : 'Check Answer'}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent-gold)] text-slate-950 text-xs sm:text-sm font-bold transition cursor-pointer"
              >
                {currentIdx + 1 < activeQuestions.length
                  ? lang === 'hi'
                    ? 'अगला प्रश्न →'
                    : 'Next Question →'
                  : lang === 'hi'
                  ? 'परिणाम देखें →'
                  : 'Finish & View Score →'}
              </button>
            )}
          </div>
        </div>
      )}

      {/* SUMMARY SCREEN */}
      {stage === 'summary' && (
        <div className="glass-card rounded-3xl p-8 text-center space-y-5">
          <Award className="w-12 h-12 text-[var(--accent-gold)] mx-auto" />
          <h2 className="font-legal-serif text-3xl font-bold text-[var(--text-primary)]">
            {lang === 'hi' ? 'परीक्षा परिणाम!' : 'Practice Test Complete!'}
          </h2>
          <div className="font-mono-code text-4xl font-bold text-[var(--accent-teal)]">
            {score} / {activeQuestions.length} (
            {Math.round((score / Math.max(1, activeQuestions.length)) * 100)}%)
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {missedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => startQuiz(missedQuestions)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-gold)] text-slate-950 font-bold text-xs cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>
                  {lang === 'hi'
                    ? `गलत प्रश्नों का पुनः अभ्यास (${missedQuestions.length})`
                    : `Retry Incorrect (${missedQuestions.length})`}
                </span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setStage('start')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-white font-bold text-xs cursor-pointer"
            >
              <span>{lang === 'hi' ? 'नया टेस्ट चुनें' : 'New Quiz Setup'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
