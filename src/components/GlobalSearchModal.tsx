import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  Copy,
  ExternalLink,
  FileSignature,
  Gavel,
  Globe2,
  Loader2,
  History,
  Mic,
  MicOff,
  ScrollText,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ALL_CRIMINAL_MAPPINGS,
  ALL_PROVISIONS,
  LANDMARK_CASES,
  LEGAL_DICTIONARY,
  LEGAL_MAXIMS,
  STATUTE_BY_ID,
} from '../data';
import {
  AppView,
  BareActUnit,
  DraftTemplateId,
  LanguageMode,
  StatuteId,
} from '../types/legal';
import {
  filterQuickActions,
  loadAllBareActs,
  QuickActionItem,
  searchBareActsSync,
} from '../utils/lawSearch';
import { useSpeechAloud, useVoiceDictation } from '../utils/browserSpeech';
import { normalizeSearchQuery } from '../utils/pdfAdoptedHelpers';
import {
  clearRecentSearches,
  loadRecentSearches,
  POPULAR_SEARCHES,
  recordRecentSearch,
  removeRecentSearch,
} from '../utils/recentSearches';
import { ONLINE_SEARCH_ENABLED } from '../lib/featureFlags';
import { ONLINE_KIND_LABELS, OnlineSearchHit, searchOnline } from '../utils/onlineSearch';

