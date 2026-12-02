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

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export default function DaysSinceTool() {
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
    const days = totalDays(d, today); // positive when the date is in the past
    if (days === 0) return { error: '', r: { kind: 'today' as const, d } };
    if (days > 0) {
      const ymd = diffYMD(d, today);
      return {
        error: '',
        r: {
          kind: 'past' as const,
          d,
          days,
          weeks: Math.floor(days / 7),
          remDays: days % 7,
          ymd,
        },
      };
    }
    const until = -days;
    return {
      error: '',
      r: {
        kind: 'future' as const,
        d,
        days: until,
        weeks: Math.floor(until / 7),
        remDays: until % 7,
      },
    };
  }, [date, today]);

  return (
    <section aria-label="Days since calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Any date, past or future</span>
        <input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && result.r.kind === 'today' && (
          <p className="font-display text-[var(--text)] text-4xl sm:text-5xl">That date is today</p>
        )}
        {result && result.r && result.r.kind !== 'today' && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {result.r.days.toLocaleString()} {plural(result.r.days, 'day')}
            </p>
            <p className="text-[var(--muted)] text-sm mb-6">
              {result.r.kind === 'past' ? `since ${fmt(result.r.d)}` : `until ${fmt(result.r.d)}`}
            </p>
            <dl>
              <Row
                label={result.r.kind === 'past' ? 'Time since that date' : 'Time until that date'}
                value={`${result.r.weeks.toLocaleString()} ${plural(result.r.weeks, 'week')}, ${result.r.remDays} ${plural(result.r.remDays, 'day')}`}
              />
              {result.r.kind === 'past' && result.r.ymd && (
                <Row
                  label="In years, months and days"
                  value={`${result.r.ymd.years}y ${result.r.ymd.months}m ${result.r.ymd.days}d`}
                />
              )}
              <Row label="That date falls on a" value={fmt(result.r.d).replace(/,.*/, '')} />
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
