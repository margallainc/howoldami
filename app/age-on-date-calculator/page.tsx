import type { Metadata } from 'next';
import AgeOnDateTool from '../components/AgeOnDateTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'How Old Will I Be on a Date?',
  description:
    'Find your exact age on any past or future date in years, months, weeks and days. Useful for forms, deadlines, eligibility dates and planning ahead.',
  alternates: { canonical: '/age-on-date-calculator' },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Age on a Date Calculator',
            url: 'https://secondsalive.com/age-on-date-calculator',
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
                name: 'Can I use a date in the past?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Enter any date on or after the birth date, for example to find how old someone was at a past event.',
                },
              },
              {
                '@type': 'Question',
                name: 'How is a 29 February birthday handled?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The calculator counts calendar months, so someone born on 29 February is counted as reaching a full year on the last day of February in a non-leap year. Some rules, such as legal ones, move the birthday to 1 March instead. Check the rule that applies to you.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is my date of birth stored?',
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
          How Old Will I Be on a Date?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date and any date, past or future, to see your exact age on that day in years, months, weeks and days.
        </p>
      </section>

      <AgeOnDateTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Age Is Counted</h2>
        <p>The calculator counts whole calendar months from your birth date to the chosen date, then counts the leftover days. A month only counts once the day of the month has been reached, and if your birth day does not exist in a shorter month it is clamped to that month&apos;s last day.</p>
        <p><strong>Worked example.</strong> Born 14 March 1995, age on 25 December 2030: from 14 March 1995 to 14 December 2030 is 35 years and 9 months, and 14 December to 25 December adds 11 days. The age is <strong>35 years, 9 months, 11 days</strong>, or 13,070 days in total.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">When You Need an Age on a Specific Date</h2>
        <p>Forms often ask for your age on a set date: the first day of a school year, a race, a program cut-off or a closing date. Planning questions work the same way, such as how old you will be in a given year or at a future event. For legal ages and eligibility, follow the rules of the organisation that sets the cut-off. This tool shows the arithmetic and is not legal advice.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Everyday Uses</h2>
        <p><strong>School and sport cut-offs.</strong> Youth leagues and school entry usually group children by age on a fixed date, often 1 September or 31 December. Two children a week apart can land in different year groups, so parents check the exact age on the cut-off before registering.</p>
        <p><strong>Insurance and finance.</strong> Premiums and eligibility often depend on age at the policy start date or at the end of a term, not age today. Running the date through the calculator before you sign avoids surprises in either direction.</p>
        <p><strong>Looking backwards.</strong> The same arithmetic answers questions about the past: how old a grandparent was when they emigrated, how old you were when a favourite team won, or what age a historical figure reached. Any date on or after the birth date works.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Can I use a date in the past?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Yes. Enter any date on or after the birth date, for example to find how old someone was at a past event.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">How is a 29 February birthday handled?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">The calculator counts calendar months, so someone born on 29 February is counted as reaching a full year on the last day of February in a non-leap year. Some rules, such as legal ones, move the birthday to 1 March instead. Check the rule that applies to you.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is my date of birth stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. The dates are processed in your browser and are not sent anywhere.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/age-on-date-calculator" />
    </>
  );
}
