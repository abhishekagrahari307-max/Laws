import React, { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Copy, FileDown, FilePlus2, Files, GitCompare, Info, Search, ShieldCheck, Sparkles, Trash2, XCircle } from 'lucide-react';
import { LanguageMode } from '../../types/legal';
import { CLAUSE_LIBRARY, DraftClause } from '../../data/draftStudio/clauses';
import { DRAFT_COURTS } from '../../data/draftStudio/courts';
import { DRAFT_RESOURCES, STATE_REGISTRATION_INFO } from '../../data/draftStudio/registrationInfo';
import { DRAFT_CATEGORIES, DRAFT_TEMPLATES, DRAFT_TEMPLATE_BY_ID, DraftTemplate } from '../../data/draftStudio/templates';
import { buildValuesFromAssistant, extractFacts, suggestTemplates } from '../../utils/draftAssistant';
import { draftDisclaimer, resolveLawRefs } from '../../utils/draftComposer';
import { buildDocx, diffLines, downloadBlob, safeFileName } from '../../utils/draftExport';
import { CheckCategory, reviewDraft, Severity } from '../../utils/draftVerifier';
import { DocLang, DocStatus, DraftDoc } from '../../utils/draftStorage';
import { BTN_CLS, BTN_GOLD, BTN_PRIMARY, createDocFromTemplate, formatWhen, INPUT_CLS, makeTx, makeTxLong, Pill, SafeLink, templateOf } from './StudioShared';

// ───────────────────────── VidhiAI Draft Assistant ─────────────────────────

