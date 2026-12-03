import type { Metadata } from 'next';
import Link from 'next/link';
import ChineseZodiacTool from '../components/ChineseZodiacTool';
import RelatedTools from '../components/RelatedTools';
import { ANIMALS, TRAITS, yearsForAnimal } from '../../lib/chinese-zodiac';

export const metadata: Metadata = {
  title: 'Chinese Zodiac Sign Calculator: Animal & Element by Birth Date',
  description:
    'Enter your birth date to find your Chinese zodiac animal and element. Exact Lunar New Year boundaries, so January and February birthdays get the right year.',
  alternates: { canonical: '/chinese-zodiac-sign-calculator' },
  openGraph: {
    title: 'Chinese Zodiac Sign Calculator: Animal & Element by Birth Date',
    description: 'Find your Chinese zodiac animal and element from your birth date, with exact Lunar New Year boundaries.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How is my Chinese zodiac sign decided?',
    a: 'By the Chinese lunar year you were born in. The 12 animals repeat in a fixed 12-year cycle: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, Pig. Each lunar year also carries one of five elements (Wood, Fire, Earth, Metal, Water), so a full animal-plus-element cycle lasts 60 years.',
  },
  {
    q: 'I was born in January or February. Which year counts?',
    a: 'The lunar year, not the calendar year. Chinese New Year falls between 21 January and 20 February, so a birthday in January or early February can belong to the previous lunar year. For example, someone born on 10 January 2000 is a Rabbit (lunar year 1999), not a Dragon. This calculator uses the exact Chinese New Year date for every year from 1924 to 2031, so the boundary is handled for you.',
  },
  {
    q: 'What are the 12 Chinese zodiac animals in order?',
    a: 'Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, Pig. Legend says the Jade Emperor set the order by a race across a river, which the Rat won by riding on the Ox and jumping ahead at the finish.',
  },
  {
    q: 'Is the Chinese zodiac the same as Western star signs?',
    a: 'No. Western signs are set by the month and day of birth and change roughly every month. Chinese zodiac signs are set by the lunar year and change once a year at Chinese New Year. You can look up your Western sign with our zodiac sign calculator.',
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
        name: 'Chinese Zodiac Sign Calculator', url: 'https://secondsalive.com/chinese-zodiac-sign-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Chinese zodiac calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Is My Chinese Zodiac Sign?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see your Chinese zodiac animal and element. The calculator uses the exact Chinese New Year date for each year, so January and February birthdays land in the right lunar year.
        </p>
      </section>

      <ChineseZodiacTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The 12 animals and their years</h2>
        <p>Each animal governs one lunar year in a repeating 12-year cycle. The years below are the Gregorian years in which each lunar year begins; a January or early February birthday belongs to the previous animal.</p>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Animal</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Lunar years</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Common traits</th>
              </tr>
            </thead>
            <tbody>
              {ANIMALS.map((a) => (
                <tr key={a} className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 text-[var(--text)]">{a}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{yearsForAnimal(a).join(', ')}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{TRAITS[a]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>For your Western zodiac sign, use the <Link href="/zodiac-sign-calculator" className="underline">zodiac sign calculator</Link>, or read the <Link href="/blog/zodiac-sign-by-birthday" className="underline">zodiac sign by birthday guide</Link>. To see exactly how long you have been alive, try the <Link href="/" className="underline">exact age calculator</Link>.</p>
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
        <p className="mb-3">The 12-animal cycle and the great-race legend are a cultural tradition. Chinese New Year dates fall on the new moon between 21 January and 20 February; this calculator&apos;s table of Chinese New Year dates (1924&ndash;2031) was generated with a lunar calendar converter and cross-checked against published tables.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.britannica.com/topic/zodiac" target="_blank" rel="noopener noreferrer">Encyclopaedia Britannica: Zodiac (including the Chinese zodiac)</a></li>
          <li><a className="underline" href="https://en.wikipedia.org/wiki/Chinese_New_Year" target="_blank" rel="noopener noreferrer">Wikipedia: Chinese New Year (dates of recent and upcoming years)</a></li>
        </ul>
      </section>

      <RelatedTools current="/chinese-zodiac-sign-calculator" />
    </>
  );
}
