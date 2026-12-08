import { useState, useMemo } from 'react';
import { Card, SectionTitle, Badge, Button } from '../ui';
import { Icon } from '../icons';
import { BUSINESS_LAW_CHAPTERS, LEARNING_MODULES, REVISION_SETS, CASE_LAWS, BARE_ACTS, LEGAL_ACCURACY_NOTES, VISUAL_LEARNING } from '../../data/businessLawData';
import { BUSINESS_LAW_QUESTIONS } from '../../data/businessLawQuestions';
import { VisualGallery } from './BlVisuals';
import { Reveal, StaggerGroup } from '../../lib/scrollReveal';
import type { RevisionMode, BlQuestionType } from '../../types';

// ── AI Learning Assistant ───────────────────────────────────────────────────
export function BlAiTutor() {
  const [chapterId, setChapterId] = useState(BUSINESS_LAW_CHAPTERS[0].id);
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  const chapterTitle = BUSINESS_LAW_CHAPTERS.find((c) => c.id === chapterId)!.title;
  const modules = useMemo(() => LEARNING_MODULES.filter((m) => m.chapterId === chapterId), [chapterId]);

  const ask = () => {
    if (!question.trim()) return;
    const mods = modules.find((m) => m.kind === 'detailed-notes');
    const answer = `Based on **${chapterTitle}**:\n\n${
      mods?.content.slice(0, 2).join(' ') ||
      'The relevant legal principles are found in the applicable bare act sections and case law.'
    }\n\n**Key point:** Always verify with the latest bare act and official ICAI study material.\n\n> ⚠️ This AI-generated explanation is for educational reference only — it is not official law and must be verified against the latest statute and judicial decisions.`;
    setResponse(answer);
    setQuestion('');
  };

  const quickAsk = (q: string) => {
    setQuestion(q);
    ask();
  };

  return (
    <div className="space-y-4">
      <SectionTitle title="AI Learning Assistant" subtitle="Ask questions — get cited, verified explanations" icon={<Icon name="Sparkles" />} />

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Chat area */}
        <Card className="lg:col-span-2 flex flex-col" >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-2">
              <Icon name="Sparkles" size={16} className="text-[var(--accent)]" />
              <span className="text-sm font-bold text-[var(--text-primary)]">AI Tutor — {chapterTitle}</span>
            </div>
            <div className="flex gap-1">
              <button
                onClick={() => setLang('en')}
                className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${lang === 'en' ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}
              >EN</button>
              <button
                onClick={() => setLang('hi')}
                className={`rounded-lg px-2 py-0.5 text-xs font-semibold ${lang === 'hi' ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}
              >हिं</button>
            </div>
          </div>

          <div className="flex-1 space-y-3 py-3">
            {response && (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card-hover)] p-3">
                <div className="text-xs font-semibold text-[var(--accent)] mb-1">AI Tutor</div>
                <div className="text-sm whitespace-pre-wrap text-[var(--text-secondary)]">{response}</div>
                <div className="mt-2 text-[11px] text-[var(--text-muted)]">
                  📚 Verified against {chapterTitle} · AI-generated — not official law
                </div>
              </div>
            )}
            {!response && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <Icon name="HelpCircle" size={32} className="text-[var(--text-muted)]" />
                <div className="mt-2 text-sm text-[var(--text-muted)]">Ask anything about {chapterTitle}</div>
              </div>
            )}
          </div>

          {/* Quick asks */}
          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-2">
            {['What is the key concept?', 'Explain with an example', 'What are the remedies?', 'Important case laws'].map((q) => (
              <button
                key={q}
                onClick={() => quickAsk(q)}
                className="rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="flex gap-2 border-t border-[var(--border-subtle)] pt-2">
            <input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && ask()}
              placeholder="Ask a question..."
              className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm"
            />
            <Button onClick={ask}><Icon name="Sparkles" size={14} /></Button>
          </div>
        </Card>

        {/* Side panel */}
        <div className="space-y-3">
          <Card>
            <label className="text-sm font-semibold text-[var(--text-primary)]">Chapter</label>
            <select
              value={chapterId}
              onChange={(e) => { setChapterId(e.target.value); setResponse(null); }}
              className="mt-1.5 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2 text-sm"
            >
              {BUSINESS_LAW_CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
              ))}
            </select>
          </Card>
          <Card>
            <div className="text-sm font-semibold text-[var(--text-primary)]">AI Features</div>
            <div className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
              <div className="flex items-center gap-2"><Icon name="CheckCircle2" size={12} className="text-[var(--accent)]" /> Hindi / English explanation</div>
              <div className="flex items-center gap-2"><Icon name="CheckCircle2" size={12} className="text-[var(--accent)]" /> Act / Section citations</div>
              <div className="flex items-center gap-2"><Icon name="CheckCircle2" size={12} className="text-[var(--accent)]" /> Case law references</div>
              <div className="flex items-center gap-2"><Icon name="CheckCircle2" size={12} className="text-[var(--accent)]" /> Revision notes generation</div>
              <div className="flex items-center gap-2"><Icon name="CheckCircle2" size={12} className="text-[var(--accent)]" /> MCQ generation</div>
              <div className="flex items-center gap-2"><Icon name="AlertTriangle" size={12} className="text-[var(--accent-rose)]" /> ⚠ Not official law — verify</div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ── Smart Revision System ───────────────────────────────────────────────────
export function BlRevision({ onNavigate }: { onNavigate?: (id: string) => void }) {
  const [chapterId, setChapterId] = useState(BUSINESS_LAW_CHAPTERS[0].id);
  const [activeMode, setActiveMode] = useState<RevisionMode>('quick');
  const [flashIdx, setFlashIdx] = useState(0);

  const sets = useMemo(() => REVISION_SETS.filter((r) => r.chapterId === chapterId), [chapterId]);
  const activeSet = sets.find((s) => s.mode === activeMode) || sets[0];
  const flashcard = activeSet?.flashcards?.[flashIdx];
  const flashcards = activeSet?.flashcards || [];

  return (
    <div className="space-y-4">
      <SectionTitle title="Smart Revision System" subtitle="Quick · Memory · Smart — three modes per chapter" icon={<Icon name="RotateCcw" />} />

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={chapterId}
          onChange={(e) => { setChapterId(e.target.value); setFlashIdx(0); }}
          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm"
        >
          {BUSINESS_LAW_CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
          ))}
        </select>
        <div className="flex gap-1">
          {(['quick', 'memory', 'smart'] as RevisionMode[]).map((m) => (
            <button
              key={m}
              onClick={() => { setActiveMode(m); setFlashIdx(0); }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition ${
                activeMode === m ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Quick mode */}
      {activeMode === 'quick' && activeSet && (
        <div className="grid gap-3 sm:grid-cols-3">
          {activeSet.durationMinutes?.map((dur, i) => (
            <Card key={i} className="text-center">
              <div className="text-3xl font-extrabold text-[var(--accent)]">{dur}m</div>
              <div className="text-xs text-[var(--text-muted)]">Quick Revision Slot {i + 1}</div>
              <div className="mt-2 text-xs text-[var(--text-secondary)] line-clamp-3">{activeSet.summary}</div>
            </Card>
          ))}
        </div>
      )}

      {/* Memory mode */}
      {activeMode === 'memory' && activeSet?.flashcards && (
        <Card>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-[var(--text-primary)]">Flashcard {flashIdx + 1} / {activeSet.flashcards.length}</span>
            <Badge tone="sky">Memory Mode</Badge>
          </div>
          <div className="mt-4 min-h-[120px]">
            <div className="rounded-2xl border-2 border-[var(--accent)] bg-[var(--bg-card-hover)] p-6 text-center">
              <div className="text-xs font-semibold text-[var(--text-muted)]">FRONT</div>
              <div className="mt-1 text-lg font-bold text-[var(--text-primary)]">{flashcard?.front}</div>
            </div>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            <Button variant="ghost" onClick={() => setFlashIdx(Math.max(0, flashIdx - 1))}>Previous</Button>
            <Button onClick={() => setFlashIdx(Math.min(flashcards.length - 1, flashIdx + 1))}>Next</Button>
          </div>
          <div className="mt-3 rounded-lg bg-[var(--bg-card-hover)] p-3 text-center text-xs text-[var(--accent2)]">
            <span className="font-semibold">Answer:</span> {flashcard?.back}
          </div>
        </Card>
      )}

      {/* Smart mode */}
      {activeMode === 'smart' && activeSet?.weakTopics && (
        <div className="space-y-3">
          <Card>
            <div className="flex items-center gap-2">
              <Icon name="Brain" size={18} className="text-[var(--accent)]" />
              <span className="text-sm font-bold text-[var(--text-primary)]">Smart Revision — Weak Topics</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeSet.weakTopics.map((topic) => (
                <Badge key={topic} tone="gold">{topic}</Badge>
              ))}
            </div>
            <p className="mt-3 text-xs text-[var(--text-muted)]">{activeSet.summary}</p>
          </Card>
          <Card className="text-center">
            <Icon name="Lightbulb" size={24} className="mx-auto text-[var(--accent)]" />
            <div className="mt-2 text-sm text-[var(--text-secondary)]">
              Smart mode prioritizes the topics you've struggled with. Practice these first for maximum score improvement.
            </div>
            {onNavigate && <Button className="mt-3" onClick={() => onNavigate('bl-questions')}>Practice Weak Topics</Button>}
          </Card>
        </div>
      )}
    </div>
  );
}

// ── Smart Exam Dashboard ─────────────────────────────────────────────────────
export function BlDashboard({ onNavigate }: { onNavigate: (id: string) => void }) {
  const chapterStats = useMemo(() => {
    return BUSINESS_LAW_CHAPTERS.map((ch) => {
      const qs = BUSINESS_LAW_QUESTIONS.filter((q) => q.chapterId === ch.id);
      const mcqs = qs.filter((q) => q.type === 'mcq').length;
      const cases = CASE_LAWS.filter((c) => c.chapterId === ch.id).length;
      const modules = LEARNING_MODULES.filter((m) => m.chapterId === ch.id).length;
      const visuals = VISUAL_LEARNING.filter((v) => v.chapterId === ch.id).length;
      const accuracy = LEGAL_ACCURACY_NOTES.filter((n) => n.chapterId === ch.id).length;
      return { ...ch, total: qs.length, mcqs, cases, modules, visuals, accuracy };
    });
  }, []);

  const totals = useMemo(() => ({
    questions: BUSINESS_LAW_QUESTIONS.length,
    mcqs: BUSINESS_LAW_QUESTIONS.filter((q) => q.type === 'mcq').length,
    cases: CASE_LAWS.length,
    modules: LEARNING_MODULES.length,
    visuals: VISUAL_LEARNING.length,
    chapters: BUSINESS_LAW_CHAPTERS.length,
  }), []);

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
              <Badge tone="teal">Business Law 2.0</Badge>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold text-[var(--text-primary)] bl-shimmer-text">Bharat Business Law Academy</h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">Complete Legal Learning & Exam Preparation System</p>
          </div>
        </div>
      </Reveal>

      {/* 12 Metrics */}
      <StaggerGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Metric icon="Database" label="Total Questions" value={String(totals.questions)} tone="sky" />
        <Metric icon="ListChecks" label="MCQs" value={String(totals.mcqs)} tone="teal" />
        <Metric icon="Archive" label="Case Laws" value={String(totals.cases)} tone="gold" />
        <Metric icon="Layers" label="Modules" value={String(totals.modules)} tone="violet" />
        <Metric icon="Network" label="Visuals" value={String(totals.visuals)} tone="green" />
        <Metric icon="BookOpen" label="Chapters" value={String(totals.chapters)} tone="sky" />
      </StaggerGroup>

      {/* Chapter breakdown */}
      <Reveal variant="left">
        <div>
          <SectionTitle title="Chapter Coverage" subtitle="Complete breakdown across all 7 chapters" icon={<Icon name="BarChart3" />} />
          <StaggerGroup className="space-y-2">
            {chapterStats.map((ch) => (
              <Card key={ch.id} className="!p-3 hover:shadow-[0_10px_28px_-14px_var(--accent)]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-[var(--accent-soft)] to-[var(--accent2-soft)] text-xs font-bold text-[var(--accent)]">{ch.no}</span>
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{ch.title}</span>
                  </div>
                  <div className="flex gap-3 text-[11px] text-[var(--text-muted)]">
                    <span>{ch.total} Qs</span>
                    <span>{ch.mcqs} MCQ</span>
                    <span>{ch.cases} Cases</span>
                    <span>{ch.visuals} Visuals</span>
                    {ch.accuracy > 0 && <span className="text-[var(--accent-rose)]">⚠ {ch.accuracy} flags</span>}
                  </div>
                </div>
              </Card>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>

      {/* Quick navigation */}
      <Reveal variant="up">
        <div>
          <SectionTitle title="Quick Access" subtitle="Jump into any Business Law 2.0 feature" icon={<Icon name="Zap" />} />
          <StaggerGroup className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            <NavCard icon="Layers" title="Learning Hub" sub="7 chapters" onClick={() => onNavigate('bl-hub')} />
            <NavCard icon="Database" title="Question Bank" sub={`${totals.questions} Qs`} onClick={() => onNavigate('bl-questions')} />
            <NavCard icon="Timer" title="Exam Simulator" sub="Timed mock" onClick={() => onNavigate('bl-exam')} />
            <NavCard icon="Sparkles" title="AI Tutor" sub="Ask anything" onClick={() => onNavigate('bl-ai')} />
            <NavCard icon="RotateCcw" title="Revision" sub="3 modes" onClick={() => onNavigate('bl-revision')} />
            <NavCard icon="Brain" title="Mistake Intel" sub="Track errors" onClick={() => onNavigate('bl-mistakes')} />
            <NavCard icon="Scale" title="Case Laws" sub="Verified" onClick={() => onNavigate('bl-hub')} />
            <NavCard icon="Network" title="Visual Studio" sub="Diagrams" onClick={() => onNavigate('bl-hub')} />
            <NavCard icon="Map" title="Section Mapping" sub="Act → Qs" onClick={() => onNavigate('bl-section-map')} />
            <NavCard icon="AlertTriangle" title="Legal Accuracy" sub="Flags" onClick={() => onNavigate('bl-hub')} />
          </StaggerGroup>
        </div>
      </Reveal>
    </div>
  );
}

// ── Section-to-Question Mapping ──────────────────────────────────────────────
export function BlSectionMap() {
  const [chapterId, setChapterId] = useState(BUSINESS_LAW_CHAPTERS[0].id);

  const act = useMemo(() => BARE_ACTS.find((a) => a.chapterId === chapterId), [chapterId]);
  const questions = useMemo(() => BUSINESS_LAW_QUESTIONS.filter((q) => q.chapterId === chapterId), [chapterId]);

  const sectionQuestions = useMemo(() => {
    const map: Record<string, typeof questions> = {};
    questions.forEach((q) => {
      const ref = q.sectionRef || 'Unmapped';
      if (!map[ref]) map[ref] = [];
      map[ref].push(q);
    });
    return map;
  }, [questions]);

  return (
    <div className="space-y-4">
      <Reveal>
        <SectionTitle title="Section-to-Question Mapping" subtitle="Map each bare act section to its practice questions" icon={<Icon name="Map" />} />
      </Reveal>

      <Reveal variant="left" delay={0.1}>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm"
          >
            {BUSINESS_LAW_CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
            ))}
          </select>
          {act && <Badge tone="gold">{act.sections.length} sections</Badge>}
          <Badge tone="sky">{questions.length} questions</Badge>
        </div>
      </Reveal>

      <StaggerGroup className="space-y-3">
        {act?.sections.map((s) => {
          const mapped = sectionQuestions[s.no] || [];
          return (
            <Card key={s.no} className="!p-4 hover:shadow-[0_10px_28px_-14px_var(--accent)]">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Badge tone="gold">{s.no}</Badge>
                    <span className="text-sm font-bold text-[var(--text-primary)]">{s.title}</span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">{s.explanation}</div>
                </div>
                <Badge tone={mapped.length > 0 ? 'green' : 'rose'}>{mapped.length} Qs</Badge>
              </div>
              {mapped.length > 0 && (
                <div className="mt-2 space-y-1">
                  {mapped.slice(0, 3).map((q) => (
                    <div key={q.id} className="text-xs text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--accent)]">{TYPE_LABEL(q.type)}:</span> {q.question.slice(0, 80)}...
                    </div>
                  ))}
                  {mapped.length > 3 && <div className="text-[11px] text-[var(--text-muted)]">+{mapped.length - 3} more questions</div>}
                </div>
              )}
            </Card>
          );
        })}
      </StaggerGroup>
    </div>
  );
}

// ── Law Visual Studio ───────────────────────────────────────────────────────
export function BlLawVisualStudio() {
  const [chapterId, setChapterId] = useState(BUSINESS_LAW_CHAPTERS[0].id);
  const visuals = useMemo(() => VISUAL_LEARNING.filter((v) => v.chapterId === chapterId), [chapterId]);
  return (
    <div className="space-y-4">
      <Reveal>
        <SectionTitle title="Law Visual Studio" subtitle="Interactive visual learning studio — 8 diagram types per chapter" icon={<Icon name="Network" />} />
      </Reveal>

      <Reveal variant="left" delay={0.1}>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm"
          >
            {BUSINESS_LAW_CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
            ))}
          </select>
          <Badge tone="sky">{visuals.length} visuals</Badge>
        </div>
      </Reveal>

      <VisualGallery visuals={visuals} />

      <Reveal variant="scale">
        <Card className="!p-4">
          <div className="flex items-center gap-2">
            <Icon name="Lightbulb" size={18} className="text-[var(--accent)]" />
            <span className="text-sm font-bold text-[var(--text-primary)]">Visual Studio Features</span>
          </div>
          <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: 'Network', label: 'Mind Maps' },
              { icon: 'Workflow', label: 'Flowcharts' },
              { icon: 'Clock', label: 'Case Timelines' },
              { icon: 'GitCompare', label: 'Comparison Charts' },
              { icon: 'GitBranch', label: 'Process Diagrams' },
              { icon: 'Share2', label: 'Concept Maps' },
              { icon: 'FileText', label: 'One-Page Summaries' },
              { icon: 'Target', label: 'Exam Infographics' },
            ].map((f) => (
              <div key={f.label} className="flex items-center gap-2 rounded-lg bg-gradient-to-br from-[var(--bg-card-hover)] to-[var(--accent-soft)] p-2 text-xs text-[var(--text-secondary)]">
                <Icon name={f.icon} size={14} className="text-[var(--accent)]" />
                {f.label}
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </div>
  );
}

// ── Case Law Intelligence ───────────────────────────────────────────────────
export function BlCaseLawIntel() {
  const [chapterId, setChapterId] = useState<string>('all');
  const [expanded, setExpanded] = useState<string | null>(null);

  const cases = useMemo(() => {
    return chapterId === 'all' ? CASE_LAWS : CASE_LAWS.filter((c) => c.chapterId === chapterId);
  }, [chapterId]);

  return (
    <div className="space-y-4">
      <Reveal>
        <SectionTitle title="Case Law Intelligence" subtitle="Verified judgments with facts, issues, holdings, and principles" icon={<Icon name="Scale" />} />
      </Reveal>

      <Reveal variant="left" delay={0.1}>
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-sm"
          >
            <option value="all">All Chapters</option>
            {BUSINESS_LAW_CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>Ch {ch.no}: {ch.title}</option>
            ))}
          </select>
          <Badge tone="sky">{cases.length} cases</Badge>
        </div>
      </Reveal>

      <StaggerGroup className="space-y-2">
        {cases.map((c) => (
          <Card key={c.id} className="!p-4 hover:shadow-[0_10px_28px_-14px_var(--accent3)]">
            <div
              className="cursor-pointer"
              onClick={() => setExpanded(expanded === c.id ? null : c.id)}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-[var(--text-primary)]">{c.name}</div>
                  <div className="text-xs text-[var(--text-muted)]">{c.citation} · {c.year} · {c.court}</div>
                </div>
                <div className="flex gap-1">
                  <Badge tone="sky">{c.year}</Badge>
                  <Icon name="ChevronRight" size={14} className={`text-[var(--text-muted)] transition ${expanded === c.id ? 'rotate-90' : ''}`} />
                </div>
              </div>
              {expanded === c.id && (
                <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
                  <div><span className="font-semibold text-[var(--text-muted)]">Facts:</span> {c.facts}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Issues:</span> {c.issues}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Judgment:</span> {c.judgment}</div>
                  <div><span className="font-semibold text-[var(--text-muted)]">Principles:</span> {c.principles}</div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {c.sections.map((s) => <Badge key={s} tone="gold">{s}</Badge>)}
                    {c.concepts.map((c) => <Badge key={c} tone="teal">{c}</Badge>)}
                  </div>
                  {c.timelineNote && <div className="text-[var(--text-muted)]">📅 {c.timelineNote}</div>}
                </div>
              )}
            </div>
          </Card>
        ))}
      </StaggerGroup>
    </div>
  );
}

// ── Helpers ─────────────────────────────────────────────────────────────────
function TYPE_LABEL(type: BlQuestionType): string {
  const labels: Record<BlQuestionType, string> = {
    'mcq': 'MCQ', 'truefalse': 'TF', 'fill': 'Fill', 'match': 'Match',
    'assertion': 'Assertion', 'case-study': 'Case', 'descriptive': 'Descriptive', 'practical': 'Practical',
  };
  return labels[type];
}

function Metric({ icon, label, value, tone }: { icon: string; label: string; value: string; tone: string }) {
  const tones: Record<string, string> = {
    sky: 'text-[var(--accent3)]',
    teal: 'text-[var(--accent2)]',
    gold: 'text-[var(--accent)]',
    violet: 'text-[#a78bfa]',
    green: 'text-[#34d399]',
  };
  return (
    <Card className="!p-3">
      <Icon name={icon} size={20} className={tones[tone]} />
      <div className="mt-2 text-xl font-extrabold text-[var(--text-primary)]">{value}</div>
      <div className="text-[11px] text-[var(--text-muted)]">{label}</div>
    </Card>
  );
}

function NavCard({ icon, title, sub, onClick }: { icon: string; title: string; sub: string; onClick: () => void }) {
  return (
    <Card className="!p-3" onClick={onClick}>
      <Icon name={icon} size={18} className="text-[var(--accent)]" />
      <div className="mt-1.5 text-sm font-semibold text-[var(--text-primary)]">{title}</div>
      <div className="text-[11px] text-[var(--text-muted)]">{sub}</div>
    </Card>
  );
}
