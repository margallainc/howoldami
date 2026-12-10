import type { Metadata } from 'next';
import Link from 'next/link';
import GoldenBirthdayTool from '../components/GoldenBirthdayTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Golden Birthday Calculator: When Is My Golden Birthday?',
  description:
    'Your golden birthday is the year you turn the same age as your birth date. Born on the 25th? Yours is at 25. Find the exact date and the days until it.',
  alternates: { canonical: '/golden-birthday-calculator' },
  openGraph: {
    title: 'Golden Birthday Calculator: When Is My Golden Birthday?',
    description: 'The birthday when your age matches your birth date, with the days until it.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What is a golden birthday?',
    a: 'The birthday on which your age matches the day of the month you were born. Someone born on the 25th of a month has a golden birthday when they turn 25; born on the 3rd, it is when they turn 3. It happens exactly once.',
  },
  {
    q: 'What if my golden birthday already passed?',
    a: 'Anyone born on the 1st through the 18th has their golden birthday as a child or teenager, so most adults have already had theirs. The calculator shows the date it fell on and how long ago it was.',
  },
  {
    q: 'Is a golden birthday the same as a champagne birthday?',
    a: 'Yes. Champagne birthday is another name for the same idea: your age matching your birth date. It is unrelated to golden anniversaries, which mark 50 years.',
  },
  {
    q: 'What about people born on the 29th, 30th or 31st?',
    a: 'Their golden birthday comes at 29, 30 or 31. A February 29 birthday still works: the golden birthday is the year they turn 29, celebrated on the actual birth date in leap years or on February 28 in other years.',
  },
];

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
        name: 'Golden Birthday Calculator', url: 'https://secondsalive.com/golden-birthday-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Golden birthday calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          When Is My Golden Birthday?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to find the birthday when your age matches your birth date, and how long until it, or since it.
        </p>
      </section>

      <GoldenBirthdayTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">One birthday per lifetime</h2>
        <p>
          Every birth date has exactly one golden birthday. Early-month birthdays get theirs as children; a birth date on the 31st means waiting until 31. Also called a champagne birthday, it is a modern tradition rather than an ancient one, which is why so many people only hear of it after theirs has passed.
        </p>
        <p>
          For the date six months after your birthday, see the <Link href="/half-birthday-calculator" className="underline">half birthday calculator</Link>, and for the countdown to the real one, the <Link href="/next-birthday-countdown" className="underline">birthday countdown</Link>.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Golden birthday ages by birth date</h2>
        <p>Your golden birthday age is simply the day of the month you were born. A few examples:</p>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
              <th className="py-2 pr-4 font-normal">Born on the</th>
              <th className="py-2 pr-4 font-normal">Golden birthday</th>
              <th className="py-2 font-normal">Stage of life</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">1st</td><td className="py-2 pr-4 text-[var(--text)]">Age 1</td><td className="py-2 text-[var(--text)]">First birthday</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">7th</td><td className="py-2 pr-4 text-[var(--text)]">Age 7</td><td className="py-2 text-[var(--text)]">Primary school</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">16th</td><td className="py-2 pr-4 text-[var(--text)]">Age 16</td><td className="py-2 text-[var(--text)]">Sweet sixteen</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">21st</td><td className="py-2 pr-4 text-[var(--text)]">Age 21</td><td className="py-2 text-[var(--text)]">Doubles with a milestone birthday in the US</td></tr>
            <tr className="border-b border-[var(--border)]"><td className="py-2 pr-4 text-[var(--text)]">25th</td><td className="py-2 pr-4 text-[var(--text)]">Age 25</td><td className="py-2 text-[var(--text)]">Mid-twenties</td></tr>
            <tr><td className="py-2 pr-4 text-[var(--text)]">31st</td><td className="py-2 pr-4 text-[var(--text)]">Age 31</td><td className="py-2 text-[var(--text)]">The longest possible wait</td></tr>
          </tbody>
        </table>
        <p>Nobody waits past 31, because no month has more than 31 days. That upper limit is part of the charm: every golden birthday happens in the first third of life.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">If yours has already passed</h2>
        <p>Most people born early in the month only learn the term as adults, long after the day itself. The usual fixes: celebrate the golden birthday of a child, niece or nephew instead, or mark the reverse version some families use, the birthday when your age matches the last two digits of your birth year. Someone born in 1995 gets that one at 95, so the day-of-month version remains the realistic one.</p>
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

      <RelatedTools current="/golden-birthday-calculator" />
    </>
  );
}
