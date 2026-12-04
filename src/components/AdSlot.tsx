import React, { useEffect, useRef } from 'react';
import { ADS_CONFIG, AdPlacement, AdsConfig } from '../lib/ads';
import type { LanguageMode } from '../types/legal';

interface AdSlotProps {
  placement: AdPlacement;
  lang: LanguageMode;
  className?: string;
  /** Injected in tests; defaults to the build-time configuration. */
  config?: AdsConfig;
}

type AdsQueue = { push: (v: object) => void };

/**
 * One labelled, responsive AdSense display unit. Renders nothing unless both the publisher ID
 * and this placement's slot ID are configured (see src/lib/ads.ts).
 */
export const AdSlot: React.FC<AdSlotProps> = ({ placement, lang, className = '', config = ADS_CONFIG }) => {
  const insRef = useRef<HTMLModElement | null>(null);
  const slot = config.enabled ? config.slots[placement] : undefined;

  useEffect(() => {
    const el = insRef.current;
    if (!slot || !el || el.dataset.adsPushed === '1') return;
    el.dataset.adsPushed = '1';
    try {
      const w = window as unknown as { adsbygoogle?: AdsQueue | object[] };
      (w.adsbygoogle = (w.adsbygoogle as object[]) || []).push({});
    } catch {
      /* ad blocked or script not ready — the unit simply stays collapsed */
    }
  }, [slot]);

  if (!slot) return null;

  return (
    <aside className={`ad-slot ${className}`} aria-label={lang === 'hi' ? 'विज्ञापन' : 'Advertisement'}>
      <span className="ad-slot__label">{lang === 'hi' ? 'विज्ञापन' : lang === 'en' ? 'Advertisement' : 'Advertisement · विज्ञापन'}</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={config.client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
};
