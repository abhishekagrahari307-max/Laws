import { useState } from 'react';
import { Card, Badge, Tabs, Button, Empty } from './ui';
import { Icon } from './icons';
import { COURSES } from '../data/catalog';
import { ALL_QUESTIONS } from '../data/questions';
import { FOUNDATION_LAW_NOTES, FOUNDATION_ECO_NOTES } from '../data/foundationNotes';
import { BRAND } from '../lib/brand';
import { clsx } from '../lib/format';
import type { Chapter, Course, Subject } from '../types';

export function CourseView({ courseId, onNavigate }: { courseId: string; onNavigate: (id: string, ctx?: any) => void }) {
  const course = COURSES.find((c) => c.id === courseId) as Course | undefined;
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [chapterId, setChapterId] = useState<string | null>(null);

  if (!course) return <Empty title="Course not found" />;

  const allSubjects = course.groups.flatMap((g) => g.subjects);
  const activeSubject = subjectId ? allSubjects.find((s) => s.id === subjectId) : null;
  const activeChapter = activeSubject?.chapters.find((c) => c.id === chapterId) ?? null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold" style={{ color: course.accent }}>{course.title}</h1>
          <p className="text-sm text-[var(--text-muted)]">{course.tagline} · {course.scheme}</p>
        </div>
        <Badge tone="gold">{course.groups.reduce((a, g) => a + g.subjects.length, 0)} Papers</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        {/* Subject / chapter tree */}
        <div className="space-y-3">
          {course.groups.map((g) => (
            <Card key={g.id} hover={false}>
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">{g.title}</div>
              <div className="space-y-1.5">
                {g.subjects.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { setSubjectId(s.id); setChapterId(null); }}
                    className={clsx('w-full rounded-xl border p-2.5 text-left transition', subjectId === s.id ? 'border-[var(--border-strong)] bg-[var(--accent-soft)]' : 'border-[var(--border-subtle)] hover:bg-white/5')}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{s.title}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">{s.code}</span>
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)]">{s.chapters.length} chapters</div>
                  </button>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Detail */}
        <div className="space-y-3">
          {!activeSubject && (
            <Empty icon={<Icon name="BookOpen" size={28} />} title="Select a paper" body="Choose a subject from the left to view chapter-wise study material, notes, questions, RTP/MTP, MCQs and AI doubt solving." />
          )}

          {activeSubject && !activeChapter && (
            <Card>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold">{activeSubject.title}</h2>
                <Badge tone="teal">{activeSubject.chapters.length} Chapters</Badge>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {activeSubject.chapters.map((c: Chapter) => {
                  const qs = ALL_QUESTIONS.filter((q) => q.subjectId === activeSubject.id && q.chapterId === c.id);
                  return (
                    <button key={c.id} onClick={() => setChapterId(c.id)} className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 text-left hover:border-[var(--border-strong)]">
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">Ch. {c.no}: {c.title}</div>
                        <div className="text-[11px] text-[var(--text-muted)]">{c.topics.join(' · ')}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-[10px] text-[var(--text-muted)]">{qs.length} Qs</div>
                        <Icon name="ChevronRight" className="text-[var(--text-muted)]" size={16} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          )}

          {activeChapter && activeSubject && (
            <ChapterDetail subject={activeSubject} chapter={activeChapter} courseId={courseId} onNavigate={onNavigate} onBack={() => setChapterId(null)} />
          )}
        </div>
      </div>
    </div>
  );
}

function ChapterDetail({ subject, chapter, courseId, onNavigate, onBack }: { subject: Subject; chapter: Chapter; courseId: string; onNavigate: (id: string, ctx?: any) => void; onBack: () => void }) {
  const [tab, setTab] = useState<string>('notes');
  const qs = ALL_QUESTIONS.filter((q) => q.subjectId === subject.id && q.chapterId === chapter.id);
  const mcqs = qs.filter((q) => q.type === 'mcq');

  return (
    <Card>
      <button onClick={onBack} className="mb-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent)]">← Back to {subject.title}</button>
      <div className="mb-1 text-xs text-[var(--text-muted)]">{subject.title} · Ch. {chapter.no}</div>
      <h2 className="text-xl font-bold text-[var(--text-primary)]">{chapter.title}</h2>
      <div className="mt-1 flex flex-wrap gap-1.5">
        {chapter.topics.map((t) => <Badge key={t} tone="neutral">{t}</Badge>)}
      </div>

      <div className="my-3">
        <Tabs
          active={tab}
          onChange={setTab}
          tabs={[
            { id: 'notes', label: 'Notes' },
            { id: 'questions', label: `Questions (${qs.length})` },
            { id: 'rtp', label: 'RTP / MTP' },
            { id: 'mcq', label: `MCQ (${mcqs.length})` },
            { id: 'mock', label: 'Mock' },
            { id: 'ai', label: 'AI Doubt' },
          ]}
        />
      </div>

      {tab === 'notes' && (
        <NotesView chapter={chapter} onNavigate={onNavigate} />
      )}

      {tab === 'questions' && (
        qs.length ? (
          <div className="space-y-2">
            {qs.map((q) => (
              <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3">
                <div className="flex items-center gap-2">
                  <Badge tone={q.type === 'mcq' ? 'teal' : q.type === 'case-study' ? 'violet' : 'gold'}>{q.type.toUpperCase()}</Badge>
                  <Badge tone="neutral">{q.source.toUpperCase()} · {q.attempt}</Badge>
                  <Badge tone="neutral">{q.marks} marks</Badge>
                </div>
                <div className="mt-1.5 text-sm text-[var(--text-primary)]">{q.question}</div>
                <button onClick={() => onNavigate('question-bank', { focus: q.id })} className="mt-2 text-xs font-semibold text-[var(--accent)]">Open in Question Vault →</button>
              </div>
            ))}
          </div>
        ) : <Empty title="No questions yet" body="The ingestion pipeline will auto-populate verified questions for this chapter from ICAI PYQ/RTP/MTP." />
      )}

      {tab === 'rtp' && (
        <div className="space-y-2 text-sm">
          <p className="text-[var(--text-muted)]">Revision Test Papers & Mock Test Papers are linked to the official ICAI BoS portal (we never re-host copyrighted PDFs).</p>
          <a href={BRAND.icai.bos} target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3 hover:border-[var(--border-strong)]">
            <span>Open ICAI BoS — {subject.title} RTP/MTP</span><Icon name="Globe" size={16} className="text-[var(--accent2)]" />
          </a>
        </div>
      )}

      {tab === 'mcq' && (
        mcqs.length ? (
          <div className="space-y-2">
            {mcqs.map((q) => (
              <div key={q.id} className="rounded-xl border border-[var(--border-subtle)] bg-white/5 p-3">
                <div className="text-sm text-[var(--text-primary)]">{q.question}</div>
                <div className="mt-2 grid gap-1 text-xs text-[var(--text-secondary)]">
                  {q.options?.map((o) => <div key={o.id} className={clsx(o.correct && 'font-semibold text-[var(--accent2)]')}>{o.id.toUpperCase()}. {o.text} {o.correct && '✓'}</div>)}
                </div>
              </div>
            ))}
          </div>
        ) : <Empty title="No MCQs yet" body="Practice MCQs for this chapter appear here as the engine ingests them." />
      )}

      {tab === 'mock' && (
        <div className="space-y-2">
          <p className="text-sm text-[var(--text-muted)]">Launch a chapter-wise test drawn from the verified Question Vault.</p>
          <Button onClick={() => onNavigate('mock-tests', { courseId, subjectId: subject.id, chapterId: chapter.id })}>Start Chapter Test</Button>
        </div>
      )}

      {tab === 'ai' && (
        <div className="rounded-xl bg-[var(--accent2-soft)] p-3 text-sm text-[var(--text-secondary)]">
          <Icon name="Sparkles" className="mr-1 inline text-[var(--accent2)]" size={14} />
          Stuck on <b className="text-[var(--text-primary)]">{chapter.title}</b>? Ask the AI Doubt Solver — it explains with the applicable attempt, Finance Act and study-material edition.
          <div className="mt-2"><Button variant="accent" size="sm" onClick={() => onNavigate('ai-tutor', { subject: subject.title, chapter: chapter.title })}>Ask AI Tutor</Button></div>
        </div>
      )}
    </Card>
  );
}


/**
 * Chapter notes view. Shows real structured revision notes extracted from the
 * CA Foundation study material for Foundation chapters; falls back to the
 * generic topic framework for other chapters.
 */
function NotesView({ chapter, onNavigate }: { chapter: Chapter; onNavigate: (id: string, ctx?: any) => void }) {
  const allNotes = [...FOUNDATION_LAW_NOTES, ...FOUNDATION_ECO_NOTES];
  const note = allNotes.find((n) => n.id === chapter.id);

  if (note && note.keypoints.length) {
    return (
      <div className="space-y-3 text-sm text-[var(--text-secondary)]">
        <div>
          <h3 className="mb-1 text-sm font-bold text-[var(--text-primary)]">{note.title}</h3>
          <p className="text-[var(--text-muted)]">Structured revision notes — key points extracted from CA Foundation study material for quick recall.</p>
        </div>
        <ul className="list-disc space-y-1.5 pl-5">
          {note.keypoints.map((kp, i) => <li key={i} className="leading-relaxed">{kp}</li>)}
        </ul>
        <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[var(--accent)]">
          <Icon name="Sparkles" className="mr-1 inline" size={14} /> Want a personalised note set? Ask the <button className="underline" onClick={() => onNavigate('ai-tutor')}>AI Notes Maker</button> for this chapter.
        </div>
      </div>
    );
  }

  // Fallback for non-Foundation chapters
  return (
    <div className="space-y-2 text-sm text-[var(--text-secondary)]">
      <p>Structured revision notes for <b>{chapter.title}</b>. The Auto Content Engine generates chapter summaries, formula sheets and key points directly from ICAI study material editions.</p>
      <ul className="list-disc space-y-1 pl-5">
        {chapter.topics.map((t) => <li key={t}>Key concept: <b className="text-[var(--text-primary)]">{t}</b> — definition, applicability & exam technique.</li>)}
      </ul>
      <div className="rounded-xl bg-[var(--accent-soft)] p-3 text-[var(--accent)]">
        <Icon name="Sparkles" className="mr-1 inline" size={14} /> Ask the <button className="underline" onClick={() => onNavigate('ai-tutor')}>AI Notes Maker</button> to generate a personalised note set for this chapter.
      </div>
    </div>
  );
}
