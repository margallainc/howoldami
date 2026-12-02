'use client';

import { useMemo, useState } from 'react';
import { parseISODate } from '../../lib/dates';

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

function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * 86400000);
}

// Standard obstetric convention: due date = LMP + 280 days; conception ~ LMP + 14 days.
const GESTATION_FROM_CONCEPTION = 266; // days from conception to due date (280 - 14)

export default function ConceptionTool() {
  const [mode, setMode] = useState<'due' | 'birth'>('due');
  const [date, setDate] = useState('');

  const result = useMemo(() => {
    if (!date) return null;
    const d = parseISODate(date);
    if (!d) return { error: 'Enter a valid date.', r: null };
    const conception = addDays(d, -GESTATION_FROM_CONCEPTION);
    const lmp = addDays(conception, -14);
    const dueFromConception = addDays(conception, GESTATION_FROM_CONCEPTION);
    return { error: '', r: { d, conception, lmp, dueFromConception } };
  }, [date]);

  return (
    <section aria-label="Conception date calculator" className="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">I know my</span>
          <select value={mode} onChange={(e) => setMode(e.target.value as 'due' | 'birth')} className={inputCls}>
            <option value="due">due date</option>
            <option value="birth">baby&apos;s birth date</option>
          </select>
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">{mode === 'due' ? 'Due date' : 'Birth date'}</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">{fmt(result.r.conception)}</p>
            <p className="text-[var(--muted)] text-sm mb-6">
              Estimated conception date{mode === 'birth' ? ', assuming a full-term pregnancy' : ''}.
            </p>
            <dl>
              <Row label="Estimated last period started" value={fmt(result.r.lmp)} />
              <Row label="Due date from that conception date" value={fmt(result.r.dueFromConception)} />
            </dl>
            <p className="text-[var(--muted)] text-xs mt-6 leading-relaxed">
              This is an estimate using the standard 280-day rule (due date = last period + 280 days, conception about 14 days in).
              Real ovulation timing varies by cycle, and only a small share of babies arrive exactly on their due date,
              so treat the answer as a window of about a week, not an exact day.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
