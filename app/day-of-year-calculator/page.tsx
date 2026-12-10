import type { Metadata } from 'next';
import Link from 'next/link';
import DayOfYearTool from '../components/DayOfYearTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'What Day of the Year Is It? Day Number Calculator',
  description:
    'What day of the year is today? Find the day number for any date, how many days are left in the year and what percent of the year has passed.',
  alternates: { canonical: '/day-of-year-calculator' },
  openGraph: {
    title: 'What Day of the Year Is It? Day Number Calculator',
    description: 'The day number of any date, with days left and percent of the year gone.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What day of the year is it today?',
    a: 'The calculator above loads with today\u2019s date filled in, so the day number shown on arrival is today\u2019s. January 1 is day 1 and December 31 is day 365, or 366 in a leap year.',
  },
  {
    q: 'How do you calculate the day of the year?',
    a: 'Count the days from January 1 up to and including the date. Every date has a fixed number in non-leap years: February 1 is always day 32, July 1 is day 182, December 31 is day 365. From February 29 onward, leap years shift every number up by one.',
  },
  {
    q: 'What is the halfway day of the year?',
    a: 'July 2 at noon is the midpoint of a non-leap year: 182 days before it and 182 after. In a leap year, with 366 days, the midpoint falls at the start of July 2.',
  },
  {
    q: 'Is the day number the same as the week number?',
    a: 'No. The day number counts single days from January 1. The week number counts ISO weeks of seven days, Monday to Sunday. The week of year calculator shows the ISO week for any date.',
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
        name: 'Day of Year Calculator', url: 'https://secondsalive.com/day-of-year-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Day of year calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Day of the Year Is It?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          The day number for today or any date, the days left in the year and the share of the year already gone.
        </p>
      </section>

      <DayOfYearTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Where today sits in the year</h2>
        <p>
          A day number counts the year straight through: January 1 is day 1, and December 31 is day 365, or 366 when February has 29 days. It is the format behind &quot;Julian dates&quot; used in logistics, astronomy and a lot of date stamps on packaging.
        </p>
        <p>
          For the week number instead, see the <Link href="/week-of-year-calculator" className="underline">week of year calculator</Link>. To check whether a year has 365 or 366 days, use the <Link href="/leap-year-calculator" className="underline">leap year checker</Link>.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Day numbers worth knowing</h2>
        <p>A handful of dates have day numbers people look up again and again. In a leap year, everything from March onward shifts up by one.</p>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
              <th className="py-2 pr-4 font-normal">Date</th>
              <th className="py-2 pr-4 font-normal">Day (common year)</th>
              <th className="py-2 font-normal">Day (leap year)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1 January</td><td className="py-2 pr-4 text-[var(--text)]">1</td><td className="py-2 text-[var(--text)]">1</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">14 February</td><td className="py-2 pr-4 text-[var(--text)]">45</td><td className="py-2 text-[var(--text)]">45</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1 March</td><td className="py-2 pr-4 text-[var(--text)]">60</td><td className="py-2 text-[var(--text)]">61</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1 July (mid-year)</td><td className="py-2 pr-4 text-[var(--text)]">182</td><td className="py-2 text-[var(--text)]">183</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1 October</td><td className="py-2 pr-4 text-[var(--text)]">274</td><td className="py-2 text-[var(--text)]">275</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">25 December</td><td className="py-2 pr-4 text-[var(--text)]">359</td><td className="py-2 text-[var(--text)]">360</td></tr>
            <tr><td className="py-2 pr-4 text-[var(--text)]">31 December</td><td className="py-2 pr-4 text-[var(--text)]">365</td><td className="py-2 text-[var(--text)]">366</td></tr>
          </tbody>
        </table>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Why anyone counts days this way</h2>
        <p>The format is genuinely practical. Manufacturers stamp food and medicine with a Julian-style day number because &quot;day 214&quot; has no month-day ambiguity and no localisation problem. Astronomers use a continuous day count so that time differences are simple subtraction, with no months or leap years to reconcile. And the &quot;share of year gone&quot; figure turns the date into a progress bar: day 91 of 365 means a quarter of the year is spent, which is a brisker way to feel time passing than any calendar grid.</p>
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
        <p className="mb-3">Day numbers count days from January 1 (day 1). Leap-year behavior follows the Gregorian calendar rules.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.timeanddate.com/date/leapyear.html" target="_blank" rel="noopener noreferrer">timeanddate.com: Leap years and the Gregorian calendar rules</a></li>
        </ul>
      </section>

      <RelatedTools current="/day-of-year-calculator" />
    </>
  );
}
