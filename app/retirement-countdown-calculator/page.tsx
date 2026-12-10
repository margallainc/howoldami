import type { Metadata } from 'next';
import RetirementTool from '../components/RetirementTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Retirement Countdown Calculator',
  description:
    'See how many days, weeks, working days and pay periods are left until you retire. Enter your birth date and the age you plan to stop working.',
  alternates: { canonical: '/retirement-countdown-calculator' },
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
            name: 'Retirement Countdown Calculator',
            url: 'https://secondsalive.com/retirement-countdown-calculator',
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
                name: 'Does it tell me when I can claim a pension?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. It counts days to the age you enter. Pension ages vary by country and birth year; see the official sources in the section above.',
                },
              },
              {
                '@type': 'Question',
                name: 'How are working days counted?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Mondays to Fridays from today up to the retirement date, not including that date, minus public holidays for the calendar you choose. Your own holidays and leave are not subtracted.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is a two-week pay period?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'If you are paid every two weeks, this is roughly how many paychecks remain: calendar days divided by 14, rounded down. Your payroll calendar may differ by one.',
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
          Retirement Countdown Calculator
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date and the age you plan to retire to see the exact date, how many days, weeks and working days are left, and how many two-week pay periods remain.
        </p>
      </section>

      <RetirementTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Countdown Is Worked Out</h2>
        <p>The retirement date is your birthday at the retirement age. The countdown counts calendar days from today to that date. Working days are the Monday to Friday days in between, minus public holidays if you pick a holiday calendar. Two-week pay periods are the calendar days divided by 14, rounded down.</p>
        <p><strong>Worked example.</strong> Born 14 March 1995, retiring at 65 means 14 March 2060, a Sunday. Counted from 30 November 2026 that is 12,158 days, or 1,736 weeks and 6 days.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Picking a Retirement Age</h2>
        <p>This tool counts to whatever age you choose. It does not say when you can claim a pension. Official pension ages depend on your birth year and country. In the United States the Social Security full retirement age is 66 for people born 1943 to 1954, rising by two months a year to 66 and 10 months for 1959, and is 67 for anyone born in 1960 or later (Social Security Administration, ssa.gov/oact/progdata/nra.html). In the United Kingdom the State Pension age is set by law and reviewed regularly, so use the official checker at gov.uk/state-pension-age. In Canada, Old Age Security payments are described on canada.ca for people aged 65 and over.</p>
        <p>Retiring earlier or later changes your income, not just the date, so use this as a countdown and speak to a qualified adviser for financial decisions. This site does not give financial advice.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Turning the Countdown Into a Plan</h2>
        <p>The working-days figure is the one that surprises people. A 30-year-old planning to retire at 65 has about 9,100 working days left, and roughly 910 two-week pay periods. Framed that way, a pension contribution is a small, countable decision repeated a known number of times, which is easier to act on than an abstract percentage.</p>
        <p>The countdown also answers the questions that come up near the date: how many paycheques are left before the last one, whether a project will finish before you do, and how many working days remain to hand things over. For the days from today to any other goal, the <a href="/days-since-calculator" className="underline">days until calculator</a> works the same way.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it tell me when I can claim a pension?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. It counts days to the age you enter. Pension ages vary by country and birth year; see the official sources in the section above.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">How are working days counted?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Mondays to Fridays from today up to the retirement date, not including that date, minus public holidays for the calendar you choose. Your own holidays and leave are not subtracted.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">What is a two-week pay period?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">If you are paid every two weeks, this is roughly how many paychecks remain: calendar days divided by 14, rounded down. Your payroll calendar may differ by one.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is anything stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. The dates are processed in your browser and are not sent anywhere.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/retirement-countdown-calculator" />
    </>
  );
}
