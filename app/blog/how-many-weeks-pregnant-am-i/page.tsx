import type { Metadata } from 'next';
import dates from '../../sitemap-dates.json';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'How Many Weeks Pregnant Am I?',
  description:
    'Calculate how many weeks pregnant you are, understand how pregnancy trimesters work, and learn what happens to your body and baby in each week of pregnancy.',
  alternates: { canonical: '/blog/how-many-weeks-pregnant-am-i' },
  openGraph: {
    title: 'How Many Weeks Pregnant Am I?',
    description:
      'Everything you need to know about pregnancy weeks — how to calculate them, what happens each trimester, and key milestones week by week.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const trimesters = [
  {
    name: 'First Trimester',
    weeks: 'LMP to 13 weeks 6 days',
    emoji: '🌱',
    color: 'border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-900/20',
    badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400',
    babyHighlights: [
      'Weeks 4 to 5: The brain and spinal cord begin to form, the heart begins to form, and arm and leg buds appear.',
      'Week 8: All major organs and external body structures have begun to form, and the heart beats with a regular rhythm.',
      'End of week 8: The embryo becomes a fetus and looks more like a human. It is nearly 1 inch long.',
      'Week 12: The nerves and muscles begin to work together and the baby can make a fist. The baby is about 3 inches long.',
    ],
    momHighlights: [
      'Extreme tiredness, tender breasts, nausea or an upset stomach (morning sickness), mood swings and needing to pass urine more often are all common.',
      'A missed period is a clear sign of pregnancy.',
      'Most of these discomforts ease as pregnancy progresses, and some people feel none of them.',
    ],
  },
  {
    name: 'Second Trimester',
    weeks: '14 weeks 0 days to 27 weeks 6 days',
    emoji: '🌿',
    color: 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400',
    babyHighlights: [
      'Week 16: Skin begins to form, the baby makes sucking motions and is about 4 to 5 inches long.',
      'Week 20: The baby is more active, can hear and swallow, and is about 6 inches long. Eyebrows, eyelashes and nails have formed.',
      'Week 24: Footprints and fingerprints have formed, and the baby sleeps and wakes regularly. The lungs are formed but do not yet work.',
      'Most people first feel the baby move between 16 and 24 weeks. A first-time parent may not feel movement until after 20 weeks.',
    ],
    momHighlights: [
      'Most people find the second trimester easier than the first, as nausea and tiredness often fade.',
      'Your abdomen expands as the baby grows. Body aches, stretch marks and skin changes are common.',
      'In England the NHS offers a screening ultrasound scan (the 20-week scan) between 18 weeks 0 days and 20 weeks 6 days.',
    ],
  },
  {
    name: 'Third Trimester',
    weeks: '28 weeks 0 days to birth',
    emoji: '🌳',
    color: 'border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20',
    badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400',
    babyHighlights: [
      'Week 32: The bones are fully formed but still soft, the eyes can open and close, and the baby practises breathing movements. The baby is about 15 to 17 inches long.',
      'Week 36: The protective coating called vernix gets thicker and body fat increases. The baby is about 16 to 19 inches long.',
      'Week 39: ACOG calls 39 weeks 0 days to 40 weeks 6 days full term.',
      'Near the due date most babies turn head down for birth.',
    ],
    momHighlights: [
      'Shortness of breath, heartburn, swelling, trouble sleeping and needing the toilet more often are common as the baby grows.',
      'Contractions can be a sign of real or false labor.',
      'The cervix becomes thinner and softer (effacing) as the due date nears.',
    ],
  },
];

