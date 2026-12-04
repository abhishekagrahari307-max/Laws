import { useHandoff } from '../../hooks/useHandoff';
import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookMarked, Bot, ExternalLink, FileSignature, Files, FolderOpen, Landmark, ReceiptText, Search, ShieldCheck, Sparkles, Stamp } from 'lucide-react';
import { AppView, DraftTemplateId, LanguageMode, StatuteId } from '../../types/legal';
import { DRAFT_CATEGORIES, DRAFT_STATES, DRAFT_TEMPLATES, DraftCategory, DraftTemplate } from '../../data/draftStudio/templates';
import { BHARAT_GST_BILLING } from '../../data/relatedApps';
import { DEFAULT_PAGE_SETTINGS } from '../../utils/draftExport';
import { DocStatus, DraftDoc, newId, useDraftLibrary } from '../../utils/draftStorage';
import { draftDisclaimer } from '../../utils/draftComposer';
import { StudioEditor } from './StudioEditor';
import { AssistantPanel, ClausePanel, LibraryPanel, ResourcesPanel, VerifyPanel } from './StudioPanels';
import { BTN_CLS, BTN_GOLD, createDocFromTemplate, defaultDocLang, formatWhen, INPUT_CLS, makeTx, makeTxLong, Pill } from './StudioShared';

type Mode = 'dashboard' | 'templates' | 'editor' | 'assistant' | 'library' | 'verify' | 'clauses' | 'resources';

interface Props {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all', draftTemplate?: DraftTemplateId) => void;
}

const KIND_LABEL: Record<DraftTemplate['kind'], [string, string]> = {
  pleading: ['Pleading', 'अभिवचन'],
  notice: ['Notice', 'नोटिस'],
  application: ['Application', 'आवेदन'],
  affidavit: ['Affidavit', 'शपथपत्र'],
  agreement: ['Agreement / Deed', 'करार / विलेख'],
  authority: ['Authority', 'प्राधिकार'],
  resolution: ['Resolution', 'संकल्प'],
  checklist: ['Checklist', 'जाँच-सूची'],
};

function matches(t: DraftTemplate, q: string): boolean {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return `${t.en} ${t.hi} ${t.tags.join(' ')} ${t.id}`.toLowerCase().includes(s);
}

