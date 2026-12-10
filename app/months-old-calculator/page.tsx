import type { Metadata } from 'next';
import MonthsOldTool from '../components/MonthsOldTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Age in Months Calculator: How Many Months Old?',
  description:
    'Find your age in months from your birth date, or the age in months on any date. Gives whole months plus days, total weeks and days, and the date of the next month mark.',
  alternates: { canonical: '/months-old-calculator' },
  openGraph: {
    title: 'Age in Months Calculator: How Many Months Old?',
    description: 'Age in months from a birth date, today or on any date, with the next month mark.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How do I calculate my age in months?',
    a: 'Count the whole calendar months from your birth date to the date you are measuring. Each time the day of the month passes your birth day, one more month is complete. Age in months = (years x 12) + months. Someone who is 2 years and 5 months old is 29 months old.',
  },
  {
    q: 'What happens if I was born on the 29th, 30th or 31st?',
    a: 'In a month that is too short, the month mark falls on that month\'s last day. For example, someone born on 31 January reaches one month on 28 February in a common year (29 February in a leap year), and two months on 31 March.',
  },
  {
    q: 'How many months are in a year?',
    a: 'There are 12 calendar months in a year, so 1 year is 12 months, 5 years is 60 months and 18 years is 216 months.',
  },
  {
    q: 'Can I find the age in months on a past or future date?',
    a: 'Yes. Change the &quot;Age as of&quot; date to any date between 1800 and 2200. This is useful for forms that ask for age in months on a specific date.',
  },
];

const byAge = [1, 2, 5, 10, 16, 18, 21, 30, 50, 65];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Age in Months Calculator', url: 'https://secondsalive.com/months-old-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Age in months calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Months Old Am I?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter a birth date to get an age in whole months, plus the extra days, total weeks and days, and the date of the next month mark. Change the &quot;as of&quot; date to get the age in months on any other day.
        </p>
      </section>

      <MonthsOldTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How age in months is counted</h2>
        <p>A month is complete when the date reaches the same day of the next month. A person born on 14 March has a one-month mark on 14 April, two months on 14 May, and so on. If the day does not exist in a month, the last day of that month is used.</p>
        <p>Worked example: born 14 March 1995, measured on 1 January 2026. From 14 March 1995 to 14 December 2025 is 369 whole months (30 years and 9 months). Then 18 more days reach 1 January 2026. So the age is 369 months and 18 days, or 30 years, 9 months and 18 days.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Age</th><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Months</th></tr></thead>
            <tbody>
              {byAge.map((a) => (
                <tr key={a} className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">{a} {a === 1 ? 'year' : 'years'}</td><td className="px-4 py-3 text-[var(--muted)]">{(a * 12).toLocaleString('en-US')}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>For your age in other units, try the <a href="/days-old-calculator" className="underline">days</a>, <a href="/weeks-old-calculator" className="underline">weeks</a> or <a href="/minutes-old-calculator" className="underline">minutes</a> calculators. To get your exact age on a specific date in years, months and days, use the <a href="/age-on-date-calculator" className="underline">age on a date calculator</a>.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">When months are the right unit</h2>
        <p><strong>Babies and toddlers.</strong> Development is tracked in months for the first two years: feeding guidelines, sleep expectations and paediatric checkups are all keyed to age in months. A 14-month-old and a 22-month-old are both &quot;one year old&quot;, which is why parents and doctors keep counting months until about 24.</p>
        <p><strong>Contracts and subscriptions.</strong> Rental agreements, phone plans and free trials run in calendar months. A twelve-month contract that starts on 14 March ends at the twelve-month mark, and the extra-days figure here shows how far into the current month you are.</p>
        <p><strong>Pregnancy.</strong> Clinics count weeks, but everyday conversation counts months, which is how the &quot;nine months&quot; figure persists. The two never line up cleanly because months vary in length, one reason the medical convention settled on weeks.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">{f.q}</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools current="/months-old-calculator" />
    </>
  );
}
