import type { Metadata } from 'next';
import AgeCalculator from '../components/AgeCalculator';
import Link from 'next/link';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Life Expectancy Calculator by Country',
  description:
    'See how much of the average life expectancy you have lived, based on your country. Visual life progress bar with WHO data for 30 countries.',
  alternates: { canonical: '/life-expectancy-calculator' },
  openGraph: {
    title: 'Life Expectancy Calculator by Country',
    description:
      'See how much of the average life expectancy you have lived based on your country.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const countryData = [
  { country: 'Japan', expectancy: 83.9, note: '' },
  { country: 'Switzerland', expectancy: 83.8, note: '' },
  { country: 'South Korea', expectancy: 83.6, note: '' },
  { country: 'Australia', expectancy: 83.0, note: '' },
  { country: 'Spain', expectancy: 83.3, note: '' },
  { country: 'Italy', expectancy: 82.9, note: '' },
  { country: 'United Kingdom', expectancy: 80.7, note: '' },
  { country: 'United States', expectancy: 78.5, note: '' },
  { country: 'China', expectancy: 77.9, note: '' },
  { country: 'Brazil', expectancy: 75.9, note: '' },
  { country: 'India', expectancy: 71.0, note: '' },
  { country: 'World average', expectancy: 73.3, note: '' },
];

