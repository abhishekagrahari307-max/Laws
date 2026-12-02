export type LanguageMode = 'bilingual' | 'en' | 'hi';

export type StatuteId =
  | 'constitution'
  | 'bnss'
  | 'bns'
  | 'bsa'
  | 'contract'
  | 'soga'
  | 'partnership'
  | 'companies'
  | 'nia'
  | 'consumer-rti-cyber';

export type AppView =
  | 'landing'
  | 'smart-study'
  | 'reader'
  | 'mapper'
  | 'constitution-explorer'
  | 'cases'
  | 'comparisons'
  | 'maxims'
  | 'flashcards'
  | 'mcq'
  | 'workspace';

export type ProvisionImportance = 'core' | 'landmark' | 'reform-2023' | 'standard';

export interface StatuteMeta {
  id: StatuteId;
  shortName: string;
  hindiShortName?: string;
  title: string;
  hindiTitle: string;
  actNumber: string;
  enactedDate: string;
  enforcedDate: string;
  category: 'Constitutional' | 'Criminal & Procedural' | 'Mercantile & Contract' | 'Corporate & Civic';
  totalUnitsLabel: string;
  chaptersLabel: string;
  tagline: string;
  hindiTagline?: string;
  overview: string;
  hindiOverview?: string;
  keyHighlights: string[];
  hindiHighlights?: string[];
  accentColor: 'teal' | 'amber' | 'rose' | 'sky' | 'emerald' | 'indigo';
}

export interface LegalProvision {
  id: string;
  statuteId: StatuteId;
  sectionLabel: string;
  hindiSectionLabel?: string;
  numberKey: string;
  chapter: string;
  hindiChapter?: string;
  title: string;
  hindiTitle?: string;
  formerProvision?: string;
  importance: ProvisionImportance;
  statutoryText: string;
  hindiText?: string;
  simplifiedPoints: string[];
  hindiPoints?: string[];
  illustration?: string;
  hindiIllustration?: string;
  landmarkCase?: {
    name: string;
    citation: string;
    principle: string;
    hindiPrinciple?: string;
  };
  punishmentOrRemedy?: string;
  tags: string[];
}

export interface CriminalLawMapping {
  id: string;
  codePair: 'CrPC-BNSS' | 'IPC-BNS' | 'IEA-BSA';
  oldAct: string;
  oldSection: string;
  newAct: string;
  newSection: string;
  topic: string;
  hindiTopic?: string;
  changeType: 'New Provision' | 'Major Reform' | 'Timeline Added' | 'Modified & Modernized' | 'Consolidated';
  summaryOfChange: string;
  hindiSummary?: string;
  practicalImpact: string;
  hindiImpact?: string;
}

export interface ConstitutionPart {
  partNumber: string;
  title: string;
  hindiTitle?: string;
  articlesRange: string;
  keyTopics: string;
  hindiTopics?: string;
}

export interface ConstitutionSchedule {
  number: number;
  title: string;
  hindiTitle?: string;
  articlesLinked: string;
  keyDetails: string;
  hindiDetails?: string;
}

export interface ConstitutionalAmendment {
  number: string;
  year: number;
  knownAs: string;
  hindiKnownAs?: string;
  keyChanges: string;
  hindiChanges?: string;
}

export interface LandmarkCase {
  id: string;
  name: string;
  citation: string;
  year: number;
  court: string;
  statuteId: StatuteId;
  linkedProvision: string;
  subjectTag: string;
  facts: string;
  issue: string;
  held: string;
  hindiHeld?: string;
  significance: string;
  hindiSignificance?: string;
}

export interface LegalMaxim {
  id: string;
  latin: string;
  literalMeaning: string;
  hindiMeaning: string;
  subject: string;
  linkedProvision: string;
  explanation: string;
  hindiExplanation: string;
  example: string;
}

export interface LegalComparison {
  id: string;
  title: string;
  hindiTitle: string;
  subject: string;
  statuteId: StatuteId;
  leftHeading: string;
  rightHeading: string;
  rows: {
    basis: string;
    hindiBasis?: string;
    left: string;
    hindiLeft?: string;
    right: string;
    hindiRight?: string;
  }[];
}

export interface FlashcardItem {
  id: string;
  statuteId: StatuteId;
  badge: string;
  frontPrompt: string;
  hindiFrontPrompt: string;
  backAnswer: string;
  hindiBackAnswer: string;
  keyTakeaway: string;
  hindiTakeaway?: string;
}

export interface McqQuestion {
  id: string;
  statuteId: StatuteId;
  sectionRef: string;
  difficulty: 'Foundation' | 'Intermediate' | 'Judiciary / Exam';
  question: string;
  hindiQuestion: string;
  options: [string, string, string, string];
  hindiOptions: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hindiExplanation: string;
}
