'use client';

import { useEffect, useMemo, useState } from 'react';
import { birthdayAt, parseISODate, plural, totalDays } from '../../lib/dates';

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

export default function GoldenBirthdayTool() {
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
    const day = b.getUTCDate(); // golden age = day of month you were born on
    const golden = birthdayAt(b, day); // the birthday when you turn that age
    const diff = totalDays(today, golden); // positive = in the future
    return { error: '', r: { b, day, golden, diff, isToday: diff === 0 } };
  }, [birth, today]);

  return (
    <section aria-label="Golden birthday calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1900-01-01" max="2031-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            {result.r.isToday ? (
              <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">Today is your golden birthday</p>
            ) : (
              <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">{fmt(result.r.golden)}</p>
            )}
            <p className="text-[var(--muted)] text-sm mb-6">
              Born on the {result.r.day}
              {result.r.day === 1 || result.r.day === 21 || result.r.day === 31 ? 'st' : result.r.day === 2 || result.r.day === 22 ? 'nd' : result.r.day === 3 || result.r.day === 23 ? 'rd' : 'th'},
              so your golden birthday is the year you turn {result.r.day}.
            </p>
            <dl>
              {result.r.isToday ? (
                <Row label="You turn today" value={plural(result.r.day, 'year')} />
              ) : result.r.diff > 0 ? (
                <>
                  <Row label="You turn" value={`${result.r.day} years old`} />
                  <Row label="Time until your golden birthday" value={plural(result.r.diff, 'day')} />
                </>
              ) : (
                <>
                  <Row label="You turned" value={`${result.r.day} years old`} />
                  <Row label="Your golden birthday was" value={`${plural(-result.r.diff, 'day')} ago`} />
                </>
              )}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
