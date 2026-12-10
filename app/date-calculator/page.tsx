import type { Metadata } from 'next';
import Link from 'next/link';
import DateAddTool from '../components/DateAddTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Date Calculator: Add or Subtract Days, Months, Years',
  description:
    'What date is 30, 60 or 90 days from today? Add or subtract days, weeks, months or years from any date and see the exact resulting date and weekday.',
  alternates: { canonical: '/date-calculator' },
  openGraph: {
    title: 'Date Calculator: Add or Subtract Days, Months, Years',
    description: 'Add or subtract days, weeks, months or years from any date and get the exact resulting date.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What date is 90 days from today?',
    a: 'The &quot;From today&quot; panel above always shows the answers for 30, 60, 90 and 100 days from today. For any other number, enter it in the amount field with days as the unit and today as the start date.',
  },
  {
    q: 'How does adding months work when the month is shorter?',
    a: 'The result is clamped to the last day of the target month. One month after January 31 is February 28 (February 29 in a leap year), and one month after October 31 is November 30. The same rule applies when adding years to February 29.',
  },
  {
    q: 'Can I subtract time from a date?',
    a: 'Yes. Set the direction to &quot;before the start date&quot; to go backwards. For example, 90 days before today, or 18 months before a deadline.',
  },
  {
    q: 'How is this different from the days-between-dates calculator?',
    a: 'This calculator starts with one date and an amount of time and finds the resulting date. The days between dates calculator starts with two dates and finds the gap between them.',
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
        name: 'Date Calculator', url: 'https://secondsalive.com/date-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Date calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Add or Subtract Time From a Date
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Pick a start date, an amount and a unit to find the exact date days, weeks, months or years later, or earlier.
        </p>
      </section>

      <DateAddTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Date arithmetic without the calendar counting</h2>
        <p>
          Most date questions are one of two kinds: what date is some amount of time from now, or how much time sits between two dates. This page answers the first. Days and weeks shift by exact 24-hour blocks, so leap years are handled automatically. Months and years shift by whole calendar months, clamping to the end of the month when the target date does not exist.
        </p>
        <p>
          For the second kind, use the <Link href="/days-between-dates" className="underline">days between dates calculator</Link>. To count only working days, use the <Link href="/business-days-calculator" className="underline">business days calculator</Link>, and to measure from a date to today, the <Link href="/days-since-calculator" className="underline">days since calculator</Link>.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">When date arithmetic comes up</h2>
        <p><strong>Deadlines stated as a duration.</strong> Contracts, return windows and legal notices are often written as &quot;30 days from the date of purchase&quot; or &quot;90 days after signing&quot;. The exact end date depends on the months crossed, which is where mental arithmetic goes wrong. A 90-day window that starts in February is shorter in real terms than one that starts in August.</p>
        <p><strong>Medication and treatment schedules.</strong> Prescriptions and physiotherapy plans are commonly set in weeks. If a course starts on a Wednesday and runs six weeks, the last dose is the Wednesday five weeks and six days later, not &quot;sometime next month&quot;.</p>
        <p><strong>Events measured in months.</strong> A six-month review, a three-month check-in, a one-year anniversary: these shift by whole calendar months, which clamp at month ends. Starting 31 August and adding six months lands on 28 or 29 February, because no 31 February exists.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Days versus months: the two traps</h2>
        <p>The first trap is assuming a month has a fixed length. &quot;Add one month&quot; from 31 January is ambiguous by hand but has one answer here: the last day of February. The calculator always clamps to a real date rather than rolling into the next month.</p>
        <p>The second trap is counting inclusively. If something is due &quot;in 7 days&quot;, today is day 0 and the deadline is 7 days later. Counting today as day 1 shortens every deadline by one. When a deadline carries a cost, check which convention the other side uses; the <Link href="/days-between-dates" className="underline">days between dates calculator</Link> shows both counts.</p>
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

      <RelatedTools current="/date-calculator" />
    </>
  );
}
