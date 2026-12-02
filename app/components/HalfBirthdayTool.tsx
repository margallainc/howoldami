'use client';

import { useEffect, useMemo, useState } from 'react';
import { addMonthsClamped, parseISODate, totalDays } from '../../lib/dates';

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

export default function HalfBirthdayTool() {
  const [birth, setBirth] = useState('');
  const [today, setToday] = useState<Date | null>(null);

  useEffect(() => {
    const n = new Date();
    setToday(new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate())));
  }, []);

  const result = useMemo(() => {
    if (!birth || !today) return null;
    const b = parseISODate(birth);
    if (!b) return { error: 'Enter a valid date.', r: null };
    const thisHalf = addMonthsClamped(b, 6); // first half birthday, 6 months after birth
    // Next half birthday on or after today: half birthdays are birth date + 6 months, +18, +30, ...
    let months = 6;
    let next = thisHalf;
    while (next.getTime() < today.getTime()) {
      months += 12;
      next = addMonthsClamped(b, months);
    }
    const prev = addMonthsClamped(b, months - 12);
    return {
      error: '',
      r: {
        halfDate: thisHalf,
        next,
        nextAfter: addMonthsClamped(b, months + 12),
        daysToNext: totalDays(today, next),
        prev,
        daysSincePrev: totalDays(prev, today),
        isToday: next.getTime() === today.getTime(),
      },
    };
  }, [birth, today]);

  return (
    <section aria-label="Half birthday calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1900-01-01" max="2031-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            {result.r.isToday ? (
              <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">Today is your half birthday</p>
            ) : (
              <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">{fmt(result.r.next)}</p>
            )}
            <dl className="mt-4">
              <Row label="Your half birthday falls on" value={fmt(result.r.halfDate).replace(/^[^,]+, /, '').replace(/, \d{4}$/, '')} />
              <Row label={result.r.isToday ? 'Next half birthday' : 'Next half birthday'} value={result.r.isToday ? fmt(result.r.nextAfter) : fmt(result.r.next)} />
              {!result.r.isToday && <Row label="Days until then" value={String(result.r.daysToNext)} />}
              {!result.r.isToday && <Row label="Last half birthday" value={`${fmt(result.r.prev)} (${result.r.daysSincePrev} days ago)`} />}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
