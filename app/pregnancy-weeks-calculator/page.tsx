import type { Metadata } from 'next';
import Link from 'next/link';
import PregnancyTool from '../components/PregnancyTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Pregnancy Calculator: How Many Weeks Pregnant Am I + Due Date',
  description:
    'Work out how many weeks pregnant you are from the first day of your last period. See your trimester, estimated due date and time to go. Free, instant, no sign-up.',
  alternates: { canonical: '/pregnancy-weeks-calculator' },
  openGraph: {
    title: 'Pregnancy Calculator: How Many Weeks Pregnant Am I + Due Date',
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
    a: 'As 280 days (40 weeks) from the first day of your last period. It is an estimate: pregnancy normally lasts between 37 and 42 weeks, and it is common to give birth before or after the due date.',
  },
  {
    q: 'What are the three trimesters?',
    a: 'Using the ACOG definitions, the first trimester runs from the first day of your last period to 13 weeks 6 days, the second from 14 weeks 0 days to 27 weeks 6 days and the third from 28 weeks 0 days. Other sources, including the NHS and the US Office on Women\'s Health, draw the trimester lines a week or two differently. ACOG calls 37 0/7 to 38 6/7 weeks early term, 39 0/7 to 40 6/7 full term, 41 0/7 to 41 6/7 late term and 42 0/7 weeks or beyond post-term.',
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
        <p>Pregnancy is measured from the first day of the last menstrual period, even though conception happens about two weeks later. ACOG notes that these extra two weeks are counted at the start of a pregnancy when you are not yet pregnant. The due date is 40 weeks (280 days) from that day. Providers count in weeks because calendar months vary in length. Working backward from a due date instead? The <Link href="/conception-calculator" className="underline">conception estimate</Link> applies the same 280-day convention in reverse.</p>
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

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <p className="mb-6 border border-[var(--border)] p-4">
          <strong className="text-[var(--text)]">Medical note.</strong> This calculator gives a date estimate for general information. It is not medical advice and does not replace your doctor, midwife or other qualified health professional, who confirm dating, usually with an ultrasound. Contact your care provider or local emergency services for any urgent symptom.
        </p>
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy" target="_blank" rel="noopener noreferrer">ACOG: How Your Fetus Grows During Pregnancy</a> (40 weeks from the last period, the extra two weeks, trimester definitions)</li>
          <li><a className="underline" href="https://www.acog.org/clinical/guidance/committee-opinion/2013/11/definition-of-term-pregnancy/" target="_blank" rel="noopener noreferrer">ACOG Committee Opinion 579: Definition of Term Pregnancy</a> (early term, full term, late term, post-term)</li>
          <li><a className="underline" href="https://www.acog.org/womens-health/faqs/when-pregnancy-goes-past-your-due-date" target="_blank" rel="noopener noreferrer">ACOG: When Pregnancy Goes Past Your Due Date</a> (280 days from the first day of the last period)</li>
          <li><a className="underline" href="https://www.acog.org/clinical/guidance/committee-opinion/2017/05/methods-for-estimating-the-due-date/" target="_blank" rel="noopener noreferrer">ACOG Committee Opinion 700: Methods for Estimating the Due Date</a> (ultrasound dating)</li>
          <li><a className="underline" href="https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/" target="_blank" rel="noopener noreferrer">NHS: Pregnancy due date calculator</a> (pregnancy normally lasts 37 to 42 weeks)</li>
          <li><a className="underline" href="https://www.nhs.uk/best-start-in-life/pregnancy/preparing-for-labour-and-birth/overdue-have-you-gone-past-your-due-date/" target="_blank" rel="noopener noreferrer">NHS: Overdue, have you gone past your due date?</a></li>
          <li><a className="underline" href="https://womenshealth.gov/pregnancy/youre-pregnant-now-what/stages-pregnancy" target="_blank" rel="noopener noreferrer">Office on Women&apos;s Health: Stages of pregnancy</a></li>
        </ul>
      </section>

      <RelatedTools current="/pregnancy-weeks-calculator" />
    </>
  );
}
