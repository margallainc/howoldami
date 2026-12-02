'use client';

import { useEffect, useMemo, useState } from 'react';
import { addMonthsClamped, parseISODate } from '../../lib/dates';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * 86400000);
}

const UNITS = ['days', 'weeks', 'months', 'years'] as const;
type Unit = (typeof UNITS)[number];

function shift(d: Date, n: number, unit: Unit): Date {
  if (unit === 'days') return addDays(d, n);
  if (unit === 'weeks') return addDays(d, n * 7);
  if (unit === 'months') return addMonthsClamped(d, n);
  return addMonthsClamped(d, n * 12);
}

export default function DateAddTool() {
  const [start, setStart] = useState('');
  const [amount, setAmount] = useState('100');
  const [unit, setUnit] = useState<Unit>('days');
  const [dir, setDir] = useState<'after' | 'before'>('after');
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const n = new Date();
    const t = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
    setToday(t);
    setStart(t.toISOString().slice(0, 10));
  }, []);

  const result = useMemo(() => {
    const d = parseISODate(start);
    if (!d) return null;
    const n = Math.floor(Number(amount));
    if (!Number.isFinite(n)) return null;
    const signed = dir === 'after' ? n : -n;
    return shift(d, signed, unit);
  }, [start, amount, unit, dir]);

  return (
    <section aria-label="Date calculator" className="max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Start date</span>
          <input type="date" value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} min="1900-01-01" max="2100-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Amount</span>
          <input type="number" inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} min="0" step="1" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Unit</span>
          <select value={unit} onChange={(e) => setUnit(e.target.value as Unit)} className={inputCls}>
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Direction</span>
          <select value={dir} onChange={(e) => setDir(e.target.value as 'after' | 'before')} className={inputCls}>
            <option value="after">after the start date</option>
            <option value="before">before the start date</option>
          </select>
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">{fmt(result)}</p>
            <p className="text-[var(--muted)] text-sm">
              {amount} {unit} {dir === 'after' ? 'after' : 'before'} {start ? fmt(parseISODate(start) as Date) : ''}
            </p>
          </div>
        )}
      </div>

      {today && (
        <div className="mt-10">
          <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-4">From today</p>
          <dl>
            {[30, 60, 90, 100].map((n) => (
              <div key={n} className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
                <dt className="text-sm text-[var(--muted)]">{n} days from today</dt>
                <dd className="text-[var(--text)] text-right font-display text-xl">{fmt(addDays(today, n))}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  );
}
