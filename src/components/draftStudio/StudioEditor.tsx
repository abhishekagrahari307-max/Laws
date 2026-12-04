import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignCenter,
  AlignRight,
  ArrowLeft,
  BookOpenCheck,
  Check,
  Download,
  FileDown,
  FileText,
  GitCompare,
  Heading1,
  Heading2,
  History,
  ListOrdered,
  PenLine,
  Printer,
  RefreshCw,
  Save,
  ScissorsLineDashed,
  ShieldCheck,
} from 'lucide-react';
import { LanguageMode } from '../../types/legal';
import { CLAUSE_LIBRARY } from '../../data/draftStudio/clauses';
import { DRAFT_COURTS, DRAFT_COURT_BY_ID } from '../../data/draftStudio/courts';
import { LAW_REFS, formatLawRef } from '../../data/draftStudio/lawRefs';
import { autoNumber, draftDisclaimer, draftToPlainText, fieldsForTemplate, interpolate } from '../../utils/draftComposer';
import { glossaryForText, summarizeDraft } from '../../utils/draftAssistant';
import { buildDocx, buildDraftHtml, diffLines, downloadBlob, printDraftHtml, safeFileName } from '../../utils/draftExport';
import { DocLang, DraftDoc, withVersion } from '../../utils/draftStorage';
import {
  BTN_CLS,
  BTN_GOLD,
  BTN_PRIMARY,
  composeForLang,
  DraftPaper,
  formatWhen,
  INPUT_CLS,
  makeTx,
  makeTxLong,
  Pill,
  SafeLink,
  SignaturePad,
  templateOf,
} from './StudioShared';

type SideTab = 'details' | 'sections' | 'clauses' | 'page' | 'versions' | 'summary';

interface Props {
  lang: LanguageMode;
  doc: DraftDoc;
  onSave: (doc: DraftDoc) => void;
  onBack: () => void;
  onVerify: (doc: DraftDoc) => void;
}

