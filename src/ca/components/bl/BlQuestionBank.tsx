import { useState, useMemo } from 'react';
import { Card, SectionTitle, Badge, Button } from '../ui';
import { Icon } from '../icons';
import { BUSINESS_LAW_CHAPTERS } from '../../data/businessLawData';
import { BUSINESS_LAW_QUESTIONS } from '../../data/businessLawQuestions';
import type { BlQuestionType } from '../../types';

const TYPE_LABELS: Record<BlQuestionType, string> = {
  'mcq': 'MCQ',
  'truefalse': 'True/False',
  'fill': 'Fill in Blank',
  'match': 'Match the Following',
  'assertion': 'Assertion',
  'case-study': 'Case Study',
  'descriptive': 'Descriptive',
  'practical': 'Practical',
};

const TYPE_COLORS: Record<BlQuestionType, string> = {
  'mcq': 'sky',
  'truefalse': 'teal',
  'fill': 'gold',
  'match': 'violet',
  'assertion': 'gold',
  'case-study': 'rose',
  'descriptive': 'violet',
  'practical': 'green',
};

export function BlQuestionBank({ chapterId }: { chapterId?: string; onNavigate?: (id: string) => void }) {
  const [selectedChapter, setSelectedChapter] = useState(chapterId || BUSINESS_LAW_CHAPTERS[0].id);
  const [selectedType, setSelectedType] = useState<BlQuestionType | 'all'>('all');
  const [showAnswer, setShowAnswer] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return BUSINESS_LAW_QUESTIONS.filter((q) => {
      if (q.chapterId !== selectedChapter) return false;
      if (selectedType !== 'all' && q.type !== selectedType) return false;
      if (search && !q.question.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [selectedChapter, selectedType, search]);

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    BUSINESS_LAW_QUESTIONS.filter((q) => q.chapterId === selectedChapter).forEach((q) => {
      counts[q.type] = (counts[q.type] || 0) + 1;
    });
    return counts;
  }, [selectedChapter]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-[#0f1a2e] to-[#0b1220] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-[var(--text-primary)]">Ultimate Question Bank</h1>
            <p className="text-xs text-[var(--text-muted)]">{BUSINESS_LAW_QUESTIONS.length} questions across 7 chapters</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'mcq', 'truefalse', 'fill', 'match', 'descriptive', 'case-study', 'practical'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setSelectedType(t)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                  selectedType === t
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {t === 'all' ? 'All' : TYPE_LABELS[t as BlQuestionType]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chapter selector + search */}
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(e.target.value)}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm text-[var(--text-primary)]"
        >
          {BUSINESS_LAW_CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
          ))}
        </select>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions..."
          className="flex-1 min-w-[200px] rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm text-[var(--text-primary)]"
        />
        <Badge tone="sky">{filtered.length} found</Badge>
      </div>

      {/* Type counts */}
      <div className="flex flex-wrap gap-1.5">
        {Object.entries(typeCounts).map(([type, count]) => (
          <Badge key={type} tone={TYPE_COLORS[type as BlQuestionType] as any}>
            {TYPE_LABELS[type as BlQuestionType]}: {count}
          </Badge>
        ))}
      </div>

      {/* Questions list */}
      <div className="space-y-2">
        {filtered.map((q) => (
          <Card key={q.id} className="!p-4">
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center gap-1">
                <Badge tone={TYPE_COLORS[q.type] as any}>{TYPE_LABELS[q.type]}</Badge>
                <span className="text-[10px] text-[var(--text-muted)]">{q.marks}m</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-[var(--text-primary)]">
                  {q.question}
                </div>
                {/* Options for MCQs */}
                {q.options && q.options.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {q.options.map((opt) => (
                      <div
                        key={opt.id}
                        className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs ${
                          opt.correct
                            ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                            : 'bg-[var(--bg-card-hover)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <span className="font-bold">{opt.id}.</span>
                        {opt.text}
                        {opt.correct && <Icon name="CheckCircle2" size={12} className="ml-auto" />}
                      </div>
                    ))}
                  </div>
                )}
                {/* Answer reveal */}
                <div className="mt-2">
                  <button
                    onClick={() => setShowAnswer(showAnswer === q.id ? null : q.id)}
                    className="text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    {showAnswer === q.id ? 'Hide Answer' : 'Show Answer'}
                  </button>
                  {showAnswer === q.id && (
                    <div className="mt-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] p-2.5 text-xs text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent)]">Answer:</span> {q.answer}
                      {q.sectionRef && <span className="block mt-1 text-[var(--text-muted)]">📎 {q.sectionRef}</span>}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="text-center text-sm text-[var(--text-muted)]">No questions found. Try a different filter.</Card>
      )}
    </div>
  );
}

// ── Exam Simulator ──────────────────────────────────────────────────────────
export function BlExamSimulator({ chapterId, onNavigate }: { chapterId?: string; onNavigate?: (id: string) => void }) {
  const [active, setActive] = useState<'setup' | 'running' | 'result'>('setup');
  const [chapter, setChapter] = useState(chapterId || BUSINESS_LAW_CHAPTERS[0].id);
  const [duration, setDuration] = useState(30);
  const [questionCount, setQuestionCount] = useState(10);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [results, setResults] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });

  const pool = useMemo(() => {
    const filtered = BUSINESS_LAW_QUESTIONS.filter((q) => q.chapterId === chapter && q.type === 'mcq');
    return filtered.slice(0, questionCount);
  }, [chapter, questionCount]);

  const start = () => {
    setAnswers({});
    setResults({ correct: 0, total: pool.length });
    setActive('running');
  };

  const submit = () => {
    let correct = 0;
    pool.forEach((q) => {
      if (answers[q.id] && q.options?.some((o) => o.correct && o.id === answers[q.id])) correct++;
    });
    setResults({ correct, total: pool.length });
    setActive('result');
  };

  if (active === 'setup') {
    return (
      <div className="space-y-4">
        <SectionTitle title="Exam Simulator" subtitle="Timed mock exam — CA Foundation Business Laws" icon={<Icon name="Timer" />} />
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <label className="text-sm font-semibold text-[var(--text-primary)]">Chapter</label>
            <select
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm"
            >
              {BUSINESS_LAW_CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
              ))}
            </select>

            <label className="mt-4 block text-sm font-semibold text-[var(--text-primary)]">Questions: {questionCount}</label>
            <input type="range" min="5" max="20" value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))} className="mt-2 w-full accent-[var(--accent)]" />

            <label className="mt-4 block text-sm font-semibold text-[var(--text-primary)]">Duration: {duration} min</label>
            <input type="range" min="10" max="60" value={duration} onChange={(e) => setDuration(Number(e.target.value))} className="mt-2 w-full accent-[var(--accent)]" />
          </Card>

          <Card>
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <Icon name="Timer" size={48} className="text-[var(--accent)]" />
              <div className="text-center">
                <div className="text-lg font-bold text-[var(--text-primary)]">{questionCount} MCQs · {duration} min</div>
                <div className="text-xs text-[var(--text-muted)]">{chapter} chapter questions</div>
              </div>
              <Button onClick={start} className="w-full">Start Exam</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (active === 'running') {
    const currentIdx = Object.keys(answers).length;
    if (currentIdx >= pool.length) {
      submit();
      return null;
    }
    const q = pool[currentIdx];
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-[var(--text-primary)]">
            Q{currentIdx + 1} / {pool.length}
          </div>
          <Badge tone="sky">{q.marks} marks</Badge>
        </div>
        <Card>
          <div className="text-sm font-semibold text-[var(--text-primary)]">{q.question}</div>
          <div className="mt-3 space-y-2">
            {q.options?.map((opt) => (
              <button
                key={opt.id}
                onClick={() => setAnswers({ ...answers, [q.id]: opt.id })}
                className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-sm transition ${
                  answers[q.id] === opt.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                <span className="grid h-6 w-6 place-items-center rounded-full border text-xs font-bold">{opt.id}</span>
                {opt.text}
              </button>
            ))}
          </div>
        </Card>
        <div className="flex justify-between">
          <Button variant="ghost" onClick={submit}>Submit Exam</Button>
          <Button onClick={() => setAnswers({ ...answers, [q.id]: answers[q.id] || '' })}>Confirm & Next</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <SectionTitle title="Exam Results" subtitle="Your exam summary" icon={<Icon name="BarChart3" />} />
      <Card className="text-center">
        <div className="text-4xl font-extrabold text-[var(--accent)]">{results.correct}/{results.total}</div>
        <div className="mt-1 text-sm text-[var(--text-muted)]">
          {Math.round((results.correct / results.total) * 100)}% score
        </div>
        <div className="mt-3 flex justify-center gap-2">
          <Badge tone={results.correct / results.total >= 0.6 ? 'green' : 'gold'}>
            {results.correct / results.total >= 0.6 ? 'Pass' : 'Needs Improvement'}
          </Badge>
        </div>
      </Card>
      <div className="grid gap-2 sm:grid-cols-2">
        {pool.map((q) => (
          <Card key={q.id} className="!p-3">
            <div className="text-xs font-semibold text-[var(--text-primary)] line-clamp-2">{q.question}</div>
            <div className="mt-1 text-xs text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--accent)]">Your answer:</span> {answers[q.id] || '—'}
              <span className="ml-2 font-semibold text-[var(--accent2)]">Correct:</span>
              {q.options?.find((o) => o.correct)?.id}
            </div>
          </Card>
        ))}
      </div>
      <div className="flex justify-center gap-2">
        <Button onClick={() => setActive('setup')}>Retake Exam</Button>
        {onNavigate && <Button variant="ghost" onClick={() => onNavigate('bl-questions')}>Back to Question Bank</Button>}
      </div>
    </div>
  );
}

