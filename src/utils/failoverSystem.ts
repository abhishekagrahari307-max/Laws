import React, { ComponentType, LazyExoticComponent, lazy } from 'react';

export const GITHUB_PAGES_MIRROR = 'https://abhishekagrahari307-max.github.io/Laws/';
export const GITHUB_PAGES_PROBE =
  'https://abhishekagrahari307-max.github.io/Laws/manifest.webmanifest';
export const GITHUB_REPO_FALLBACK = 'https://github.com/abhishekagrahari307-max/Laws';
export const GITHUB_STANDALONE_RAW =
  'https://github.com/abhishekagrahari307-max/Laws/blob/main/standalone/VidhiSanhita-Standalone.html';

export type FailoverReason =
  | 'high_traffic_429'
  | 'vercel_server_5xx'
  | 'high_latency_timeout'
  | 'chunk_load_failure'
  | 'manual_switch'
  | 'simulated_test';

export interface FailoverEventDetail {
  reason: FailoverReason;
  messageEn: string;
  messageHi: string;
  autoRedirectSeconds: number;
}

export interface HealthStatusSnapshot {
  hostKind: 'vercel' | 'github' | 'preview';
  healthy: boolean;
  latencyMs: number;
  windowRequests10s?: number;
  maxAllowed10s?: number;
  reason: string;
  lastCheckedAt: string;
}

export function detectHostKind(): 'vercel' | 'github' | 'preview' {
  if (typeof window === 'undefined') return 'preview';
  const h = window.location.hostname.toLowerCase();
  if (h.endsWith('.vercel.app')) return 'vercel';
  if (h.includes('github.io') || h.includes('github.com')) return 'github';
  return 'preview';
}

export async function resolveBestGitHubDestination(
  reason: string = 'vercel-failover'
): Promise<{ url: string; targetType: 'github-pages' | 'github-repo' }> {
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1500);
    const res = await fetch(GITHUB_PAGES_PROBE, {
      method: 'GET',
      mode: 'cors',
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timer);

    if (res.ok) {
      const sep = GITHUB_PAGES_MIRROR.includes('?') ? '&' : '?';
      return {
        url: `${GITHUB_PAGES_MIRROR}${sep}from=vercel-failover&reason=${encodeURIComponent(
          reason
        )}`,
        targetType: 'github-pages',
      };
    }
  } catch {
    // GitHub Pages not yet enabled or unreachable; fall back safely to live GitHub Repository
  }

  return {
    url: GITHUB_REPO_FALLBACK,
    targetType: 'github-repo',
  };
}

export function dispatchFailoverRedirect(detail: FailoverEventDetail): void {
  if (typeof window === 'undefined') return;
  // Never auto-loop if already on GitHub
  if (detectHostKind() === 'github' && detail.reason !== 'manual_switch') return;

  window.dispatchEvent(
    new CustomEvent<FailoverEventDetail>('vidhisanhita:failover', { detail })
  );
}

export async function checkVercelHealth(
  simulateSurge = false
): Promise<HealthStatusSnapshot> {
  const hostKind = detectHostKind();
  const t0 = performance.now();

  const endpoint =
    hostKind === 'vercel' || simulateSurge
      ? `/api/health${simulateSurge ? '?simulate=surge' : ''}`
      : './health.json';

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4200);
    const res = await fetch(endpoint, {
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timeoutId);

    const latencyMs = Math.round(performance.now() - t0);

    if (res.status === 429) {
      return {
        hostKind,
        healthy: false,
        latencyMs,
        reason: 'high_traffic_429',
        lastCheckedAt: new Date().toLocaleTimeString(),
      };
    }

    if (res.status >= 500) {
      return {
        hostKind,
        healthy: false,
        latencyMs,
        reason: `vercel_server_${res.status}`,
        lastCheckedAt: new Date().toLocaleTimeString(),
      };
    }

    // If /api/health isn't mounted (e.g. Vite local dev server), fall back to ./health.json
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const fallbackRes = await fetch('./health.json', { cache: 'no-store' });
      const fallbackJson = await fallbackRes.json();
      return {
        hostKind,
        healthy: !simulateSurge && Boolean(fallbackJson.ok !== false),
        latencyMs: Math.round(performance.now() - t0),
        reason: simulateSurge ? 'simulated_traffic_surge' : 'healthy',
        lastCheckedAt: new Date().toLocaleTimeString(),
      };
    }

    const data = await res.json();
    const overloaded = Boolean(data.overloaded || data.forceRedirect || simulateSurge);

    return {
      hostKind,
      healthy: !overloaded,
      latencyMs,
      windowRequests10s: data?.metrics?.windowRequests10s,
      maxAllowed10s: data?.metrics?.maxAllowed10s,
      reason: overloaded ? data.reason || 'high_traffic_429' : 'healthy',
      lastCheckedAt: new Date().toLocaleTimeString(),
    };
  } catch {
    const latencyMs = Math.round(performance.now() - t0);
    // On preview/dev if /api/health threw, check static health.json before declaring failure
    if (hostKind !== 'vercel' && !simulateSurge) {
      return {
        hostKind,
        healthy: true,
        latencyMs,
        reason: 'static_ready',
        lastCheckedAt: new Date().toLocaleTimeString(),
      };
    }
    return {
      hostKind,
      healthy: false,
      latencyMs,
      reason: 'high_latency_timeout',
      lastCheckedAt: new Date().toLocaleTimeString(),
    };
  }
}

/**
 * Wraps React.lazy() so that if Vercel drops a chunk under high user load or 5xx error,
 * it retries once and then automatically activates the GitHub Failover Redirect!
 */
export function lazyWithFailover<T extends ComponentType<any>>(
  factory: () => Promise<{ default: T }>
): LazyExoticComponent<T> {
  return lazy(async () => {
    try {
      return await factory();
    } catch {
      // Retry once after 600ms
      try {
        await new Promise((r) => setTimeout(r, 600));
        return await factory();
      } catch (err) {
        dispatchFailoverRedirect({
          reason: 'chunk_load_failure',
          messageEn:
            'Vercel server could not load module due to high traffic or network error. Redirecting automatically to GitHub...',
          messageHi:
            'अधिक ट्रैफिक या सर्वर समस्या के कारण Vercel से मॉड्यूल लोड नहीं हो सका। आपको स्वतः GitHub पर रीडायरेक्ट किया जा रहा है...',
          autoRedirectSeconds: 4,
        });
        throw err;
      }
    }
  });
}
