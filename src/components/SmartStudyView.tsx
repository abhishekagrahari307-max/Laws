import React, { useState } from 'react';
import {
  BookOpen,
  Download,
  Lightbulb,
  Pin,
  Sparkles,
  Trophy,
  Wand2,
} from 'lucide-react';
import { SMART_STUDY_CHAPTERS, SmartStudyChapter } from '../data/smartStudyData';
import { AppView, LanguageMode, StatuteId } from '../types/legal';

interface SmartStudyViewProps {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
}

const STICKY_THEMES: Record<
  string,
  { bg: string; border: string; pin: string; badge: string; text: string; canvasBg: string; canvasAccent: string }
> = {
  yellow: {
    bg: 'bg-amber-200/95 text-slate-900',
    border: 'border-amber-400/80',
    pin: 'bg-rose-500',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#fef08a',
    canvasAccent: '#b45309',
  },
  teal: {
    bg: 'bg-teal-200/95 text-slate-900',
    border: 'border-teal-400/80',
    pin: 'bg-amber-500',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#99f6e4',
    canvasAccent: '#0f766e',
  },
  pink: {
    bg: 'bg-rose-200/95 text-slate-900',
    border: 'border-rose-400/80',
    pin: 'bg-indigo-600',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#fecdd3',
    canvasAccent: '#be123c',
  },
  amber: {
    bg: 'bg-orange-200/95 text-slate-900',
    border: 'border-orange-400/80',
    pin: 'bg-teal-600',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#fed7aa',
    canvasAccent: '#c2410c',
  },
  sky: {
    bg: 'bg-sky-200/95 text-slate-900',
    border: 'border-sky-400/80',
    pin: 'bg-rose-500',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#bae6fd',
    canvasAccent: '#0369a1',
  },
  emerald: {
    bg: 'bg-emerald-200/95 text-slate-900',
    border: 'border-emerald-400/80',
    pin: 'bg-amber-600',
    badge: 'bg-slate-900/12 text-slate-900',
    text: 'text-slate-800',
    canvasBg: '#a7f3d0',
    canvasAccent: '#047857',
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

function downloadChapterStickyPoster(chapter: SmartStudyChapter) {
  const canvas = document.createElement('canvas');
  canvas.width = 1600;
  canvas.height = 1040;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Dark Corkboard / Slate Poster Background
  const bgGrad = ctx.createLinearGradient(0, 0, 1600, 1040);
  bgGrad.addColorStop(0, '#09101f');
  bgGrad.addColorStop(1, '#111c33');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1600, 1040);

  // Header Strip
  ctx.fillStyle = '#2dd4bf';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('VIDHISANHITA · 1-IMAGE VISUAL STICKY NOTES REVISION SHEET', 60, 56);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 36px Georgia, serif';
  ctx.fillText(chapter.chapterTitle, 60, 104);

  ctx.fillStyle = '#fbbf24';
  ctx.font = '600 22px sans-serif';
  ctx.fillText(chapter.hindiSubtitle, 60, 142);

  // Draw 6 Sticky Notes (3 cols x 2 rows)
  const cardW = 466;
  const cardH = 370;
  const startX = 60;
  const startY = 185;
  const gapX = 40;
  const gapY = 44;

  chapter.stickyNotes.forEach((note, idx) => {
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const x = startX + col * (cardW + gapX);
    const y = startY + row * (cardH + gapY);
    const palette = STICKY_THEMES[note.color] || STICKY_THEMES.yellow;

    ctx.save();
    // Subtle sticky shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 10;

    // Sticky card body
    ctx.fillStyle = palette.canvasBg;
    ctx.beginPath();
    ctx.roundRect(x, y, cardW, cardH, 18);
    ctx.fill();
    ctx.restore();

    // Top Pin circle
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.arc(x + cardW / 2, y + 18, 9, 0, Math.PI * 2);
    ctx.fill();

    // Tag pill
    ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
    ctx.beginPath();
    ctx.roundRect(x + 26, y + 36, 175, 34, 8);
    ctx.fill();

    ctx.fillStyle = palette.canvasAccent;
    ctx.font = 'bold 18px monospace';
    ctx.fillText(`#${note.number} · ${note.tag}`, x + 38, y + 59);

    // Heading
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 27px Georgia, serif';
    const nextY = wrapCanvasText(ctx, note.heading, x + 26, y + 112, cardW - 52, 34);

    // Divider
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 26, nextY + 4);
    ctx.lineTo(x + cardW - 26, nextY + 4);
    ctx.stroke();

    // Body text
    ctx.fillStyle = '#1e293b';
    ctx.font = '500 22px sans-serif';
    wrapCanvasText(ctx, note.body, x + 26, nextY + 40, cardW - 52, 32);
  });

  // Footer
  ctx.fillStyle = '#94a3b8';
  ctx.font = '18px monospace';
  ctx.fillText('VidhiSanhita — All Indian Laws, Acts, Articles, BNSS, Contract & Sale of Goods Act', 60, 1012);

  const link = document.createElement('a');
  link.download = `${chapter.id}-visual-sticky-notes.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export const SmartStudyView: React.FC<SmartStudyViewProps> = ({ lang, onNavigate }) => {
  const [activeId, setActiveId] = useState<string>(SMART_STUDY_CHAPTERS[0].id);

  const chapter =
    SMART_STUDY_CHAPTERS.find((c) => c.id === activeId) || SMART_STUDY_CHAPTERS[0];

  const rotations = ['-rotate-1', 'rotate-1', '-rotate-1', 'rotate-1', '-rotate-1', 'rotate-1'];

  return (
    <div className="space-y-8 pb-16">
      {/* Page Hero */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3-in-1 Rapid Mastery: Visual Sticky Poster · 12-Yr Hinglish Story · 10 Exam Tricks</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('reader', chapter.statuteId)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs font-semibold cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'पूरा बेयर एक्ट खोलें' : 'Open Full Bare Act'}</span>
          </button>
        </div>

        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'विज़ुअल स्टिकी नोट्स, आसान Hinglish कहानी एवं 10 परीक्षा ट्रिक्स'
            : 'Visual Sticky-Notes Poster, 12-Yr Hinglish Guide & 10 Exam Tricks'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          एक ही स्क्रीन पर पूरे विषय के <strong>6 Sticky-Notes (PNG Image डाउनलोड सहित)</strong>, <strong>12 साल के विद्यार्थी स्तर की Hinglish कहानी</strong>, और <strong>परीक्षा के 10 सबसे महत्वपूर्ण बिंदु (हर बिंदु की याद रखने की Trick सहित)</strong>!
        </p>

        {/* Subject Chapter Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pt-2 pb-1">
          {SMART_STUDY_CHAPTERS.map((ch) => {
            const active = ch.id === chapter.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveId(ch.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer border ${
                  active
                    ? 'bg-[var(--accent-teal-strong)] text-white border-transparent shadow-md'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {ch.hindiSubtitle.split('—')[0].trim()} ({ch.statuteId.toUpperCase()})
              </button>
            );
          })}
        </div>
      </div>

      {/* ================= PART 1: 1-IMAGE VISUAL STICKY-NOTES BOARD ================= */}
      <section className="rounded-3xl p-5 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border-2 border-[var(--border-strong)] shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-700/80 pb-4">
          <div>
            <span className="font-mono-code text-xs uppercase tracking-widest text-teal-400">
              1 · VISUAL NOTES (ONE-FRAME 6 STICKY NOTES)
            </span>
            <h2 className="font-legal-serif text-xl sm:text-3xl font-bold text-white mt-1">
              {chapter.chapterTitle}
            </h2>
            <p className="font-hindi text-sm text-amber-300 mt-0.5">{chapter.hindiSubtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => downloadChapterStickyPoster(chapter)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs shadow-lg transition cursor-pointer shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download 1-Image Poster (PNG)</span>
          </button>
        </div>

        {/* 6 Sticky Notes Grid inside Single Visual Poster Frame */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
          {chapter.stickyNotes.map((note, idx) => {
            const style = STICKY_THEMES[note.color] || STICKY_THEMES.yellow;
            return (
              <div
                key={note.number}
                className={`relative rounded-2xl p-5 border-b-4 shadow-xl transition hover:rotate-0 hover:scale-[1.02] ${style.bg} ${style.border} ${rotations[idx]}`}
              >
                {/* Push-pin visual */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`font-mono-code text-xs font-bold px-2.5 py-1 rounded-lg ${style.badge}`}
                  >
                    #{note.number} · {note.tag}
                  </span>
                  <span
                    className={`w-6 h-6 rounded-full ${style.pin} text-white flex items-center justify-center shadow`}
                  >
                    <Pin className="w-3.5 h-3.5" />
                  </span>
                </div>

                <h3 className="font-legal-serif text-xl font-bold text-slate-950 leading-snug mb-2">
                  {note.heading}
                </h3>
                <p className={`text-xs sm:text-sm font-medium leading-relaxed ${style.text}`}>
                  {note.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= PART 2: 12-YEAR-OLD LEVEL HINGLISH + REAL-LIFE STORY ================= */}
      <section className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border-l-4 border-[var(--accent-teal)]">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-[var(--accent-teal)] font-bold">
            <Lightbulb className="w-4 h-4" />
            <span>2 · EASY EXPLANATION (12 साल के विद्यार्थी के स्तर पर Hinglish + Real-Life Example)</span>
          </span>
          <h2 className="font-hindi text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
            {chapter.easyExplanation.headline}
          </h2>
        </div>

        <div className="space-y-3">
          {chapter.easyExplanation.hinglishSimpleExplain.map((para, i) => (
            <p
              key={i}
              className="font-hindi text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
            >
              {para}
            </p>
          ))}
        </div>

        {/* Real-Life Story Box */}
        <div className="p-5 rounded-2xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] space-y-2">
          <div className="text-xs sm:text-sm font-bold text-[var(--accent-teal)] font-hindi">
            🎯 {chapter.easyExplanation.realLifeStoryTitle}
          </div>
          <p className="font-hindi text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
            {chapter.easyExplanation.realLifeStory}
          </p>
          <div className="pt-2 border-t border-[var(--border-subtle)] font-hindi text-xs sm:text-sm font-bold text-[var(--accent-gold)]">
            💡 {chapter.easyExplanation.moralRule}
          </div>
        </div>
      </section>

      {/* ================= PART 3: EXAM PREPARATION — 10 POINTS + MEMORY TRICKS ================= */}
      <section className="space-y-4">
        <div className="glass-card rounded-2xl p-6">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-xs uppercase tracking-wider text-[var(--accent-gold)] font-bold">
            <Trophy className="w-4 h-4" />
            <span>3 · EXAM PREPARATION (परीक्षा के 10 सबसे महत्वपूर्ण Points + याद रखने की Trick)</span>
          </span>
          <h2 className="font-legal-serif text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mt-1">
            Top 10 High-Yield Exam Points &amp; Memory Mnemonics
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {chapter.examTenPoints.map((item) => (
            <div
              key={item.pointNumber}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-xl bg-[var(--accent-teal-soft)] border border-[var(--border-strong)] text-[var(--accent-teal)] font-mono-code text-sm font-bold flex items-center justify-center shrink-0">
                  {item.pointNumber}
                </span>
                <p className="font-hindi text-sm sm:text-base font-medium text-[var(--text-primary)] leading-relaxed">
                  {item.examPoint}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[var(--accent-gold-soft)] border border-[var(--accent-gold)]/30 flex items-start gap-2.5">
                <Wand2 className="w-4 h-4 text-[var(--accent-gold)] shrink-0 mt-0.5" />
                <p className="font-hindi text-xs sm:text-sm font-semibold text-[var(--accent-gold)] leading-relaxed">
                  {item.memoryTrick}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
