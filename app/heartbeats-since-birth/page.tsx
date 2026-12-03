import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedTools from '../components/RelatedTools';
import AgeCalculator from '../components/AgeCalculator';

export const metadata: Metadata = {
  title: 'How Many Heartbeats Have I Had?',
  description:
    'Find out how many times your heart has beaten since birth. Heart rate data by age, resting vs. athletic rates, animal comparisons, and your live heartbeat count.',
  alternates: { canonical: '/heartbeats-since-birth' },
  openGraph: {
    title: 'How Many Heartbeats Have I Had?',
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
        text: 'At a constant 70 beats per minute over 73 years the arithmetic gives about 2.7 billion beats (70 × 60 × 24 × 365.25 × 73). That is a calculation from an assumed rate, not a measured human average. Resting heart rate varies: people with lower resting rates accumulate fewer beats in the same time, and people with higher resting rates accumulate more. A 2017 meta-analysis of cohort studies found a higher resting heart rate associated with higher cardiovascular disease and all-cause mortality risk, which shows association, not cause.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a normal resting heart rate?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'For adults, a normal resting heart rate is between 60 and 100 beats per minute (bpm). MedlinePlus lists 40 to 60 bpm for well-trained athletes. A resting rate above 100 bpm (tachycardia) or below 60 bpm (bradycardia) is not always a problem, but the American Heart Association says it can signal one, so ask a doctor about a rate that stays outside the normal range or comes with symptoms.',
      },
    },
    {
      '@type': 'Question',
      name: 'Does a lower resting heart rate mean a longer life?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A 2017 meta-analysis of cohort studies found a higher resting heart rate associated with higher cardiovascular risk and all-cause mortality. These are associations, not proof of cause, and they say nothing certain about one person. A low resting rate is common in athletes, but a low rate together with dizziness, fainting or fatigue is worth discussing with a doctor.',
      },
    },
    {
      '@type': 'Question',
      name: 'Which animal has the most heartbeats per minute?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Etruscan pygmy shrew, the world\'s smallest mammal by mass, has one of the highest heart rates of any mammal, up to 1,511 beats per minute (Jürgens et al., 1996). The US National Park Service cites 1,260 bpm measured in a blue-throated hummingbird. At the other extreme, a 2019 PNAS study recorded a blue whale heart rate as low as 2 beats per minute during dives.',
      },
    },
  ],
};

const heartRateByAge = [
  { age: 'Newborn (0–1 mo)', bpm: '70–190', note: 'Widest range of any age group' },
  { age: 'Infant (1–11 mo)', bpm: '80–160', note: 'Faster than adults' },
  { age: 'Child (1–2 yrs)', bpm: '80–130', note: 'Rates fall with age' },
  { age: 'Child (3–4 yrs)', bpm: '80–120', note: 'Rates fall with age' },
  { age: 'Child (5–6 yrs)', bpm: '75–115', note: 'Rates fall with age' },
  { age: 'Child (7–9 yrs)', bpm: '70–110', note: 'Rates fall with age' },
  { age: 'Age 10 and older, adults and seniors', bpm: '60–100', note: 'Normal resting range' },
  { age: 'Well-trained athlete', bpm: '40–60', note: 'Lower rates are common in athletes' },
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
          Your heart has been beating since before you were born — about 22 days after fertilization, according to a standard embryology timeline, the heart begins to beat. By the time you reach your third decade, at an assumed 70 beats per minute, it has beaten over a billion times.
        </p>
        <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
          The counter below estimates your total heartbeats at an average resting rate of 70 beats per minute — an assumed figure inside the 60 to 100 bpm normal resting range for adults. Enter your birthdate to see the number counting live.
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
          A 2017 systematic review and meta-analysis (Aune et al.) found that a higher resting heart rate was associated with higher risk of cardiovascular disease and all-cause mortality, though the authors note the evidence is not fully consistent. These studies show association, not cause, and they cannot predict how long any one person will live.
        </p>
                <h2 className="font-display text-[var(--text)] text-2xl pt-4">The Heart Rate Budget — Animal Comparisons</h2>
        <p>
          Levine (1997) reported an inverse relationship between resting heart rate and life expectancy among mammals, and that heartbeats per lifetime are, within an order of magnitude, remarkably constant across species. It is a rough pattern, not a law, and it does not show that a person has a fixed number of beats to spend.
        </p>
        <p>
          Humans live longer than this pattern would predict, and this page does not claim to know why.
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
        <h2 className="font-display text-[var(--text)] text-xl pt-4">Sources</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><a className="underline" href="https://medlineplus.gov/ency/article/003399.htm" target="_blank" rel="noopener noreferrer">MedlinePlus (NIH): Pulse, resting heart rate by age and for athletes</a></li>
          <li><a className="underline" href="https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse" target="_blank" rel="noopener noreferrer">American Heart Association: All About Heart Rate</a></li>
          <li><a className="underline" href="https://www.vhlab.umn.edu/atlas/congenital-defects-tutorial/normal-cardiac-development/development-timeline-of-human-heart-embryology.shtml" target="_blank" rel="noopener noreferrer">University of Minnesota: Development timeline of human heart embryology</a></li>
          <li><a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/28552551/" target="_blank" rel="noopener noreferrer">Aune et al. (2017): Resting heart rate and the risk of cardiovascular disease, total cancer and all-cause mortality</a></li>
          <li><a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/9316546/" target="_blank" rel="noopener noreferrer">Levine (1997), J Am Coll Cardiol: Rest heart rate and life expectancy</a></li>
          <li><a className="underline" href="https://pubmed.ncbi.nlm.nih.gov/9110952/" target="_blank" rel="noopener noreferrer">Jürgens et al. (1996): Heart and respiratory rates in the Etruscan shrew</a></li>
          <li><a className="underline" href="https://www.pnas.org/doi/full/10.1073/pnas.1914273116" target="_blank" rel="noopener noreferrer">Goldbogen et al. (2019), PNAS: blue whale heart rate recorded with an ECG tag</a></li>
          <li><a className="underline" href="https://npshistory.com/publications/cham/brochures/hummingbirds.pdf" target="_blank" rel="noopener noreferrer">National Park Service: Hummingbirds brochure</a></li>
        </ul>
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
