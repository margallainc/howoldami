import type { Metadata } from 'next';
import Link from 'next/link';
import RelatedTools from '../components/RelatedTools';
import AgeCalculator from '../components/AgeCalculator';

export const metadata: Metadata = {
  title: 'How Many Seconds Old Am I? Live Counter',
  description:
    'How old are you in seconds? Enter your birth date to see how many seconds you have been alive, counting live, plus when you will reach your billionth second.',
  alternates: { canonical: '/seconds-old-calculator' },
  openGraph: {
    title: 'How Many Seconds Old Am I? Live Counter',
    description: 'How many seconds have you been alive? Your live count and your billionth second.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How many seconds old am I at 30 years?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'At exactly 30 years old, you have lived approximately 946,728,000 seconds (30 × 365.25 × 86,400) — just under one billion. The billion-second birthday falls at approximately 31 years and 251 days, making it a surprisingly precise and celebratable milestone.',
      },
    },
    {
      '@type': 'Question',
      name: 'When is my one billion second birthday?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'One billion seconds equals approximately 31.7 years (11,574 days, 1 hour, 46 minutes and 40 seconds). To find your 1-billion-second birthday, add 11,574 days (roughly 31 years and 251 days) to your birthdate. Many people celebrate this as a unique milestone.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many seconds does the average human live?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Based on the global average life expectancy of approximately 73 years, the average human lives around 2,303,704,800 seconds — roughly 2.3 billion seconds. In countries with higher life expectancy like Japan (84 years), this rises to about 2,650,838,400 seconds.',
      },
    },
    {
      '@type': 'Question',
      name: 'What happens in one second?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In one second: your heart beats approximately once, the Earth travels about 30 kilometres in its orbit around the Sun, lightning strikes the Earth\'s surface about 40 times per second worldwide by satellite estimates, and the human eye can distinguish 10–12 separate still images (the basis of film at 24 frames per second). The second is defined scientifically as 9,192,631,770 cycles of radiation from a caesium-133 atom.',
      },
    },
  ],
};

const secondMilestones = [
  { seconds: '1,000,000', equivalent: '11 days, 13 hours', note: 'One million seconds' },
  { seconds: '100,000,000', equivalent: '3 yrs 2 mo', note: 'One hundred million seconds' },
  { seconds: '500,000,000', equivalent: '15 yrs 10 mo', note: 'Half a billion seconds' },
  { seconds: '1,000,000,000', equivalent: '31 yrs 251 days', note: 'The billion-second birthday' },
  { seconds: '1,500,000,000', equivalent: '47 yrs 7 mo', note: '1.5 billion seconds' },
  { seconds: '2,000,000,000', equivalent: '63 yrs 5 mo', note: 'Two billion seconds' },
  { seconds: '2,500,000,000', equivalent: '79 yrs 3 mo', note: 'Full life milestone' },
];

