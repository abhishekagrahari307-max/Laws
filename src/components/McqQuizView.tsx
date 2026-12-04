import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  Award,
  CheckCircle2,
  CheckSquare,
  Clock,
  Play,
  RotateCcw,
  Timer,
  XCircle,
} from 'lucide-react';
import { ALL_STATUTES, MCQ_QUESTIONS, STATUTE_BY_ID } from '../data';
import { LanguageMode, McqQuestion, StatuteId } from '../types/legal';

interface McqQuizViewProps {
  lang: LanguageMode;
  bestScorePct: number;
  onUpdateBestScore: (pct: number) => void;
  wrongMcqIds: string[];
  onRecordWrongMcq: (id: string) => void;
  onResolveWrongMcq: (id: string) => void;
}

type ExamMode = 'practice' | 'timed-mock' | 'pyq' | 'wrong-bank';

export const McqQuizView: React.FC<McqQuizViewProps> = ({
  lang,
  bestScorePct,
  onUpdateBestScore,
  wrongMcqIds,
  onRecordWrongMcq,
  onResolveWrongMcq,
}) => {
  const [stage, setStage] = useState<'start' | 'active' | 'summary'>('start');
  const [examMode, setExamMode] = useState<ExamMode>('practice');
  const [subject, setSubject] = useState<StatuteId | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [negativeMarking, setNegativeMarking] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);

  const [activeQuestions, setActiveQuestions] = useState<McqQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [wrongCountSession, setWrongCountSession] = useState(0);
  const [missedQuestions, setMissedQuestions] = useState<McqQuestion[]>([]);

  const pool = useMemo(() => {
    let list = MCQ_QUESTIONS;
    if (examMode === 'pyq') {
      list = list.filter((q) => q.isPyq);
    } else if (examMode === 'wrong-bank') {
      list = list.filter((q) => wrongMcqIds.includes(q.id));
    }
    if (subject !== 'all' && examMode !== 'wrong-bank') {
      list = list.filter((q) => q.statuteId === subject);
    }
    return list;
  }, [examMode, subject, wrongMcqIds]);

  const startQuiz = (customPool?: McqQuestion[]) => {
    const base = customPool || pool;
    if (base.length === 0) return;
    const shuffled = [...base].sort(() => Math.random() - 0.5);
    const sliced = customPool
      ? shuffled
      : shuffled.slice(0, Math.min(questionCount, shuffled.length));
    setActiveQuestions(sliced);
    setCurrentIdx(0);
    setSelectedOption(null);
    setChecked(false);
    setScore(0);
    setWrongCountSession(0);
    setMissedQuestions([]);
    // 60 seconds per question for Timed Mock
    setSecondsLeft(sliced.length * 60);
    setStage('active');
  };

  // Countdown timer for Timed Mock Test
  useEffect(() => {
    if (stage !== 'active' || examMode !== 'timed-mock') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setStage('summary');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, examMode]);

  const currentQuestion = activeQuestions[currentIdx];

  const handleCheckAnswer = () => {
    if (selectedOption === null || checked || !currentQuestion) return;
    setChecked(true);
    if (selectedOption === currentQuestion.correctIndex) {
      setScore((s) => s + 1);
      onResolveWrongMcq(currentQuestion.id);
    } else {
      setWrongCountSession((w) => w + 1);
      setMissedQuestions((m) => [...m, currentQuestion]);
      onRecordWrongMcq(currentQuestion.id);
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

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ===================== START SCREEN =====================
  if (stage === 'start') {
    return (
      <div className="space-y-6 pb-16 max-w-4xl mx-auto">
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6 border border-[var(--border-strong)]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono-code text-[var(--accent-teal)] font-bold">
              <CheckSquare className="w-4 h-4" />
              <span>Advanced Test &amp; Revision Engine · {MCQ_QUESTIONS.length} Verified Questions</span>
            </div>
            <div className="px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-mono-code font-bold">
              Best Score: {bestScorePct}%
            </div>
          </div>

          <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {lang === 'hi'
              ? 'विधिक टेस्ट इंजन: चैप्टर टेस्ट · टाइम्ड मॉक · PYQs · गलत उत्तर बैंक'
              : 'Legal Test Engine: Practice · Timed Mock · PYQs · Wrong-Answer Bank'}
          </h1>

          {/* 4 Exam Mode Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                id: 'practice' as ExamMode,
                icon: <CheckSquare className="w-4 h-4" />,
                title: lang === 'hi' ? 'चैप्टर प्रैक्टिस' : 'Chapter Practice',
                sub: 'Instant explanation',
              },
              {
                id: 'timed-mock' as ExamMode,
                icon: <Timer className="w-4 h-4" />,
                title: lang === 'hi' ? 'टाइम्ड मॉक टेस्ट' : 'Timed Mock Test',
                sub: 'Live Timer + -0.25 opt',
              },
              {
                id: 'pyq' as ExamMode,
                icon: <Award className="w-4 h-4" />,
                title: lang === 'hi' ? 'पिछले वर्षों के प्रश्न' : 'PYQ Exam Bank',
                sub: 'Judiciary / UPSC / RRB',
              },
              {
                id: 'wrong-bank' as ExamMode,
                icon: <AlertOctagon className="w-4 h-4" />,
                title: lang === 'hi' ? 'गलत उत्तर अभ्यास' : 'Wrong Answers Bank',
                sub: `${wrongMcqIds.length} saved to master`,
              },
            ].map((m) => {
              const active = examMode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setExamMode(m.id)}
                  className={`p-4 rounded-2xl border text-left space-y-1 transition cursor-pointer ${
                    active
                      ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-lg'
                      : 'bg-[var(--bg-input)] text-[var(--text-primary)] border-[var(--border-subtle)]'
                  }`}
                >
                  <div className="flex items-center gap-2 font-bold text-xs sm:text-sm">
                    {m.icon}
                    <span>{m.title}</span>
                  </div>
                  <div className={`text-[11px] ${active ? 'text-[var(--text-on-accent)] opacity-80' : 'text-[var(--text-muted)]'}`}>
                    {m.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Subject & Count Selectors */}
          {examMode !== 'wrong-bank' && (
            <div className="grid sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'विषय / अधिनियम चुनें:' : 'Select Chapter / Law:'}
                </span>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value as StatuteId | 'all')}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-sm text-[var(--text-primary)]"
                >
                  <option value="all">
                    {lang === 'hi' ? 'सभी विषय मिश्रित (Full Syllabus)' : 'All Laws Combined (Full Syllabus)'}
                  </option>
                  {ALL_STATUTES.map((st) => (
                    <option key={st.id} value={st.id}>
                      L{st.level || 2}: {st.shortName} — {st.hindiTitle}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1.5 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">
                  {lang === 'hi' ? 'प्रश्नों की संख्या:' : 'Number of Questions:'}
                </span>
                <div className="flex gap-2">
                  {[5, 10, 20, 35].map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setQuestionCount(cnt)}
                      className={`flex-1 py-2.5 rounded-xl font-mono-code text-xs font-bold border cursor-pointer ${
                        questionCount === cnt
                          ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] border-transparent'
                          : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                      }`}
                    >
                      {cnt} Qs
                    </button>
                  ))}
                </div>
              </label>
            </div>
          )}

          {examMode === 'timed-mock' && (
            <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={negativeMarking}
                onChange={(e) => setNegativeMarking(e.target.checked)}
              />
              <span>
                Enable Competitive Exam Negative Marking (<strong>+1.00</strong> Right /{' '}
                <strong>-0.25</strong> Wrong)
              </span>
            </label>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="text-xs font-mono-code text-[var(--text-muted)]">
              Available in selected pool: <strong>{pool.length}</strong> questions
            </span>

            <button
              type="button"
              disabled={pool.length === 0}
              onClick={() => startQuiz()}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-[var(--accent-teal-strong)] disabled:opacity-40 text-[var(--text-on-accent)] font-bold text-sm shadow-lg cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>
                {pool.length === 0
                  ? lang === 'hi'
                    ? 'अभी कोई गलत प्रश्न सेव नहीं है!'
                    : 'No Wrong Answers Saved Yet!'
                  : lang === 'hi'
                  ? 'टेस्ट प्रारंभ करें'
                  : 'Start Legal Test'}
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ===================== SUMMARY SCREEN =====================
  if (stage === 'summary') {
    const total = Math.max(1, activeQuestions.length);
    const pct = Math.round((score / total) * 100);
    const netMarks = negativeMarking
      ? (score - wrongCountSession * 0.25).toFixed(2)
      : `${score}`;

    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-16">
        <div className="glass-card rounded-3xl p-8 text-center space-y-4">
          <Award className="w-12 h-12 text-[var(--accent-gold)] mx-auto" />
          <h2 className="font-legal-serif text-3xl font-bold text-[var(--text-primary)]">
            {lang === 'hi' ? 'परीक्षा परिणाम सारांश' : 'Assessment Performance Summary'}
          </h2>
          <div className="text-5xl font-extrabold text-[var(--accent-teal)] font-mono-code">
            {pct}%
          </div>
          <p className="text-sm text-[var(--text-secondary)] font-mono-code">
            Correct: {score}/{total} · Wrong: {wrongCountSession} · Net Marks: {netMarks}/{total}
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => setStage('start')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>All Test Modes</span>
            </button>

            {missedQuestions.length > 0 && (
              <button
                type="button"
                onClick={() => startQuiz(missedQuestions)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
              >
                <Play className="w-4 h-4" />
                <span>Re-Practice {missedQuestions.length} Missed Questions</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ===================== ACTIVE QUESTION SCREEN =====================
  if (!currentQuestion) return null;
  const st = STATUTE_BY_ID[currentQuestion.statuteId];

  return (
    <div className="max-w-3xl mx-auto space-y-5 pb-16">
      {/* Top Progress + Live Timer */}
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono-code">
          <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
            Q {currentIdx + 1} / {activeQuestions.length}
          </span>
          <span className="text-[var(--text-muted)]">
            {st.shortName} · {currentQuestion.sectionRef}
          </span>
          {currentQuestion.examTag && (
            <span className="px-2 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
              {currentQuestion.examTag}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 font-mono-code text-xs">
          {examMode === 'timed-mock' && (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-bold ${
                secondsLeft < 60
                  ? 'bg-rose-500/20 text-rose-400'
                  : 'bg-[var(--bg-input)] text-[var(--accent-gold)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              {formatTimer(secondsLeft)}
            </span>
          )}
          <span className="text-emerald-400 font-bold">Score: {score}</span>
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-2">
          {lang !== 'hi' && (
            <h2 className="font-legal-serif text-lg sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
              {currentQuestion.question}
            </h2>
          )}
          {(lang === 'hi' || lang === 'bilingual') && (
            <p
              className={`font-hindi font-semibold leading-relaxed ${
                lang === 'hi'
                  ? 'text-lg sm:text-xl text-[var(--text-primary)]'
                  : 'text-sm text-[var(--accent-gold)]'
              }`}
            >
              {currentQuestion.hindiQuestion}
            </p>
          )}
        </div>

        {/* Options */}
        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const hiOpt = currentQuestion.hindiOptions[idx];
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;

            let style =
              'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
            if (!checked && isSelected) {
              style = 'bg-[var(--accent-teal-soft)] border-[var(--accent-teal)] text-[var(--text-primary)]';
            } else if (checked) {
              if (isCorrect) style = 'bg-emerald-500/15 border-emerald-500 text-emerald-300';
              else if (isSelected) style = 'bg-rose-500/15 border-rose-500 text-rose-300';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={checked}
                onClick={() => setSelectedOption(idx)}
                className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between gap-3 transition cursor-pointer ${style}`}
              >
                <div className="text-xs sm:text-sm space-y-0.5">
                  <div>
                    <strong className="font-mono-code mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {lang === 'hi' ? hiOpt : opt}
                  </div>
                  {lang === 'bilingual' && (
                    <div className="font-hindi text-xs opacity-80 pl-5">{hiOpt}</div>
                  )}
                </div>

                {checked && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />}
                {checked && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {/* Explanation Box */}
        {checked && (
          <div className="p-4 rounded-2xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] space-y-1.5 text-xs sm:text-sm">
            <div className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
              STATUTORY EXPLANATION · {currentQuestion.sectionRef}
            </div>
            {lang !== 'hi' && (
              <p className="text-[var(--text-primary)] leading-relaxed">
                {currentQuestion.explanation}
              </p>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <p className="font-hindi text-[var(--text-secondary)] leading-relaxed">
                {currentQuestion.hindiExplanation}
              </p>
            )}
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end pt-2">
          {!checked ? (
            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleCheckAnswer}
              className="px-6 py-3 rounded-xl bg-[var(--accent-teal-strong)] disabled:opacity-40 text-[var(--text-on-accent)] text-xs sm:text-sm font-bold cursor-pointer"
            >
              {lang === 'hi' ? 'उत्तर जाँचें (Check Answer)' : 'Check Statutory Answer'}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs sm:text-sm font-bold cursor-pointer"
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
    </div>
  );
};
