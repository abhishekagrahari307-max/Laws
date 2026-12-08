// ═══════════════════════════════════════════════════════════════════════════
// CA GURUKUL — Core domain types
// Extensible schema: CA Foundation / Intermediate / Final today, with CS / CMA /
// B.Com / M.Com ready to plug into the same `courses` tree.
// ═══════════════════════════════════════════════════════════════════════════

export type CourseId =
  | 'foundation'
  | 'intermediate'
  | 'final'
  | 'cs'
  | 'cma'
  | 'bcom'
  | 'mcom';

export type GroupId = 'g1' | 'g2' | 'none';

export interface Chapter {
  id: string;
  no: number;
  title: string;
  topics: string[];
  /** percentage 0-100 of student completion (local progress) */
  weight?: number;
}

export interface Subject {
  id: string;
  code: string;
  title: string;
  chapters: Chapter[];
  /** tailwind-ish accent color token */
  accent: string;
}

export interface Group {
  id: GroupId;
  title: string;
  subjects: Subject[];
}

export interface Course {
  id: CourseId;
  title: string;
  short: string;
  tagline: string;
  /** ICAI scheme version this course maps to */
  scheme: string;
  accent: string;
  groups: Group[];
  live: boolean;
}

// ── Question Bank ───────────────────────────────────────────────────────────
export type QuestionType =
  | 'mcq'
  | 'practical'
  | 'theory'
  | 'case-study'
  | 'descriptive'
  | 'numerical';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionSource = 'pyq' | 'rtp' | 'mtp' | 'practice' | 'study';
export type ExamAttempt = 'May 2024' | 'Sep 2024' | 'Nov 2024' | 'May 2025' | 'Sep 2025' | 'Jan 2026' | 'May 2026' | 'Sep 2026' | 'Nov 2026' | 'May 2027';

export interface QuestionOption {
  id: string;
  text: string;
  correct?: boolean;
}

export interface Question {
  id: string;
  course: CourseId;
  group: GroupId;
  subjectId: string;
  chapterId: string;
  topic?: string;
  type: QuestionType;
  difficulty: Difficulty;
  marks: number;
  source: QuestionSource;
  attempt: ExamAttempt;
  year: number;
  question: string;
  options?: QuestionOption[];
  suggestedAnswer: string;
  explanation: string;
  /** applicable Finance Act / Assessment Year / amendment note */
  applicability: string;
  bookmarked?: boolean;
  /** student personal note (local) */
  note?: string;
  tags?: string[];
}

// ── Law Library ─────────────────────────────────────────────────────────────
export interface LawSection {
  no: string;
  title: string;
  text: string;
  explanation: string;
  applicability: string;
  caseLaws?: string[];
  mcqs?: { q: string; options: string[]; answer: number; explain: string }[];
}

export interface LawAct {
  id: string;
  shortTitle: string;
  fullTitle: string;
  category: 'corporate' | 'commercial' | 'insolvency' | 'regulatory' | 'tax';
  relevance: string;
  applicableExams: string[];
  sections: LawSection[];
}

// ── AI Assistants ───────────────────────────────────────────────────────────
export interface AiAssistant {
  id: string;
  name: string;
  role: string;
  description: string;
  prompt: string;
  accent: string;
  icon: string;
}

// ── Tools / Calculators ─────────────────────────────────────────────────────
export interface ToolDef {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  accent: string;
}

// ── Navigation / Modules ─────────────────────────────────────────────────────
export type ModuleCategory =
  | 'learn'
  | 'practice'
  | 'intelligence'
  | 'library'
  | 'tools'
  | 'manage';

export interface ModuleDef {
  id: string;
  label: string;
  icon: string;
  category: ModuleCategory;
  badge?: string;
}

// ── Dashboard / analytics seed ───────────────────────────────────────────────
export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  kind: 'exam' | 'update' | 'result' | 'system';
}

export interface SubjectPerf {
  subject: string;
  accuracy: number;
  attempts: number;
  color: string;
}

// ═══════════════════════════════════════════════════════════════════════════
// BUSINESS LAW 2.0 — Master Upgrade types
// Bharat Business Law Academy — Learn → Understand → Visualize → Practice →
// Analyze → Revise → Master
// ═══════════════════════════════════════════════════════════════════════════

