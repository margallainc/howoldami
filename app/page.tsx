import AgeCalculator from './components/AgeCalculator';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'How Old Am I? — Exact Age Calculator',
            description:
              'Find out exactly how old you are in years, months, days, hours, minutes and seconds. See your life stats counting live.',
            url: 'https://secondsalive.com',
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
              {
                '@type': 'Question',
                name: 'How do I calculate my exact age?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Enter your birthdate in the calculator above. It will instantly show your exact age in years, months, days, hours, minutes, and seconds — updating live. No math required.',
                },
              },
              {
                '@type': 'Question',
                name: 'How many days old am I?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Use the calculator above and your total days alive will be displayed in the stats grid. A 30-year-old is approximately 10,957 days old; a 25-year-old approximately 9,131 days old.',
                },
              },
              {
                '@type': 'Question',
                name: 'How accurate is the age calculator?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The calculator is accurate to the second. It uses the millisecond difference between your birthdate (at midnight) and the current moment, properly handling leap years and varying month lengths.',
                },
              },
              {
                '@type': 'Question',
                name: 'How many heartbeats have I had since birth?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The calculator estimates your total heartbeats using an average resting rate of 70 beats per minute. A 30-year-old has had approximately 1.1 billion heartbeats.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is my birthdate stored or saved?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'No. All calculations happen entirely in your browser. Your birthdate never leaves your device and is never sent to any server.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the life expectancy progress bar?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The life progress bar shows what percentage of the average life expectancy for your country you have lived. Select your country from the dropdown to see it. It uses WHO life expectancy data for 30+ countries.',
                },
              },
            ],
          }),
        }}
      />

      {/* ── Hero ── */}
      <section className="-mt-8 sm:mt-0 mb-4 sm:mb-20 sm:pt-8">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-4 sm:mb-10">
          Age calculator
        </p>
        <h1
          className="font-display text-[var(--text)] leading-[1.05] mb-3 sm:mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
        >
          How much time<br className="hidden sm:block" /> have you lived?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-xl leading-relaxed">
          Enter your date of birth. Every second of your existence — counted, measured, and made visible.
        </p>
        <p className="mt-3 sm:mt-4 text-sm text-[var(--muted)]">Counting down? <Link href="/christmas-countdown" className="underline hover:text-[var(--gold)]">Days until Christmas</Link> · <Link href="/new-year-countdown" className="underline hover:text-[var(--gold)]">Days until New Year</Link></p>
      </section>

      {/* ── Calculator ── */}
      <AgeCalculator corePresentation />

      {/* ── More Calculators ── */}
      <section className="mt-24 sm:mt-28">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-8">
          More calculators
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-px border border-[var(--border)]" style={{ background: 'var(--border)' }}>
          {[
            { href: '/days-old-calculator', label: 'Days Old' },
            { href: '/hours-old-calculator', label: 'Hours Old' },
            { href: '/minutes-old-calculator', label: 'Minutes Old' },
            { href: '/months-old-calculator', label: 'Age in Months' },
            { href: '/seconds-old-calculator', label: 'Seconds Old' },
            { href: '/weeks-old-calculator', label: 'Weeks Old' },
            { href: '/zodiac-sign-calculator', label: 'Zodiac Sign' },
            { href: '/dog-years-calculator', label: 'Dog Years' },
            { href: '/pregnancy-weeks-calculator', label: 'Pregnancy Weeks' },
            { href: '/half-birthday-calculator', label: 'Half Birthday' },
            { href: '/korean-age-calculator', label: 'Korean Age' },
            { href: '/birthstone-calculator', label: 'Birthstone' },
            { href: '/days-since-calculator', label: 'Days Since' },
            { href: '/week-of-year-calculator', label: 'Week of Year' },
            { href: '/date-calculator', label: 'Date Calculator' },
            { href: '/day-of-year-calculator', label: 'Day of Year' },
            { href: '/leap-year-calculator', label: 'Leap Year' },
            { href: '/conception-calculator', label: 'Conception Date' },
            { href: '/golden-birthday-calculator', label: 'Golden Birthday' },
            { href: '/planet-age-calculator', label: 'Planet Age' },
            { href: '/christmas-countdown', label: 'Christmas Countdown' },
            { href: '/new-year-countdown', label: 'New Year Countdown' },
            { href: '/anniversary-calculator', label: 'Anniversary' },
            { href: '/generation-calculator', label: 'Generation' },
            { href: '/chinese-zodiac-sign-calculator', label: 'Chinese Zodiac' },
            { href: '/heartbeats-since-birth', label: 'Heartbeats' },
            { href: '/life-expectancy-calculator', label: 'Life Expectancy' },
            { href: '/next-birthday-countdown', label: 'Birthday Countdown' },
            { href: '/what-day-was-i-born', label: 'What Day Was I Born?' },
            { href: '/age-difference-calculator', label: 'Age Difference' },
            { href: '/days-between-dates', label: 'Days Between Dates' },
            { href: '/age-milestone-calculator', label: 'Age Milestones' },
            { href: '/billion-seconds-old', label: 'Billion Seconds' },
            { href: '/retirement-countdown-calculator', label: 'Retirement Countdown' },
            { href: '/business-days-calculator', label: 'Business Days' },
            { href: '/days-until-i-turn', label: 'Days Until I Turn' },
            { href: '/age-on-date-calculator', label: 'Age on a Date' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="bg-[var(--bg)] px-4 py-4 text-sm text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-all duration-150"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      {/* ── About this site ── */}
      <section className="mt-24 sm:mt-28 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <p className="text-xs tracking-[0.3em] uppercase">About this site</p>
        <h2 className="font-display text-[var(--text)] text-2xl">One question, answered properly</h2>
        <p>
          Seconds Alive exists to answer a deceptively simple question: how old am I, exactly? Not in rounded years, but in the units that actually pass: days, hours, minutes, seconds. The calculator above counts from midnight on your birth date to this moment, updating every second, and handles the awkward parts of the calendar for you, leap years, uneven month lengths and all.
        </p>
        <p>
          Everything runs in your browser. Your birth date is never sent to a server, stored, or shared, which is why the site works offline once loaded and why there is nothing to delete later. The life expectancy figures use published WHO data; the astronomy uses NASA orbit periods; the calculators show their working in plain language under each tool, with sources listed where numbers come from outside your own dates.
        </p>
        <p>
          Around the main calculator sit more than thirty focused tools: counting down to birthdays and holidays, converting between age units, working out zodiac signs, generations and milestones like your billionth second. The <Link href="/blog" className="underline hover:text-[var(--gold)]">blog</Link> goes deeper on the science and history behind the numbers, from birth-month research to how leap years keep the calendar honest.
        </p>
      </section>

      {/* ── FAQ ── */}
      <section className="mt-24 sm:mt-28">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-8">
          Questions
        </p>
        <div className="divide-y divide-[var(--border)]">
          {[
            {
              q: 'How do I calculate my exact age?',
              a: 'Enter your date of birth in the three fields above. The calculator instantly computes your age in years, months, days, hours, minutes, and seconds — updating every second.',
            },
            {
              q: 'How many days old am I?',
              a: 'Your total days alive are listed in the stats table after you enter your birthdate. A 30-year-old is roughly 10,957 days old; a 25-year-old approximately 9,131 days old.',
            },
            {
              q: 'How accurate is this calculator?',
              a: 'It updates every second, counting from midnight on your birth date in your device’s time zone. Without your birth time, the result is an estimate.',
            },
            {
              q: 'Is my birthdate stored anywhere?',
              a: 'No. All calculations run entirely in your browser. Your birthdate never leaves your device and is never sent to any server.',
            },
            {
              q: 'How is the heartbeat count estimated?',
              a: 'Using an average resting heart rate of 70 beats per minute — the commonly cited average for healthy adults. Treat it as a fascinating estimate rather than a medical figure.',
            },
            {
              q: 'What does the life expectancy progress show?',
              a: 'It shows what percentage of the average life expectancy for your selected country you have already lived. Choose your country from the dropdown. Data from WHO life expectancy statistics.',
            },
          ].map((faq) => (
            <details key={faq.q} className="group py-1">
              <summary className="flex items-center justify-between py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] transition-colors duration-200 list-none">
                {faq.q}
                <svg
                  className="w-4 h-4 text-[var(--muted)] group-open:rotate-180 transition-transform flex-shrink-0 ml-4"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── From the Blog ── */}
      <section className="mt-24 sm:mt-28">
        <div className="flex items-baseline justify-between mb-8">
          <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase">From the blog</p>
          <Link href="/blog" className="text-xs tracking-widest uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors duration-200">
            All articles →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-px border border-[var(--border)]" style={{ background: 'var(--border)' }}>
          {[
            { href: '/blog/zodiac-sign-by-birthday', title: 'Zodiac Sign by Birthday', desc: 'Every sign, every date. The full guide to Western astrology.' },
            { href: '/blog/birth-month-personality', title: 'What Your Birth Month Says About You', desc: 'The science behind birth month effects on personality and health.' },
            { href: '/blog/life-expectancy-by-country', title: 'Life Expectancy by Country', desc: 'Full global rankings and the five factors that drive the differences.' },
            { href: '/blog/milestone-birthdays', title: 'Milestone Birthdays: 30, 40, 50, 60', desc: 'What the science actually says about every major milestone birthday.' },
          ].map((post) => (
            <Link
              key={post.href}
              href={post.href}
              className="group bg-[var(--bg)] px-5 py-5 hover:bg-[var(--surface)] transition-colors duration-150"
            >
              <h3 className="text-sm font-medium text-[var(--text)] mb-1.5 group-hover:text-[var(--gold)] transition-colors duration-200">
                {post.title}
              </h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{post.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
