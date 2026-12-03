import type { Metadata } from 'next';
import RelatedTools from '../components/RelatedTools';
import AgeCalculator from '../components/AgeCalculator';

export const metadata: Metadata = {
  title: 'How Many Days Have I Been Alive? Days Old Calculator',
  description:
    'Calculate how many days you have been alive. Enter your birth date for your exact day count today, plus a table of days by age (18, 30, 50) and your 10,000th day.',
  alternates: { canonical: '/days-old-calculator' },
  openGraph: {
    title: 'How Many Days Have I Been Alive? Days Old Calculator',
    description: 'Calculate how many days you have been alive. Your exact day count today, and days by age.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How many days have I been alive?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Enter your birth date in the calculator above for your exact count today. As a rough guide, an average year is 365.25 days, so 18 years is about 6,575 days, 30 years is about 10,958 days and 50 years is about 18,263 days.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many days old am I if I was born in 1990?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Someone born on January 1, 1990 would be exactly 12,784 days old as of January 1, 2025. The exact number depends on your precise birthdate and includes all leap years between your birth and today. Use the calculator above for your exact count.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is 10,000 days in years?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '10,000 days is approximately 27 years and 4 months. Many people celebrate their 10,000-day birthday as a fun alternative milestone. You can calculate exactly when your 10,000th day was (or will be) by adding 10,000 days to your birthdate.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many days does the average person live?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Based on the global average life expectancy of approximately 73 years, the average person lives around 26,645 days. In countries with higher life expectancy like Japan (84 years), the average reaches about 30,660 days.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many days are in 10 years?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A decade has 3,652 days when it contains two leap days and 3,653 days when it contains three. For example, 1 January 2001 to 1 January 2011 is 3,652 days, and 1 January 2000 to 1 January 2010 is 3,653 days. Multiplying 10 by 365.25 gives 3,652.5, which is the average.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long is 1,000 days?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: '1,000 days is 2 years and about 9 months (1,000 ÷ 365.25 = 2.74 years), or 142 weeks and 6 days. Your 1,000th day of life falls a little before your third birthday.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does the calculator account for leap years?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. The calculator computes the exact millisecond difference between your birthdate and the current moment, which automatically accounts for all leap years (years with 366 days instead of 365) in your lifetime.',
      },
    },
  ],
};

const milestones = [
  { days: '1,000', years: '2 yrs 9 mo', note: 'First major day milestone' },
  { days: '3,650', years: '10 years', note: 'A decade of life' },
  { days: '5,000', years: '13 yrs 8 mo', note: 'Start of teenage years for most' },
  { days: '7,300', years: '20 years', note: 'Two decades' },
  { days: '10,000', years: '27 yrs 4 mo', note: 'The celebrated 10K day milestone' },
  { days: '13,000', years: '35 yrs 7 mo', note: 'Mid-thirties' },
  { days: '14,600', years: '40 years', note: 'Four decades' },
  { days: '18,250', years: '50 years', note: 'Half century' },
  { days: '21,900', years: '60 years', note: 'Six decades' },
  { days: '25,000', years: '68 yrs 5 mo', note: 'Retirement era for many' },
  { days: '29,200', years: '80 years', note: 'Eight decades' },
];

