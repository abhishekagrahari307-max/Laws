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
