import type { Metadata } from 'next';
import Link from 'next/link';
import KoreanAgeTool from '../components/KoreanAgeTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Korean Age Calculator: Traditional and International Age',
  description:
    'Find your Korean age from your birth date: traditional Korean age, year age (yeon nai), and the international age South Korea officially adopted in June 2023.',
  alternates: { canonical: '/korean-age-calculator' },
  openGraph: {
    title: 'Korean Age Calculator: Traditional and International Age',
    description: 'Traditional Korean age, year age and international age from one birth date.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'Does Korea still use the Korean age system?',
    a: 'Officially, no. On 28 June 2023 South Korea switched all laws and official documents to the international system, where you are 0 at birth and gain a year on each birthday. The traditional system still comes up in everyday conversation, which is why both are shown here.',
  },
  {
    q: 'How is traditional Korean age counted?',
    a: 'You are 1 year old at birth and everyone gains a year together on 1 January, not on their birthday. So a baby born on 31 December is 2 the next day. Traditional Korean age is one or two years higher than international age, depending on whether your birthday has passed this year.',
  },
  {
    q: 'What is "year age" (yeon nai)?',
    a: 'Current year minus birth year, with no adjustment for whether your birthday has passed. It equals international age after your birthday and international age minus one before it. It has been used in some Korean laws, for example for school entry ages.',
  },
  {
    q: 'Why can two people born in the same year share a Korean age?',
    a: 'Because both traditional Korean age and year age only use the birth year, everyone born in the same calendar year has the same age under those systems all year long. Only international age changes on your birthday.',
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
        name: 'Korean Age Calculator', url: 'https://secondsalive.com/korean-age-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Korean age calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          What Is My Korean Age?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your birth date to see your age under all three systems: the international age South Korea officially uses since June 2023, the traditional Korean age, and year age.
        </p>
      </section>

      <KoreanAgeTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">The three ways age is counted in Korea</h2>
        <p>International age starts at 0 at birth and increases on each birthday; South Korea made it the only official system on 28 June 2023. Traditional Korean age starts at 1 at birth and increases for everyone on 1 January. Year age (yeon nai) is simply the current year minus the birth year, and appears in some laws.</p>
        <p>Worked example: born 15 September 2000, measured on 2 December 2026. International age is 26. Traditional Korean age is 27 (2026 - 2000 + 1), and year age is 26 (2026 - 2000). On 1 January 2027 the traditional age jumps to 28 while the international age stays 26 until 15 September 2027.</p>
        <p>For your exact age in the international system down to the second, use the <Link href="/" className="underline">exact age calculator</Link>.</p>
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
        <p className="mb-3">South Korea&apos;s age-counting amendments (passed December 2022) took effect on 28 June 2023, unifying official use on the international system. The traditional system (1 at birth, +1 every 1 January) and year age (current year minus birth year, used for conscription, school entrance and alcohol/tobacco ages) are described below.</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><a className="underline" href="https://www.reuters.com/world/asia-pacific/south-koreans-become-year-or-two-younger-traditional-way-counting-age-scrapped-2023-06-28/" target="_blank" rel="noopener noreferrer">Reuters: South Koreans become a year or two younger as traditional way of counting age scrapped (28 June 2023)</a></li>
          <li><a className="underline" href="https://blogs.loc.gov/law/2023/01/koreans-becoming-younger-unification-of-age-counting-systems/" target="_blank" rel="noopener noreferrer">Library of Congress, In Custodia Legis: Koreans Becoming Younger - Unification of Age-Counting Systems</a></li>
        </ul>
      </section>

      <RelatedTools current="/korean-age-calculator" />
    </>
  );
}
