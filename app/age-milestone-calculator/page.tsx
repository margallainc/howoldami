import type { Metadata } from 'next';
import Link from 'next/link';
import MilestoneTool from '../components/MilestoneTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'When Will I Be 10,000 Days Old?',
  description:
    'Enter your birth date to find the exact dates you reach 10,000 days, 1 billion seconds, 4,000 weeks and other age milestones, with the weekday and a countdown.',
  alternates: { canonical: '/age-milestone-calculator' },
};


export default function AgeMilestonePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Age Milestone Calculator',
            url: 'https://secondsalive.com/age-milestone-calculator',
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'When will I be 10,000 days old?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '10,000 days is about 27 years and 5 months, so most people reach it in their late 20s. Enter your birth date above for the exact day. Someone born on 14 March 1995 reached it on Saturday, 30 July 2022.',
                },
              },
              {
                '@type': 'Question',
                name: 'When is my billionth second?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'One billion seconds is 11,574 days and about 1 hour 46 minutes, or just over 31 years and 8 months. For a birth date of 14 March 1995 that falls on Friday, 20 November 2026. The clock time shown assumes birth at midnight; if you know your birth time, add it.',
                },
              },
              {
                '@type': 'Question',
                name: 'Why does the calculator show a time for seconds and hours but not days?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A day milestone lands on a calendar date. Seconds, minutes and hours milestones usually fall part way through a day, so the table shows the approximate clock time counted from midnight on your birth date.',
                },
              },
              {
                '@type': 'Question',
                name: 'Does it account for leap years and daylight saving?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. It counts real calendar days, which includes every leap day, and it uses dates rather than elapsed clock hours, so daylight saving changes never move a result.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is anything stored or sent?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. The date is processed in your browser.',
                },
              },
            ],
          }),
        }}
      />
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          When Will I Be 10,000 Days Old?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to get the exact date, weekday and countdown for 10,000 days, one billion seconds, 4,000 weeks and 16 other age milestones.
        </p>
      </section>

      <MilestoneTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Milestone Dates Are Worked Out</h2>
        <p>Each milestone is converted to seconds, divided by 86,400 seconds in a day, and the whole number of days is added to your birth date. The leftover seconds give the approximate time of day, counted from midnight at the start of your birth date.</p>
        <p><strong>Worked example.</strong> For a birth date of 14 March 1995, 10,000 days later is Saturday, 30 July 2022. One billion seconds is 1,000,000,000 / 86,400 = 11,574.07 days, so the date is 11,574 days after birth, Friday, 20 November 2026, about 1:46 in the morning.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Which Milestones Are Worth Marking</h2>
        <p>Round numbers of days land in your late 20s (10,000), early 40s (15,000) and mid 50s (20,000). The billionth second falls about eight months after your 31st birthday. A thousand weeks is about 19 years, and 4,000 weeks is roughly 77 years, a figure often used when people talk about how short a lifetime is in weeks.</p>
        <p>These are arithmetic milestones, not predictions. They say nothing about how long you will live.</p>
        <p>One milestone this list does not include is your golden birthday, the year your age matches the day of the month you were born. The <Link href="/golden-birthday-calculator" className="underline">golden birthday calculator</Link> finds it, with a countdown.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">When will I be 10,000 days old?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">10,000 days is about 27 years and 5 months, so most people reach it in their late 20s. Enter your birth date above for the exact day. Someone born on 14 March 1995 reached it on Saturday, 30 July 2022.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">When is my billionth second?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">One billion seconds is 11,574 days and about 1 hour 46 minutes, or just over 31 years and 8 months. For a birth date of 14 March 1995 that falls on Friday, 20 November 2026. The clock time shown assumes birth at midnight; if you know your birth time, add it.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Why does the calculator show a time for seconds and hours but not days?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">A day milestone lands on a calendar date. Seconds, minutes and hours milestones usually fall part way through a day, so the table shows the approximate clock time counted from midnight on your birth date.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it account for leap years and daylight saving?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Yes. It counts real calendar days, which includes every leap day, and it uses dates rather than elapsed clock hours, so daylight saving changes never move a result.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is anything stored or sent?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. The date is processed in your browser.</p>
            </details>
        </div>
      </section>

      <section className="mt-16 max-w-2xl text-[var(--muted)] leading-relaxed">
        <p>Run a website? <a href="/embed" className="underline hover:text-[var(--gold)]">Add this calculator to your own page</a> for free.</p>
      </section>

      <RelatedTools current="/age-milestone-calculator" />
    </>
  );
}
