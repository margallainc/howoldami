import Link from 'next/link';

export const TOOLS = [
  { href: '/', label: 'Exact Age Calculator', note: 'Years, months, days and seconds, live' },
  { href: '/days-old-calculator', label: 'Days Old', note: 'Your day count and day milestones' },
  { href: '/months-old-calculator', label: 'Age in Months', note: 'Your age in whole months, today or on any date' },
  { href: '/weeks-old-calculator', label: 'Weeks Old', note: 'Your life in weeks, and the 4,000-week view' },
  { href: '/hours-old-calculator', label: 'Hours Old', note: 'Hours lived and how they are spent' },
  { href: '/minutes-old-calculator', label: 'Minutes Old', note: 'Your age in minutes and the minute milestones' },
  { href: '/seconds-old-calculator', label: 'Seconds Old', note: 'Seconds alive and your billionth second' },
  { href: '/heartbeats-since-birth', label: 'Heartbeats', note: 'Estimated heartbeats since birth' },
  { href: '/life-expectancy-calculator', label: 'Life Expectancy', note: 'Time lived against national averages' },
  { href: '/next-birthday-countdown', label: 'Birthday Countdown', note: 'Days until your next birthday' },
  { href: '/what-day-was-i-born', label: 'What Day Was I Born?', note: 'The weekday of your birth date' },
  { href: '/age-milestone-calculator', label: 'Age Milestones', note: '10,000 days, 1 billion seconds and more' },
  { href: '/age-on-date-calculator', label: 'Age on a Date', note: 'Your exact age on any past or future date' },
  { href: '/days-until-i-turn', label: 'Days Until I Turn', note: 'Countdown to any birthday age, like 18 or 65' },
  { href: '/business-days-calculator', label: 'Business Days', note: 'Working days between dates, skipping US, CA or UK holidays' },
  { href: '/retirement-countdown-calculator', label: 'Retirement Countdown', note: 'Days, working days and pay periods until you retire' },
  { href: '/dog-years-calculator', label: 'Dog Years', note: 'Your dog’s age in human years, adjusted for size' },
  { href: '/pregnancy-weeks-calculator', label: 'Pregnancy Weeks', note: 'Weeks pregnant, trimester and due date from your last period' },
  { href: '/half-birthday-calculator', label: 'Half Birthday', note: 'The date six months after your birthday' },
  { href: '/korean-age-calculator', label: 'Korean Age', note: 'Traditional, year and international age side by side' },
  { href: '/birthstone-calculator', label: 'Birthstone', note: 'Your official birthstone by birth month' },
  { href: '/days-since-calculator', label: 'Days Since', note: 'Days since any date, or the countdown until it' },
  { href: '/week-of-year-calculator', label: 'Week of Year', note: 'The ISO week number for today or any date' },
  { href: '/date-calculator', label: 'Date Calculator', note: 'Add or subtract days, weeks, months or years from a date' },
  { href: '/day-of-year-calculator', label: 'Day of Year', note: 'The day number for today or any date' },
  { href: '/leap-year-calculator', label: 'Leap Year', note: 'Check any year and find the next leap year' },
  { href: '/conception-calculator', label: 'Conception Date', note: 'A rough conception estimate from a due date' },
  { href: '/golden-birthday-calculator', label: 'Golden Birthday', note: 'The year your age matches your birth date' },
  { href: '/planet-age-calculator', label: 'Planet Age', note: 'Your age in the years of every planet' },
  { href: '/sleep', label: 'Sleep Cycle', note: 'Bedtime and wake-up times that fit whole sleep cycles' },
  { href: '/christmas-countdown', label: 'Christmas Countdown', note: 'Live days, hours and seconds until December 25' },
  { href: '/new-year-countdown', label: 'New Year Countdown', note: 'Live days, hours and seconds until January 1' },
  { href: '/anniversary-calculator', label: 'Anniversary', note: 'Time since your wedding day, next anniversary and traditional gift' },
  { href: '/generation-calculator', label: 'Generation', note: 'Boomer to Gen Beta: which generation you belong to' },
  { href: '/chinese-zodiac-sign-calculator', label: 'Chinese Zodiac', note: 'Your animal and element, with exact Lunar New Year boundaries' },
  { href: '/zodiac-sign-calculator', label: 'Zodiac Sign', note: 'Your sign from your birth date, with all 12 date ranges' },
  { href: '/billion-seconds-old', label: 'Billion Seconds', note: 'Your billionth second and who reaches it today' },
  { href: '/age-difference-calculator', label: 'Age Difference', note: 'The gap between two birth dates' },
  { href: '/days-between-dates', label: 'Days Between Dates', note: 'Count days and weekdays between two dates' },
];

export default function RelatedTools({ current, limit = 6 }: { current: string; limit?: number }) {
  const others = TOOLS.filter((t) => t.href !== current);
  // Deterministic rotation: each page shows the `limit` tools listed right
  // after itself (wrapping), so every tool earns RelatedTools links from the
  // pages before it instead of every page linking the same first six.
  const idx = TOOLS.findIndex((t) => t.href === current);
  const start = idx < 0 ? 0 : (idx + 1) % others.length;
  const items = Array.from(
    { length: Math.min(limit, others.length) },
    (_, i) => others[(start + i) % others.length],
  );
  return (
    <section className="mt-20" aria-labelledby="related-tools">
      <p id="related-tools" className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">
        Related tools
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border border-[var(--border)]" style={{ background: 'var(--border)' }}>
        {items.map((t) => (
          <Link key={t.href} href={t.href} className="bg-[var(--bg)] px-4 py-4 hover:bg-[var(--surface)] transition-colors">
            <span className="block text-sm text-[var(--text)]">{t.label}</span>
            <span className="block text-xs text-[var(--muted)] mt-1">{t.note}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
