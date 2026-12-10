import type { Metadata } from 'next';
import Link from 'next/link';
import WeekOfYearTool from '../components/WeekOfYearTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'What Week of the Year Is It? Week Number Calculator',
  description:
    'What week is it? Find the ISO week number for today or any date, the ISO week-year, how many weeks the year has and how many are left.',
  alternates: { canonical: '/week-of-year-calculator' },
  openGraph: {
    title: 'What Week of the Year Is It? Week Number Calculator',
    description: 'The ISO week number for today or any date, with the weeks left in the year.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What week of the year is it right now?',
    a: 'The calculator above loads with today\u2019s date filled in, so the week number you see on arrival is the current ISO week. Weeks run Monday to Sunday, and week 1 is the week containing the year\u2019s first Thursday.',
  },
  {
    q: 'How are week numbers calculated?',
    a: 'This calculator uses the ISO 8601 week date system, the standard used in most of the world. Weeks start on Monday, and week 1 of a year is the week that contains January 4, which is always the week with the year\u2019s first Thursday.',
  },
  {
    q: 'Why does January 1 sometimes belong to week 52 of the previous year?',
    a: 'Because ISO weeks always run Monday to Sunday and belong to the year that holds their Thursday. When January 1 falls on a Friday, Saturday or Sunday, it is part of the last week of the previous ISO year. For example, January 1, 2027 is a Friday, so it sits in week 53 of ISO year 2026.',
  },
  {
    q: 'Can a year have 53 weeks?',
    a: 'Yes. An ISO year has 53 weeks when it starts on a Thursday, or on a Wednesday in a leap year; otherwise it has 52. The year 2026 has 53 weeks. Other systems, like the US convention where weeks start on Sunday, can number weeks differently, so the same date can carry different week numbers in different systems.',
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Week of Year Calculator', url: 'https://secondsalive.com/week-of-year-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Week of year calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Week Is It?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          The ISO week number for today, or for any date you enter, plus how many weeks the year holds and how many are left.
        </p>
      </section>

      <WeekOfYearTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How week numbering works</h2>
        <p>
          Most of the world numbers weeks with ISO 8601: weeks run Monday to Sunday, and week 1 is the week containing the year&apos;s first Thursday. That rule keeps every week fully inside one ISO year, which is why early January dates can still belong to the previous year&apos;s last week, and late December dates can already be week 1 of the next.
        </p>
        <p>
          Years mostly have 52 weeks; some have 53. For the count of days between dates instead of weeks, use the <Link href="/days-between-dates" className="underline">days between dates calculator</Link>, and for your life in weeks, the <Link href="/weeks-old-calculator" className="underline">weeks old calculator</Link>.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Who uses week numbers</h2>
        <p>Week numbers are working infrastructure. Manufacturers plan production and delivery by week (&quot;ships week 14&quot;), because a week is precise enough for logistics and robust to weekends and holidays. Schools and universities number teaching weeks. Finance and payroll teams reconcile in weekly periods, and many European diaries print the week number beside every week of the year.</p>
        <p>The edge cases are the reason a calculator exists. 1 January 2027 is a Friday, so it belongs to ISO week 53 of 2026, not week 1 of 2027. The US convention (weeks starting Sunday, week 1 contains January 1) and the ISO convention disagree by a week around New Year, which is why software that mixes them occasionally books meetings into the wrong week. This page follows ISO 8601 throughout.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">{f.q}</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <p className="mb-3">Week numbers follow the ISO 8601 week date system: weeks run Monday to Sunday, and week 1 is the week containing the year&apos;s first Thursday (equivalently, January 4).</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.iso.org/iso-8601-date-and-time-format.html" target="_blank" rel="noopener noreferrer">ISO: ISO 8601 date and time format</a></li>
        </ul>
      </section>

      <RelatedTools current="/week-of-year-calculator" />
    </>
  );
}
