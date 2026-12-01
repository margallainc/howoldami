'use client';

import { useEffect, useMemo, useState } from 'react';
import { addMonthsClamped, diffYMD, parseISODate, plural, totalDays } from '../../lib/dates';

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
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export default function MonthsOldTool() {
  const [birth, setBirth] = useState('');
  const [asOf, setAsOf] = useState('');

  useEffect(() => {
    const n = new Date();
    setAsOf(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);

  const result = useMemo(() => {
    if (!birth || !asOf) return null;
    const b = parseISODate(birth);
    const t = parseISODate(asOf);
    if (!b || !t) return { error: 'Enter two valid dates between 1800 and 2200.' } as const;
    if (t.getTime() < b.getTime()) return { error: 'The "as of" date is before the birth date.' } as const;
    // Whole months, where a short month's mark falls on its last day (31 Jan + 1 month = 28/29 Feb).
    let months = diffYMD(b, t).totalMonths;
    while (addMonthsClamped(b, months + 1).getTime() <= t.getTime()) months++;
    while (months > 0 && addMonthsClamped(b, months).getTime() > t.getTime()) months--;
    const ymd = { years: Math.floor(months / 12), months: months % 12, days: totalDays(addMonthsClamped(b, months), t), totalMonths: months };
    const days = totalDays(b, t);
    const next = addMonthsClamped(b, months + 1);
    return { ymd, days, next, daysToNext: totalDays(t, next) } as const;
  }, [birth, asOf]);

  return (
    <section aria-label="Age in months calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Date of birth</span>
          <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Age as of (today by default)</span>
          <input id="asof" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && 'error' in result && <p className="text-sm text-red-500">{result.error}</p>}
        {result && !('error' in result) && (
          <dl>
            <Row label="Age in months" value={`${result.ymd.totalMonths.toLocaleString('en-US')} months, ${plural(result.ymd.days, 'day')}`} />
            <Row label="Years, months, days" value={`${plural(result.ymd.years, 'year')}, ${plural(result.ymd.months, 'month')}, ${plural(result.ymd.days, 'day')}`} />
            <Row label="Total weeks" value={`${Math.floor(result.days / 7).toLocaleString('en-US')} (+${result.days % 7} d)`} />
            <Row label="Total days" value={result.days.toLocaleString('en-US')} />
            <Row label={`Next month mark (${(result.ymd.totalMonths + 1).toLocaleString('en-US')} months)`} value={`${fmt(result.next)} (in ${plural(result.daysToNext, 'day')})`} />
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Enter a birth date. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