// ── Mistake Intelligence ─────────────────────────────────────────────────────
export function BlMistakeIntelligence({ onNavigate }: { onNavigate?: (id: string) => void }) {
  // Simulated mistake tracking — in production this comes from localStorage/attempt data
  const [mistakes, setMistakes] = useState<Record<string, number>>(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('bl-mistakes') : null;
    return stored ? JSON.parse(stored) : {};
  });

  const chapterMistakeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.entries(mistakes).forEach(([qid, count]) => {
      const q = BUSINESS_LAW_QUESTIONS.find((q) => q.id === qid);
      if (q) counts[q.chapterId] = (counts[q.chapterId] || 0) + count;
    });
    return counts;
  }, [mistakes]);

  const totalMistakes = Object.values(mistakes).reduce((a, b) => a + b, 0);
  const topMistakes = Object.entries(mistakes).sort((a, b) => b[1] - a[1]).slice(0, 5);

  const recordMistake = (qid: string) => {
    setMistakes((prev) => {
      const next = { ...prev, [qid]: (prev[qid] || 0) + 1 };
      if (typeof window !== 'undefined') window.localStorage.setItem('bl-mistakes', JSON.stringify(next));
      return next;
    });
  };

  const clearMistakes = () => {
    setMistakes({});
    if (typeof window !== 'undefined') window.localStorage.removeItem('bl-mistakes');
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="Mistake Intelligence" subtitle="Track repeated mistakes and focus your revision" icon={<Icon name="Brain" />} />

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="text-center">
          <div className="text-2xl font-extrabold text-[var(--accent)]">{totalMistakes}</div>
          <div className="text-xs text-[var(--text-muted)]">Total Mistakes Tracked</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-extrabold text-[var(--accent2)]">{Object.keys(mistakes).length}</div>
          <div className="text-xs text-[var(--text-muted)]">Unique Mistake Topics</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-extrabold text-[var(--accent3)]">{Object.keys(chapterMistakeCounts).length}</div>
          <div className="text-xs text-[var(--text-muted)]">Chapters Affected</div>
        </Card>
      </div>

      {/* Weak chapters */}
      {Object.keys(chapterMistakeCounts).length > 0 && (
        <div>
          <SectionTitle title="Weak Chapters" subtitle="Chapters with the most mistakes" icon={<Icon name="AlertTriangle" />} />
          <div className="space-y-2">
            {Object.entries(chapterMistakeCounts).sort((a, b) => b[1] - a[1]).map(([cid, count]) => {
              const ch = BUSINESS_LAW_CHAPTERS.find((c) => c.id === cid)!;
              const max = Math.max(...Object.values(chapterMistakeCounts));
              return (
                <Card key={cid} className="!p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{ch.title}</div>
                    <Badge tone="rose">{count} mistakes</Badge>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-[var(--bg-card-hover)]">
                    <div className="h-full rounded-full bg-[var(--accent)]" style={{ width: `${(count / max) * 100}%` }} />
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Top mistakes */}
      {topMistakes.length > 0 && (
        <div>
          <SectionTitle title="Top Mistake Topics" subtitle="Most frequently incorrect questions" icon={<Icon name="History" />} />
          <div className="space-y-2">
            {topMistakes.map(([qid, count]) => {
              const q = BUSINESS_LAW_QUESTIONS.find((q) => q.id === qid)!;
              return (
                <Card key={qid} className="!p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-semibold text-[var(--text-primary)] line-clamp-2">{q.question}</div>
                    <Badge tone="rose">{count}×</Badge>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent2)]">Correct answer:</span> {q.options?.find((o) => o.correct)?.text || q.answer}
                  </div>
                  <button
                    onClick={() => recordMistake(qid)}
                    className="mt-1.5 text-[11px] font-semibold text-[var(--accent-rose)] hover:underline"
                  >
                    + Mark again
                  </button>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* CTA */}
      <Card className="!p-4 text-center">
        <Icon name="Lightbulb" size={32} className="mx-auto text-[var(--accent)]" />
        <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">Focus your revision</div>
        <p className="mt-1 text-xs text-[var(--text-muted)]">Practice the questions you've gotten wrong most often.</p>
        <div className="mt-3 flex justify-center gap-2">
          {onNavigate && <Button className="" onClick={() => onNavigate('bl-questions')}>Practice Mistakes</Button>}
          {totalMistakes > 0 && (
            <Button variant="ghost" className="" onClick={clearMistakes}>Clear All Mistakes</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