export const DraftStudioView: React.FC<Props> = ({ lang, onNavigate }) => {
  const tx = makeTx(lang);
  const txl = makeTxLong(lang);
  const { docs, upsert, remove, duplicate, storageOk } = useDraftLibrary();
  // Opened from a homepage category card → start on that category's template list.
  const wantedCategory = useHandoff('draft-category');
  const initialCategory: DraftCategory | null =
    wantedCategory && DRAFT_CATEGORIES.some((c) => c.id === wantedCategory) ? (wantedCategory as DraftCategory) : null;
  const [mode, setMode] = useState<Mode>(initialCategory ? 'templates' : 'dashboard');
  const [category, setCategory] = useState<DraftCategory | 'all' | 'up' | 'states'>(initialCategory ?? 'all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [verifyId, setVerifyId] = useState<string | undefined>();
  const [libFilter, setLibFilter] = useState<'all' | DocStatus>('all');

  const counts = useMemo(() => {
    const m = {} as Record<DraftCategory, number>;
    for (const c of DRAFT_CATEGORIES) m[c.id] = DRAFT_TEMPLATES.filter((t) => t.category === c.id).length;
    return m;
  }, []);
  const upTemplates = useMemo(() => DRAFT_TEMPLATES.filter((t) => t.state === 'UP'), []);
  const otherStateTemplates = useMemo(() => DRAFT_TEMPLATES.filter((t) => t.state && t.state !== 'UP'), []);
  const results = useMemo(
    () => DRAFT_TEMPLATES.filter((t) => (category === 'all' ? true : category === 'up' ? t.state === 'UP' : category === 'states' ? !!t.state && t.state !== 'UP' : t.category === category) && matches(t, query)),
    [category, query]
  );
  const activeDoc = docs.find((d) => d.id === activeId);

  const go = (m: Mode) => {
    setMode(m);
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDoc = (doc: DraftDoc) => {
    upsert(doc);
    setActiveId(doc.id);
    go('editor');
  };

  const startTemplate = (t: DraftTemplate) => openDoc(createDocFromTemplate(t, defaultDocLang(lang)));

  const newBlank = () => {
    const now = new Date().toISOString();
    openDoc({
      id: newId(),
      title: tx('Untitled document', 'शीर्षकहीन दस्तावेज़'),
      lang: defaultDocLang(lang),
      values: {},
      text: '# TITLE\n\n## Heading\n1. First paragraph.\n2. Second paragraph.\n\n> (Signature)\n> Name\nPlace: [__________]\nDate: [__________]',
      settings: { ...DEFAULT_PAGE_SETTINGS },
      status: 'draft',
      versions: [],
      createdAt: now,
      updatedAt: now,
      autoSync: false,
    });
  };

  const openVerify = (id?: string) => {
    setVerifyId(id);
    go('verify');
  };

  if (mode === 'editor' && activeDoc) {
    return (
      <StudioEditor
        key={activeDoc.id}
        lang={lang}
        doc={activeDoc}
        onSave={upsert}
        onBack={() => go('dashboard')}
        onVerify={(d) => {
          upsert(d);
          openVerify(d.id);
        }}
      />
    );
  }

  const BackBar = () => (
    <button type="button" className={`${BTN_CLS} mb-3`} onClick={() => go('dashboard')}>
      <ArrowLeft className="w-4 h-4" /> {tx('Studio dashboard', 'स्टूडियो डैशबोर्ड')}
    </button>
  );

  if (mode === 'assistant')
    return (
      <div className="pb-10">
        <BackBar />
        <AssistantPanel lang={lang} onCreate={openDoc} />
      </div>
    );
  if (mode === 'verify')
    return (
      <div className="pb-10">
        <BackBar />
        <VerifyPanel
          key={verifyId ?? 'none'}
          lang={lang}
          docs={docs}
          initialDocId={verifyId}
          onOpen={(id) => {
            setActiveId(id);
            go('editor');
          }}
        />
      </div>
    );
  if (mode === 'library')
    return (
      <div className="pb-10">
        <BackBar />
        <LibraryPanel
          key={libFilter}
          lang={lang}
          docs={docs}
          initialFilter={libFilter}
          storageOk={storageOk}
          onOpen={(id) => {
            setActiveId(id);
            go('editor');
          }}
          onDuplicate={duplicate}
          onDelete={remove}
          onVerify={openVerify}
          onNewBlank={newBlank}
        />
      </div>
    );
  if (mode === 'clauses')
    return (
      <div className="pb-10">
        <BackBar />
        <ClausePanel lang={lang} />
      </div>
    );
  if (mode === 'resources')
    return (
      <div className="pb-10">
        <BackBar />
        <ResourcesPanel lang={lang} />
      </div>
    );

  const templateGrid = (
    <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
      {results.map((t) => (
        <li key={t.id}>
          <button type="button" onClick={() => startTemplate(t)} className="glass-card w-full h-full text-left rounded-2xl p-4 space-y-1.5 hover:border-[var(--accent-teal)] border border-transparent cursor-pointer transition-colors">
            <p className="text-sm font-bold text-[var(--text-primary)] leading-snug">{lang === 'hi' ? t.hi : t.en}</p>
            {lang !== 'hi' && <p className="text-[11px] text-[var(--text-muted)]">{t.hi}</p>}
            <div className="flex flex-wrap gap-1 pt-1">
              <Pill tone="teal">{lang === 'hi' ? KIND_LABEL[t.kind][1] : KIND_LABEL[t.kind][0]}</Pill>
              {t.state && <Pill tone="gold">{t.state}</Pill>}
              {t.laws.length > 0 && (
                <Pill>
                  {t.laws.length} {tx('provisions', 'प्रावधान')}
                </Pill>
              )}
              {t.replyDays && (
                <Pill>
                  {t.replyDays} {tx('days', 'दिन')}
                </Pill>
              )}
              {t.registration && <Pill tone="rose">{tx('Registration', 'पंजीकरण')}</Pill>}
              {t.stamp && <Pill tone="violet">{tx('Stamp', 'स्टाम्प')}</Pill>}
            </div>
          </button>
        </li>
      ))}
    </ul>
  );

  if (mode === 'templates') {
    const cat = DRAFT_CATEGORIES.find((c) => c.id === category);
    return (
      <div className="pb-10 space-y-4">
        <BackBar />
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
            {category === 'up' ? tx('Uttar Pradesh — State templates', 'उत्तर प्रदेश — राज्य टेम्पलेट') : category === 'states' ? tx('Other states — Bihar, MP, Rajasthan, Maharashtra, Delhi', 'अन्य राज्य — बिहार, म.प्र., राजस्थान, महाराष्ट्र, दिल्ली') : cat ? `${cat.icon} ${lang === 'hi' ? cat.hi : cat.en}` : tx('All templates', 'सभी टेम्पलेट')} ({results.length})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {[{ id: 'all' as const, label: tx('All', 'सभी') }, ...DRAFT_CATEGORIES.map((c) => ({ id: c.id, label: `${c.icon} ${lang === 'hi' ? c.hi : c.en}` })), { id: 'up' as const, label: 'UP' }, { id: 'states' as const, label: tx('Other States', 'अन्य राज्य') }].map((c) => (
              <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer ${category === c.id ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent' : 'border-[var(--border-subtle)] text-[var(--text-secondary)]'}`}>
                {c.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={tx('Search templates (e.g. bail, RTI, GST, किरायानामा)', 'टेम्पलेट खोजें (जैसे जमानत, RTI, GST, किरायानामा)')} className={`${INPUT_CLS} pl-9`} aria-label={tx('Search templates', 'टेम्पलेट खोजें')} />
          </div>
        </div>
        {category === 'tax' && <GstBillingLink lang={lang} compact />}
        {results.length ? templateGrid : <p className="text-sm text-[var(--text-muted)] text-center py-8">{tx('No template matches. Try AI Legal Drafting.', 'कोई टेम्पलेट नहीं मिला। AI लीगल ड्राफ्टिंग आज़माएँ।')}</p>}
      </div>
    );
  }

  // ── Dashboard ──
  const drafts = docs.filter((d) => d.status === 'draft').length;
  return (
    <div className="space-y-5 pb-10">
      <header className="glass-card rounded-3xl p-5 sm:p-7 space-y-4 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-[var(--accent-gold)] opacity-10 blur-2xl pointer-events-none" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-[10px] font-mono-code tracking-[0.2em] text-[var(--accent-teal)]">VIDHIDRAFT · {tx('PHASE 5–7', 'चरण 5–7')}</p>
          <h1 className="text-xl sm:text-3xl font-black text-[var(--text-primary)] tracking-tight">
            VIDHISANHITA <span className="text-[var(--accent-gold)]">Legal Drafting Studio</span>
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">विधिसंहिता विधिक प्रारूपण स्टूडियो — {txl('court pleadings, notices, agreements, government & tax applications in Hindi, English or bilingual.', 'न्यायालय अभिवचन, नोटिस, करार, सरकारी व कर आवेदन — हिंदी, अंग्रेज़ी या द्विभाषी।')}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button type="button" className={`${BTN_GOLD} py-3 px-5 text-sm`} onClick={() => go('assistant')}>
            <Sparkles className="w-4 h-4" /> {tx('AI Legal Drafting', 'AI लीगल ड्राफ्टिंग')}
          </button>
          <form
            className="relative flex-1"
            onSubmit={(e) => {
              e.preventDefault();
              setCategory('all');
              go('templates');
            }}
          >
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tx(`Search ${DRAFT_TEMPLATES.length} templates…`, `${DRAFT_TEMPLATES.length} टेम्पलेट खोजें…`)}
              className={`${INPUT_CLS} pl-9 py-3`}
              aria-label={tx('Search templates', 'टेम्पलेट खोजें')}
            />
          </form>
        </div>
        {query.trim() && (
          <div className="space-y-2">
            <p className="text-[11px] text-[var(--text-muted)]">
              {results.length} {tx('matching templates', 'मिलते टेम्पलेट')}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {results.slice(0, 10).map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => startTemplate(t)} className="px-2.5 py-1 rounded-full text-[11px] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-teal)] cursor-pointer">
                    {lang === 'hi' ? t.hi : t.en}
                  </button>
                </li>
              ))}
              {results.length > 10 && (
                <li>
                  <button type="button" onClick={() => go('templates')} className="px-2.5 py-1 rounded-full text-[11px] text-[var(--accent-teal)] cursor-pointer">
                    +{results.length - 10} {tx('more', 'और')}
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={BTN_CLS}
            onClick={() => {
              setLibFilter('all');
              go('library');
            }}
          >
            <FolderOpen className="w-4 h-4" /> {tx('My Documents', 'मेरे दस्तावेज़')} ({docs.length})
          </button>
          <button
            type="button"
            className={BTN_CLS}
            onClick={() => {
              setLibFilter('draft');
              go('library');
            }}
          >
            <Files className="w-4 h-4" /> {tx('Saved Drafts', 'सहेजे ड्राफ्ट')} ({drafts})
          </button>
          <button type="button" className={BTN_CLS} onClick={() => openVerify(docs[0]?.id)}>
            <ShieldCheck className="w-4 h-4" /> {tx('Document Verification', 'दस्तावेज़ सत्यापन')}
          </button>
          <button type="button" className={BTN_CLS} onClick={() => go('clauses')}>
            <BookMarked className="w-4 h-4" /> {tx('Clause Library', 'खंड पुस्तकालय')}
          </button>
          <button type="button" className={BTN_CLS} onClick={() => go('resources')}>
            <Stamp className="w-4 h-4" /> {tx('Stamp · Registration · Notary', 'स्टाम्प · पंजीकरण · नोटरी')}
          </button>
        </div>
      </header>

      <section aria-labelledby="cat-h" className="space-y-2">
        <h2 id="cat-h" className="text-sm font-bold text-[var(--text-primary)]">
          {tx('Template categories', 'टेम्पलेट श्रेणियाँ')} · {DRAFT_TEMPLATES.length} {tx('templates', 'टेम्पलेट')}
        </h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {DRAFT_CATEGORIES.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => {
                  setCategory(c.id);
                  setQuery('');
                  go('templates');
                }}
                className="glass-card w-full text-left rounded-2xl p-4 hover:border-[var(--accent-teal)] border border-transparent cursor-pointer transition-colors"
              >
                <span className="text-2xl" aria-hidden="true">
                  {c.icon}
                </span>
                <p className="text-sm font-bold text-[var(--text-primary)] mt-1">{lang === 'hi' ? c.hi : c.en}</p>
                {lang === 'bilingual' && <p className="text-[11px] text-[var(--text-muted)]">{c.hi}</p>}
                <p className="text-lg font-black font-mono-code text-[var(--accent-teal)] mt-1">{counts[c.id]}</p>
                <p className="text-[10px] text-[var(--text-muted)]">{tx('templates', 'टेम्पलेट')}</p>
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                setCategory('up');
                setQuery('');
                go('templates');
              }}
              className="glass-card w-full text-left rounded-2xl p-4 border border-[var(--accent-gold)]/40 hover:border-[var(--accent-gold)] cursor-pointer"
            >
              <Landmark className="w-6 h-6 text-[var(--accent-gold)]" />
              <p className="text-sm font-bold text-[var(--text-primary)] mt-1">{tx('Uttar Pradesh', 'उत्तर प्रदेश')}</p>
              <p className="text-lg font-black font-mono-code text-[var(--accent-gold)] mt-1">{upTemplates.length}</p>
              <p className="text-[10px] text-[var(--text-muted)]">{tx('State templates (UP first)', 'राज्य टेम्पलेट (पहले उ.प्र.)')}</p>
            </button>
          </li>
        </ul>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-3" aria-label="VidhiAI">
        <button type="button" onClick={() => onNavigate('ai-assistant')} className="glass-card rounded-2xl p-4 text-left cursor-pointer hover:border-[var(--accent-teal)] border border-transparent">
          <Bot className="w-5 h-5 text-sky-400" />
          <p className="text-sm font-bold text-[var(--text-primary)] mt-1">VidhiAI Research</p>
          <p className="text-[11px] text-[var(--text-secondary)]">{txl('Find the law: bare acts, sections, old ↔ new mapping.', 'विधि खोजें: मूल अधिनियम, धाराएँ, पुराने ↔ नए।')}</p>
        </button>
        <button type="button" onClick={() => go('assistant')} className="glass-card rounded-2xl p-4 text-left cursor-pointer hover:border-[var(--accent-gold)] border border-transparent">
          <FileSignature className="w-5 h-5 text-[var(--accent-gold)]" />
          <p className="text-sm font-bold text-[var(--text-primary)] mt-1">VidhiAI Draft</p>
          <p className="text-[11px] text-[var(--text-secondary)]">{txl('Facts → structured 7-part draft with verified provisions.', 'तथ्य → सत्यापित प्रावधानों सहित 7-भाग प्रारूप।')}</p>
        </button>
        <button type="button" onClick={() => openVerify(docs[0]?.id)} className="glass-card rounded-2xl p-4 text-left cursor-pointer hover:border-[var(--accent-teal)] border border-transparent">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <p className="text-sm font-bold text-[var(--text-primary)] mt-1">VidhiAI Review</p>
          <p className="text-[11px] text-[var(--text-secondary)]">{txl('Missing info, section check, dates, contradictions, filing checklist.', 'अनुपस्थित जानकारी, धारा जाँच, तिथियाँ, विरोधाभास, दाखिल सूची।')}</p>
        </button>
      </section>

      <section className="glass-card rounded-2xl p-4 space-y-2">
        <h2 className="text-sm font-bold text-[var(--text-primary)]">{tx('Uttar Pradesh quick drafts', 'उत्तर प्रदेश त्वरित प्रारूप')}</h2>
        <div className="flex flex-wrap gap-1.5">
          {upTemplates.map((t) => (
            <button key={t.id} type="button" onClick={() => startTemplate(t)} className="px-2.5 py-1 rounded-full text-[11px] border border-[var(--accent-gold)]/40 text-[var(--text-secondary)] hover:border-[var(--accent-gold)] cursor-pointer">
              {lang === 'hi' ? t.hi : t.en.replace(/^UP — /, '')}
            </button>
          ))}
        </div>
      </section>

      <GstBillingLink lang={lang} />

      <section className="glass-card rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">
            {tx('Other states', 'अन्य राज्य')} ({otherStateTemplates.length})
          </h2>
          <button
            type="button"
            onClick={() => {
              setCategory('states');
              setQuery('');
              go('templates');
            }}
            className="text-[11px] font-semibold text-[var(--accent-teal)] cursor-pointer"
          >
            {tx('View all →', 'सभी देखें →')}
          </button>
        </div>
        {DRAFT_STATES.filter((st) => st.code !== 'UP').map((st) => (
          <div key={st.code} className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-[var(--accent-gold)] w-28 shrink-0">{lang === 'hi' ? st.hi : st.en}</span>
            {otherStateTemplates
              .filter((t) => t.state === st.code)
              .map((t) => (
                <button key={t.id} type="button" onClick={() => startTemplate(t)} className="px-2.5 py-1 rounded-full text-[11px] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] cursor-pointer">
                  {lang === 'hi' ? t.hi : t.en}
                </button>
              ))}
          </div>
        ))}
        <p className="text-[10px] text-[var(--text-muted)]">
          {txl('Official portal linked on each template. Forms, fees and procedure change — check the current rules on the portal before filing.', 'हर टेम्पलेट पर आधिकारिक पोर्टल दिया है। प्रपत्र, शुल्क व प्रक्रिया बदलती रहती है — दाखिल करने से पहले पोर्टल पर वर्तमान नियम देखें।')}
        </p>
      </section>

      {docs.length > 0 && (
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-[var(--text-primary)]">{tx('Recent documents', 'हाल के दस्तावेज़')}</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {docs.slice(0, 4).map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(d.id);
                    go('editor');
                  }}
                  className="glass-card w-full text-left rounded-2xl p-3 cursor-pointer hover:border-[var(--accent-teal)] border border-transparent"
                >
                  <p className="text-xs font-bold text-[var(--text-primary)] line-clamp-2">{d.title}</p>
                  <p className="text-[10px] text-[var(--text-muted)] mt-1">{formatWhen(d.updatedAt, lang)}</p>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-muted)]">
        <span>{tx('Need the earlier quick generator (RTI, Cheque 138, Cyber 1930…)?', 'पुराना त्वरित जनरेटर (RTI, चेक 138, साइबर 1930…) चाहिए?')}</span>
        <button type="button" className={BTN_CLS} onClick={() => onNavigate('drafts')}>
          {tx('Open classic quick drafts', 'क्लासिक त्वरित प्रारूप खोलें')}
        </button>
      </section>

      <p className="rounded-2xl p-3 bg-amber-500/10 border border-amber-500/30 text-[11px] text-[var(--text-secondary)]">⚠️ {draftDisclaimer(lang === 'hi' ? 'hi' : 'en')}</p>
    </div>
  );
};

export default DraftStudioView;

/** Cross-link to the sister GST billing app (primary Vercel + GitHub Pages mirror). */
function GstBillingLink({ lang, compact = false }: { lang: LanguageMode; compact?: boolean }) {
  const app = BHARAT_GST_BILLING;
  const hi = lang === 'hi';
  return (
    <section aria-label={app.en} className={`glass-card rounded-2xl ${compact ? 'p-3' : 'p-4'} border border-[var(--accent-teal)]/30 flex flex-col sm:flex-row sm:items-center gap-3`}>
      <ReceiptText className="w-6 h-6 text-[var(--accent-teal)] shrink-0" aria-hidden="true" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-[var(--text-primary)]">
          {hi ? app.hi : app.en}
          {lang === 'bilingual' && <span className="ml-1 text-[11px] font-semibold text-[var(--text-muted)]">· {app.hi}</span>}
        </p>
        <p className="text-[11px] text-[var(--text-secondary)]">{hi ? app.descHi : app.descEn}</p>
      </div>
      <div className="flex flex-wrap gap-1.5 shrink-0">
        <a href={app.primaryUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] hover:opacity-90">
          {hi ? 'बिलिंग खोलें' : 'Open Billing'} <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
        <a href={app.mirrorUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-teal)]">
          {hi ? 'GitHub मिरर' : 'GitHub mirror'} <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
