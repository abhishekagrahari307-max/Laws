import { useState } from 'react';
import { Card, Badge, Button, Progress } from './ui';
import { Icon } from './icons';
import { clsx } from '../lib/format';

const ENGINES = [
  { id: 'source', name: 'Source Intelligence', icon: 'Globe', desc: 'Monitors ICAI.org, BoS portal, Students section daily.', status: 'active', last: '2h ago' },
  { id: 'document', name: 'Document Intelligence', icon: 'FileText', desc: 'Reads PDFs via PyMuPDF/OCR, classifies type & course.', status: 'active', last: '14m ago' },
  { id: 'question', name: 'Question Intelligence', icon: 'Database', desc: 'Extracts questions, options, marks with Gemini JSON schema.', status: 'active', last: '14m ago' },
  { id: 'answer', name: 'Answer Intelligence', icon: 'CheckCircle2', desc: 'Matches suggested answers to questions; generates if absent.', status: 'review', last: '31m ago' },
  { id: 'exam', name: 'Exam Intelligence', icon: 'Timer', desc: 'Builds mock tests & analyses weak chapters.', status: 'active', last: '1h ago' },
  { id: 'update', name: 'Update Intelligence', icon: 'RefreshCw', desc: 'Tracks syllabus & amendments, versions content.', status: 'active', last: 'Daily' },
];

const LOG = [
  { t: '14m', msg: 'Detected: CA Inter Taxation RTP May 2027 (BoS)', kind: 'detect' },
  { t: '14m', msg: 'Extracted 42 questions · 38 MCQ · 4 practical', kind: 'extract' },
  { t: '15m', msg: 'Auto-tagged: Capital Gains (s.54F), GST (s.17(5))', kind: 'tag' },
  { t: '31m', msg: 'Suggested answer generated for Q-INT-TAX-217', kind: 'answer' },
  { t: '1h', msg: 'Mock test assembled: Inter G1 Full Syllabus', kind: 'exam' },
  { t: '2h', msg: 'Finance Act 2026 cross-checked across 312 questions', kind: 'verify' },
  { t: 'Daily', msg: 'Broken PDF link scan: 0 broken', kind: 'verify' },
];

const DRAFTS = [
  { id: 'D-2291', title: 'CA Inter Tax — RTP May 2027', conf: 0.94, items: 42 },
  { id: 'D-2292', title: 'CA Final FR — MTP Nov 2026', conf: 0.88, items: 28 },
  { id: 'D-2293', title: 'CA Fnd Accounts — PYQ Sep 2026', conf: 0.81, items: 19 },
  { id: 'D-2294', title: 'Companies Act s.149 mapping', conf: 0.62, items: 6 },
];

export function AutomationDashboard() {
  const [queue, setQueue] = useState(DRAFTS);
  function approve(id: string) {
    setQueue((q) => q.filter((d) => d.id !== id));
  }
  const active = ENGINES.filter((e) => e.status === 'active').length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--accent2)]">Autonomous Content Intelligence Engine</h1>
          <p className="text-sm text-[var(--text-muted)]">Automatic discovery → extraction → classification → verification → publishing. {active}/6 engines active.</p>
        </div>
        <Badge tone="green">Auto-Sync: Daily</Badge>
      </div>

      {/* Sync stats */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Documents Found" value="1,204" hint="ICAI sources" />
        <StatCard label="Questions Extracted" value="38,512" hint="verified + draft" />
        <StatCard label="Verified" value="31,907" hint="published" />
        <StatCard label="Pending Review" value={String(queue.length)} hint="in draft queue" accent="var(--accent-rose)" />
      </div>

      {/* Engines */}
      <Card>
        <div className="mb-3 text-sm font-bold text-[var(--text-primary)]">Six Automation Engines</div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ENGINES.map((e) => (
            <div key={e.id} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Icon name={e.icon} size={16} className="text-[var(--accent2)]" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{e.name}</span>
                </div>
                <span className={clsx('h-2 w-2 rounded-full', e.status === 'active' ? 'bg-[var(--accent2)]' : 'bg-[var(--accent)] animate-pulse')} />
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)]">{e.desc}</div>
              <div className="mt-1 text-[10px] text-[var(--text-muted)]">Last run: {e.last}</div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Live log */}
        <Card>
          <div className="mb-2 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <Icon name="Bot" size={15} className="text-[var(--accent2)]" /> Live Ingestion Log
          </div>
          <div className="space-y-1.5">
            {LOG.map((l, i) => (
              <div key={i} className="flex items-start gap-2 rounded-lg bg-white/5 p-2 text-xs">
                <span className="mt-0.5 rounded bg-[var(--accent2-soft)] px-1.5 text-[10px] font-bold text-[var(--accent2)]">{l.t}</span>
                <span className="text-[var(--text-secondary)]">{l.msg}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Draft verification queue */}
        <Card>
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
              <Icon name="CheckCircle2" size={15} className="text-[var(--accent)]" /> Draft Verification Queue
            </div>
            <Badge tone="rose">{queue.length} pending</Badge>
          </div>
          <div className="space-y-2">
            {queue.length === 0 && <div className="text-sm text-[var(--text-muted)]">All drafts verified & published. 🎉</div>}
            {queue.map((d) => (
              <div key={d.id} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">{d.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{d.items} items · ID {d.id}</div>
                  </div>
                  <Badge tone={d.conf >= 0.85 ? 'green' : 'gold'}>{(d.conf * 100).toFixed(0)}% conf.</Badge>
                </div>
                <Progress value={d.conf * 100} color={d.conf >= 0.85 ? 'var(--accent2)' : 'var(--accent)'} />
                <div className="mt-2 flex gap-2">
                  <Button size="sm" onClick={() => approve(d.id)}>Approve & Publish</Button>
                  <Button size="sm" variant="outline" onClick={() => approve(d.id)}>Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-2 text-sm font-bold text-[var(--text-primary)]">Scheduler (Automation Cadence)</div>
        <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          {[['ICAI Source Check', 'Daily'], ['RTP/MTP Detection', 'Daily'], ['Syllabus Updates', 'Daily'], ['Tax/Law Amendments', 'Daily'], ['Duplicate Scan', 'Weekly'], ['Content Integrity', 'Weekly'], ['Broken Link Check', 'Weekly'], ['Full DB Audit', 'Monthly']].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-white/5 p-2.5"><div className="text-[var(--text-secondary)]">{k}</div><div className="text-[10px] text-[var(--accent2)]">{v}</div></div>
          ))}
        </div>
        <div className="mt-3 rounded-xl bg-[var(--accent-soft)] p-3 text-[11px] text-[var(--accent)]">
          <Icon name="AlertTriangle" size={13} className="mr-1 inline" /> Per requirement: 100% auto-publish is disabled. Pipeline is Discovery → Extraction → Classification → <b>Verification</b> → Publishing, so wrong answers/old provisions never reach students.
        </div>
      </Card>
    </div>
  );
}

function StatCard({ label, value, hint, accent = 'var(--accent2)' }: { label: string; value: string; hint: string; accent?: string }) {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3">
      <div className="text-[11px] text-[var(--text-muted)]">{label}</div>
      <div className="text-xl font-extrabold" style={{ color: accent }}>{value}</div>
      <div className="text-[10px] text-[var(--text-muted)]">{hint}</div>
    </div>
  );
}