const LINE_PREFIX = /^(## |# |\^ |> |\d+\.\s+)/;

export const StudioEditor: React.FC<Props> = ({ lang, doc: initial, onSave, onBack, onVerify }) => {
  const tx = makeTx(lang);
  const txl = makeTxLong(lang);
  const [doc, setDoc] = useState<DraftDoc>(initial);
  const [side, setSide] = useState<SideTab>('details');
  const [view, setView] = useState<'edit' | 'preview'>('edit');
  const [lawQuery, setLawQuery] = useState('');
  const [clauseQuery, setClauseQuery] = useState('');
  const [compareId, setCompareId] = useState<string | null>(null);
  const [flash, setFlash] = useState('');
  const taRef = useRef<HTMLTextAreaElement>(null);
  const template = templateOf(doc);
  const outLang: 'en' | 'hi' = doc.lang === 'hi' ? 'hi' : 'en';
  const disclaimer = draftDisclaimer(outLang);

  // Keep in sync if parent swaps the document
  useEffect(() => setDoc(initial), [initial.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Debounced autosave
  useEffect(() => {
    const id = setTimeout(() => onSave(doc), 600);
    return () => clearTimeout(id);
  }, [doc]); // eslint-disable-line react-hooks/exhaustive-deps

  const notify = (m: string) => {
    setFlash(m);
    setTimeout(() => setFlash(''), 2200);
  };

  const fields = useMemo(() => (template ? fieldsForTemplate(template) : []), [template]);

  const regenerate = (next: DraftDoc): DraftDoc => {
    const t = templateOf(next);
    if (!t) return next;
    return { ...next, text: composeForLang(t, next.values, next.lang, next.courtId) };
  };

  const setValue = (id: string, v: string) => {
    setDoc((d) => {
      const next = { ...d, values: { ...d.values, [id]: v } };
      return next.autoSync ? regenerate(next) : next;
    });
  };

  const setLang = (l: DocLang) => {
    setDoc((d) => regenerate(withVersion({ ...d, lang: l }, 'Before language change')));
    notify(tx('Re-drafted in the selected language (previous text kept in versions)', 'चुनी भाषा में पुनः तैयार (पिछला पाठ संस्करणों में सुरक्षित)'));
  };

  const setCourt = (id: string) => setDoc((d) => (d.autoSync ? regenerate({ ...d, courtId: id }) : { ...d, courtId: id }));

  const applyDetails = () => {
    setDoc((d) => ({ ...regenerate(withVersion(d, 'Before re-applying details')), autoSync: true }));
    notify(tx('Details applied to the document', 'विवरण दस्तावेज़ में लागू'));
  };

  const onTextChange = (text: string) => setDoc((d) => ({ ...d, text, autoSync: false }));

  // ── toolbar helpers ──
  const withSelection = (fn: (text: string, start: number, end: number) => { text: string; cursor: number }) => {
    const ta = taRef.current;
    const start = ta?.selectionStart ?? doc.text.length;
    const end = ta?.selectionEnd ?? start;
    const res = fn(doc.text, start, end);
    onTextChange(res.text);
    requestAnimationFrame(() => {
      if (!taRef.current) return;
      taRef.current.focus();
      taRef.current.setSelectionRange(res.cursor, res.cursor);
    });
  };

  const setLinePrefix = (prefix: string) =>
    withSelection((text, start, end) => {
      const ls = text.lastIndexOf('\n', start - 1) + 1;
      let le = text.indexOf('\n', end);
      if (le === -1) le = text.length;
      const lines = text.slice(ls, le).split('\n');
      const replaced = lines.map((l) => {
        const bare = l.replace(LINE_PREFIX, '');
        return prefix ? `${prefix}${bare}` : bare;
      });
      const block = replaced.join('\n');
      let out = text.slice(0, ls) + block + text.slice(le);
      if (prefix === '1. ') out = autoNumber(out);
      return { text: out, cursor: ls + block.length };
    });

  const insertText = (snippet: string) =>
    withSelection((text, start) => {
      const ls = text.lastIndexOf('\n', start - 1) + 1;
      let le = text.indexOf('\n', start);
      if (le === -1) le = text.length;
      const atLineEnd = le;
      const ins = `${atLineEnd === ls ? '' : '\n'}${snippet}`;
      return { text: text.slice(0, atLineEnd) + ins + text.slice(atLineEnd), cursor: atLineEnd + ins.length };
    });

  const signatureBlock = () =>
    insertText(
      outLang === 'hi'
        ? `\n> (हस्ताक्षर)\n> नाम: [__________]\n> पता: [__________]\nस्थान: [__________]\nदिनांक: [__________]`
        : `\n> (Signature)\n> Name: [__________]\n> Address: [__________]\nPlace: [__________]\nDate: [__________]`
    );

  // ── export ──
  const exportPdf = () => {
    const html = buildDraftHtml(doc.title, doc.text, doc.settings, { signatureDataUrl: doc.signature, disclaimer });
    if (!printDraftHtml(html)) downloadBlob(new Blob([html], { type: 'text/html' }), safeFileName(doc.title, 'html'));
  };
  const exportDocx = () => {
    downloadBlob(buildDocx(doc.text, doc.settings, disclaimer), safeFileName(doc.title, 'docx'));
    notify(tx('DOCX downloaded', 'DOCX डाउनलोड हुआ'));
  };
  const exportTxt = () => downloadBlob(new Blob([draftToPlainText(doc.text)], { type: 'text/plain;charset=utf-8' }), safeFileName(doc.title, 'txt'));

  const saveVersion = () => {
    setDoc((d) => withVersion(d, `Manual save ${d.versions.length + 1}`));
    notify(tx('Version saved', 'संस्करण सहेजा गया'));
  };

  const filteredLaws = useMemo(() => {
    const q = lawQuery.trim().toLowerCase();
    const base = template ? [...LAW_REFS].sort((a, b) => Number(template.laws.includes(b.key)) - Number(template.laws.includes(a.key))) : LAW_REFS;
    if (!q) return base.slice(0, 40);
    return base.filter((r) => `${r.act} ${r.actHi} ${r.number} ${r.en} ${r.hi} ${r.actAliases.join(' ')}`.toLowerCase().includes(q)).slice(0, 60);
  }, [lawQuery, template]);

  const filteredClauses = useMemo(() => {
    const q = clauseQuery.trim().toLowerCase();
    return CLAUSE_LIBRARY.filter((c) => !q || `${c.titleEn} ${c.titleHi} ${c.textEn} ${c.group}`.toLowerCase().includes(q));
  }, [clauseQuery]);

  const summary = useMemo(() => (side === 'summary' ? summarizeDraft(doc.text) : null), [side, doc.text]);
  const glossary = useMemo(() => (side === 'summary' ? glossaryForText(doc.text, outLang) : []), [side, doc.text, outLang]);
  const compareVersion = doc.versions.find((v) => v.id === compareId);
  const diff = useMemo(() => (compareVersion ? diffLines(compareVersion.text, doc.text) : []), [compareVersion, doc.text]);
  const court = doc.courtId ? DRAFT_COURT_BY_ID[doc.courtId] : undefined;
  const courtChoices = template?.courts ? DRAFT_COURTS : [];

  const TB: React.FC<{ onClick: () => void; label: string; children: React.ReactNode }> = ({ onClick, label, children }) => (
    <button type="button" onClick={onClick} title={label} aria-label={label} className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--accent-teal)] cursor-pointer">
      {children}
    </button>
  );

  const sideTabs: { id: SideTab; en: string; hi: string }[] = [
    { id: 'details', en: 'Details', hi: 'विवरण' },
    { id: 'sections', en: 'Sections', hi: 'धाराएँ' },
    { id: 'clauses', en: 'Clauses', hi: 'खंड' },
    { id: 'page', en: 'Page & Sign', hi: 'पृष्ठ व हस्ताक्षर' },
    { id: 'versions', en: `Versions (${doc.versions.length})`, hi: `संस्करण (${doc.versions.length})` },
    { id: 'summary', en: 'Summary', hi: 'सारांश' },
  ];

  return (
    <div className="space-y-4 pb-10">
      {/* Top bar */}
      <div className="glass-card rounded-2xl p-3 sm:p-4 flex flex-wrap items-center gap-2">
        <button type="button" className={BTN_CLS} onClick={onBack}>
          <ArrowLeft className="w-4 h-4" /> {tx('Studio', 'स्टूडियो')}
        </button>
        <input
          value={doc.title}
          onChange={(e) => setDoc((d) => ({ ...d, title: e.target.value.slice(0, 160) }))}
          aria-label={tx('Document title', 'दस्तावेज़ शीर्षक')}
          className="flex-1 min-w-[180px] px-3 py-2 rounded-xl bg-transparent border border-transparent hover:border-[var(--border-subtle)] focus:border-[var(--accent-teal)] text-sm sm:text-base font-bold text-[var(--text-primary)] focus:outline-none"
        />
        <div role="group" aria-label={tx('Status', 'स्थिति')} className="flex p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]">
          {(['draft', 'final'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setDoc((d) => ({ ...d, status: s }))}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${doc.status === s ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)]'}`}
            >
              {s === 'draft' ? tx('Draft', 'ड्राफ्ट') : tx('Final', 'अंतिम')}
            </button>
          ))}
        </div>
        <button type="button" className={BTN_CLS} onClick={saveVersion}>
          <Save className="w-4 h-4" /> {tx('Save version', 'संस्करण सहेजें')}
        </button>
        <button type="button" className={BTN_GOLD} onClick={() => onVerify(doc)}>
          <ShieldCheck className="w-4 h-4" /> {tx('Verify', 'जाँचें')}
        </button>
        <button type="button" className={BTN_PRIMARY} onClick={exportPdf}>
          <Printer className="w-4 h-4" /> PDF / {tx('Print', 'प्रिंट')}
        </button>
        <button type="button" className={BTN_CLS} onClick={exportDocx}>
          <FileDown className="w-4 h-4" /> DOCX
        </button>
        <button type="button" className={BTN_CLS} onClick={exportTxt}>
          <Download className="w-4 h-4" /> TXT
        </button>
        {flash && (
          <span role="status" className="text-[11px] text-[var(--accent-teal)] flex items-center gap-1">
            <Check className="w-3.5 h-3.5" /> {flash}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Side panel */}
        <aside className="xl:col-span-4 glass-card rounded-2xl p-3 sm:p-4 space-y-3 min-w-0">
          <div role="tablist" className="flex flex-wrap gap-1">
            {sideTabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={side === t.id}
                type="button"
                onClick={() => setSide(t.id)}
                className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold cursor-pointer ${side === t.id ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]'}`}
              >
                {lang === 'hi' ? t.hi : t.en}
              </button>
            ))}
          </div>

          {side === 'details' && (
            <div className="space-y-3">
              <div>
                <span className="block text-[11px] font-semibold text-[var(--text-muted)] mb-1">{tx('Document language', 'दस्तावेज़ भाषा')}</span>
                <div className="flex gap-1">
                  {(
                    [
                      ['en', 'English'],
                      ['hi', 'हिंदी'],
                      ['bilingual', 'हिंदी + English'],
                    ] as [DocLang, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      disabled={!template}
                      onClick={() => setLang(id)}
                      className={`flex-1 px-2 py-1.5 rounded-lg text-[11px] font-semibold border cursor-pointer ${doc.lang === id ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] border-transparent' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {courtChoices.length > 0 && (
                <div className="space-y-1.5">
                  <label htmlFor="studio-court" className="block text-[11px] font-semibold text-[var(--text-muted)]">
                    {tx('Court / Forum', 'न्यायालय / फोरम')}
                  </label>
                  <select id="studio-court" value={doc.courtId ?? ''} onChange={(e) => setCourt(e.target.value)} className={INPUT_CLS}>
                    {['Supreme Court', 'High Courts', 'District Courts', 'Commissions & Tribunals'].map((g) => (
                      <optgroup key={g} label={g}>
                        {courtChoices
                          .filter((c) => c.group === g)
                          .map((c) => (
                            <option key={c.id} value={c.id}>
                              {lang === 'hi' ? c.nameHi : c.nameEn}
                              {template?.courts?.includes(c.id) ? ' ★' : ''}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                  {court && (
                    <details className="rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-2.5 text-[11px]">
                      <summary className="cursor-pointer font-semibold text-[var(--text-primary)]">{tx('Filing checklist for this court', 'इस न्यायालय हेतु दाखिल जाँच-सूची')}</summary>
                      <ul className="list-disc pl-4 mt-1.5 space-y-0.5 text-[var(--text-secondary)]">
                        {(outLang === 'hi' ? court.filingNotesHi : court.filingNotesEn).map((n) => (
                          <li key={n}>{n}</li>
                        ))}
                      </ul>
                      <p className="mt-1.5 text-amber-400">
                        {txl('Rules & filing requirements change — check the current Rules / practice directions:', 'नियम एवं दाखिल आवश्यकताएँ बदलती रहती हैं — वर्तमान नियम / अभ्यास निर्देश देखें:')}{' '}
                        <SafeLink href={court.rulesUrl}>{tx('official site', 'आधिकारिक साइट')}</SafeLink>
                      </p>
                    </details>
                  )}
                </div>
              )}

              {!doc.autoSync && template && (
                <div className="rounded-xl p-2.5 bg-amber-500/10 border border-amber-500/30 text-[11px] text-[var(--text-secondary)] space-y-1.5">
                  <p>{txl('You edited the text manually, so detail changes are no longer auto-applied.', 'आपने पाठ स्वयं संपादित किया है, अतः विवरण परिवर्तन स्वतः लागू नहीं होंगे।')}</p>
                  <button type="button" className={BTN_CLS} onClick={applyDetails}>
                    <RefreshCw className="w-3.5 h-3.5" /> {tx('Re-apply details (saves a version first)', 'विवरण पुनः लागू करें (पहले संस्करण सहेजेगा)')}
                  </button>
                </div>
              )}

              {template ? (
                <div className="space-y-2.5">
                  {fields.map((f) => {
                    const id = `fld-${f.id}`;
                    const label = `${outLang === 'hi' ? f.hi : f.en}${f.required ? ' *' : ''}`;
                    return (
                      <div key={f.id}>
                        <label htmlFor={id} className="block text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                          {label}
                        </label>
                        {f.type === 'textarea' ? (
                          <textarea id={id} rows={f.id === 'facts' ? 5 : 2} value={doc.values[f.id] ?? ''} onChange={(e) => setValue(f.id, e.target.value)} className={INPUT_CLS} />
                        ) : (
                          <input id={id} type={f.type === 'number' ? 'number' : f.type === 'date' ? 'date' : 'text'} value={doc.values[f.id] ?? ''} onChange={(e) => setValue(f.id, e.target.value)} className={INPUT_CLS} />
                        )}
                      </div>
                    );
                  })}
                  <p className="text-[10px] text-[var(--text-muted)]">
                    {txl('Blank fields appear as [__________] — VidhiDraft never invents facts.', 'रिक्त फ़ील्ड [__________] के रूप में दिखेंगे — VidhiDraft कोई तथ्य स्वयं नहीं गढ़ता।')}
                  </p>
                </div>
              ) : (
                <p className="text-xs text-[var(--text-muted)]">{tx('Blank document — write freely in the editor.', 'रिक्त दस्तावेज़ — संपादक में स्वतंत्र रूप से लिखें।')}</p>
              )}

              {template && (template.stamp || template.registration || template.notary || template.portal) && (
                <div className="flex flex-wrap gap-1.5">
                  {template.stamp && <Pill tone="gold">{tx('Stamp paper', 'स्टाम्प पेपर')}</Pill>}
                  {template.registration && <Pill tone="rose">{tx('Registration compulsory', 'पंजीकरण अनिवार्य')}</Pill>}
                  {template.notary && <Pill tone="violet">{tx('Notarise', 'नोटरी')}</Pill>}
                  {template.portal && (
                    <SafeLink href={template.portal.url} className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--accent-teal)]">
                      {template.portal.label}
                    </SafeLink>
                  )}
                </div>
              )}
            </div>
          )}

          {side === 'sections' && (
            <div className="space-y-2">
              <p className="text-[11px] text-[var(--text-muted)]">{txl('Only verified provisions with an official source can be inserted.', 'केवल आधिकारिक स्रोत वाले सत्यापित प्रावधान ही जोड़े जा सकते हैं।')}</p>
              <input value={lawQuery} onChange={(e) => setLawQuery(e.target.value)} placeholder={tx('Search act / section (e.g. 138, BNSS, GST)', 'अधिनियम / धारा खोजें')} className={INPUT_CLS} aria-label={tx('Search provisions', 'प्रावधान खोजें')} />
              <ul className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
                {filteredLaws.map((r) => (
                  <li key={r.key} className="rounded-xl p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[11px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--text-primary)]">
                          {r.provision} {r.number} — {outLang === 'hi' ? r.actHi : r.act}
                          {template?.laws.includes(r.key) && <span className="ml-1 text-[var(--accent-gold)]">★</span>}
                        </p>
                        <p className="text-[var(--text-secondary)]">{outLang === 'hi' ? r.hi : r.en}</p>
                        <SafeLink href={r.sourceUrl} className="inline-flex items-center gap-1 text-[10px] text-[var(--accent-teal)]">
                          {r.sourceLabel}
                        </SafeLink>
                      </div>
                      <button type="button" className={BTN_CLS} onClick={() => insertText(`${formatLawRef(r, outLang)} [${outLang === 'hi' ? 'आधिकारिक स्रोत' : 'Official source'}: ${r.sourceLabel} — ${r.sourceUrl}]`)}>
                        {tx('Insert', 'जोड़ें')}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {side === 'clauses' && (
            <div className="space-y-2">
              <input value={clauseQuery} onChange={(e) => setClauseQuery(e.target.value)} placeholder={tx('Search clauses', 'खंड खोजें')} className={INPUT_CLS} aria-label={tx('Search clauses', 'खंड खोजें')} />
              <ul className="space-y-1.5 max-h-[60vh] overflow-y-auto pr-1">
                {filteredClauses.map((c) => (
                  <li key={c.id} className="rounded-xl p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[11px]">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--text-primary)]">
                          {outLang === 'hi' ? c.titleHi : c.titleEn} <Pill>{c.group}</Pill>
                        </p>
                        <p className="text-[var(--text-secondary)] line-clamp-3">{outLang === 'hi' ? c.textHi : c.textEn}</p>
                      </div>
                      <button
                        type="button"
                        className={BTN_CLS}
                        onClick={() => {
                          insertText(`1. ${outLang === 'hi' ? c.titleHi : c.titleEn}: ${interpolate(outLang === 'hi' ? c.textHi : c.textEn, doc.values)}`);
                          setTimeout(() => setDoc((d) => ({ ...d, text: autoNumber(d.text) })), 0);
                        }}
                      >
                        {tx('Insert', 'जोड़ें')}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {side === 'page' && (
            <div className="space-y-3 text-[11px]">
              <div>
                <label htmlFor="pg-header" className="block font-semibold text-[var(--text-secondary)] mb-1">{tx('Header (e.g. advocate letterhead)', 'शीर्ष-लेख (जैसे अधिवक्ता लेटरहेड)')}</label>
                <input id="pg-header" value={doc.settings.header} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, header: e.target.value.slice(0, 160) } }))} className={INPUT_CLS} />
              </div>
              <div>
                <label htmlFor="pg-footer" className="block font-semibold text-[var(--text-secondary)] mb-1">{tx('Footer', 'पाद-लेख')}</label>
                <input id="pg-footer" value={doc.settings.footer} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, footer: e.target.value.slice(0, 160) } }))} className={INPUT_CLS} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1">
                  <span className="block font-semibold text-[var(--text-secondary)]">{tx('Font size', 'फ़ॉन्ट आकार')}</span>
                  <select value={doc.settings.fontSize} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, fontSize: Number(e.target.value) } }))} className={INPUT_CLS}>
                    {[11, 12, 13, 14].map((n) => (
                      <option key={n} value={n}>
                        {n} pt
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="block font-semibold text-[var(--text-secondary)]">{tx('Line spacing', 'पंक्ति अंतर')}</span>
                  <select value={doc.settings.lineSpacing} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, lineSpacing: Number(e.target.value) as 1 | 1.5 | 2 } }))} className={INPUT_CLS}>
                    {[1, 1.5, 2].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1">
                  <span className="block font-semibold text-[var(--text-secondary)]">{tx('Paper', 'कागज़')}</span>
                  <select value={doc.settings.paper} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, paper: e.target.value as 'A4' | 'Legal' } }))} className={INPUT_CLS}>
                    <option value="A4">A4</option>
                    <option value="Legal">Legal</option>
                  </select>
                </label>
              </div>
              <label className="flex items-center gap-2 text-[var(--text-secondary)]">
                <input type="checkbox" checked={doc.settings.pageNumbers} onChange={(e) => setDoc((d) => ({ ...d, settings: { ...d.settings, pageNumbers: e.target.checked } }))} />
                {tx('Page numbers', 'पृष्ठ संख्या')}
              </label>
              <div className="space-y-1.5">
                <span className="block font-semibold text-[var(--text-secondary)]">
                  <PenLine className="inline w-3.5 h-3.5 mr-1" />
                  {tx('Signature (drawn image)', 'हस्ताक्षर (चित्र)')}
                </span>
                <SignaturePad tx={tx} value={doc.signature} onChange={(v) => setDoc((d) => ({ ...d, signature: v }))} />
                <p className="text-[10px] text-amber-400">
                  {txl('A drawn image is not a legal digital signature. For e-execution use Aadhaar eSign / DSC from a licensed Certifying Authority (IT Act Sec. 3A, 5).', 'चित्र रूप हस्ताक्षर विधिक डिजिटल हस्ताक्षर नहीं है। ई-निष्पादन हेतु लाइसेंसधारी प्रमाणन प्राधिकारी का आधार ई-साइन / DSC प्रयोग करें (IT अधिनियम धारा 3A, 5)।')}{' '}
                  <SafeLink href="https://cca.gov.in/">CCA</SafeLink>
                </p>
              </div>
            </div>
          )}

          {side === 'versions' && (
            <div className="space-y-2 text-[11px]">
              {doc.versions.length === 0 && <p className="text-[var(--text-muted)]">{tx('No versions yet — use “Save version”.', 'अभी कोई संस्करण नहीं — “संस्करण सहेजें” दबाएँ।')}</p>}
              <ul className="space-y-1.5 max-h-[40vh] overflow-y-auto pr-1">
                {doc.versions.map((v) => (
                  <li key={v.id} className="rounded-xl p-2.5 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--text-primary)] truncate">{v.label}</p>
                      <p className="text-[var(--text-muted)]">{formatWhen(v.at, lang)}</p>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button type="button" className={BTN_CLS} onClick={() => setCompareId(compareId === v.id ? null : v.id)}>
                        <GitCompare className="w-3.5 h-3.5" /> {tx('Compare', 'तुलना')}
                      </button>
                      <button
                        type="button"
                        className={BTN_CLS}
                        onClick={() => {
                          setDoc((d) => ({ ...withVersion(d, 'Before restore'), text: v.text, autoSync: false }));
                          notify(tx('Version restored', 'संस्करण पुनर्स्थापित'));
                        }}
                      >
                        <History className="w-3.5 h-3.5" /> {tx('Restore', 'पुनर्स्थापित')}
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              {compareVersion && (
                <div className="rounded-xl border border-[var(--border-subtle)] max-h-[40vh] overflow-y-auto font-mono-code text-[10.5px]">
                  <p className="sticky top-0 px-2 py-1 bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                    {tx('Changes from', 'परिवर्तन')} “{compareVersion.label}” → {tx('current', 'वर्तमान')}
                  </p>
                  {diff
                    .filter((d) => d.type !== 'same')
                    .map((d, i) => (
                      <div key={i} className={`px-2 whitespace-pre-wrap ${d.type === 'add' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-rose-500/15 text-rose-300 line-through'}`}>
                        {d.type === 'add' ? '+ ' : '− '}
                        {d.text || ' '}
                      </div>
                    ))}
                  {diff.every((d) => d.type === 'same') && <p className="px-2 py-1 text-[var(--text-muted)]">{tx('No differences', 'कोई अंतर नहीं')}</p>}
                </div>
              )}
            </div>
          )}

          {side === 'summary' && summary && (
            <div className="space-y-3 text-[11px]">
              <div className="rounded-xl p-3 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-1.5">
                <p className="font-bold text-[var(--text-primary)] flex items-center gap-1">
                  <BookOpenCheck className="w-4 h-4 text-[var(--accent-teal)]" /> {tx('Document summary', 'दस्तावेज़ सारांश')}
                </p>
                <p>
                  <strong>{tx('Title', 'शीर्षक')}:</strong> {summary.title}
                </p>
                {summary.parties.length > 0 && (
                  <p>
                    <strong>{tx('Parties', 'पक्षकार')}:</strong> {summary.parties.join('; ')}
                  </p>
                )}
                {summary.amounts.length > 0 && (
                  <p>
                    <strong>{tx('Amounts', 'राशियाँ')}:</strong> {summary.amounts.join(', ')}
                  </p>
                )}
                {summary.dates.length > 0 && (
                  <p>
                    <strong>{tx('Dates', 'तिथियाँ')}:</strong> {summary.dates.join(', ')}
                  </p>
                )}
                {summary.provisions.length > 0 && (
                  <p>
                    <strong>{tx('Provisions cited', 'उद्धृत प्रावधान')}:</strong> {summary.provisions.join(', ')}
                  </p>
                )}
                {summary.demands.length > 0 && (
                  <div>
                    <strong>{tx('Demands / prayers', 'मांग / प्रार्थना')}:</strong>
                    <ul className="list-disc pl-4">
                      {summary.demands.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {summary.deadline && (
                  <p>
                    <strong>{tx('Deadline', 'समय-सीमा')}:</strong> {summary.deadline} {tx('days', 'दिन')}
                  </p>
                )}
                <p className={summary.blanks ? 'text-amber-400' : 'text-emerald-400'}>
                  {summary.blanks ? tx(`${summary.blanks} blank(s) to fill`, `${summary.blanks} रिक्त स्थान भरने शेष`) : tx('No blanks left', 'कोई रिक्त स्थान शेष नहीं')}
                </p>
              </div>
              {template && (
                <div className="rounded-xl p-3 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] space-y-1.5">
                  <p className="font-bold text-[var(--text-primary)]">{tx('Legal translation', 'विधिक अनुवाद')}</p>
                  <p className="text-[var(--text-muted)]">
                    {txl(
                      'Template text is re-drafted in the other language from your details. Your own free-text facts are NOT machine-translated — translate them yourself and get the translation checked.',
                      'आपके विवरण से टेम्पलेट पाठ दूसरी भाषा में पुनः तैयार होता है। आपके स्वयं लिखे तथ्य मशीन-अनूदित नहीं होते — उनका अनुवाद स्वयं करें व जाँच कराएँ।'
                    )}
                  </p>
                  <div className="flex gap-1.5">
                    <button type="button" className={BTN_CLS} onClick={() => setLang(doc.lang === 'hi' ? 'en' : 'hi')}>
                      {doc.lang === 'hi' ? 'हिंदी → English' : 'English → हिंदी'}
                    </button>
                    <button type="button" className={BTN_CLS} onClick={() => setLang('bilingual')}>
                      {tx('Bilingual copy', 'द्विभाषी प्रति')}
                    </button>
                  </div>
                </div>
              )}
              {glossary.length > 0 && (
                <div className="rounded-xl p-3 bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                  <p className="font-bold text-[var(--text-primary)] mb-1">{tx('Legal glossary in this document', 'इस दस्तावेज़ की विधिक शब्दावली')}</p>
                  <dl className="grid grid-cols-2 gap-x-3 gap-y-0.5">
                    {glossary.map(([en, hi]) => (
                      <React.Fragment key={en}>
                        <dt className="text-[var(--text-secondary)]">{en}</dt>
                        <dd className="text-[var(--text-primary)]">{hi}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          )}
        </aside>

        {/* Editor / preview */}
        <section className="xl:col-span-8 space-y-3 min-w-0">
          <div className="glass-card rounded-2xl p-2 flex flex-wrap items-center gap-1">
            <div role="tablist" className="flex p-0.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] mr-2">
              {(['edit', 'preview'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={`px-3 py-1 rounded-md text-[11px] font-semibold cursor-pointer ${view === v ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)]' : 'text-[var(--text-secondary)]'}`}
                >
                  {v === 'edit' ? tx('Edit', 'संपादन') : tx('Preview', 'पूर्वावलोकन')}
                </button>
              ))}
            </div>
            {view === 'edit' && (
              <>
                <TB onClick={() => setLinePrefix('# ')} label={tx('Title', 'शीर्षक')}>
                  <Heading1 className="w-4 h-4" />
                </TB>
                <TB onClick={() => setLinePrefix('## ')} label={tx('Section heading', 'अनुभाग शीर्षक')}>
                  <Heading2 className="w-4 h-4" />
                </TB>
                <TB onClick={() => setLinePrefix('1. ')} label={tx('Numbered paragraph', 'क्रमांकित अनुच्छेद')}>
                  <ListOrdered className="w-4 h-4" />
                </TB>
                <TB onClick={() => setLinePrefix('^ ')} label={tx('Centre', 'मध्य')}>
                  <AlignCenter className="w-4 h-4" />
                </TB>
                <TB onClick={() => setLinePrefix('> ')} label={tx('Right align', 'दाएँ')}>
                  <AlignRight className="w-4 h-4" />
                </TB>
                <TB onClick={() => setLinePrefix('')} label={tx('Normal paragraph', 'सामान्य अनुच्छेद')}>
                  <FileText className="w-4 h-4" />
                </TB>
                <TB onClick={() => insertText('---')} label={tx('Page break', 'पृष्ठ विराम')}>
                  <ScissorsLineDashed className="w-4 h-4" />
                </TB>
                <TB onClick={signatureBlock} label={tx('Signature block', 'हस्ताक्षर खंड')}>
                  <PenLine className="w-4 h-4" />
                </TB>
                <button type="button" className={`${BTN_CLS} ml-auto`} onClick={() => onTextChange(autoNumber(doc.text))}>
                  <ListOrdered className="w-3.5 h-3.5" /> {tx('Auto-number', 'ऑटो-नंबर')}
                </button>
              </>
            )}
          </div>

          {view === 'edit' ? (
            <div className="glass-card rounded-2xl p-2 sm:p-3 space-y-1.5">
              <textarea
                ref={taRef}
                value={doc.text}
                onChange={(e) => onTextChange(e.target.value)}
                spellCheck
                aria-label={tx('Document editor', 'दस्तावेज़ संपादक')}
                className="w-full min-h-[65vh] p-3 sm:p-4 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[13px] leading-relaxed text-[var(--text-primary)] font-mono-code focus:outline-none focus:border-[var(--accent-teal)]"
              />
              <p className="text-[10px] text-[var(--text-muted)] px-1">
                {txl('Formatting: “# ” title · “## ” heading · “1. ” numbered · “^ ” centre · “> ” right · “---” page break. Autosaved in this browser.', 'प्रारूप: “# ” शीर्षक · “## ” अनुभाग · “1. ” क्रमांक · “^ ” मध्य · “> ” दाएँ · “---” पृष्ठ विराम। इसी ब्राउज़र में स्वतः सहेजा जाता है।')}
              </p>
            </div>
          ) : (
            <DraftPaper text={doc.text} settings={doc.settings} signature={doc.signature} disclaimer={disclaimer} />
          )}
        </section>
      </div>
    </div>
  );
};
