// Single place for site-owner facts used on About, Contact, footer and policies.
// Owner-confirmed facts: operator, location, contact email. Bio wording was polished from the owner's one-line description.
export const SITE = {
  name: 'Seconds Alive',
  url: 'https://secondsalive.com',
  // Confirmed by the owner.
  contactEmail: 'info@townframe.ca',
  // Confirmed by the owner: the site is run by their agency.
  operatorName: 'Townframe',
  operatorLocation: 'Calgary, Canada',
  operatorBio:
    'Townframe is a Calgary-based web agency that helps people make their lives easy. We build simple, useful tools like these calculators, and we keep them accurate, free to use, and easy to understand.',
  // Public AdSense publisher id (already present in the page head and ads.txt).
  adsensePublisherId: 'ca-pub-3426561171885671',
  // Ad unit slot ids. Create ad units in AdSense, then set these as build env vars in
  // Cloudflare (NEXT_PUBLIC_ADSENSE_SLOT_RESULTS / _INCONTENT). Empty = no ad rendered.
  // Master switch. Ads render only when NEXT_PUBLIC_ADS_ENABLED=true, even if slot ids are set.
  // Keep it unset until AdSense approves the site.
  adsEnabled: process.env.NEXT_PUBLIC_ADS_ENABLED === 'true',
  adSlots: {
    results: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESULTS ?? '',
    inContent: process.env.NEXT_PUBLIC_ADSENSE_SLOT_INCONTENT ?? '',
  },
} as const;
