import { useEffect, useMemo, useState } from 'react';
import { Card, Badge, Button, Modal, Empty, Tabs } from './ui';
import { Icon } from './icons';
import { ALL_QUESTIONS } from '../data/questions';
import { COURSES, LIVE_COURSES } from '../data/catalog';
import { attachLocal, progress } from '../lib/storage';
import { fetchQuestions } from '../lib/api';
import { clsx } from '../lib/format';
import type { Question, QuestionSource, QuestionType, ExamAttempt } from '../types';

const TYPE_LABELS: Record<QuestionType, string> = { mcq: 'MCQ', practical: 'Practical', theory: 'Theory', 'case-study': 'Case Study', descriptive: 'Descriptive', numerical: 'Numerical' };
const SOURCE_LABELS: Record<QuestionSource, string> = { pyq: 'PYQ', rtp: 'RTP', mtp: 'MTP', practice: 'Practice', study: 'Study' };

export function QuestionVault({ focusId }: { focusId?: string }) {
  const [items, setItems] = useState<Question[]>(() => attachLocal(ALL_QUESTIONS));
  const [live, setLive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [course, setCourse] = useState('all');
  const [subject, setSubject] = useState('all');
  const [type, setType] = useState('all');
  const [source, setSource] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [attempt, setAttempt] = useState('all');
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<Question | null>(null);

  // Fetch from the Cloudflare Worker (with graceful fallback to local seed)
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchQuestions({ course: course === 'all' ? undefined : course, type: type === 'all' ? undefined : type, attempt: attempt === 'all' ? undefined : attempt })
      .then(({ items: fetched, live: isLive }) => {
        if (cancelled) return;
        setItems(attachLocal(fetched));
        setLive(isLive);
      })
      .catch(() => {
        if (!cancelled) { setItems(attachLocal(ALL_QUESTIONS)); setLive(false); }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [course, type, attempt]);

  const subjects = useMemo(() => {
    if (course === 'all') return [] as { id: string; title: string }[];
    const c = COURSES.find((x) => x.id === course);
    return c ? c.groups.flatMap((g) => g.subjects.map((s) => ({ id: s.id, title: s.title }))) : [];
  }, [course]);

  const filtered = useMemo(() => {
    return items.filter((it) => {
      if (course !== 'all' && it.course !== course) return false;
      if (subject !== 'all' && it.subjectId !== subject) return false;
      if (type !== 'all' && it.type !== type) return false;
      if (source !== 'all' && it.source !== source) return false;
      if (difficulty !== 'all' && it.difficulty !== difficulty) return false;
      if (attempt !== 'all' && it.attempt !== attempt) return false;
      if (q && !`${it.question} ${it.tags?.join(' ')}`.toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
  }, [items, course, subject, type, source, difficulty, attempt, q]);

  function toggleBm(id: string) {
    const nb = progress.toggleBookmark(id);
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, bookmarked: nb.includes(id) } : x)));
  }
  function saveNote(id: string, text: string) {
    progress.setNote(id, text);
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, note: text } : x)));
  }

  const initial = focusId ? items.find((x) => x.id === focusId) ?? null : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--accent)]">Question Vault</h1>
          <p className="text-sm text-[var(--text-muted)]">Advanced question search · {filtered.length} of {items.length} questions · AI-ingested & verified</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={live ? 'green' : 'gold'}>{live ? '● Live (D1)' : '● Local'}</Badge>
          {loading && <Badge tone="neutral">Loading…</Badge>}
        </div>
      </div>

      {/* Filters */}
      <Card hover={false} className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <Select label="Course" value={course} onChange={(v) => { setCourse(v); setSubject('all'); }} options={[{ id: 'all', t: 'All Courses' }, ...LIVE_COURSES.map((c) => ({ id: c.id, t: c.title }))]} />
          <Select label="Subject" value={subject} onChange={setSubject} options={[{ id: 'all', t: 'All Subjects' }, ...subjects.map((s) => ({ id: s.id, t: s.title }))]} disabled={!subjects.length} />
          <Select label="Type" value={type} onChange={setType} options={[{ id: 'all', t: 'All Types' }, ...Object.entries(TYPE_LABELS).map(([id, t]) => ({ id, t }))]} />
          <Select label="Source" value={source} onChange={setSource} options={[{ id: 'all', t: 'All Sources' }, ...Object.entries(SOURCE_LABELS).map(([id, t]) => ({ id, t }))]} />
          <Select label="Difficulty" value={difficulty} onChange={setDifficulty} options={[{ id: 'all', t: 'All' }, { id: 'easy', t: 'Easy' }, { id: 'medium', t: 'Medium' }, { id: 'hard', t: 'Hard' }]} />
          <Select label="Exam Attempt" value={attempt} onChange={setAttempt} options={[{ id: 'all', t: 'All Attempts' }, ...(['Nov 2026', 'May 2026', 'Sep 2026', 'May 2027'] as ExamAttempt[]).map((a) => ({ id: a, t: a }))]} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search question / tags…" className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
          <div className="flex items-end">
            <Button variant="outline" className="w-full" onClick={() => { setCourse('all'); setSubject('all'); setType('all'); setSource('all'); setDifficulty('all'); setAttempt('all'); setQ(''); }}>Reset</Button>
          </div>
        </div>
      </Card>

      {/* List */}
      <div className="space-y-2">
        {filtered.length === 0 && <Empty title="No questions match" body="Adjust filters or wait for the ingestion engine to add more verified items." />}
        {filtered.map((it) => (
          <Card key={it.id} onClick={() => setOpen(it)} className="p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone={it.type === 'mcq' ? 'teal' : it.type === 'case-study' ? 'violet' : it.type === 'practical' || it.type === 'numerical' ? 'sky' : 'gold'}>{TYPE_LABELS[it.type]}</Badge>
                  <Badge tone="neutral">{SOURCE_LABELS[it.source]}</Badge>
                  <Badge tone="neutral">{it.attempt}</Badge>
                  <Badge tone={it.difficulty === 'hard' ? 'rose' : it.difficulty === 'medium' ? 'gold' : 'green'}>{it.difficulty}</Badge>
                  <Badge tone="neutral">{it.marks} marks</Badge>
                </div>
                <div className="mt-1.5 line-clamp-2 text-sm text-[var(--text-primary)]">{it.question}</div>
                <div className="mt-1 text-[11px] text-[var(--text-muted)]">{courseTitle(it.course)} · {it.topic}</div>
              </div>
              <button onClick={(e) => { e.stopPropagation(); toggleBm(it.id); }} className={clsx('shrink-0 rounded-lg p-2', it.bookmarked ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] hover:bg-white/10')}>
                <Icon name="Bookmark" size={18} />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {(open || initial) && <QuestionDetail q={open ?? initial!} onClose={() => setOpen(null)} onToggleBm={toggleBm} onSaveNote={saveNote} />}
    </div>
  );
}

function QuestionDetail({ q, onClose, onToggleBm, onSaveNote }: { q: Question; onClose: () => void; onToggleBm: (id: string) => void; onSaveNote: (id: string, t: string) => void }) {
  const [tab, setTab] = useState<'answer' | 'explain' | 'notes'>('answer');
  const [note, setNote] = useState(q.note ?? '');
  return (
    <Modal title="Question Detail" onClose={onClose} wide>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone="teal">{TYPE_LABELS[q.type]}</Badge>
          <Badge tone="neutral">{SOURCE_LABELS[q.source]}</Badge>
          <Badge tone="neutral">{q.attempt}</Badge>
          <Badge tone="neutral">{q.marks} marks</Badge>
          <Badge tone="neutral">{courseTitle(q.course)}</Badge>
          <button onClick={() => onToggleBm(q.id)} className={clsx('ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold', q.bookmarked ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-white/10 text-[var(--text-muted)]')}>
            <Icon name="Bookmark" size={12} /> {q.bookmarked ? 'Saved' : 'Save'}
          </button>
        </div>

        <div className="rounded-xl bg-white/5 p-3 text-sm text-[var(--text-primary)]">{q.question}</div>

        {q.options && (
          <div className="grid gap-1 text-sm">
            {q.options.map((o) => (
              <div key={o.id} className={clsx('rounded-lg border p-2', o.correct ? 'border-[var(--accent2)] bg-[var(--accent2-soft)] text-[var(--accent2)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>
                {o.id.toUpperCase()}. {o.text}
              </div>
            ))}
          </div>
        )}

        <Tabs active={tab} onChange={(t) => setTab(t as any)} tabs={[{ id: 'answer', label: 'Suggested Answer' }, { id: 'explain', label: 'Explanation' }, { id: 'notes', label: 'My Notes' }]} />

        {tab === 'answer' && <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-sm text-[var(--text-secondary)]">{q.suggestedAnswer}</div>}
        {tab === 'explain' && (
          <div className="space-y-2">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-sm text-[var(--text-secondary)]">{q.explanation}</div>
            <div className="rounded-xl bg-[var(--accent2-soft)] p-3 text-xs text-[var(--accent2)]"><Icon name="AlertTriangle" size={13} className="mr-1 inline" /> Applicability: {q.applicability}</div>
          </div>
        )}
        {tab === 'notes' && (
          <div className="space-y-2">
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add your personal note for this question…" className="h-24 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
            <Button onClick={() => onSaveNote(q.id, note)}>Save Note</Button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function Select({ label, value, onChange, options, disabled }: { label: string; value: string; onChange: (v: string) => void; options: { id: string; t: string }[]; disabled?: boolean }) {
  return (
    <label className="block">
      <span className="mb-1 block text-[11px] font-semibold text-[var(--text-muted)]">{label}</span>
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)] disabled:opacity-50">
        {options.map((o) => <option key={o.id} value={o.id}>{o.t}</option>)}
      </select>
    </label>
  );
}

function courseTitle(id: string) {
  return COURSES.find((c) => c.id === id)?.short ?? id;
}
