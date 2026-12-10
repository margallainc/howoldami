import type { Metadata } from 'next';
import Link from 'next/link';
import DaysSinceTool from '../components/DaysSinceTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Days Since Calculator: Days Since or Until Any Date',
  description:
    'How many days since a date, or how many days until one? Enter any past or future date for the full day count, the weeks and the years-months-days breakdown.',
  alternates: { canonical: '/days-since-calculator' },
  openGraph: {
    title: 'Days Since Calculator: Days Since or Until Any Date',
    description: 'Count the days since any past date, or count down the days until a future one.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How do I calculate days since a date?',
    a: 'Enter the date above. The calculator counts the whole days from that date to today, including leap days automatically. If you pick a date in the future, it counts down the days until it instead.',
  },
  {
    q: 'Does the count include today or the start date?',
    a: 'The count is the number of full days between the two dates. From a Monday to the following Monday is 7 days, so the start day itself is not counted and today is counted only once the day has fully elapsed. A date of today gives zero.',
  },
  {
    q: 'What can I use a days-since counter for?',
    a: 'Common uses: anniversaries of a wedding or a first day at a job, days since quitting a habit, days since an event for a streak, or counting down to a vacation, a deadline or a holiday. One field handles both directions.',
  },
  {
    q: 'How is this different from the days-between-dates calculator?',
    a: 'This page always measures against today, so the count changes every day. The days between dates calculator measures between any two dates you choose.',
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
        name: 'Days Since Calculator', url: 'https://secondsalive.com/days-since-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Days since calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Days Since? Or Until?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter any date. A past date gives the days since it happened; a future date gives the countdown in days.
        </p>
      </section>

      <DaysSinceTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">One date, two directions</h2>
        <p>
          A days-since counter measures the stretch between a date and today. Pick something in the past, like the day you got married or started a job, and you get the days, weeks and the years-months-days span since then. Pick something ahead, like a trip or a deadline, and the same field becomes a countdown. For the two biggest countdowns of the season there are dedicated pages: the <Link href="/christmas-countdown" className="underline">Christmas countdown</Link> and the <Link href="/new-year-countdown" className="underline">New Year countdown</Link>.
        </p>
        <p>
          The count handles leap years on its own, so a span crossing February 29 stays exact. To count between two arbitrary dates instead of against today, use the <Link href="/days-between-dates" className="underline">days between dates calculator</Link>. To count down to a birthday, use the <Link href="/next-birthday-countdown" className="underline">birthday countdown</Link>.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">What people count from</h2>
        <p><strong>Streaks and habits.</strong> Days since quitting smoking, days since starting a daily walk, days without soda: a running count is one of the simplest motivators there is. The number only goes up, which is exactly the point.</p>
        <p><strong>Anniversaries in disguise.</strong> &quot;Days since we met&quot; or &quot;days since we moved in&quot; often surface a round number worth marking: 1,000 days is about two years and nine months, and it passes unnoticed unless someone counts.</p>
        <p><strong>Practical expiries.</strong> Days since the water filter was changed, since the smoke alarm battery went in, since the last dentist visit. Maintenance advice is usually given in months or years, but the actual question is always &quot;how long has it been?&quot;</p>
        <p><strong>Counting forward.</strong> The same field works as a countdown for anything with a date: a flight, a concert, a submission deadline. A number in days is easier to act on than a month name, because weekends and holidays are already inside it.</p>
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

      <RelatedTools current="/days-since-calculator" />
    </>
  );
}
