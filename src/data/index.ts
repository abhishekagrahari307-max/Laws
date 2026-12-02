import { STATUTES_META } from './statutesMeta';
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
import {
  LANDMARK_CASES,
  LEGAL_COMPARISONS,
  LEGAL_MAXIMS,
} from './casesAndMaximsData';
import { FLASHCARDS_DATA, MCQ_QUESTIONS } from './practiceData';
import {
  MAPPINGS_HINDI_PATCH,
  PROVISIONS_HINDI_PATCH,
  STATUTES_HINDI_PATCH,
} from './hindiContent';
import { CriminalLawMapping, LegalProvision, StatuteId, StatuteMeta } from '../types/legal';

export const ALL_STATUTES: StatuteMeta[] = STATUTES_META.map((s) => ({
  ...s,
  ...(STATUTES_HINDI_PATCH[s.id] ?? {}),
}));

export const STATUTE_BY_ID: Record<StatuteId, StatuteMeta> = ALL_STATUTES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<StatuteId, StatuteMeta>
);

const RAW_PROVISIONS: LegalProvision[] = [
  ...CONSTITUTION_PROVISIONS,
  ...BNSS_PROVISIONS,
  ...BNS_PROVISIONS,
  ...BSA_PROVISIONS,
  ...CONTRACT_ACT_PROVISIONS,
  ...SALE_OF_GOODS_PROVISIONS,
  ...OTHER_ACTS_PROVISIONS,
];

export const ALL_PROVISIONS: LegalProvision[] = RAW_PROVISIONS.map((p) => ({
  ...p,
  ...(PROVISIONS_HINDI_PATCH[p.id] ?? {}),
}));

export const ALL_CRIMINAL_MAPPINGS: CriminalLawMapping[] = CRIMINAL_LAW_MAPPINGS.map((m) => ({
  ...m,
  ...(MAPPINGS_HINDI_PATCH[m.id] ?? {}),
}));

export {
  CONSTITUTION_PREAMBLE,
  CONSTITUTION_PARTS,
  CONSTITUTION_SCHEDULES,
  CONSTITUTION_AMENDMENTS,
  LANDMARK_CASES,
  LEGAL_MAXIMS,
  LEGAL_COMPARISONS,
  FLASHCARDS_DATA,
  MCQ_QUESTIONS,
};
