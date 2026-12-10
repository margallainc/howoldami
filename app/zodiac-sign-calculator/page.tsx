import type { Metadata } from 'next';
import Link from 'next/link';
import ZodiacTool from '../components/ZodiacTool';
import RelatedTools from '../components/RelatedTools';
import { ZODIAC } from '../../lib/zodiac';

export const metadata: Metadata = {
  title: 'Zodiac Sign Calculator by Birthday: Find Your Sign',
  description:
    'Enter your birth date to find your zodiac sign. Shows the sign, its date range, element and ruling planet, plus the date ranges for all 12 signs.',
  alternates: { canonical: '/zodiac-sign-calculator' },
  openGraph: {
    title: 'Zodiac Sign Calculator by Birthday: Find Your Sign',
    description: 'Find your zodiac sign from your birth date, with every sign and date range listed.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How do I find my zodiac sign from my birthday?',
    a: 'Match your birth month and day to the date ranges of the 12 Western zodiac signs. For example, 14 March falls between February 19 and March 20, so it is Pisces, while 21 March is the first day of Aries. Enter your date above and the calculator does the matching for you.',
  },
  {
    q: 'What if my birthday is on the first or last day of a sign?',
    a: 'The Sun moves into a new sign on a slightly different date and time each year, so the printed ranges are the common ones and a boundary birthday can belong to the neighbouring sign. If you were born on a boundary day, an ephemeris for your birth year, date and time gives the exact answer.',
  },
  {
    q: 'Does birth year matter for a zodiac sign?',
    a: 'In Western astrology the sign depends on the month and day. The year only matters on boundary days, because the exact moment the Sun changes sign shifts from year to year.',
  },
  {
    q: 'What are the four elements of the zodiac?',
    a: 'Fire (Aries, Leo, Sagittarius), Earth (Taurus, Virgo, Capricorn), Air (Gemini, Libra, Aquarius) and Water (Cancer, Scorpio, Pisces).',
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
        name: 'Zodiac Sign Calculator', url: 'https://secondsalive.com/zodiac-sign-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Zodiac sign calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Is My Zodiac Sign?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see your Western zodiac sign, its date range, element and ruling planet. All 12 signs and their dates are listed below.
        </p>
      </section>

      <ZodiacTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Zodiac signs by birthday</h2>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Sign</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Dates</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Element</th>
              </tr>
            </thead>
            <tbody>
              {ZODIAC.map((z) => (
                <tr key={z.sign} className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 text-[var(--text)]"><span aria-hidden="true">{z.symbol}</span> {z.sign}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{z.dates}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{z.element}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>These are the commonly published tropical zodiac ranges. For personality notes, ruling planets and compatible signs for each one, read the <Link href="/blog/zodiac-sign-by-birthday" className="underline">zodiac sign by birthday guide</Link>. To see how long you have been alive, try the <Link href="/" className="underline">exact age calculator</Link> or count the days to your <Link href="/next-birthday-countdown" className="underline">next birthday</Link>.</p>
      </section>

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Why your sign is not where the constellation is</h2>
        <p>The dates above come from the tropical zodiac, which fixed each sign to the seasons about two thousand years ago: Aries begins at the March equinox, Cancer at the June solstice. Since then the Earth&apos;s axis has precessed, so the Sun on 1 April is no longer in the constellation Aries; it is in Pisces. Astronomers and sidereal astrologers use the shifted positions, Western horoscopes use the seasonal ones, and the two systems now differ by almost a full sign.</p>
        <p>The constellations also fail to fit the tidy twelve-slice picture. The Sun spends about 45 days in Virgo but only 7 in Scorpius, and it passes through a thirteenth constellation, Ophiuchus, for about 18 days each year. The equal 30-degree signs are a calendar convention, which is why cusp birthdays are unambiguous here: the ranges above decide the sign either way.</p>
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
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <p className="mb-3">Date ranges are the conventional Western (tropical) zodiac ranges. Astrology is a cultural tradition, not a science: controlled tests have found no predictive validity for astrological claims.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.britannica.com/topic/zodiac" target="_blank" rel="noopener noreferrer">Encyclopaedia Britannica: Zodiac</a></li>
          <li><a className="underline" href="https://www.nature.com/articles/318419a0" target="_blank" rel="noopener noreferrer">Carlson (1985), Nature: A double-blind test of astrology</a></li>
        </ul>
      </section>

      <RelatedTools current="/zodiac-sign-calculator" />
    </>
  );
}
