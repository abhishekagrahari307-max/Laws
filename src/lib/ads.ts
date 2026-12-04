/**
 * Google AdSense integration — OFF unless the site owner configures it.
 *
 * Configure on Vercel (Project → Settings → Environment Variables, Production), then redeploy:
 *   VITE_ADSENSE_CLIENT       = ca-pub-XXXXXXXXXXXXXXXX   (required; your AdSense publisher ID)
 *   VITE_ADSENSE_SLOT_HOME    = 1234567890                (optional; display ad unit for the homepage)
 *   VITE_ADSENSE_SLOT_CONTENT = 1234567890                (optional; display ad unit under content pages)
 * With only the client ID set, AdSense "Auto ads" decides placement (enable it in the AdSense
 * dashboard). The build also emits /ads.txt and the `google-adsense-account` verification meta.
 *
 * Rules kept here on purpose:
 *  - Nothing renders and no Google script loads when unconfigured (no empty boxes, no tracking).
 *  - Ads never appear inside working tools (drafting editor, VidhiAI, quizzes, personal workspace)
 *    to avoid accidental clicks and to keep users' drafts free of third-party scripts nearby.
 *  - Every unit is labelled "Advertisement · विज्ञापन" and collapses if Google has no ad to show.
 */
import type { AppView } from '../types/legal';

export type AdPlacement = 'home' | 'content';

export interface AdsConfig {
  enabled: boolean;
  client: string;
  /** pub-XXXXXXXXXXXXXXXX form used in ads.txt. */
  publisherId: string;
  slots: Partial<Record<AdPlacement, string>>;
}

const CLIENT_RE = /^ca-pub-\d{10,20}$/;
const SLOT_RE = /^\d{6,20}$/;

export function parseAdsConfig(env: Record<string, string | undefined>): AdsConfig {
  const client = (env.VITE_ADSENSE_CLIENT ?? '').trim();
  if (!CLIENT_RE.test(client)) return { enabled: false, client: '', publisherId: '', slots: {} };
  const slots: Partial<Record<AdPlacement, string>> = {};
  const home = (env.VITE_ADSENSE_SLOT_HOME ?? '').trim();
  const content = (env.VITE_ADSENSE_SLOT_CONTENT ?? '').trim();
  if (SLOT_RE.test(home)) slots.home = home;
  if (SLOT_RE.test(content)) slots.content = content;
  return { enabled: true, client, publisherId: client.replace(/^ca-/, ''), slots };
}

/** ads.txt line for AdSense (f08c47fec0942fa0 is Google's published certification authority ID). */
export function renderAdsTxt(config: AdsConfig): string {
  return config.enabled ? `google.com, ${config.publisherId}, DIRECT, f08c47fec0942fa0\n` : '';
}

/** Screens where a content ad may appear under the page. Tools and personal data are excluded. */
export const AD_FREE_VIEWS: ReadonlySet<AppView> = new Set<AppView>([
  'draft-studio',
  'drafts',
  'ai-assistant',
  'workspace',
  'mcq',
  'flashcards',
]);

export const viewAllowsAds = (view: AppView): boolean => !AD_FREE_VIEWS.has(view);

export const ADS_CONFIG: AdsConfig = parseAdsConfig(
  (import.meta.env as unknown as Record<string, string | undefined> | undefined) ?? {}
);

const SCRIPT_ID = 'adsbygoogle-loader';

/** Loads adsbygoogle.js once, after the page is idle, only when ads are configured. */
export function loadAdsenseScript(config: AdsConfig = ADS_CONFIG): void {
  if (!config.enabled || typeof document === 'undefined' || document.getElementById(SCRIPT_ID)) return;
  const inject = () => {
    if (document.getElementById(SCRIPT_ID)) return;
    const s = document.createElement('script');
    s.id = SCRIPT_ID;
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(config.client)}`;
    document.head.appendChild(s);
  };
  const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
  if (w.requestIdleCallback) w.requestIdleCallback(inject, { timeout: 4000 });
  else window.setTimeout(inject, 2500);
}
