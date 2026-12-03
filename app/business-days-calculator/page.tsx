import type { Metadata } from 'next';
import BusinessDaysTool from '../components/BusinessDaysTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Business Days Calculator',
  description:
    'Count business days between two dates, or add and subtract working days, skipping weekends and US, Canadian or UK public holidays.',
  alternates: { canonical: '/business-days-calculator' },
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
            name: 'Business Days Calculator',
            url: 'https://secondsalive.com/business-days-calculator',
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
                name: 'Does it count the start date?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes for business days between two dates. The start date is counted and the end date is not, unless you tick the inclusive box. When adding business days the start date itself is not counted.',
                },
              },
              {
                '@type': 'Question',
                name: 'Why does my result differ from another calculator?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Calculators differ on whether the start and end dates are counted and on which holidays they skip. Check both settings and the holiday list shown under the result.',
                },
              },
              {
                '@type': 'Question',
                name: 'Can I subtract business days?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Switch to add or subtract mode and enter a negative number.',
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
          Business Days Calculator
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Count the working days between two dates, or find the date that is a set number of business days away. Weekends are skipped, and you can also skip public holidays for the United States, Canada or the United Kingdom.
        </p>
      </section>

      <BusinessDaysTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">What Counts as a Business Day</h2>
        <p>A business day here is a Monday to Friday that is not a public holiday in the calendar you pick. The start date is counted when you ask for business days between two dates, and the end date is left out unless you tick the inclusive box. When you add business days, the start date is not counted: adding 1 business day to a Friday gives the next Monday (or Tuesday if that Monday is a holiday).</p>
        <p><strong>Worked example.</strong> From Monday 1 December 2026 to Monday 4 January 2027 with the United States calendar: that is 34 calendar days and 24 weekdays. Christmas Day (Friday 25 December 2026) and New Year&apos;s Day (Friday 1 January 2027) are both federal holidays inside the range, so 24 weekdays minus 2 holidays leaves <strong>22 business days</strong>.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Which Holidays Are Included</h2>
        <p><strong>United States:</strong> the eleven federal holidays set by 5 U.S.C. 6103, with the Friday-or-Monday rule when one falls on a weekend. The rule matches the federal schedule published by the Office of Personnel Management for 2024 to 2027.</p>
        <p><strong>United Kingdom (England and Wales):</strong> the bank holidays published on GOV.UK, including substitute days and the one-off 2022 and 2023 royal holidays. Scotland and Northern Ireland have different days.</p>
        <p><strong>Canada (federal statutory):</strong> New Year&apos;s Day, Good Friday, Victoria Day, Canada Day, Labour Day, the National Day for Truth and Reconciliation, Thanksgiving, Remembrance Day, Christmas Day and Boxing Day. Provinces and employers differ: some do not observe every day and some add others such as Easter Monday or a civic holiday. A holiday that falls on a weekend is not moved to another day here, so check your employer&apos;s policy.</p>
        <p>Banks, courts, shipping carriers and your own employer may use different calendars. Use this as a planning aid and confirm any deadline with the party that sets it.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it count the start date?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Yes for business days between two dates. The start date is counted and the end date is not, unless you tick the inclusive box. When adding business days the start date itself is not counted.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Why does my result differ from another calculator?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Calculators differ on whether the start and end dates are counted and on which holidays they skip. Check both settings and the holiday list shown under the result.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Can I subtract business days?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Yes. Switch to add or subtract mode and enter a negative number.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is anything stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. The dates are processed in your browser and are not sent anywhere.</p>
            </details>
        </div>
      </section>

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <p className="mb-3">Holidays are computed from the official rules: US federal holidays (5 U.S.C. 6103), Canada&apos;s federal statutory holidays, and England &amp; Wales bank holidays (GOV.UK, including one-off moves such as the 2022 Platinum Jubilee).</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.opm.gov/policy-data-oversight/pay-leave/federal-holidays/" target="_blank" rel="noopener noreferrer">US Office of Personnel Management: Federal holidays</a></li>
          <li><a className="underline" href="https://www.canada.ca/en/revenue-agency/services/tax/public-holidays.html" target="_blank" rel="noopener noreferrer">Government of Canada: Public holidays</a></li>
          <li><a className="underline" href="https://www.gov.uk/bank-holidays" target="_blank" rel="noopener noreferrer">GOV.UK: Bank holidays (England and Wales)</a></li>
        </ul>
      </section>

      <RelatedTools current="/business-days-calculator" />
    </>
  );
}
