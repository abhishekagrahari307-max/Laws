import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Baby,
  BookOpen,
  Brain,
  CheckCircle2,
  Download,
  HelpCircle,
  Lightbulb,
  Pin,
  Printer,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { ALL_SMART_STUDY_CHAPTERS, STATUTE_BY_ID } from '../data';
import { SmartStudyChapter, StickyNotePoint } from '../data/smartStudyData';
import { LanguageMode } from '../types/legal';
import { exportAsPrintablePdf } from '../utils/printExport';

interface SmartStudyViewProps {
  lang: LanguageMode;
}

const STICKY_THEMES: Record<
  StickyNotePoint['color'],
  {
    fill: string;
    header: string;
    text: string;
    cardClass: string;
    badgeClass: string;
    rotate: string;
  }
> = {
  yellow: {
    fill: '#FEF08A',
    header: '#CA8A04',
    text: '#1E293B',
    cardClass: 'bg-yellow-200/95 text-slate-900 border-yellow-400',
    badgeClass: 'bg-yellow-700 text-white',
    rotate: '-rotate-1',
  },
  pink: {
    fill: '#FBCFE8',
    header: '#BE185D',
    text: '#1E293B',
    cardClass: 'bg-pink-200/95 text-slate-900 border-pink-400',
    badgeClass: 'bg-pink-700 text-white',
    rotate: 'rotate-1',
  },
  sky: {
    fill: '#BAE6FD',
    header: '#0369A1',
    text: '#0F172A',
    cardClass: 'bg-sky-200/95 text-slate-900 border-sky-400',
    badgeClass: 'bg-sky-700 text-white',
    rotate: '-rotate-1',
  },
  emerald: {
    fill: '#BBF7D0',
    header: '#15803D',
    text: '#0F172A',
    cardClass: 'bg-emerald-200/95 text-slate-900 border-emerald-400',
    badgeClass: 'bg-emerald-700 text-white',
    rotate: 'rotate-1',
  },
  amber: {
    fill: '#FED7AA',
    header: '#C2410C',
    text: '#1E293B',
    cardClass: 'bg-orange-200/95 text-slate-900 border-orange-400',
    badgeClass: 'bg-orange-700 text-white',
    rotate: '-rotate-1',
  },
  teal: {
    fill: '#99F6E4',
    header: '#0F766E',
    text: '#0F172A',
    cardClass: 'bg-teal-200/95 text-slate-900 border-teal-400',
    badgeClass: 'bg-teal-800 text-white',
    rotate: 'rotate-1',
  },
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currY = y;

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[n] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currY);
    currY += lineHeight;
  }
  return currY;
}

