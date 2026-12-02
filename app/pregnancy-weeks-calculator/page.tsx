import type { Metadata } from 'next';
import Link from 'next/link';
import PregnancyTool from '../components/PregnancyTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'How Many Weeks Pregnant Am I? Pregnancy Calculator',
  description:
    'Enter the first day of your last period to see how many weeks pregnant you are, your trimester, estimated due date and time to go. Free, instant, no sign-up.',
  alternates: { canonical: '/pregnancy-weeks-calculator' },
  openGraph: {
    title: 'How Many Weeks Pregnant Am I? Pregnancy Calculator',
    description: 'Weeks pregnant, trimester and estimated due date from your last period date.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How do doctors count pregnancy weeks?',
    a: 'From the first day of your last menstrual period, not from conception. Conception usually happens about two weeks later, so on the day you miss a period you are already counted as about four weeks pregnant. This calculator uses the same convention.',
  },
  {
    q: 'How is my due date calculated?',
    a: 'As 280 days (40 weeks) from the first day of your last period. Only about 5% of babies are born on their exact due date; most arrive within a couple of weeks either side, so think of it as the midpoint of a likely window.',
  },
  {
    q: 'What are the three trimesters?',
    a: 'First trimester is weeks 1 to 12, second is weeks 13 to 26 and third is weeks 27 to 40. Full term is 39 weeks 0 days to 40 weeks 6 days; 37 to 38 weeks is early term and 42 weeks or beyond is post-term.',
  },
  {
    q: 'What if my cycles are irregular?',
    a: 'The 280-day rule assumes a 28-day cycle with ovulation on day 14. With longer, shorter or irregular cycles the estimate can be off, and an early ultrasound (before 14 weeks) dates the pregnancy more accurately. Your provider may adjust the due date.',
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
        name: 'Pregnancy Weeks Calculator', url: 'https://secondsalive.com/pregnancy-weeks-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Pregnancy weeks calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Weeks Pregnant Am I?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter the first day of your last period to see how many weeks and days along you are, your trimester, your estimated due date and how long to go.
        </p>
      </section>

      <PregnancyTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How pregnancy weeks are counted</h2>
        <p>Pregnancy is measured from the first day of the last menstrual period, even though conception happens about two weeks later. The due date is 40 weeks (280 days) from that day. Because calendar months vary in length, providers count in weeks: 40 weeks is about 9 months and 1 week.</p>
        <p>For what happens in each week and trimester, read the <Link href="/blog/how-many-weeks-pregnant-am-i" className="underline">pregnancy weeks, trimesters and milestones guide</Link>. For other date math, try the <Link href="/days-between-dates" className="underline">days between dates</Link> or <Link href="/" className="underline">exact age calculator</Link>.</p>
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

      <RelatedTools current="/pregnancy-weeks-calculator" />
    </>
  );
}
