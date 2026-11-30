'use client';

import { useMemo, useState } from 'react';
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

export default function AgeOnDateTool() {
  const [birth, setBirth] = useState('');
  const [target, setTarget] = useState('');

  const result = useMemo(() => {
    if (!birth || !target) return null;
    const b = parseISODate(birth);
    const t = parseISODate(target);
    if (!b || !t) return { error: 'Enter two valid dates between 1800 and 2200.' } as const;
    if (t.getTime() < b.getTime()) return { error: 'The target date is before the birth date.' } as const;
    const ymd = diffYMD(b, t);
    const days = totalDays(b, t);
    return { ymd, days } as const;
  }, [birth, target]);

  return (
    <section aria-label="Age on a date calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Date of birth</span>
          <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Age on this date</span>
          <input id="target" type="date" value={target} onChange={(e) => setTarget(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && 'error' in result && <p className="text-sm text-red-500">{result.error}</p>}
        {result && !('error' in result) && (
          <dl>
            <Row label="Age" value={`${plural(result.ymd.years, 'year')}, ${plural(result.ymd.months, 'month')}, ${plural(result.ymd.days, 'day')}`} />
            <Row label="Age in whole years" value={result.ymd.years.toLocaleString('en-US')} />
            <Row label="Total months" value={result.ymd.totalMonths.toLocaleString('en-US')} />
            <Row label="Total weeks" value={`${Math.floor(result.days / 7).toLocaleString('en-US')} (+${result.days % 7} d)`} />
            <Row label="Total days" value={result.days.toLocaleString('en-US')} />
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Enter a birth date and any date, past or future. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
