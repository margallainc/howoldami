'use client';

import { usePathname } from 'next/navigation';
import AdUnit from './AdUnit';
import { SITE } from '../../lib/site';

// Pages that must never show ads (policy and navigation pages, embeds, blog handled in BlogChrome).
const NO_AD = ['/', '/about', '/contact', '/privacy-policy', '/terms-of-service', '/tools', '/embed', '/blog'];

/**
 * One ad slot below the main content of calculator pages. Renders nothing unless
 * NEXT_PUBLIC_ADS_ENABLED=true and a results slot id is set, so it is off until AdSense approves.
 */
export default function SiteAd() {
  const path = (usePathname() ?? '/').replace(/\/$/, '') || '/';
  if (NO_AD.some((p) => path === p || (p === '/blog' && path.startsWith('/blog')))) return null;
  return <AdUnit slot={SITE.adSlots.results} minHeight={280} />;
}
