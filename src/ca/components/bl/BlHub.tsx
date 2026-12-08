import { useState, useMemo } from 'react';
import { Card, SectionTitle, Badge } from '../ui';
import { Icon } from '../icons';
import { BUSINESS_LAW_CHAPTERS, LEARNING_MODULES, VISUAL_LEARNING, BARE_ACTS, CASE_LAWS, REVISION_SETS, LEGAL_ACCURACY_NOTES } from '../../data/businessLawData';
import { INFOGRAPHIC_VISUALS } from '../../data/businessLawInfographics';
import { BUSINESS_LAW_QUESTIONS } from '../../data/businessLawQuestions';
import { VisualGallery } from './BlVisuals';
import { Reveal, StaggerGroup } from '../../lib/scrollReveal';
import type { LearningModuleKind } from '../../types';

const MODULE_LABELS: Record<LearningModuleKind, string> = {
  'introduction': 'Introduction',
  'basic-concepts': 'Basic Concepts',
  'detailed-notes': 'Detailed Notes',
  'section-library': 'Section Library',
  'case-laws': 'Case Laws',
  'visual-learning': 'Visual Learning',
  'practical-examples': 'Practical Examples',
  'question-bank': 'Question Bank',
  'case-studies': 'Case Studies',
  'revision': 'Revision',
};

const MODULE_ICONS: Record<LearningModuleKind, string> = {
  'introduction': 'BookOpen',
  'basic-concepts': 'Layers',
  'detailed-notes': 'FileText',
  'section-library': 'Scale',
  'case-laws': 'Scale',
  'visual-learning': 'Network',
  'practical-examples': 'Lightbulb',
  'question-bank': 'Database',
  'case-studies': 'Archive',
  'revision': 'RotateCcw',
};

