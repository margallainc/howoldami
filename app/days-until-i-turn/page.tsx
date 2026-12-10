import type { Metadata } from 'next';
import TurnAgeTool from '../components/TurnAgeTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Days Until I Turn a Certain Age',
  description:
    'Count the days, weeks and the exact date until you turn 18, 21, 30, 65 or any age. Enter your birth date and the age you are counting down to.',
  alternates: { canonical: '/days-until-i-turn' },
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
            name: 'Days Until I Turn a Certain Age',
            url: 'https://secondsalive.com/days-until-i-turn',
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
                name: 'What if I was born on 29 February?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'In years that are not leap years the calculator shows 28 February as the birthday. Some legal systems use 1 March instead, so check the rule that applies to you.',
                },
              },
              {
                '@type': 'Question',
                name: 'Does it count today?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The countdown is the number of days between today and the birthday. On the birthday itself it shows Today.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is my birth date stored?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Everything is calculated in your browser.',
                },
              },
            ],
          }),
        }}
      />
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Days Until I Turn 18 (or Any Age)?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date and pick an age to see the exact date of that birthday, the weekday it falls on, and how many days and weeks are left.
        </p>
      </section>

      <TurnAgeTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Countdown Works</h2>
        <p>The date of your birthday at age N is your birth date moved forward N years, keeping the same month and day. The countdown is the number of calendar days from today to that date. If the date has already passed, the page shows how many days ago it was instead.</p>
        <p><strong>Worked example.</strong> Born 14 March 1995, the 40th birthday is 14 March 2035, a Wednesday. Counted from 30 November 2026 that is 3,026 days, or 432 weeks and 2 days.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Ages That Often Matter</h2>
        <p>People commonly count down to 16, 18, 21, 30, 40, 50, 65 and 70, whether for a driving licence, voting, a legal drinking age, a big birthday or retirement planning. The ages at which rights or benefits start differ by country and sometimes by state or province, so confirm the rule that applies to you. This tool counts calendar days and is not legal advice.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Ways People Use This Countdown</h2>
        <p><strong>Planning a party.</strong> Big birthdays need lead time. Popular venues and photographers are often booked three to six months out, and guests need notice to arrange travel. Knowing the exact date and weekday of the birthday is the first step: a 40th that falls on a Saturday calls for a different plan than one that falls on a Tuesday.</p>
        <p><strong>Paperwork that starts on a birthday.</strong> Many applications only open once you reach a certain age: a first driving licence, a pension, senior discounts, or an insurance product priced by age band. Counting the days tells you when you can apply, and some forms ask for your age on the day you sign.</p>
        <p><strong>Savings and gift goals.</strong> A countdown turns a vague intention into a deadline. If you want to save a set amount by a birthday, divide it by the number of weeks left and you have a weekly target that fits the time you actually have.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Common Target Ages and What They Mark</h2>
        <p>The ages people count down to most, and what they usually mark. The exact rules differ by country and sometimes by state or province, so treat this as context, not legal advice.</p>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
              <th className="py-2 pr-4 font-normal">Age</th>
              <th className="py-2 font-normal">What it often marks</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">16</td><td className="py-2 text-[var(--text)]">First driving licence in many US states and Canadian provinces</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">18</td><td className="py-2 text-[var(--text)]">Legal adulthood in most countries: voting, contracts, living independently</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">21</td><td className="py-2 text-[var(--text)]">Drinking age in the United States; full car rental eligibility in many places</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">30, 40, 50</td><td className="py-2 text-[var(--text)]">The classic milestone birthdays people plan parties around</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">65</td><td className="py-2 text-[var(--text)]">Traditional retirement age; Medicare in the US, pension rules elsewhere</td></tr>
            <tr><td className="py-2 pr-4 text-[var(--text)]">100</td><td className="py-2 text-[var(--text)]">The centenary: a telegram from the King in the UK, a card from the President in the US</td></tr>
          </tbody>
        </table>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">What if I was born on 29 February?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">In years that are not leap years the calculator shows 28 February as the birthday. Some legal systems use 1 March instead, so check the rule that applies to you.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Does it count today?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">The countdown is the number of days between today and the birthday. On the birthday itself it shows Today.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is my birth date stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. Everything is calculated in your browser.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/days-until-i-turn" />
    </>
  );
}
