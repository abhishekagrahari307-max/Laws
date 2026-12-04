export type LanguageMode = 'bilingual' | 'en' | 'hi';

export type UserMode = 'student' | 'citizen';

export type DraftTemplateId = 'rti' | 'cheque138' | 'cyber1930' | 'consumer' | 'fir' | 'rent';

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
  | 'consumer-rti-cyber'
  | 'railway'
  | 'parivahan'
  | 'aviation'
  | 'maritime'
  | 'banking'
  | 'admin-gov'
  | 'property'
  | 'family'
  | 'cyber-ip'
  | 'health-medical'
  | 'env-edu-labour';

export type LawLevel = 1 | 2 | 3 | 4;

export type InstrumentCategory =
  | 'Central Act'
  | 'Sectoral & Departmental'
  | 'Rules & Regulations'
  | 'State & Citizen Framework';

export type LegislativeStatus =
  | 'In Force'
  | 'New Enactment (2023-25)'
  | 'Amended & Modernized'
  | 'Includes Repealed Comparison';

export type AppView =
  | 'landing'
  | 'ai-assistant'
  | 'smart-study'
  | 'reader'
  | 'mapper'
  | 'constitution-explorer'
  | 'railway-parivahan'
  | 'citizen-gov-hub'
  | 'judiciary'
  | 'drafts'
  | 'draft-studio'
  | 'cases'
  | 'dictionary'
  | 'comparisons'
  | 'maxims'
  | 'flashcards'
  | 'mcq'
  | 'workspace';

/** Deep-linkable tabs inside the Citizen & Government Services hub (`#/citizen-gov-hub/<tab>`). */
export type CitizenHubTab =
  | 'rights'
  | 'calculators'
  | 'forms'
  | 'portals'
  | 'departments'
  | 'rules'
  | 'states';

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
  category:
    | 'Constitutional'
    | 'Criminal & Procedural'
    | 'Mercantile & Contract'
    | 'Corporate & Civic'
    | 'Transport & Mobility'
    | 'Banking & Governance'
    | 'Property & Family'
    | 'Cyber, Health & Labour';
  level?: LawLevel;
  instrumentCategory?: InstrumentCategory;
  legislativeStatus?: LegislativeStatus;
  ministry?: string;
  repealedNote?: string;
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
  instrumentType?: 'Central Act' | 'State Act' | 'Rules' | 'Regulations' | 'Notification';
  legalStatus?: 'Active' | 'New Law' | 'Amended' | 'Repealed/Replaced Reference';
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
  codePair: 'CrPC-BNSS' | 'IPC-BNS' | 'IEA-BSA' | 'SECTORAL-REFORM';
  oldAct: string;
  oldSection: string;
  newAct: string;
  newSection: string;
  topic: string;
  hindiTopic?: string;
  changeType:
    | 'New Provision'
    | 'Major Reform'
    | 'Timeline Added'
    | 'Modified & Modernized'
    | 'Consolidated';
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
  hinglishStory?: string;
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
  isPyq?: boolean;
  examTag?: string;
  question: string;
  hindiQuestion: string;
  options: [string, string, string, string];
  hindiOptions: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  hindiExplanation: string;
}

export interface LegalDictionaryEntry {
  id: string;
  term: string;
  hindiTerm: string;
  category:
    | 'Constitutional'
    | 'Criminal & Evidence'
    | 'Civil & Contract'
    | 'Property & Family'
    | 'Banking & Corporate'
    | 'Latin & Procedural';
  definition: string;
  hindiDefinition: string;
  hinglishExplain: string;
  linkedSection: string;
}

export interface RevisionPlanItem {
  id: string;
  statuteId: StatuteId;
  topicTitle: string;
  targetDate: string;
  stage: 'Day 1' | 'Day 3' | 'Day 7' | 'Day 21' | 'Completed';
  completed: boolean;
}

export interface BareActUnit {
  id: string;
  actCode: 'COI' | 'IPC' | 'CRPC' | 'IEA' | 'CPC' | 'MVA' | 'NIA' | 'IDA';
  actName: string;
  statuteId: StatuteId;
  unitType: 'Preamble' | 'Article' | 'Section';
  number: string;
  label: string;
  chapter?: string;
  title: string;
  text: string;
  status: string;
  replacement?: string;
}

export interface GazetteIpcBnsEntry {
  oldAct: string;
  oldSection: string;
  newAct: string;
  newSection: string;
  category: string;
  notes: string;
}
