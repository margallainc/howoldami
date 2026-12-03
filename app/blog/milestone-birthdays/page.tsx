import type { Metadata } from 'next';
import dates from '../../sitemap-dates.json';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Milestone Birthdays: 30, 40, 50, 60, 70',
  description:
    'The science, psychology, and cultural meaning behind every major milestone birthday. What really changes at 30, 40, 50, 60, and 70 — in your body, brain, and outlook on life.',
  alternates: { canonical: '/blog/milestone-birthdays' },
  openGraph: {
    title: 'Milestone Birthdays: 30, 40, 50, 60, 70',
    description:
      'What really changes at each milestone birthday? The science, psychology, and cultural significance of turning 30, 40, 50, 60, and 70.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const milestones = [
  {
    age: 18,
    title: 'Turning 18 — The Legal Threshold',
    emoji: '🎓',
    color: 'border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-900/20',
    badgeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-400',
    body: [
      'Turning 18 is the most legally consequential birthday in most of the world. In the U.S., U.K., Canada, and Australia, it marks the formal transition into adulthood — the right to vote, sign contracts, join the military, and be tried as an adult.',
      'Neurologically, the brain keeps maturing well past 18. Brain imaging research suggests the prefrontal cortex, which supports impulse control and planning, continues developing into the mid-20s. That is one reason 18 can feel like "everything changes" and "nothing changes" at once. The legal leap is real, and the biology moves on its own timeline.',
      'The legal age of majority is 18 in most countries, but it varies. It is 19 in some Canadian provinces and 20 in Japan until 2022, so check the local rules.',
    ],
  },
  {
    age: 21,
    title: 'Turning 21 — The Full Adult',
    emoji: '🥂',
    color: 'border-violet-200 dark:border-violet-800 bg-violet-50 dark:bg-violet-900/20',
    badgeColor: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-400',
    body: [
      'In the United States, 21 is the true cultural arrival into adulthood — the legal drinking age creates a sharp milestone that many other countries lack. It has become one of the most heavily celebrated birthdays in American culture.',
      'Beyond the U.S., 21 carries historical weight from a time when it marked full legal majority (the age at which a person was considered capable of managing their own affairs without a guardian). That legal threshold has since moved to 18 in most countries, but 21 retains its cultural symbolism.',
      'Physically, many people are near their athletic peak in their early to mid 20s, though this varies a lot by sport and by person.',
    ],
  },
  {
    age: 30,
    title: 'Turning 30 — The First Reckoning',
    emoji: '⚡',
    color: 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20',
    badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400',
    body: [
      'No milestone birthday generates more cultural anxiety than 30. It is the first birthday where adulthood is no longer provisional — you are, by any reasonable measure, a grown-up, and that triggers a specific kind of self-assessment. "Did I do everything I was supposed to by now?"',
      'Surveys in many countries find that life satisfaction does not fall off at 30. For most people the 30s bring a mix of career, family and money changes, and how people feel about turning 30 varies widely. Psychologist Daniel Levinson described the early 30s as a transition in adult development, a time when many people reassess their choices.',
      'Physically, some changes start to become measurable around 30. Muscle mass tends to decline slowly, often cited as about 3 to 5 percent per decade without resistance training, and recovery from hard exercise can take a little longer. None of this is dramatic at 30.',
      'Culturally, the 30th birthday has become one of the most commercially significant milestones — a target for travel, experiences, and gift-giving. "Dirty 30" parties, destination birthdays, and milestone gift boxes all peak at this age.',
    ],
  },
  {
    age: 40,
    title: 'Turning 40 — Midlife',
    emoji: '🔥',
    color: 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20',
    badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400',
    body: [
      'Despite its reputation, 40 is not a low point for everyone. The idea of a universal "midlife crisis" is not well supported: most people do not report one, though a minority do go through a difficult time around midlife.',
      'Many abilities hold steady or improve with age, such as vocabulary and the knowledge you have built up. Processing speed tends to decline slowly. How these balance out depends on the person and the task.',
      'Physically, the 40s often call for more deliberate upkeep than the 30s. Sleep patterns can change, hormone levels begin to shift gradually, and presbyopia, the loss of near focus that leads many people to need reading glasses, commonly starts around 40 to 45. Regular checkups and exercise matter more from here.',
      'Age 40 is a common milestone for parties and gifts, as is 50 and every other decade.',
    ],
  },
  {
    age: 50,
    title: 'Turning 50 — Halfway to 100',
    emoji: '🏆',
    color: 'border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20',
    badgeColor: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-400',
    body: [
      'In high-income countries, where life expectancy at birth is around 80 to 84 years, turning 50 is roughly the halfway point. It does not have to feel like half-time: in many studies, average wellbeing rises again after the late 40s.',
      'Economists David Blanchflower and Andrew Oswald found a U-shaped pattern of wellbeing across age in data from dozens of countries: it tends to dip in the late 40s and recover afterward. The pattern is an average across large groups, and individuals vary. Explanations include shifting expectations and a growing appreciation for what you already have.',
      'Physically, menopause usually occurs between about 45 and 55 for women (the average in the U.S. is around 51, according to the National Institute on Aging). For men, testosterone declines gradually with age. Bone density loss and cardiovascular risk both rise, which is why screenings and exercise matter in these years.',
      'The AARP defines 50 as the entry point to its membership for a reason: this is when retirement planning, estate planning, and long-term care conversations move from abstract to urgent.',
    ],
  },
  {
    age: 60,
    title: 'Turning 60 — The Third Act Begins',
    emoji: '🌟',
    color: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20',
    badgeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
    body: [
      'Sixty was once considered the doorstep of old age. Today, with life expectancy at birth around 84 in Japan and a bit lower in other long-lived countries, many people reach 60 with 20 or more years still ahead of them.',
      'At 60 many people are near or past retirement, and life expectancy at 60 is long in many countries, so there can be 20 or more years ahead. Psychologists describe a shift toward valuing close relationships and meaning, which is the idea behind Laura Carstensen\'s socioemotional selectivity theory.',
      'Medicare eligibility begins at 65 in the United States; Social Security benefits can begin at 62 with reduced amounts or at full rate at 67 for anyone born in 1960 or later. These financial milestones make the 60s a significant planning decade.',
      'Cognitively, crystallized intelligence — the accumulated knowledge, vocabulary, and judgment developed over a lifetime — continues increasing well into the 60s. Fluid intelligence (processing speed, novel problem-solving) begins declining more noticeably, but the tradeoff is often described as trading speed for depth.',
    ],
  },
  {
    age: 70,
    title: 'Turning 70 — The Elder Wisdom Years',
    emoji: '🎯',
    color: 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20',
    badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
    body: [
      'The Harvard Study of Adult Development, one of the longest-running studies of adult life, found that the quality of close relationships was a strong predictor of health and happiness into old age. People with warmer relationships tended to be healthier and happier than those who were isolated.',
      'The paradox of ageing is that it tends to improve emotional life even as it complicates physical life. Older adults report fewer negative emotions, more satisfaction with what they have, and less time wasted on grievances. Psychologist Laura Carstensen\'s "socioemotional selectivity theory" explains this: as we sense our time horizon shortening, we become more selective about how we spend it, prioritizing meaning over ambition.',
      'Physically, 70 brings meaningful variability. Some 70-year-olds run marathons; others manage multiple chronic conditions. Genetics, lifestyle, and luck diverge at this age in ways they do not at 40 or 50. Research links regular exercise, a healthy diet and social connection in the 60s and 70s with better health later in life.',
    ],
  },
];

