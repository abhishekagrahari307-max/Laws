// Dependency-free SVG charts (keeps the bundle small — no recharts needed).
import type { ReactNode } from 'react';

export function LineChart({
  data,
  height = 160,
  color = 'var(--accent)',
  area = true,
}: {
  data: number[];
  height?: number;
  color?: string;
  area?: boolean;
}) {
  const w = 320;
  const h = height;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const step = data.length > 1 ? w / (data.length - 1) : w;
  const pts = data.map((v, i) => [i * step, h - 12 - ((v - min) / range) * (h - 24)]);
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  const areaPath = `${line} L${w},${h} L0,${h} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height }}>
      {area && <path d={areaPath} fill={color} opacity={0.12} />}
      <path d={line} fill="none" stroke={color} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={2.6} fill={color} />
      ))}
    </svg>
  );
}

export function BarChart({
  data,
  height = 200,
}: {
  data: { label: string; value: number; color?: string }[];
  height?: number;
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="flex items-end gap-2" style={{ height }}>
      {data.map((d) => (
        <div key={d.label} className="flex flex-1 flex-col items-center justify-end gap-1">
          <div className="text-[10px] font-semibold text-[var(--text-secondary)]">{d.value}%</div>
          <div
            className="w-full rounded-t-md"
            style={{ height: `${(d.value / max) * (height - 40)}px`, background: d.color || 'var(--accent)' }}
          />
          <div className="text-[9px] text-[var(--text-muted)]">{d.label}</div>
        </div>
      ))}
    </div>
  );
}

export function Donut({
  value,
  size = 120,
  color = 'var(--accent)',
  label,
}: {
  value: number;
  size?: number;
  color?: string;
  label?: ReactNode;
}) {
  const r = size / 2 - 10;
  const c = 2 * Math.PI * r;
  const off = c * (1 - Math.max(0, Math.min(100, value)) / 100);
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={10} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={10} strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round" />
      </svg>
      <div className="absolute text-center">
        <div className="text-xl font-bold" style={{ color }}>{label ?? `${Math.round(value)}%`}</div>
      </div>
    </div>
  );
}

export function Sparkline({ data, color = 'var(--accent)' }: { data: number[]; color?: string }) {
  const w = 100;
  const h = 28;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const step = data.length > 1 ? w / (data.length - 1) : w;
  const line = data.map((v, i) => `${i === 0 ? 'M' : 'L'}${(i * step).toFixed(1)},${(h - ((v - min) / range) * h).toFixed(1)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" preserveAspectRatio="none" style={{ height: h }}>
      <path d={line} fill="none" stroke={color} strokeWidth={2} />
    </svg>
  );
}
