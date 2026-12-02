'use client';

import { useEffect, useMemo, useState } from 'react';
import { parseISODate, plural } from '../../lib/dates';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-[var(--text)] text-right font-display text-xl">{value}</dd>
    </div>
  );
}

// ISO 8601 week date: weeks start Monday; week 1 is the week containing the year's first Thursday.
export function isoWeek(d: Date): { week: number; weekYear: number } {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const day = (date.getUTCDay() + 6) % 7; // Monday = 0 ... Sunday = 6
  date.setUTCDate(date.getUTCDate() - day + 3); // Thursday of this week
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const fDay = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - fDay + 3); // Thursday of week 1
  const week = 1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 86400000));
  return { week, weekYear: date.getUTCFullYear() };
}

// An ISO year has 53 weeks when it starts on a Thursday, or on a Wednesday in a leap year.
export function isoWeeksInYear(year: number): number {
  const jan1 = new Date(Date.UTC(year, 0, 1)).getUTCDay();
  const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  return jan1 === 4 || (leap && jan1 === 3) ? 53 : 52;
}

export default function WeekOfYearTool() {
  const [date, setDate] = useState('');
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const n = new Date();
    const t = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
    setToday(t);
    setDate(t.toISOString().slice(0, 10));
  }, []);

  const result = useMemo(() => {
    if (!date) return null;
    const d = parseISODate(date);
    if (!d) return { error: 'Enter a valid date.', r: null };
    const { week, weekYear } = isoWeek(d);
    const total = isoWeeksInYear(weekYear);
    const dayName = d.toLocaleDateString('en-US', { weekday: 'long', timeZone: 'UTC' });
    return { error: '', r: { d, week, weekYear, total, dayName } };
  }, [date]);

  const isToday = result && result.r && today && result.r.d.getTime() === today.getTime();

  return (
    <section aria-label="Week of year calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date</span>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              Week {result.r.week} of {result.r.weekYear}
            </p>
            <p className="text-[var(--muted)] text-sm mb-6">
              {isToday ? 'That is today. ' : ''}ISO 8601 week date, Monday to Sunday.
            </p>
            <dl>
              <Row label="Weeks in this ISO year" value={String(result.r.total)} />
              <Row
                label="Weeks left after this one"
                value={`${result.r.total - result.r.week} ${plural(result.r.total - result.r.week, 'week')}`}
              />
              <Row label="This date falls on a" value={result.r.dayName} />
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