export default function DaysOldCalculator() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Days Old Calculator', url: 'https://secondsalive.com/days-old-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      })}} />

      {/* Hero */}
      <section className="mb-12 sm:mb-16 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Days old calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}>
          How Many Days Old Am I?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed mb-4">
          Your age in days is a number most people never stop to calculate — and it is much larger than you might expect. A 30-year-old has already lived through more than 10,900 days. Each one was a rotation of the Earth, a day of experience added to who you are.
        </p>
        <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
          The calculator below gives you your exact day count — updated live, every second, accounting for leap years and the precise length of each month. Enter your date of birth to begin.
        </p>
      </section>

      <AgeCalculator highlightStat="totalDays" />


      {/* Milestone table */}
      <section className="mt-20">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Age milestones in days</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium tracking-wide">Days</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium tracking-wide">Equivalent age</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium tracking-wide">Note</th>
              </tr>
            </thead>
            <tbody>
              {milestones.map((m, i) => (
                <tr key={m.days} className="border-b border-[var(--border)]" style={{ background: i % 2 === 0 ? 'var(--bg)' : 'var(--surface)' }}>
                  <td className="px-4 py-3 font-display text-[var(--gold)]">{m.days}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{m.years}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Content section */}
      <section className="mt-16 max-w-2xl space-y-6 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Why Count Your Age in Days?</h2>
        <p>
          Years are a useful shorthand, but they flatten the texture of time. A year feels abstract. Days are concrete — each one is a unit of waking, experiencing, and existing. Measuring your age in days makes the passage of time vivid in a way that counting birthdays does not.
        </p>
        <p>
          The 10,000-day milestone has become a popular informal celebration, equivalent to approximately 27 years and 4 months. It is a number large enough to feel significant and specific enough to calculate precisely. Many people find it a more meaningful marker than rounding to the nearest decade.
        </p>
        <p>
          Philosopher Oliver Burkeman, in his book <em>Four Thousand Weeks</em>, argues that the average human life spans only about 4,000 weeks — a figure that is both humbling and clarifying. In days, that same life is roughly 28,000 days. Knowing your current day count against that total is a way of understanding where you are on that arc.
        </p>

        <h2 className="font-display text-[var(--text)] text-2xl pt-4">Leap Years and Day Count Accuracy</h2>
        <p>
          Leap years add one extra day every four years (with exceptions for century years not divisible by 400). Over a 30-year life, this adds approximately 7–8 extra days to your total. The calculator accounts for all leap years automatically, giving you a count accurate to the current second rather than an approximation based on 365-day years.
        </p>
        <p>
          One interesting quirk: people born on February 29 (leap day) technically only have a calendar birthday every four years. In legal terms, most jurisdictions treat March 1 as the non-leap-year equivalent. In day count terms, however, they accumulate days at exactly the same rate as everyone else.
        </p>
      </section>

      {/* FAQ */}
      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How Many Days Have I Been Alive? Days by Age</h2>
        <p>If you only want a quick estimate, multiply your age by 365.25. The table gives the result for common ages, rounded to the nearest day. Your exact number depends on your birth date, so use the calculator above for that.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Age</th><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Days (approx.)</th></tr></thead>
            <tbody>
              {[[18, '6,575'], [21, '7,670'], [25, '9,131'], [30, '10,958'], [40, '14,610'], [50, '18,263'], [65, '23,741']].map(([a, d]) => (
                <tr key={a} className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">{a} years</td><td className="px-4 py-3 text-[var(--muted)]">{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>To count the days between any two dates, such as a birth date and a past date, use the <a href="/days-between-dates" className="underline">days between dates calculator</a>. To see when you reach 10,000 days, use the <a href="/age-milestone-calculator" className="underline">age milestone calculator</a>. For minutes, see the <a href="/minutes-old-calculator" className="underline">minutes old calculator</a>.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Counting Your Days by Hand: a Worked Example</h2>
        <p>Say someone was born on 14 March 1995 and we want their age in days on 1 January 2026. The calculator does this in a blink, but the steps are worth knowing, because they show where the usual mistakes come from.</p>
        <p><strong>Step 1: count whole years.</strong> From 14 March 1995 to 14 March 2025 is 30 years. That is 30 × 365 = 10,950 days, plus one extra day for each 29 February in between. Those fall in 1996, 2000, 2004, 2008, 2012, 2016, 2020 and 2024, so 8 extra days. Total: 10,958 days.</p>
        <p><strong>Step 2: count the remaining days.</strong> From 14 March 2025 to 1 January 2026 is 293 days. Add them: 10,958 + 293 = <strong>11,251 days</strong>.</p>
        <p><strong>Step 3: sanity check.</strong> 11,251 ÷ 365.25 = 30.8 years, which matches an age of 30 years, 9 months and 18 days.</p>
        <p>The common errors are forgetting leap days (the answer drifts by about a day every four years), counting both the start and end date (off by one), and using 30 days for every month. The page calculator uses the actual calendar, so none of these apply. Because it measures from local midnight, a daylight-saving change can move the hour count by an hour but never changes the day count.</p>
      </section>


      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {faqSchema.mainEntity.map((faq) => (
            <details key={faq.name} className="group py-1">
              <summary className="flex items-center justify-between py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] transition-colors list-none">
                {faq.name}
                <svg className="w-4 h-4 text-[var(--muted)] group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{faq.acceptedAnswer.text}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools current="/days-old-calculator" />
    </>
  );
}
