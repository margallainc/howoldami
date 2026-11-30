'use client';

import { useEffect, useState } from 'react';
import { MILESTONES, milestoneOffset } from '../../lib/milestones';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const SHOW = ['d10000', 'w1000', 'w2000', 'd15000', 's500000000', 's1000000000', 's1500000000', 'd20000'];

export default function TodayMilestones() {
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    const n = new Date();
    setToday(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())));
  }, []);
  if (!today) return <p className="text-sm text-[var(--muted)]">Loading today&apos;s date…</p>;
  const rows = SHOW.map((id) => MILESTONES.find((m) => m.id === id)!).map((m) => {
    const born = new Date(today.getTime() - milestoneOffset(m).days * 86_400_000);
    return { m, born };
  });
  return (
    <section aria-label="Who reaches a milestone today" className="max-w-2xl">
      <p className="text-[var(--muted)] mb-4">
        Today is {WEEKDAYS[today.getUTCDay()]}, {today.getUTCDate()} {MONTHS[today.getUTCMonth()]} {today.getUTCFullYear()}. People born on these dates reach a milestone today:
      </p>
      <dl aria-live="polite">
        {rows.map(({ m, born }) => (
          <div key={m.id} className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
            <dt className="text-sm text-[var(--muted)]">{m.label}</dt>
            <dd className="text-[var(--text)] text-right font-display text-lg">
              Born {born.getUTCDate()} {MONTHS[born.getUTCMonth()]} {born.getUTCFullYear()}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
