'use client';

import { usePathname } from 'next/navigation';

const BASE = 'https://secondsalive.com';

const LABELS: Record<string, string> = {
  tools: 'Tools',
  blog: 'Blog',
  about: 'About',
  contact: 'Contact',
  embed: 'Embed',
  'privacy-policy': 'Privacy Policy',
  'terms-of-service': 'Terms of Service',
};

function label(seg: string): string {
  if (LABELS[seg]) return LABELS[seg];
  return seg.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export default function BreadcrumbSchema() {
  const pathname = usePathname() || '/';
  const segs = pathname.split('/').filter(Boolean);
  if (segs.length === 0) return null;
  const items = [{ name: 'Home', url: BASE }];
  segs.forEach((seg, i) => {
    items.push({ name: label(seg), url: `${BASE}/${segs.slice(0, i + 1).join('/')}` });
  });
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
