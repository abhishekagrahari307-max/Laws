import { useEffect, useMemo, useState } from 'react';
import { Card, Badge, Button, Progress } from './ui';
import { Icon } from './icons';
import { COURSES, LIVE_COURSES } from '../data/catalog';
import { QUESTIONS } from '../data/questions';
import { progress, type TestAttempt } from '../lib/storage';
import { clsx } from '../lib/format';
import type { Question } from '../types';

type Phase = 'config' | 'run' | 'result';

export function MockTests({ preset }: { preset?: { courseId?: string; subjectId?: string; chapterId?: string } }) {
  const [phase, setPhase] = useState<Phase>('config');
  const [course, setCourse] = useState(preset?.courseId ?? 'intermediate');
  const [subject, setSubject] = useState(preset?.subjectId ?? 'all');
  const [chapter, setChapter] = useState(preset?.chapterId ?? 'all');
  const [difficulty, setDifficulty] = useState('all');
  const [duration, setDuration] = useState(60);
  const [test, setTest] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secsLeft, setSecsLeft] = useState(duration * 60);
  const [result, setResult] = useState<TestAttempt | null>(null);

  const subjects = useMemo(() => {
    const c = COURSES.find((x) => x.id === course);
    return c ? c.groups.flatMap((g) => g.subjects) : [];
  }, [course]);
  const chapters = useMemo(() => {
    const s = subjects.find((x) => x.id === subject);
    return s ? s.chapters : [];
  }, [subject, subjects]);

  function buildTest() {
    let pool = QUESTIONS.filter((q) => {
      if (q.course !== course) return false;
      if (subject !== 'all' && q.subjectId !== subject) return false;
      if (chapter !== 'all' && q.chapterId !== chapter) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });
    if (pool.length < 5) pool = QUESTIONS.filter((q) => q.course === course).concat(pool);
    const t = pool.slice(0, 10);
    setTest(t.length ? t : QUESTIONS.slice(0, 8));
    setSecsLeft(duration * 60);
    setIdx(0);
    setAnswers({});
    setPhase('run');
  }

  useEffect(() => {
    if (phase !== 'run') return;
    if (secsLeft <= 0) { finish(); return; }
    const t = setTimeout(() => setSecsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secsLeft, phase]);

  function finish() {
    let correct = 0, wrong = 0, unattempted = 0, scored = 0, total = 0;
    const weak = new Set<string>();
    test.forEach((q) => {
      total += q.marks;
      const a = answers[q.id];
      if (!a) { unattempted++; return; }
      if (q.type === 'mcq') {
        const right = q.options?.find((o) => o.correct)?.id;
        if (a === right) { correct++; scored += q.marks; }
        else { wrong++; weak.add(q.subjectId); }
      } else {
        // Descriptive/practical: not auto-graded. Flag for AI-assisted review only.
        unattempted++;
      }
    });
    const attempt: TestAttempt = {
      id: 't' + Date.now(),
      title: `${courseTitle(course)} ${subject === 'all' ? 'Mixed' : subjectTitle(subject)} Test`,
      course: courseTitle(course),
      subject: subject === 'all' ? 'Mixed' : subjectTitle(subject),
      totalMarks: total,
      scored,
      total: test.length,
      correct, wrong, unattempted,
      durationMin: duration,
      date: new Date().toISOString(),
      weakChapters: [...weak],
    };
    progress.addAttempt(attempt);
    setResult(attempt);
    setPhase('result');
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent3)]">Test Series</h1>
        <p className="text-sm text-[var(--text-muted)]">Auto-generated mock tests from the verified Question Vault. MCQs are auto-evaluated; descriptive answers are flagged for AI-assisted review (not a substitute for ICAI marking).</p>
      </div>

      {phase === 'config' && (
        <Card className="space-y-3">
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            <Sel label="Course" value={course} onChange={(v) => { setCourse(v); setSubject('all'); setChapter('all'); }} opts={LIVE_COURSES.map((c) => ({ id: c.id, t: c.title }))} />
            <Sel label="Subject" value={subject} onChange={(v) => { setSubject(v); setChapter('all'); }} opts={[{ id: 'all', t: 'All Subjects' }, ...subjects.map((s) => ({ id: s.id, t: s.title }))]} />
            <Sel label="Chapter" value={chapter} onChange={setChapter} opts={[{ id: 'all', t: 'All Chapters' }, ...chapters.map((c: any) => ({ id: c.id, t: `Ch.${c.no} ${c.title}` }))]} disabled={!chapters.length} />
            <Sel label="Difficulty" value={difficulty} onChange={setDifficulty} opts={[{ id: 'all', t: 'Any' }, { id: 'easy', t: 'Easy' }, { id: 'medium', t: 'Medium' }, { id: 'hard', t: 'Hard' }]} />
            <Sel label="Duration (min)" value={String(duration)} onChange={(v) => setDuration(+v)} opts={[{ id: '30', t: '30' }, { id: '60', t: '60' }, { id: '120', t: '120' }, { id: '180', t: '180' }]} />
            <div className="flex items-end"><Button className="w-full" onClick={buildTest}>Generate & Start →</Button></div>
          </div>
        </Card>
      )}

      {phase === 'run' && test[idx] && (
        <RunView q={test[idx]} no={idx + 1} total={test.length} secsLeft={secsLeft} answer={answers[test[idx].id]} onAnswer={(a: string) => setAnswers({ ...answers, [test[idx].id]: a })} onNext={() => setIdx((i) => Math.min(i + 1, test.length - 1))} onPrev={() => setIdx((i) => Math.max(i - 1, 0))} onFinish={finish} />
      )}

      {phase === 'result' && result && (
        <ResultView r={result} onRetry={() => setPhase('config')} />
      )}
    </div>
  );
}

