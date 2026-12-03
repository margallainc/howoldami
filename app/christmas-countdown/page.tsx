import type { Metadata } from 'next';
import Link from 'next/link';
import HolidayCountdownTool from '../components/HolidayCountdownTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'How Many Days Until Christmas? Live Countdown',
  description:
    'Live countdown to Christmas Day: the exact days, hours, minutes and seconds until December 25, plus the weekday Christmas falls on this year.',
  alternates: { canonical: '/christmas-countdown' },
  openGraph: {
    title: 'How Many Days Until Christmas? Live Countdown',
    description: 'The exact days, hours, minutes and seconds until Christmas Day, updated live.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How many days are there until Christmas?',
    a: 'The counter above shows it live: the whole days from today to December 25, plus the hours, minutes and seconds left today. Once Christmas Day has passed, the countdown rolls over to the next December 25 automatically.',
  },
  {
    q: 'What day of the week is Christmas this year?',
    a: 'The countdown shows the full date and weekday of the next Christmas Day. Christmas falls on a different weekday each year because December 25 moves one weekday forward per year, and two after a leap day.',
  },
  {
    q: 'When is Christmas Eve?',
    a: 'Christmas Eve is December 24, the day before Christmas Day. New Year\u2019s Eve and Christmas Eve are exactly one week apart.',
  },
  {
    q: 'Is Christmas Day a public holiday?',
    a: 'Yes. December 25 is a federal holiday in the United States, a statutory holiday across Canada, and a bank holiday in the United Kingdom, so most offices and many shops close. In the UK and Canada, December 26 (Boxing Day) is a holiday as well.',
  },
  {
    q: 'Why is Christmas on December 25?',
    a: 'Western Christianity has celebrated Christmas on December 25 since at least the fourth century, with the first recorded celebration on that date in Rome in AD 336. Many Eastern Orthodox churches celebrate on January 7, following the older Julian calendar.',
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
        name: 'Christmas Countdown', url: 'https://secondsalive.com/christmas-countdown',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Christmas countdown</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Many Days Until Christmas?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          A live countdown to December 25: the days left, the time left today, and the weekday Christmas falls on this year.
        </p>
      </section>

      <HolidayCountdownTool month={11} day={25} name="Christmas Day" celebration="Merry Christmas!" />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Counting down to December 25</h2>
        <p>
          The big number counts whole calendar days from today to Christmas Day, so it matches the answer you would get from crossing days off a calendar. Under it, the clock counts the hours, minutes and seconds left until midnight, when the day count ticks down by one.
        </p>
        <p>
          People use the countdown to pace gift shopping, shipping orders, travel plans and school breaks. Dates like shipping cut-offs change every year and by carrier, so check those separately. To count down to any other date, like a trip or a birthday, use the <Link href="/days-since-calculator" className="underline">days until calculator</Link>, or the <Link href="/next-birthday-countdown" className="underline">birthday countdown</Link> for your next birthday.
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

      <RelatedTools current="/christmas-countdown" />
    </>
  );
}
