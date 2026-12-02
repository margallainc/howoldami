'use client';

import { useEffect, useMemo, useState } from 'react';
import { parseISODate, plural, totalDays } from '../../lib/dates';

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

export function isLeap(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export default function DayOfYearTool() {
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
    const year = d.getUTCFullYear();
    const jan1 = new Date(Date.UTC(year, 0, 1));
    const dayN = totalDays(jan1, d) + 1;
    const daysInYear = isLeap(year) ? 366 : 365;
    const left = daysInYear - dayN;
    const pct = ((dayN / daysInYear) * 100).toFixed(1);
    return { error: '', r: { d, year, dayN, daysInYear, left, pct, leap: isLeap(year) } };
  }, [date]);

  const isToday = result && result.r && today && result.r.d.getTime() === today.getTime();

  return (
    <section aria-label="Day of year calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date</span>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              Day {result.r.dayN} of {result.r.year}
            </p>
            <p className="text-[var(--muted)] text-sm mb-6">
              {isToday ? 'That is today. ' : ''}
              {result.r.leap ? `${result.r.year} is a leap year, with 366 days.` : `${result.r.year} has 365 days.`}
            </p>
            <dl>
              <Row label="Days left in the year" value={plural(result.r.left, 'day')} />
              <Row label="Through the year" value={`${result.r.pct}%`} />
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