export default function SecondsOldCalculator() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Seconds Old Calculator', url: 'https://secondsalive.com/seconds-old-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      })}} />

      <section className="-mt-6 sm:mt-0 mb-6 sm:mb-12 sm:pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-3 sm:mb-6">Seconds old calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)' }}>
          How Many Seconds Old Am I?
        </h1>
        <p className="text-[var(--muted)] text-base max-w-2xl leading-relaxed">
          Enter your birth date to watch the seconds count up.
        </p>
      </section>

      <AgeCalculator highlightStat="totalSeconds" corePresentation />

      <section className="mt-12 sm:mt-16">
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed mb-4">
          Of all the ways to measure your age, seconds is the most dramatic. The number is so large it almost stops meaning anything — and then it starts meaning everything. A 30-year-old has lived nearly one billion seconds. A 65-year-old is approaching two billion. These are numbers that belong to astronomy, yet they describe the length of a human life.
        </p>
      </section>


      <section className="mt-20">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Second milestones across a lifetime</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Seconds</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Age equivalent</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Note</th>
              </tr>
            </thead>
            <tbody>
              {secondMilestones.map((m, i) => (
                <tr key={m.seconds} className="border-b border-[var(--border)]" style={{ background: i % 2 === 0 ? 'var(--bg)' : 'var(--surface)' }}>
                  <td className="px-4 py-3 font-display text-[var(--gold)]">{m.seconds}</td>
                  <td className="px-4 py-3 text-[var(--text)]">{m.equivalent}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{m.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-16 max-w-2xl space-y-6 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The Billion-Second Birthday</h2>
        <p>
          The most celebrated second-based milestone is the one-billion-second birthday, which falls at approximately 31.7 years (11,574 days, 1 hour, 46 minutes and 40 seconds) of age. It is a precise, uncommon, and oddly personal milestone — the kind that only exists because we decided to count this way, and is more interesting for it.
        </p>
        <p>
          One billion seconds is 1,000,000,000 seconds. Written out, it is a number that looks astronomical. Yet it describes a perfectly ordinary human lifespan milestone. The number one trillion seconds, by contrast, equals approximately 31,700 years — predating the existence of writing by more than 26,000 years. A trillion seconds of human life has never been lived.
        </p>
        <p>
          Seconds measure a life on Earth, where one year is one orbit of the Sun. Counted in the years of another planet, your age is different again: the <Link href="/planet-age-calculator" className="underline">planet age calculator</Link> shows it for Mercury through Neptune.
        </p>

        <h2 className="font-display text-[var(--text)] text-2xl pt-4">What Is a Second, Exactly?</h2>
        <p>
          The second was originally defined as 1/86,400 of a mean solar day (one day has 24 hours × 60 minutes × 60 seconds = 86,400 seconds). Since 1967, the International System of Units has defined one second as exactly 9,192,631,770 oscillations of the radiation emitted by a caesium-133 atom. This atomic definition is stable to within roughly one second in 100 million years — far more precise than any astronomical measurement.
        </p>
        <p>
          In everyday perception, a second is roughly the duration of a heartbeat, the time it takes to say &ldquo;one elephant,&rdquo; and the shortest interval most people can estimate with accuracy using only their sense of time. Experiments in time perception show that emotional states dramatically affect our subjective experience of the second: fear slows it, boredom stretches it, and flow states compress it to near-nothing.
        </p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Your Billionth Second: a Worked Example</h2>
        <p>One billion seconds is 11,574 days, or about 31.7 years. For someone born on 14 March 1995, their billionth second arrives around 20 November 2026, and the two-billionth around 29 July 2058, at age 63.4.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Milestone</th><th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Equals</th></tr></thead>
            <tbody><tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">1,000,000 seconds</td><td className="px-4 py-3 text-[var(--muted)]">11 days, 13 hours, 46 minutes</td></tr><tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">100,000,000 seconds</td><td className="px-4 py-3 text-[var(--muted)]">about 3.17 years (1,157 days)</td></tr><tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">1,000,000,000 seconds</td><td className="px-4 py-3 text-[var(--muted)]">about 31.69 years (11,574 days)</td></tr><tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">2,000,000,000 seconds</td><td className="px-4 py-3 text-[var(--muted)]">about 63.4 years</td></tr><tr className="border-b border-[var(--border)]"><td className="px-4 py-3 text-[var(--text)]">Born 14 Mar 1995, on 1 Jan 2026</td><td className="px-4 py-3 text-[var(--muted)]">972,086,400 seconds (11,251 days × 86,400)</td></tr></tbody>
          </table>
        </div>
        <p>To find your own billionth second, divide 1,000,000,000 by 86,400 to get 11,574.07 days, then add that many days to your birth date. The calculator assumes you were born at midnight in your device’s time zone.</p>
        <p>One caveat on precision: official UTC time has occasionally added a leap second to keep clocks aligned with Earth&apos;s rotation (27 so far, the most recent at the end of 2016). That adds under half a minute to a lifetime, so it does not affect these counts in any visible way.</p>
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

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.bipm.org/en/si-base-units/second" target="_blank" rel="noopener noreferrer">BIPM: SI base unit, the second (9,192,631,770 caesium-133 transitions)</a></li>
          <li><a className="underline" href="https://www.timeanddate.com/time/leapseconds.html" target="_blank" rel="noopener noreferrer">timeanddate.com: Leap seconds (27 in total, the last at the end of 2016)</a></li>
          <li><a className="underline" href="https://www.nist.gov/pml/time-and-frequency-division/leap-seconds-faqs" target="_blank" rel="noopener noreferrer">NIST: Leap Seconds FAQs</a></li>
          <li><a className="underline" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html" target="_blank" rel="noopener noreferrer">NASA: Earth fact sheet (mean orbital velocity 29.78 km/s)</a></li>
          <li><a className="underline" href="https://www.noaa.gov/jetstream/lightning" target="_blank" rel="noopener noreferrer">NOAA: Lightning (about 40 flashes per second worldwide)</a></li>
          <li><a className="underline" href="https://www.who.int/data/gho/data/themes/mortality-and-global-health-estimates/ghe-life-expectancy-and-healthy-life-expectancy" target="_blank" rel="noopener noreferrer">WHO: Life expectancy and healthy life expectancy (global 73.3 years in 2023)</a></li>
        </ul>
      </section>

      <RelatedTools current="/seconds-old-calculator" />
    </>
  );
}
