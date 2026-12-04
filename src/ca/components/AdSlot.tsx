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
// Each slot has a unique ID (data-ad-slot) so different ad units don't
// duplicate. Falls back to a hidden no-op when ads are disabled — the page
// layout never breaks before AdSense approval.
// ════════════════════════════════════════════════════════════════════════════

import { useEffect } from 'react';
import { clsx } from '../lib/format';

export type AdFormat = 'auto' | 'rectangle' | 'horizontal' | 'banner' | 'inline' | 'sidebar';

export type AdPlacement = 'CommerceHelper_Sidebar' | 'CommerceHelper_Footer';

export interface AdSlotProps {
  /** AdSense numeric data-ad-slot id (from the AdSense dashboard) */
  slotId: string;
  /** Logical placement name, e.g. "CommerceHelper_Sidebar" */
  placementName: AdPlacement | string;
  /** Ad format: 'auto' for responsive auto ads */
  format?: AdFormat;
  className?: string;
}

const env: Partial<ImportMetaEnv> = import.meta.env ?? {};

export const adsEnabled = env.VITE_ADS_ENABLED === 'true';
export const adsClientId = env.VITE_ADS_CLIENT_ID ?? '';
export const adsSiteUrl = env.VITE_ADS_SITE_URL ?? '';

export const AdSlot = ({
  slotId,
  placementName,
  format = 'auto',
  className = '',
}: AdSlotProps) => {
  const isAdsEnabled = adsEnabled;
  const clientId = adsClientId;

  useEffect(() => {
    if (isAdsEnabled && clientId && slotId) {
      try {
        // Push the slot to AdSense so wpa.js renders it
        const w = window as unknown as { adsbygoogle?: unknown[] };
        w.adsbygoogle = w.adsbygoogle || [];
        w.adsbygoogle.push({});
      } catch (err) {
        console.error(`AdSense error (${placementName}):`, err);
      }
    }
  }, [isAdsEnabled, clientId, slotId, placementName]);

  // Ads disabled (before approval) → render nothing; layout stays clean
  if (!isAdsEnabled || !clientId) {
    return <div className={clsx('hidden', className)} data-ad-slot={slotId} aria-hidden="true" />;
  }

  const height =
    format === 'banner' || format === 'horizontal' ? 'h-24 sm:h-28' :
    format === 'rectangle' ? 'h-64' :
    format === 'sidebar' ? 'h-[600px] max-h-[80vh]' :
    'h-40';

  return (
    <div
      className={clsx(
        'ad-container overflow-hidden my-4 text-center',
        height,
        className
      )}
      data-ad-placement={placementName}
    >
      <span className="block text-[10px] uppercase tracking-wider text-slate-400 mb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};

/**
 * Global AdSense wpa.js loader. Call once from the App shell so the ad
 * script loads on every page. Safe to call multiple times — it dedupes.
 */
let _adLoaderLoaded = false;
export function loadAdScript() {
  if (_adLoaderLoaded || typeof document === 'undefined') return;
  if (!adsEnabled || !adsClientId) return;
  _adLoaderLoaded = true;

  // Google AdSense wpa.js — renders data-ad-client / data-ad-slot elements
  const script = document.createElement('script');
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsClientId}`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.onload = () => {
    (window as unknown as { google_ads_loaded?: boolean }).google_ads_loaded = true;
  };
  document.head.appendChild(script);
}
