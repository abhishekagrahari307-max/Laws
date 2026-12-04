import { useState } from 'react';
import { Card, Badge, Button, Progress } from './ui';
import { Icon } from './icons';
import { COURSES, LIVE_COURSES } from '../data/catalog';
import { QUESTIONS } from '../data/questions';
import { EXAM_UPDATES } from '../data/seed';
import { clsx } from '../lib/format';

const SECTIONS = [
  { id: 'students', label: 'Student Management', icon: 'Users' },
  { id: 'courses', label: 'Course Management', icon: 'GraduationCap' },
  { id: 'subjects', label: 'Subject Management', icon: 'BookOpen' },
  { id: 'chapters', label: 'Chapter Management', icon: 'Layers' },
  { id: 'pdf', label: 'PDF Management', icon: 'FileText' },
  { id: 'questions', label: 'Question Management', icon: 'Database' },
  { id: 'answers', label: 'Answer Management', icon: 'CheckCircle2' },
  { id: 'mock', label: 'Mock Test Management', icon: 'Timer' },
  { id: 'mcq', label: 'MCQ Management', icon: 'ListChecks' },
  { id: 'ai', label: 'AI Configuration', icon: 'Sparkles' },
  { id: 'notif', label: 'Notifications', icon: 'Bell' },
  { id: 'exam', label: 'Exam Updates', icon: 'Globe' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'roles', label: 'User Roles', icon: 'ShieldCheck' },
  { id: 'versions', label: 'Content Version Mgmt', icon: 'RefreshCw' },
];

export function AdminPanel() {
  const [sec, setSec] = useState('students');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--accent)]">Admin Panel</h1>
          <p className="text-sm text-[var(--text-muted)]">Complete management — add content without touching code. PDFs/RTP/MTP/Mock Tests upload straight to the vault.</p>
        </div>
        <Badge tone="teal">Super Admin</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="space-y-1">
          {SECTIONS.map((s) => (
            <button key={s.id} onClick={() => setSec(s.id)} className={clsx('flex w-full items-center gap-2 rounded-xl border p-2.5 text-left text-sm transition', sec === s.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)] text-[var(--accent)]' : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-white/5')}>
              <Icon name={s.icon} size={16} />
              <span className="flex-1">{s.label}</span>
            </button>
          ))}
        </div>
        <Card className="p-4">
          {sec === 'students' && <Students />}
          {sec === 'courses' && <Courses />}
          {sec === 'subjects' && <Subjects />}
          {sec === 'chapters' && <Chapters />}
          {sec === 'pdf' && <PdfMgmt />}
          {sec === 'questions' && <Questions />}
          {sec === 'answers' && <Answers />}
          {sec === 'mock' && <MockMgmt />}
          {sec === 'mcq' && <McqMgmt />}
          {sec === 'ai' && <AiConfig />}
          {sec === 'notif' && <Notif />}
          {sec === 'exam' && <ExamUpdatesAdmin />}
          {sec === 'analytics' && <Analytics />}
          {sec === 'roles' && <Roles />}
          {sec === 'versions' && <Versions />}
        </Card>
      </div>
    </div>
  );
}

function PanelHead({ title, sub, action }: { title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <div>
        <div className="text-lg font-bold text-[var(--text-primary)]">{title}</div>
        {sub && <div className="text-xs text-[var(--text-muted)]">{sub}</div>}
      </div>
      {action}
    </div>
  );
}

