import type { MetadataRoute } from 'next';
import dates from './sitemap-dates.json';

const BASE = 'https://secondsalive.com';

// Per-route last-modified dates, regenerated from git history by
// scripts/gen-sitemap-dates.mjs on every build (prebuild hook).
const lastmod = (path: string): { lastModified?: string } => {
  const d = (dates as Record<string, string>)[path];
  return d ? { lastModified: d } : {};
};

// Indexable pages only. /age-in-days redirects, so it is excluded.
const calculators = [
  'days-old-calculator',
  'hours-old-calculator',
  'seconds-old-calculator',
  'weeks-old-calculator',
  'heartbeats-since-birth',
  'what-day-was-i-born',
  'next-birthday-countdown',
  'life-expectancy-calculator',
  'age-difference-calculator',
  'days-between-dates',
  'age-milestone-calculator',
  'age-on-date-calculator',
  'days-until-i-turn',
  'business-days-calculator',
  'retirement-countdown-calculator',
  'billion-seconds-old',
  'minutes-old-calculator',
  'months-old-calculator',
  'zodiac-sign-calculator',
  'chinese-zodiac-sign-calculator',
  'generation-calculator',
  'dog-years-calculator',
  'pregnancy-weeks-calculator',
  'half-birthday-calculator',
  'korean-age-calculator',
  'birthstone-calculator',
  'days-since-calculator',
  'week-of-year-calculator',
  'date-calculator',
  'day-of-year-calculator',
  'leap-year-calculator',
  'conception-calculator',
  'golden-birthday-calculator',
  'planet-age-calculator',
  'sleep',
  'christmas-countdown',
  'new-year-countdown',
  'anniversary-calculator',
];
const blogPosts = [
  'birth-month-personality',
  'birthday-facts-and-statistics',
  'dog-years-to-human-years',
  'heartbeats-in-a-lifetime',
  'how-many-weeks-pregnant-am-i',
  'how-to-calculate-your-exact-age',
  'life-expectancy-by-country',
  'milestone-birthdays',
  'what-generation-am-i',
  'zodiac-sign-by-birthday',
];
const info = ['tools', 'embed', 'about', 'contact', 'privacy-policy', 'terms-of-service'];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: BASE, ...lastmod('/'), changeFrequency: 'weekly', priority: 1 },
    ...calculators.map((p) => ({ url: `${BASE}/${p}`, ...lastmod(`/${p}`), changeFrequency: 'monthly' as const, priority: 0.8 })),
    { url: `${BASE}/blog`, ...lastmod('/blog'), changeFrequency: 'weekly' as const, priority: 0.7 },
    ...blogPosts.map((p) => ({ url: `${BASE}/blog/${p}`, ...lastmod(`/blog/${p}`), changeFrequency: 'monthly' as const, priority: 0.6 })),
    ...info.map((p) => ({ url: `${BASE}/${p}`, ...lastmod(`/${p}`), changeFrequency: 'yearly' as const, priority: 0.3 })),
  ];
}
