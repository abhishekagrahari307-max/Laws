// ════════════════════════════════════════════════════════════════════════════
// Commerce Helper — Ads system
//
// Reusable, toggleable ad slots for monetization (Google AdSense, Grow.sh,
// Media.net, Ezoic, etc.). Ads are OFF by default so the site works clean
// out of the box. Turn them on by setting a client ID + enabling the slot.
//
// Configure via Vite env vars (in Vercel → Settings → Environment Variables):
//   VITE_ADS_ENABLED=true              → master switch for all ads
//   VITE_ADS_CLIENT_ID=ca-xxxxxxxx-x   → your AdSense client ID
//   VITE_ADS_SITE_URL=https://...      → your site URL (AdSense requirement)
//
// Each slot has a unique ID so different ad units don't duplicate.
// Falls back gracefully to a hidden placeholder when ads are disabled.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect, useRef } from 'react';
import { Icon } from './icons';
import { clsx } from '../lib/format';

export type AdFormat = 'banner' | 'rectangle' | 'inline' | 'sidebar';

export interface AdSlotProps {
  /** Unique slot id, e.g. "dashboard-hero" — prevents duplicate ad units */
  id: string;
  format: AdFormat;
  className?: string;
}

const env: Partial<ImportMetaEnv> = import.meta.env ?? {};

export const adsEnabled = env.VITE_ADS_ENABLED === 'true';
export const adsClientId = env.VITE_ADS_CLIENT_ID ?? '';
export const adsSiteUrl = env.VITE_ADS_SITE_URL ?? '';

/**
 * Registers an ad slot with the AdSense auto-ads system. The global wpa.js
 * script (loaded by loadAdScript) handles actual rendering; here we just
 * ensure the slot id is tracked to avoid duplicates.
 */
function pushAdUnit(slotId: string) {
  const w = window as unknown as { google_ads_slots?: Record<string, boolean> };
  if (!w.google_ads_slots) w.google_ads_slots = {};
  if (w.google_ads_slots[slotId]) return; // already registered
  if (!adsClientId) return;
  w.google_ads_slots[slotId] = true;
}

export function AdSlot({ id, format, className }: AdSlotProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (adsEnabled && adsClientId) pushAdUnit(id);
  }, [id]);

  // When ads are off, render nothing (clean layout, zero ad space used)
  if (!adsEnabled || !adsClientId) {
    return <div className={clsx('hidden', className)} data-ad-slot={id} aria-hidden="true" />;
  }

  const height =
    format === 'banner' ? 'h-24 sm:h-28' :
    format === 'rectangle' ? 'h-64' :
    format === 'sidebar' ? 'h-[600px] max-h-[80vh]' :
    'h-40';

  return (
    <div
      ref={ref}
      className={clsx(
        'flex items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]',
        height,
        className
      )}
      data-ad-slot={id}
      data-ad-format={format}
    >
      <div className="flex flex-col items-center gap-1 text-[var(--text-muted)]">
        <Icon name="Flag" size={18} />
        <span className="text-[11px] font-medium">Ad · {format}</span>
      </div>
    </div>
  );
}

/**
 * Global AdSense wpa.js loader. Call once from the App shell so the ad
 * script loads on every page. Safe to call multiple times — it dedupes.
 */
let _adLoaderLoaded = false;
export function loadAdScript() {
  if (_adLoaderLoaded || typeof document === 'undefined') return;
  if (!adsEnabled || !adsClientId) return;
  _adLoaderLoaded = true;

  // Google AdSense wpa.js — auto-injects ads matching data-ad-client elements
  const script = document.createElement('script');
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClientId}`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.onload = () => {
    (window as unknown as { google_ads_loaded?: boolean }).google_ads_loaded = true;
  };
  document.head.appendChild(script);
}
