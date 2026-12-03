import type { Metadata } from 'next';
import Link from 'next/link';
import BirthstoneTool from '../components/BirthstoneTool';
import { BIRTHSTONES } from '../../lib/birthstones';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Birthstone Calculator: What Is My Birthstone by Month?',
  description:
    'Find your birthstone by birth month from the official Jewelers of America list, including months with two or three stones like June, August and December.',
  alternates: { canonical: '/birthstone-calculator' },
  openGraph: {
    title: 'Birthstone Calculator: What Is My Birthstone by Month?',
    description: 'Your official birthstone by month, with alternates for the months that have more than one.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What is my birthstone?',
    a: 'Your birthstone is the gem assigned to your birth month on the official list: garnet for January, amethyst for February, aquamarine for March, diamond for April, emerald for May, pearl, moonstone or alexandrite for June, ruby for July, peridot or spinel for August, sapphire for September, opal or tourmaline for October, topaz or citrine for November, and turquoise, tanzanite or blue zircon for December.',
  },
  {
    q: 'Where does the birthstone list come from?',
    a: 'The modern list was created in 1912 by the American National Retail Jewelers Association, now known as Jewelers of America. It has been updated only a few times: alexandrite, citrine, tourmaline and zircon were added in 1952, tanzanite joined December in 2002, and spinel joined August in 2016.',
  },
  {
    q: 'Why do some months have more than one birthstone?',
    a: 'Updates to the list added options rather than replacing stones. June has pearl, moonstone and alexandrite; August has peridot and spinel; October has opal and tourmaline; November has topaz and citrine; December has turquoise, tanzanite and blue zircon. Any of them counts.',
  },
  {
    q: 'Is the birthstone list the same everywhere?',
    a: 'No. Trade and traditional lists differ: bloodstone appears as a March stone on some lists, and older traditional lists differ from the modern one. The list on this page is the modern Jewelers of America list used in the United States.',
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
        name: 'Birthstone Calculator', url: 'https://secondsalive.com/birthstone-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Birthstone calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Is My Birthstone?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Pick your birth month to see its official birthstone, including the months that have two or three.
        </p>
      </section>

      <BirthstoneTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Every birthstone by month</h2>
        <p>
          The list below is the modern birthstone list created in 1912 by the American National Retail Jewelers Association, now Jewelers of America. It was updated in 1952, 2002 and most recently in 2016, when spinel became a second August birthstone.
        </p>
        <ul className="space-y-2">
          {BIRTHSTONES.map((m) => (
            <li key={m.month} className="flex gap-3 border-b border-[var(--border)] pb-2">
              <span className="w-28 shrink-0 text-[var(--text)] text-sm font-medium">{m.month}</span>
              <span className="text-sm">{m.stones.map((s) => s.name).join(', ')}</span>
            </li>
          ))}
        </ul>
        <p>
          Born at the edge of a month? Your stone follows the calendar month, not the zodiac sign. For signs, see the <Link href="/zodiac-sign-calculator" className="underline">zodiac sign calculator</Link>, and for your animal year the <Link href="/chinese-zodiac-sign-calculator" className="underline">Chinese zodiac calculator</Link>.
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

      <section className="mt-16 max-w-2xl text-sm text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-xl mb-3">Sources</h2>
        <p className="mb-3">The list shown is the official US modern birthstone list, created in 1912 by the American National Retail Jewelers Association (now Jewelers of America) and updated in 1952, 2002 and 2016. Gem facts are from the Gemological Institute of America.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://jewelers.org/education/birthstones" target="_blank" rel="noopener noreferrer">Jewelers of America: Birthstones (the official list)</a></li>
          <li><a className="underline" href="https://nationaljeweler.com/articles/5244-ja-agta-add-spinel-as-august-birthstone" target="_blank" rel="noopener noreferrer">National Jeweler: JA, AGTA add spinel as August birthstone (2016, with the 1912/1952/2002 history)</a></li>
          <li><a className="underline" href="https://www.gia.edu/birthstones" target="_blank" rel="noopener noreferrer">Gemological Institute of America: Birthstones for each month</a></li>
        </ul>
      </section>

      <RelatedTools current="/birthstone-calculator" />
    </>
  );
}
