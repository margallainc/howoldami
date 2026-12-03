import type { Metadata } from 'next';
import Link from 'next/link';
import AnniversaryTool from '../components/AnniversaryTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Anniversary Calculator: How Long Have We Been Married?',
  description:
    'Enter your wedding date for the exact time married in days, months and years, your next anniversary date with a countdown, and the traditional gift for it.',
  alternates: { canonical: '/anniversary-calculator' },
  openGraph: {
    title: 'Anniversary Calculator: How Long Have We Been Married?',
    description: 'The exact time since your wedding day, your next anniversary, and its traditional gift.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How do I work out how long I have been married?',
    a: 'Enter your wedding date above. You get the total days, plus the years, months and days since that date, the date of your next anniversary, and how many days away it is.',
  },
  {
    q: 'What are the traditional anniversary gifts by year?',
    a: 'The widely used traditional list in the US includes paper for the 1st, wood for the 5th, tin or aluminum for the 10th, crystal for the 15th, china for the 20th, silver for the 25th, pearl for the 30th, coral for the 35th, ruby for the 40th, sapphire for the 45th, gold for the 50th, and diamond for the 60th and 75th. A separate modern list exists too, so you will see variation between sources.',
  },
  {
    q: 'What is a golden wedding anniversary?',
    a: 'Fifty years of marriage, with gold as the traditional gift. A silver anniversary is 25 years and a diamond anniversary is 60 (75 in some lists). This is different from a golden birthday, which is when your age matches the day of the month you were born.',
  },
  {
    q: 'Does the count include leap years?',
    a: 'Yes. The day count is exact across leap years, and the years-months-days breakdown follows the calendar, so a span crossing February 29 stays correct.',
  },
  {
    q: 'Can I use it for a relationship that is not a marriage?',
    a: 'Of course. Enter any date that matters to you: a first date, an engagement, the day you moved in together. The calculator just measures the time since that day and finds its next anniversary.',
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
        name: 'Anniversary Calculator', url: 'https://secondsalive.com/anniversary-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Anniversary calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Long Have We Been Married?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your wedding date for the exact time since, your next anniversary with a countdown, and the traditional gift for the year you reach.
        </p>
      </section>

      <AnniversaryTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">More than a round number</h2>
        <p>
          An anniversary is the same date each year, but the time behind it is exact: the total days since the wedding, and the years, months and days on the calendar. Both are shown, because &ldquo;10 years&rdquo; and &ldquo;3,652 days&rdquo; feel different, and both are true.
        </p>
        <p>
          The countdown to the next anniversary handles the calendar for you, including leap years. For counting between any two other dates, use the <Link href="/days-between-dates" className="underline">days between dates calculator</Link>. To see what the same span looks like in weeks or hours, try the <Link href="/weeks-old-calculator" className="underline">weeks</Link> or <Link href="/hours-old-calculator" className="underline">hours</Link> calculators.
        </p>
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

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <p className="mb-3">The traditional gift list shown is the widely used US traditional list, matched here year by year against Hallmark&apos;s official list and Encyclopaedia Britannica&apos;s table of traditional and modern gifts. Lists vary between sources, and a separate modern list exists.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://ideas.hallmark.com/articles/anniversary-ideas/anniversary-gifts-by-year/" target="_blank" rel="noopener noreferrer">Hallmark: Anniversary gifts by year (official Hallmark list)</a></li>
          <li><a className="underline" href="https://kids.britannica.com/students/article/marriage/275700" target="_blank" rel="noopener noreferrer">Encyclopaedia Britannica: Marriage - wedding anniversaries table (traditional and modern gifts, including 75th: diamond)</a></li>
        </ul>
      </section>

      <RelatedTools current="/anniversary-calculator" />
    </>
  );
}
