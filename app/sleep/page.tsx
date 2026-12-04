import type { Metadata } from 'next';
import SleepCalculator from './SleepCalculator';


export const metadata: Metadata = {
  title: 'Sleep Calculator: Bedtime and Wake-Up Times by Cycle',
  description:
    'Sleep cycle calculator: enter a wake-up time or bedtime to get times that fit whole 90-minute cycles. Adjustable fall-asleep time. Sources: NIH, CDC, AASM.',
  alternates: { canonical: '/sleep' },
  robots: { index: true, follow: true },
  openGraph: {
    title: 'Sleep Calculator: Bedtime and Wake-Up Times by Cycle',
    description:
      'Find a bedtime or wake-up time that fits whole sleep cycles of about 90 minutes, with sources from NIH, CDC and AASM.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

export default function SleepPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Sleep Cycle Calculator',
            description:
              'Find a bedtime or wake-up time that fits whole sleep cycles of about 90 minutes.',
            url: 'https://secondsalive.com/sleep',
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'How long is a sleep cycle?', acceptedAnswer: { '@type': 'Answer', text: 'About 80 to 100 minutes according to the U.S. National Heart, Lung, and Blood Institute. The calculator uses 90 minutes.' } },
              { '@type': 'Question', name: 'How many sleep cycles should I get?', acceptedAnswer: { '@type': 'Answer', text: 'Usually four to six cycles happen in a night. For adults, 7 or more hours is the guideline from the AASM, SRS and CDC, which is about five cycles or more.' } },
            ],
          }),
        }}
      />

      {/* ── Hero ── */}
      <section className="mb-16 sm:mb-20 pt-4 sm:pt-8">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-8 sm:mb-10">
          Sleep calculator
        </p>
        <h1
          className="font-display text-[var(--text)] leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
        >
          Wake up feeling<br className="hidden sm:block" /> rested, not groggy.
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-xl leading-relaxed">
          Sleep cycle calculator. Enter a wake-up time or a bedtime and see times that fit whole
          sleep cycles of about 90 minutes.
        </p>
      </section>

      {/* ── Calculator ── */}
      <SleepCalculator />

      {/* ── Explanation, sourced ── */}
      <section className="mt-20 sm:mt-24 pt-10 border-t border-[var(--border)] max-w-2xl text-[var(--text)] text-sm leading-relaxed space-y-8">
        <div>
          <h2 className="font-display text-2xl mb-3">How sleep cycles work</h2>
          <p className="mb-3">
            During sleep you move through two phases, non-REM and REM sleep. According to the
            U.S. National Heart, Lung, and Blood Institute (NHLBI), the cycle starts over every 80
            to 100 minutes, and there are usually four to six cycles a night. Non-REM sleep has
            three stages, from the shift into sleep to deep, slow-wave sleep. You usually spend
            more time in deep sleep early in the night and more time in REM sleep later in the
            night.
          </p>
          <p>
            The 90-minute figure this calculator uses is the middle of that 80 to 100 minute
            range. Your own cycles can be shorter or longer, and they change from night to night,
            so treat the times above as a starting point and not an exact schedule.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl mb-3">How much sleep do adults need?</h2>
          <p className="mb-3">
            The American Academy of Sleep Medicine and the Sleep Research Society recommend that
            adults sleep 7 or more hours a night on a regular basis. Their consensus statement
            links regularly sleeping less than 7 hours with worse health outcomes, including
            weight gain, diabetes, high blood pressure, heart disease, stroke and depression. The
            CDC gives the same guideline for adults 18 to 60, 7 to 9 hours for ages 61 to 64, and
            7 to 8 hours from age 65.
          </p>
          <p>
            Five full cycles at 90 minutes is 7.5 hours, which sits inside those ranges. Six
            cycles is 9 hours. Four cycles is 6 hours, which is under the 7 hour guideline for
            adults, so use it only now and then. Individual need varies with genetics, health and
            circumstances, and the AASM and SRS note that the biology behind sleep need is still
            being studied.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl mb-3">Why waking at the end of a cycle may feel easier</h2>
          <p className="mb-3">
            Sleep inertia is the groggy, impaired state that can follow waking up. A clinical
            review in Sleep Medicine Reviews (Trotti, 2017) describes it as a transitional state
            with reduced alertness and performance after waking. Research also finds that the
            effect is stronger when you wake during the body&apos;s biological night. The idea
            that an alarm lands better at the end of a cycle is popular, but the evidence for
            timing alarms to 90-minute marks is limited. Getting enough total sleep and keeping a
            steady schedule matter more.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl mb-3">Habits the CDC lists for better sleep</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Go to bed and get up at the same time every day.</li>
            <li>Keep your bedroom quiet, relaxing and at a cool temperature.</li>
            <li>Turn off electronic devices at least 30 minutes before bedtime.</li>
            <li>Avoid large meals and alcohol before bedtime.</li>
            <li>Avoid caffeine in the afternoon or evening.</li>
            <li>Exercise regularly and keep a healthy diet.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl mb-3">Frequently asked questions</h2>
          <h3 className="font-semibold mt-3">How long is a sleep cycle?</h3>
          <p>About 80 to 100 minutes according to NHLBI. The calculator uses 90 minutes.</p>
          <h3 className="font-semibold mt-3">How many cycles should I get?</h3>
          <p>
            Usually four to six cycles happen in a night. For adults, 7 or more hours is the
            guideline, which is about five cycles or more.
          </p>
          <h3 className="font-semibold mt-3">Why does the calculator add 14 minutes?</h3>
          <p>
            It assumes it takes you some time to fall asleep after getting into bed. 14 minutes is
            an adjustable assumption in the calculator, not a medical figure. Change it to match
            how long you usually take.
          </p>
          <h3 className="font-semibold mt-3">Can this calculator diagnose a sleep problem?</h3>
          <p>
            No. If you regularly have trouble sleeping, wake often, or feel tired after enough
            sleep, talk to a healthcare provider. The CDC lists insomnia, restless legs syndrome,
            narcolepsy and sleep apnea as common sleep disorders.
          </p>
        </div>

        <aside role="note" className="rounded-lg border border-[var(--border)] px-4 py-3 text-xs text-[var(--muted)]">
          This page is general information, not medical advice. Results are estimates based on
          average cycle length.
        </aside>

        <div>
          <h2 className="font-display text-2xl mb-3">Sources</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><a className="underline" href="https://www.nhlbi.nih.gov/health/sleep/stages-of-sleep" target="_blank" rel="noopener noreferrer">NHLBI, NIH: How Sleep Works, Sleep Phases and Stages</a></li>
            <li><a className="underline" href="https://www.nhlbi.nih.gov/health/sleep-deprivation/how-much-sleep" target="_blank" rel="noopener noreferrer">NHLBI, NIH: How Much Sleep Is Enough</a></li>
            <li><a className="underline" href="https://www.cdc.gov/sleep/about/index.html" target="_blank" rel="noopener noreferrer">CDC: About Sleep</a></li>
            <li><a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC4442216/" target="_blank" rel="noopener noreferrer">Watson et al., 2015. Recommended Amount of Sleep for a Healthy Adult: A Joint Consensus Statement of the AASM and SRS. Journal of Clinical Sleep Medicine</a></li>
            <li><a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3130065/" target="_blank" rel="noopener noreferrer">Scheer et al. An Endogenous Circadian Rhythm in Sleep Inertia Results in Greatest Cognitive Impairment upon Awakening during the Biological Night</a></li>
            <li><a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5337178/" target="_blank" rel="noopener noreferrer">Trotti, 2017. Waking up is the hardest thing I do all day: Sleep inertia and sleep drunkenness. Sleep Medicine Reviews</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
