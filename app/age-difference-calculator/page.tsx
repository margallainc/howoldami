import type { Metadata } from 'next';
import DateDiffTool from '../components/DateDiffTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Age Difference Calculator',
  description:
    'Find the exact age gap between two people from their birth dates, in years, months, weeks and days. Includes a worked example and why the age ratio changes while the gap does not.',
  alternates: { canonical: '/age-difference-calculator' },
};

export default function AgeDifferencePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Age Difference Calculator',
            url: 'https://secondsalive.com/age-difference-calculator',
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
                name: 'Can I enter the dates in either order?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. The calculator sorts them and tells you which date belongs to the older person.',
                },
              },
              {
                '@type': 'Question',
                name: 'Does it include the time of birth?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. It uses calendar dates only, so the result is in whole days.',
                },
              },
              {
                '@type': 'Question',
                name: 'Why is the months-and-days result sometimes different from a plain days count divided by 30?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Months have 28 to 31 days. The calculator counts real calendar months, so it will not match a 30-day-month estimate.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is anything stored?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. The dates are processed in your browser and are not sent anywhere.',
                },
              },
            ],
          }),
        }}
      />
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Age Difference Calculator
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter two birth dates to see the exact gap between them: years, months, days, plus total weeks and days. It works for siblings, couples, parents and children, or any two dates.
        </p>
      </section>

      <DateDiffTool mode="age" />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Age Gap Is Worked Out</h2>
        <p>The calculator counts whole calendar months from the earlier date to the later one, then counts the leftover days. A month only counts once the day of the month has been reached. If the earlier date is the 31st and the later month is shorter, the month is clamped to that month&apos;s last day.</p>
        <p><strong>Worked example.</strong> Person A is born on 5 May 1990 and person B on 14 March 1995. From 5 May 1990 to 5 March 1995 is 4 years and 10 months. From 5 March to 14 March is 9 more days. The gap is <strong>4 years, 10 months, 9 days</strong>, which is 58 months, 253 weeks and 1,774 days in total.</p>
        <p>Because it uses calendar dates rather than elapsed hours, daylight saving time and time zones never change the answer.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The Gap Stays Fixed, the Ratio Does Not</h2>
        <p>The difference between two ages never changes. Two siblings who are 5 years apart are 5 years apart at every point in their lives. What changes is the ratio. At ages 5 and 10 the older sibling is twice as old. At 30 and 35 the ratio is 1.17. By 60 and 65 it is 1.08. That is why a gap that feels huge in childhood feels small in adulthood.</p>
        <p>Two people with the same birth date have a gap of zero days. Twins born either side of midnight can have different birth dates, and so a gap of one day, even though they were born minutes apart.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">When an Exact Gap Matters</h2>
        <p>Exact differences come up in family trees and genealogy research, in comparing school year cohorts, and when a form asks for the age of a second person on a particular date. For legal ages and eligibility, use the official rules that apply to you. This tool shows the arithmetic and is not legal advice.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Gaps in Months: When Babies Are Involved</h2>
        <p>For adults a gap is counted in years, but for infants the same gap in months can be enormous. Two babies born three months apart are at different developmental stages: one may be rolling over while the other is not yet holding up their head. Parents comparing milestones, and paediatricians checking them, work in months for the first two years for exactly this reason. The total-months figure in the result is the one to use.</p>
        <p>The same logic applies to school entry. In systems with a single annual cut-off, children born eleven months apart can be classmates, while children born days apart either side of the cut-off land in different years. An exact gap tells you which situation you are in far better than ages in whole years.</p>
      </section>


      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Can I enter the dates in either order?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Yes. The calculator sorts them and tells you which date belongs to the older person.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it include the time of birth?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. It uses calendar dates only, so the result is in whole days.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Why is the months-and-days result sometimes different from a plain days count divided by 30?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Months have 28 to 31 days. The calculator counts real calendar months, so it will not match a 30-day-month estimate.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is anything stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. The dates are processed in your browser and are not sent anywhere.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/age-difference-calculator" />
    </>
  );
}
