import type { NotificationItem, SubjectPerf } from '../types';

export const NOTIFICATIONS: NotificationItem[] = [
  { id: 'n1', title: 'New RTP uploaded', body: 'CA Inter Taxation RTP — May 2027 now available in the RTP module.', time: '2026-12-03T09:00:00Z', kind: 'update' },
  { id: 'n2', title: 'Mock Test result', body: 'You scored 62% in Foundation Accounting Full Syllabus Test.', time: '2026-12-02T17:30:00Z', kind: 'result' },
  { id: 'n3', title: 'Exam schedule', body: 'ICAI Nov 2026 attempt dates announced on the Students portal.', time: '2026-12-01T12:00:00Z', kind: 'exam' },
  { id: 'n4', title: 'Amendment alert', body: 'Finance Act 2026 notified — Capital Gains exemptions revised. Content re-verified.', time: '2026-11-28T10:00:00Z', kind: 'system' },
];

export const SUBJECT_PERFORMANCE: SubjectPerf[] = [
  { subject: 'Accounting', accuracy: 78, attempts: 6, color: 'var(--accent)' },
  { subject: 'Corporate Laws', accuracy: 64, attempts: 4, color: 'var(--accent2)' },
  { subject: 'Taxation', accuracy: 52, attempts: 5, color: '#a78bfa' },
  { subject: 'Costing', accuracy: 70, attempts: 3, color: '#fb7185' },
  { subject: 'Auditing', accuracy: 58, attempts: 3, color: '#34d399' },
  { subject: 'FM-SM', accuracy: 81, attempts: 4, color: '#38bdf8' },
];

export const IMPROVEMENT = [38, 42, 45, 51, 49, 58, 62, 67, 64, 71, 73, 76];

export const WEEKLY_HOURS = [6, 8, 5, 9, 7, 11, 10];

export const WEAK_TOPICS = [
  { topic: 'Capital Gains (54F)', course: 'Inter · Taxation', fix: 'Revise exemption conditions & limits' },
  { topic: 'SA 500 — Audit Evidence', course: 'Inter · Auditing', fix: 'Practice evidence selection MCQs' },
  { topic: 'Consolidated FS (Ind AS 110)', course: 'Final · FR', fix: 'Solve 2 consolidation problems' },
  { topic: 'Companies Act s.149', course: 'Inter · Corp Law', fix: 'Memorise director thresholds' },
];

export const FORMULAS: { subject: string; items: { name: string; formula: string }[] }[] = [
  {
    subject: 'Accounting',
    items: [
      { name: 'Depreciation (SLM)', formula: '= (Cost − Salvage) / Useful Life' },
      { name: 'Depreciation (WDV)', formula: '= WDV × Rate%' },
      { name: 'Goodwill (Avg Profit)', formula: '= Avg Profit × Years of Purchase' },
    ],
  },
  {
    subject: 'Costing',
    items: [
      { name: 'Break-even Point (units)', formula: '= Fixed Cost / Contribution per unit' },
      { name: 'P/V Ratio', formula: '= Contribution / Sales × 100' },
      { name: 'Margin of Safety', formula: '= (Actual Sales − BEP Sales)' },
    ],
  },
  {
    subject: 'Finance',
    items: [
      { name: 'NPV', formula: '= Σ CFₜ/(1+r)ᵗ − Initial Outlay' },
      { name: 'Future Value (Annuity)', formula: '= P × [((1+r)ⁿ − 1) / r]' },
      { name: 'WACC', formula: '= (E/V)×Ke + (D/V)×Kd×(1−t)' },
    ],
  },
  {
    subject: 'Taxation',
    items: [
      { name: 'Exemption u/s 54F', formula: '= LTCG × (New House Cost / Net Sale Consideration)' },
      { name: 'GST Payable', formula: '= Output GST − ITC' },
    ],
  },
];

export const EXAM_UPDATES = [
  { date: '2026-12-03', title: 'ICAI BoS — Study Material (New Scheme) revised', link: 'https://www.icai.org/post/study-material-nset', tag: 'Study Material' },
  { date: '2026-12-01', title: 'Question Papers — New Scheme of Education & Training', link: 'https://www.icai.org/post/question-papers-new-scheme-of-education-and-training', tag: 'PYQ' },
  { date: '2026-11-28', title: 'Finance Act 2026 — Notified amendments', link: 'https://www.icai.org/', tag: 'Amendment' },
  { date: '2026-11-20', title: 'RTP & MTP — Nov 2026 / May 2027', link: 'https://boslive.icai.org/', tag: 'RTP/MTP' },
];
