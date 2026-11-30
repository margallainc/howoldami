import type { Metadata } from 'next';
import Link from 'next/link';
import { TOOLS } from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'All Age and Date Calculators',
  description:
    'Every free calculator on Seconds Alive: exact age, days, weeks, hours and seconds old, age milestones, age difference, days between dates, birthday countdown and life expectancy.',
  alternates: { canonical: '/tools' },
};

export default function ToolsPage() {
  return (
    <>
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          All Age and Date Calculators
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Every calculator on the site in one place. All are free, run in your browser and need no sign-up. For background reading, see the <Link href="/blog" className="underline hover:text-[var(--gold)]">blog</Link>.
        </p>
      </section>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border border-[var(--border)]" style={{ background: 'var(--border)' }}>
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="bg-[var(--bg)] px-5 py-5 hover:bg-[var(--surface)] transition-colors">
            <span className="block text-base text-[var(--text)]">{t.label}</span>
            <span className="block text-sm text-[var(--muted)] mt-1">{t.note}</span>
          </Link>
        ))}
      </div>
    </>
  );
}
