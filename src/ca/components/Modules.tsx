import { useEffect, useState } from 'react';
import { Card, Badge, Button, Progress, Empty } from './ui';
import { Icon } from './icons';
import { COURSES, LIVE_COURSES, ICAI_LINKS } from '../data/catalog';
import { QUESTIONS } from '../data/questions';
import { FORMULAS, EXAM_UPDATES } from '../data/seed';
import { progress } from '../lib/storage';
import { clsx } from '../lib/format';

// ── Study Material ─────────────────────────────────────────────────────────────
export function StudyMaterial() {
  const [course, setCourse] = useState('intermediate');
  const c = COURSES.find((x) => x.id === course)!;
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">Study Material</h1>
        <p className="text-sm text-[var(--text-muted)]">Chapter-wise notes, summaries and key points across the CA curriculum.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {LIVE_COURSES.map((x) => (
          <button key={x.id} onClick={() => setCourse(x.id)} className={clsx('rounded-xl border px-3 py-1.5 text-sm', course === x.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{x.title}</button>
        ))}
      </div>
      <div className="space-y-3">
        {c.groups.map((g) => (
          <Card key={g.id} hover={false}>
            <div className="mb-2 text-xs font-bold uppercase text-[var(--text-muted)]">{g.title}</div>
            {g.subjects.map((s) => (
              <div key={s.id} className="mb-2">
                <div className="text-sm font-semibold text-[var(--text-primary)]">{s.code} · {s.title}</div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {s.chapters.map((ch) => <Badge key={ch.id} tone="neutral">Ch.{ch.no} {ch.title}</Badge>)}
                </div>
              </div>
            ))}
          </Card>
        ))}
      </div>
      <div className="text-[11px] text-[var(--text-muted)]">Material mirrors ICAI study-material editions; we link the official source rather than re-host PDFs. Auto-generated summaries come from the Content Engine.</div>
    </div>
  );
}

// ── Notes ──────────────────────────────────────────────────────────────────────
export function Notes() {
  const [notes, setNotes] = useState<Record<string, string>>({});
  useEffect(() => setNotes(progress.notes()), []);
  const entries = Object.entries(notes);
  const [text, setText] = useState('');
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">My Notes</h1>
        <p className="text-sm text-[var(--text-muted)]">Personal notes saved against questions & chapters (stored locally).</p>
      </div>
      <div className="flex gap-2">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a quick note…" className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
        <Button size="sm" onClick={() => { if (text) { progress.setNote('n' + Date.now(), text); setNotes(progress.notes()); setText(''); } }}>Save</Button>
      </div>
      {entries.length === 0 ? <Empty title="No notes yet" body="Open any question in the Vault and add a personal note." /> : (
        <div className="space-y-2">
          {entries.map(([id, t]) => (
            <Card key={id} className="p-3">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm text-[var(--text-secondary)]">{t}</p>
                <button onClick={() => { progress.setNote(id, ''); const n = progress.notes(); delete (n as any)[id]; setNotes(n); }} className="text-[var(--text-muted)] hover:text-[var(--accent-rose)]">✕</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Previous Papers ────────────────────────────────────────────────────────────
const ATTEMPTS = ['Nov 2026', 'May 2026', 'Sep 2026', 'Nov 2025', 'May 2025'];
export function PreviousPapers() {
  const [course, setCourse] = useState('intermediate');
  const c = COURSES.find((x) => x.id === course)!;
  const papers = c.groups.flatMap((g) => g.subjects).flatMap((s) => ATTEMPTS.map((a) => ({ paper: s.code, subject: s.title, attempt: a })));
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent3)]">Previous Year Papers</h1>
        <p className="text-sm text-[var(--text-muted)]">Official ICAI question papers — linked, never re-hosted. {c.title}.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {LIVE_COURSES.map((x) => (
          <button key={x.id} onClick={() => setCourse(x.id)} className={clsx('rounded-xl border px-3 py-1.5 text-sm', course === x.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{x.title}</button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {papers.map((p, i) => (
          <a key={i} href={ICAI_LINKS.papers} target="_blank" rel="noreferrer" className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 hover:border-[var(--border-strong)]">
            <div className="flex items-center justify-between"><Badge tone="gold">{p.attempt}</Badge><Icon name="Globe" size={14} className="text-[var(--accent2)]" /></div>
            <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{p.paper} · {p.subject}</div>
            <div className="text-[11px] text-[var(--text-muted)]">View official PDF ↗</div>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── RTP / MTP ─────────────────────────────────────────────────────────────────
function RtpMtp({ kind }: { kind: 'rtp' | 'mtp' }) {
  const [course, setCourse] = useState('intermediate');
  const c = COURSES.find((x) => x.id === course)!;
  const items = c.groups.flatMap((g) => g.subjects).flatMap((s) => ['May 2027', 'Nov 2026'].map((a) => ({ subject: s.title, attempt: a })));
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent2)]">{kind.toUpperCase()} — {kind === 'rtp' ? 'Revision Test Papers' : 'Mock Test Papers'}</h1>
        <p className="text-sm text-[var(--text-muted)]">Sourced from ICAI BoS portal. <a href={ICAI_LINKS.bos} target="_blank" rel="noreferrer" className="text-[var(--accent2)] underline">Open BoS ↗</a></p>
      </div>
      <div className="flex flex-wrap gap-2">
        {LIVE_COURSES.map((x) => (
          <button key={x.id} onClick={() => setCourse(x.id)} className={clsx('rounded-xl border px-3 py-1.5 text-sm', course === x.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]')}>{x.title}</button>
        ))}
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <a key={i} href={ICAI_LINKS.bos} target="_blank" rel="noreferrer" className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 hover:border-[var(--border-strong)]">
            <Badge tone="teal">{kind.toUpperCase()} {it.attempt}</Badge>
            <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{it.subject}</div>
            <div className="text-[11px] text-[var(--text-muted)]">BoS portal ↗</div>
          </a>
        ))}
      </div>
    </div>
  );
}
export function Rtp() { return <RtpMtp kind="rtp" />; }
export function Mtp() { return <RtpMtp kind="mtp" />; }

// ── MCQ Practice ──────────────────────────────────────────────────────────────
export function McqPractice() {
  const mcqs = QUESTIONS.filter((q) => q.type === 'mcq');
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = mcqs[i];
  function next() {
    if (picked && q.options?.find((o) => o.correct)?.id === picked) setScore((s) => s + 1);
    if (i + 1 >= mcqs.length) { setDone(true); return; }
    setI(i + 1); setPicked(null);
  }
  if (done) return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold text-[var(--accent)]">MCQ Practice</h1>
      <Card className="text-center"><div className="text-4xl font-extrabold text-[var(--accent)]">{score}/{mcqs.length}</div><div className="text-sm text-[var(--text-muted)]">Practice set complete</div><Button className="mt-3" onClick={() => { setI(0); setPicked(null); setScore(0); setDone(false); }}>Restart</Button></Card>
    </div>
  );
  if (!q) return <Empty title="No MCQs" />;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">MCQ Practice</h1>
        <Badge tone="teal">Q {i + 1}/{mcqs.length}</Badge>
      </div>
      <Card>
        <div className="flex flex-wrap gap-1.5">
          <Badge tone="gold">{q.source.toUpperCase()}</Badge><Badge tone="neutral">{q.attempt}</Badge><Badge tone="neutral">{q.marks} marks</Badge>
        </div>
        <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{q.question}</div>
        <div className="mt-3 grid gap-2">
          {q.options?.map((o) => (
            <button key={o.id} onClick={() => setPicked(o.id)} className={clsx('rounded-xl border p-3 text-left text-sm', picked === o.id ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] hover:bg-white/5')}>{o.id.toUpperCase()}. {o.text}</button>
          ))}
        </div>
        {picked && <div className="mt-3 rounded-xl bg-white/5 p-2 text-xs text-[var(--text-secondary)]">{q.explanation}</div>}
        <div className="mt-3 flex justify-end"><Button onClick={next} disabled={!picked}>Next</Button></div>
      </Card>
    </div>
  );
}

// ── Revision Planner ───────────────────────────────────────────────────────────
export function RevisionPlanner() {
  const [plan, setPlan] = useState(progress.revisionPlan());
  function toggle(id: string) {
    const n = plan.map((p) => p.id === id ? { ...p, done: !p.done } : p);
    setPlan(n); progress.setRevisionPlan(n);
  }
  function add() {
    const n = [...plan, { id: 'r' + Date.now(), title: 'Revise weak chapter', days: 3, done: false }];
    setPlan(n); progress.setRevisionPlan(n);
  }
  const pct = plan.length ? Math.round((plan.filter((p) => p.done).length / plan.length) * 100) : 0;
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div><h1 className="text-2xl font-extrabold text-[var(--accent2)]">Revision Planner</h1><p className="text-sm text-[var(--text-muted)]">Smart, spaced revision schedule.</p></div>
        <Button size="sm" onClick={add}>+ Add Task</Button>
      </div>
      <Card>
        <div className="mb-2 flex items-center justify-between text-sm"><span className="text-[var(--text-secondary)]">Overall progress</span><span className="font-bold text-[var(--accent2)]">{pct}%</span></div>
        <Progress value={pct} color="var(--accent2)" />
      </Card>
      <div className="space-y-2">
        {plan.length === 0 && <Empty title="No plan yet" body="Add revision tasks or let the AI Study Planner build one for you." />}
        {plan.map((p) => (
          <button key={p.id} onClick={() => toggle(p.id)} className={clsx('flex w-full items-center gap-3 rounded-xl border p-3 text-left', p.done ? 'border-[var(--accent2)] bg-[var(--accent2-soft)]' : 'border-[var(--border-subtle)]')}>
            <Icon name={p.done ? 'CheckCircle2' : 'Circle'} size={18} className={p.done ? 'text-[var(--accent2)]' : 'text-[var(--text-muted)]'} />
            <div className="flex-1"><div className="text-sm font-semibold text-[var(--text-primary)]">{p.title}</div><div className="text-[11px] text-[var(--text-muted)]">{p.days} day window</div></div>
            {p.done && <Badge tone="green">Done</Badge>}
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Exam Updates ───────────────────────────────────────────────────────────────
export function ExamUpdates() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">Exam Updates</h1>
        <p className="text-sm text-[var(--text-muted)]">Official ICAI announcements, syllabus & amendment tracking.</p>
      </div>
      <div className="space-y-2">
        {EXAM_UPDATES.map((e, i) => (
          <a key={i} href={e.link} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 hover:border-[var(--border-strong)]">
            <div><div className="text-sm font-semibold text-[var(--text-primary)]">{e.title}</div><div className="text-[11px] text-[var(--text-muted)]">{e.date}</div></div>
            <Badge tone="sky">{e.tag}</Badge>
          </a>
        ))}
      </div>
    </div>
  );
}

// ── Student Community ──────────────────────────────────────────────────────────
export function Community() {
  const [threads, setThreads] = useState([
    { id: 1, author: 'Ishita', title: 'Doubt: Section 54F exemption limit?', replies: 4, tag: 'Tax' },
    { id: 2, author: 'Rohan', title: 'Best approach for Ind AS 109 SPPI?', replies: 7, tag: 'Final FR' },
    { id: 3, author: 'Meera', title: 'RTP May 2027 discussion thread', replies: 12, tag: 'Inter' },
  ]);
  const [title, setTitle] = useState('');
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent3)]">Student Community</h1>
        <p className="text-sm text-[var(--text-muted)]">Discussion & doubt solving with fellow CA aspirants.</p>
      </div>
      <div className="flex gap-2">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Start a discussion…" className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
        <Button size="sm" onClick={() => { if (title) { setThreads([{ id: Date.now(), author: 'You', title, replies: 0, tag: 'General' }, ...threads]); setTitle(''); } }}>Post</Button>
      </div>
      <div className="space-y-2">
        {threads.map((t) => (
          <Card key={t.id} className="p-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-semibold text-[var(--text-primary)]">{t.title}</div>
              <Badge tone="teal">{t.tag}</Badge>
            </div>
            <div className="mt-1 text-[11px] text-[var(--text-muted)]">{t.author} · {t.replies} replies</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Tax Library ────────────────────────────────────────────────────────────────
export function TaxLibrary({ onTools }: { onTools: (id: string) => void }) {
  const sections = [
    { t: 'Income Tax — Basics', d: 'Residential status, income heads, deductions (Ch. VI-A).', tool: 'income-tax' },
    { t: 'Capital Gains', d: 'Sections 45–55, 54/54F/54EC exemptions, indexation.', tool: 'capital-gains' },
    { t: 'TDS / TCS', d: 'Section-wise deduction & compliance.', tool: 'tds' },
    { t: 'GST — Levy & Registration', d: 'CGST/IGST, place of supply, registration.', tool: 'gst' },
    { t: 'GST — Returns & ITC', d: 'Section 17(5) blocked credits, returns.', tool: 'gst' },
    { t: 'Finance Act & Amendments', d: 'Year-wise applicability tracker.', tool: 'income-tax' },
  ];
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">Tax Library</h1>
        <p className="text-sm text-[var(--text-muted)]">Income Tax & GST reference with applicability, calculators and official ICAI/CBDT links.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {sections.map((s) => (
          <Card key={s.t} className="p-3">
            <div className="text-sm font-semibold text-[var(--text-primary)]">{s.t}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{s.d}</div>
            <Button size="sm" variant="outline" className="mt-2" onClick={() => onTools(s.tool)}>Open Tool →</Button>
          </Card>
        ))}
      </div>
      <a href={ICAI_LINKS.students} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-[var(--accent2)] underline">Official ICAI Students Portal ↗</a>
    </div>
  );
}

// ── Accounts Practice ───────────────────────────────────────────────────────────
export function AccountsPractice({ onTools }: { onTools: (id: string) => void }) {
  const tools = [['journal', 'Journal Entry Practice'], ['trial-balance', 'Trial Balance'], ['balance-sheet', 'Balance Sheet'], ['cash-flow', 'Cash Flow Statement'], ['depreciation', 'Depreciation'], ['ratio', 'Ratio Analysis']];
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent3)]">Accounts Practice</h1>
        <p className="text-sm text-[var(--text-muted)]">Practical accounting worksheets with live calculations.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map(([id, t]) => (
          <button key={id} onClick={() => onTools(id as string)} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 text-left text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]">{t} →</button>
        ))}
      </div>
    </div>
  );
}

// ── Audit Library ──────────────────────────────────────────────────────────────
export function AuditLibrary({ onTools }: { onTools: (id: string) => void }) {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent2)]">Audit Library</h1>
        <p className="text-sm text-[var(--text-muted)]">Standards on Auditing (SA) reference & audit checklists.</p>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        <button onClick={() => onTools('sa-reference')} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 text-left text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]">SA Reference (SA 200–720) →</button>
        <button onClick={() => onTools('audit-checklist')} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 text-left text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]">Audit Checklist Builder →</button>
      </div>
    </div>
  );
}

// ── Formula Book ───────────────────────────────────────────────────────────────
export function FormulaBook() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent)]">Formula Book</h1>
        <p className="text-sm text-[var(--text-muted)]">Key formulas across all CA subjects.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {FORMULAS.map((f) => (
          <Card key={f.subject} hover={false}>
            <div className="mb-2 text-sm font-bold text-[var(--accent)]">{f.subject}</div>
            <div className="space-y-1.5">
              {f.items.map((it) => (
                <div key={it.name} className="rounded-lg bg-white/5 p-2"><div className="text-xs font-semibold text-[var(--text-secondary)]">{it.name}</div><div className="font-mono text-[11px] text-[var(--accent2)]">{it.formula}</div></div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Default router: single lazy-loaded component for all secondary modules
export default function ModuleRouter({ route, onTools }: { route: string; onTools?: (id: string) => void }) {
  switch (route) {
    case 'study': return <StudyMaterial />;
    case 'notes': return <Notes />;
    case 'previous-papers': return <PreviousPapers />;
    case 'rtp': return <Rtp />;
    case 'mtp': return <Mtp />;
    case 'mcq': return <McqPractice />;
    case 'revision': return <RevisionPlanner />;
    case 'exam-updates': return <ExamUpdates />;
    case 'community': return <Community />;
    case 'formula-book': return <FormulaBook />;
    case 'tax-library': return <TaxLibrary onTools={onTools ?? (() => {})} />;
    case 'accounts': return <AccountsPractice onTools={onTools ?? (() => {})} />;
    case 'audit': return <AuditLibrary onTools={onTools ?? (() => {})} />;
    default: return <Empty title="Coming soon" body="This module is still being built." />;
  }
}
