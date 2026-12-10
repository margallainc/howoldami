import type { Metadata } from 'next';
import DateDiffTool from '../components/DateDiffTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Days Between Dates Calculator',
  description:
    'Count the days between any two dates, with weeks, months and weekdays. Choose whether to include the end date. Worked examples for inclusive and exclusive counting.',
  alternates: { canonical: '/days-between-dates' },
};

export default function DaysBetweenDatesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Days Between Dates Calculator',
            url: 'https://secondsalive.com/days-between-dates',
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
                name: 'Does it count weekends?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The main day count includes every calendar day. The weekday line counts Monday to Friday only.',
                },
              },
              {
                '@type': 'Question',
                name: 'How do I count business days exactly?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Use the weekday figure, then subtract public holidays that fall on weekdays in your region. The tool does not know local holidays.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens if the end date is before the start date?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The calculator swaps them, so you always get a positive count.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is my data stored?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Everything runs in your browser.',
                },
              },
            ],
          }),
        }}
      />
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Days Between Dates Calculator
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Pick a start and an end date to count the days between them, with weeks, months and the number of weekdays (Monday to Friday). Tick one box to include the end date.
        </p>
      </section>

      <DateDiffTool mode="days" />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Inclusive or Exclusive: Which Count Do You Need?</h2>
        <p>Counting days between dates has one classic trap. From 30 November 2026 to 25 December 2026 there are <strong>25 days</strong> if you count the way a calendar subtraction does (end minus start). If you also count the end date, as people do for a hotel stay or a project that runs through the last day, the answer is 26.</p>
        <p>As a rule of thumb: use the default (exclusive) count for &quot;how many days until&quot; and for age. Use the inclusive count for &quot;how many days does this event span&quot;, such as a conference from the 3rd to the 5th, which is 3 days, not 2.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Worked Examples</h2>
        <p><strong>One year.</strong> 1 January to 31 December 2026 is 364 days, because 2026 has 365 days and the end date is exclusive. In a leap year such as 2024 the same span is 365 days.</p>
        <p><strong>Weekdays.</strong> From Monday 30 November to Friday 25 December 2026 is 25 days, which is 3 weeks and 4 days. Counting Monday to Friday days from the start up to, but not including, the end date gives <strong>19 weekdays</strong>. Public holidays are not removed, so the number of working days in your country will be lower by the holidays that fall in the range.</p>
        <p><strong>Weeks.</strong> 25 days is 3 weeks and 4 days. Divide the day count by 7 for whole weeks, and the remainder is the extra days.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Good to Know</h2>
        <p>The calculator uses calendar dates in UTC, so a daylight saving change can never add or remove a day. Years from 1800 to 2200 are supported, and leap years follow the Gregorian rule: divisible by 4, except century years not divisible by 400.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Where This Count Gets Used</h2>
        <p><strong>Rentals and stays.</strong> Hotels and car rentals count nights inclusively at both ends of the stay. A booking from the 10th to the 14th is four nights, which is the inclusive count. Getting the convention wrong by one is the most common booking mistake.</p>
        <p><strong>Interest, fees and grace periods.</strong> Banks and contracts usually count actual calendar days, and the convention (include the start, include the end, or neither) is written into the fine print. When a payment penalty is at stake, match the count to the contract wording, not to habit.</p>
        <p><strong>Project spans.</strong> A task that &quot;runs 3 to 5 May&quot; spans three calendar days of effort. Reporting it as two (the exclusive count) understates the work and shifts every later deadline. Teams that agree on one convention avoid the recurring off-by-one argument.</p>
      </section>


      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it count weekends?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">The main day count includes every calendar day. The weekday line counts Monday to Friday only.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">How do I count business days exactly?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Use the weekday figure, then subtract public holidays that fall on weekdays in your region. The tool does not know local holidays.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">What happens if the end date is before the start date?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">The calculator swaps them, so you always get a positive count.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is my data stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. Everything runs in your browser.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/days-between-dates" />
    </>
  );
}