export default function MilestoneBirthdays() {
  return (
    <div className="max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            datePublished: '2026-03-15',
            dateModified: (dates as Record<string, string>)['/blog/milestone-birthdays'],
            headline: 'Milestone Birthdays: 30, 40, 50, 60, 70',
            description:
              'The science, psychology, and cultural significance of every major milestone birthday.',
            url: 'https://secondsalive.com/blog/milestone-birthdays',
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
                name: 'What is the best milestone birthday to celebrate?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'All milestone birthdays deserve celebration, but the 30th, 40th, and 50th tend to receive the most cultural attention. Research suggests that people\'s 50s are actually among their happiest years, making 50 a particularly meaningful milestone to mark.',
                },
              },
              {
                '@type': 'Question',
                name: 'What happens to your body when you turn 30?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'From about 30, muscle mass tends to decline slowly (often cited as 3 to 5 percent per decade without resistance training), and recovery from intense exercise can take a little longer. None of this is dramatic at 30.',
                },
              },
              {
                '@type': 'Question',
                name: 'Is a midlife crisis real?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'A universal "midlife crisis" is not well supported by research. Most people do not report one, although a minority do go through a hard time around midlife.',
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
        <span className="text-slate-600 dark:text-slate-400">Milestone Birthdays</span>
      </nav>

      <div className="mb-8">
        <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 mb-4">
          Birthdays
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
          Milestone Birthdays: What 30, 40, 50, 60 & 70 Actually Mean
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400">9 min read</p>
      </div>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">

        <p className="text-lg leading-relaxed">
          Every decade birthday carries weight. They are the moments when we pause, look back at the years that have passed and forward at what we want the next chapter to hold. Some milestones bring anxiety; most bring clarity. Here is what the science actually says about each one — and why the cultural fears often get it completely wrong.
        </p>

        <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-xl p-5 my-8">
          <p className="text-sm font-semibold text-rose-700 dark:text-rose-400 mb-2">How long until your next milestone birthday?</p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
            Use our birthday countdown to see exactly how many days, hours, and seconds until your next birthday.
          </p>
          <Link
            href="/next-birthday-countdown"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 px-4 py-2 rounded-lg transition-colors"
          >
            Birthday Countdown →
          </Link>
        </div>

        <div className="space-y-8 not-prose">
          {milestones.map((m) => (
            <div key={m.age} className={`rounded-xl border p-6 ${m.color}`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{m.emoji}</span>
                <div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${m.badgeColor}`}>
                    Age {m.age}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-1">{m.title}</h2>
                </div>
              </div>
              <div className="space-y-3">
                {m.body.map((para, i) => (
                  <p key={i} className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">{para}</p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          The Happiness Curve: Why Life Gets Better
        </h2>
        <p>
          Here is the finding that surprises most people: happiness research consistently shows that humans follow a U-curve through their lives. On average, reported wellbeing is higher in youth, dips to a low point in the late 40s (the &quot;trough&quot;), then rises again in later life.
        </p>
        <p>
          The pattern has been reported by several research teams using data from dozens of countries, though not every study finds it and the size of the dip is modest. The cause is debated. It is an average across large groups, so it does not tell you how any one person will feel.
        </p>

        <p>
          Not every milestone is a round number. A golden birthday is the year your age matches the day of the month you were born, such as turning 25 on the 25th. The{' '}
          <Link href="/golden-birthday-calculator" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
            golden birthday calculator
          </Link>{' '}
          works out when yours falls, or whether it has already passed.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          The Golden Birthday
        </h2>
        <p>
          One milestone is personal rather than round: your golden birthday, the year your age matches the day of the month you were born. Born on the 12th, it is your 12th birthday; born on the 31st, your 31st. The <Link href="/golden-birthday-calculator" className="underline">golden birthday calculator</Link> finds yours, with the weekday and a countdown.
        </p>

        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-10">
          Frequently Asked Questions
        </h2>

        <div className="space-y-5 not-prose">
          {[
            { q: 'What is considered a milestone birthday?', a: 'Milestone birthdays are typically the 18th, 21st, and then every decade birthday: 30, 40, 50, 60, 70, 80, 90, and 100. The 18th and 21st carry legal significance; the decade birthdays carry cultural and psychological weight.' },
            { q: 'What happens to your body when you turn 30?', a: 'Muscle mass tends to decline slowly from about 30 (often cited as 3 to 5 percent per decade without resistance training), and recovery from hard exercise can take a little longer. The changes are small at 30.' },
            { q: 'Is a midlife crisis real?', a: 'A universal "midlife crisis" is not well supported by research. Most people do not report one, though a minority do experience a difficult period around midlife.' },
            { q: 'When does life get better according to research?', a: 'Studies in many countries find that average wellbeing dips in the late 40s and rises afterward. The size of the effect is modest, and results vary by country and by study.' },
            { q: 'What is the significance of turning 50?', a: 'Fifty is roughly the midpoint of a long modern life in high-income countries, where life expectancy is around 80. Many studies find average wellbeing is at its lowest in the late 40s and rises afterward.' },
          ].map((faq) => (
            <div key={faq.q} className="border border-slate-200 dark:border-slate-700 rounded-xl p-5">
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{faq.a}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl p-6 mt-10">
          <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Know Your Numbers</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Find out exactly how old you are today — in years, months, days, hours, and seconds — and how long until your next milestone birthday.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/" className="text-sm font-semibold text-white bg-indigo-500 hover:bg-indigo-600 px-4 py-2 rounded-lg transition-colors">
              Age Calculator
            </Link>
            <Link href="/next-birthday-countdown" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-4 py-2 rounded-lg transition-colors">
              Birthday Countdown
            </Link>
            <Link href="/life-expectancy-calculator" className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 px-4 py-2 rounded-lg transition-colors">
              Life Progress Bar
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
