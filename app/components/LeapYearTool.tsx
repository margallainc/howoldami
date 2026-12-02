'use client';

import { useEffect, useMemo, useState } from 'react';
import { isLeap } from './DayOfYearTool';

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

function prevLeap(y: number): number {
  let n = y - 1;
  while (!isLeap(n)) n--;
  return n;
}
function nextLeap(y: number): number {
  let n = y + 1;
  while (!isLeap(n)) n++;
  return n;
}

export default function LeapYearTool() {
  const [year, setYear] = useState('');

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  const result = useMemo(() => {
    if (!year) return null;
    const y = Math.floor(Number(year));
    if (!Number.isFinite(y) || y < 1582 || y > 9999) return { error: 'Enter a year from 1582 onward (the Gregorian calendar).', r: null };
    const leap = isLeap(y);
    const first = leap ? y : nextLeap(y);
    const upcoming = [first, nextLeap(first), nextLeap(nextLeap(first)), nextLeap(nextLeap(nextLeap(first)))];
    return { error: '', r: { y, leap, prev: prevLeap(y), upcoming } };
  }, [year]);

  return (
    <section aria-label="Leap year checker" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Year</span>
        <input type="number" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} className={inputCls} min="1582" max="9999" step="1" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {result.r.y} {result.r.leap ? 'is a leap year' : 'is not a leap year'}
            </p>
            <p className="text-[var(--muted)] text-sm mb-6">
              {result.r.leap
                ? `February ${result.r.y} has 29 days, so the year has 366.`
                : `February ${result.r.y} has the usual 28 days, so the year has 365.`}
            </p>
            <dl>
              {!result.r.leap && <Row label="Previous leap year" value={String(result.r.prev)} />}
              <Row label="Next leap years" value={result.r.upcoming.join(', ')} />
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
