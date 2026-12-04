import React, { forwardRef, useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  BookOpenCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  EyeOff,
  FileImage,
  Maximize2,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { STATUTE_BY_ID } from '../data';
import { InfographicNode, TopicInfographic, TOPIC_INFOGRAPHICS } from '../data/flashcardInfographicsData';
import { LanguageMode, StatuteId } from '../types/legal';
import { useSpeechAloud } from '../utils/browserSpeech';

export const INFOGRAPHIC_WIDTH = 1120;
export const INFOGRAPHIC_HEIGHT = 680;

const FONT_STACK = "Inter, 'Noto Sans Devanagari', 'Mangal', 'Segoe UI', Roboto, Arial, sans-serif";
const MONO_STACK = "'JetBrains Mono', 'Fira Code', Consolas, monospace";

const CARD_W = 300;
const CARD_H = 128;
const HUB = { x: 560, y: 300, r: 100 };
const NODE_POSITIONS: Array<{ x: number; y: number; side: 'left' | 'right' }> = [
  { x: 28, y: 92, side: 'left' },
  { x: 792, y: 92, side: 'right' },
  { x: 28, y: 236, side: 'left' },
  { x: 792, y: 236, side: 'right' },
  { x: 28, y: 380, side: 'left' },
  { x: 792, y: 380, side: 'right' },
];

const hasDevanagari = (s: string) => /[\u0900-\u097F]/.test(s);

/** Greedy word-wrap for SVG <text>, with ellipsis when exceeding maxLines. */
export function wrapSvgText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
    if (lines.length === maxLines) break;
  }
  if (lines.length < maxLines && current) lines.push(current);
  const consumed = lines.join(' ').length;
  if (consumed < text.trim().length && lines.length > 0) {
    const last = lines[lines.length - 1];
    lines[lines.length - 1] = `${last.slice(0, Math.max(0, maxChars - 1)).replace(/[\s,;.]+$/, '')}…`;
  }
  return lines.map((l) => (l.length > maxChars + 2 ? `${l.slice(0, maxChars - 1)}…` : l));
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function nodeTitle(node: InfographicNode, lang: LanguageMode) {
  return lang === 'hi' ? node.hiTitle : node.title;
}
function nodePoint(node: InfographicNode, lang: LanguageMode) {
  return lang === 'hi' ? node.hiPoint : node.point;
}
function nodeSection(node: InfographicNode, lang: LanguageMode) {
  return lang === 'hi' ? node.hiSection : node.section;
}

/* ────────────────────────────── SVG POSTER ────────────────────────────── */

interface InfographicSvgProps {
  blueprint: TopicInfographic;
  lang: LanguageMode;
  topicNumber: number;
  selectedNodeId: string | null;
  highlightNodeIds: string[];
  viewedNodeIds: string[];
  quizMode: boolean;
  revealedNodeIds: string[];
  onNodeClick: (nodeId: string) => void;
  className?: string;
}

