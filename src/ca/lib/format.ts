export function clsx(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(' ');
}

export function pct(n: number): string {
  return `${Math.round(n)}%`;
}

export function rupee(n: number): string {
  return '₹' + n.toLocaleString('en-IN');
}

export function formatDate(d: string | Date): string {
  const dt = typeof d === 'string' ? new Date(d) : d;
  return dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function relativeTime(d: string | Date): string {
  const dt = typeof d === 'string' ? new Date(d) : d;
  const diff = Date.now() - dt.getTime();
  const h = Math.floor(diff / 3_600_000);
  if (h < 1) return 'just now';
  if (h < 24) return `${h}h ago`;
  const d2 = Math.floor(h / 24);
  if (d2 < 30) return `${d2}d ago`;
  return formatDate(dt);
}
