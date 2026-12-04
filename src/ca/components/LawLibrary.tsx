import { useMemo, useState } from 'react';
import { Card, Badge, Tabs, Button, Empty } from './ui';
import { Icon } from './icons';
import { LAW_ACTS } from '../data/catalog';
import { BRAND } from '../lib/brand';
import { clsx } from '../lib/format';

export function LawLibrary() {
  const [actId, setActId] = useState(LAW_ACTS[0].id);
  const [secId, setSecId] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const act = LAW_ACTS.find((a) => a.id === actId)!;
  const section = act.sections.find((s) => s.no === secId) ?? null;

  const filtered = useMemo(() => {
    if (!q) return LAW_ACTS;
    const t = q.toLowerCase();
    return LAW_ACTS.map((a) => ({ ...a, sections: a.sections.filter((s) => `${s.no} ${s.title} ${s.text}`.toLowerCase().includes(t)) })).filter((a) => a.sections.length);
  }, [q]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-[var(--accent2)]">Law Library</h1>
          <p className="text-sm text-[var(--text-muted)]">Section-wise bare acts, explanations, case laws, MCQs & exam applicability for CA students.</p>
        </div>
        <a href={BRAND.lawEncyclopedia} target="_blank" rel="noreferrer">
          <Button variant="accent">Open Full Legal Encyclopedia ↗</Button>
        </a>
      </div>

      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--accent2-soft)] p-3 text-sm text-[var(--text-secondary)]">
        <Icon name="Scale" className="mr-1 inline text-[var(--accent2)]" size={15} />
        Powered by the <b className="text-[var(--accent2)]">VidhiSanhita</b> Indian Laws engine. For the complete 4-level compendium (Constitution, BNSS/BNS, 21+ Acts) use the link above. Content versioning keeps each amendment’s applicability separate.
      </div>

      <div className="grid gap-4 lg:grid-cols-[300px_1fr]">
        <div className="space-y-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sections, acts…" className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--border-strong)]" />
          {filtered.map((a) => (
            <button key={a.id} onClick={() => { setActId(a.id); setSecId(null); }} className={clsx('w-full rounded-xl border p-3 text-left transition', actId === a.id ? 'border-[var(--border-strong)] bg-[var(--accent2-soft)]' : 'border-[var(--border-subtle)] hover:bg-white/5')}>
              <div className="text-sm font-semibold text-[var(--text-primary)]">{a.shortTitle}</div>
              <div className="text-[11px] text-[var(--text-muted)]">{a.sections.length} sections · {a.applicableExams.join(', ')}</div>
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {!section && (
            <>
              <Card>
                <div className="text-lg font-bold text-[var(--text-primary)]">{act.fullTitle}</div>
                <p className="mt-1 text-sm text-[var(--text-muted)]">{act.relevance}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  <Badge tone="violet">{act.category}</Badge>
                  {act.applicableExams.map((e) => <Badge key={e} tone="teal">{e}</Badge>)}
                </div>
              </Card>
              <div className="space-y-2">
                {act.sections.map((s) => (
                  <Card key={s.no} onClick={() => setSecId(s.no)} className="p-3">
                    <div className="flex items-center gap-2">
                      <Badge tone="gold">s. {s.no}</Badge>
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{s.title}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[var(--text-muted)]">{s.text}</p>
                  </Card>
                ))}
              </div>
            </>
          )}

          {section && (
            <SectionView act={act.shortTitle} section={section} onBack={() => setSecId(null)} />
          )}
        </div>
      </div>
    </div>
  );
}

function SectionView({ act, section, onBack }: { act: string; section: any; onBack: () => void }) {
  const [tab, setTab] = useState('text');
  return (
    <Card>
      <button onClick={onBack} className="mb-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent2)]">← Back to {act}</button>
      <div className="flex items-center gap-2">
        <Badge tone="gold">s. {section.no}</Badge>
        <h2 className="text-xl font-bold text-[var(--text-primary)]">{section.title}</h2>
      </div>

      <div className="my-3">
        <Tabs active={tab} onChange={setTab} tabs={[{ id: 'text', label: 'Bare Act' }, { id: 'explain', label: 'Explanation' }, { id: 'cases', label: 'Case Laws' }, { id: 'mcq', label: `MCQ (${section.mcqs?.length ?? 0})` }]} />
      </div>

      {tab === 'text' && <div className="rounded-xl bg-white/5 p-3 text-sm italic text-[var(--text-secondary)]">“{section.text}”</div>}
      {tab === 'explain' && <div className="rounded-xl bg-white/5 p-3 text-sm text-[var(--text-secondary)]">{section.explanation}</div>}
      {tab === 'cases' && (
        section.caseLaws?.length ? (
          <div className="space-y-1.5">
            {section.caseLaws.map((c: string, i: number) => <div key={i} className="rounded-lg bg-white/5 p-2 text-sm text-[var(--text-secondary)]"><Icon name="BookMarked" size={13} className="mr-1 inline text-[var(--accent2)]" />{c}</div>)}
          </div>
        ) : <Empty title="No case laws tagged" />
      )}
      {tab === 'mcq' && (section.mcqs?.length ? <McqBlock mcqs={section.mcqs} /> : <Empty title="No MCQs yet" />)}

      <div className="mt-3 rounded-xl bg-[var(--accent2-soft)] p-3 text-xs text-[var(--accent2)]">
        <Icon name="AlertTriangle" size={13} className="mr-1 inline" /> Applicability: {section.applicability}
      </div>
    </Card>
  );
}

function McqBlock({ mcqs }: { mcqs: { q: string; options: string[]; answer: number; explain: string }[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const m = mcqs[0];
  return (
    <div className="space-y-2">
      <div className="text-sm text-[var(--text-primary)]">{m.q}</div>
      <div className="grid gap-1.5">
        {m.options.map((o, i) => (
          <button key={i} onClick={() => setPicked(i)} className={clsx('rounded-lg border p-2 text-left text-sm', picked === null ? 'border-[var(--border-subtle)] hover:bg-white/5' : i === m.answer ? 'border-[var(--accent2)] bg-[var(--accent2-soft)] text-[var(--accent2)]' : picked === i ? 'border-[var(--accent-rose)] bg-[var(--accent-rose-soft)]' : 'border-[var(--border-subtle)] opacity-70')}>
            {String.fromCharCode(65 + i)}. {o}
          </button>
        ))}
      </div>
      {picked !== null && <div className="rounded-lg bg-white/5 p-2 text-xs text-[var(--text-secondary)]">{m.explain}</div>}
    </div>
  );
}