function drawStickyBoardToCanvas(canvas: HTMLCanvasElement, chapter: SmartStudyChapter) {
  const scale = 1.5; // 2400 x 1560 Ultra-HD Export
  const W = 1600;
  const H = 1040;
  canvas.width = W * scale;
  canvas.height = H * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.scale(scale, scale);

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#0F172A');
  grad.addColorStop(0.5, '#1E293B');
  grad.addColorStop(1, '#0F292E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(255,255,255,0.04)';
  ctx.lineWidth = 1;
  for (let gx = 0; gx < W; gx += 40) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, H);
    ctx.stroke();
  }
  for (let gy = 0; gy < H; gy += 40) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(W, gy);
    ctx.stroke();
  }

  ctx.fillStyle = '#2DD4BF';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('VIDHISANHITA 2.0 · 6-POINT STICKY NOTES POSTER (1-VIEW REVISION)', 60, 52);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(chapter.chapterTitle, 60, 96);

  ctx.fillStyle = '#FBBF24';
  ctx.font = '20px sans-serif';
  ctx.fillText(chapter.hindiSubtitle, 60, 130);

  const cols = 3;
  const cardW = 466;
  const cardH = 375;
  const startX = 60;
  const startY = 165;
  const gapX = 41;
  const gapY = 42;

  chapter.stickyNotes.slice(0, 6).forEach((note, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    const theme = STICKY_THEMES[note.color] || STICKY_THEMES.yellow;
    const tilt = idx % 2 === 0 ? -0.012 : 0.012;

    ctx.save();
    ctx.translate(x + cardW / 2, y + cardH / 2);
    ctx.rotate(tilt);
    ctx.translate(-(x + cardW / 2), -(y + cardH / 2));

    ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetX = 4;
    ctx.shadowOffsetY = 10;

    ctx.fillStyle = theme.fill;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 16);
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.fillRect(x + cardW / 2 - 48, y - 10, 96, 22);

    ctx.beginPath();
    ctx.arc(x + cardW - 28, y + 26, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#EF4444';
    ctx.fill();

    ctx.fillStyle = theme.header;
    ctx.beginPath();
    ctx.roundRect(x + 22, y + 22, 165, 32, 8);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(`#${idx + 1} · ${note.tag.slice(0, 14)}`, x + 32, y + 43);

    ctx.fillStyle = theme.text;
    ctx.font = 'bold 23px sans-serif';
    const afterHeadY = wrapCanvasText(ctx, note.heading, x + 22, y + 88, cardW - 44, 30);

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 22, afterHeadY + 4);
    ctx.lineTo(x + cardW - 22, afterHeadY + 4);
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.font = '19px sans-serif';
    wrapCanvasText(ctx, note.body, x + 22, afterHeadY + 34, cardW - 44, 27);

    ctx.restore();
  });

  ctx.fillStyle = '#94A3B8';
  ctx.font = '17px sans-serif';
  ctx.fillText(
    'VidhiSanhita 2.0 (विधिसंहिता) · Complete Indian Laws & Citizen Services Visual Encyclopedia',
    60,
    1012
  );
}

