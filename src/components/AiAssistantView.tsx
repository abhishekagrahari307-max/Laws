import { useHandoff } from '../hooks/useHandoff';
import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Copy,
  FileText,
  HelpCircle,
  Mic,
  MicOff,
  Printer,
  Send,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { ALL_STATUTES } from '../data';
import { BareActUnit, LanguageMode, StatuteId } from '../types/legal';
import { useSpeechAloud, useVoiceDictation } from '../utils/browserSpeech';
import {
  AiStructuredResponse,
  AiToolMode,
  runLegalAiAssistant,
} from '../utils/legalAiEngine';
import { loadAllBareActs } from '../utils/lawSearch';
import { exportAsPrintablePdf } from '../utils/printExport';

interface AiAssistantViewProps {
  lang: LanguageMode;
}

const AI_MODES: {
  id: AiToolMode;
  en: string;
  hi: string;
  placeholderEn: string;
  placeholderHi: string;
  presets: string[];
}[] = [
  {
    id: 'ask',
    en: 'Ask Any Legal Question',
    hi: 'कोई भी कानूनी प्रश्न पूछें',
    placeholderEn:
      'e.g. Train delayed 4 hours refund rule? Or UPI cyber fraud 3-day refund? Or Zero FIR BNSS?',
    placeholderHi:
      'जैसे: ट्रेन 4 घंटे लेट होने पर रिफंड नियम? या UPI फ्रॉड में पैसा कैसे वापस मिलेगा? या Zero FIR?',
    presets: [
      'Zero FIR & e-FIR under BNSS Section 173',
      'Train accident ₹8 Lakh compensation & 3-hour delay refund',
      'DigiLocker DL/RC validity & Good Samaritan Sec 134A',
      'UPI cyber fraud 3-day Zero Liability RBI rule',
      'Daughters ancestral property share Sec 6 HSA',
    ],
  },
  {
    id: 'explain-section',
    en: 'Explain Any Section',
    hi: 'किसी भी धारा/अनुच्छेद को समझें',
    placeholderEn:
      'Type any Article/Section: e.g. Article 21, BNSS 187, BNS 103, Section 138 NI Act, SARFAESI 13...',
    placeholderHi:
      'कोई भी धारा/अनुच्छेद लिखें: जैसे अनुच्छेद 21, BNSS 187, BNS 103, धारा 138 चेक बाउंस, RERA 18...',
    presets: [
      'Article 21 Right to Life & Personal Liberty',
      'Section 138 Negotiable Instruments Act Cheque Bounce',
      'Section 124A Railways Act Untoward Incident',
      'Section 54 Transfer of Property Act & GPA rule',
      'Section 63 BSA Electronic Evidence Certificate',
    ],
  },
  {
    id: 'explain-case',
    en: 'Case Law in Hinglish',
    hi: 'केस लॉ आसान Hinglish में',
    placeholderEn:
      'Enter Case Name or Topic: Kesavananda Bharati, Vineeta Sharma, Rina Devi, Suraj Lamp, Novartis...',
    placeholderHi:
      'केस का नाम लिखें: केशवानंद भारती, विनीता शर्मा, रीना देवी, सूरज लैंप, नोवार्टिस, ओलियम गैस...',
    presets: [
      'Kesavananda Bharati Basic Structure',
      'Vineeta Sharma Daughters Coparcenary',
      'Union of India v. Rina Devi Railway Claim',
      'Suraj Lamp GPA Property Sale Rule',
      'M.C. Mehta Oleum Gas Absolute Liability',
    ],
  },
  {
    id: 'chapter-notes',
    en: 'Generate Chapter Notes',
    hi: 'अध्याय रिवीजन नोट्स बनाएँ',
    placeholderEn: 'Select a Subject above or type Act name (e.g. Railway Laws, BNSS, Contract Act)...',
    placeholderHi: 'ऊपर से विषय चुनें या कानून का नाम लिखें (जैसे रेलवे कानून, BNSS, संविदा अधिनियम)...',
    presets: [
      'Railway Laws Complete Notes',
      'Parivahan & Motor Vehicles Act Notes',
      'BNSS 2023 Complete Revision Sheet',
      'Indian Contract Act General Principles',
      'Banking, SARFAESI & IBC Notes',
    ],
  },
  {
    id: 'generate-mcqs',
    en: 'Generate MCQs',
    hi: 'नए MCQs जनरेट करें',
    placeholderEn: 'Enter topic or select Act to generate 5 interactive exam MCQs...',
    placeholderHi: 'विषय चुनें या टॉपिक लिखें (जैसे चेक बाउंस, रेलवे, संविधान, संपत्ति)...',
    presets: [
      'Constitution Writs & Fundamental Rights',
      'BNSS & BNS 2023 Criminal Reforms',
      'Railway & Parivahan Laws MCQs',
      'Contract & Sale of Goods MCQs',
      'Banking, Property & Family Law MCQs',
    ],
  },
  {
    id: 'exam-questions',
    en: 'Generate Mains Questions',
    hi: 'मुख्य परीक्षा प्रश्न व उत्तर रूपरेखा',
    placeholderEn: 'Select Act or type topic to generate 15-mark & 5-mark Judiciary/LLB questions...',
    placeholderHi: 'ज्यूडिशियरी / LLB मुख्य परीक्षा के 15-अंक व 5-अंक प्रश्न व उत्तर संरचना बनाएँ...',
    presets: [
      'Constitution Basic Structure & Art 21',
      'Indian Contract Act Breach & Frustration',
      'Property TPA & RERA Homebuyer Remedies',
      'Family Law Coparcenary & Maintenance',
    ],
  },
  {
    id: 'summarize-doc',
    en: 'Summarize Legal Document',
    hi: 'कानूनी नोटिस/दस्तावेज़ का सारांश',
    placeholderEn:
      'Paste any Legal Notice, Agreement Clause, FIR text, or Court Order excerpt here to analyze sections, amounts, deadlines & legal risks...',
    placeholderHi:
      'यहाँ कोई भी कानूनी नोटिस, एग्रीमेंट की शर्त, FIR या आदेश का पाठ पेस्ट करें — धाराएँ, समय-सीमा और जोखिम तुरंत जानें...',
    presets: [
      'Notice under Section 138 NI Act: Cheque No. 442910 for ₹2,40,000 returned unpaid due to Insufficient Funds. Pay within 15 days of receipt failing which criminal complaint will be filed.',
      'Property Agreement Clause: Seller agrees to transfer flat for ₹45,00,000 solely via notarized General Power of Attorney (GPA) without executing registered Sale Deed and forfeits 100% earnest money on 5 days delay.',
    ],
  },
];

