import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedTools from '../components/RelatedTools';
import AgeCalculator from '../components/AgeCalculator';

export const metadata: Metadata = {
  title: 'How Many Heartbeats Have I Had? — Heartbeat Counter',
  description:
    'Find out how many times your heart has beaten since birth. Heart rate data by age, resting vs. athletic rates, animal comparisons, and your live heartbeat count.',
  alternates: { canonical: '/heartbeats-since-birth' },
  openGraph: {
    title: 'How Many Heartbeats Have I Had? — Heartbeat Counter',
    description: 'Your live heartbeat count since birth, heart rate by age, and the science of cardiac longevity.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How many times does the heart beat in a lifetime?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The average human heart beats roughly 2.7 billion times over a lifetime, based on 70 beats per minute over 73 years (70 × 60 × 24 × 365.25 × 73). Resting heart rate varies significantly — athletes with resting rates of 40 bpm accumulate fewer beats in the same time, while people with higher resting rates accumulate more. Large observational studies link a lower resting heart rate with lower cardiovascular risk, but that shows association, not cause.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a normal resting heart rate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For adults, a normal resting heart rate is between 60 and 100 beats per minute (bpm). Athletes and highly fit individuals often have resting rates between 40 and 60 bpm. Rates consistently above 100 bpm at rest (tachycardia) or below 40 bpm (bradycardia, in non-athletes) warrant medical evaluation.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does a lower resting heart rate mean a longer life?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Large observational studies have found that a higher resting heart rate is associated with higher cardiovascular risk. A low resting heart rate from regular aerobic exercise is common in fit people. A low rate together with dizziness, fainting or fatigue can be a medical concern and is worth discussing with a doctor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which animal has the most heartbeats per minute?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Etruscan pygmy shrew, the world\'s smallest mammal by mass, has one of the highest heart rates of any mammal, up to roughly 1,500 beats per minute. Hummingbirds reach around 1,260 bpm in flight. At the other extreme, a 2019 study found a blue whale\'s heart can slow to about 2 beats per minute during deep dives.',
      },
    },
  ],
};

const heartRateByAge = [
  { age: 'Newborn (0–1 mo)', bpm: '120–160', note: 'Highest resting rate of any life stage' },
  { age: 'Infant (1–12 mo)', bpm: '80–140', note: 'Gradual slowing begins' },
  { age: 'Child (1–10 yrs)', bpm: '70–120', note: 'Active play keeps rates elevated' },
  { age: 'Adolescent (10–17)', bpm: '60–100', note: 'Approaching adult baseline' },
  { age: 'Adult (18–64)', bpm: '60–100', note: 'Normal adult range' },
  { age: 'Trained athlete', bpm: '40–60', note: 'Cardiac efficiency from endurance training' },
  { age: 'Older adult (65+)', bpm: '60–100', note: 'Range unchanged; fitness more important' },
];