// ── Main Business Law 2.0 Hub ───────────────────────────────────────────────
export function BusinessLawHub({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [chapterId, setChapterId] = useState(BUSINESS_LAW_CHAPTERS[0].id);

  const modules = useMemo(() => LEARNING_MODULES.filter((m) => m.chapterId === chapterId), [chapterId]);
  const visuals = useMemo(() => [...VISUAL_LEARNING.filter((v) => v.chapterId === chapterId), ...INFOGRAPHIC_VISUALS.filter((v) => v.chapterId === chapterId)], [chapterId]);
  const cases = useMemo(() => CASE_LAWS.filter((c) => c.chapterId === chapterId), [chapterId]);
  const act = useMemo(() => BARE_ACTS.find((a) => a.chapterId === chapterId), [chapterId]);
  const revisions = useMemo(() => REVISION_SETS.filter((r) => r.chapterId === chapterId), [chapterId]);
  const questions = useMemo(() => BUSINESS_LAW_QUESTIONS.filter((q) => q.chapterId === chapterId), [chapterId]);
  const accuracy = useMemo(() => LEGAL_ACCURACY_NOTES.filter((n) => n.chapterId === chapterId), [chapterId]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-gradient-to-br from-[#0f1a2e] via-[#11203a] to-[#0b1220] p-6">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[var(--accent)] opacity-10 blur-3xl bl-orb" />
          <div className="pointer-events-none absolute -left-8 -bottom-8 h-40 w-40 rounded-full bg-[var(--accent2)] opacity-10 blur-3xl bl-orb" style={{ animationDelay: '2s' }} />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">CA Foundation · Business Laws</Badge>
              <Badge tone="teal">7 Chapters</Badge>
              <Badge tone="sky">{BUSINESS_LAW_QUESTIONS.length}+ Questions</Badge>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)] md:text-3xl bl-shimmer-text">
              Bharat Business Law Academy
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Learn → Understand → Visualize → Practice → Analyze → Revise → Master
            </p>
          </div>
        </div>
      </Reveal>

      {/* Chapter selector */}
      <Reveal variant="left">
        <div>
          <SectionTitle title="Select Chapter" subtitle="7 chapters mapped to CA Foundation Business Laws" icon={<Icon name="BookMarked2" />} />
          <StaggerGroup className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-7">
            {BUSINESS_LAW_CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                onClick={() => setChapterId(ch.id)}
                className={`rounded-xl border p-3 text-left transition ${
                  chapterId === ch.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-[0_8px_24px_-12px_var(--accent)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-xs font-bold text-[var(--accent)]">Ch {ch.no}</div>
                <div className="mt-0.5 text-xs font-medium text-[var(--text-primary)] line-clamp-2">{ch.title}</div>
              </button>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>

      {/* Chapter stats */}
      <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <StatCard icon="Database" label="Questions" value={String(questions.length)} />
        <StatCard icon="FileText" label="Modules" value="10" />
        <StatCard icon="Network" label="Visuals" value={String(VISUAL_LEARNING.filter((v) => v.chapterId === chapterId).length + INFOGRAPHIC_VISUALS.filter((v) => v.chapterId === chapterId).length)} />
        <StatCard icon="Scale" label="Case Laws" value={String(cases.length)} />
        <StatCard icon="Scale" label="Act Sections" value={String(act?.sections.length || 0)} />
        <StatCard icon="RotateCcw" label="Revision Sets" value={String(revisions.length)} />
      </StaggerGroup>

      {/* 10 Learning Modules */}
      <Reveal variant="up">
        <div>
          <SectionTitle title="Advanced Learning System" subtitle="10 learning modules per chapter" icon={<Icon name="Layers" />} />
          <StaggerGroup className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {modules.map((m) => (
              <Card key={m.id} className="cursor-pointer hover:shadow-[0_12px_32px_-16px_var(--accent)]" onClick={() => onNavigate('bl-learning')}>
                <div className="flex items-center gap-2">
                  <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[var(--accent-soft)] to-[var(--accent2-soft)] text-[var(--accent)]">
                    <Icon name={MODULE_ICONS[m.kind]} size={16} />
                  </div>
                  <span className="text-xs font-bold text-[var(--text-muted)]">{m.no}</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-[var(--text-primary)]">{MODULE_LABELS[m.kind]}</div>
                <div className="mt-1 text-xs text-[var(--text-muted)] line-clamp-2">{m.summary}</div>
              </Card>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>

      {/* Visual Learning */}
      <Reveal variant="right">
        <div>
          <SectionTitle title="Advanced Visual Learning" subtitle="8 visual types — mind maps, flowcharts, timelines, comparisons" icon={<Icon name="Network" />} />
          <VisualGallery visuals={visuals} />
        </div>
      </Reveal>

      {/* Case Laws */}
      <Reveal variant="up">
        <div>
          <SectionTitle title="Case Law Intelligence" subtitle="Verified judgments with facts, issues, and principles" icon={<Icon name="Scale" />} />
          <StaggerGroup className="grid gap-3 sm:grid-cols-2">
            {cases.map((c) => (
              <Card key={c.id} className="hover:shadow-[0_12px_32px_-16px_var(--accent3)]">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{c.name}</div>
                    <div className="text-xs text-[var(--text-muted)]">{c.citation} · {c.year} · {c.court}</div>
                  </div>
                  <Badge tone="sky">{c.year}</Badge>
                </div>
                <div className="mt-3 space-y-1.5 text-xs text-[var(--text-secondary)]">
                  <div><span className="font-semibold text-[var(--text-muted)]">Facts:</span> {c.facts}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Issue:</span> {c.issues}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Held:</span> {c.judgment}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Principle:</span> {c.principles}</div>
                </div>
              </Card>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>

      {/* Bare Act Sections */}
      {act && act.sections.length > 0 && (
        <Reveal variant="up">
          <div>
            <SectionTitle title={`Section Library — ${act.fullTitle}`} subtitle="Bare act provisions with explanations and applicability" icon={<Icon name="Scale" />} />
            <StaggerGroup className="grid gap-2">
              {act.sections.map((s) => (
                <Card key={s.no} className="!p-3 hover:shadow-[0_10px_28px_-14px_var(--accent)]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge tone="gold">{s.no}</Badge>
                      <span className="text-sm font-bold text-[var(--text-primary)]">{s.title}</span>
                    </div>
                    {s.repealed && <Badge tone="rose">Repealed</Badge>}
                  </div>
                  <div className="mt-2 text-xs text-[var(--text-secondary)]">{s.text}</div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]"><span className="font-semibold">Applicability:</span> {s.applicability}</div>
                </Card>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>
      )}

      {/* Legal Accuracy Notes */}
      {accuracy.length > 0 && (
        <Reveal variant="right">
          <div>
            <SectionTitle title="Legal Accuracy System" subtitle="Flagged stale / amended / corrected provisions" icon={<Icon name="AlertTriangle" />} />
            <StaggerGroup className="grid gap-2">
              {accuracy.map((n) => (
                <Card key={n.id} className="!p-3">
                  <div className="flex items-start gap-2">
                    <Badge tone={n.severity === 'outdated' ? 'rose' : n.severity === 'warning' ? 'gold' : 'sky'}>
                      {n.severity}
                    </Badge>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{n.ref}</div>
                      <div className="text-xs text-[var(--text-secondary)]">{n.issue}</div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">{n.note}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </StaggerGroup>
          </div>
        </Reveal>
      )}

      {/* Revision */}
      <Reveal variant="scale">
        <div>
          <SectionTitle title="Smart Revision System" subtitle="Quick · Memory · Smart modes" icon={<Icon name="RotateCcw" />} />
          <StaggerGroup className="grid gap-3 sm:grid-cols-3">
            {revisions.map((r) => (
              <Card key={r.id} className="hover:shadow-[0_12px_32px_-16px_var(--accent2)]">
                <div className="flex items-center gap-2">
                  <Icon name={r.mode === 'quick' ? 'Timer' : r.mode === 'memory' ? 'Brain' : 'Lightbulb'} size={16} className="text-[var(--accent)]" />
                  <span className="text-sm font-bold text-[var(--text-primary)] capitalize">{r.mode} Revision</span>
                </div>
                <p className="mt-2 text-xs text-[var(--text-muted)]">{r.summary}</p>
              </Card>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <Card className="!p-3 hover:shadow-[0_10px_28px_-14px_var(--accent)]">
      <div className="flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[var(--accent-soft)] to-[var(--accent2-soft)]">
          <Icon name={icon} size={16} className="text-[var(--accent)]" />
        </div>
        <div>
          <div className="text-lg font-bold text-[var(--text-primary)]">{value}</div>
          <div className="text-[11px] text-[var(--text-muted)]">{label}</div>
        </div>
      </div>
    </Card>
  );
}