export default function LifeExpectancyCalculator() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'How is the life expectancy progress bar calculated?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The bar divides your age in years by the average life expectancy for your selected country, expressed as a percentage. A 40-year-old in Japan (83.9-year expectancy) would show roughly 48%. The percentage updates live as each second passes.',
                },
              },
              {
                '@type': 'Question',
                name: 'Which country has the highest life expectancy?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Among larger countries, Japan is at or near the top at about 83.9 years in WHO 2023 estimates, with Switzerland and South Korea close behind. This page does not attribute the ranking to a single cause. Small states can rank higher in some datasets.',
                },
              },
              {
                '@type': 'Question',
                name: 'Why does the United States rank below other wealthy nations?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The WHO 2023 estimate for the United States is 78.5 years, lower than the other high-income countries listed on this page. A 2013 National Research Council and Institute of Medicine report, U.S. Health in International Perspective, describes the United States as among the wealthiest nations but far from the healthiest. Its causes are the subject of that report, not a one-line answer.',
                },
              },
            ],
          }),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebApplication',
            name: 'Life Expectancy Calculator',
            url: 'https://secondsalive.com/life-expectancy-calculator',
            applicationCategory: 'UtilityApplication',
            operatingSystem: 'Any',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          }),
        }}
      />

      {/* Hero */}
      <section className="mb-16 sm:mb-20 pt-4 sm:pt-8">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-8 sm:mb-10">
          Life expectancy calculator
        </p>
        <h1
          className="font-display text-[var(--text)] leading-[1.05] mb-6"
          style={{ fontSize: 'clamp(2.5rem, 7vw, 5.5rem)' }}
        >
          Where are you<br className="hidden sm:block" /> on life&apos;s arc?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-xl leading-relaxed">
          Enter your date of birth and select your country. A live progress bar shows how much of the
          average life expectancy for your nation you have already lived — updated every second.
        </p>
      </section>

      {/* Calculator */}
      <AgeCalculator focusCountry />


      {/* Life Expectancy by Country Table */}
      <section className="mt-24 sm:mt-28">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-8">
          Life expectancy by country
        </p>
        <div className="border border-[var(--border)] divide-y divide-[var(--border)]">
          <div className="grid grid-cols-2 px-5 py-3 bg-[var(--surface)]">
            <span className="text-[var(--muted)] text-xs tracking-widest uppercase">Country</span>
            <span className="text-[var(--muted)] text-xs tracking-widest uppercase text-right">Avg. years</span>
          </div>
          {countryData.map((row) => (
            <div key={row.country} className="grid grid-cols-2 px-5 py-3.5 bg-[var(--bg)]">
              <span className="text-[var(--text)] text-sm">{row.country}</span>
              <span className="font-display text-[var(--gold)] text-sm text-center tabular-nums text-right">{row.expectancy}</span>
            </div>
          ))}
        </div>
        <p className="text-[var(--dim)] text-xs mt-3">Source: WHO Global Health Observatory, indicator WHOSIS_000001, life expectancy at birth, both sexes, 2023 (values checked against the WHO GHO OData API on 2 Dec 2026). World average is the WHO global figure (73.3, uncertainty range 70.7 to 75.8). Life expectancy at birth is a population average, not a prediction for one person.</p>
      </section>

      {/* Sourced notes */}
      <section className="mt-20 max-w-2xl text-[var(--muted)] leading-relaxed space-y-5">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase">What the research says</p>
        <p>
          <span className="text-[var(--text)] font-medium">Relationships.</span> In the Harvard Study of Adult Development, which began tracking Harvard sophomores in 1938, the people most satisfied in their relationships at age 50 were the healthiest at age 80 (Harvard Gazette, 2017).
        </p>
        <p>
          <span className="text-[var(--text)] font-medium">Genes explain less than often assumed.</span> Older estimates put the heritability of lifespan at roughly 15 to 30 percent. A 2018 analysis of a large public family-tree dataset (Ruby et al., Genetics) found it was well below 10 percent. Heritability is a population statistic and does not tell you how long any one person will live.
        </p>
        <p className="border border-[var(--border)] p-4 text-sm">
          <strong className="text-[var(--text)]">Health note.</strong> Life expectancy figures are averages for whole populations. They are not medical advice and not a prediction for you. Ask your doctor about your own health.
        </p>
        <h2 className="font-display text-[var(--text)] text-xl">Sources</h2>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><a className="underline" href="https://www.who.int/data/gho/data/themes/mortality-and-global-health-estimates/ghe-life-expectancy-and-healthy-life-expectancy" target="_blank" rel="noopener noreferrer">WHO: Life expectancy and healthy life expectancy</a></li>
          <li><a className="underline" href="https://ghoapi.azureedge.net/api/WHOSIS_000001" target="_blank" rel="noopener noreferrer">WHO Global Health Observatory API, indicator WHOSIS_000001</a></li>
          <li><a className="underline" href="https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/" target="_blank" rel="noopener noreferrer">Harvard Gazette (2017): Good genes are nice, but joy is better</a></li>
          <li><a className="underline" href="https://academic.oup.com/genetics/article/210/3/1109/5931081" target="_blank" rel="noopener noreferrer">Ruby et al. (2018), Genetics: heritability of human longevity from public family-tree data</a></li>
          <li><a className="underline" href="https://www.ncbi.nlm.nih.gov/books/NBK115854/" target="_blank" rel="noopener noreferrer">National Research Council and Institute of Medicine (2013): U.S. Health in International Perspective</a></li>
        </ul>
      </section>
      {/* FAQ */}

      <section className="mt-24 sm:mt-28">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-8">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {[
            {
              q: 'How is the life expectancy progress bar calculated?',
              a: 'The bar divides your age in years by the average life expectancy for your selected country, shown as a percentage. A 40-year-old in Japan (83.9-year expectancy) shows roughly 48%. The percentage updates live as each second passes.',
            },
            {
              q: 'Which country has the highest life expectancy?',
              a: "Among the countries listed here, Japan is highest at 83.9 years in WHO 2023 estimates, with Switzerland (83.8) and South Korea (83.6) close behind. Rankings differ by source, year and which countries are included.",
            },
            {
              q: 'Why does the United States rank below other wealthy nations?',
              a: 'The US life expectancy of around 78.5 years is lower than most high-income peer nations. A 2013 National Research Council and Institute of Medicine report, U.S. Health in International Perspective, describes the United States as among the wealthiest nations but far from the healthiest.',
            },
          ].map((faq) => (
            <details key={faq.q} className="group py-1">
              <summary className="flex items-center justify-between py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] transition-colors duration-200 list-none">
                {faq.q}
                <svg className="w-4 h-4 text-[var(--muted)] group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed max-w-2xl">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <p className="mt-12 text-sm text-[var(--muted)] leading-relaxed max-w-2xl">
        Want the full country rankings and the factors behind the differences? Read{' '}
        <Link href="/blog/life-expectancy-by-country" className="underline">life expectancy by country</Link>, with sources.
      </p>

      <RelatedTools current="/life-expectancy-calculator" />
    </>
  );
}
