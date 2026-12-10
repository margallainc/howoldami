import type { Metadata } from 'next';
import Link from 'next/link';
import ConceptionTool from '../components/ConceptionTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Conception Calculator: Estimate From Your Due Date',
  description:
    'Estimate a rough conception date from a due date using the standard 280-day rule. Not an exact date and not paternity evidence; clinical dating uses menstrual history and ultrasound.',
  alternates: { canonical: '/conception-calculator' },
  openGraph: {
    title: 'Conception Calculator: Estimate From Your Due Date',
    description: 'A rough conception estimate from a due date, with its limits stated plainly.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How is the conception date estimated?',
    a: 'With the standard obstetric convention: the due date is 280 days after the first day of the last period, and conception happens about 14 days into that cycle. Counting back, the rough conception estimate is the due date minus 266 days.',
  },
  {
    q: 'How accurate is the estimate?',
    a: 'It has no fixed accuracy. The 280-day rule assumes a 28-day cycle with ovulation on day 14, and real cycles vary. It cannot identify an exact conception date. Actual pregnancy dating comes from menstrual history and, most reliably, an ultrasound read by a clinician.',
  },
  {
    q: 'Can this establish paternity?',
    a: 'No. A rough date convention like this one cannot establish paternity, and neither can any calendar-based estimate. Questions about paternity are separate from date conventions and need proper medical and legal channels.',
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
        name: 'Conception Calculator', url: 'https://secondsalive.com/conception-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Conception calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Rough Conception Estimate From a Due Date
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter a due date to see the conception date implied by the standard 280-day rule, and the last period date it assumes.
        </p>
      </section>

      <ConceptionTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">A convention, not a measurement</h2>
        <p>
          The rule counts 280 days from the first day of the last period to the due date, with conception about 14 days in, so the estimate here is the due date minus 266 days. Real cycles vary, so the result has no fixed accuracy: it cannot identify an exact conception date, and it cannot establish paternity. Pregnancy dating comes from menstrual history and, most reliably, an ultrasound read by a clinician.
        </p>
        <p>
          For where a pregnancy stands now, see the <Link href="/pregnancy-weeks-calculator" className="underline">pregnancy weeks calculator</Link>, which shows weeks pregnant, trimester and due date from the last period.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Where the 280-day rule comes from</h2>
        <p>The convention is known as Naegele&apos;s rule, used in obstetrics since the early 1800s: take the first day of the last period, add one year, subtract three months and add seven days. It assumes a 28-day cycle with ovulation on day 14, so conception lands about 266 days before the due date. The rule survives because it needs nothing more than a date most people can recall.</p>
        <p>Real pregnancies rarely follow the textbook. Only a small share of babies arrive on their exact due date; most arrive within a window of about two weeks on either side. Clinicians treat the due date as the centre of a range, and an early ultrasound, which measures the embryo directly, is the check that tightens the range.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">What moves the estimate</h2>
        <p><strong>Cycle length.</strong> The rule assumes 28 days. A 35-day cycle ovulates about a week later, shifting the likely conception date and the due date by the same amount. Many calculators, including clinical ones, adjust for a stated cycle length.</p>
        <p><strong>Irregular cycles and uncertain dates.</strong> If the last period date is a guess, every date derived from it is a guess too. That is the most common reason a first-trimester ultrasound moves a due date.</p>
        <p><strong>Conception itself is a window.</strong> An egg is fertile for roughly a day, but sperm survive several days, so the practical conception window runs about five to six days. Any tool that names a single date is picking the centre of that window.</p>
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