function RunView({ q, no, total, secsLeft, answer, onAnswer, onNext, onPrev, onFinish }: any) {
  const mm = String(Math.floor(secsLeft / 60)).padStart(2, '0');
  const ss = String(secsLeft % 60).padStart(2, '0');
  return (
    <Card className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge tone="teal">Q {no}/{total}</Badge>
          <Badge tone="neutral">{q.marks} marks</Badge>
          {q.type !== 'mcq' && <Badge tone="gold">AI-review</Badge>}
        </div>
        <div className={clsx('flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-bold', secsLeft < 60 ? 'bg-[var(--accent-rose-soft)] text-[var(--accent-rose)]' : 'bg-white/5 text-[var(--text-secondary)]')}>
          <Icon name="Timer" size={14} /> {mm}:{ss}
        </div>
      </div>
      <div className="text-sm font-semibold text-[var(--text-primary)]">{q.question}</div>

      {q.type === 'mcq' ? (
        <div className="mt-3 grid gap-2">
          {q.options.map((o: any) => (
            <button key={o.id} onClick={() => onAnswer(o.id)} className={clsx('rounded-xl border p-3 text-left text-sm', answer === o.id ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] hover:bg-white/5')}>
              {o.id.toUpperCase()}. {o.text}
            </button>
          ))}
        </div>
      ) : (
        <textarea placeholder="Type / paste your answer (will be flagged for AI-assisted review)…" className="mt-3 h-40 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
      )}

      <div className="mt-4 flex items-center justify-between">
        <Button variant="outline" onClick={onPrev} disabled={no === 1}>Previous</Button>
        {no === total ? <Button onClick={onFinish}>Finish Test</Button> : <Button onClick={onNext}>Next</Button>}
      </div>
    </Card>
  );
}

function ResultView({ r, onRetry }: { r: TestAttempt; onRetry: () => void }) {
  const pctScore = r.totalMarks ? Math.round((r.scored / r.totalMarks) * 100) : 0;
  const attemptPct = r.total ? Math.round(((r.correct + r.wrong) / r.total) * 100) : 0;
  return (
    <div className="space-y-3">
      <Card className="text-center">
        <div className="text-sm text-[var(--text-muted)]">{r.title}</div>
        <div className="my-2 text-5xl font-extrabold text-[var(--accent)]">{pctScore}%</div>
        <Progress value={pctScore} />
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Mini label="Scored" value={`${r.scored}/${r.totalMarks}`} />
          <Mini label="Correct (MCQ)" value={String(r.correct)} />
          <Mini label="Wrong" value={String(r.wrong)} />
          <Mini label="Attempted" value={`${attemptPct}%`} />
        </div>
      </Card>
      {r.weakChapters.length > 0 && (
        <Card>
          <div className="mb-2 text-sm font-bold text-[var(--text-primary)]">Weak areas to revise</div>
          <div className="flex flex-wrap gap-2">
            {r.weakChapters.map((c) => <Badge key={c} tone="rose">{c}</Badge>)}
          </div>
        </Card>
      )}
      <div className="text-[11px] text-[var(--text-muted)]">Note: only MCQs are auto-graded. Descriptive/practical questions are flagged for AI-assisted review and are not a substitute for official ICAI evaluation.</div>
      <Button onClick={onRetry}>Take Another Test</Button>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white/5 p-2.5">
      <div className="text-lg font-bold text-[var(--text-primary)]">{value}</div>
      <div className="text-[10px] text-[var(--text-muted)]">{label}</div>
    </div>
  );
}

function Sel({ label, value, onChange, opts, disabled }: { label: string; value: string; onChange: (v: string) => void; opts: { id: string; t: string }[]; disabled?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">{label}</span>
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)] disabled:opacity-50">
        {opts.map((o) => <option key={o.id} value={o.id}>{o.t}</option>)}
      </select>
    </label>
  );
}

function courseTitle(id: string) { return COURSES.find((c) => c.id === id)?.short ?? id; }
function subjectTitle(id: string) { return COURSES.flatMap((c) => c.groups).flatMap((g) => g.subjects).find((s) => s.id === id)?.title ?? id; }