const weekMilestones = [
  { week: 8, milestone: 'Heart beats with a regular rhythm; the embryo becomes a fetus at the end of week 8' },
  { week: 12, milestone: 'Nerves and muscles work together; baby can make a fist' },
  { week: 16, milestone: 'Skin begins to form; baby makes sucking motions' },
  { week: 20, milestone: 'Baby is more active, can hear and swallow; halfway through the pregnancy' },
  { week: 24, milestone: 'Fingerprints and footprints formed; lungs formed but not yet working' },
  { week: 32, milestone: 'Bones fully formed but soft; practice breathing movements' },
  { week: 37, milestone: 'Early term begins (ACOG)' },
  { week: 39, milestone: 'Full term begins (ACOG)' },
  { week: 40, milestone: 'Estimated due date' },
  { week: 41, milestone: 'Late term begins (ACOG)' },
  { week: 42, milestone: 'Post-term begins (ACOG)' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'How do doctors calculate how many weeks pregnant I am?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Pregnancy is measured from the first day of your last menstrual period (LMP), not from the date of conception. This means you are technically considered "pregnant" for two weeks before conception actually occurs. ACOG notes that the first 2 weeks counted at the start of pregnancy are a convention: you are not yet pregnant during them. If your cycles are irregular or you are unsure of your LMP, your care provider may use an ultrasound, ideally in the first trimester, to estimate the due date.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is a due date and how accurate is it?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A due date is calculated as 40 weeks (280 days) from the first day of the last menstrual period. The due date is an estimate. Pregnancy normally lasts between 37 and 42 weeks, and it is common to give birth before or after the due date (NHS).',
      },
    },
    {
      '@type': 'Question',
      name: 'What does "full term" mean?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Full term is defined as 39 weeks 0 days to 40 weeks 6 days. "Early term" is 37–38 weeks, "late term" is 41 weeks, and "post-term" is 42 weeks or beyond. ACOG and the Society for Maternal-Fetal Medicine introduced these labels in 2013 because outcomes, especially breathing problems, vary depending on when within the old 5-week "term" range a baby is born.',
      },
    },
    {
      '@type': 'Question',
      name: 'When do I find out the sex of my baby?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'The Office on Women\'s Health notes that a person who has an ultrasound in the second trimester or later might be able to find out the baby\'s sex, depending on the baby\'s position. Cell-free DNA blood screening, which ACOG describes as a screen for chromosome conditions, can include sex chromosome results if you ask for them. Ask your care provider what is offered where you live.',
      },
    },
    {
      '@type': 'Question',
      name: 'How many weeks pregnant is 9 months?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'This is where the calendar gets confusing. Pregnancy is 40 weeks, but calendar months are not equal in length. 40 weeks works out to approximately 9 months and 1 week. Pregnancy is divided into three trimesters, which ACOG defines by weeks rather than by calendar months. Pregnancy is measured in weeks because months vary in length.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the viability threshold in pregnancy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'There is no single threshold. ACOG describes weeks 20 through 25 and 6 days as the periviable period, and says survival depends on many factors beyond gestational age, including sex, genetics, weight, circumstances around delivery and the availability of neonatal intensive care. Even with all of these considered, survival cannot be predicted with certainty. Ask your care provider about the numbers where you live.',
      },
    },
  ],
};

const articleSchema = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  datePublished: '2026-03-17',
  dateModified: (dates as Record<string, string>)['/blog/how-many-weeks-pregnant-am-i'],
  headline: 'How Many Weeks Pregnant Am I?',
  description:
    'How to calculate pregnancy weeks, what happens in each trimester, and key milestones from week 4 to week 40.',
  author: { '@type': 'Organization', name: 'Seconds Alive' },
  publisher: { '@type': 'Organization', name: 'Seconds Alive' },
  url: 'https://secondsalive.com/blog/how-many-weeks-pregnant-am-i',
};

