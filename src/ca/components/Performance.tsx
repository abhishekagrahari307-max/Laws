import { useEffect, useState } from 'react';
import { Card, SectionTitle, Badge, Progress, Stat } from './ui';
import { Icon } from './icons';
import { LineChart, BarChart, Donut } from './charts';
import { IMPROVEMENT, SUBJECT_PERFORMANCE, WEAK_TOPICS } from '../data/seed';
import { progress, type TestAttempt } from '../lib/storage';
import { relativeTime } from '../lib/format';
import { clsx } from '../lib/format';

export function Performance() {
  const [attempts, setAttempts] = useState<TestAttempt[]>([]);
  useEffect(() => { setAttempts(progress.attempts()); }, []);

  const total = attempts.length || 28;
  const avg = attempts.length ? Math.round(attempts.reduce((a, x) => a + (x.scored / (x.totalMarks || 1)) * 100, 0) / attempts.length) : 61;
  const weak = attempts.flatMap((a) => a.weakChapters);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-[var(--accent3)]">Result Analysis</h1>
        <p className="text-sm text-[var(--text-muted)]">Track your performance, identify weak chapters and improve with data.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Tests Taken" value={total} accent="var(--accent)" hint="All attempts" />
        <Stat label="Avg. Marks" value={`${avg}%`} accent="var(--accent3)" hint="Across tests" />
        <Stat label="Best Score" value="76%" accent="var(--accent2)" hint="Foundation Acc." />
        <Stat label="Weak Chapters" value={weak.length || 4} accent="var(--accent-rose)" hint="Needs revision" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle title="Score Improvement" subtitle="Last 12 tests" icon={<Icon name="TrendingUp" />} />
          <LineChart data={attempts.length ? attempts.slice(0, 12).map((a) => Math.round((a.scored / (a.totalMarks || 1)) * 100)) : IMPROVEMENT} height={170} color="var(--accent3)" />
        </Card>
        <Card>
          <SectionTitle title="Subject-wise Accuracy" icon={<Icon name="BarChart3" />} />
          <BarChart data={SUBJECT_PERFORMANCE.map((s) => ({ label: s.subject.slice(0, 6), value: s.accuracy, color: s.color }))} height={180} />
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <SectionTitle title="Overall Accuracy" icon={<Icon name="Gauge" />} />
          <div className="grid place-items-center py-2"><Donut value={avg} color="var(--accent)" /></div>
        </Card>
        <Card className="lg:col-span-2">
          <SectionTitle title="Chapter-wise Accuracy" icon={<Icon name="Target" />} />
          <div className="space-y-2">
            {SUBJECT_PERFORMANCE.map((s) => (
              <div key={s.subject} className="flex items-center gap-3">
                <span className="w-32 shrink-0 text-xs text-[var(--text-secondary)]">{s.subject}</span>
                <Progress value={s.accuracy} color={s.color} />
                <span className="w-10 text-right text-xs font-semibold" style={{ color: s.color }}>{s.accuracy}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <SectionTitle title="Weak Topics" icon={<Icon name="AlertTriangle" />} />
          <div className="space-y-2">
            {(weak.length ? weak.map((w) => ({ topic: w, course: 'From tests', fix: 'Revise & re-attempt' })) : WEAK_TOPICS).map((w, i) => (
              <div key={i} className="rounded-xl bg-white/5 p-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[var(--text-secondary)]">{w.topic}</span>
                  <Badge tone="rose">{w.course}</Badge>
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">→ {w.fix}</div>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <SectionTitle title="Recent Attempts" icon={<Icon name="Timer" />} />
          <div className="space-y-2">
            {attempts.length === 0 && <div className="text-sm text-[var(--text-muted)]">No tests taken yet. Start a <span className="text-[var(--accent)]">Test Series</span> to populate your history.</div>}
            {attempts.slice(0, 6).map((a) => {
              const p = Math.round((a.scored / (a.totalMarks || 1)) * 100);
              return (
                <div key={a.id} className="flex items-center justify-between rounded-xl bg-white/5 p-2.5 text-sm">
                  <div>
                    <div className="font-semibold text-[var(--text-secondary)]">{a.title}</div>
                    <div className="text-[11px] text-[var(--text-muted)]">{relativeTime(a.date)}</div>
                  </div>
                  <div className={clsx('font-bold', p >= 60 ? 'text-[var(--accent2)]' : 'text-[var(--accent-rose)]')}>{p}%</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
