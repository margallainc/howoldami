import type { Metadata } from 'next';
import Link from 'next/link';
import PlanetAgeTool from '../components/PlanetAgeTool';
import { PLANETS } from '../../lib/planets';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'How Old Am I on Other Planets? Space Age Calculator',
  description:
    'Your age on Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto. Enter your birth date to see your age in each planet\u2019s years.',
  alternates: { canonical: '/planet-age-calculator' },
  openGraph: {
    title: 'How Old Am I on Other Planets? Space Age Calculator',
    description: 'Your age in the years of every planet, from Mercury to Pluto.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'How old am I on Mars?',
    a: 'Divide your age in Earth days by 687, the length of a Mars year. A 30-year-old on Earth is about 16 Mars years old. Enter your birth date above for your exact number.',
  },
  {
    q: 'Why is my age different on other planets?',
    a: 'A year is one trip around the Sun, and each planet takes a different amount of time. Mercury\u2019s year is 88 Earth days, so you rack up Mercury years about four times faster. Neptune\u2019s year is 165 Earth years, so even the oldest person alive has not finished one.',
  },
  {
    q: 'Is Pluto included?',
    a: 'Yes, listed as a dwarf planet. NASA describes Pluto as once the ninth planet, now reclassified as a dwarf planet in the Kuiper Belt. Its orbit takes about 248 Earth years (NASA fact sheet: 90,560 days), so no one has lived a single Pluto year.',
  },
  {
    q: 'What about days on other planets?',
    a: 'Planets also spin at different rates, so a day on Venus (243 Earth days) is longer than its year (225 Earth days). This calculator counts years only; the days-old calculator gives your age in Earth days.',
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
        name: 'Planet Age Calculator', url: 'https://secondsalive.com/planet-age-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Planet age calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Old Am I on Other Planets?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see your age counted in the years of every planet, from fast Mercury to slow Neptune.
        </p>
      </section>

      <PlanetAgeTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">One birthday, eight calendars</h2>
        <p>
          A year is just one orbit of the Sun, and each planet&apos;s orbit takes a different time: {PLANETS[0].days.toFixed(0)} Earth days for Mercury, {PLANETS[2].days.toFixed(0)} for Mars, {Math.round(PLANETS[6].days / 365.25)} Earth years for Neptune. Your age in a planet&apos;s years is your age in Earth days divided by that planet&apos;s year length.
        </p>
        <p>
          For your age back on Earth, see the <Link href="/days-old-calculator" className="underline">days old calculator</Link> and the <Link href="/seconds-old-calculator" className="underline">seconds old calculator</Link>.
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
        <p className="mb-3">Orbital periods are sidereal orbit periods in Earth days from the NASA Goddard Space Flight Center planetary fact sheets. Venus rotation period (243 Earth days) is from the same fact sheet.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" target="_blank" rel="noopener noreferrer">NASA NSSDC: Planetary Fact Sheet</a> (individual sheets for Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto)</li>
          <li><a className="underline" href="https://science.nasa.gov/dwarf-planets/pluto/" target="_blank" rel="noopener noreferrer">NASA Science: Pluto</a></li>
        </ul>
      </section>

      <RelatedTools current="/planet-age-calculator" />
    </>
  );
}
