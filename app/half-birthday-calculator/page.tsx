import type { Metadata } from 'next';
import Link from 'next/link';
import HalfBirthdayTool from '../components/HalfBirthdayTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Half Birthday Calculator: When Is My Half Birthday?',
  description:
    'Find your half birthday: the date six months after your birthday. See the date it falls on, your next half birthday and the days until it.',
  alternates: { canonical: '/half-birthday-calculator' },
  openGraph: {
    title: 'Half Birthday Calculator: When Is My Half Birthday?',
    description: 'Your half birthday date, the next one coming, and the days until it.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What is a half birthday?',
    a: 'The date exactly six months after your birthday. Someone born on 14 March has a half birthday on 14 September. Half birthdays repeat every year on that date, halfway between two birthdays.',
  },
  {
    q: 'What if my half birthday falls on a date that does not exist?',
    a: 'When the six-month date is missing, the last day of that month is used. A birthday on 31 August has a half birthday on 28 February (29 in leap years), and a 31 October birthday has a half birthday on 30 April.',
  },
  {
    q: 'Why do people celebrate half birthdays?',
    a: 'They are popular for young children, for people whose birthday falls in a holiday season or exam period, and for schools celebrating summer birthdays. They are informal; there is no official rule, just the six-month date.',
  },
  {
    q: 'Is a half birthday the same as being six months older?',
    a: 'Yes. On your half birthday you are exactly N and a half years old for some whole number N. The months-old calculator shows your age in whole months if you want the precise count.',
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
        name: 'Half Birthday Calculator', url: 'https://secondsalive.com/half-birthday-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Half birthday calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          When Is My Half Birthday?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see the date your half birthday falls on, when your next one is and how many days away it is.
        </p>
      </section>

      <HalfBirthdayTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How half birthdays work</h2>
        <p>A half birthday is the date six calendar months after the birth date, and it repeats every year. When that date does not exist in the month, the month&apos;s last day is used instead: 31 August becomes 28 or 29 February, 31 October becomes 30 April.</p>
        <p>For the real birthday, see the <Link href="/next-birthday-countdown" className="underline">next birthday countdown</Link>, and for your age in months the <Link href="/months-old-calculator" className="underline">age in months calculator</Link>.</p>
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

      <RelatedTools current="/half-birthday-calculator" />
    </>
  );
}
