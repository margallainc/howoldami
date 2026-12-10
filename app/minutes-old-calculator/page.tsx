import type { Metadata } from 'next';
import RelatedTools from '../components/RelatedTools';
import AgeCalculator from '../components/AgeCalculator';

export const metadata: Metadata = {
  title: 'How Many Minutes Old Am I? Live Counter',
  description:
    'How many minutes have you been alive? Enter your birth date for your exact minute count, live, plus minute milestones like your 10 millionth minute.',
  alternates: { canonical: '/minutes-old-calculator' },
  openGraph: {
    title: 'How Many Minutes Old Am I? Live Counter',
    description: 'Your age in minutes, counting live, and the minute milestones still ahead.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How many minutes old am I at 30 years?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'At exactly 30 years you have lived about 15,778,800 minutes (30 x 365.25 x 24 x 60). Your own count depends on your exact birth date and time zone, so use the calculator above for the real number.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many minutes are in a year?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A common year of 365 days has 525,600 minutes. A leap year of 366 days has 527,040. Averaged over the 4-year leap cycle (365.25 days), a year has 525,960 minutes.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is my 10 millionth minute?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '10,000,000 minutes is 6,944.4 days, or about 19 years and a few days after you were born. The age milestone calculator on this site gives the exact date for your birth date.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the calculator count the exact minute I was born?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'It counts from midnight at the start of your birth date, because most people know the date but not the time. That can put your count off by up to 1,440 minutes (one day) compared with counting from your actual birth minute.',
      },
    },
  ],
};

const minuteMilestones = [
  { minutes: '1,000,000', note: '694.4 days, about 1.9 years' },
  { minutes: '5,000,000', note: '3,472.2 days, about 9.5 years' },
  { minutes: '10,000,000', note: '6,944.4 days, about 19 years' },
  { minutes: '15,778,800', note: '30 years' },
  { minutes: '20,000,000', note: '13,888.9 days, about 38 years' },
  { minutes: '26,298,000', note: '50 years' },
  { minutes: '34,187,400', note: '65 years' },
];

const rows = [
  ['Days lived', '11,251'],
  ['x 1,440 minutes in a day', '16,201,440 minutes'],
  ['Hours, if you prefer', '270,024'],
];

export default function MinutesOldCalculator() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Minutes Old Calculator', url: 'https://secondsalive.com/minutes-old-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      })}} />

      <section className="mb-12 sm:mb-16 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Minutes old calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}>
          How Many Minutes Old Am I?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed mb-4">
          Enter your birth date to see how many minutes you have been alive. The count updates live, so you can watch it tick up.
        </p>
        <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
          Your birth date is calculated in your browser and is never sent to us.
        </p>
      </section>

      <AgeCalculator highlightStat="totalMinutes" />

      <section className="mt-20">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Minute milestones</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Minutes</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Equals</th>
              </tr>
            </thead>
            <tbody>
              {minuteMilestones.map((m, i) => (
                <tr key={m.minutes} className="border-b border-[var(--border)]" style={{ background: i % 2 === 0 ? 'var(--bg)' : 'var(--surface)' }}>
                  <td className="px-4 py-3 font-display text-[var(--gold)]">{m.minutes}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the minute count works</h2>
        <p>Your age in minutes is the time between the start of your birth date and now, divided into 60-second blocks. A day has 1,440 minutes, an hour has 60, and an average year has 525,960 (365.25 days).</p>
        <p>Worked example: someone born on 14 March 1995, measured on 1 January 2026, has lived 11,251 days.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Step</th><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Result</th></tr></thead>
            <tbody>
              {rows.map(([a, b]) => (
                <tr key={a} className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">{a}</td><td className="px-4 py-3 text-[var(--muted)]">{b}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>For that birth date, the 10 millionth minute fell on 18 March 2014, at around 10:40 in the morning counting from midnight. The calculator measures real elapsed time, so in places that change their clocks the count can differ by 60 minutes from a plain days x 1,440 sum. Both are correct; they answer slightly different questions.</p>
        <p>To see your own milestone dates, such as 10,000 days or your billionth second, use the <a href="/age-milestone-calculator" className="underline">age milestone calculator</a>. For the same count in other units, there are calculators for <a href="/seconds-old-calculator" className="underline">seconds</a>, <a href="/hours-old-calculator" className="underline">hours</a> and <a href="/days-old-calculator" className="underline">days</a>.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Where minutes are the natural unit</h2>
        <p>Minutes are how daily life is actually budgeted. A commute is 40 minutes, a meeting 30, a workout 45. Health guidance is written in minutes too: the commonly cited target is 150 minutes of moderate activity per week, a figure that divides neatly into five 30-minute sessions. Seeing your age in minutes makes the unit feel personal: a million minutes is about 1.9 years, so most adults have lived tens of millions of them.</p>
        <p>The live tick is the point of the page. Watching the count climb one by one shows time passing at the exact rate you experience it, which no yearly figure can do. It takes just under 694 days to reach a million minutes, so a two-year-old is already past it.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {faqSchema.mainEntity.map((faq) => (
            <details key={faq.name} className="group py-1">
              <summary className="flex items-center justify-between py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] transition-colors list-none">
                {faq.name}
              </summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{faq.acceptedAnswer.text}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools current="/minutes-old-calculator" />
    </>
  );
}
