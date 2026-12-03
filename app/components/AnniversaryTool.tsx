'use client';

import { useEffect, useMemo, useState } from 'react';
import { diffYMD, parseISODate, plural, totalDays } from '../../lib/dates';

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

// Traditional US anniversary gifts, verified against Hallmark's official list and Britannica.
const TRADITIONAL: [number, string][] = [
  [1, 'Paper'], [5, 'Wood'], [10, 'Tin or aluminum'], [15, 'Crystal'], [20, 'China'],
  [25, 'Silver'], [30, 'Pearl'], [35, 'Coral'], [40, 'Ruby'], [45, 'Sapphire'],
  [50, 'Gold'], [55, 'Emerald'], [60, 'Diamond'], [75, 'Diamond'],
];

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export default function AnniversaryTool() {
  const [date, setDate] = useState('');
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const n = new Date();
    setToday(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())));
  }, []);

  const result = useMemo(() => {
    if (!date || !today) return null;
    const d = parseISODate(date);
    if (!d) return { error: 'Enter a valid date.', r: null };
    const days = totalDays(d, today);
    if (days < 0) return { error: 'That date is in the future. Enter the day it all started.', r: null };
    const ymd = diffYMD(d, today);

    // Next anniversary: the date this year or next with the same month and day.
    const ty = today.getUTCFullYear();
    let next = new Date(Date.UTC(ty, d.getUTCMonth(), d.getUTCDate()));
    if (totalDays(today, next) < 0) next = new Date(Date.UTC(ty + 1, d.getUTCMonth(), d.getUTCDate()));
    const daysToNext = totalDays(today, next);
    const turning = next.getUTCFullYear() - d.getUTCFullYear();
    const gift = TRADITIONAL.find(([yr]) => yr === turning);

    return {
      error: '',
      r: { days, ymd, next, daysToNext, turning, gift: gift ? gift[1] : null },
    };
  }, [date, today]);

  return (
    <section aria-label="Anniversary calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Wedding day, or the day it started</span>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {plural(result.r.days, 'day')}
            </p>
            <p className="text-[var(--muted)] mb-8">
              {result.r.ymd.years > 0 && `${plural(result.r.ymd.years, 'year')}, `}
              {plural(result.r.ymd.months, 'month')} and {plural(result.r.ymd.days, 'day')}
            </p>
            <dl>
              <Row
                label={result.r.daysToNext === 0 ? 'Anniversary today' : `Next anniversary (${ordinal(result.r.turning)})`}
                value={result.r.daysToNext === 0 ? fmt(result.r.next) : `${fmt(result.r.next)} (${plural(result.r.daysToNext, 'day')} away)`}
              />
              {result.r.gift && <Row label="Traditional gift" value={result.r.gift} />}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}

function ordinal(n: number) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
