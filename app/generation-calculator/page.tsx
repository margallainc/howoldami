import type { Metadata } from 'next';
import Link from 'next/link';
import GenerationTool from '../components/GenerationTool';
import RelatedTools from '../components/RelatedTools';
import { GENERATIONS } from '../../lib/generations';

export const metadata: Metadata = {
  title: 'What Generation Am I? Generation Calculator by Birth Year',
  description:
    'Enter your birth date to find your generation: Boomer, Gen X, Millennial, Gen Z, Gen Alpha or Gen Beta, with the year ranges for every generation.',
  alternates: { canonical: '/generation-calculator' },
  openGraph: {
    title: 'What Generation Am I? Generation Calculator by Birth Year',
    description: 'Find your generation from your birth year, with the full table of generation year ranges.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'What generation am I if I was born in 2000?',
    a: 'Generation Z, which the Pew Research Center defines as people born from 1997 to 2012. Millennials are 1981 to 1996, so anyone born in 2000 is comfortably inside Gen Z.',
  },
  {
    q: 'Who decides where one generation ends and the next begins?',
    a: 'No one body does. The ranges from 1928 to 2012 used here come from the Pew Research Center, the most widely cited source; Pew does not define the Greatest Generation, so that range (1901 to 1927) follows the widely used convention. Generation Alpha (2010 to 2024) and Generation Beta (2025 to 2039) follow Mark McCrindle, who coined both names. Because McCrindle starts Alpha in 2010 while Pew\u2019s Gen Z runs to 2012, those three years fall in both camps; this calculator reports Gen Z for them.',
  },
  {
    q: 'What comes after Generation Z?',
    a: 'Generation Alpha (born 2010 to 2024), then Generation Beta (starting 2025). Mark McCrindle, who coined both names, switched to the Greek alphabet because the Latin alphabet ran out after Generation Z.',
  },
  {
    q: 'Why do different websites give different generation ranges?',
    a: 'Generations are social labels, not legal categories. Pew Research, the US Census Bureau and individual demographers each pick their own boundary years. Most agree within a year or two; this calculator uses the Pew ranges and says so next to each result.',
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
        name: 'Generation Calculator', url: 'https://secondsalive.com/generation-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Generation calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Generation Am I?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see which generation you belong to, with the year range and the source of each definition. All generations from 1901 to 2039 are listed below.
        </p>
      </section>

      <GenerationTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Generation years, in order</h2>
        <div className="overflow-x-auto border border-[var(--border)]">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)]" style={{ background: 'var(--surface)' }}>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Generation</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Born</th>
                <th className="text-left px-4 py-3 text-[var(--muted)] font-medium">Known for</th>
              </tr>
            </thead>
            <tbody>
              {GENERATIONS.map((g) => (
                <tr key={g.name} className="border-b border-[var(--border)]">
                  <td className="px-4 py-3 text-[var(--text)]">{g.name}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{g.start} – {g.end}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">{g.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Curious how old that makes you? The <Link href="/" className="underline">exact age calculator</Link> shows your age to the second, and the <Link href="/zodiac-sign-calculator" className="underline">zodiac sign calculator</Link> and <Link href="/chinese-zodiac-sign-calculator" className="underline">Chinese zodiac calculator</Link> use the same birth date. More on each generation in the <Link href="/blog/what-generation-am-i" className="underline">what generation am I guide</Link>.</p>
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
        <p className="mb-3">Generation boundaries are conventions, not exact science. This calculator uses the Pew Research Center ranges where Pew publishes them and Mark McCrindle&apos;s ranges for Generation Alpha and Beta.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/" target="_blank" rel="noopener noreferrer">Pew Research Center: Where Millennials end and Generation Z begins</a></li>
          <li><a className="underline" href="https://mccrindle.com.au/article/topic/generation-alpha/generation-alpha-defined/" target="_blank" rel="noopener noreferrer">McCrindle: Understanding Generation Alpha (born 2010&ndash;2024)</a></li>
          <li><a className="underline" href="https://mccrindle.com.au/article/generation-beta-the-complete-guide/" target="_blank" rel="noopener noreferrer">McCrindle: Generation Beta, the complete guide (born 2025&ndash;2039)</a></li>
          <li><a className="underline" href="https://guides.loc.gov/consumer-research/market-segments/generations" target="_blank" rel="noopener noreferrer">Library of Congress: Generations research guide</a></li>
        </ul>
      </section>

      <RelatedTools current="/generation-calculator" />
    </>
  );
}
