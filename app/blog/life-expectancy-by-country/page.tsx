import type { Metadata } from 'next';
import dates from '../../sitemap-dates.json';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Life Expectancy by Country (WHO 2023)',
  description:
    'Life expectancy at birth for 35 selected countries, ranked using the latest WHO figures (2023). See what drives the gaps between nations and what the averages do and do not tell you.',
  alternates: { canonical: '/blog/life-expectancy-by-country' },
  openGraph: {
    title: 'Life Expectancy by Country (WHO 2023)',
    description:
      'Life expectancy at birth for 35 countries from WHO 2023 data: who lives longest, who falls short, and why the gaps exist.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const topCountries = [
  { rank: 1, country: 'Japan', years: 83.9, continent: 'Asia' },
  { rank: 2, country: 'Switzerland', years: 83.8, continent: 'Europe' },
  { rank: 3, country: 'Singapore', years: 83.6, continent: 'Asia' },
  { rank: 3, country: 'Luxembourg', years: 83.6, continent: 'Europe' },
  { rank: 3, country: 'South Korea', years: 83.6, continent: 'Asia' },
  { rank: 6, country: 'Spain', years: 83.3, continent: 'Europe' },
  { rank: 7, country: 'Australia', years: 83.0, continent: 'Oceania' },
  { rank: 8, country: 'Sweden', years: 82.9, continent: 'Europe' },
  { rank: 8, country: 'Italy', years: 82.9, continent: 'Europe' },
  { rank: 10, country: 'Norway', years: 82.7, continent: 'Europe' },
  { rank: 12, country: 'Israel', years: 82.6, continent: 'Asia' },
  { rank: 13, country: 'France', years: 82.5, continent: 'Europe' },
  { rank: 15, country: 'Ireland', years: 82.4, continent: 'Europe' },
  { rank: 17, country: 'Belgium', years: 82.2, continent: 'Europe' },
  { rank: 18, country: 'Denmark', years: 82.1, continent: 'Europe' },
  { rank: 20, country: 'Portugal', years: 81.9, continent: 'Europe' },
  { rank: 20, country: 'Greece', years: 81.9, continent: 'Europe' },
  { rank: 22, country: 'Iceland', years: 81.8, continent: 'Europe' },
  { rank: 22, country: 'Austria', years: 81.8, continent: 'Europe' },
  { rank: 24, country: 'Netherlands', years: 81.6, continent: 'Europe' },
  { rank: 25, country: 'Canada', years: 81.4, continent: 'Americas' },
  { rank: 28, country: 'Finland', years: 81.1, continent: 'Europe' },
  { rank: 30, country: 'Germany', years: 81.0, continent: 'Europe' },
  { rank: 32, country: 'New Zealand', years: 80.7, continent: 'Oceania' },
  { rank: 32, country: 'United Kingdom', years: 80.7, continent: 'Europe' },
  { rank: 47, country: 'United States', years: 78.5, continent: 'Americas' },
  { rank: 55, country: 'China', years: 77.9, continent: 'Asia' },
  { rank: 62, country: 'Argentina', years: 77.2, continent: 'Americas' },
  { rank: 74, country: 'Brazil', years: 75.9, continent: 'Americas' },
  { rank: 80, country: 'Mexico', years: 75.3, continent: 'Americas' },
  { rank: 107, country: 'Russia', years: 72.4, continent: 'Europe' },
  { rank: 121, country: 'India', years: 71.0, continent: 'Asia' },
  { rank: 137, country: 'Pakistan', years: 68.2, continent: 'Asia' },
  { rank: 149, country: 'South Africa', years: 66.0, continent: 'Africa' },
  { rank: 170, country: 'Nigeria', years: 62.9, continent: 'Africa' },
];

