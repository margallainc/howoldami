import type { Metadata } from 'next';
import TodayMilestones from '../components/TodayMilestones';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'When Are You 1 Billion Seconds Old?',
  description:
    'One billion seconds is 11,574 days, about 31 years and 8 months. See the billionth-second date for every birth year and who reaches it today.',
  alternates: { canonical: '/billion-seconds-old' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = 11574;
const fmt = (d: Date) => `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

function BirthYearTable() {
  const rows = [];
  for (let y = 1940; y <= 2020; y += 1) {
    const a = new Date(Date.UTC(y, 0, 1) + DAYS * 86_400_000);
    const b = new Date(Date.UTC(y, 11, 31) + DAYS * 86_400_000);
    rows.push({ y, a, b });
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
            <th className="py-2 pr-4 font-normal">Born in</th>
            <th className="py-2 pr-4 font-normal">From (born 1 Jan)</th>
            <th className="py-2 font-normal">To (born 31 Dec)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.y} className="border-b border-[var(--border)]">
              <td className="py-2 pr-4 text-[var(--text)]">{r.y}</td>
              <td className="py-2 pr-4 text-[var(--text)] whitespace-nowrap">{fmt(r.a)}</td>
              <td className="py-2 text-[var(--text)] whitespace-nowrap">{fmt(r.b)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Who Reaches a Milestone Today',
            url: 'https://secondsalive.com/billion-seconds-old',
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
                name: 'How many days is a billion seconds?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: '11,574 whole days and 1 hour, 46 minutes and 40 seconds.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is a billion seconds the same as 31 years?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. It is about 31.69 years, so a bit under 31 years and 9 months.',
                },
              },
              {
                '@type': 'Question',
                name: 'Where can I find my own milestone dates?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Use the age milestone calculator: enter your birth date and it lists 19 milestones including 10,000 days and your billionth second.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is anything stored?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. Today\'s date comes from your device and nothing is sent anywhere.',
                },
              },
            ],
          }),
        }}
      />
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          When Are You 1 Billion Seconds Old?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          One billion seconds is 11,574 days, 1 hour, 46 minutes and 40 seconds, or about 31 years and 8 months. This page shows the date for every birth year and who reaches a big milestone today.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text)]">
          <a href="/age-milestone-calculator" className="font-medium underline underline-offset-4 hover:text-[var(--gold)]">
            Find your billionth-second date
          </a>{' '}
          with your birth date. The calculator counts from midnight on the day you were born.
        </p>
      </section>

      <TodayMilestones />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The Arithmetic</h2>
        <p>A day has 86,400 seconds, so 1,000,000,000 seconds is 11,574.07 days: 11,574 whole days plus 6,400 seconds, which is 1 hour, 46 minutes and 40 seconds. Using an average year of 365.2425 days, that is about 31.69 years, or 31 years and roughly 8 months. The date therefore falls a little over eight months after your 31st birthday.</p>
        <p><strong>Worked example.</strong> Someone born at midnight on 14 March 1995 reaches one billion seconds on Friday, 20 November 2026, at about 1:46 in the morning. Someone born on 1 January 2000 reaches it on 9 September 2031.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Table: Billionth Second by Birth Year</h2>
        <p>A person born on 1 January of a year reaches one billion seconds on the first date shown, and a person born on 31 December of the same year reaches it on the second date. Everyone born in between falls between the two. Dates assume birth at midnight in your own time zone, so add your time of birth for the exact moment.</p>
        <BirthYearTable />
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Putting a Billion Seconds in Perspective</h2>
        <p>A billion is hard to picture. Counting out loud at one number per second, with no breaks for sleep, reaching a billion would take just under 32 years. A billion seconds ago from today, the world was about 31 years and 8 months younger: for most adults that is the difference between their current life and their childhood or their parents&apos; early years.</p>
        <p>The same arithmetic explains why a billion-second birthday sneaks up on people. It arrives only about eight months after the 31st birthday, which itself rarely gets a party, so most people who reach it find out after the fact. The <a href="/age-milestone-calculator" className="underline">age milestone calculator</a> lists the exact date for your own birth date, along with 18 other milestones that pass just as quietly.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The Milestones on the Way to a Billion</h2>
        <p>A billion seconds is the headline number, but the round figures before it arrive surprisingly early. Each is ten times the last:</p>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
              <th className="py-2 pr-4 font-normal">Milestone</th>
              <th className="py-2 font-normal">Age when you reach it</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1 million seconds</td><td className="py-2 text-[var(--text)]">11 days, 13 hours</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">10 million seconds</td><td className="py-2 text-[var(--text)]">About 3 months and 25 days</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">100 million seconds</td><td className="py-2 text-[var(--text)]">About 3 years and 2 months</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">500 million seconds</td><td className="py-2 text-[var(--text)]">About 15 years and 10 months</td></tr>
            <tr><td className="py-2 pr-4 text-[var(--text)]">1 billion seconds</td><td className="py-2 text-[var(--text)]">About 31 years and 8 months</td></tr>
          </tbody>
        </table>
        <p>After a billion, the next round number is two billion seconds at roughly 63 years and 5 months. Very few people reach three billion seconds: it takes about 95 years.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">How many days is a billion seconds?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">11,574 whole days and 1 hour, 46 minutes and 40 seconds.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is a billion seconds the same as 31 years?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. It is about 31.69 years, so a bit under 31 years and 9 months.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Where can I find my own milestone dates?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">Use the <a href="/age-milestone-calculator" className="underline">age milestone calculator</a>: enter your birth date and it lists 19 milestones including 10,000 days and your billionth second.</p>
            </details>
            <details className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">Is anything stored?</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">No. Today&apos;s date comes from your device and nothing is sent anywhere.</p>
            </details>
        </div>
      </section>

      <RelatedTools current="/billion-seconds-old" />
    </>
  );
}