function Table({ head, rows }: { head: string[]; rows: (React.ReactNode)[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]">
      <table className="w-full text-sm">
        <thead className="bg-white/5 text-[11px] uppercase text-[var(--text-muted)]">
          <tr>{head.map((h) => <th key={h} className="px-3 py-2 text-left">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-white/5">
              {r.map((c, j) => <td key={j} className="px-3 py-2 text-[var(--text-secondary)]">{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Students() {
  const data = [
    ['Aarav Kumar', 'Inter · G1', 'Active', '68%'],
    ['Ishita Sharma', 'Final · G1', 'Active', '74%'],
    ['Rohan Verma', 'Foundation', 'Active', '91%'],
    ['Meera Nair', 'Inter · G2', 'Pending', '40%'],
  ];
  return (
    <div>
      <PanelHead title="Student Management" sub="1,284 enrolled · 1,102 active" action={<Button size="sm">+ Add Student</Button>} />
      <Table head={['Name', 'Course', 'Status', 'Avg']} rows={data.map((r) => [r[0], r[1], <Badge key={r[0]} tone={r[2] === 'Active' ? 'green' : 'gold'}>{r[2]}</Badge>, r[3]])} />
    </div>
  );
}

function Courses() {
  return (
    <div>
      <PanelHead title="Course Management" sub="CA + CS/CMA/B.Com scaffolded" action={<Button size="sm">+ Add Course</Button>} />
      <div className="grid gap-2 sm:grid-cols-2">
        {COURSES.map((c) => (
          <div key={c.id} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3">
            <div>
              <div className="text-sm font-semibold text-[var(--text-primary)]">{c.title}</div>
              <div className="text-[11px] text-[var(--text-muted)]">{c.scheme}</div>
            </div>
            <Badge tone={c.live ? 'green' : 'neutral'}>{c.live ? 'Live' : 'Scaffold'}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}

function Subjects() {
  const subs = LIVE_COURSES.flatMap((c) => c.groups.flatMap((g) => g.subjects.map((s) => [c.title, s.title, g.title])));
  return (
    <div>
      <PanelHead title="Subject Management" sub={`${subs.length} subjects across live courses`} action={<Button size="sm">+ Add Subject</Button>} />
      <Table head={['Course', 'Subject', 'Group']} rows={subs as any} />
    </div>
  );
}

function Chapters() {
  const ch = LIVE_COURSES.flatMap((c) => c.groups.flatMap((g) => g.subjects.flatMap((s) => s.chapters.slice(0, 2).map((ch) => [c.short, s.title, `Ch.${ch.no} ${ch.title}`]))));
  return (
    <div>
      <PanelHead title="Chapter Management" action={<Button size="sm">+ Add Chapter</Button>} />
      <Table head={['Course', 'Subject', 'Chapter']} rows={ch as any} />
    </div>
  );
}

function PdfMgmt() {
  return (
    <div>
      <PanelHead title="PDF Management" sub="Drag & drop ICAI PDFs — auto-extracted by the Content Engine" action={<Button size="sm">⬆ Upload PDF</Button>} />
      <div className="mb-3 rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--accent-soft)] p-4 text-center text-sm text-[var(--text-secondary)]">
        <Icon name="FileText" className="mx-auto mb-1 text-[var(--accent)]" /> Drop a PDF (Question Paper / RTP / MTP / Study Material) here. Gemini extracts questions, tags & links answers automatically.
      </div>
      <Table head={['File', 'Type', 'Status']} rows={[
        ['CA_Inter_Tax_Nov26_QP.pdf', 'PYQ', <Badge key="a" tone="green">Ingested</Badge>],
        ['CA_Final_FR_May27_RTP.pdf', 'RTP', <Badge key="b" tone="gold">Draft</Badge>],
        ['CA_Fnd_Acc_MTP.pdf', 'MTP', <Badge key="c" tone="teal">Review</Badge>],
      ]} />
    </div>
  );
}

function Questions() {
  const rows = QUESTIONS.slice(0, 8).map((q) => [q.question.slice(0, 40) + '…', q.type.toUpperCase(), q.attempt, <Badge key={q.id} tone="green">Verified</Badge>]);
  return (
    <div>
      <PanelHead title="Question Management" sub={`${QUESTIONS.length} questions · auto-tagged`} action={<Button size="sm">+ Add Question</Button>} />
      <Table head={['Question', 'Type', 'Attempt', 'Status']} rows={rows as any} />
    </div>
  );
}

function Answers() {
  return (
    <div>
      <PanelHead title="Answer Management" sub="Suggested answers linked to questions" />
      <Table head={['Question', 'Answer', 'Mode']} rows={[
        ['Compute exemption u/s 54F…', 'Attached', <Badge key="a" tone="teal">AI-generated</Badge>],
        ['Explain valid offer…', 'Attached', <Badge key="b" tone="green">ICAI Key</Badge>],
      ]} />
    </div>
  );
}

function MockMgmt() {
  return (
    <div>
      <PanelHead title="Mock Test Management" action={<Button size="sm">+ Create Test</Button>} />
      <Table head={['Test', 'Course', 'Duration']} rows={[
        ['Full Syllabus — Inter G1', 'Intermediate', '180 min'],
        ['Chapter Test — Taxation Ch.3', 'Intermediate', '60 min'],
        ['Foundation Accounting', 'Foundation', '120 min'],
      ]} />
    </div>
  );
}

function McqMgmt() {
  const mcq = QUESTIONS.filter((q) => q.type === 'mcq').length;
  return (
    <div>
      <PanelHead title="MCQ Management" sub={`${mcq} MCQs verified`} action={<Button size="sm">+ Add MCQ</Button>} />
      <Progress value={62} />
      <div className="mt-2 text-xs text-[var(--text-muted)]">62% of target MCQ bank filled. The engine auto-generates practice MCQs per chapter.</div>
    </div>
  );
}

function AiConfig() {
  return (
    <div>
      <PanelHead title="AI Configuration" sub="Connect an LLM + tune the ingestion engine" />
      <div className="space-y-2 text-sm">
        <Row label="LLM Provider" value="OpenAI-compatible / Gemini" />
        <Row label="Model" value="gpt-4o-mini (configurable)" />
        <Row label="Response Schema" value="Strict JSON (questions/answers/tags)" />
        <Row label="Auto-tag Sections" value="Companies Act / IT / Ind AS" />
        <Row label="Confidence Threshold" value="< 0.7 → Admin Queue" />
        <Row label="Auto-Publish" value="Disabled (verify-first)" tone="gold" />
      </div>
    </div>
  );
}

function Notif() {
  return (
    <div>
      <PanelHead title="Notifications" action={<Button size="sm">+ New</Button>} />
      <Table head={['Title', 'Type', 'Sent']} rows={[
        ['RTP May 2027 uploaded', 'Update', 'Yes'],
        ['Nov 2026 schedule', 'Exam', 'Yes'],
        ['Finance Act 2026', 'System', 'Yes'],
      ]} />
    </div>
  );
}

function ExamUpdatesAdmin() {
  return (
    <div>
      <PanelHead title="Exam Updates" sub="Sourced from ICAI portals" action={<Button size="sm">↻ Sync ICAI</Button>} />
      <div className="space-y-2">
        {EXAM_UPDATES.map((e, i) => (
          <a key={i} href={e.link} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 hover:border-[var(--border-strong)]">
            <div><div className="text-sm text-[var(--text-primary)]">{e.title}</div><div className="text-[11px] text-[var(--text-muted)]">{e.date}</div></div>
            <Badge tone="sky">{e.tag}</Badge>
          </a>
        ))}
      </div>
    </div>
  );
}

function Analytics() {
  const stats = [['Total Students', '1,284'], ['Active Today', '412'], ['Questions', String(QUESTIONS.length)], ['Tests Taken', '9,732'], ['Avg Score', '61%'], ['Published Content', '87%']];
  return (
    <div>
      <PanelHead title="Analytics" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {stats.map((s) => <div key={s[0]} className="rounded-xl bg-white/5 p-3"><div className="text-lg font-bold text-[var(--accent)]">{s[1]}</div><div className="text-[11px] text-[var(--text-muted)]">{s[0]}</div></div>)}
      </div>
    </div>
  );
}

function Roles() {
  return (
    <div>
      <PanelHead title="User Roles" action={<Button size="sm">+ Role</Button>} />
      <Table head={['Role', 'Access']} rows={[
        ['Super Admin', 'All modules'],
        ['Content Editor', 'Questions, PDFs, Answers'],
        ['Reviewer', 'Draft approval queue'],
        ['Student', 'Learn, Practice, AI Tutor'],
      ]} />
    </div>
  );
}

function Versions() {
  return (
    <div>
      <PanelHead title="Content Version Management" sub="Old & new syllabus kept separate — no mixing" />
      <Table head={['Scheme', 'Course', 'Attempt', 'Finance Act', 'Status']} rows={[
        ['New Scheme 2023', 'Inter Tax', 'Nov 2026', 'FA 2026', <Badge key="a" tone="green">Active</Badge>],
        ['New Scheme 2023', 'Inter Tax', 'May 2027', 'FA 2027 (est.)', <Badge key="b" tone="gold">Draft</Badge>],
        ['New Scheme 2023', 'Final DT', 'Nov 2026', 'FA 2026', <Badge key="c" tone="green">Active</Badge>],
      ]} />
    </div>
  );
}

function Row({ label, value, tone }: { label: string; value: string; tone?: 'gold' }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
      <span className="text-[var(--text-muted)]">{label}</span>
      <span className={clsx('font-semibold', tone === 'gold' ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]')}>{value}</span>
    </div>
  );
}