export default function LifeExpectancyByCountry() {
  return (
    <div className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            datePublished: '2026-03-15',
            dateModified: (dates as Record<string, string>)['/blog/life-expectancy-by-country'],
            headline: 'Life Expectancy by Country (WHO 2023)',
            description:
              'Life expectancy at birth for 35 selected countries from WHO 2023 data, with analysis of the factors behind the differences.',
            url: 'https://secondsalive.com/blog/life-expectancy-by-country',
            publisher: {
              '@type': 'Organization',
              name: 'How Old Am I?',
              url: 'https://secondsalive.com',
            },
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
                name: 'Which country has the highest life expectancy?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Among WHO member states, Japan has the highest life expectancy at birth at 83.9 years in 2023, followed by Switzerland (83.8), and Singapore, Luxembourg and South Korea (each about 83.6).',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the average global life expectancy?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'The global average life expectancy is approximately 73 years, according to World Health Organization data.',
                },
              },
            ],
          }),
        }}
      />

      <nav className="flex items-center gap-2 text-sm text-slate-400 dark:text-slate-500 mb-8">
        <Link href="/" className="hover:text-indigo-500 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/blog" className="hover:text-indigo-500 transition-colors">Blog</Link>
        <span>/</span>
        <span className="text-slate-600 dark:text-slate-400">Life Expectancy by Country</span>
      </nav>

      <div className="mb-8">
        <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 mb-4">
          Life Stats
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
          Life Expectancy by Country: WHO Rankings (2023 Data)
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">10 min read</p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">

        <p className="text-lg leading-relaxed">
          Life expectancy differs widely between countries. In WHO&apos;s 2023 data, average life expectancy at birth in Japan is more than 30 years higher than in the lowest-ranked countries. In WHO&apos;s 2023 data the gap between Japan (83.9) and the lowest-ranked country (the Central African Republic, 52.7) is more than 31 years. Life expectancy at birth is a population average and says little about any one person.
        </p>

        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-5 my-8">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 mb-2">See your personal life progress</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            Our life expectancy calculator shows you a visual progress bar based on your country&apos;s average &mdash; and counts your exact age live, down to the second.
          </p>
          <Link
            href="/life-expectancy-calculator"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg transition-colors"
          >
            Try the life expectancy calculator →
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          Global Life Expectancy Rankings
        </h2>
        <p>
          The table lists 35 selected countries using the World Health Organization&apos;s Global Health Observatory figures for 2023, the latest year available when this page was updated. Values are life expectancy at birth for both sexes combined. The rank is each country&apos;s position among all 185 countries in that WHO dataset using the published one-decimal values, so tied countries share a rank and gaps in the rank column are countries not shown here.
        </p>

        <div className="overflow-x-auto not-prose my-6">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800">
                <th className="text-left px-3 py-3 font-semibold text-slate-900 dark:text-white rounded-tl-lg">Rank</th>
                <th className="text-left px-3 py-3 font-semibold text-slate-900 dark:text-white">Country</th>
                <th className="text-left px-3 py-3 font-semibold text-slate-900 dark:text-white">Continent</th>
                <th className="text-right px-3 py-3 font-semibold text-slate-900 dark:text-white rounded-tr-lg">Life Expectancy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {topCountries.map((row, i) => (
                <tr key={row.country} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50 dark:bg-slate-800/50'}>
                  <td className="px-3 py-2.5 text-slate-400 dark:text-slate-500 font-mono text-xs">{row.rank}</td>
                  <td className="px-3 py-2.5 font-medium text-slate-900 dark:text-white">{row.country}</td>
                  <td className="px-3 py-2.5 text-slate-500 dark:text-slate-400">{row.continent}</td>
                  <td className="px-3 py-2.5 text-right font-semibold text-slate-900 dark:text-white">{row.years} yrs</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">Source: WHO Global Health Observatory, indicator WHOSIS_000001 (life expectancy at birth), 2023, both sexes. Figures are revised by WHO over time and differ from national statistics offices and other agencies.</p>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          What the numbers do and do not explain
        </h2>
        <p>
          Rankings like this one report an outcome, not its causes. This page does not rank causes. National life expectancy depends on many things at once, and researchers still debate how much each one contributes. Rankings also move between WHO data releases and differ from national statistics offices, so treat the order as approximate.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          The United States
        </h2>
        <p>
          At 78.5 years in WHO&apos;s 2023 data, the United States is 47th of the 185 countries in the WHO dataset and below the other high-income countries in the table above. A 2013 report by the National Research Council and the Institute of Medicine, <em>U.S. Health in International Perspective</em>, describes the United States as among the wealthiest nations but far from the healthiest. The CDC&apos;s National Center for Health Statistics reported that U.S. life expectancy fell in 2020 and again in 2021, to its lowest level since 1996.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          Women and men
        </h2>
        <p>
          In WHO&apos;s 2023 global estimates, life expectancy at birth was 76.1 years for females and 70.6 years for males, a gap of 5.5 years. The gap differs from country to country.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          Diet
        </h2>
        <p>
          A 2022 modeling study in PLOS Medicine (Fadnes et al.) estimated that a sustained change from a typical Western diet to an optimized diet could add up to 13.0 years (95% uncertainty interval 9.4 to 14.3) for 20-year-old men in the United States, with smaller gains for people who start later. It is a model estimate, not a guarantee.
        </p>

        <p className="text-sm text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg p-4">
          <strong>Health note.</strong> Population averages are not medical advice and not a prediction for you. Ask your doctor about your own health.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-5 not-prose">
          {[
            { q: 'Which country has the highest life expectancy?', a: 'In WHO&apos;s 2023 data, Japan is first at 83.9 years, followed by Switzerland (83.8) and Singapore, Luxembourg and South Korea (each about 83.6).' },
            { q: 'What is the global average life expectancy?', a: 'WHO puts global life expectancy at birth at about 73 years in 2023. There is a wide range around that average, from 83.9 years in Japan to 52.7 in the Central African Republic.' },
            { q: 'Why does the US rank below other wealthy countries?', a: 'In WHO\'s 2023 data the United States is 47th of 185 countries at 78.5 years. A 2013 National Research Council and Institute of Medicine report describes the United States as among the wealthiest nations but far from the healthiest. This page does not rank the causes.' },
            { q: 'How much does diet affect life expectancy?', a: 'A 2022 modeling study in PLOS Medicine (Fadnes et al.) estimated that a sustained change from a typical Western diet to an optimized diet could add up to 13.0 years for 20-year-old men in the United States (95% uncertainty interval 9.4 to 14.3), with smaller gains for people who start later. It is a model estimate, not a guarantee.' },
          ].map((faq) => (
            <div key={faq.q} className="border border-slate-200 dark:border-slate-700 rounded-xl p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mt-10">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">See Your Life Progress</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Use our life expectancy calculator to see a visual progress bar based on your country&apos;s average lifespan &mdash; and your exact age counting live.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/life-expectancy-calculator" className="text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg transition-colors">
              Life Expectancy Calculator
            </Link>
            <Link href="/" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-4 py-2 rounded-lg transition-colors">
              Exact Age Calculator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
