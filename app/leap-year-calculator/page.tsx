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