// ── Advanced Chapter Learning System: 10 learning modules per chapter ──────
export type LearningModuleKind =
  | 'introduction'
  | 'basic-concepts'
  | 'detailed-notes'
  | 'section-library'
  | 'case-laws'
  | 'visual-learning'
  | 'practical-examples'
  | 'question-bank'
  | 'case-studies'
  | 'revision';

export interface LearningModule {
  id: string;
  chapterId: string;
  no: number;
  kind: LearningModuleKind;
  title: string;
  summary: string;
  content: string[];
  /** sections covered, for section-library / section-to-question mapping */
  sections?: string[];
  /** related case law names */
  cases?: string[];
}

// ── Advanced Visual Learning ────────────────────────────────────────────────
export type VisualKind =
  | 'mind-map'
  | 'flowchart'
  | 'timeline'
  | 'comparison-chart'
  | 'process-diagram'
  | 'concept-map'
  | 'one-page-summary'
  | 'exam-infographic';

export interface VisualLearning {
  id: string;
  chapterId: string;
  kind: VisualKind;
  title: string;
  /** structured nodes/steps for rendering diagrams */
  steps?: string[];
  /** comparison rows for difference tables */
  comparisons?: { a: string; b: string; diff: string }[];
  /** timeline entries for case law timelines */
  timeline?: { year: string; event: string }[];
  summary: string;
}

// ── Section Library / Bare Act ─────────────────────────────────────────────
export interface BareActSection {
  no: string;
  title: string;
  text: string;
  explanation: string;
  applicability: string;
  effectiveFrom?: string;
  amendedBy?: string;
  repealed?: boolean;
  caseLaws?: string[];
  /** question ids mapped to this section (Section-to-Question Mapping) */
  questionIds?: string[];
}

export interface BareAct {
  id: string;
  shortTitle: string;
  fullTitle: string;
  chapterId: string;
  category: 'corporate' | 'commercial' | 'regulatory' | 'insolvency' | 'tax';
  overview: string;
  effectiveDate: string;
  latestAmendment: string;
  sections: BareActSection[];
}

// ── Case Law Intelligence ───────────────────────────────────────────────────
export interface CaseLawRecord {
  id: string;
  chapterId: string;
  name: string;
  citation: string;
  year: string;
  court: 'Supreme Court' | 'High Court' | 'Tribunal' | 'Privy Council';
  facts: string;
  issues: string;
  judgment: string;
  principles: string;
  sections: string[];
  concepts: string[];
  timelineNote?: string;
}

// ── Expanded Question Bank ───────────────────────────────────────────────────
export type BlQuestionType =
  | 'mcq'
  | 'truefalse'
  | 'fill'
  | 'match'
  | 'assertion'
  | 'case-study'
  | 'descriptive'
  | 'practical';

export interface BlQuestion {
  id: string;
  chapterId: string;
  chapterNo: number;
  type: BlQuestionType;
  question: string;
  options?: { id: string; text: string; correct?: boolean }[];
  answer: string;
  explanation?: string;
  /** source: PYQ / practice / RTP / generated */
  source: 'pyq' | 'practice' | 'rtp' | 'mtp' | 'generated';
  /** mapped bare act section (Section-to-Question Mapping) */
  sectionRef?: string;
  /** mapped case law (Case Law Questions) */
  caseRef?: string;
  year?: number;
  difficulty: 'easy' | 'medium' | 'hard';
  marks: number;
}

// ── Smart Revision System ────────────────────────────────────────────────────
export type RevisionMode = 'quick' | 'memory' | 'smart';

export interface RevisionSet {
  id: string;
  chapterId: string;
  mode: RevisionMode;
  title: string;
  /** quick revision durations in minutes */
  durationMinutes?: number[];
  /** memory revision flashcard content */
  flashcards?: { front: string; back: string }[];
  /** smart revision: weak topics / spaced repetition intervals */
  weakTopics?: string[];
  summary: string;
}

// ── Smart Exam Dashboard analytics ──────────────────────────────────────────
export interface ChapterProgress {
  chapterId: string;
  title: string;
  completion: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  avgTimeSec: number;
  weak: boolean;
  strong: boolean;
}

// ── Legal Accuracy flags ────────────────────────────────────────────────────
export interface LegalAccuracyNote {
  id: string;
  chapterId: string;
  ref: string;
  issue: string;
  severity: 'info' | 'warning' | 'outdated' | 'corrected';
  note: string;
}