export const AssistantPanel: React.FC<{ lang: LanguageMode; onCreate: (doc: DraftDoc) => void; initialTemplateId?: string }> = ({ lang, onCreate, initialTemplateId }) => {
  const tx = makeTx(lang);
  const txl = makeTxLong(lang);
  const [description, setDescription] = useState('');
  const [templateId, setTemplateId] = useState(initialTemplateId ?? 'legal-notice');
  const [docLang, setDocLang] = useState<DocLang>(lang === 'hi' ? 'hi' : 'en');
  const [subject, setSubject] = useState('');
  const [partyA, setPartyA] = useState('');
  const [partyAAddress, setPartyAAddress] = useState('');
  const [partyB, setPartyB] = useState('');
  const [partyBAddress, setPartyBAddress] = useState('');
  const [payment, setPayment] = useState('');
  const [keyDates, setKeyDates] = useState('');
  const suggestions = useMemo(() => (description.trim().length > 3 ? suggestTemplates(description, 5) : []), [description]);
  const facts = useMemo(() => extractFacts(`${description}\n${payment}\n${keyDates}`), [description, payment, keyDates]);
  const template: DraftTemplate | undefined = DRAFT_TEMPLATE_BY_ID[templateId];
  const refs = template ? resolveLawRefs(template) : [];
  const partyLabels: [string, string] =
    template?.kind === 'application'
      ? [tx('Applicant (you)', 'प्रार्थी (आप)'), tx('Officer / authority', 'अधिकारी / प्राधिकारी')]
      : template?.kind === 'notice'
        ? [tx('Sender (you / client)', 'प्रेषक (आप / मुवक्किल)'), tx('Recipient (noticee)', 'प्राप्तकर्ता')]
        : template?.kind === 'affidavit'
          ? [tx('Deponent', 'शपथकर्ता'), tx('(not used)', '(आवश्यक नहीं)')]
          : [tx('First party / petitioner', 'प्रथम पक्ष / याची'), tx('Second party / respondent', 'द्वितीय पक्ष / प्रतिवादी')];

  const generate = () => {
    if (!template) return;
    const values = buildValuesFromAssistant({ template, subject, partyA, partyAAddress, partyB, partyBAddress, payment, keyDates, description });
    onCreate(createDocFromTemplate(template, docLang, values));
  };

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-2">
        <h2 className="text-base sm:text-lg font-bold flex items-center gap-2 text-[var(--text-primary)]">
          <Sparkles className="w-5 h-5 text-[var(--accent-gold)]" /> VidhiAI Draft Assistant
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">
          {txl(
            'Describe the problem in Hindi, English or Hinglish. The assistant suggests a template and builds a 7-part draft — title, parties, facts, legal provisions (verified, with official source), demand / prayer, reply deadline, signature & date.',
            'समस्या हिंदी, अंग्रेज़ी या हिंग्लिश में लिखें। सहायक टेम्पलेट सुझाएगा और 7-भाग प्रारूप बनाएगा — शीर्षक, पक्षकार, तथ्य, विधिक प्रावधान (सत्यापित, आधिकारिक स्रोत सहित), मांग / प्रार्थना, उत्तर समय-सीमा, हस्ताक्षर व दिनांक।'
          )}
        </p>
        <p className="text-[11px] text-amber-400 flex items-start gap-1.5">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          {txl(
            'Offline rule-based engine (not a chatbot). It uses ONLY the facts you type and provisions from the verified library — it never invents facts, case law or section numbers.',
            'ऑफलाइन नियम-आधारित इंजन (चैटबॉट नहीं)। यह केवल आपके लिखे तथ्य एवं सत्यापित सूची के प्रावधान प्रयोग करता है — कोई तथ्य, निर्णय या धारा संख्या नहीं गढ़ता।'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <label htmlFor="as-desc" className="block text-xs font-semibold text-[var(--text-secondary)]">
            {tx('What happened? (facts, one per line works best)', 'क्या हुआ? (तथ्य, प्रत्येक पंक्ति में एक)')}
          </label>
          <textarea
            id="as-desc"
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={tx('e.g. Mera cheque ₹50,000 ka 10-11-2026 ko bounce ho gaya. Return memo 12-11-2026 ko mila.', 'जैसे: मेरा ₹50,000 का चेक 10-11-2026 को बाउंस हो गया।')}
            className={INPUT_CLS}
          />
          {suggestions.length > 0 && (
            <div className="space-y-1">
              <p className="text-[11px] font-semibold text-[var(--text-muted)]">{tx('Suggested templates', 'सुझाए गए टेम्पलेट')}</p>
              <div className="flex flex-wrap gap-1.5">
                {suggestions.map((s) => (
                  <button
                    key={s.template.id}
                    type="button"
                    onClick={() => setTemplateId(s.template.id)}
                    className={`px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${templateId === s.template.id ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}
                  >
                    {lang === 'hi' ? s.template.hi : s.template.en}
                  </button>
                ))}
              </div>
            </div>
          )}
          {(facts.amounts.length > 0 || facts.dates.length > 0 || facts.phones.length > 0) && (
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              {facts.amounts.map((a) => (
                <Pill key={`a${a}`} tone="gold">
                  ₹{a.toLocaleString('en-IN')}
                </Pill>
              ))}
              {facts.dates.map((d) => (
                <Pill key={`d${d}`} tone="teal">
                  {d}
                </Pill>
              ))}
              {facts.phones.map((p) => (
                <Pill key={`p${p}`}>{p}</Pill>
              ))}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Document type', 'दस्तावेज़ प्रकार')}</span>
              <select value={templateId} onChange={(e) => setTemplateId(e.target.value)} className={INPUT_CLS}>
                {DRAFT_CATEGORIES.map((c) => (
                  <optgroup key={c.id} label={lang === 'hi' ? c.hi : c.en}>
                    {DRAFT_TEMPLATES.filter((t) => t.category === c.id).map((t) => (
                      <option key={t.id} value={t.id}>
                        {lang === 'hi' ? t.hi : t.en}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Language', 'भाषा')}</span>
              <select value={docLang} onChange={(e) => setDocLang(e.target.value as DocLang)} className={INPUT_CLS}>
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="bilingual">हिंदी + English</option>
              </select>
            </label>
          </div>
          <label className="block space-y-1">
            <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Subject', 'विषय')}</span>
            <input value={subject} onChange={(e) => setSubject(e.target.value)} className={INPUT_CLS} />
          </label>
        </div>

        <div className="glass-card rounded-2xl p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{partyLabels[0]}</span>
              <input value={partyA} onChange={(e) => setPartyA(e.target.value)} className={INPUT_CLS} />
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Address', 'पता')}</span>
              <input value={partyAAddress} onChange={(e) => setPartyAAddress(e.target.value)} className={INPUT_CLS} />
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{partyLabels[1]}</span>
              <input value={partyB} onChange={(e) => setPartyB(e.target.value)} className={INPUT_CLS} />
            </label>
            <label className="space-y-1">
              <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Address', 'पता')}</span>
              <input value={partyBAddress} onChange={(e) => setPartyBAddress(e.target.value)} className={INPUT_CLS} />
            </label>
          </div>
          <label className="block space-y-1">
            <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Payment / amount details', 'भुगतान / राशि विवरण')}</span>
            <input value={payment} onChange={(e) => setPayment(e.target.value)} placeholder="₹ 50,000 — cheque no. 123456, SBI" className={INPUT_CLS} />
          </label>
          <label className="block space-y-1">
            <span className="block text-[11px] font-semibold text-[var(--text-secondary)]">{tx('Important dates', 'महत्वपूर्ण तिथियाँ')}</span>
            <input value={keyDates} onChange={(e) => setKeyDates(e.target.value)} placeholder="12-11-2026 return memo received" className={INPUT_CLS} />
          </label>

          {template && (
            <div className="rounded-xl p-3 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[11px] space-y-1">
              <p className="font-semibold text-[var(--text-primary)]">{tx('Legal provisions that will be cited', 'उद्धृत होने वाले विधिक प्रावधान')}</p>
              {refs.length === 0 && <p className="text-[var(--text-muted)]">{tx('None pre-filled for this template — add verified sections in the editor if needed.', 'इस टेम्पलेट हेतु कोई पूर्व-भरा नहीं — आवश्यक हो तो संपादक में सत्यापित धाराएँ जोड़ें।')}</p>}
              <ul className="space-y-0.5">
                {refs.map((r) => (
                  <li key={r.key}>
                    {r.provision} {r.number}, {lang === 'hi' ? r.actHi : r.act} —{' '}
                    <SafeLink href={r.sourceUrl} className="inline-flex items-center gap-1 text-[var(--accent-teal)]">
                      {r.sourceLabel}
                    </SafeLink>
                  </li>
                ))}
              </ul>
              {template.replyDays && (
                <p className="text-[var(--text-secondary)]">
                  {tx('Reply / compliance deadline', 'उत्तर / अनुपालन समय-सीमा')}: {template.replyDays} {tx('days', 'दिन')}
                </p>
              )}
            </div>
          )}

          <button type="button" className={`${BTN_GOLD} w-full py-3 text-sm`} onClick={generate} disabled={!template}>
            <Sparkles className="w-4 h-4" /> {tx('Generate draft & open editor', 'प्रारूप बनाएँ व संपादक खोलें')}
          </button>
        </div>
      </div>
    </div>
  );
};

// ───────────────────────── VidhiAI Review (verification) ─────────────────────────

const CAT_LABEL: Record<CheckCategory, [string, string]> = {
  missing: ['Missing information', 'अनुपस्थित जानकारी'],
  language: ['Legal language', 'विधिक भाषा'],
  law: ['Applicable law', 'लागू विधि'],
  section: ['Section references', 'धारा संदर्भ'],
  consistency: ['Dates & names', 'तिथि व नाम'],
  contradiction: ['Contradictions', 'विरोधाभास'],
  formatting: ['Formatting', 'प्रारूपण'],
};

const SEV_ICON: Record<Severity, React.ReactNode> = {
  error: <XCircle className="w-4 h-4 text-rose-400 shrink-0" />,
  warning: <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />,
  info: <Info className="w-4 h-4 text-sky-400 shrink-0" />,
  ok: <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />,
};

export const VerifyPanel: React.FC<{ lang: LanguageMode; docs: DraftDoc[]; initialDocId?: string; onOpen: (id: string) => void }> = ({ lang, docs, initialDocId, onOpen }) => {
  const tx = makeTx(lang);
  const txl = makeTxLong(lang);
  const [docId, setDocId] = useState<string>(initialDocId ?? docs[0]?.id ?? '');
  const [pasted, setPasted] = useState('');
  const [mode, setMode] = useState<'doc' | 'paste'>(docs.length ? 'doc' : 'paste');
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const doc = docs.find((d) => d.id === docId);
  const outHi = lang === 'hi';
  const report = useMemo(() => {
    if (mode === 'doc' && doc) return reviewDraft(doc.text, { template: templateOf(doc), values: doc.values, courtId: doc.courtId, docDate: doc.values.date });
    if (mode === 'paste' && pasted.trim()) return reviewDraft(pasted);
    return null;
  }, [mode, doc, pasted]);
  const checklist = report ? (outHi ? report.checklistHi : report.checklistEn) : [];
  const scoreColor = !report ? '' : report.score >= 80 ? 'text-emerald-400' : report.score >= 55 ? 'text-amber-400' : 'text-rose-400';

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-3">
        <h2 className="text-base sm:text-lg font-bold flex items-center gap-2 text-[var(--text-primary)]">
          <ShieldCheck className="w-5 h-5 text-[var(--accent-teal)]" /> VidhiAI Review — {tx('Document Verification', 'दस्तावेज़ सत्यापन')}
        </h2>
        <div className="flex flex-wrap gap-2 items-center">
          <div role="group" className="flex p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]">
            <button type="button" onClick={() => setMode('doc')} disabled={!docs.length} className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${mode === 'doc' ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)]'}`}>
              {tx('Saved document', 'सहेजा दस्तावेज़')}
            </button>
            <button type="button" onClick={() => setMode('paste')} className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${mode === 'paste' ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)]'}`}>
              {tx('Paste any text', 'कोई भी पाठ चिपकाएँ')}
            </button>
          </div>
          {mode === 'doc' && docs.length > 0 && (
            <>
              <select value={docId} onChange={(e) => setDocId(e.target.value)} className={`${INPUT_CLS} max-w-sm`} aria-label={tx('Document', 'दस्तावेज़')}>
                {docs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
              {doc && (
                <button type="button" className={BTN_CLS} onClick={() => onOpen(doc.id)}>
                  {tx('Open in editor', 'संपादक में खोलें')}
                </button>
              )}
            </>
          )}
        </div>
        {mode === 'paste' && (
          <textarea rows={8} value={pasted} onChange={(e) => setPasted(e.target.value)} placeholder={tx('Paste a notice, petition, agreement…', 'नोटिस, याचिका, करार… चिपकाएँ')} className={INPUT_CLS} aria-label={tx('Text to verify', 'जाँच हेतु पाठ')} />
        )}
      </div>

      {report && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 glass-card rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-4">
              <div className={`text-4xl font-black font-mono-code ${scoreColor}`}>{report.score}</div>
              <div className="text-xs text-[var(--text-secondary)]">
                <p className="font-semibold text-[var(--text-primary)]">{tx('Draft quality score (rule-based)', 'प्रारूप गुणवत्ता अंक (नियम-आधारित)')}</p>
                <p>{txl('A high score does not mean the document is legally correct or court-ready.', 'उच्च अंक का अर्थ यह नहीं कि दस्तावेज़ विधिक रूप से सही या दाखिल योग्य है।')}</p>
              </div>
            </div>
            {(Object.keys(CAT_LABEL) as CheckCategory[]).map((cat) => {
              const items = report.issues.filter((i) => i.category === cat);
              return (
                <div key={cat} className="rounded-xl border border-[var(--border-subtle)] p-3">
                  <p className="text-xs font-bold text-[var(--text-primary)] mb-1.5">{lang === 'hi' ? CAT_LABEL[cat][1] : CAT_LABEL[cat][0]}</p>
                  {items.length === 0 ? (
                    <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> {tx('No issues found', 'कोई समस्या नहीं मिली')}
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {items.map((i, k) => (
                        <li key={k} className="text-[11px] text-[var(--text-secondary)] flex items-start gap-1.5">
                          {SEV_ICON[i.severity]}
                          <span>{outHi ? i.hi : i.en}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
            {report.sectionRefsFound.length > 0 && (
              <div className="rounded-xl border border-[var(--border-subtle)] p-3">
                <p className="text-xs font-bold text-[var(--text-primary)] mb-1.5">{tx('Provision references detected', 'पाए गए प्रावधान संदर्भ')}</p>
                <div className="flex flex-wrap gap-1.5">
                  {report.sectionRefsFound.map((s) => (
                    <Pill key={s.raw} tone={s.verified ? 'teal' : 'rose'}>
                      {s.verified ? '✓' : '?'} {s.raw}
                    </Pill>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="glass-card rounded-2xl p-4 space-y-2 h-fit">
            <p className="text-xs font-bold text-[var(--text-primary)]">{tx('Filing checklist', 'दाखिल जाँच-सूची')}</p>
            <ul className="space-y-1.5">
              {checklist.map((c, i) => (
                <li key={i}>
                  <label className="flex items-start gap-2 text-[11px] text-[var(--text-secondary)] cursor-pointer">
                    <input type="checkbox" checked={!!checked[i]} onChange={(e) => setChecked((p) => ({ ...p, [i]: e.target.checked }))} className="mt-0.5" />
                    <span className={checked[i] ? 'line-through opacity-60' : ''}>{c}</span>
                  </label>
                </li>
              ))}
            </ul>
            <p className="text-[10px] text-amber-400 pt-2 border-t border-[var(--border-subtle)]">{draftDisclaimer(outHi ? 'hi' : 'en')}</p>
          </div>
        </div>
      )}
    </div>
  );
};

// ───────────────────────── Library / compare ─────────────────────────

export const LibraryPanel: React.FC<{
  lang: LanguageMode;
  docs: DraftDoc[];
  initialFilter: 'all' | DocStatus;
  onOpen: (id: string) => void;
  onDuplicate: (id: string) => void;
  onDelete: (id: string) => void;
  onVerify: (id: string) => void;
  onNewBlank: () => void;
  storageOk: boolean;
}> = ({ lang, docs, initialFilter, onOpen, onDuplicate, onDelete, onVerify, onNewBlank, storageOk }) => {
  const tx = makeTx(lang);
  const [filter, setFilter] = useState<'all' | DocStatus>(initialFilter);
  const [q, setQ] = useState('');
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const list = docs.filter((d) => (filter === 'all' || d.status === filter) && (!q.trim() || d.title.toLowerCase().includes(q.trim().toLowerCase())));
  const docA = docs.find((d) => d.id === a);
  const docB = docs.find((d) => d.id === b);
  const diff = useMemo(() => (docA && docB ? diffLines(docA.text, docB.text) : []), [docA, docB]);

  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4 flex flex-wrap items-center gap-2">
        <h2 className="text-base font-bold text-[var(--text-primary)] flex items-center gap-2 mr-2">
          <Files className="w-5 h-5 text-[var(--accent-teal)]" /> {tx('Document Library', 'दस्तावेज़ पुस्तकालय')}
        </h2>
        <div role="group" className="flex p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]">
          {(
            [
              ['all', tx('My Documents', 'मेरे दस्तावेज़')],
              ['draft', tx('Saved Drafts', 'सहेजे ड्राफ्ट')],
              ['final', tx('Final', 'अंतिम')],
            ] as ['all' | DocStatus, string][]
          ).map(([id, label]) => (
            <button key={id} type="button" onClick={() => setFilter(id)} className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${filter === id ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)]'}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="relative flex-1 min-w-[160px]">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Search documents', 'दस्तावेज़ खोजें')} className={`${INPUT_CLS} pl-9`} aria-label={tx('Search documents', 'दस्तावेज़ खोजें')} />
        </div>
        <button type="button" className={BTN_PRIMARY} onClick={onNewBlank}>
          <FilePlus2 className="w-4 h-4" /> {tx('Blank document', 'रिक्त दस्तावेज़')}
        </button>
      </div>
      {!storageOk && <p className="text-xs text-rose-400">{tx('Browser storage is full or blocked — export important drafts as DOCX.', 'ब्राउज़र संग्रहण भरा / अवरुद्ध है — महत्वपूर्ण ड्राफ्ट DOCX में निर्यात करें।')}</p>}
      <p className="text-[11px] text-[var(--text-muted)]">{tx('Documents are stored only in this browser (not uploaded). Clearing site data deletes them.', 'दस्तावेज़ केवल इसी ब्राउज़र में संग्रहीत हैं (अपलोड नहीं)। साइट डेटा मिटाने पर हट जाएँगे।')}</p>

      {list.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center text-sm text-[var(--text-muted)]">{tx('No documents yet. Pick a template or use AI Legal Drafting.', 'अभी कोई दस्तावेज़ नहीं। टेम्पलेट चुनें या AI लीगल ड्राफ्टिंग प्रयोग करें।')}</div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-3">
          {list.map((d) => {
            const t = templateOf(d);
            return (
              <li key={d.id} className="glass-card rounded-2xl p-4 space-y-2">
                <button type="button" onClick={() => onOpen(d.id)} className="text-left w-full cursor-pointer">
                  <p className="text-sm font-bold text-[var(--text-primary)] line-clamp-2">{d.title}</p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {t ? (lang === 'hi' ? t.hi : t.en) : tx('Blank document', 'रिक्त दस्तावेज़')} · {formatWhen(d.updatedAt, lang)}
                  </p>
                </button>
                <div className="flex flex-wrap gap-1.5">
                  <Pill tone={d.status === 'final' ? 'teal' : 'gold'}>{d.status === 'final' ? tx('Final', 'अंतिम') : tx('Draft', 'ड्राफ्ट')}</Pill>
                  <Pill>{d.lang === 'bilingual' ? 'हिंदी + EN' : d.lang === 'hi' ? 'हिंदी' : 'EN'}</Pill>
                  <Pill>
                    {d.versions.length} {tx('versions', 'संस्करण')}
                  </Pill>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button type="button" className={BTN_CLS} onClick={() => onOpen(d.id)}>
                    {tx('Open', 'खोलें')}
                  </button>
                  <button type="button" className={BTN_CLS} onClick={() => onVerify(d.id)}>
                    <ShieldCheck className="w-3.5 h-3.5" /> {tx('Verify', 'जाँचें')}
                  </button>
                  <button type="button" className={BTN_CLS} onClick={() => downloadBlob(buildDocx(d.text, d.settings, draftDisclaimer(d.lang === 'hi' ? 'hi' : 'en')), safeFileName(d.title, 'docx'))}>
                    <FileDown className="w-3.5 h-3.5" /> DOCX
                  </button>
                  <button type="button" className={BTN_CLS} onClick={() => onDuplicate(d.id)} aria-label={tx('Duplicate', 'प्रतिलिपि')}>
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    className={`${BTN_CLS} hover:!border-rose-500 hover:text-rose-400`}
                    aria-label={tx('Delete', 'हटाएँ')}
                    onClick={() => {
                      if (window.confirm(tx(`Delete “${d.title}”? This cannot be undone.`, `“${d.title}” हटाएँ? यह पूर्ववत नहीं होगा।`))) onDelete(d.id);
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {docs.length >= 2 && (
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <p className="text-sm font-bold text-[var(--text-primary)] flex items-center gap-2">
            <GitCompare className="w-4 h-4 text-[var(--accent-gold)]" /> {tx('Compare two documents', 'दो दस्तावेज़ों की तुलना')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {[
              [a, setA],
              [b, setB],
            ].map(([val, set], i) => (
              <select key={i} value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)} className={INPUT_CLS} aria-label={`Document ${i + 1}`}>
                <option value="">{tx(`Select document ${i + 1}`, `दस्तावेज़ ${i + 1} चुनें`)}</option>
                {docs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.title}
                  </option>
                ))}
              </select>
            ))}
          </div>
          {docA && docB && (
            <div className="rounded-xl border border-[var(--border-subtle)] max-h-[50vh] overflow-y-auto font-mono-code text-[11px]">
              {diff.map((d, i) => (
                <div key={i} className={`px-2 whitespace-pre-wrap ${d.type === 'add' ? 'bg-emerald-500/15 text-emerald-300' : d.type === 'del' ? 'bg-rose-500/15 text-rose-300' : 'text-[var(--text-muted)]'}`}>
                  {d.type === 'add' ? '+ ' : d.type === 'del' ? '− ' : '  '}
                  {d.text || ' '}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// ───────────────────────── Clause library ─────────────────────────

export const ClausePanel: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const tx = makeTx(lang);
  const [q, setQ] = useState('');
  const [group, setGroup] = useState<DraftClause['group'] | 'all'>('all');
  const [copied, setCopied] = useState('');
  const groups = Array.from(new Set(CLAUSE_LIBRARY.map((c) => c.group)));
  const list = CLAUSE_LIBRARY.filter((c) => (group === 'all' || c.group === group) && (!q.trim() || `${c.titleEn} ${c.titleHi} ${c.textEn} ${c.textHi}`.toLowerCase().includes(q.trim().toLowerCase())));
  const copy = async (c: DraftClause) => {
    const text = lang === 'hi' ? `${c.titleHi}: ${c.textHi}` : `${c.titleEn}: ${c.textEn}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(c.id);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      /* clipboard blocked */
    }
  };
  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-2 items-center">
        <h2 className="text-base font-bold text-[var(--text-primary)] mr-2">{tx('Clause Library', 'खंड पुस्तकालय')} ({CLAUSE_LIBRARY.length})</h2>
        <select value={group} onChange={(e) => setGroup(e.target.value as DraftClause['group'] | 'all')} className={`${INPUT_CLS} max-w-[180px]`} aria-label={tx('Group', 'समूह')}>
          <option value="all">{tx('All groups', 'सभी समूह')}</option>
          {groups.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('Search clauses', 'खंड खोजें')} className={`${INPUT_CLS} flex-1 min-w-[160px]`} aria-label={tx('Search clauses', 'खंड खोजें')} />
      </div>
      <p className="text-[11px] text-[var(--text-muted)]">{tx('Placeholders like {{p1}}, {{amount}}, {{city}} are filled from your document details when inserted from the editor.', '{{p1}}, {{amount}}, {{city}} जैसे स्थान संपादक से जोड़ने पर आपके विवरण से भरे जाते हैं।')}</p>
      <ul className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {list.map((c) => (
          <li key={c.id} className="glass-card rounded-2xl p-4 space-y-1.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold text-[var(--text-primary)]">
                {c.titleEn} <span className="text-[var(--text-muted)] font-normal">· {c.titleHi}</span>
              </p>
              <button type="button" className={BTN_CLS} onClick={() => copy(c)}>
                <Copy className="w-3.5 h-3.5" /> {copied === c.id ? tx('Copied', 'कॉपी हुआ') : tx('Copy', 'कॉपी')}
              </button>
            </div>
            <Pill>{c.group}</Pill>
            {lang !== 'hi' && <p className="text-xs text-[var(--text-secondary)]">{c.textEn}</p>}
            {lang !== 'en' && <p className="text-xs text-[var(--text-secondary)]">{c.textHi}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
};

// ───────────────────────── Resources: stamp / registration / notary / filing ─────────────────────────

export const ResourcesPanel: React.FC<{ lang: LanguageMode }> = ({ lang }) => {
  const tx = makeTx(lang);
  const txl = makeTxLong(lang);
  const hi = lang === 'hi';
  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-4">
        <h2 className="text-base font-bold text-[var(--text-primary)]">{tx('Stamp Duty, Registration, Notary, e-Sign & Court Filing', 'स्टाम्प शुल्क, पंजीकरण, नोटरी, ई-साइन एवं न्यायालय दाखिला')}</h2>
        <p className="text-[11px] text-amber-400 mt-1">
          {txl('Rates, fees and procedures change frequently and differ by State — always confirm on the linked official portal before execution or filing.', 'दरें, शुल्क एवं प्रक्रियाएँ बदलती रहती हैं और राज्यवार भिन्न हैं — निष्पादन या दाखिले से पहले लिंक किए आधिकारिक पोर्टल पर अवश्य पुष्टि करें।')}
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {DRAFT_RESOURCES.map((r) => (
          <section key={r.id} className="glass-card rounded-2xl p-4 space-y-2">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">{hi ? r.titleHi : r.titleEn}</h3>
            <ul className="list-disc pl-4 space-y-1 text-[11.5px] text-[var(--text-secondary)]">
              {(hi ? r.pointsHi : r.pointsEn).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px]">
              {r.links.map((l) => (
                <SafeLink key={l.url} href={l.url}>
                  {l.label}
                </SafeLink>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="glass-card rounded-2xl p-4 space-y-2">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{tx('State-wise registration portals (UP first)', 'राज्यवार पंजीकरण पोर्टल (पहले उ.प्र.)')}</h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {STATE_REGISTRATION_INFO.map((s) => (
            <li key={s.code} className={`rounded-xl p-3 border text-[11.5px] ${s.code === 'UP' ? 'border-[var(--accent-gold)] bg-amber-500/5' : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]'}`}>
              <p className="font-bold text-[var(--text-primary)]">
                {hi ? s.stateHi : s.state} {s.code === 'UP' && <Pill tone="gold">UP</Pill>}
              </p>
              <SafeLink href={s.portalUrl} className="inline-flex items-center gap-1 text-[var(--accent-teal)] text-[11px]">
                {s.portalLabel}
              </SafeLink>
              <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[var(--text-secondary)]">
                {(hi ? s.notesHi : s.notesEn).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="text-[10px] text-[var(--text-muted)]">{tx('Other States will be added in later phases.', 'अन्य राज्य आगामी चरणों में जोड़े जाएँगे।')}</p>
      </section>
      <section className="glass-card rounded-2xl p-4 space-y-2">
        <h3 className="text-sm font-bold text-[var(--text-primary)]">{tx('Court-wise filing checklists', 'न्यायालयवार दाखिल जाँच-सूची')}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {DRAFT_COURTS.filter((c) => c.group !== 'High Courts' || c.id === 'hc-allahabad' || c.id === 'hc-delhi').map((c) => (
            <details key={c.id} className="rounded-xl p-3 border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[11.5px]">
              <summary className="cursor-pointer font-semibold text-[var(--text-primary)]">{hi ? c.nameHi : c.nameEn}</summary>
              <ul className="list-disc pl-4 mt-1.5 space-y-0.5 text-[var(--text-secondary)]">
                {(hi ? c.filingNotesHi : c.filingNotesEn).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <SafeLink href={c.rulesUrl} className="inline-flex items-center gap-1 mt-1 text-[var(--accent-teal)] text-[11px]">
                {tx('Current rules / official site', 'वर्तमान नियम / आधिकारिक साइट')}
              </SafeLink>
            </details>
          ))}
        </div>
        <p className="text-[10px] text-[var(--text-muted)]">{tx('All other High Courts are available in the editor’s court selector.', 'अन्य सभी उच्च न्यायालय संपादक के न्यायालय चयन में उपलब्ध हैं।')}</p>
      </section>
    </div>
  );
};