export const AiAssistantView: React.FC<AiAssistantViewProps> = ({ lang }) => {
  const [mode, setMode] = useState<AiToolMode>('ask');
  const [statuteFilter, setStatuteFilter] = useState<StatuteId | 'all'>('all');
  const [input, setInput] = useState('');
  // A question asked from the homepage arrives via a one-shot hand-off (never via the URL).
  const handoffPrompt = useHandoff('ai-prompt');
  const initialPrompt = handoffPrompt || 'Zero FIR & e-FIR under BNSS Section 173';
  const [history, setHistory] = useState<AiStructuredResponse[]>(() => {
    const first = runLegalAiAssistant({ mode: 'ask', prompt: initialPrompt, statuteFilter: 'all', lang });
    // The default card is a sample, not an answer to anything the user typed — say so.
    return [
      handoffPrompt
        ? first
        : { ...first, badges: [lang === 'hi' ? 'उदाहरण उत्तर' : 'Example answer', ...first.badges] },
    ];
  });
  const initialIdRef = useRef<string>(history[0]?.id || '');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [emptyHint, setEmptyHint] = useState(false);
  const [mcqPicks, setMcqPicks] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [bareActPool, setBareActPool] = useState<BareActUnit[]>([]);
  const speech = useSpeechAloud();
  const voiceMic = useVoiceDictation(lang === 'hi' ? 'hi' : 'en', (spoken) => {
    setInput(spoken);
  });

  useEffect(() => {
    let cancelled = false;
    loadAllBareActs()
      .then((pool) => {
        if (cancelled) return;
        setBareActPool(pool);
        // A question handed over from the homepage was answered before the bare-act library had
        // loaded; answer it again with the full library (e.g. "IPC 379", "dhara 302").
        if (handoffPrompt) {
          const refreshed = runLegalAiAssistant({
            mode: 'ask',
            prompt: handoffPrompt,
            statuteFilter: 'all',
            lang,
            bareActPool: pool,
          });
          const staleId = initialIdRef.current; // captured now: the updater below runs later
          initialIdRef.current = refreshed.id;
          setHistory((prev) => prev.map((r) => (r.id === staleId ? refreshed : r)));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const activeModeMeta = AI_MODES.find((m) => m.id === mode) || AI_MODES[0];

  const handleRun = (overridePrompt?: string) => {
    const q = overridePrompt !== undefined ? overridePrompt : input;
    if (!q.trim() && (mode === 'ask' || mode === 'explain-section' || mode === 'explain-case')) {
      // Nothing typed: point at the box instead of answering a question nobody asked.
      setEmptyHint(true);
      inputRef.current?.focus();
      return;
    }
    setEmptyHint(false);
    const res = runLegalAiAssistant({
      mode,
      prompt: q,
      statuteFilter,
      lang,
      bareActPool,
    });
    setHistory((prev) => [res, ...prev.slice(0, 9)]);
    if (overridePrompt === undefined && mode !== 'summarize-doc') {
      setInput('');
    }
  };

  const copyResponse = (res: AiStructuredResponse) => {
    const text = [
      res.title,
      ...res.sections.flatMap((s) => [`\n## ${s.heading}`, ...s.body]),
      `\n---\n${res.disclaimer}`,
    ].join('\n');
    navigator.clipboard?.writeText(text);
    setCopiedId(res.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const printResponse = (res: AiStructuredResponse) => {
    exportAsPrintablePdf(
      res.title,
      `AI Legal Study Assistant (${res.badges.join(' · ')})`,
      res.sections.map((s) => ({
        heading: s.heading,
        paragraphs: s.body,
      }))
    );
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header + Mandatory Educational Disclaimer */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 border border-[var(--border-strong)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-bold">
            <Bot className="w-4 h-4" aria-hidden="true" />
            <span>100% Offline &amp; Private Statutory Search Engine (No External API / Zero Tracking)</span>
          </div>
          <span className="font-mono-code text-xs text-[var(--accent-gold)]">
            21 Laws · EN / हिंदी / Hinglish
          </span>
        </div>

        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'स्मार्ट विधिक अध्ययन सहायक (ऑफलाइन व गोपनीय)'
            : 'Smart Legal Study Assistant (Offline)'}
        </h1>

        <div className="p-3.5 rounded-2xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/35 flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
          <AlertTriangle className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
          <p className="font-hindi leading-relaxed">
            <strong>शैक्षणिक अस्वीकरण (Educational Aid Disclaimer):</strong> यह AI सहायक केवल{' '}
            <strong>शैक्षणिक अध्ययन, विधिक साक्षरता और परीक्षा तैयारी</strong> के लिए वैधानिक प्रावधान प्रस्तुत करता है—इसे{' '}
            <strong>व्यक्तिगत कानूनी सलाह (Personal Legal Advice)</strong> न मानें। वास्तविक मुकदमे हेतु पंजीकृत अधिवक्ता या नि:शुल्क विधिक सेवा प्राधिकरण (NALSA हेल्पलाइन <strong>15100</strong>) से संपर्क करें।
          </p>
        </div>

        {/* 7 AI Tool Mode Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
          {AI_MODES.map((m) => {
            const active = m.id === mode;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  active
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-md'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'hi' ? m.hi : m.en}
              </button>
            );
          })}
        </div>

        {/* Subject Scope + Prompt Input */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[var(--text-muted)]">
              {lang === 'hi' ? 'विषय फ़िल्टर:' : 'Law Scope:'}
            </span>
            <select
              value={statuteFilter}
              onChange={(e) => setStatuteFilter(e.target.value as StatuteId | 'all')}
              aria-label={lang === 'hi' ? 'विषय फ़िल्टर' : 'Law scope'}
              className="w-full sm:w-auto min-w-0 max-w-full truncate px-3 py-1.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)] focus:outline-none"
            >
              <option value="all">
                {lang === 'hi' ? 'सभी 21 कानून एवं विभाग (All Laws)' : 'All 21 Indian Laws & Sectors'}
              </option>
              {ALL_STATUTES.map((st) => (
                <option key={st.id} value={st.id}>
                  L{st.level || 2}: {st.shortName} — {st.hindiTitle}
                </option>
              ))}
            </select>
          </div>

          {mode === 'summarize-doc' ? (
            <textarea
              rows={4}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'hi' ? activeModeMeta.placeholderHi : activeModeMeta.placeholderEn
              }
              className="w-full p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
            />
          ) : (
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                ref={inputRef}
                type="text"
                value={input}
                aria-label={lang === 'hi' ? 'अपना कानूनी प्रश्न लिखें' : 'Type your legal question'}
                aria-invalid={emptyHint || undefined}
                aria-describedby={emptyHint ? 'ai-empty-hint' : undefined}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (emptyHint) setEmptyHint(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleRun();
                }}
                placeholder={
                  lang === 'hi' ? activeModeMeta.placeholderHi : activeModeMeta.placeholderEn
                }
                className="flex-1 px-4 py-3.5 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-strong)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent-teal)]"
              />
              {voiceMic.supported && (
                <button
                  type="button"
                  onClick={voiceMic.toggleListening}
                  aria-label={voiceMic.listening ? 'Stop voice dictation' : 'Voice dictate legal question'}
                  title={voiceMic.listening ? 'Listening...' : 'Speak Query (EN / हिंदी)'}
                  className={`inline-flex items-center justify-center px-3.5 py-3.5 rounded-2xl border transition cursor-pointer shrink-0 ${
                    voiceMic.listening
                      ? 'bg-rose-500/20 border-rose-500/50 text-rose-400 animate-pulse'
                      : 'bg-[var(--bg-input)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--accent-teal)]'
                  }`}
                >
                  {voiceMic.listening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
              )}
              <button
                type="button"
                onClick={() => handleRun()}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--accent-teal-strong)] hover:opacity-95 text-[var(--text-on-accent)] text-xs sm:text-sm font-bold shadow-lg cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>{lang === 'hi' ? 'AI उत्तर पाएँ' : 'Run Legal AI'}</span>
              </button>
            </div>
          )}

          {emptyHint && (
            <p id="ai-empty-hint" role="alert" className="text-xs text-[var(--accent-gold)]">
              {lang === 'hi'
                ? 'पहले अपना प्रश्न लिखें — जैसे "IPC 420", "धारा 302", "ज़मानत कैसे मिले" या "cheque bounce"।'
                : 'Type a question first — e.g. "IPC 420", "dhara 302", "how to get bail" or "cheque bounce".'}
            </p>
          )}

          {mode === 'summarize-doc' && (
            <button
              type="button"
              onClick={() => handleRun()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>{lang === 'hi' ? 'दस्तावेज़ का विश्लेषण करें' : 'Analyze & Summarize Document'}</span>
            </button>
          )}

          {/* Instant Quick Prompts */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
              <Sparkles className="w-3 h-3 inline mr-1 text-[var(--accent-gold)]" />
              Try:
            </span>
            {activeModeMeta.presets.map((preset, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setInput(preset);
                  handleRun(preset);
                }}
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-input)] hover:bg-[var(--accent-teal-soft)] border border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)] hover:text-[var(--accent-teal)] transition cursor-pointer truncate max-w-xs"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Structured AI Outputs */}
      <div className="space-y-5">
        {history.map((res) => (
          <article
            key={res.id}
            className="glass-card rounded-3xl p-6 sm:p-7 space-y-5 border border-[var(--border-subtle)]"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  {res.badges.map((b, i) => (
                    <span
                      key={i}
                      className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] font-bold"
                    >
                      {b}
                    </span>
                  ))}
                </div>
                <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {res.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => copyResponse(res)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedId === res.id ? 'Copied ✓' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => printResponse(res)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 text-xs font-semibold text-[var(--accent-gold)] cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>PDF / Print</span>
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {res.sections.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[var(--bg-input)]/70 border border-[var(--border-subtle)] space-y-2"
                >
                  <h3 className="font-hindi text-sm sm:text-base font-bold text-[var(--accent-teal)]">
                    {sec.heading}
                  </h3>
                  <div className="space-y-2">
                    {sec.body.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="font-hindi text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Generated MCQs if present */}
            {res.generatedMcqs && res.generatedMcqs.length > 0 && (
              <div className="space-y-4 pt-2">
                {res.generatedMcqs.map((q, qIdx) => {
                  const key = `${res.id}-${q.id}`;
                  const picked = mcqPicks[key];
                  return (
                    <div
                      key={q.id}
                      className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs font-mono-code text-[var(--accent-gold)]">
                        <span>
                          MCQ #{qIdx + 1} · {q.sectionRef}
                        </span>
                        {q.examTag && <span>{q.examTag}</span>}
                      </div>
                      <p className="font-semibold text-sm text-[var(--text-primary)]">
                        {lang === 'hi' ? q.hindiQuestion : q.question}
                      </p>
                      <div className="grid sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const label = lang === 'hi' ? q.hindiOptions[oIdx] : opt;
                          const isChosen = picked === oIdx;
                          const isRight = oIdx === q.correctIndex;
                          let cls =
                            'bg-[var(--bg-secondary)] border-[var(--border-subtle)] text-[var(--text-secondary)]';
                          if (picked !== undefined) {
                            if (isRight) cls = 'bg-emerald-500/15 border-emerald-500 text-emerald-300';
                            else if (isChosen) cls = 'bg-rose-500/15 border-rose-500 text-rose-300';
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => setMcqPicks((prev) => ({ ...prev, [key]: oIdx }))}
                              className={`p-2.5 rounded-xl border text-left text-xs flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                            >
                              <span>
                                <strong>{String.fromCharCode(65 + oIdx)}.</strong> {label}
                              </span>
                              {picked !== undefined && isRight && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              )}
                              {picked !== undefined && isChosen && !isRight && (
                                <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                      {picked !== undefined && (
                        <p className="text-xs text-[var(--accent-teal)] pt-1 font-hindi">
                          <HelpCircle className="w-3.5 h-3.5 inline mr-1" />
                          {lang === 'hi' ? q.hindiExplanation : q.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {res.followUpCues && res.followUpCues.length >= 2 && (
              <div className="pt-2 flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
                  {lang === 'hi' ? 'आगे पूछें:' : 'Explore Next:'}
                </span>
                {res.followUpCues.map((cue) => (
                  <button
                    key={cue}
                    type="button"
                    onClick={() => {
                      setInput(cue);
                      handleRun(cue);
                    }}
                    className="px-2.5 py-1 rounded-full bg-[var(--accent-teal-soft)] border border-[var(--accent-teal)]/30 text-[11px] font-semibold text-[var(--accent-teal)] hover:border-[var(--accent-teal)] transition cursor-pointer"
                  >
                    {cue} →
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-[11px] text-[var(--text-muted)] font-hindi">
                {res.disclaimer}
              </span>
              {speech.supported && (
                <button
                  type="button"
                  onClick={() =>
                    speech.speak(
                      res.id,
                      [res.title, ...res.sections.flatMap((s) => [s.heading, ...s.body])].join('. '),
                      lang === 'hi' ? 'hi' : 'en'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--accent-gold)] cursor-pointer shrink-0"
                >
                  {speech.speakingId === res.id ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'रोकें' : 'Stop Audio'}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{lang === 'hi' ? 'हिंदी में सुनें' : 'Listen Audio'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
