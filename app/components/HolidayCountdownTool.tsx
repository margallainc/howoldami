'use client';

import { useEffect, useState } from 'react';

type Props = {
  /** 0-based month of the event (January = 0). */
  month: number;
  /** Day of the month of the event. */
  day: number;
  /** Display name, e.g. "Christmas Day". */
  name: string;
  /** Message shown on the day itself, e.g. "Merry Christmas!" */
  celebration: string;
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-[var(--text)] text-right font-display text-xl">{value}</dd>
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function HolidayCountdownTool({ month, day, name, celebration }: Props) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!now) return <section aria-label={`${name} countdown`} className="max-w-2xl min-h-48" />;

  const y = now.getFullYear();
  const startToday = new Date(y, month, day);
  const endToday = new Date(y, month, day + 1);

  if (now >= startToday && now < endToday) {
    return (
      <section aria-label={`${name} countdown`} className="max-w-2xl" aria-live="polite">
        <p className="font-display text-[var(--text)] text-4xl sm:text-5xl">{celebration}</p>
        <p className="mt-3 text-[var(--muted)]">
          {name} is today, {startToday.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}. The countdown starts again tomorrow.
        </p>
      </section>
    );
  }

  const target = now < startToday ? startToday : new Date(y + 1, month, day);
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const daysUntil = Math.round((target.getTime() - midnight.getTime()) / 86_400_000);
  const remMs = target.getTime() - now.getTime();
  const remSec = Math.floor(remMs / 1000) % 60;
  const remMin = Math.floor(remMs / 60_000) % 60;
  const remHr = Math.floor(remMs / 3_600_000) % 24;
  const weeks = Math.floor(daysUntil / 7);
  const remDays = daysUntil % 7;
  const dateStr = target.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <section aria-label={`${name} countdown`} className="max-w-2xl" aria-live="polite">
      <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
        {daysUntil.toLocaleString('en-US')} {daysUntil === 1 ? 'day' : 'days'}
      </p>
      <p className="text-[var(--gold)] font-display text-2xl tabular-nums mb-8">
        {pad(remHr)}:{pad(remMin)}:{pad(remSec)}
      </p>
      <dl>
        <Row label={`Next ${name}`} value={dateStr} />
        <Row label="Weeks away" value={`${weeks} ${weeks === 1 ? 'week' : 'weeks'}, ${remDays} ${remDays === 1 ? 'day' : 'days'}`} />
      </dl>
    </section>
  );
}
