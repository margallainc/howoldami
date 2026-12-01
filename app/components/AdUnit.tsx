'use client';

import { useEffect, useRef } from 'react';
import { SITE } from '../../lib/site';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

type Props = {
  /** Ad slot id from AdSense > Ads > By ad unit. Renders nothing when empty. */
  slot?: string;
  /** Reserved height in px so the page does not jump when the ad loads. */
  minHeight?: number;
  className?: string;
};

/**
 * Responsive display ad. The AdSense loader script is already included once in
 * layout.tsx, so this only pushes the slot. Without NEXT_PUBLIC_ADS_ENABLED=true and a slot id it renders nothing,
 * so it is safe to merge before any ad units exist.
 */
export default function AdUnit({ slot, minHeight = 280, className = '' }: Props) {
  const pushed = useRef(false);

  useEffect(() => {
    if (!SITE.adsEnabled || !slot || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blocked or script not ready */
    }
  }, [slot]);

  if (!SITE.adsEnabled || !slot) return null;

  return (
    <aside
      aria-label="Advertisement"
      className={`my-10 ${className}`}
      style={{ minHeight }}
    >
      <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--muted)] mb-2">
        Advertisement
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight }}
        data-ad-client={SITE.adsensePublisherId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
