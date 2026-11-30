'use client';

import { useMemo, useState } from 'react';
import { diffYMD, parseISODate, plural, totalDays } from '../../lib/dates';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const PRESETS = [16, 18, 21, 25, 30, 40, 50, 60, 65, 70];

/** The date of the Nth birthday. A 29 February birthday falls on 28 February in non-leap years. */
function birthdayAt(b: Date, age: number): Date {
  const y = b.getUTCFullYear() + age;
  const m = b.getUTCMonth();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(b.getUTCDate(), last)));
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-[var(--text)] text-right font-display text-xl">{value}</dd>
    </div>
  );
}

export default function TurnAgeTool() {
  const [birth, setBirth] = useState('');
  const [age, setAge] = useState('18');

  const result = useMemo(() => {
    if (!birth) return null;
    const b = parseISODate(birth);
    const n = Number(age);
    if (!b) return { error: 'Enter a valid birth date between 1800 and 2200.' } as const;
    if (!Number.isInteger(n) || n < 1 || n > 120) return { error: 'Enter a whole age between 1 and 120.' } as const;
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    if (b.getTime() > today.getTime()) return { error: 'The birth date is in the future. Enter a past date.' } as const;
    const date = birthdayAt(b, n);
    const away = totalDays(today, date);
    const current = diffYMD(b, today);
    return { date, away, current } as const;
  }, [birth, age]);

  return (
    <section aria-label="Days until I turn a certain age" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Date of birth</span>
          <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Age to count down to</span>
          <input id="age" type="number" inputMode="numeric" min={1} max={120} value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} />
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Common ages">
        {PRESETS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setAge(String(p))}
            className={`px-3 py-1 text-sm border ${Number(age) === p ? 'border-[var(--gold)] text-[var(--text)]' : 'border-[var(--border)] text-[var(--muted)]'} hover:border-[var(--gold)]`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="mt-8" aria-live="polite">
        {result && 'error' in result && <p className="text-sm text-red-500">{result.error}</p>}
        {result && !('error' in result) && (
          <dl>
            <Row
              label={`Birthday at age ${age}`}
              value={`${WEEKDAYS[result.date.getUTCDay()]}, ${result.date.getUTCDate()} ${MONTHS[result.date.getUTCMonth()]} ${result.date.getUTCFullYear()}`}
            />
            <Row
              label={result.away > 0 ? 'Days to go' : result.away === 0 ? 'Status' : 'Days since'}
              value={result.away === 0 ? 'Today' : Math.abs(result.away).toLocaleString('en-US')}
            />
            {result.away > 0 && <Row label="Weeks to go" value={`${Math.floor(result.away / 7).toLocaleString('en-US')} (+${result.away % 7} d)`} />}
            <Row label="Your age today" value={`${plural(result.current.years, 'year')}, ${plural(result.current.months, 'month')}, ${plural(result.current.days, 'day')}`} />
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Enter your birth date and the age you are counting to. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