export const InfographicSvg = forwardRef<SVGSVGElement, InfographicSvgProps>(
  (
    {
      blueprint,
      lang,
      topicNumber,
      selectedNodeId,
      highlightNodeIds,
      viewedNodeIds,
      quizMode,
      revealedNodeIds,
      onNodeClick,
      className,
    },
    ref
  ) => {
    const rawId = useId();
    const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
    const statute = STATUTE_BY_ID[blueprint.statuteId];
    const color = blueprint.color;

    const themeText = lang === 'hi' ? blueprint.hiTheme : blueprint.theme;
    const ideaText = lang === 'hi' ? blueprint.hiCentralIdea : blueprint.centralIdea;
    const hubLines = wrapSvgText(themeText, 17, 3);
    const ideaLines = wrapSvgText(ideaText, hasDevanagari(ideaText) ? 52 : 58, 2);

    // Lay out section chips across up to 2 rows.
    const chips = useMemo(() => {
      const out: Array<{ label: string; x: number; y: number; w: number }> = [];
      let x = 28;
      let y = 568;
      for (const label of blueprint.keySections) {
        const w = Math.round(label.length * 7.1 + 22);
        if (x + w > INFOGRAPHIC_WIDTH - 28) {
          if (y > 568) break;
          x = 28;
          y += 34;
        }
        out.push({ label, x, y, w });
        x += w + 8;
      }
      return out;
    }, [blueprint.keySections]);

    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${INFOGRAPHIC_WIDTH} ${INFOGRAPHIC_HEIGHT}`}
        width={INFOGRAPHIC_WIDTH}
        height={INFOGRAPHIC_HEIGHT}
        className={className}
        role="img"
        aria-label={`${blueprint.theme} interactive infographic with ${blueprint.nodes.length} key points`}
        style={{ fontFamily: FONT_STACK, width: '100%', height: 'auto', display: 'block' }}
      >
        <defs>
          <linearGradient id={`bg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0b1220" />
            <stop offset="55%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#111827" />
          </linearGradient>
          <radialGradient id={`hub-${uid}`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor={hexToRgba(color, 0.95)} />
            <stop offset="100%" stopColor={hexToRgba(color, 0.45)} />
          </radialGradient>
          <pattern id={`grid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(148,163,184,0.06)" strokeWidth="1" />
          </pattern>
          <pattern id={`mask-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="10" height="10" fill="rgba(15,23,42,0.9)" />
            <line x1="0" y1="0" x2="0" y2="10" stroke={hexToRgba(color, 0.35)} strokeWidth="4" />
          </pattern>
          <filter id={`glow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Backdrop */}
        <rect width={INFOGRAPHIC_WIDTH} height={INFOGRAPHIC_HEIGHT} rx="24" fill={`url(#bg-${uid})`} />
        <rect width={INFOGRAPHIC_WIDTH} height={INFOGRAPHIC_HEIGHT} rx="24" fill={`url(#grid-${uid})`} />
        <rect x="0" y="0" width={INFOGRAPHIC_WIDTH} height="6" fill={color} />

        {/* Header */}
        <text x="28" y="44" fontSize="24" fontWeight="800" fill="#f8fafc">
          {blueprint.icon} {themeText}
        </text>
        <text x="28" y="66" fontSize="12" fill="#94a3b8">
          {(() => {
            const sub = lang === 'bilingual' ? `${blueprint.hiTheme} · ${statute?.actNumber ?? ''}` : statute?.actNumber ?? '';
            return sub.length > 100 ? `${sub.slice(0, 99)}…` : sub;
          })()}
        </text>
        <rect x={INFOGRAPHIC_WIDTH - 210} y="22" width="182" height="28" rx="14" fill={hexToRgba(color, 0.18)} stroke={hexToRgba(color, 0.6)} />
        <text x={INFOGRAPHIC_WIDTH - 119} y="41" fontSize="12" fontWeight="700" fill={color} textAnchor="middle" fontFamily={MONO_STACK}>
          TOPIC {String(topicNumber).padStart(2, '0')} / {TOPIC_INFOGRAPHICS.length} · 6 POINTS
        </text>
        <text x={INFOGRAPHIC_WIDTH - 28} y="68" fontSize="10.5" fill="#64748b" textAnchor="end">
          VidhiSanhita · Interactive Learning Poster
        </text>

        {/* Connectors */}
        {blueprint.nodes.map((node, idx) => {
          const pos = NODE_POSITIONS[idx];
          if (!pos) return null;
          const ey = pos.y + CARD_H / 2;
          const ex = pos.side === 'left' ? pos.x + CARD_W : pos.x;
          const sx = pos.side === 'left' ? HUB.x - HUB.r * 0.92 : HUB.x + HUB.r * 0.92;
          const sy = HUB.y + (ey - HUB.y) * 0.32;
          const c1x = pos.side === 'left' ? sx - 70 : sx + 70;
          const c2x = pos.side === 'left' ? ex + 70 : ex - 70;
          const active = selectedNodeId === node.id || highlightNodeIds.includes(node.id);
          return (
            <g key={`conn-${node.id}`}>
              <path
                d={`M ${sx} ${sy} C ${c1x} ${sy}, ${c2x} ${ey}, ${ex} ${ey}`}
                fill="none"
                stroke={active ? color : hexToRgba(color, 0.4)}
                strokeWidth={active ? 3 : 2}
                strokeDasharray={active ? undefined : '6 6'}
              />
              <circle cx={ex} cy={ey} r="5" fill={color} />
              <circle cx={sx} cy={sy} r="4" fill="#f8fafc" />
            </g>
          );
        })}

        {/* Central Hub */}
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r + 14} fill={hexToRgba(color, 0.08)} stroke={hexToRgba(color, 0.25)} strokeDasharray="4 6" />
        <circle cx={HUB.x} cy={HUB.y} r={HUB.r} fill={`url(#hub-${uid})`} stroke="rgba(248,250,252,0.55)" strokeWidth="2" />
        <text x={HUB.x} y={HUB.y - 42} fontSize="34" textAnchor="middle">
          {blueprint.icon}
        </text>
        {hubLines.map((line, i) => (
          <text
            key={`hub-${i}`}
            x={HUB.x}
            y={HUB.y - 6 + i * 19 - (hubLines.length - 1) * 6}
            fontSize="15.5"
            fontWeight="800"
            fill="#ffffff"
            textAnchor="middle"
          >
            {line}
          </text>
        ))}
        <text x={HUB.x} y={HUB.y + 66} fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.85)" textAnchor="middle" fontFamily={MONO_STACK}>
          {quizMode ? `RECALL ${revealedNodeIds.length}/6` : 'CORE TOPIC'}
        </text>

        {/* Central idea ribbon */}
        <rect x="350" y="428" width="420" height="64" rx="14" fill="rgba(15,23,42,0.85)" stroke={hexToRgba(color, 0.45)} />
        <text x="560" y="446" fontSize="9.5" fontWeight="700" fill={color} textAnchor="middle" fontFamily={MONO_STACK}>
          {lang === 'hi' ? 'मुख्य विचार' : 'CENTRAL IDEA · मुख्य विचार'}
        </text>
        {ideaLines.map((line, i) => (
          <text key={`idea-${i}`} x="560" y={465 + i * 16} fontSize="12" fill="#e2e8f0" textAnchor="middle">
            {line}
          </text>
        ))}

        {/* Point Nodes */}
        {blueprint.nodes.map((node, idx) => {
          const pos = NODE_POSITIONS[idx];
          if (!pos) return null;
          const { x, y } = pos;
          const selected = selectedNodeId === node.id;
          const onCard = highlightNodeIds.includes(node.id);
          const viewed = viewedNodeIds.includes(node.id);
          const masked = quizMode && !revealedNodeIds.includes(node.id);
          const sectionLabel = nodeSection(node, lang);
          const pillW = Math.min(onCard ? 176 : 238, Math.round(sectionLabel.length * 7 + 18));
          const title = nodeTitle(node, lang);
          const point = nodePoint(node, lang);
          const isHi = hasDevanagari(point);
          const titleLines = wrapSvgText(title, 30, 1);
          const pointLines =
            lang === 'bilingual'
              ? wrapSvgText(point, 43, 2)
              : wrapSvgText(point, isHi ? 38 : 43, 3);

          return (
            <g
              key={node.id}
              data-node-id={node.id}
              role="button"
              tabIndex={0}
              aria-label={`${idx + 1}. ${node.section} — ${node.title}`}
              aria-pressed={selected}
              onClick={() => onNodeClick(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  onNodeClick(node.id);
                }
              }}
              style={{ cursor: 'pointer', outline: 'none' }}
            >
              <rect
                x={x}
                y={y}
                width={CARD_W}
                height={CARD_H}
                rx="16"
                fill={selected ? '#172036' : '#111a2e'}
                stroke={selected ? color : onCard ? '#fbbf24' : hexToRgba(color, 0.45)}
                strokeWidth={selected ? 3 : onCard ? 2.25 : 1.5}
                filter={selected ? `url(#glow-${uid})` : undefined}
              />
              <circle cx={x + 24} cy={y + 24} r="13" fill={color} />
              <text x={x + 24} y={y + 28.5} fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
                {idx + 1}
              </text>
              <rect x={x + 44} y={y + 12} width={pillW} height="24" rx="12" fill={hexToRgba(color, 0.2)} stroke={hexToRgba(color, 0.55)} />
              <text x={x + 44 + pillW / 2} y={y + 28.5} fontSize="11.5" fontWeight="700" fill="#f8fafc" textAnchor="middle" fontFamily={MONO_STACK}>
                {sectionLabel.length > 32 ? `${sectionLabel.slice(0, 31)}…` : sectionLabel}
              </text>
              {onCard && (
                <g>
                  <rect x={x + CARD_W - 70} y={y + 12} width="58" height="22" rx="11" fill="rgba(251,191,36,0.18)" stroke="#fbbf24" />
                  <text x={x + CARD_W - 41} y={y + 27} fontSize="9.5" fontWeight="800" fill="#fbbf24" textAnchor="middle" fontFamily={MONO_STACK}>
                    ★ CARD
                  </text>
                </g>
              )}

              {masked ? (
                <g>
                  <rect x={x + 14} y={y + 46} width={CARD_W - 28} height={CARD_H - 58} rx="10" fill={`url(#mask-${uid})`} stroke={hexToRgba(color, 0.4)} strokeDasharray="5 4" />
                  <text x={x + CARD_W / 2} y={y + 80} fontSize="14" fontWeight="800" fill="#f8fafc" textAnchor="middle">
                    {lang === 'hi' ? '❓ टैप कर उत्तर देखें' : '❓ Tap to reveal'}
                  </text>
                  <text x={x + CARD_W / 2} y={y + 100} fontSize="11" fill="#cbd5e1" textAnchor="middle">
                    {lang === 'hi' ? 'यह धारा क्या कहती है? पहले याद करें' : 'Recall what this section says first'}
                  </text>
                </g>
              ) : (
                <g>
                  {titleLines.map((line, i) => (
                    <text key={`t-${i}`} x={x + 16} y={y + 60 + i * 18} fontSize="15" fontWeight="800" fill="#f8fafc">
                      {line}
                    </text>
                  ))}
                  {lang === 'bilingual' && (
                    <text x={x + 16} y={y + 78} fontSize="12" fontWeight="700" fill="#fbbf24">
                      {wrapSvgText(node.hiTitle, 38, 1)[0]}
                    </text>
                  )}
                  {pointLines.map((line, i) => (
                    <text
                      key={`p-${i}`}
                      x={x + 16}
                      y={y + (lang === 'bilingual' ? 97 : 82) + i * 16}
                      fontSize="11.5"
                      fill="#cbd5e1"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              )}

              {viewed && (
                <g>
                  <circle cx={x + 35} cy={y + 13} r="6" fill="#10b981" stroke="#0b1220" strokeWidth="2" />
                  <path d={`M ${x + 32} ${y + 13} l 2 2 l 3.5 -4`} fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}

        {/* Important sections strip */}
        <line x1="28" y1="530" x2={INFOGRAPHIC_WIDTH - 28} y2="530" stroke="rgba(148,163,184,0.18)" />
        <text x="28" y="556" fontSize="11" fontWeight="800" fill={color} fontFamily={MONO_STACK}>
          {lang === 'hi' ? '📌 महत्वपूर्ण धाराएँ / अनुच्छेद' : '📌 IMPORTANT SECTIONS · महत्वपूर्ण धाराएँ'}
        </text>
        {chips.map((chip) => (
          <g key={`chip-${chip.label}`}>
            <rect x={chip.x} y={chip.y} width={chip.w} height="26" rx="13" fill="rgba(30,41,59,0.9)" stroke={hexToRgba(color, 0.5)} />
            <text x={chip.x + chip.w / 2} y={chip.y + 17.5} fontSize="11.5" fontWeight="700" fill="#e2e8f0" textAnchor="middle" fontFamily={MONO_STACK}>
              {chip.label}
            </text>
          </g>
        ))}
        <rect x="28" y="634" width={INFOGRAPHIC_WIDTH - 56} height="32" rx="10" fill={hexToRgba(color, 0.12)} stroke={hexToRgba(color, 0.4)} />
        <text x="44" y="655" fontSize="12.5" fontWeight="700" fill="#f8fafc">
          🧠 {lang === 'hi' ? 'स्मृति सूत्र' : 'Memory Trick'}: {blueprint.mnemonic.length > 120 ? `${blueprint.mnemonic.slice(0, 119)}…` : blueprint.mnemonic}
        </text>
      </svg>
    );
  }
);
InfographicSvg.displayName = 'InfographicSvg';

/* ────────────────────────────── EXPORT HELPERS ────────────────────────────── */

function serializeSvg(svg: SVGSVGElement, width: number, height: number): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  clone.removeAttribute('class');
  clone.setAttribute('style', `font-family: ${FONT_STACK};`);
  return new XMLSerializer().serializeToString(clone);
}

function triggerDownload(href: string, filename: string) {
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function downloadInfographicSvg(svg: SVGSVGElement, filename: string) {
  const markup = serializeSvg(svg, INFOGRAPHIC_WIDTH, INFOGRAPHIC_HEIGHT);
  const blob = new Blob([`<?xml version="1.0" encoding="UTF-8"?>\n${markup}`], {
    type: 'image/svg+xml;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  triggerDownload(url, filename);
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function downloadInfographicPng(svg: SVGSVGElement, filename: string, scale = 2): Promise<void> {
  return new Promise((resolve, reject) => {
    const width = INFOGRAPHIC_WIDTH * scale;
    const height = INFOGRAPHIC_HEIGHT * scale;
    const markup = serializeSvg(svg, width, height);
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas unsupported'));
        return;
      }
      ctx.fillStyle = '#0b1220';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('PNG export failed'));
          return;
        }
        const pngUrl = URL.createObjectURL(blob);
        triggerDownload(pngUrl, filename);
        setTimeout(() => URL.revokeObjectURL(pngUrl), 2000);
        resolve();
      }, 'image/png');
    };
    img.onerror = () => reject(new Error('Could not rasterize infographic'));
    img.src = url;
  });
}

/* ────────────────────────────── MAIN INTERACTIVE WIDGET ────────────────────────────── */

interface InteractiveFlashcardInfographicProps {
  blueprint: TopicInfographic;
  lang: LanguageMode;
  highlightNodeIds?: string[];
  viewedNodeIds?: string[];
  onNodeViewed?: (nodeId: string) => void;
  onJumpToProvision?: (statuteId: StatuteId, provisionId: string) => void;
  compact?: boolean;
}

export const InteractiveFlashcardInfographic: React.FC<InteractiveFlashcardInfographicProps> = ({
  blueprint,
  lang,
  highlightNodeIds = [],
  viewedNodeIds = [],
  onNodeViewed,
  onJumpToProvision,
  compact = false,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(highlightNodeIds[0] ?? blueprint.nodes[0].id);
  const [quizMode, setQuizMode] = useState(false);
  const [revealed, setRevealed] = useState<string[]>([]);
  const [lightbox, setLightbox] = useState(false);
  const [exporting, setExporting] = useState(false);
  const { supported: ttsSupported, speakingId, speak, stop } = useSpeechAloud();

  const topicNumber = TOPIC_INFOGRAPHICS.findIndex((t) => t.statuteId === blueprint.statuteId) + 1;
  const highlightKey = highlightNodeIds.join('|');

  // Reset interaction state when topic or card focus changes.
  useEffect(() => {
    setSelectedNodeId(highlightNodeIds[0] ?? blueprint.nodes[0].id);
    setRevealed([]);
    stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blueprint.statuteId, highlightKey]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const selectedIndex = Math.max(0, blueprint.nodes.findIndex((n) => n.id === selectedNodeId));
  const selectedNode = blueprint.nodes[selectedIndex];
  const selectedMasked = quizMode && !revealed.includes(selectedNode.id);

  const handleNodeClick = (nodeId: string) => {
    setSelectedNodeId(nodeId);
    if (quizMode && !revealed.includes(nodeId)) {
      setRevealed((r) => [...r, nodeId]);
    }
    onNodeViewed?.(nodeId);
  };

  const stepNode = (delta: number) => {
    const next = blueprint.nodes[(selectedIndex + delta + blueprint.nodes.length) % blueprint.nodes.length];
    setSelectedNodeId(next.id);
  };

  const fileBase = `vidhisanhita-${blueprint.statuteId}-infographic`;

  const handlePng = async () => {
    if (!svgRef.current) return;
    setExporting(true);
    try {
      await downloadInfographicPng(svgRef.current, `${fileBase}.png`);
    } catch {
      downloadInfographicSvg(svgRef.current, `${fileBase}.svg`);
    } finally {
      setExporting(false);
    }
  };

  const speechText = (node: InfographicNode) => {
    if (lang === 'hi') return `${node.hiSection}. ${node.hiTitle}. ${node.hiPoint}`;
    return `${node.section}. ${node.title}. ${node.point} Memory trick: ${node.trick}`;
  };

  const svgProps = {
    blueprint,
    lang,
    topicNumber,
    selectedNodeId,
    highlightNodeIds,
    viewedNodeIds,
    quizMode,
    revealedNodeIds: revealed,
    onNodeClick: handleNodeClick,
  };

  const toolbarBtn =
    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold border transition cursor-pointer';

  return (
    <div className="space-y-3" data-infographic="true">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setQuizMode((q) => !q);
              setRevealed([]);
            }}
            className={`${toolbarBtn} ${
              quizMode
                ? 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] border-[var(--accent-gold)]/50'
                : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
            }`}
            aria-pressed={quizMode}
          >
            {quizMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{lang === 'hi' ? (quizMode ? 'क्विज़ मोड चालू' : 'मुझसे पूछें (Quiz)') : quizMode ? 'Quiz Mode ON' : 'Quiz Me'}</span>
          </button>
          {quizMode && (
            <>
              <span className="font-mono-code text-[11px] text-[var(--accent-teal)] font-bold">
                {revealed.length}/{blueprint.nodes.length} {lang === 'hi' ? 'उत्तर खुले' : 'revealed'}
              </span>
              <button
                type="button"
                onClick={() => setRevealed(blueprint.nodes.map((n) => n.id))}
                className={`${toolbarBtn} bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]`}
              >
                {lang === 'hi' ? 'सभी दिखाएँ' : 'Reveal all'}
              </button>
              <button
                type="button"
                onClick={() => setRevealed([])}
                className={`${toolbarBtn} bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]`}
              >
                <RotateCcw className="w-3 h-3" />
                <span>{lang === 'hi' ? 'फिर से' : 'Reset'}</span>
              </button>
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLightbox(true)}
            className={`${toolbarBtn} bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]`}
            title="Fullscreen poster"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'बड़ा करें' : 'Zoom'}</span>
          </button>
          <button
            type="button"
            onClick={handlePng}
            disabled={exporting}
            className={`${toolbarBtn} bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent disabled:opacity-60`}
            title="Download high-resolution PNG (2240×1360)"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{exporting ? '…' : 'PNG'}</span>
          </button>
          <button
            type="button"
            onClick={() => svgRef.current && downloadInfographicSvg(svgRef.current, `${fileBase}.svg`)}
            className={`${toolbarBtn} bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]`}
            title="Download vector SVG poster"
          >
            <FileImage className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>
        </div>
      </div>

      {/* Poster */}
      <div className="rounded-2xl overflow-hidden border border-[var(--border-strong)] shadow-lg bg-[#0b1220]">
        <div className="overflow-x-auto">
          <div className={compact ? 'min-w-[680px]' : 'min-w-[760px]'}>
            <InfographicSvg ref={svgRef} {...svgProps} />
          </div>
        </div>
      </div>
      <p className="text-[11px] text-[var(--text-muted)] sm:hidden">
        {lang === 'hi' ? '← पोस्टर को स्वाइप करें →' : '← Swipe the poster sideways →'}
      </p>

      {/* Node inspector */}
      <div
        className="glass-card rounded-2xl p-4 sm:p-5 border-l-4 space-y-3"
        style={{ borderLeftColor: blueprint.color }}
        aria-live="polite"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center"
              style={{ backgroundColor: blueprint.color }}
            >
              {selectedIndex + 1}
            </span>
            <span className="font-mono-code text-xs px-2.5 py-1 rounded-full bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-bold">
              {lang === 'hi' ? selectedNode.hiSection : selectedNode.section}
            </span>
            {highlightNodeIds.includes(selectedNode.id) && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-400 border border-amber-400/40">
                ★ {lang === 'hi' ? 'इस कार्ड से जुड़ा' : 'Tested on this card'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => stepNode(-1)}
              className="p-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
              aria-label="Previous point"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepNode(1)}
              className="p-1.5 rounded-lg bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
              aria-label="Next point"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {selectedMasked ? (
          <div className="rounded-xl border border-dashed border-[var(--accent-gold)]/50 p-4 text-center space-y-2">
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {lang === 'hi'
                ? `${selectedNode.hiSection} के बारे में आप क्या जानते हैं? पहले मन में उत्तर सोचें।`
                : `What do you remember about ${selectedNode.section}? Say the answer in your head first.`}
            </p>
            <button
              type="button"
              onClick={() => handleNodeClick(selectedNode.id)}
              className="px-4 py-1.5 rounded-lg bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
            >
              {lang === 'hi' ? 'उत्तर दिखाएँ' : 'Reveal answer'}
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {lang !== 'hi' && (
              <>
                <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">{selectedNode.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{selectedNode.point}</p>
              </>
            )}
            {(lang === 'hi' || lang === 'bilingual') && (
              <>
                <h4
                  className={`font-hindi font-bold ${
                    lang === 'hi' ? 'text-lg text-[var(--text-primary)]' : 'text-sm text-[var(--accent-gold)]'
                  }`}
                >
                  {selectedNode.hiTitle}
                </h4>
                <p className="font-hindi text-sm text-[var(--accent-teal)] leading-relaxed">{selectedNode.hiPoint}</p>
              </>
            )}
            <div className="p-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
              <strong className="text-[var(--accent-gold)]">🧠 {lang === 'hi' ? 'परीक्षा ट्रिक' : 'Exam Trick'}: </strong>
              {selectedNode.trick}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {ttsSupported && !selectedMasked && (
            <button
              type="button"
              onClick={() => speak(selectedNode.id, speechText(selectedNode), lang === 'hi' ? 'hi' : 'en')}
              className={`${toolbarBtn} bg-[var(--bg-input)] text-[var(--text-primary)] border-[var(--border-subtle)]`}
            >
              {speakingId === selectedNode.id ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{speakingId === selectedNode.id ? (lang === 'hi' ? 'रोकें' : 'Stop') : lang === 'hi' ? '🔊 सुनें' : 'Listen'}</span>
            </button>
          )}
          {onJumpToProvision && (
            <button
              type="button"
              onClick={() => onJumpToProvision(blueprint.statuteId, selectedNode.provisionId)}
              className={`${toolbarBtn} text-white border-transparent`}
              style={{ backgroundColor: blueprint.color }}
            >
              <BookOpenCheck className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'रीडर में पूरी धारा खोलें' : 'Open Section in Reader'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Fullscreen lightbox */}
      {lightbox &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex flex-col p-3 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${blueprint.theme} infographic poster`}
            onClick={() => setLightbox(false)}
          >
            <div className="flex items-center justify-between text-white mb-3" onClick={(e) => e.stopPropagation()}>
              <span className="text-sm font-semibold">
                {blueprint.icon} {lang === 'hi' ? blueprint.hiTheme : blueprint.theme} ·{' '}
                {lang === 'hi' ? 'किसी बिंदु पर टैप करें' : 'Tap any point to inspect'}
              </span>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <div className="w-full max-w-[1500px] min-w-[900px]">
                <InfographicSvg {...svgProps} />
              </div>
            </div>
            <div
              className="mt-3 text-white/90 text-xs sm:text-sm max-w-4xl mx-auto text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <strong>{lang === 'hi' ? selectedNode.hiSection : selectedNode.section}:</strong>{' '}
              {selectedMasked
                ? lang === 'hi'
                  ? 'उत्तर देखने के लिए टैप करें'
                  : 'Tap the node to reveal'
                : lang === 'hi'
                ? selectedNode.hiPoint
                : selectedNode.point}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};
