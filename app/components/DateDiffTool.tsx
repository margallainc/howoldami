'use client';

import { useMemo, useState } from 'react';
import { diffYMD, parseISODate, plural, totalDays, weekdaysBetween } from '../../lib/dates';

type Mode = 'age' | 'days';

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

export default function DateDiffTool({ mode }: { mode: Mode }) {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [inclusive, setInclusive] = useState(false);

  const labels = mode === 'age' ? ['First birth date', 'Second birth date'] : ['Start date', 'End date'];

  const result = useMemo(() => {
    if (!a || !b) return null;
    const da = parseISODate(a);
    const db = parseISODate(b);
    if (!da || !db) return { error: 'Enter two valid dates between 1800 and 2200.' } as const;
    const swapped = da.getTime() > db.getTime();
    const early = swapped ? db : da;
    const late = swapped ? da : db;
    const ymd = diffYMD(early, late);
    const days = totalDays(early, late) + (mode === 'days' && inclusive ? 1 : 0);
    const weekdays = weekdaysBetween(early, late) + (mode === 'days' && inclusive && ![0, 6].includes(late.getUTCDay()) ? 1 : 0);
    return { swapped, ymd, days, weekdays } as const;
  }, [a, b, inclusive, mode]);

  return (
    <section aria-label={mode === 'age' ? 'Age difference calculator' : 'Days between dates calculator'} className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">{labels[0]}</span>
          <input type="date" value={a} onChange={(e) => setA(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">{labels[1]}</span>
          <input type="date" value={b} onChange={(e) => setB(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
      </div>

      {mode === 'days' && (
        <label className="mt-4 flex items-center gap-3 text-sm text-[var(--muted)]">
          <input type="checkbox" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />
          Count the end date too (inclusive)
        </label>
      )}

      <div className="mt-8" aria-live="polite">
        {result && 'error' in result && <p className="text-sm text-red-500">{result.error}</p>}
        {result && !('error' in result) && (
          <dl>
            {mode === 'age' ? (
              <>
                <Row label="Difference" value={`${plural(result.ymd.years, 'year')}, ${plural(result.ymd.months, 'month')}, ${plural(result.ymd.days, 'day')}`} />
                <Row label="Total months" value={result.ymd.totalMonths.toLocaleString('en-US')} />
                <Row label="Total weeks" value={`${Math.floor(result.days / 7).toLocaleString('en-US')} (+${result.days % 7} d)`} />
                <Row label="Total days" value={result.days.toLocaleString('en-US')} />
                <Row label="Older person" value={result.days === 0 ? 'Same birth date' : result.swapped ? 'Second date' : 'First date'} />
              </>
            ) : (
              <>
                <Row label="Days" value={result.days.toLocaleString('en-US')} />
                <Row label="Weeks and days" value={`${Math.floor(result.days / 7).toLocaleString('en-US')} w ${result.days % 7} d`} />
                <Row label="Years, months, days" value={`${result.ymd.years} y ${result.ymd.months} m ${result.ymd.days} d`} />
                <Row label="Weekdays (Mon to Fri)" value={result.weekdays.toLocaleString('en-US')} />
              </>
            )}
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Pick two dates to see the result. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