export default function HowManyWeeksPregnant() {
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
              Pregnancy
            </span>
            <span className="text-xs text-slate-400 dark:text-slate-500">11 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
            How Many Weeks Pregnant Am I? Pregnancy Weeks, Trimesters & Milestones
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed">
            Pregnancy is measured in weeks — 40 of them from the first day of your last period to
            your estimated due date. This guide explains how those weeks are counted, what happens
            to you and your baby in each trimester, and the key milestones to know along the way.
          </p>
        </header>

        {/* How to calculate */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            How Pregnancy Weeks Are Calculated
          </h2>
          <div className="rounded-2xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-5 mb-5">
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
              <strong>The standard method:</strong> Pregnancy is counted from the first day of
              your last menstrual period (LMP) — <em>not</em> from the date of conception. Because
              ovulation and conception happen approximately two weeks after your period begins,
              you are counted as about 2 weeks pregnant at the moment of conception.
            </p>
          </div>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            This convention persists because the LMP date is usually known while the exact date of
            conception usually is not. If your LMP is uncertain, your care provider may use an
            ultrasound, ideally in the first trimester, to estimate the due date.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            Working backwards from a due date instead? The{' '}
            <Link href="/conception-calculator" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              conception date calculator
            </Link>{' '}
            gives a rough estimate of when conception likely occurred, using the same conventions.
          </p>
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
              Quick Reference
            </div>
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {[
                ['Your LMP date', 'Week 0 (pregnancy week 1 begins)'],
                ['Ovulation / Conception', 'About 2 weeks after the LMP'],
                ['End of first trimester', '13 weeks 6 days (ACOG)'],
                ['Second trimester', '14 weeks 0 days to 27 weeks 6 days (ACOG)'],
                ['NHS 20-week scan (England)', '18 weeks 0 days to 20 weeks 6 days'],
                ['Third trimester begins', '28 weeks 0 days (ACOG)'],
                ['Full term begins', '39 weeks 0 days'],
                ['Due date', 'Week 40 (40 weeks from LMP)'],
              ].map(([event, timing]) => (
                <div key={event} className="flex justify-between px-4 py-3 text-sm">
                  <span className="text-slate-700 dark:text-slate-300">{event}</span>
                  <span className="text-slate-500 dark:text-slate-400 font-medium">{timing}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Trimesters */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            The Three Trimesters
          </h2>
          <div className="space-y-6">
            {trimesters.map((t) => (
              <div key={t.name} className={`rounded-2xl border p-6 ${t.color}`}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-2xl">{t.emoji}</span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.name}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.badge}`}>
                    {t.weeks}
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Baby&apos;s development
                    </h4>
                    <ul className="space-y-1.5">
                      {t.babyHighlights.map((h) => (
                        <li key={h} className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                          <span className="text-emerald-500 mt-0.5 flex-shrink-0">✓</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">
                      Your body & appointments
                    </h4>
                    <ul className="space-y-1.5">
                      {t.momHighlights.map((h) => (
                        <li key={h} className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                          <span className="text-rose-400 mt-0.5 flex-shrink-0">♥</span>
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Milestones table */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Key Milestones Week by Week
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/60">
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300 w-20">Week</th>
                  <th className="text-left px-4 py-3 font-semibold text-slate-700 dark:text-slate-300">Milestone</th>
                </tr>
              </thead>
              <tbody>
                {weekMilestones.map((m, i) => (
                  <tr key={m.week} className={i % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/50 dark:bg-slate-800/30'}>
                    <td className="px-4 py-3 font-semibold text-indigo-600 dark:text-indigo-400">W{m.week}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{m.milestone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Weeks vs months */}
        <section className="mb-10">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            Why Weeks, Not Months?
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            People often ask &ldquo;how many months pregnant am I?&rdquo; — and the honest answer
            is that months are a messy unit for pregnancy. Calendar months range from 28 to 31
            days, so a month count is imprecise.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
            Clinical guidance such as the ACOG and NHS pages cited below is written in weeks (and
            days), for example 39 weeks 0 days, which is why this guide uses weeks.
          </p>
        </section>

        {/* Medical disclaimer */}
        <div className="mb-10 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-5 text-sm text-slate-500 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-300">Medical note:</strong> This
          article provides general educational information. Pregnancy care is individual — always
          follow the guidance of your midwife, OB-GYN, or other qualified healthcare provider.
          If you have concerns about your pregnancy at any stage, contact your healthcare team.
        </div>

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
        <section className="rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20 border border-rose-100 dark:border-rose-800 p-6 text-center">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            More Age & Time Calculators
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-5 text-sm">
            Curious about your own age in weeks, days, or hours? Our calculators can tell you exactly.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/weeks-old-calculator"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition-colors"
            >
              📅 How Many Weeks Old Am I?
            </Link>
            <Link
              href="/days-old-calculator"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              📆 How Many Days Old Am I?
            </Link>
            <Link
              href="/blog/milestone-birthdays"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              🎂 Milestone Birthdays Guide
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
