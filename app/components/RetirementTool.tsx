'use client';

import { useMemo, useState } from 'react';
import { birthdayAt, diffYMD, parseISODate, plural, totalDays } from '../../lib/dates';
import { holidayMap, REGION_LABEL, type Region } from '../../lib/holidays';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const PRESETS = [55, 60, 62, 65, 67, 70];
const DAY = 86_400_000;

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-[var(--text)] text-right font-display text-xl">{value}</dd>
    </div>
  );
}

export default function RetirementTool() {
  const [birth, setBirth] = useState('');
  const [age, setAge] = useState('65');
  const [region, setRegion] = useState<Region>('none');

  const result = useMemo(() => {
    if (!birth) return null;
    const b = parseISODate(birth);
    const n = Number(age);
    if (!b) return { error: 'Enter a valid birth date between 1800 and 2200.' } as const;
    if (!Number.isInteger(n) || n < 30 || n > 100) return { error: 'Enter a retirement age between 30 and 100.' } as const;
    const now = new Date();
    const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    if (b.getTime() > today.getTime()) return { error: 'The birth date is in the future. Enter a past date.' } as const;
    const date = birthdayAt(b, n);
    const away = totalDays(today, date);
    if (away <= 0) return { passed: true, date, away } as const;
    const hol = holidayMap(region, today.getUTCFullYear(), date.getUTCFullYear());
    let workdays = 0;
    for (let i = 0; i < away; i++) {
      const d = new Date(today.getTime() + i * DAY);
      const w = d.getUTCDay();
      if (w === 0 || w === 6) continue;
      if (hol.has(d.toISOString().slice(0, 10))) continue;
      workdays++;
    }
    const ymd = diffYMD(today, date);
    return { passed: false, date, away, workdays, ymd } as const;
  }, [birth, age, region]);

  return (
    <section aria-label="Retirement countdown calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Date of birth</span>
          <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Retirement age</span>
          <input id="age" type="number" inputMode="numeric" min={30} max={100} value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} />
        </label>
        <label className="block text-sm text-[var(--muted)] sm:col-span-2">
          <span className="block mb-2">Public holidays to skip in the working-day count</span>
          <select id="region" value={region} onChange={(e) => setRegion(e.target.value as Region)} className={inputCls}>
            {(Object.keys(REGION_LABEL) as Region[]).map((r) => (
              <option key={r} value={r}>
                {REGION_LABEL[r]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Common retirement ages">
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
        {result && !('error' in result) && result.passed && (
          <p className="text-[var(--text)]">
            You reach age {age} on {WEEKDAYS[result.date.getUTCDay()]}, {result.date.getUTCDate()} {MONTHS[result.date.getUTCMonth()]} {result.date.getUTCFullYear()}
            {result.away === 0 ? ', which is today.' : `, ${plural(-result.away, 'day')} ago.`}
          </p>
        )}
        {result && !('error' in result) && !result.passed && (
          <dl>
            <Row label="Retirement date" value={`${WEEKDAYS[result.date.getUTCDay()]}, ${result.date.getUTCDate()} ${MONTHS[result.date.getUTCMonth()]} ${result.date.getUTCFullYear()}`} />
            <Row label="Time left" value={`${plural(result.ymd.years, 'year')}, ${plural(result.ymd.months, 'month')}, ${plural(result.ymd.days, 'day')}`} />
            <Row label="Calendar days" value={result.away.toLocaleString('en-US')} />
            <Row label="Weeks" value={`${Math.floor(result.away / 7).toLocaleString('en-US')} (+${result.away % 7} d)`} />
            <Row label="Working days (Mon to Fri)" value={result.workdays.toLocaleString('en-US')} />
            <Row label="Two-week pay periods" value={Math.floor(result.away / 14).toLocaleString('en-US')} />
            <Row label="Whole months" value={result.ymd.totalMonths.toLocaleString('en-US')} />
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Enter your birth date and the age you plan to retire. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
