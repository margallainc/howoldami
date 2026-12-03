import type { Metadata } from 'next';
import dates from '../../sitemap-dates.json';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'What Your Birth Month Says About You',
  description:
    'What does research say about birth month, health and school outcomes? A look at the relative age effect, the Columbia disease study and what is not supported.',
  alternates: { canonical: '/blog/birth-month-personality' },
  openGraph: {
    title: 'What Your Birth Month Says About You',
    description:
      'What research shows about birth month, health and school results, and what it does not show.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const months = [
  {
    month: "Winter (December to February)",
    emoji: "❄️",
    color: "border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-900/20",
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-400",
    traits: "Northern Hemisphere, December to February",
    healthNote: "Several large studies link winter and early spring births to a slightly higher risk of schizophrenia. Low maternal vitamin D and winter infections are among the proposed explanations, and the evidence is not settled.",
    funFact: "Where youth sports use a January 1 cutoff, as in Canadian hockey, players born in January to March are over-represented among elite players (Barnsley, 1985).",
  },
  {
    month: "Spring (March to May)",
    emoji: "🌸",
    color: "border-teal-200 dark:border-teal-800 bg-teal-50 dark:bg-teal-900/20",
    badge: "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-400",
    traits: "Northern Hemisphere, March to May",
    healthNote: "In the 2015 Columbia University study of about 1.7 million patients, people born in May had the lowest overall disease risk. Some studies of multiple sclerosis find a higher risk for spring births, but results differ between regions.",
    funFact: "Spring births fall in the middle of the school year in countries with a September start, so the relative age effect is small for them.",
  },
  {
    month: "Summer (June to August)",
    emoji: "☀️",
    color: "border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400",
    traits: "Northern Hemisphere, June to August",
    healthNote: "Studies that compare disease risk by birth month often disagree from place to place, because sunlight, infections and diet follow different seasons in different regions.",
    funFact: "In England the school year runs from September 1 to August 31. Research from the Institute for Fiscal Studies finds that children born in the summer, the youngest in their class, tend to score lower than autumn-born classmates, and that the gap shrinks with age.",
  },
  {
    month: "Autumn (September to November)",
    emoji: "🍂",
    color: "border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20",
    badge: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400",
    traits: "Northern Hemisphere, September to November",
    healthNote: "In the Columbia study, October had the highest overall disease risk, although the differences between months were small.",
    funFact: "A 2011 study in the Journal of Aging Research looked at 1,574 U.S. centenarians born in 1880 to 1895 and compared them with their siblings. Those born in autumn were more likely to reach 100 than those born in spring. The authors suggest early-life conditions, and the result may not apply today.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: "Does birth month affect personality?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "There is no good evidence that birth month shapes personality. Large studies have found small links between birth month and some health outcomes, and a well-documented link with school and sports results through the relative age effect. Claims about personality traits by month come from astrology, not from research. Any effect on an individual is small.",
      },
    },
    {
      '@type': 'Question',
      name: "What is the relative age effect?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "Children are grouped into school years by a cutoff date, so the oldest child in a class can be almost a year older than the youngest. Older children tend to do better in early school and are more often chosen for sports teams. The effect was described in Canadian hockey by Roger Barnsley and colleagues in 1985, and it is usually largest in young children and fades with age.",
      },
    },
    {
      '@type': 'Question',
      name: "Why are some birth months more common than others?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "It varies by country and year. In U.S. records for 1994 to 2014, births were highest in late summer and September, and lowest around holidays and in February. Reasons are debated and include seasonal patterns in conception and scheduled births.",
      },
    },
    {
      '@type': 'Question',
      name: "Is there a birth month linked to longer life?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "One study of 1,574 U.S. centenarians born in 1880 to 1895 found that those born in autumn were somewhat more likely to reach 100 than those born in spring, compared with their siblings. It is a population-level result about people born over a century ago, and it does not predict any one person's lifespan.",
      },
    },
    {
      '@type': 'Question',
      name: "Is the Columbia birth month study reliable?",
      acceptedAnswer: {
        '@type': 'Answer',
        text: "It is a large, peer-reviewed study of about 1.7 million patients at two New York hospitals. It found 55 diseases linked to birth month, but the patients may not represent everyone, and the differences were small. It shows association, not cause.",
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  datePublished: '2026-03-17',
  dateModified: (dates as Record<string, string>)['/blog/birth-month-personality'],
  headline: 'What Your Birth Month Says About You',
  description:
    'What research shows about birth month, health, school results and lifespan, by season of birth.',
  author: { '@type': 'Organization', name: 'Seconds Alive' },
  publisher: { '@type': 'Organization', name: 'Seconds Alive' },
  url: 'https://secondsalive.com/blog/birth-month-personality',
};

export default function BirthMonthPersonality() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400">
              Birthdays
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">10 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
            What Your Birth Month Says About You
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            Researchers have found small links between birth month and some health and school
            outcomes. They have not found links to personality. Here is what the studies show,
            and where the evidence is weak.
          </p>
        </header>

        {/* Intro / Context */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            The Science Behind Birth Month Effects
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            The month itself does nothing. Where birth month shows a pattern, researchers point
            to factors that follow the season of birth, or to how schools and sports group
            children by age:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            {[
              {
                icon: '☀️',
                title: 'Vitamin D & Sunlight',
                desc: 'Sunlight changes with the seasons, and so can maternal vitamin D levels. Low vitamin D in pregnancy has been studied in relation to conditions such as multiple sclerosis and schizophrenia, but the evidence is mixed.',
              },
              {
                icon: '🎓',
                title: 'The Relative Age Effect',
                desc: 'Being the oldest or youngest child in a school year affects early test results and sports selection. The effect is usually largest in young children and fades with age.',
              },
              {
                icon: '🌡️',
                title: 'Seasonal Infections',
                desc: 'Infections such as flu and colds follow the seasons, so the infections a mother has in pregnancy and a baby has in infancy can differ by birth month. Researchers are still studying whether this matters for health later on.',
              },
              {
                icon: '🌾',
                title: 'Maternal Nutrition',
                desc: 'Diet and food availability can vary by season, which may affect nutrition in pregnancy. This is a proposed explanation and is hard to separate from other factors.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 dark:border-slate-700 p-4 bg-white dark:bg-slate-900">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{item.icon}</span>
                  <h3 className="font-semibold text-slate-900 dark:text-white text-sm">{item.title}</h3>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 text-sm text-slate-700 dark:text-slate-300">
            <strong>Important caveat:</strong> These are statistical patterns across large groups.
            They say very little about any one person. Seasons are reversed in the Southern
            Hemisphere, and school cutoff dates differ by country.
          </div>
        </section>

        {/* Month by month */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            By Season of Birth: What Research Says
          </h2>
          <div className="space-y-4">
            {months.map((m) => (
              <div key={m.month} className={`rounded-2xl border p-6 ${m.color}`}>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="text-2xl">{m.emoji}</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{m.month}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${m.badge}`}>
                    {m.traits}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">Health research</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{m.healthNote}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1 uppercase tracking-wide">Research finding</p>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{m.funFact}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Relative age deep dive */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            The Relative Age Effect: The Best-Documented Birth Month Factor
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Of the birth month effects, the relative age effect (RAE) is the best documented.
            It was described in Canadian youth hockey by Roger Barnsley and colleagues in 1985,
            and it has since been reported in schools and in many sports in many countries.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            The mechanism is straightforward: when children are grouped by academic year with a
            fixed cutoff date, the oldest children in the cohort have had months more of
            cognitive and physical development than the youngest. At age 6, an eleven-month
            age gap is about 15% of the younger child&apos;s life (11 of about 72 months), which
            is large at that age. Older children tend to score higher in early tests and are
            more often picked for teams. The gap usually shrinks as children grow up.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Malcolm Gladwell brought this finding to a wide audience in <em>Outliers</em> (2008),
            describing how elite Canadian hockey players are born disproportionately in the
            first months of the year, just after the January 1 age cutoff. Similar patterns
            have been reported in other sports.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Crucially, the relative age effect is not about the calendar month per se — it
            is about proximity to the cutoff date. If school years started in July, July
            babies would have the same systematic advantages that September babies currently
            enjoy in England, or January babies in a January 1 cutoff sport.
          </p>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqSchema.mainEntity.map((faq) => (
              <details
                key={faq.name}
                className="group rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden"
              >
                <summary className="flex justify-between items-center cursor-pointer px-5 py-4 font-medium text-slate-900 dark:text-white list-none">
                  {faq.name}
                  <svg
                    className="w-5 h-5 text-slate-400 group-open:rotate-180 transition-transform flex-shrink-0 ml-4"
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="px-5 pb-4 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {faq.acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl bg-gradient-to-br from-rose-50 to-violet-50 dark:from-rose-900/20 dark:to-violet-900/20 border border-rose-100 dark:border-rose-800 p-6 text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            Explore More Birthday Science
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-5 text-sm">
            Find out what day of the week you were born, count down to your next birthday, or calculate your exact age.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/what-day-was-i-born"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors"
            >
              📅 What Day Was I Born?
            </Link>
            <Link
              href="/blog/zodiac-sign-by-birthday"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              ♈ Zodiac Sign by Birthday
            </Link>
            <Link
              href="/blog/birthday-facts-and-statistics"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              🎉 Birthday Facts & Statistics
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