export default function HeartbeatsSinceBirth() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Heartbeat Counter Since Birth', url: 'https://secondsalive.com/heartbeats-since-birth',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      })}} />

      <section className="mb-12 sm:mb-16 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Heartbeat counter</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}>
          How Many Heartbeats Have I Had?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed mb-4">
          Your heart has been beating since before you were born — approximately 22 days after conception, the primitive cardiovascular system begins its first contractions. By birth, it has already beaten millions of times. By the time you reach your third decade, it has pumped over a billion times. It has never paused, never rested, never asked permission.
        </p>
        <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
          The counter below estimates your total heartbeats at an average resting rate of 70 beats per minute — the commonly cited midpoint for healthy adults. Enter your birthdate to see the number counting live.
        </p>
      </section>

      <AgeCalculator highlightStat="heartbeats" />


      <section className="mt-20">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Normal resting heart rate by age</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Age group</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Beats per minute</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {heartRateByAge.map((row, i) => (
                <tr key={row.age} className="border-b border-[var(--border)]" style={{ background: i % 2 === 0 ? 'var(--bg)' : 'var(--surface)' }}>
                  <td className="px-4 py-3 text-[var(--text)] font-medium">{row.age}</td>
                  <td className="px-4 py-3 font-display text-[var(--gold)]">{row.bpm}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 max-w-2xl space-y-6 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The Heart Rate–Longevity Connection</h2>
        <p>
          A compelling body of research links resting heart rate to lifespan. Several large observational studies have found that people with higher resting heart rates tend to have higher cardiovascular mortality over follow-up periods of many years. These studies show association, not cause, and they cannot predict how long any one person will live.
        </p>
        <p>
          Endurance athletes demonstrate the most striking examples of cardiac adaptation. Elite endurance athletes have been reported with resting rates in the 30s, and well-trained runners commonly measure 40–55 bpm. This lower rate reflects a larger, more efficient heart that pushes more blood with each stroke — a physiological condition called cardiac hypertrophy (the athletic variety). Each beat does more work, and the heart needs fewer of them.
        </p>

        <h2 className="font-display text-[var(--text)] text-2xl pt-4">The Heart Rate Budget — Animal Comparisons</h2>
        <p>
          There is a long-standing biological observation that mammals appear to have a roughly fixed &ldquo;heartbeat budget&rdquo; — on the order of one billion heartbeats over a lifetime, within a factor of two or so for many species. A mouse&apos;s heart beats 500–600 times per minute; it lives 2–3 years. An elephant&apos;s heart beats about 25–30 times per minute; it lives 60–70 years. The product of heart rate × lifespan comes out in a similar range across many species, though it is a rough pattern, not a law.
        </p>
        <p>
          Humans are one of the notable exceptions to this pattern. Our heart rate is moderate (60–100 bpm) but our lifespan vastly exceeds what the simple formula would predict — which scientists generally attribute to factors such as medicine, nutrition and sanitation, though the reasons are debated.
        </p>
      </section>


            <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the Estimate Works: a Worked Example</h2>
        <p>Take someone born on 14 March 1995 and measured on 1 January 2026. That is 11,251 days alive. Multiply by 24 hours and 60 minutes and you get 16,201,440 minutes. At 70 beats per minute, that is 16,201,440 × 70 = 1,134,100,800 heartbeats, a little over 1.13 billion.</p>
        <p>At 70 bpm the heart beats 100,800 times a day (70 × 1,440) and about 36.8 million times a year. Because the calculator uses one fixed average rate, the result is an estimate. Your real total depends on how fast your heart has actually beaten across your life.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Average resting rate</th><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Beats since birth (11,251 days)</th></tr></thead>
            <tbody>
              <tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">60 bpm</td><td className="px-4 py-3 text-[var(--muted)]">972,086,400</td></tr>
              <tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">70 bpm (this calculator)</td><td className="px-4 py-3 text-[var(--muted)]">1,134,100,800</td></tr>
              <tr><td className="px-4 py-3 text-[var(--text)]">80 bpm</td><td className="px-4 py-3 text-[var(--muted)]">1,296,115,200</td></tr>
            </tbody>
          </table>
        </div>
        <p>Each 10 bpm of difference in your average rate moves the total by about 162 million beats at this age. Resting rate is also lower during sleep and higher during exercise, illness and stress, so a single average hides a lot. Children have faster resting rates than adults, which means the 70 bpm assumption slightly undercounts the early years and slightly overcounts the later ones for many people.</p>
        <p>None of this is medical advice. Use this page for curiosity, not to judge your health. If you are worried about your heart rate, talk to a doctor.</p>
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

      <section className="mt-16">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Related</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-px border border-[var(--border)]" style={{ background: 'var(--border)' }}>
          {[
            { href: '/seconds-old-calculator', label: 'Seconds Old' },
            { href: '/days-old-calculator', label: 'Days Old' },
            { href: '/life-expectancy-calculator', label: 'Life Expectancy' },
            { href: '/blog/heartbeats-in-a-lifetime', label: 'Heartbeats in a Lifetime' },
            { href: '/blog/life-expectancy-by-country', label: 'Life Expectancy by Country' },
            { href: '/', label: 'Full Age Calculator' },
          ].map((item) => (
            <Link key={item.href} href={item.href} className="bg-[var(--bg)] px-4 py-4 text-sm text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all">
              {item.label}
            </Link>
          ))}
        </div>
      </section>
      <RelatedTools current="/heartbeats-since-birth" />
    </>
  );
}
