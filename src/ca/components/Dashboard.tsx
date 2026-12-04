import { useEffect, useState } from 'react';
import { Card, SectionTitle, Badge, Progress, Button } from './ui';
import { Icon } from './icons';
import { LineChart, BarChart, Donut } from './charts';
import { IMPROVEMENT, SUBJECT_PERFORMANCE, WEEKLY_HOURS, WEAK_TOPICS, FORMULAS } from '../data/seed';
import { BRAND } from '../lib/brand';
import { fetchQuestions, fetchMaterials } from '../lib/api';

export function Dashboard({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [totalQuestions, setTotalQuestions] = useState(12); // seed count; scales with ingestion
  const [materialCount, setMaterialCount] = useState(0);

  // Pull live counts from the Cloudflare Worker (graceful fallback to seed)
  useEffect(() => {
    fetchQuestions().then((r) => { setTotalQuestions(r.items.length); });
    fetchMaterials().then((r) => { setMaterialCount(r.items.length); });
  }, []);
  return (
    <div className="space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#0f1a2e] via-[#11203a] to-[#0b1220] p-6">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[var(--accent)] opacity-10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 right-24 h-40 w-40 rounded-full bg-[var(--accent2)] opacity-10 blur-3xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="text-sm text-[var(--text-muted)]">Welcome back,</div>
            <h1 className="text-2xl font-extrabold text-[var(--text-primary)] md:text-3xl">Aarav Kumar 👋</h1>
            <p className="mt-1 max-w-xl text-sm text-[var(--text-secondary)]">{BRAND.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="gold">CA Intermediate · Group 1</Badge>
              <Badge tone="teal">Attempt: Nov 2026</Badge>
              <Badge tone="sky">Next exam in 22 days</Badge>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <QuickStat label="Courses" value="3" />
            <QuickStat label="Tests" value="28" />
            <QuickStat label="Streak" value="12d" />
            <QuickStat label="Materials" value={String(materialCount || 0)} />
            <QuickStat label="Questions" value={String(totalQuestions)} />
            <QuickStat label="Tools" value="17" />
          </div>
        </div>
      </div>

      {/* Main cards */}
      <div>
        <SectionTitle title="Continue your journey" subtitle="Pick up where you left off" />
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
          <MainCard icon="GraduationCap" title="My Courses" sub="Foundation · Inter · Final" onClick={() => onNavigate('intermediate')} />
          <MainCard icon="BookOpen" title="Continue Learning" sub="Inter · Taxation Ch.3" onClick={() => onNavigate('intermediate')} />
          <MainCard icon="ListChecks" title="Daily Practice" sub="10 MCQs today" onClick={() => onNavigate('mcq')} />
          <MainCard icon="Database" title="Question Vault" sub={`${totalQuestions}+ questions`} onClick={() => onNavigate('question-bank')} badge="Core" />
          <MainCard icon="Timer" title="Mock Tests" sub="3 pending" onClick={() => onNavigate('mock-tests')} />
          <MainCard icon="Sparkles" title="AI Tutor" sub="Ask anything" onClick={() => onNavigate('ai-tutor')} badge="AI" accent="teal" />
        </div>
      </div>

      {/* Progress section */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <SectionTitle title="Syllabus Completion" icon={<Icon name="Target" />} />
          <div className="flex items-center gap-4">
            <Donut value={61} color="var(--accent)" />
            <div className="flex-1 space-y-2 text-sm">
              <Row label="Foundation" value={100} color="var(--accent)" />
              <Row label="Inter Grp 1" value={68} color="var(--accent2)" />
              <Row label="Inter Grp 2" value={34} color="var(--accent3)" />
              <Row label="Final" value={12} color="#a78bfa" />
            </div>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Weekly Study Hours" icon={<Icon name="Activity" />} />
          <BarChart data={WEEKLY_HOURS.map((h, i) => ({ label: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][i], value: h, color: 'var(--accent2)' }))} height={170} />
          <div className="mt-2 text-center text-xs text-[var(--text-muted)]">56 hrs this week · +18% vs last</div>
        </Card>

        <Card>
          <SectionTitle title="Revision Progress" icon={<Icon name="RefreshCw" />} />
          <div className="space-y-2 text-sm">
            {WEAK_TOPICS.slice(0, 4).map((w, i) => (
              <div key={i} className="rounded-xl bg-white/5 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[var(--text-secondary)]">{w.topic}</span>
                  <Badge tone="rose">{w.course}</Badge>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">→ {w.fix}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Performance */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <SectionTitle title="Test Performance Trend" subtitle="Your scoring over last 12 tests" icon={<Icon name="TrendingUp" />} />
          <LineChart data={IMPROVEMENT} height={170} color="var(--accent)" />
          <div className="mt-2 flex gap-4 text-xs text-[var(--text-muted)]">
            <span>Avg: <b className="text-[var(--text-secondary)]">61%</b></span>
            <span>Best: <b className="text-[var(--accent)]">76%</b></span>
            <span>Tests: <b className="text-[var(--text-secondary)]">12</b></span>
          </div>
        </Card>
        <Card>
          <SectionTitle title="Subject Accuracy" icon={<Icon name="BarChart3" />} />
          <div className="space-y-2.5">
            {SUBJECT_PERFORMANCE.map((s) => (
              <div key={s.subject}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">{s.subject}</span>
                  <span className="font-semibold" style={{ color: s.color }}>{s.accuracy}%</span>
                </div>
                <Progress value={s.accuracy} color={s.color} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Quick access */}
      <div>
        <SectionTitle title="Quick Access" subtitle="Jump straight to high-frequency resources" />
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
          {[
            { id: 'previous-papers', icon: 'Archive', label: 'PYQ' },
            { id: 'rtp', icon: 'RefreshCw', label: 'RTP' },
            { id: 'mtp', icon: 'FileStack', label: 'MTP' },
            { id: 'notes', icon: 'StickyNote', label: 'Notes' },
            { id: 'mcq', icon: 'ListChecks', label: 'MCQ' },
            { id: 'study', icon: 'FileText', label: 'Study' },
            { id: 'law-library', icon: 'Scale', label: 'Laws' },
            { id: 'exam-updates', icon: 'Bell', label: 'Updates' },
          ].map((q) => (
            <button key={q.id} onClick={() => onNavigate(q.id)} className="flex flex-col items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--accent)]">
              <Icon name={q.icon} className="text-[var(--accent2)]" />
              {q.label}
            </button>
          ))}
        </div>
      </div>

      {/* Weak topics + formula peek */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle title="Weak Topics — Recommended Action" icon={<Icon name="AlertTriangle" />} right={<Button variant="outline" size="sm" onClick={() => onNavigate('mock-tests')}>Practice</Button>} />
          <div className="space-y-2">
            {WEAK_TOPICS.map((w, i) => (
              <div key={i} className="flex items-center justify-between rounded-xl bg-white/5 p-2.5 text-sm">
                <div>
                  <div className="font-semibold text-[var(--text-secondary)]">{w.topic}</div>
                  <div className="text-[11px] text-[var(--text-muted)]">{w.course}</div>
                </div>
                <Icon name="ChevronRight" className="text-[var(--text-muted)]" />
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Formula Book" subtitle="Across subjects" icon={<Icon name="Calculator" />} right={<Button variant="outline" size="sm" onClick={() => onNavigate('study')}>All</Button>} />
          <div className="grid gap-2 sm:grid-cols-2">
            {FORMULAS.flatMap((f) => f.items).slice(0, 6).map((it, i) => (
              <div key={i} className="rounded-xl bg-white/5 p-2.5">
                <div className="text-xs font-semibold text-[var(--text-secondary)]">{it.name}</div>
                <div className="mt-0.5 font-mono text-[11px] text-[var(--accent)]">{it.formula}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function QuickStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-center">
      <div className="text-xl font-extrabold text-[var(--accent)]">{value}</div>
      <div className="text-[10px] text-[var(--text-muted)]">{label}</div>
    </div>
  );
}

function MainCard({ icon, title, sub, onClick, badge, accent = 'gold' }: { icon: string; title: string; sub: string; onClick: () => void; badge?: string; accent?: 'gold' | 'teal' }) {
  const tone = accent === 'teal' ? 'text-[var(--accent2)]' : 'text-[var(--accent)]';
  return (
    <Card onClick={onClick} className="p-3">
      <div className="mb-2 flex items-center justify-between">
        <Icon name={icon} className={tone} size={22} />
        {badge && <Badge tone={accent === 'teal' ? 'teal' : 'gold'}>{badge}</Badge>}
      </div>
      <div className="text-sm font-bold text-[var(--text-primary)]">{title}</div>
      <div className="text-[11px] text-[var(--text-muted)]">{sub}</div>
    </Card>
  );
}

function Row({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-0.5 flex justify-between text-[11px]">
        <span className="text-[var(--text-muted)]">{label}</span>
        <span style={{ color }}>{value}%</span>
      </div>
      <Progress value={value} color={color} />
    </div>
  );
}
