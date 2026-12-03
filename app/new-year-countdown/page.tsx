import type { Metadata } from 'next';
import Link from 'next/link';
import HolidayCountdownTool from '../components/HolidayCountdownTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'How Many Days Until New Year? Live Countdown',
  description:
    'Live countdown to New Year\u2019s Day: the exact days, hours, minutes and seconds until January 1, plus the weekday the new year starts on.',
  alternates: { canonical: '/new-year-countdown' },
  openGraph: {
    title: 'How Many Days Until New Year? Live Countdown',
    description: 'The exact days, hours, minutes and seconds until New Year\u2019s Day, updated live.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How many days are there until New Year\u2019s Day?',
    a: 'The counter above shows it live: the whole days from today to January 1, plus the hours, minutes and seconds left today. Once the new year starts, the countdown rolls over to the next January 1 automatically.',
  },
  {
    q: 'What day of the week does the new year start on?',
    a: 'The countdown shows the full date and weekday of the next New Year\u2019s Day. January 1 moves one weekday forward each year, and two after a leap day.',
  },
  {
    q: 'When is New Year\u2019s Eve?',
    a: 'New Year\u2019s Eve is December 31, the last day of the year. The countdown reaches zero at midnight at the end of New Year\u2019s Eve, when January 1 begins.',
  },
  {
    q: 'Is New Year\u2019s Day a public holiday?',
    a: 'Yes. January 1 is a federal holiday in the United States, a statutory holiday across Canada, and a bank holiday in the United Kingdom, so most offices and many shops close.',
  },
  {
    q: 'Why does the year start on January 1?',
    a: 'The modern civil calendar is the Gregorian calendar, introduced by Pope Gregory XIII in 1582 as a reform of the Julian calendar, and it starts the year on January 1. Julius Caesar\u2019s earlier Julian calendar had already moved the start of the Roman year to January 1 in 45 BC.',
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
        name: 'New Year Countdown', url: 'https://secondsalive.com/new-year-countdown',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">New Year countdown</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Days Until New Year?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          A live countdown to January 1: the days left in the year, the time left today, and the weekday the new year starts on.
        </p>
      </section>

      <HolidayCountdownTool month={0} day={1} name="New Year\u2019s Day" celebration="Happy New Year!" />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Counting down to January 1</h2>
        <p>
          The big number counts whole calendar days from today to New Year\u2019s Day, so it matches the answer you would get from crossing days off a calendar. Under it, the clock counts the hours, minutes and seconds left until midnight, when the day count ticks down by one.
        </p>
        <p>
          To count down to any other date, like a trip, a deadline or a holiday, use the <Link href="/days-since-calculator" className="underline">days until calculator</Link>. For the weekday of any date, past or future, try the <Link href="/what-day-was-i-born" className="underline">day of the week calculator</Link>.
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

      <RelatedTools current="/new-year-countdown" />
    </>
  );
}