interface GlobalSearchModalProps {
  open: boolean;
  lang: LanguageMode;
  onClose: () => void;
  onJumpToProvision: (statuteId: StatuteId, provisionId: string) => void;
  onNavigate: (view: AppView, statute?: StatuteId | 'all', draftTemplate?: DraftTemplateId) => void;
  /** Optional query to pre-fill (e.g. from dashboard recent / popular chips). */
  initialQuery?: string;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  lang,
  onClose,
  onJumpToProvision,
  onNavigate,
  initialQuery = '',
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [recent, setRecent] = useState<string[]>(() => loadRecentSearches());
  const [bareActs, setBareActs] = useState<BareActUnit[]>([]);
  const [selectedBareUnit, setSelectedBareUnit] = useState<BareActUnit | null>(null);
  const [copiedBare, setCopiedBare] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const speech = useSpeechAloud();
  const voiceMic = useVoiceDictation(lang === 'hi' ? 'hi' : 'en', (spokenText) => {
    setQuery(normalizeSearchQuery(spokenText));
    setSelectedBareUnit(null);
  });

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setRecent(loadRecentSearches());
      setTimeout(() => inputRef.current?.focus(), 40);
      loadAllBareActs().then(setBareActs).catch(() => {});
    } else {
      setQuery('');
      setSelectedBareUnit(null);
    }
  }, [open, initialQuery]);

  // Full-screen overlay on phones: stop the page behind from scrolling.
  useEffect(() => {
    if (!open || typeof document === 'undefined') return;
    const root = document.documentElement;
    root.classList.add('overlay-open');
    return () => root.classList.remove('overlay-open');
  }, [open]);

  // Online index (Supabase full-text): debounced, cancellable, silent on failure.
  const [onlineHits, setOnlineHits] = useState<OnlineSearchHit[]>([]);
  const [onlineLoading, setOnlineLoading] = useState(false);
  useEffect(() => {
    const q = query.trim();
    if (!ONLINE_SEARCH_ENABLED || !open || q.length < 2) {
      setOnlineHits([]);
      setOnlineLoading(false);
      return;
    }
    const ctrl = new AbortController();
    setOnlineLoading(true);
    const timer = setTimeout(() => {
      searchOnline(q, { signal: ctrl.signal, max: 12 })
        .then((hits) => {
          if (!ctrl.signal.aborted) setOnlineHits(hits);
        })
        .finally(() => {
          if (!ctrl.signal.aborted) setOnlineLoading(false);
        });
    }, 350);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [open, query]);

  const openOnlineHit = (hit: OnlineSearchHit) => {
    if (window.location.hash !== hit.route) window.location.hash = hit.route;
    onClose();
  };

  // Remember a query once the user pauses typing (local only, never uploaded).
  useEffect(() => {
    const q = query.trim();
    if (!open || q.length < 3) return;
    const timer = setTimeout(() => setRecent(recordRecentSearch(q)), 1200);
    return () => clearTimeout(timer);
  }, [open, query]);

  const handleQuickAction = (item: QuickActionItem) => {
    if (item.targetView === 'reader' && item.targetStatute && item.targetProvisionId) {
      onJumpToProvision(item.targetStatute, item.targetProvisionId);
    } else {
      onNavigate(item.targetView, item.targetStatute, item.targetDraft);
    }
    onClose();
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const quickActions = filterQuickActions(q).slice(0, q ? 4 : 5);

    if (!q) {
      return {
        quickActions,
        provisions: ALL_PROVISIONS.slice(0, 4),
        bareUnits: [] as BareActUnit[],
        mappings: ALL_CRIMINAL_MAPPINGS.slice(0, 3),
        cases: LANDMARK_CASES.slice(0, 2),
        maxims: LEGAL_MAXIMS.slice(0, 2),
        dictionary: LEGAL_DICTIONARY.slice(0, 2),
      };
    }

    return {
      quickActions,
      provisions: ALL_PROVISIONS.filter((p) =>
        [
          p.sectionLabel,
          p.hindiSectionLabel || '',
          p.title,
          p.hindiTitle || '',
          p.formerProvision || '',
          p.statutoryText,
          p.hindiText || '',
          ...p.tags,
        ]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 6),
      bareUnits: bareActs.length > 0 ? searchBareActsSync(bareActs, q, { limit: 10 }) : [],
      mappings: ALL_CRIMINAL_MAPPINGS.filter((m) =>
        [m.oldSection, m.newSection, m.topic, m.hindiTopic || '', m.summaryOfChange]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 4),
      cases: LANDMARK_CASES.filter((c) =>
        [c.name, c.subjectTag, c.linkedProvision, c.held].join(' ').toLowerCase().includes(q)
      ).slice(0, 3),
      maxims: LEGAL_MAXIMS.filter((m) =>
        [m.latin, m.literalMeaning, m.hindiMeaning].join(' ').toLowerCase().includes(q)
      ).slice(0, 3),
      dictionary: LEGAL_DICTIONARY.filter((d) =>
        [d.term, d.hindiTerm, d.definition, d.linkedSection]
          .join(' ')
          .toLowerCase()
          .includes(q)
      ).slice(0, 3),
    };
  }, [bareActs, query]);

  if (!open) return null;

  const totalMatches =
    results.quickActions.length +
    results.provisions.length +
    results.bareUnits.length +
    results.mappings.length +
    results.cases.length +
    results.maxims.length +
    results.dictionary.length +
    onlineHits.length;

  return (
    <div className="fixed inset-0 z-50 flex items-stretch sm:items-start justify-center sm:pt-16 sm:px-4">
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Universal Legal Search across 2,396 Bare Act Sections & Citizen Tools"
        className="overlay-in relative z-10 flex flex-col w-full h-[100dvh] sm:h-auto sm:max-w-2xl rounded-none sm:rounded-2xl bg-[var(--bg-secondary)] sm:border border-[var(--border-strong)] shadow-2xl overflow-hidden"
      >
        {/* Search Input */}
        <div className="shrink-0 flex items-center gap-3 px-4 py-3.5 pt-[max(0.875rem,env(safe-area-inset-top))] sm:pt-3.5 border-b border-[var(--border-subtle)]">
          <Search className="w-5 h-5 text-[var(--accent-teal)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            aria-label="Search sections, articles, drafts, or legal problems"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedBareUnit(null);
            }}
            placeholder={
              lang === 'hi'
                ? 'धारा नंबर (420, 302, 138, अनुच्छेद 21, MVA 185), RTI, साइबर 1930 खोजें...'
                : 'Search 2,396 Bare Act Sections (420, 302, 138, Art 21, MVA 185), RTI, 1930...'
            }
            className="flex-1 min-w-0 bg-transparent text-base text-[var(--text-primary)] focus:outline-none focus-visible:outline-none"
          />
          {voiceMic.supported && (
            <button
              type="button"
              onClick={voiceMic.toggleListening}
              aria-label={voiceMic.listening ? 'Stop voice search' : 'Speak legal query'}
              title={voiceMic.listening ? 'Listening...' : 'Voice Search (EN / हिंदी)'}
              className={`p-1.5 rounded-lg border transition cursor-pointer ${
                voiceMic.listening
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 animate-pulse'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-teal)]'
              }`}
            >
              {voiceMic.listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
          )}
          <span className="hidden sm:inline-block font-mono-code text-[10px] px-2 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]">
            {bareActs.length > 0 ? '2,396 JSON Secs Ready' : 'Loading JSON...'}
          </span>
          <button
            type="button"
            aria-label="Close search modal"
            onClick={onClose}
            className="p-2.5 sm:p-1.5 -mr-1.5 sm:mr-0 rounded-xl sm:rounded-lg text-[var(--text-secondary)] sm:text-[var(--text-muted)] hover:text-[var(--text-primary)] bg-[var(--bg-input)] sm:bg-transparent border border-[var(--border-subtle)] sm:border-0 cursor-pointer"
          >
            <X className="w-5 h-5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Inline Bare-Act Verbatim Reader Drawer */}
        {selectedBareUnit ? (
          <div className="flex-1 min-h-0 sm:flex-none sm:max-h-[70vh] overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedBareUnit(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Search Results</span>
              </button>
              <div className="flex items-center gap-2">
                {speech.supported && (
                  <button
                    type="button"
                    onClick={() =>
                      speech.speak(
                        selectedBareUnit.id,
                        `${selectedBareUnit.label}. ${selectedBareUnit.title}. ${selectedBareUnit.text}`,
                        'en'
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--accent-gold)] cursor-pointer"
                  >
                    {speech.speakingId === selectedBareUnit.id ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>Listen</span>
                      </>
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      .writeText(
                        `${selectedBareUnit.label} — ${selectedBareUnit.title}\n\n${selectedBareUnit.text}`
                      )
                      .catch(() => {});
                    setCopiedBare(true);
                    setTimeout(() => setCopiedBare(false), 1800);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                  <span>{copiedBare ? 'Copied!' : 'Copy Bare Text'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('reader', selectedBareUnit.statuteId);
                    onClose();
                  }}
                  className="px-3 py-1 rounded-lg bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-semibold cursor-pointer"
                >
                  Open {STATUTE_BY_ID[selectedBareUnit.statuteId]?.shortName || 'Act'} Reader →
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-code text-xs font-bold px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border border-[var(--border-strong)]">
                  {selectedBareUnit.label}
                </span>
                <span className="text-xs text-[var(--text-muted)]">{selectedBareUnit.actName}</span>
              </div>
              <h3 className="font-legal-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {selectedBareUnit.title}
              </h3>
              {selectedBareUnit.replacement && (
                <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-[var(--accent-gold)] font-medium">
                  ⚖️ <strong>2023 Criminal Sanhita Replacement:</strong> {selectedBareUnit.replacement}
                </div>
              )}
              {selectedBareUnit.status.includes('Replaced') && (
                <div className="text-[11px] text-[var(--text-muted)]">
                  Historical Bare-Act Reference ({selectedBareUnit.status}; J&amp;K exception omitted post-31 Oct 2019).
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] whitespace-pre-wrap text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
              {selectedBareUnit.text}
            </div>
          </div>
        ) : (
          /* Results Body */
          <div className="flex-1 min-h-0 sm:flex-none sm:max-h-[70vh] overflow-y-auto overscroll-contain p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-4">
            {/* 0. Recent & popular searches (empty query only) */}
            {!query.trim() && (
              <div className="space-y-2 px-1">
                {recent.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="px-1 text-[10px] font-mono-code uppercase text-[var(--accent-teal)] flex items-center justify-between gap-1.5">
                      <span className="flex items-center gap-1.5">
                        <History className="w-3 h-3" />
                        {lang === 'hi' ? 'हाल की खोजें' : 'Recent searches'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          clearRecentSearches();
                          setRecent([]);
                        }}
                        className="normal-case text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                      >
                        {lang === 'hi' ? 'साफ़ करें' : 'Clear'}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {recent.map((r) => (
                        <span
                          key={r}
                          className="inline-flex items-center rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs"
                        >
                          <button
                            type="button"
                            onClick={() => setQuery(r)}
                            className="pl-2.5 pr-1 py-1 text-[var(--text-primary)] cursor-pointer"
                          >
                            {r}
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${r} from recent searches`}
                            onClick={() => setRecent(removeRecentSearch(r))}
                            className="pr-2 pl-1 py-1 text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="space-y-1.5">
                  <div className="px-1 text-[10px] font-mono-code uppercase text-[var(--accent-gold)]">
                    {lang === 'hi' ? 'लोकप्रिय खोजें' : 'Popular searches'}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SEARCHES.map((p) => (
                      <button
                        key={p.q}
                        type="button"
                        onClick={() => setQuery(p.q)}
                        className="px-2.5 py-1 rounded-lg bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-semibold cursor-pointer"
                      >
                        {lang === 'hi' ? p.hi : p.q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {/* 1. Problem-First Quick Actions (IPC 420->BNS 318, Cheque 138, Cyber 1930, RTI) */}
            {results.quickActions.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--accent-gold)] flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span>Instant Problem Actions, Calculators &amp; Drafts</span>
                </div>
                {results.quickActions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleQuickAction(item)}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-center justify-between gap-3 text-left transition cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FileSignature className="w-4 h-4 text-[var(--accent-gold)] mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                          {lang === 'hi' ? item.hindiTitle : item.title}
                        </div>
                        <p className="text-[11px] text-[var(--text-muted)] truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border border-[var(--accent-gold)]/30 shrink-0">
                      {item.category}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* 1b. Online index: templates, courts, states, departments, rights, portals… */}
            {ONLINE_SEARCH_ENABLED && query.trim().length >= 2 && (onlineLoading || onlineHits.length > 0) && (
              <div className="space-y-1" data-testid="online-search-results">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--accent-teal)] flex items-center gap-1.5">
                  {onlineLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Globe2 className="w-3 h-3" />}
                  <span>
                    {lang === 'hi'
                      ? 'ऑनलाइन इंडेक्स — टेम्पलेट, न्यायालय, राज्य, विभाग, अधिकार व पोर्टल'
                      : 'Online index — templates, courts, states, departments, rights & portals'}
                  </span>
                </div>
                {onlineHits.map((hit) => {
                  const label = ONLINE_KIND_LABELS[hit.kind];
                  const title = lang === 'hi' && hit.titleHi ? hit.titleHi : hit.titleEn;
                  return (
                    <div key={`${hit.kind}-${hit.refId}`} className="flex items-stretch gap-1">
                      <button
                        type="button"
                        onClick={() => openOnlineHit(hit)}
                        className="flex-1 min-w-0 p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start justify-between gap-3 text-left transition cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] truncate">
                            {title}
                            {lang === 'bilingual' && hit.titleHi && hit.titleHi !== hit.titleEn && (
                              <span className="text-[var(--accent-gold)] font-normal"> · {hit.titleHi}</span>
                            )}
                          </div>
                          {hit.snippet && <p className="text-[11px] text-[var(--text-muted)] line-clamp-2">{hit.snippet}</p>}
                        </div>
                        <span className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] shrink-0">
                          {lang === 'hi' ? label.hi : label.en}
                        </span>
                      </button>
                      {hit.url && (
                        <a
                          href={hit.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Official source: ${hit.titleEn}`}
                          title={lang === 'hi' ? 'आधिकारिक स्रोत' : 'Official source'}
                          className="px-2 rounded-xl flex items-center text-[var(--text-muted)] hover:text-[var(--accent-teal)] hover:bg-[var(--bg-card-hover)]"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  );
                })}
                <p className="px-2 text-[10px] text-[var(--text-muted)]">
                  {lang === 'hi'
                    ? 'ऑनलाइन परिणाम के लिए खोज-शब्द VidhiSanhita सर्च सर्वर को भेजा जाता है (कोई खाता/व्यक्तिगत जानकारी नहीं)। ऑफ़लाइन होने पर केवल स्थानीय परिणाम दिखते हैं।'
                    : 'For online results the search text is sent to the VidhiSanhita search server (no account or personal data). Offline, only local results are shown.'}
                </p>
              </div>
            )}

            {/* 2. Deep Bilingual Study Provisions */}
            {results.provisions.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                  Curated Bilingual Provisions (EN + हिंदी Notes &amp; Case Laws)
                </div>
                {results.provisions.map((p) => {
                  const st = STATUTE_BY_ID[p.statuteId];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onJumpToProvision(p.statuteId, p.id);
                        onClose();
                      }}
                      className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 text-[var(--accent-teal)] mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                            {p.sectionLabel}
                          </span>
                          <span className="text-[11px] text-[var(--text-muted)]">
                            {st.shortName}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                          {lang === 'hi' && p.hindiTitle ? p.hindiTitle : p.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* 3. Full Bare-Act JSON Database Matches (2,396 Sections & 465 Articles) */}
            {results.bareUnits.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--accent-teal)]">
                  Full Bare-Act JSON Archive (Click to Read Verbatim Statutory Text)
                </div>
                {results.bareUnits.map((unit) => (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => setSelectedBareUnit(unit)}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start justify-between gap-3 text-left transition cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                          {unit.label}
                        </span>
                        {unit.replacement && (
                          <span className="font-mono-code text-[10px] px-1.5 py-0.5 rounded bg-amber-500/15 text-[var(--accent-gold)]">
                            → {unit.replacement.split('(')[0].trim()}
                          </span>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                        {unit.title}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] line-clamp-1">
                        {unit.text}
                      </p>
                    </div>
                    <span className="font-mono-code text-[10px] px-2 py-0.5 rounded border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
                      {unit.actCode}
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* 4. Criminal Mapper */}
            {results.mappings.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                  Old ↔ New Criminal Law Mappings
                </div>
                {results.mappings.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onNavigate('mapper');
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                  >
                    <ArrowLeftRight className="w-4 h-4 text-[var(--accent-gold)] mt-0.5 shrink-0" />
                    <div>
                      <div className="font-mono-code text-xs text-[var(--accent-gold)]">
                        {m.oldAct} {m.oldSection} → {m.newAct} {m.newSection}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">{m.topic}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* 5. Landmark Case Laws */}
            {results.cases.length > 0 && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                  Landmark Case Laws
                </div>
                {results.cases.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onNavigate('cases');
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                  >
                    <Gavel className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] truncate">
                        {c.name} ({c.year})
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate">{c.held}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* 6. Maxims & Dictionary */}
            {(results.maxims.length > 0 || results.dictionary.length > 0) && (
              <div className="space-y-1">
                <div className="px-2 text-[10px] font-mono-code uppercase text-[var(--text-muted)]">
                  Legal Dictionary &amp; Maxims
                </div>
                {results.dictionary.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      onNavigate('dictionary');
                      onClose();
                    }}
                    className="w-full p-2.5 rounded-xl hover:bg-[var(--bg-card-hover)] flex items-start gap-3 text-left transition cursor-pointer"
                  >
                    <ScrollText className="w-4 h-4 text-sky-400 mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                        {d.term} · <span className="text-[var(--accent-gold)]">{d.hindiTerm}</span>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] truncate">{d.definition}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {totalMatches === 0 && (
              <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                {lang === 'hi'
                  ? 'कोई परिणाम नहीं मिला — कृपया धारा नंबर (जैसे 420, 138, 21) या कीवर्ड बदलकर देखें।'
                  : 'No matching provision found — try a section number (420, 138, 21) or broader keyword.'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
