import { useState } from 'react';
import { Card } from '../ui';
import { Icon } from '../icons';
import { Reveal, StaggerGroup } from '../../lib/scrollReveal';
import type { VisualLearning } from '../../types';

// ── Mind Map ────────────────────────────────────────────────────────────────
export function MindMap({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  const root = steps[0];
  const children = steps.slice(1);
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="flex flex-col items-center">
        {/* Root node */}
        <div className="rounded-2xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] px-5 py-2.5 text-sm font-bold text-white shadow-lg">
          {root}
        </div>
        {/* Connector */}
        <div className="h-4 w-px bg-[var(--border-strong)]" />
        {/* Branches */}
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {children.map((c, i) => (
            <div key={i} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] p-3 text-center text-xs font-medium text-[var(--text-secondary)]">
              <div className="mb-1.5 flex justify-center">
                <Icon name="ArrowDownRight" size={12} className="text-[var(--accent)]" />
              </div>
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Flowchart ──────────────────────────────────────────────────────────────
export function Flowchart({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="flex flex-col items-center gap-1">
        {steps.map((s, i) => (
          <div key={i} className="flex w-full flex-col items-center">
            <div className="flex w-full items-center justify-center">
              <div className="flex items-center gap-1">
                <div
                  className={`rounded-xl px-4 py-2 text-center text-xs font-bold ${
                    i === 0
                      ? 'bg-gradient-to-br from-[var(--accent)] to-[var(--accent2)] text-white'
                      : i === steps.length - 1
                        ? 'border-2 border-[var(--accent2)] text-[var(--accent2)]'
                        : 'border border-[var(--border-strong)] bg-[var(--bg-card-hover)] text-[var(--text-secondary)]'
                  }`}
                >
                  {s}
                </div>
                {i < steps.length - 1 && <Icon name="ChevronRight" size={14} className="text-[var(--text-muted)]" />}
              </div>
            </div>
            {i < steps.length - 1 && (
              <div className="h-4 w-px bg-[var(--border-strong)]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Timeline ────────────────────────────────────────────────────────────────
export function Timeline({ items, title }: { items: { year: string; event: string }[]; title: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="flex flex-col items-stretch gap-0">
        {items.map((it, i) => (
          <div key={i} className="flex gap-3">
            <div className="flex flex-col items-center">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent-soft)] text-xs font-bold text-[var(--accent)]">
                {it.year}
              </div>
              {i < items.length - 1 && <div className="my-1 w-px bg-[var(--border-strong)]" />}
            </div>
            <div className="pb-3 text-sm text-[var(--text-secondary)]">{it.event}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Comparison Chart ───────────────────────────────────────────────────────
export function ComparisonChart({ items, title }: { items: { a: string; b: string; diff: string }[]; title: string }) {
  if (!items || items.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--border-subtle)]">
              <th className="py-2 pr-3 text-left font-semibold text-[var(--text-primary)]">A</th>
              <th className="py-2 pr-3 text-left font-semibold text-[var(--text-primary)]">B</th>
              <th className="py-2 text-left font-semibold text-[var(--text-primary)]">Difference</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it, i) => (
              <tr key={i} className="border-b border-[var(--border-subtle)]/50">
                <td className="py-2 pr-3 text-[var(--text-secondary)]">{it.a}</td>
                <td className="py-2 pr-3 text-[var(--text-secondary)]">{it.b}</td>
                <td className="py-2 text-[var(--text-muted)]">{it.diff}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Process Diagram ─────────────────────────────────────────────────────────
export function ProcessDiagram({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {steps.map((s, i) => (
          <div key={i} className="relative">
            <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card-hover)] p-3 text-center">
              <div className="mb-1 text-[var(--accent)]">{i + 1}</div>
              <div className="text-xs font-semibold text-[var(--text-primary)]">{s}</div>
            </div>
            {i < steps.length - 1 && (
              <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 sm:block">
                <Icon name="ChevronRight" size={14} className="text-[var(--text-muted)]" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Concept Map ─────────────────────────────────────────────────────────────
export function ConceptMap({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  const center = steps[0];
  const leaves = steps.slice(1);
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-4 text-sm font-bold text-[var(--text-primary)]">{title}</h4>
      <div className="flex flex-col items-center">
        <div className="rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--accent3)] px-6 py-3 text-sm font-bold text-white shadow-lg">
          {center}
        </div>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {leaves.map((l, i) => (
            <div key={i} className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card-hover)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── One-Page Summary ───────────────────────────────────────────────────────
export function OnePageSummary({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--accent)] bg-[var(--bg-card)] p-5">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
        <Icon name="FileText" size={16} className="text-[var(--accent)]" /> {title}
      </h4>
      <ul className="space-y-2">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-2 text-sm text-[var(--text-secondary)]">
            <Icon name="CheckCircle2" size={14} className="mt-0.5 shrink-0 text-[var(--accent)]" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Exam Infographic ───────────────────────────────────────────────────────
export function ExamInfographic({ steps, title }: { steps: string[]; title: string }) {
  if (!steps || steps.length === 0) return null;
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-card-hover)] p-5">
      <h4 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
        <Icon name="Target" size={16} className="text-[var(--accent2)]" /> {title}
      </h4>
      <div className="space-y-2">
        {steps.map((s, i) => (
          <div key={i} className="rounded-xl bg-[var(--bg-card)] p-3 text-sm text-[var(--text-secondary)]">
            <span className="font-bold text-[var(--accent2)]">{i + 1}.</span> {s}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Visual Renderer ─────────────────────────────────────────────────────────
export function VisualRenderer({ vis }: { vis: VisualLearning }) {
  switch (vis.kind) {
    case 'mind-map':
      return <MindMap steps={vis.steps || []} title={vis.title} />;
    case 'flowchart':
      return <Flowchart steps={vis.steps || []} title={vis.title} />;
    case 'timeline':
      return <Timeline items={vis.timeline || []} title={vis.title} />;
    case 'comparison-chart':
      return <ComparisonChart items={vis.comparisons || []} title={vis.title} />;
    case 'process-diagram':
      return <ProcessDiagram steps={vis.steps || []} title={vis.title} />;
    case 'concept-map':
      return <ConceptMap steps={vis.steps || []} title={vis.title} />;
    case 'one-page-summary':
      return <OnePageSummary steps={vis.steps || []} title={vis.title} />;
    case 'exam-infographic':
      return <ExamInfographic steps={vis.steps || []} title={vis.title} />;
    default:
      return null;
  }
}

// ── Visual Gallery ─────────────────────────────────────────────────────────
const KIND_LABELS: Record<string, string> = {
  'mind-map': 'Mind Map',
  flowchart: 'Flowchart',
  timeline: 'Case Law Timeline',
  'comparison-chart': 'Comparison Chart',
  'process-diagram': 'Process Diagram',
  'concept-map': 'Concept Map',
  'one-page-summary': 'One-Page Summary',
  'exam-infographic': 'Exam Infographic',
};

export function VisualGallery({ visuals }: { visuals: VisualLearning[] }) {
  const [active, setActive] = useState<string | null>(null);
  const shown = visuals.filter((v) => !active || v.id === active);
  return (
    <div className="space-y-4">
      <Reveal>
        <div className="flex flex-wrap gap-2">
          {visuals.map((v) => (
            <button
              key={v.id}
              onClick={() => setActive(v.id === active ? null : v.id)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                active === v.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)] shadow-[0_4px_16px_-8px_var(--accent)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {KIND_LABELS[v.kind] || v.kind}
            </button>
          ))}
        </div>
      </Reveal>
      <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
        {shown.map((v) => (
          <Card key={v.id} className="hover:shadow-[0_12px_32px_-16px_var(--accent2)]">
            <VisualRenderer vis={v} />
          </Card>
        ))}
      </StaggerGroup>
    </div>
  );
}