export const SmartStudyView: React.FC<SmartStudyViewProps> = ({ lang }) => {
  const [selectedId, setSelectedId] = useState<string>(ALL_SMART_STUDY_CHAPTERS[0].id);
  const [downloaded, setDownloaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const chapter =
    ALL_SMART_STUDY_CHAPTERS.find((c) => c.id === selectedId) || ALL_SMART_STUDY_CHAPTERS[0];

  useEffect(() => {
    if (canvasRef.current) {
      drawStickyBoardToCanvas(canvasRef.current, chapter);
    }
  }, [chapter]);

  const handleDownloadPoster = useCallback(() => {
    const offscreen = document.createElement('canvas');
    drawStickyBoardToCanvas(offscreen, chapter);
    const dataUrl = offscreen.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `${chapter.statuteId}-6-sticky-notes-hd-poster.png`;
    a.click();
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2500);
  }, [chapter]);

  const handlePrintPdf = useCallback(() => {
    exportAsPrintablePdf(chapter.chapterTitle, chapter.hindiSubtitle, [
      {
        heading: 'Part 1: 6 Sticky-Note Key Points',
        paragraphs: chapter.stickyNotes.map(
          (s, i) => `#${i + 1} [${s.tag}] ${s.heading}: ${s.body}`
        ),
      },
      {
        heading: `Part 2: 12-Yr Hinglish Explanation (${chapter.easyExplanation.headline})`,
        paragraphs: [
          ...chapter.easyExplanation.hinglishSimpleExplain,
          `${chapter.easyExplanation.realLifeStoryTitle}: ${chapter.easyExplanation.realLifeStory}`,
          chapter.easyExplanation.moralRule,
        ],
      },
      {
        heading: 'Part 3: 10 Exam Points + Memory Tricks',
        paragraphs: chapter.examTenPoints.map(
          (p) => `${p.pointNumber}. ${p.examPoint} | ${p.memoryTrick}`
        ),
      },
    ]);
  }, [chapter]);

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-3 border border-[var(--border-strong)]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            3-in-1 Visual Learning System · All {ALL_SMART_STUDY_CHAPTERS.length} Core &amp; Sectoral Law Boards
          </span>
        </div>

        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'विजुअल स्टिकी-नोट्स पोस्टर · 12-साल आसान Hinglish समझ · 10 एग्ज़ाम पॉइंट्स + मेमोरी ट्रिक्स'
            : 'Visual Sticky-Notes Poster · 12-Yr Hinglish Story · 10 Exam Points & Tricks'}
        </h1>
        <p className="font-hindi text-sm sm:text-base text-[var(--text-secondary)] max-w-4xl">
          संविधान, BNS/BNSS/BSA, संविदा के साथ-साथ <strong>रेलवे, परिवहन, विमानन, समुद्री, बैंकिंग, प्रशासनिक, प्रॉपर्टी, पारिवारिक, साइबर, मेडिकल, पर्यावरण और श्रम कानून</strong> — हर विषय के लिए संपूर्ण 3-स्तरीय विजुअल लर्निंग बोर्ड!
        </p>

        {/* All 15 Subject Pills — Smooth horizontal swipe rail on mobile, wrapped grid on desktop */}
        <div className="flex sm:flex-wrap gap-2 pt-2 pb-1 overflow-x-auto">
          {ALL_SMART_STUDY_CHAPTERS.map((item) => {
            const active = item.id === chapter.id;
            const st = STATUTE_BY_ID[item.statuteId];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border shrink-0 ${
                  active
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent shadow-lg'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {lang === 'hi' ? st?.hindiShortName || item.chapterTitle : st?.shortName || item.chapterTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* PART 1: ONE-IMAGE 6 STICKY NOTES VISUAL POSTER + ULTRA-HD PNG DOWNLOAD */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-teal)] font-bold">
              Part 1 of 3 · Visual 6-Sticky-Notes Revision Image
            </span>
            <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              📌 {chapter.chapterTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[var(--accent-teal)]" />
              <span>Print / Save PDF Notes</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPoster}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs sm:text-sm font-bold shadow-md hover:opacity-95 transition cursor-pointer"
            >
              {downloaded ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ultra-HD Poster Saved!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download HD Poster (.PNG)</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="rounded-3xl p-5 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-[#0b1430] border-2 border-slate-700 shadow-2xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
            <div>
              <div className="text-[11px] font-mono-code uppercase tracking-widest text-amber-300 font-bold">
                ONE-GLANCE STICKY NOTES WALL · 6 CORE POINTS IN ONE FRAME
              </div>
              <h3 className="font-legal-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
                {chapter.chapterTitle}
              </h3>
            </div>
            <span className="font-hindi text-xs sm:text-sm px-3 py-1 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
              {chapter.hindiSubtitle}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {chapter.stickyNotes.map((note, idx) => {
              const style = STICKY_THEMES[note.color] || STICKY_THEMES.yellow;
              return (
                <div
                  key={idx}
                  className={`relative rounded-2xl p-5 border-b-4 shadow-xl transition-transform duration-200 hover:scale-[1.02] hover:rotate-0 ${style.cardClass} ${style.rotate}`}
                >
                  <div className="w-16 h-3.5 bg-white/70 rounded-sm mx-auto -mt-7 mb-3 shadow-sm" />
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-md ${style.badgeClass}`}
                    >
                      #{idx + 1} · {note.tag}
                    </span>
                    <Pin className="w-4 h-4 text-rose-600 shrink-0" />
                  </div>
                  <h4 className="font-hindi text-base sm:text-lg font-extrabold leading-snug mb-2">
                    {note.heading}
                  </h4>
                  <p className="font-hindi text-xs sm:text-sm leading-relaxed font-medium text-slate-800">
                    {note.body}
                  </p>
                </div>
              );
            })}
          </div>

          <canvas ref={canvasRef} className="hidden" aria-hidden="true" />
        </div>
      </section>

      {/* PART 2: 12-YEAR-OLD HINGLISH + REAL-LIFE EXAMPLE + GOLDEN RULES */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border-l-4 border-l-[var(--accent-teal)]">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] flex items-center justify-center shrink-0">
            <Baby className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-teal)] font-bold">
              Part 2 of 3 · Explain Like I&apos;m 12 (आसान Hinglish + Real-Life Story)
            </span>
            <h2 className="font-hindi text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {chapter.easyExplanation.headline}
            </h2>
          </div>
        </div>

        <div className="space-y-3">
          {chapter.easyExplanation.hinglishSimpleExplain.map((para, i) => (
            <div
              key={i}
              className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] font-hindi text-sm sm:text-base text-[var(--text-primary)] leading-relaxed"
            >
              <span className="font-mono-code font-bold text-[var(--accent-teal)] mr-2">
                Step {i + 1}:
              </span>
              {para}
            </div>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-yellow-500/10 to-transparent border border-[var(--accent-gold)]/40 space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-gold)] uppercase tracking-wider">
            <Lightbulb className="w-4 h-4" />
            <span>{chapter.easyExplanation.realLifeStoryTitle}</span>
          </div>
          <p className="font-hindi text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
            {chapter.easyExplanation.realLifeStory}
          </p>
          <div className="pt-2 font-hindi text-xs sm:text-sm font-bold text-[var(--accent-teal)]">
            {chapter.easyExplanation.moralRule}
          </div>
        </div>

        {(chapter.goldenRules || chapter.importantSections) && (
          <div className="grid md:grid-cols-2 gap-4 pt-1">
            {chapter.goldenRules && (
              <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-2">
                <div className="font-mono-code text-xs font-bold text-[var(--accent-gold)]">
                  ⚡ GOLDEN RULES TO NEVER FORGET
                </div>
                <ul className="space-y-1.5 text-xs sm:text-sm font-hindi text-[var(--text-primary)] list-disc pl-4">
                  {chapter.goldenRules.map((gr, idx) => (
                    <li key={idx}>{gr}</li>
                  ))}
                </ul>
              </div>
            )}

            {chapter.importantSections && (
              <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-2">
                <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>MUST-KNOW STATUTORY SECTIONS</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {chapter.importantSections.map((sec, idx) => (
                    <div key={idx} className="flex flex-wrap gap-1.5">
                      <span className="font-mono-code font-bold text-[var(--accent-gold)]">
                        {sec.ref}:
                      </span>
                      <span className="text-[var(--text-secondary)]">{sec.summary}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* PART 3: 10 EXAM-ORIENTED POINTS + MEMORY TRICK FOR EVERY POINT */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="font-mono-code text-xs uppercase tracking-wider text-[var(--accent-gold)] font-bold">
              Part 3 of 3 · 10 Sure-Shot Exam Points + 10 Memory Tricks
            </span>
            <h2 className="font-legal-serif text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {lang === 'hi'
                ? 'परीक्षा के 10 सबसे महत्वपूर्ण बिंदु (हर पॉइंट की याद रखने की ट्रिक के साथ)'
                : '10 High-Yield Exam Points with Instant Memory Tricks'}
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {chapter.examTenPoints.map((item) => (
            <div
              key={item.pointNumber}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3 border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] font-mono-code text-xs font-bold">
                    Exam Point #{item.pointNumber}
                  </span>
                  <Brain className="w-4 h-4 text-[var(--accent-gold)]" />
                </div>

                <p className="font-hindi text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                  {item.examPoint}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 font-hindi text-xs sm:text-sm font-semibold text-[var(--accent-gold)]">
                {item.memoryTrick}
              </div>
            </div>
          ))}
        </div>

        {chapter.faqs && chapter.faqs.length > 0 && (
          <div className="glass-card rounded-2xl p-6 space-y-3 mt-4">
            <div className="inline-flex items-center gap-2 font-mono-code text-xs text-[var(--accent-teal)] font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>FREQUENTLY ASKED CITIZEN &amp; EXAM QUESTIONS (FAQs)</span>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {chapter.faqs.map((fq, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5 font-hindi"
                >
                  <div className="font-bold text-sm text-[var(--text-primary)]">Q: {fq.q}</div>
                  <div className="text-xs sm:text-sm text-[var(--text-secondary)]">A: {fq.a}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
