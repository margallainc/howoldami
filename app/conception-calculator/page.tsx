import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptionTool from '../components/ConceptionTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'When Did I Conceive? Conception Date Calculator',
  description:
    'Estimate your conception date from your due date or your baby\u2019s birth date, using the standard 280-day rule, with the estimated last period date.',
  alternates: { canonical: '/conception-calculator' },
  openGraph: {
    title: 'When Did I Conceive? Conception Date Calculator',
    description: 'Estimate the conception date from a due date or birth date.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How is the conception date estimated?',
    a: 'With the standard obstetric convention: the due date is 280 days after the first day of the last period, and conception happens about 14 days into that cycle. So the estimated conception date is the due date minus 266 days.',
  },
  {
    q: 'How accurate is the estimate?',
    a: 'Treat it as a window of about a week. Ovulation does not always fall on day 14, cycles vary in length, and most babies do not arrive exactly on their due date. When the input is a birth date rather than a due date, the estimate assumes the pregnancy was full term.',
  },
  {
    q: 'Can I work out a due date from the conception date?',
    a: 'Yes, with the same rule: add 266 days to the conception date. The calculator shows that forward direction too, so you can see the due date that the estimated conception date implies.',
  },
  {
    q: 'Why do doctors count pregnancy from the last period?',
    a: 'Because the last period date is usually known while the conception date is not. Counting from the last period adds about two weeks to the gestational age, which is why a pregnancy is called 40 weeks even though conception to birth is about 38.',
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
        name: 'Conception Date Calculator', url: 'https://secondsalive.com/conception-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Conception calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          When Did I Conceive?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter a due date or a birth date to estimate the conception date and the last period date it implies.
        </p>
      </section>

      <ConceptionTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the estimate works</h2>
        <p>
          The standard rule counts 280 days from the first day of the last period to the due date, with conception about 14 days in. Working backwards from a due date, the conception estimate is 266 days earlier. From a birth date, the same math applies, with the extra assumption that the pregnancy ran full term.
        </p>
        <p>
          For where a pregnancy stands now, see the <Link href="/pregnancy-weeks-calculator" className="underline">pregnancy weeks calculator</Link>, which shows weeks pregnant, trimester and due date from the last period.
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

      <RelatedTools current="/conception-calculator" />
    </>
  );
}
