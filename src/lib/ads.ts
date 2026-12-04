/**
 * Google AdSense integration — OFF unless the site owner configures it.
 *
 * Configure on Vercel (Project → Settings → Environment Variables, Production), then redeploy:
 *   VITE_ADSENSE_CLIENT       = ca-pub-XXXXXXXXXXXXXXXX   (required; your AdSense publisher ID)
 *   VITE_ADSENSE_SLOT_HOME    = 1234567890                (optional; display ad unit for the homepage)
 *   VITE_ADSENSE_SLOT_CONTENT = 1234567890                (optional; display ad unit under content pages)
 *   VITE_ADSENSE_SLOT_SIDEBAR = 1234567890                (optional; "CommerceHelper_Sidebar" — right rail, wide screens)
 *   VITE_ADSENSE_SLOT_FOOTER  = 1234567890                (optional; "CommerceHelper_Footer" — inside the site footer)
 *   VITE_ADS_ENABLED          = false                     (optional kill switch; anything else = on when configured)
 * VITE_ADS_CLIENT_ID is accepted as an alias of VITE_ADSENSE_CLIENT.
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

export type AdPlacement = 'home' | 'content' | 'sidebar' | 'footer';

/** Names used for the ad units in the AdSense dashboard (also emitted as data-ad-placement). */
export const AD_PLACEMENT_NAMES: Record<AdPlacement, string> = {
  home: 'VidhiSanhita_Home',
  content: 'VidhiSanhita_Content',
  sidebar: 'CommerceHelper_Sidebar',
  footer: 'CommerceHelper_Footer',
};

const SLOT_ENV: Record<AdPlacement, string> = {
  home: 'VITE_ADSENSE_SLOT_HOME',
  content: 'VITE_ADSENSE_SLOT_CONTENT',
  sidebar: 'VITE_ADSENSE_SLOT_SIDEBAR',
  footer: 'VITE_ADSENSE_SLOT_FOOTER',
};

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
  const off: AdsConfig = { enabled: false, client: '', publisherId: '', slots: {} };
  if ((env.VITE_ADS_ENABLED ?? '').trim().toLowerCase() === 'false') return off;
  const client = (env.VITE_ADSENSE_CLIENT || env.VITE_ADS_CLIENT_ID || '').trim();
  if (!CLIENT_RE.test(client)) return off;
  const slots: Partial<Record<AdPlacement, string>> = {};
  for (const placement of Object.keys(SLOT_ENV) as AdPlacement[]) {
    const value = (env[SLOT_ENV[placement]] ?? '').trim();
    if (SLOT_RE.test(value)) slots[placement] = value;
  }
  return { enabled: true, client, publisherId: client.replace(/^ca-/, ''), slots };
}

/** True when a placement has a slot ID — use it to avoid rendering empty wrappers (e.g. the rail). */
export const hasAdSlot = (placement: AdPlacement, config: AdsConfig = ADS_CONFIG): boolean =>
  config.enabled && Boolean(config.slots[placement]);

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
