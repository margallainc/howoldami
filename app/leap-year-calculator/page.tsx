import type { Metadata } from 'next';
import Link from 'next/link';
import LeapYearTool from '../components/LeapYearTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Leap Year Checker: Is It a Leap Year? Next Leap Year',
  description:
    'Is 2026 a leap year? Check any year, see why it does or does not qualify, and find the previous and next leap years.',
  alternates: { canonical: '/leap-year-calculator' },
  openGraph: {
    title: 'Leap Year Checker: Is It a Leap Year? Next Leap Year',
    description: 'Check any year against the leap year rules and see the nearest leap years.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'Is 2026 a leap year?',
    a: 'No. 2026 is not divisible by 4, so it has 365 days and February 2026 has 28 days. The next leap year is 2028.',
  },
  {
    q: 'What is the leap year rule?',
    a: 'A year is a leap year if it is divisible by 4, except years divisible by 100, which are not leap years unless they are also divisible by 400. So 2024 and 2028 are leap years, 1900 was not, and 2000 was.',
  },
  {
    q: 'Why do leap years exist?',
    a: 'A tropical year, the time the Earth takes to orbit the Sun, is about 365.2422 days. The extra day every four years keeps the calendar aligned with the seasons, and the century rules correct the small remainder that the four-year cycle misses.',
  },
  {
    q: 'When is the next leap year and leap day?',
    a: 'After 2024, the next leap year is 2028, and its leap day is February 29, 2028. Leap years then follow every four years: 2032, 2036, 2040 and so on, with 2100 skipped by the century rule.',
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
        name: 'Leap Year Checker', url: 'https://secondsalive.com/leap-year-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Leap year checker</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Is It a Leap Year?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Check any year against the full leap year rule, and see the leap years around it.
        </p>
      </section>

      <LeapYearTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The rule, in one breath</h2>
        <p>
          Divisible by 4 is a leap year, except the century years, which are leap years only when divisible by 400. That is why 2000 had a February 29 but 1900 did not, and why 2100 will not. The checker applies the full rule, not just the every-four-years shortcut.
        </p>
        <p>
          A leap year changes every date count that crosses February 29: day numbers shift by one from March onward, and spans covering a leap day run a day longer. The <Link href="/day-of-year-calculator" className="underline">day of year calculator</Link> and the <Link href="/days-between-dates" className="underline">days between dates calculator</Link> both handle leap days automatically.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Why the rule exists</h2>
        <p>A year is not a whole number of days. One orbit of the Sun takes about 365.2422 days, so a calendar with only 365-day years drifts almost a quarter of a day per year. Left alone, the seasons would slide through the calendar by roughly a full month every 128 years, and midsummer would eventually land in December.</p>
        <p>Adding a day every four years fixes most of the drift but overshoots slightly: 365.25 is a touch longer than 365.2422. Dropping the leap day in three century years out of every four (1700, 1800, 1900 were skipped, 2000 was kept) brings the average year to 365.2425 days, close enough that the calendar stays aligned with the seasons for thousands of years.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Leap years around now</h2>
        <p>Every leap year from 1996 to 2048. The century year 2100 is the next one to break the every-four-years pattern: it is divisible by 4 but not by 400, so it will be a common year.</p>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
              <th className="py-2 pr-4 font-normal">Decade</th>
              <th className="py-2 font-normal">Leap years</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1990s</td><td className="py-2 text-[var(--text)]">1992, 1996</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">2000s</td><td className="py-2 text-[var(--text)]">2000, 2004, 2008</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">2010s</td><td className="py-2 text-[var(--text)]">2012, 2016</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">2020s</td><td className="py-2 text-[var(--text)]">2020, 2024, 2028</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">2030s</td><td className="py-2 text-[var(--text)]">2032, 2036</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">2040s</td><td className="py-2 text-[var(--text)]">2040, 2044, 2048</td></tr>
            <tr><td className="py-2 pr-4 text-[var(--text)]">Long gap</td><td className="py-2 text-[var(--text)]">2096 to 2104: eight years without a leap day, because 2100 is skipped</td></tr>
          </tbody>
        </table>
        <p>About 1 in 1,461 people is born on 29 February. In non-leap years most celebrate on 28 February or 1 March, and legal systems pick one of the two for official purposes.</p>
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
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.timeanddate.com/date/leapyear.html" target="_blank" rel="noopener noreferrer">timeanddate.com: Leap years - rules, the tropical year (365.242189 days) and century exceptions</a></li>
        </ul>
      </section>

      <RelatedTools current="/leap-year-calculator" />
    </>
  );
}
