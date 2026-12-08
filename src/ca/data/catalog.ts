import type {
  AiAssistant,
  Course,
  LawAct,
  ModuleDef,
  ToolDef,
} from '../types';

// ═══════════════════════════════════════════════════════════════════════════
// CA GURUKUL — Master catalog
// Today: CA Foundation / Intermediate / Final (live). CS / CMA / B.Com / M.Com
// are scaffolded into the same `courses` tree and activate as content lands.
// ═══════════════════════════════════════════════════════════════════════════

export const COURSES: Course[] = [
  {
    id: 'foundation',
    title: 'CA Foundation',
    short: 'Foundation',
    tagline: 'Entry gateway to the Chartered Accountancy course.',
    scheme: 'New Scheme of Education & Training (2023)',
    accent: '#f59e0b',
    live: true,
    groups: [
      {
        id: 'none',
        title: 'Papers',
        subjects: [
          {
            id: 'fnd-accounts',
            code: 'Paper 1',
            title: 'Accounting',
            accent: '#f59e0b',
            chapters: [
              { id: 'fnd-acc-1', no: 1, title: 'Theoretical Framework', topics: ['Accounting Concepts', 'Accounting Standards', 'Capital & Revenue'], weight: 100 },
              { id: 'fnd-acc-2', no: 2, title: 'Accounting Process', topics: ['Journal', 'Ledger', 'Trial Balance'], weight: 80 },
              { id: 'fnd-acc-3', no: 3, title: 'Bank Reconciliation', topics: ['BRS Preparation'], weight: 60 },
              { id: 'fnd-acc-4', no: 4, title: 'Depreciation', topics: ['SLM', 'WDV', 'AS 6 / Ind AS 16'], weight: 70 },
              { id: 'fnd-acc-5', no: 5, title: 'Partnership Accounts', topics: ['Admission', 'Retirement', 'Dissolution'], weight: 40 },
              { id: 'fnd-acc-6', no: 6, title: 'Company Accounts', topics: ['Share Capital', 'Forfeiture'], weight: 30 },
              { id: 'fnd-acc-7', no: 7, title: 'Financial Statements', topics: ['Sole Proprietor', 'NPO'], weight: 50 },
            ],
          },
          {
            id: 'fnd-laws',
            code: 'Paper 2',
            title: 'Business Laws',
            accent: '#14b8a6',
            chapters: [
              { id: 'fnd-law-reg', no: 1, title: 'Indian Regulatory Framework', topics: ['Indian Regulatory Framework'], weight: 60 },
              { id: 'fnd-law-contract', no: 2, title: 'The Indian Contract Act, 1872', topics: ['The Indian Contract Act, 1872'], weight: 55 },
              { id: 'fnd-law-sale', no: 3, title: 'The Sale of Goods Act, 1930', topics: ['The Sale of Goods Act, 1930'], weight: 50 },
              { id: 'fnd-law-partnership', no: 4, title: 'The Indian Partnership Act, 1932', topics: ['The Indian Partnership Act, 1932'], weight: 45 },
              { id: 'fnd-law-llp', no: 5, title: 'The Limited Liability Partnership Act, 2008', topics: ['The Limited Liability Partnership Act, 2008'], weight: 65 },
              { id: 'fnd-law-companies', no: 6, title: 'The Companies Act, 2013', topics: ['The Companies Act, 2013'], weight: 60 },
              { id: 'fnd-law-ni', no: 7, title: 'The Negotiable Instruments Act, 1881', topics: ['The Negotiable Instruments Act, 1881'], weight: 55 },
],
          },
          {
            id: 'fnd-qa',
            code: 'Paper 3',
            title: 'Quantitative Aptitude',
            accent: '#38bdf8',
            chapters: [
              { id: 'fnd-qa-ratio', no: 1, title: 'Ratio, Proportion, Indices & Logarithms', topics: ['Ratio, Proportion, Indices', 'Logarithms'], weight: 60 },
              { id: 'fnd-qa-eq', no: 2, title: 'Equations', topics: ['Equations'], weight: 55 },
              { id: 'fnd-qa-ineq', no: 3, title: 'Linear Inequalities', topics: ['Linear Inequalities'], weight: 50 },
              { id: 'fnd-qa-fin', no: 4, title: 'Mathematics of Finance', topics: ['Mathematics of Finance'], weight: 45 },
              { id: 'fnd-qa-pnc', no: 5, title: 'Permutations & Combinations', topics: ['Permutations', 'Combinations'], weight: 65 },
              { id: 'fnd-qa-seq', no: 6, title: 'Sequence & Series (AP/GP)', topics: ['Sequence', 'Series AP/GP'], weight: 60 },
              { id: 'fnd-qa-sets', no: 7, title: 'Sets, Relations, Functions & Limits', topics: ['Sets, Relations, Functions', 'Limits'], weight: 55 },
              { id: 'fnd-qa-calc', no: 8, title: 'Differential & Integral Calculus', topics: ['Differential', 'Integral Calculus'], weight: 50 },
              { id: 'fnd-qa-series', no: 9, title: 'Number Series, Coding & Odd Man Out', topics: ['Number Series, Coding', 'Odd Man Out'], weight: 45 },
              { id: 'fnd-qa-dir', no: 10, title: 'Direction Test', topics: ['Direction Test'], weight: 65 },
              { id: 'fnd-qa-seat', no: 11, title: 'Seating Arrangements', topics: ['Seating Arrangements'], weight: 60 },
              { id: 'fnd-qa-blood', no: 12, title: 'Blood Relations', topics: ['Blood Relations'], weight: 55 },
              { id: 'fnd-qa-stats', no: 13, title: 'Statistical Description & Sampling', topics: ['Statistical Description', 'Sampling'], weight: 50 },
              { id: 'fnd-qa-mct', no: 14, title: 'Measures of Central Tendency & Dispersion', topics: ['Measures of Central Tendency', 'Dispersion'], weight: 45 },
              { id: 'fnd-qa-prob', no: 15, title: 'Probability', topics: ['Probability'], weight: 65 },
              { id: 'fnd-qa-dist', no: 16, title: 'Theoretical Distributions', topics: ['Theoretical Distributions'], weight: 60 },
              { id: 'fnd-qa-corr', no: 17, title: 'Correlation & Regression', topics: ['Correlation', 'Regression'], weight: 55 },
              { id: 'fnd-qa-index', no: 18, title: 'Index Numbers', topics: ['Index Numbers'], weight: 50 },
],
          },
          {
            id: 'fnd-eco',
            code: 'Paper 4',
            title: 'Business Economics',
            accent: '#a78bfa',
            chapters: [
              { id: 'fnd-eco-scope', no: 1, title: 'Nature and Scope of Business Economics', topics: ['Nature and Scope of Business Economics'], weight: 60 },
              { id: 'fnd-eco-demand', no: 2, title: 'Theory of Demand and Supply', topics: ['Theory of Demand and Supply'], weight: 55 },
              { id: 'fnd-eco-production', no: 3, title: 'Theory of Production and Cost', topics: ['Theory of Production and Cost'], weight: 50 },
              { id: 'fnd-eco-market', no: 4, title: 'Price Determination in Different Markets', topics: ['Price Determination in Different Markets'], weight: 45 },
              { id: 'fnd-eco-cycles', no: 5, title: 'Business Cycles', topics: ['Business Cycles'], weight: 65 },
              { id: 'fnd-eco-income', no: 6, title: 'Determination of National Income', topics: ['Determination of National Income'], weight: 60 },
              { id: 'fnd-eco-public', no: 7, title: 'Public Finance', topics: ['Public Finance'], weight: 55 },
              { id: 'fnd-eco-money', no: 8, title: 'Money Market', topics: ['Money Market'], weight: 50 },
              { id: 'fnd-eco-trade', no: 9, title: 'International Trade', topics: ['International Trade'], weight: 45 },
              { id: 'fnd-eco-indian', no: 10, title: 'Indian Economy', topics: ['Indian Economy'], weight: 65 },
],
          },
        ],
      },
    ],
  },
  {
    id: 'intermediate',
    title: 'CA Intermediate',
    short: 'Inter',
    tagline: 'Both groups — the core technical CA curriculum.',
    scheme: 'New Scheme of Education & Training (2023)',
    accent: '#38bdf8',
    live: true,
    groups: [
      {
        id: 'g1',
        title: 'Group I',
        subjects: [
          {
            id: 'int-adv-acc',
            code: 'Paper 1',
            title: 'Advanced Accounting',
            accent: '#f59e0b',
            chapters: [
              { id: 'int-aa-1', no: 1, title: 'Accounting Standards', topics: ['AS 1-10', 'Ind AS Overview'], weight: 95 },
              { id: 'int-aa-2', no: 2, title: 'Company Accounts', topics: ['Underwriting', 'Redemption'], weight: 80 },
              { id: 'int-aa-3', no: 3, title: 'Amalgamation', topics: ['Purchase Consideration'], weight: 70 },
              { id: 'int-aa-4', no: 4, title: 'Branch & Departmental', topics: ['Foreign Branch'], weight: 55 },
              { id: 'int-aa-5', no: 5, title: 'Partnership & LLPs', topics: ['Reconstitution'], weight: 60 },
            ],
          },
          {
            id: 'int-corp-law',
            code: 'Paper 2',
            title: 'Corporate & Other Laws',
            accent: '#14b8a6',
            chapters: [
              { id: 'int-cl-1', no: 1, title: 'Companies Act, 2013 (Part I)', topics: ['Memorandum', 'AOA'], weight: 90 },
              { id: 'int-cl-2', no: 2, title: 'Companies Act, 2013 (Part II)', topics: ['Meetings', 'Directors'], weight: 75 },
              { id: 'int-cl-3', no: 3, title: 'Other Laws', topics: ['FEMA', 'SEBI'], weight: 50 },
            ],
          },
          {
            id: 'int-tax',
            code: 'Paper 3',
            title: 'Taxation',
            accent: '#a78bfa',
            chapters: [
              { id: 'int-tax-1', no: 1, title: 'Income Tax — Basics', topics: ['Income', 'Residential Status'], weight: 85 },
              { id: 'int-tax-2', no: 2, title: 'Income under Heads', topics: ['Salary', 'House Property'], weight: 70 },
              { id: 'int-tax-3', no: 3, title: 'Capital Gains', topics: ['Section 54', '54F', '54EC'], weight: 65 },
              { id: 'int-tax-4', no: 4, title: 'GST — Levy & Registration', topics: ['Levy', 'IGST'], weight: 75 },
              { id: 'int-tax-5', no: 5, title: 'GST — Returns & Input Tax', topics: ['ITC', 'Returns'], weight: 55 },
            ],
          },
        ],
      },
      {
        id: 'g2',
        title: 'Group II',
        subjects: [
          {
            id: 'int-cost',
            code: 'Paper 4',
            title: 'Cost & Management Accounting',
            accent: '#fb7185',
            chapters: [
              { id: 'int-cm-1', no: 1, title: 'Costing Systems', topics: ['Job', 'Process'], weight: 70 },
              { id: 'int-cm-2', no: 2, title: 'Marginal Costing', topics: ['CVP', 'Break-even'], weight: 60 },
              { id: 'int-cm-3', no: 3, title: 'Budgeting & Std Costing', topics: ['Variance'], weight: 45 },
            ],
          },
          {
            id: 'int-audit',
            code: 'Paper 5',
            title: 'Auditing & Ethics',
            accent: '#34d399',
            chapters: [
              { id: 'int-au-1', no: 1, title: 'Audit Planning', topics: ['SA 300', 'Risk'], weight: 65 },
              { id: 'int-au-2', no: 2, title: 'Audit Evidence', topics: ['SA 500', 'Sampling'], weight: 55 },
              { id: 'int-au-3', no: 3, title: 'Ethics & Quality', topics: ['SQC 1'], weight: 50 },
            ],
          },
          {
            id: 'int-fm-sm',
            code: 'Paper 6',
            title: 'Financial Mgmt & Strategic Mgmt',
            accent: '#60a5fa',
            chapters: [
              { id: 'int-fm-1', no: 1, title: 'Financial Management', topics: ['Capital Budgeting', 'WACC'], weight: 60 },
              { id: 'int-fm-2', no: 2, title: 'Strategic Management', topics: ['Porter', 'BCG'], weight: 40 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'final',
    title: 'CA Final',
    short: 'Final',
    tagline: 'The summit — specialised, integrated & case-study driven.',
    scheme: 'New Scheme of Education & Training (2023)',
    accent: '#fb7185',
    live: true,
    groups: [
      {
        id: 'g1',
        title: 'Group I',
        subjects: [
          {
            id: 'fin-fr',
            code: 'Paper 1',
            title: 'Financial Reporting',
            accent: '#f59e0b',
            chapters: [
              { id: 'fin-fr-1', no: 1, title: 'Ind AS Framework', topics: ['Conceptual Framework'], weight: 80 },
              { id: 'fin-fr-2', no: 2, title: 'Business Combinations', topics: ['Ind AS 103'], weight: 65 },
              { id: 'fin-fr-3', no: 3, title: 'Consolidated FS', topics: ['Ind AS 110'], weight: 55 },
              { id: 'fin-fr-4', no: 4, title: 'Financial Instruments', topics: ['Ind AS 109'], weight: 45 },
            ],
          },
          {
            id: 'fin-afm',
            code: 'Paper 2',
            title: 'Advanced Financial Management',
            accent: '#38bdf8',
            chapters: [
              { id: 'fin-afm-1', no: 1, title: 'Capital Budgeting', topics: ['NPV', 'IRR', 'Real Options'], weight: 60 },
              { id: 'fin-afm-2', no: 2, title: 'Risk Management', topics: ['Hedging', 'Derivatives'], weight: 40 },
              { id: 'fin-afm-3', no: 3, title: 'Securitisation & M&A', topics: ['Valuation'], weight: 30 },
            ],
          },
          {
            id: 'fin-aa',
            code: 'Paper 3',
            title: 'Adv. Auditing, Assurance & Ethics',
            accent: '#14b8a6',
            chapters: [
              { id: 'fin-aa-1', no: 1, title: 'Audit of Banks & NBFCs', topics: ['SA 700'], weight: 55 },
              { id: 'fin-aa-2', no: 2, title: 'Professional Ethics', topics: ['Schedule I'], weight: 60 },
              { id: 'fin-aa-3', no: 3, title: 'Audit Reporting', topics: ['CARO'], weight: 45 },
            ],
          },
        ],
      },
      {
        id: 'g2',
        title: 'Group II',
        subjects: [
          {
            id: 'fin-dt',
            code: 'Paper 4',
            title: 'Direct Tax Laws & Intl. Taxation',
            accent: '#a78bfa',
            chapters: [
              { id: 'fin-dt-1', no: 1, title: 'Income Tax — Advanced', topics: ['Set-off', 'MAT'], weight: 60 },
              { id: 'fin-dt-2', no: 2, title: 'International Taxation', topics: ['DTAA', 'Transfer Pricing'], weight: 35 },
              { id: 'fin-dt-3', no: 3, title: 'Tax Planning & PP', topics: ['Penalty'], weight: 40 },
            ],
          },
          {
            id: 'fin-idt',
            code: 'Paper 5',
            title: 'Indirect Tax Laws',
            accent: '#34d399',
            chapters: [
              { id: 'fin-idt-1', no: 1, title: 'GST — Advanced', topics: ['Levy', 'Place of Supply'], weight: 55 },
              { id: 'fin-idt-2', no: 2, title: 'GST — Assessment', topics: ['Audit', 'Appeals'], weight: 40 },
              { id: 'fin-idt-3', no: 3, title: 'Customs', topics: ['Valuation'], weight: 30 },
            ],
          },
          {
            id: 'fin-ibs',
            code: 'Paper 6',
            title: 'Integrated Business Solutions',
            accent: '#60a5fa',
            chapters: [
              { id: 'fin-ibs-1', no: 1, title: 'Multidisciplinary Case Studies', topics: ['Integrated'], weight: 45 },
              { id: 'fin-ibs-2', no: 2, title: 'Elective', topics: ['Risk', 'FSM', 'MEF'], weight: 30 },
            ],
          },
        ],
      },
    ],
  },
  // ── Scaffolded for future activation (same tree, content lands later) ──────
  {
    id: 'cs',
    title: 'CS Executive',
    short: 'CS',
    tagline: 'Company Secretary track — scaffolded, activates as content lands.',
    scheme: 'ICSI',
    accent: '#22d3ee',
    live: false,
    groups: [{ id: 'none', title: 'Papers', subjects: [] }],
  },
  {
    id: 'cma',
    title: 'CMA Intermediate',
    short: 'CMA',
    tagline: 'Cost & Management Accounting track — scaffolded.',
    scheme: 'ICMAI',
    accent: '#f472b6',
    live: false,
    groups: [{ id: 'none', title: 'Papers', subjects: [] }],
  },
  {
    id: 'bcom',
    title: 'B.Com',
    short: 'B.Com',
    tagline: 'Commerce undergraduate track — scaffolded.',
    scheme: 'UGC',
    accent: '#facc15',
    live: false,
    groups: [{ id: 'none', title: 'Papers', subjects: [] }],
  },
];

export const LIVE_COURSES = COURSES.filter((c) => c.live);

export function findSubject(courseId: string, subjectId: string) {
  for (const c of COURSES) {
    if (c.id !== courseId) continue;
    for (const g of c.groups) {
      const s = g.subjects.find((x) => x.id === subjectId);
      if (s) return { course: c, group: g, subject: s };
    }
  }
  return null;
}

// ── Navigation / 24 modules ──────────────────────────────────────────────────
export const MODULES: ModuleDef[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', category: 'learn' },
  { id: 'foundation', label: 'CA Foundation', icon: 'BookOpen', category: 'learn' },
  { id: 'intermediate', label: 'CA Intermediate', icon: 'GraduationCap', category: 'learn' },
  { id: 'final', label: 'CA Final', icon: 'Award', category: 'learn' },
  { id: 'study', label: 'Study Material', icon: 'FileText', category: 'learn' },
  { id: 'notes', label: 'Notes', icon: 'StickyNote', category: 'learn' },
  { id: 'question-bank', label: 'Question Bank', icon: 'Database', category: 'practice', badge: 'Core' },
  { id: 'previous-papers', label: 'Previous Papers', icon: 'Archive', category: 'practice' },
  { id: 'rtp', label: 'RTP', icon: 'RefreshCw', category: 'practice' },
  { id: 'mtp', label: 'MTP', icon: 'FileStack', category: 'practice' },
  { id: 'mcq', label: 'MCQ Practice', icon: 'ListChecks', category: 'practice' },
  { id: 'mock-tests', label: 'Test Series', icon: 'Timer', category: 'practice' },
  { id: 'performance', label: 'Result Analysis', icon: 'BarChart3', category: 'practice' },
  { id: 'ai-tutor', label: 'AI Tutor', icon: 'Sparkles', category: 'intelligence', badge: 'AI' },
  { id: 'revision', label: 'Revision Planner', icon: 'CalendarClock', category: 'intelligence' },
  { id: 'law-library', label: 'Law Library', icon: 'Scale', category: 'library' },
  { id: 'tax-library', label: 'Tax Library', icon: 'Landmark', category: 'library' },
  { id: 'accounts', label: 'Accounts Practice', icon: 'Calculator', category: 'library' },
  { id: 'audit', label: 'Audit Library', icon: 'ClipboardCheck', category: 'library' },
  { id: 'tools', label: 'Calculator Tools', icon: 'Wrench', category: 'tools' },
  { id: 'exam-updates', label: 'Exam Updates', icon: 'Bell', category: 'tools' },
  { id: 'community', label: 'Student Community', icon: 'Users', category: 'tools' },
  { id: 'automation', label: 'Auto Content Engine', icon: 'Bot', category: 'manage', badge: 'New' },
  { id: 'admin', label: 'Admin Panel', icon: 'ShieldCheck', category: 'manage' },
  // ── Business Law 2.0 — Bharat Business Law Academy ──
  { id: 'bl-dashboard', label: 'BL Dashboard', icon: 'LayoutDashboard', category: 'learn', badge: 'New' },
  { id: 'bl-hub', label: 'BL Learning Hub', icon: 'BookOpen', category: 'learn', badge: 'New' },
  { id: 'bl-questions', label: 'BL Question Bank', icon: 'Database', category: 'practice', badge: '1,650' },
  { id: 'bl-exam', label: 'BL Exam Simulator', icon: 'Timer', category: 'practice', badge: 'New' },
  { id: 'bl-ai', label: 'BL AI Tutor', icon: 'Sparkles', category: 'intelligence', badge: 'AI' },
  { id: 'bl-revision', label: 'BL Revision', icon: 'CalendarClock', category: 'intelligence' },
  { id: 'bl-mistakes', label: 'BL Mistake Intel', icon: 'Brain', category: 'intelligence', badge: 'New' },
  { id: 'bl-section-map', label: 'BL Section Mapping', icon: 'Map', category: 'library' },
  { id: 'bl-caselaws', label: 'BL Case Laws', icon: 'Scale', category: 'library' },
  { id: 'bl-visuals', label: 'BL Visual Studio', icon: 'Network', category: 'library', badge: 'New' },
];

export const MODULE_CATEGORIES: { id: ModuleDef['category']; label: string }[] = [
  { id: 'learn', label: 'Learn' },
  { id: 'practice', label: 'Practice & Test' },
  { id: 'intelligence', label: 'AI Intelligence' },
  { id: 'library', label: 'Libraries' },
  { id: 'tools', label: 'Tools & Community' },
  { id: 'manage', label: 'Manage' },
];

// ── CA Tools / Calculators ───────────────────────────────────────────────────
export const TOOLS: ToolDef[] = [
  { id: 'gst', title: 'GST Calculator', category: 'Tax', icon: 'Receipt', accent: '#14b8a6', description: 'Compute CGST / SGST / IGST and net tax liability.' },
  { id: 'income-tax', title: 'Income Tax Calculator', category: 'Tax', icon: 'Wallet', accent: '#a78bfa', description: 'Old vs New regime taxable income & tax.' },
  { id: 'tds', title: 'TDS Calculator', category: 'Tax', icon: 'Percent', accent: '#34d399', description: 'Section-wise TDS deduction.' },
  { id: 'capital-gains', title: 'Capital Gains Calculator', category: 'Tax', icon: 'TrendingUp', accent: '#f59e0b', description: 'LTCG / STCG with indexation & exemptions.' },
  { id: 'depreciation', title: 'Depreciation Calculator', category: 'Accounting', icon: 'ArrowDownRight', accent: '#38bdf8', description: 'SLM / WDV block depreciation.' },
  { id: 'ratio', title: 'Ratio Calculator', category: 'Accounting', icon: 'Activity', accent: '#60a5fa', description: 'Liquidity, solvency & profitability ratios.' },
  { id: 'break-even', title: 'Break-even Calculator', category: 'Costing', icon: 'LineChart', accent: '#fb7185', description: 'BEP, margin of safety & P/V ratio.' },
  { id: 'npv', title: 'NPV Calculator', category: 'Finance', icon: 'Coins', accent: '#f472b6', description: 'Net present value of cash flows.' },
  { id: 'irr', title: 'IRR Calculator', category: 'Finance', icon: 'TrendingUp', accent: '#22d3ee', description: 'Internal rate of return.' },
  { id: 'compound', title: 'Compound Interest', category: 'Finance', icon: 'PiggyBank', accent: '#facc15', description: 'Compound & recurring deposits.' },
  { id: 'tvm', title: 'Time Value of Money', category: 'Finance', icon: 'Hourglass', accent: '#a3e635', description: 'PV / FV / annuity solver.' },
  { id: 'journal', title: 'Journal Entry Practice', category: 'Accounting', icon: 'PenLine', accent: '#38bdf8', description: 'Post & verify journal entries.' },
  { id: 'trial-balance', title: 'Trial Balance', category: 'Accounting', icon: 'Scale', accent: '#14b8a6', description: 'Auto-balance ledgers.' },
  { id: 'balance-sheet', title: 'Balance Sheet', category: 'Accounting', icon: 'Landmark', accent: '#f59e0b', description: 'Draft financial statements.' },
  { id: 'cash-flow', title: 'Cash Flow Statement', category: 'Accounting', icon: 'FlowArrow', accent: '#34d399', description: 'Indirect method cash flow.' },
  { id: 'audit-checklist', title: 'Audit Checklist', category: 'Audit', icon: 'ClipboardCheck', accent: '#60a5fa', description: 'SA-wise audit steps.' },
  { id: 'sa-reference', title: 'SA Reference', category: 'Audit', icon: 'BookMarked', accent: '#a78bfa', description: 'Standards on Auditing index.' },
];

// ── AI Assistants ────────────────────────────────────────────────────────────
export const AI_ASSISTANTS: AiAssistant[] = [
  { id: 'ca-tutor', name: 'AI CA Tutor', role: 'Concept Explanation', icon: 'GraduationCap', accent: '#38bdf8', description: 'Explain any CA concept in plain language with examples.', prompt: 'You are CA GURUKUL AI CA Tutor for Indian Chartered Accountancy students.' },
  { id: 'law-assistant', name: 'AI Law Assistant', role: 'Legal Provisions', icon: 'Scale', accent: '#14b8a6', description: 'Explain sections, provisions and case law with exam applicability.', prompt: 'You are CA GURUKUL AI Law Assistant specialising in Companies Act 2013, Contract Act, GST & Tax law.' },
  { id: 'tax-assistant', name: 'AI Tax Assistant', role: 'Income Tax & GST', icon: 'Landmark', accent: '#a78bfa', description: 'Solve income tax & GST problems with Finance Act references.', prompt: 'You are CA GURUKUL AI Tax Assistant. Always cite the applicable Finance Act, Assessment Year and section.' },
  { id: 'accounts-solver', name: 'AI Accounts Solver', role: 'Accounting Problems', icon: 'Calculator', accent: '#f59e0b', description: 'Step-by-step accounting & Ind AS solutions.', prompt: 'You are CA GURUKUL AI Accounts Solver. Show working notes and journal entries.' },
  { id: 'audit-tutor', name: 'AI Audit Tutor', role: 'Auditing Concepts', icon: 'ClipboardCheck', accent: '#34d399', description: 'Explain SAs, audit planning & reporting.', prompt: 'You are CA GURUKUL AI Audit Tutor. Reference Standards on Auditing (SA).' },
  { id: 'mcq-generator', name: 'AI MCQ Generator', role: 'Practice Questions', icon: 'ListChecks', accent: '#fb7185', description: 'Generate chapter-wise MCQs with solutions.', prompt: 'You are CA GURUKUL AI MCQ Generator. Produce exam-style MCQs with explanations.' },
  { id: 'notes-maker', name: 'AI Notes Maker', role: 'Chapter Notes', icon: 'StickyNote', accent: '#facc15', description: 'Turn a topic into crisp revision notes.', prompt: 'You are CA GURUKUL AI Notes Maker. Produce bullet revision notes with formulas.' },
  { id: 'revision-assistant', name: 'AI Revision Assistant', role: 'Quick Revision', icon: 'RefreshCw', accent: '#22d3ee', description: 'Quick recap & memory tricks for any chapter.', prompt: 'You are CA GURUKUL AI Revision Assistant. Give rapid recall summaries.' },
  { id: 'test-generator', name: 'AI Test Generator', role: 'Custom Tests', icon: 'Timer', accent: '#60a5fa', description: 'Build a custom test on chosen chapters.', prompt: 'You are CA GURUKUL AI Test Generator. Build balanced tests by difficulty.' },
  { id: 'doubt-solver', name: 'AI Doubt Solver', role: 'Doubt Resolution', icon: 'HelpCircle', accent: '#f472b6', description: 'Resolve student doubts with worked examples.', prompt: 'You are CA GURUKUL AI Doubt Solver. Be clear, stepwise and exam-focused.' },
  { id: 'case-study-tutor', name: 'AI Case Study Tutor', role: 'Case Studies', icon: 'BookOpen', accent: '#a3e635', description: 'Walk through integrated case studies.', prompt: 'You are CA GURUKUL AI Case Study Tutor for Final Integrated Business Solutions.' },
  { id: 'study-planner', name: 'AI Study Planner', role: 'Study Schedule', icon: 'CalendarClock', accent: '#38bdf8', description: 'Generate a personalised study plan.', prompt: 'You are CA GURUKUL AI Study Planner. Build a realistic daily/weekly plan.' },
];

// ── Law Library (CA-focused) ─────────────────────────────────────────────────
export const LAW_ACTS: LawAct[] = [
  {
    id: 'companies-2013',
    shortTitle: 'Companies Act, 2013',
    fullTitle: 'The Companies Act, 2013',
    category: 'corporate',
    relevance: 'Core of Corporate & Other Laws (Inter) and Advanced Auditing (Final).',
    applicableExams: ['CA Inter', 'CA Final'],
    sections: [
      { no: '2(20)', title: 'Company', text: '"company" means a company incorporated under this Act or under any previous company law.', explanation: 'Defines the legal entity. Distinguish from partnership (no separate personality in partnership).', applicability: 'Applicable to all attempts under Companies Act 2013.', caseLaws: ['Salomon v Salomon & Co. (separate legal entity)'], mcqs: [{ q: 'A company has separate legal personality from its members?', options: ['True', 'False'], answer: 0, explain: 'Established in Salomon v Salomon.' }] },
      { no: '149', title: 'Company to have Board of Directors', text: 'Every company shall have a Board of Directors ... minimum 3 in public, 2 in private, 1 in OPC.', explanation: 'Mandatory board composition; women director required for certain companies (149(1)/(3)).', applicability: 'Applicable w.e.f. 01.04.2014.', caseLaws: [], mcqs: [{ q: 'Minimum directors in a private company?', options: ['1', '2', '3', '5'], answer: 1, explain: 'Section 149(3): minimum 2 for private, 3 for public.' }] },
      { no: '73', title: 'Deposits', text: 'No company shall accept deposits from public except in accordance with Chapter V.', explanation: 'Regulates acceptance of deposits; penal consequences for contravention (Section 76).', applicability: 'As amended by Companies (Amendment) Act 2019.', caseLaws: [] },
    ],
  },
  {
    id: 'contract-1872',
    shortTitle: 'Indian Contract Act, 1872',
    fullTitle: 'The Indian Contract Act, 1872',
    category: 'commercial',
    relevance: 'Foundation Paper 2 and Inter Corporate Laws.',
    applicableExams: ['CA Foundation', 'CA Inter'],
    sections: [
      { no: '2(a)', title: 'Offer', text: '"Proposal" when made becomes a "promise" when accepted.', explanation: 'A valid offer must be definite, communicated and capable of acceptance.', applicability: 'Unamended; applicable to all attempts.', caseLaws: ['Carlill v Carbolic Smoke Ball Co.'], mcqs: [{ q: 'An offer must be communicated to be valid?', options: ['Yes', 'No'], answer: 0, explain: 'Communication is essential for a valid proposal.' }] },
      { no: '10', title: 'What agreements are contracts', text: 'All agreements freely entered into by competent parties for lawful consideration & object are contracts.', explanation: 'Ingredients: offer + acceptance + consideration + capacity + free consent + lawful object.', applicability: 'Applies to all attempts.', caseLaws: [], mcqs: [{ q: 'An agreement without consideration is void unless...?', options: ['Always void', 'Saved by 25/185/188 exceptions', 'Never void'], answer: 1, explain: 'Sections 25, 185, 188 provide exceptions.' }] },
      { no: '56', title: 'Impossibility / Frustration', text: 'An agreement to do an impossible act is void; supervening impossibility discharges the contract.', explanation: 'Doctrine of frustration (paras 2 & 3).', applicability: 'Applies to all attempts.', caseLaws: ['Taylor v Caldwell'] },
    ],
  },
  {
    id: 'ni-1881',
    shortTitle: 'Negotiable Instruments Act, 1881',
    fullTitle: 'The Negotiable Instruments Act, 1881',
    category: 'commercial',
    relevance: 'Inter Corporate Laws & Banking.',
    applicableExams: ['CA Inter'],
    sections: [
      { no: '138', title: 'Dishonour of cheque', text: 'Dishonour of a cheque for insufficiency of funds is an offence punishable with imprisonment / fine.', explanation: 'Requires statutory notice within 30 days; complaint within 1 month of reply/non-reply.', applicability: 'Amended by NI (Amendment) Act 2018 — jurisdiction at payee bank branch.', caseLaws: [], mcqs: [{ q: 'Time to send notice u/s 138 after dishonour?', options: ['7 days', '15 days', '30 days', '60 days'], answer: 2, explain: 'Notice within 30 days of return memo.' }] },
    ],
  },
  {
    id: 'gst',
    shortTitle: 'Goods & Services Tax Act, 2017',
    fullTitle: 'The Central Goods and Services Tax Act, 2017',
    category: 'tax',
    relevance: 'Taxation (Inter) & Indirect Tax Laws (Final).',
    applicableExams: ['CA Inter', 'CA Final'],
    sections: [
      { no: '2(52)', title: 'Goods', text: '"goods" means every kind of movable property...', explanation: 'Excludes money & securities; includes growing crops & actionable claims (except lottery).', applicability: 'Applicable w.e.f. 01.07.2017.', caseLaws: [] },
      { no: '9', title: 'Levy of CGST', text: 'Intra-State supply is leviable to CGST + SGST on the value determined u/s 15.', explanation: 'Inter-State supply attracts IGST (Section 5 of IGST Act).', applicability: 'As amended by Finance Act each year.', caseLaws: [], mcqs: [{ q: 'Inter-State supply attracts?', options: ['CGST+SGST', 'IGST', 'UTGST', 'Only SGST'], answer: 1, explain: 'IGST on inter-State supplies under IGST Act.' }] },
    ],
  },
];

export const ICAI_LINKS = {
  official: 'https://www.icai.org/',
  bos: 'https://boslive.icai.org/',
  study: 'https://www.icai.org/post/study-material-nset',
  papers: 'https://www.icai.org/post/question-papers-new-scheme-of-education-and-training',
  students: 'https://www.icai.org/students.shtml',
  vidhisanhita: 'https://vidhisanhita-indian-laws.vercel.app/',
};
