import React, { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Bug,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  ExternalLink,
  FileEdit,
  Filter,
  Gavel,
  Lightbulb,
  Printer,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ALL_PROVISIONS,
  ALL_STATUTES,
  STATUTE_BY_ID,
  STATUTE_VERIFICATION,
  buildErrorReportUrl,
} from '../data';
import {
  BareActUnit,
  LanguageMode,
  LawLevel,
  ProvisionImportance,
  StatuteId,
} from '../types/legal';
import { useSpeechAloud } from '../utils/browserSpeech';
import { loadAllBareActs, searchBareActsSync } from '../utils/lawSearch';
import { isAllowedExternalUrl } from '../utils/pdfAdoptedHelpers';
import { exportAsPrintablePdf } from '../utils/printExport';
import { buildShareableUrl } from '../utils/router';

interface StatuteReaderViewProps {
  lang: LanguageMode;
  selectedStatute: StatuteId | 'all';
  onSelectStatute: (statute: StatuteId | 'all') => void;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  studiedIds: string[];
  onToggleStudied: (id: string) => void;
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
  highlightedProvisionId?: string | null;
}

export const StatuteReaderView: React.FC<StatuteReaderViewProps> = ({
  lang,
  selectedStatute,
  onSelectStatute,
  bookmarks,
  onToggleBookmark,
  studiedIds,
  onToggleStudied,
  notes,
  onSaveNote,
  highlightedProvisionId,
}) => {
  const [query, setQuery] = useState('');
  const [levelFilter, setLevelFilter] = useState<LawLevel | 'all'>('all');
  const [importanceFilter, setImportanceFilter] = useState<ProvisionImportance | 'all'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [openNoteIds, setOpenNoteIds] = useState<Record<string, boolean>>({});
  const [bareArchiveOpen, setBareArchiveOpen] = useState(false);
  const [bareActPool, setBareActPool] = useState<BareActUnit[]>([]);
  const [bareActCodeFilter, setBareActCodeFilter] = useState<BareActUnit['actCode'] | 'ALL'>('ALL');
  const [expandedBareId, setExpandedBareId] = useState<string | null>(null);
  const speech = useSpeechAloud();

  useEffect(() => {
    if ((bareArchiveOpen || query.trim().length > 0) && bareActPool.length === 0) {
      loadAllBareActs().then(setBareActPool).catch(() => {});
    }
  }, [bareArchiveOpen, bareActPool.length, query]);

  const filteredBareUnits = useMemo(() => {
    if (bareActPool.length === 0) return [];
    return searchBareActsSync(bareActPool, query, {
      actFilter: bareActCodeFilter,
      limit: 60,
    });
  }, [bareActCodeFilter, bareActPool, query]);

  const activeStatuteMeta =
    selectedStatute !== 'all' ? STATUTE_BY_ID[selectedStatute] : null;

  const visibleStatutes = useMemo(() => {
    if (levelFilter === 'all') return ALL_STATUTES;
    return ALL_STATUTES.filter((s) => (s.level || 2) === levelFilter);
  }, [levelFilter]);

  const filteredProvisions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_PROVISIONS.filter((p) => {
      if (selectedStatute !== 'all' && p.statuteId !== selectedStatute) return false;
      if (
        selectedStatute === 'all' &&
        levelFilter !== 'all' &&
        (STATUTE_BY_ID[p.statuteId].level || 2) !== levelFilter
      ) {
        return false;
      }
      if (importanceFilter !== 'all' && p.importance !== importanceFilter) return false;
      if (!q) return true;
      const haystack = [
        p.sectionLabel,
        p.hindiSectionLabel || '',
        p.numberKey,
        p.title,
        p.hindiTitle || '',
        p.chapter,
        p.formerProvision || '',
        p.statutoryText,
        p.hindiText || '',
        ...(p.simplifiedPoints || []),
        ...(p.hindiPoints || []),
        p.landmarkCase?.name || '',
        ...p.tags,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedStatute, levelFilter, importanceFilter, query]);

  const handleCopyCitation = (id: string, textToCopy: string) => {
    navigator.clipboard?.writeText(textToCopy);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <div className="space-y-5 pb-16">
      {/* 4-Level Hierarchy Filter Pills — Smooth horizontal scroll on mobile */}
      <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', en: 'All 4 Levels (21)', hi: 'सभी 4 स्तर (21)' },
            { id: 1, en: 'Level 1: Constitution & Fundamental', hi: 'स्तर 1: संविधान व मूल कानून' },
            { id: 2, en: 'Level 2: Criminal, Civil & Commercial', hi: 'स्तर 2: आपराधिक व व्यापार' },
            { id: 3, en: 'Level 3: Departmental (Rail/RTO/Bank...)', hi: 'स्तर 3: विभागीय कानून' },
            { id: 4, en: 'Level 4: Citizen, Cyber, Health & Labour', hi: 'स्तर 4: नागरिक व सेवाएँ' },
          ] as const
        ).map((lv) => (
          <button
            key={String(lv.id)}
            type="button"
            onClick={() => {
              setLevelFilter(lv.id);
              onSelectStatute('all');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition cursor-pointer ${
              levelFilter === lv.id
                ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] border-transparent'
                : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            {lang === 'hi' ? lv.hi : lv.en}
          </button>
        ))}
      </div>

      {/* Horizontal Statute / Subject Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        <button
          type="button"
          onClick={() => onSelectStatute('all')}
          className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
            selectedStatute === 'all'
              ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-sm'
              : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          {lang === 'hi'
            ? `सभी कानून (${filteredProvisions.length})`
            : `All Shown (${filteredProvisions.length})`}
        </button>

        {visibleStatutes.map((st) => {
          const active = selectedStatute === st.id;
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => onSelectStatute(st.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                active
                  ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-sm'
                  : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang === 'hi'
                ? st.hindiShortName || st.hindiTitle
                : lang === 'en'
                ? st.shortName
                : `${st.shortName} · ${st.hindiShortName || ''}`}
            </button>
          );
        })}
      </div>

      {/* Gazette Header Banner for Selected Statute */}
      {activeStatuteMeta ? (
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code text-[var(--accent-gold)]">
            <span>{activeStatuteMeta.actNumber}</span>
            <span>
              Enacted: {activeStatuteMeta.enactedDate} · Enforced: {activeStatuteMeta.enforcedDate}
            </span>
          </div>

          <div>
            {lang !== 'hi' && (
              <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
                {activeStatuteMeta.title}
              </h1>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <h2
                className={`font-hindi font-bold ${
                  lang === 'hi'
                    ? 'text-2xl sm:text-3xl text-[var(--text-primary)]'
                    : 'text-base sm:text-lg text-[var(--accent-teal)] mt-1'
                }`}
              >
                {activeStatuteMeta.hindiTitle}
              </h2>
            )}
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {lang === 'hi' && activeStatuteMeta.hindiOverview
              ? activeStatuteMeta.hindiOverview
              : lang === 'bilingual' && activeStatuteMeta.hindiOverview
              ? `${activeStatuteMeta.overview} — ${activeStatuteMeta.hindiOverview}`
              : activeStatuteMeta.overview}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-mono-code text-[var(--text-muted)]">
            <div className="flex flex-wrap gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold">
                Level {activeStatuteMeta.level || 2} · {activeStatuteMeta.instrumentCategory || 'Central Act'}
              </span>
              {activeStatuteMeta.legislativeStatus && (
                <span className="px-2.5 py-1 rounded-lg bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-bold">
                  {activeStatuteMeta.legislativeStatus}
                </span>
              )}
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                {activeStatuteMeta.totalUnitsLabel}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                {activeStatuteMeta.chaptersLabel}
              </span>
              {STATUTE_VERIFICATION[activeStatuteMeta.id] && (
                <a
                  href={STATUTE_VERIFICATION[activeStatuteMeta.id].officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:underline font-semibold"
                >
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {STATUTE_VERIFICATION[activeStatuteMeta.id].officialPortalName} · Verified{' '}
                    {STATUTE_VERIFICATION[activeStatuteMeta.id].lastVerified}
                  </span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={buildErrorReportUrl(activeStatuteMeta.title, activeStatuteMeta.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-gold)] text-xs font-semibold"
              >
                <Bug className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Report Error</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  exportAsPrintablePdf(
                    `${activeStatuteMeta.title} (${activeStatuteMeta.hindiTitle})`,
                    `${activeStatuteMeta.actNumber} · ${activeStatuteMeta.enforcedDate}`,
                    filteredProvisions.map((fp) => ({
                      heading: `${fp.sectionLabel} — ${fp.title} (${fp.hindiTitle || ''})`,
                      badge: fp.formerProvision || fp.chapter,
                      paragraphs: [
                        fp.statutoryText,
                        ...(fp.hindiText ? [fp.hindiText] : []),
                        ...fp.simplifiedPoints,
                      ],
                    }))
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export Statute PDF</span>
              </button>
            </div>
          </div>

          {activeStatuteMeta.repealedNote && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-300 font-hindi">
              <strong>Old Law / Repeal &amp; Amendment Status:</strong> {activeStatuteMeta.repealedNote}
            </div>
          )}
        </div>
      ) : (
        <div className="glass-card rounded-2xl p-6">
          <h1 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            {lang === 'hi'
              ? 'संपूर्ण भारतीय विधि, अनुच्छेद एवं धारा निर्देशिका'
              : lang === 'en'
              ? 'Unified Directory of Indian Laws, Articles & Statutory Sections'
              : 'Unified Indian Laws & Bare Acts Directory · संपूर्ण धारा एवं अनुच्छेद संकलन'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1.5">
            {lang === 'hi'
              ? 'भारतीय संविधान, BNSS 2023, BNS 2023, BSA 2023, भारतीय संविदा अधिनियम 1872, माल विक्रय अधिनियम 1930 तथा प्रमुख वाणिज्यिक व नागरिक अधिनियम।'
              : 'Browse and filter across Constitution of India, BNSS/BNS/BSA 2023, Indian Contract Act 1872, Sale of Goods Act 1930, Partnership, Companies, NI Act, Consumer, RTI & Cyber Laws.'}
          </p>
        </div>
      )}

      {/* Search & Importance Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--accent-teal)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            aria-label="Filter statutory sections, bare acts, and case laws"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'धारा संख्या, मूल बेयर एक्ट (420, 302, 138, 243) या केस लॉ खोजें...'
                : 'Filter Curated Cards + 2,396 Bare Act JSON Sections (e.g., 173, 420, 138, 243)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-sm text-[var(--text-primary)]"
          />
        </div>

        <button
          type="button"
          onClick={() => setBareArchiveOpen((v) => !v)}
          className={`inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer shrink-0 ${
            bareArchiveOpen
              ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
              : 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--border-strong)]'
          }`}
        >
          <Database className="w-3.5 h-3.5" />
          <span>
            {bareArchiveOpen
              ? 'Hide 2,396 Bare-Act JSON Archive'
              : 'Browse 2,396 Full Bare-Act JSON Secs'}
          </span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          <Filter className="w-4 h-4 text-[var(--text-muted)] shrink-0 mr-1" />
          {(
            [
              { id: 'all', en: 'All', hi: 'सभी' },
              { id: 'landmark', en: 'Landmark', hi: 'ऐतिहासिक' },
              { id: 'reform-2023', en: '2023 Reforms', hi: '2023 नए सुधार' },
              { id: 'core', en: 'Core Exam', hi: 'परीक्षा विशेष' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setImportanceFilter(f.id)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                importanceFilter === f.id
                  ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
                  : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
              }`}
            >
              {lang === 'hi' ? f.hi : lang === 'en' ? f.en : `${f.en} · ${f.hi}`}
            </button>
          ))}
        </div>
      </div>

      {/* Full Bare-Act JSON Archive Panel (2,396 Verbatim Sections across 8 Core Bare Acts) */}
      {(bareArchiveOpen || (query.trim().length > 0 && filteredProvisions.length === 0)) && (
        <div className="glass-card rounded-2xl p-4 sm:p-5 space-y-4 border border-[var(--border-strong)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-legal-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                Open-Source Verbatim Bare-Act JSON Archive ({bareActPool.length || 2396} Sections &amp; Articles)
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Complete text of COI (465 Articles), IPC (575), CrPC (525), IEA (184), CPC (171), Motor Vehicles Act (256), NI Act (156) &amp; Divorce Act — with 2023 BNS/BNSS/BSA cross-links.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'COI', 'IPC', 'CRPC', 'IEA', 'CPC', 'MVA', 'NIA', 'IDA'] as const).map(
                (code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setBareActCodeFilter(code)}
                    className={`font-mono-code text-[11px] px-2.5 py-1 rounded-lg border cursor-pointer transition ${
                      bareActCodeFilter === code
                        ? 'bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] font-bold border-transparent'
                        : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {code}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
            {filteredBareUnits.map((unit) => {
              const open = expandedBareId === unit.id;
              return (
                <div
                  key={unit.id}
                  className="rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedBareId(open ? null : unit.id)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover:bg-[var(--bg-card-hover)] cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                          {unit.label}
                        </span>
                        {unit.replacement && (
                          <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-amber-500/15 text-[var(--accent-gold)]">
                            → {unit.replacement.split('(')[0].trim()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                        {unit.title}
                      </p>
                    </div>
                    {open ? (
                      <ChevronUp className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}
                  </button>
                  {open && (
                    <div className="px-4 pb-4 pt-2 border-t border-[var(--border-subtle)] space-y-2 bg-[var(--bg-primary)]/60">
                      {unit.replacement && (
                        <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-xs text-[var(--accent-gold)]">
                          <strong>2023 Sanhita Cross-Reference:</strong> {unit.replacement}
                        </div>
                      )}
                      <p className="whitespace-pre-wrap text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                        {unit.text}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="text-xs text-[var(--text-muted)] font-mono-code">
        Showing {filteredProvisions.length} statutory provision blocks
      </div>

      {/* Provision Cards List */}
      <div className="space-y-5">
        {filteredProvisions.map((prov) => {
          const stMeta = STATUTE_BY_ID[prov.statuteId];
          const isBookmarked = bookmarks.includes(prov.id);
          const isStudied = studiedIds.includes(prov.id);
          const noteText = notes[prov.id] || '';
          const noteOpen = openNoteIds[prov.id] || Boolean(noteText);
          const isHighlighted = highlightedProvisionId === prov.id;

          return (
            <article
              key={prov.id}
              id={prov.id}
              className={`glass-card rounded-2xl p-5 sm:p-6 space-y-4 transition ${
                isHighlighted ? 'ring-2 ring-[var(--accent-teal)]' : ''
              }`}
            >
              {/* Top Meta Badges */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border border-[var(--border-strong)]">
                    {lang === 'hi' && prov.hindiSectionLabel
                      ? prov.hindiSectionLabel
                      : lang === 'bilingual' && prov.hindiSectionLabel
                      ? `${prov.sectionLabel} · ${prov.hindiSectionLabel}`
                      : prov.sectionLabel}
                  </span>

                  <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[var(--bg-input)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {lang === 'hi' ? stMeta.hindiShortName || stMeta.shortName : stMeta.shortName}
                  </span>

                  {prov.formerProvision && (
                    <span className="font-mono-code text-[11px] px-2.5 py-1 rounded-lg bg-amber-500/12 text-amber-400 border border-amber-500/25">
                      Formerly: {prov.formerProvision}
                    </span>
                  )}

                  {prov.importance === 'reform-2023' && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-400">
                      <Sparkles className="w-3 h-3" /> 2023 Reform
                    </span>
                  )}
                </div>

                {/* Chapter Label */}
                <span className="text-xs text-[var(--text-muted)]">
                  {lang === 'hi' && prov.hindiChapter ? prov.hindiChapter : prov.chapter}
                </span>
              </div>

              {/* Provision Title */}
              <div>
                {lang !== 'hi' && (
                  <h3 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                    {prov.title}
                  </h3>
                )}
                {(lang === 'hi' || lang === 'bilingual') && prov.hindiTitle && (
                  <p
                    className={`font-hindi font-bold ${
                      lang === 'hi'
                        ? 'text-xl text-[var(--text-primary)]'
                        : 'text-base text-[var(--accent-gold)] mt-1'
                    }`}
                  >
                    {prov.hindiTitle}
                  </p>
                )}
              </div>

              {/* Statutory Text Block(s) */}
              <div
                className={`grid gap-4 ${
                  lang === 'bilingual' && prov.hindiText ? 'lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {lang !== 'hi' && (
                  <div className="p-4 rounded-xl bg-[var(--bg-input)] border-l-4 border-[var(--accent-teal)] space-y-1.5">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-teal)]">
                      Statutory Provision &amp; Legal Rule (English)
                    </div>
                    <p className="text-sm text-[var(--text-primary)] leading-relaxed">
                      {prov.statutoryText}
                    </p>
                  </div>
                )}

                {(lang === 'hi' || lang === 'bilingual') && prov.hindiText && (
                  <div className="p-4 rounded-xl bg-[var(--bg-input)] border-l-4 border-[var(--accent-gold)] space-y-1.5">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-gold)]">
                      विधिक उपबंध एवं सार (हिंदी)
                    </div>
                    <p className="text-sm font-hindi text-[var(--text-primary)] leading-relaxed">
                      {prov.hindiText}
                    </p>
                  </div>
                )}
              </div>

              {/* Simplified Key Essentials */}
              <div
                className={`grid gap-4 ${
                  lang === 'bilingual' && prov.hindiPoints?.length ? 'lg:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {lang !== 'hi' && prov.simplifiedPoints.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Key Essentials &amp; Exam Notes
                    </h4>
                    <ul className="space-y-1.5">
                      {prov.simplifiedPoints.map((pt, idx) => (
                        <li
                          key={idx}
                          className="text-xs sm:text-sm text-[var(--text-secondary)] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-teal)] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {(lang === 'hi' || lang === 'bilingual') &&
                  prov.hindiPoints &&
                  prov.hindiPoints.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        प्रमुख बिंदु एवं सरल व्याख्या
                      </h4>
                      <ul className="space-y-1.5">
                        {prov.hindiPoints.map((pt, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm font-hindi text-[var(--text-secondary)] flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-gold)] mt-2 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>

              {/* Statutory Illustration (if available) */}
              {(prov.illustration || prov.hindiIllustration) && (
                <div className="p-3.5 rounded-xl bg-emerald-500/8 border border-emerald-500/25 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
                    <Lightbulb className="w-4 h-4" />
                    <span>
                      {lang === 'hi'
                        ? 'सांविधिक दृष्टांत / उदाहरण'
                        : lang === 'en'
                        ? 'Statutory Illustration'
                        : 'Statutory Illustration · दृष्टांत'}
                    </span>
                  </div>
                  {lang !== 'hi' && prov.illustration && (
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {prov.illustration}
                    </p>
                  )}
                  {(lang === 'hi' || lang === 'bilingual') && prov.hindiIllustration && (
                    <p className="text-xs sm:text-sm font-hindi text-[var(--text-secondary)] leading-relaxed">
                      {prov.hindiIllustration}
                    </p>
                  )}
                </div>
              )}

              {/* Landmark Case Law Box (if available) */}
              {prov.landmarkCase && (
                <div className="p-3.5 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/25 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-gold)]">
                      <Gavel className="w-3.5 h-3.5" />
                      <span>{prov.landmarkCase.name}</span>
                    </span>
                    <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
                      {prov.landmarkCase.citation}
                    </span>
                  </div>
                  {lang !== 'hi' && (
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {prov.landmarkCase.principle}
                    </p>
                  )}
                  {(lang === 'hi' || lang === 'bilingual') && prov.landmarkCase.hindiPrinciple && (
                    <p className="text-xs sm:text-sm font-hindi text-[var(--text-secondary)] leading-relaxed">
                      {prov.landmarkCase.hindiPrinciple}
                    </p>
                  )}
                </div>
              )}

              {/* Action Bar + Personal Note Editor */}
              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleStudied(prov.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                      isStudied
                        ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35'
                        : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {isStudied
                        ? lang === 'hi'
                          ? 'पढ़ लिया ✓'
                          : 'Studied ✓'
                        : lang === 'hi'
                        ? 'पूर्ण चिह्नित करें'
                        : 'Mark Studied'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(prov.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer border ${
                      isBookmarked
                        ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/40'
                        : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>
                      {isBookmarked
                        ? lang === 'hi'
                          ? 'बुकमार्क किया गया'
                          : 'Bookmarked'
                        : lang === 'hi'
                        ? 'सेव करें'
                        : 'Bookmark'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenNoteIds((prev) => ({ ...prev, [prov.id]: !noteOpen }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-input)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] transition cursor-pointer"
                  >
                    <FileEdit className="w-3.5 h-3.5" />
                    <span>{lang === 'hi' ? 'निजी नोट' : 'Add Note'}</span>
                  </button>

                  {speech.supported && (
                    <button
                      type="button"
                      onClick={() =>
                        speech.speak(
                          prov.id,
                          lang === 'hi' && prov.hindiText
                            ? `${prov.sectionLabel}. ${prov.hindiTitle || prov.title}. ${prov.hindiText}. ${(prov.hindiPoints || []).join('. ')}`
                            : `${prov.sectionLabel}. ${prov.title}. ${prov.statutoryText}. ${prov.simplifiedPoints.join('. ')}`,
                          lang === 'hi' && prov.hindiText ? 'hi' : 'en'
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-input)] text-[var(--accent-gold)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)] transition cursor-pointer"
                    >
                      {speech.speakingId === prov.id ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'रोकें' : 'Stop'}</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{lang === 'hi' ? 'हिंदी में सुनें' : 'Listen'}</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyCitation(
                        prov.id,
                        `${prov.sectionLabel}, ${stMeta.title} — ${prov.title}\n${buildShareableUrl(
                          'reader',
                          prov.statuteId,
                          prov.id
                        )}`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-input)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-[var(--text-primary)] transition cursor-pointer"
                  >
                    {copiedId === prov.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-400">Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{lang === 'hi' ? 'लिंक व उद्धरण कॉपी' : 'Copy Link & Cite'}</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `${prov.sectionLabel} (${stMeta.shortName}): ${prov.title} — ${buildShareableUrl(
                        'reader',
                        prov.statuteId,
                        prov.id
                      )}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Share ${prov.sectionLabel} on WhatsApp`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-input)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:text-emerald-400 transition"
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>

                  {STATUTE_VERIFICATION[prov.statuteId] &&
                    isAllowedExternalUrl(STATUTE_VERIFICATION[prov.statuteId].officialUrl) && (
                    <a
                      href={STATUTE_VERIFICATION[prov.statuteId].officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono-code bg-[var(--bg-input)] text-[var(--accent-teal)] border border-[var(--border-subtle)] hover:underline"
                    >
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      <span>India Code ({STATUTE_VERIFICATION[prov.statuteId].lastVerified})</span>
                    </a>
                  )}

                  <a
                    href={buildErrorReportUrl(`${prov.sectionLabel} — ${prov.title}`, prov.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] bg-[var(--bg-input)] text-[var(--text-muted)] hover:text-[var(--accent-gold)] border border-[var(--border-subtle)]"
                  >
                    <Bug className="w-3 h-3" aria-hidden="true" />
                    <span>{lang === 'hi' ? 'त्रुटि बताएँ' : 'Report Error'}</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {prov.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono-code px-2 py-0.5 rounded bg-[var(--bg-input)] text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Personal Study Note Box */}
              {noteOpen && (
                <div className="pt-2">
                  <textarea
                    rows={2}
                    value={noteText}
                    onChange={(e) => onSaveNote(prov.id, e.target.value)}
                    placeholder={
                      lang === 'hi'
                        ? 'इस धारा पर अपने रिवीजन नोट्स यहाँ लिखें (यह स्वतः ब्राउज़र में सुरक्षित रहेगा)...'
                        : 'Write your personal exam / case note for this section (auto-saved locally)...'
                    }
                    className="w-full p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              )}
            </article>
          );
        })}

        {filteredProvisions.length === 0 && (
          <div className="glass-card rounded-2xl p-10 text-center space-y-2">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              {lang === 'hi' ? 'कोई मिलान धारा नहीं मिली' : 'No matching provisions found'}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {lang === 'hi'
                ? 'कृपया खोज शब्द बदलें या "सभी कानून" फ़िल्टर चुनें।'
                : 'Try clearing the search box or switching the Statute filter to "All Laws".'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
