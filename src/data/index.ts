import {
  ALL_STATUTES,
  CATALOG_COUNTS,
  STATUTE_BY_ID,
  STATUTE_VERIFICATION,
  buildErrorReportUrl,
} from './catalogMeta';
import {
  CONSTITUTION_AMENDMENTS,
  CONSTITUTION_PARTS,
  CONSTITUTION_PREAMBLE,
  CONSTITUTION_PROVISIONS,
  CONSTITUTION_SCHEDULES,
} from './constitutionData';
import {
  BNSS_PROVISIONS,
  BNS_PROVISIONS,
  BSA_PROVISIONS,
  CRIMINAL_LAW_MAPPINGS,
} from './bnssAndCriminalData';
import { CONTRACT_ACT_PROVISIONS } from './contractActData';
import { SALE_OF_GOODS_PROVISIONS } from './saleOfGoodsData';
import { OTHER_ACTS_PROVISIONS } from './otherActsData';
import { SECTORAL_LAWS_PART1 } from './sectoralLawsPart1';
import { SECTORAL_LAWS_PART2 } from './sectoralLawsPart2';
import {
  LANDMARK_CASES as BASE_LANDMARK_CASES,
  LEGAL_COMPARISONS,
  LEGAL_MAXIMS,
} from './casesAndMaximsData';
import {
  FLASHCARDS_DATA as BASE_FLASHCARDS,
  MCQ_QUESTIONS as BASE_MCQS,
} from './practiceData';
import {
  SECTORAL_FLASHCARDS,
  SECTORAL_LANDMARK_CASES,
  SECTORAL_PYQ_MCQS,
  SECTORAL_REFORM_MAPPINGS,
} from './sectoralPracticeAndMappings';
import { SMART_STUDY_CHAPTERS } from './smartStudyData';
import { EXPANDED_SMART_STUDY_CHAPTERS } from './smartStudyExpandedData';
import { LEGAL_DICTIONARY } from './dictionaryData';
import {
  CITIZEN_RIGHTS_CHARTER,
  DEPARTMENT_DIRECTORY,
  GOV_RULES_NOTIFICATIONS,
  LEGAL_FORMS_LIBRARY,
  STATE_LAWS_EXPLORER,
  TRAFFIC_CHALLAN_RATES,
} from './citizenAndGovData';
import {
  MAPPINGS_HINDI_PATCH,
  PROVISIONS_HINDI_PATCH,
} from './hindiContent';
import {
  CriminalLawMapping,
  FlashcardItem,
  LandmarkCase,
  LegalProvision,
  McqQuestion,
} from '../types/legal';

export {
  ALL_STATUTES,
  CATALOG_COUNTS,
  STATUTE_BY_ID,
  STATUTE_VERIFICATION,
  buildErrorReportUrl,
};

const RAW_PROVISIONS: LegalProvision[] = [
  ...CONSTITUTION_PROVISIONS,
  ...BNSS_PROVISIONS,
  ...BNS_PROVISIONS,
  ...BSA_PROVISIONS,
  ...CONTRACT_ACT_PROVISIONS,
  ...SALE_OF_GOODS_PROVISIONS,
  ...OTHER_ACTS_PROVISIONS,
  ...SECTORAL_LAWS_PART1,
  ...SECTORAL_LAWS_PART2,
];

export const ALL_PROVISIONS: LegalProvision[] = RAW_PROVISIONS.map((p) => ({
  ...p,
  ...(PROVISIONS_HINDI_PATCH[p.id] ?? {}),
}));

export const ALL_CRIMINAL_MAPPINGS: CriminalLawMapping[] = [
  ...CRIMINAL_LAW_MAPPINGS.map((m) => ({
    ...m,
    ...(MAPPINGS_HINDI_PATCH[m.id] ?? {}),
  })),
  ...SECTORAL_REFORM_MAPPINGS,
];

export const LANDMARK_CASES: LandmarkCase[] = [
  ...BASE_LANDMARK_CASES,
  ...SECTORAL_LANDMARK_CASES,
];

export const FLASHCARDS_DATA: FlashcardItem[] = [
  ...BASE_FLASHCARDS,
  ...SECTORAL_FLASHCARDS,
];

export const MCQ_QUESTIONS: McqQuestion[] = [
  ...BASE_MCQS.map((q, idx) => ({
    ...q,
    isPyq: q.difficulty === 'Judiciary / Exam' || idx % 2 === 0,
    examTag:
      q.difficulty === 'Judiciary / Exam'
        ? 'Judiciary / PCS-J PYQ'
        : q.statuteId === 'contract' || q.statuteId === 'soga' || q.statuteId === 'nia'
        ? 'CA / LLB / AIBE PYQ'
        : 'UPSC / CLAT Law PYQ',
  })),
  ...SECTORAL_PYQ_MCQS,
];

export const ALL_SMART_STUDY_CHAPTERS = [
  ...SMART_STUDY_CHAPTERS,
  ...EXPANDED_SMART_STUDY_CHAPTERS,
];

export {
  CONSTITUTION_PREAMBLE,
  CONSTITUTION_PARTS,
  CONSTITUTION_SCHEDULES,
  CONSTITUTION_AMENDMENTS,
  LEGAL_MAXIMS,
  LEGAL_COMPARISONS,
  LEGAL_DICTIONARY,
  TRAFFIC_CHALLAN_RATES,
  CITIZEN_RIGHTS_CHARTER,
  DEPARTMENT_DIRECTORY,
  LEGAL_FORMS_LIBRARY,
  GOV_RULES_NOTIFICATIONS,
  STATE_LAWS_EXPLORER,
};

export {
  TOPIC_INFOGRAPHICS,
  INFOGRAPHIC_BY_STATUTE,
  TOTAL_INFOGRAPHIC_NODES,
  CARD_NODE_LINKS,
  getHighlightedNodeIdsForCard,
  extractSectionTokens,
} from './flashcardInfographicsData';
export type { TopicInfographic, InfographicNode } from './flashcardInfographicsData';
