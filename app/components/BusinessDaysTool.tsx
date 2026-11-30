'use client';

import { useMemo, useState } from 'react';
import { holidayMap, REGION_LABEL, type Region } from '../../lib/holidays';
import { parseISODate, totalDays } from '../../lib/dates';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAY = 86_400_000;

const fmt = (d: Date) => `${WEEKDAYS[d.getUTCDay()].slice(0, 3)}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
const isoKey = (d: Date) => d.toISOString().slice(0, 10);

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
      <dt className="text-sm text-[var(--muted)]">{label}</dt>
      <dd className="text-[var(--text)] text-right font-display text-xl">{value}</dd>
    </div>
  );
}

export default function BusinessDaysTool() {
  const [mode, setMode] = useState<'between' | 'add'>('between');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [count, setCount] = useState('10');
  const [region, setRegion] = useState<Region>('us');
  const [inclusive, setInclusive] = useState(false);

  const result = useMemo(() => {
    const s = parseISODate(start);
    if (!start) return null;
    if (!s) return { error: 'Enter a valid start date between 1800 and 2200.' } as const;
    if (mode === 'between') {
      if (!end) return null;
      const e = parseISODate(end);
      if (!e) return { error: 'Enter a valid end date between 1800 and 2200.' } as const;
      const swapped = s.getTime() > e.getTime();
      const a = swapped ? e : s;
      const b = swapped ? s : e;
      const hol = holidayMap(region, a.getUTCFullYear(), b.getUTCFullYear());
      const calendar = totalDays(a, b) + (inclusive ? 1 : 0);
      let weekdays = 0;
      let business = 0;
      const removed: { d: Date; name: string }[] = [];
      for (let i = 0; i < calendar; i++) {
        const d = new Date(a.getTime() + i * DAY);
        const w = d.getUTCDay();
        if (w === 0 || w === 6) continue;
        weekdays++;
        const name = hol.get(isoKey(d));
        if (name) removed.push({ d, name });
        else business++;
      }
      return { kind: 'between', calendar, weekdays, business, removed } as const;
    }
    const n = Number(count);
    if (!Number.isInteger(n) || Math.abs(n) > 20000) return { error: 'Enter a whole number of business days (up to 20,000, negative to go back).' } as const;
    const step = n < 0 ? -1 : 1;
    const hol = holidayMap(region, s.getUTCFullYear() + Math.min(0, Math.floor(n / 200)), s.getUTCFullYear() + Math.max(0, Math.ceil(n / 200)) + 1);
    let d = s;
    let left = Math.abs(n);
    while (left > 0) {
      d = new Date(d.getTime() + step * DAY);
      if (d.getUTCFullYear() > 2300 || d.getUTCFullYear() < 1700) return { error: 'That lands outside the supported date range.' } as const;
      const w = d.getUTCDay();
      if (w === 0 || w === 6 || hol.has(isoKey(d))) continue;
      left--;
    }
    return { kind: 'add', date: d, calendar: Math.abs(totalDays(s, d)) } as const;
  }, [mode, start, end, count, region, inclusive]);

  const tab = (m: 'between' | 'add', label: string) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      className={`px-4 py-2 text-sm border ${mode === m ? 'border-[var(--gold)] text-[var(--text)]' : 'border-[var(--border)] text-[var(--muted)]'} hover:border-[var(--gold)]`}
    >
      {label}
    </button>
  );

  return (
    <section aria-label="Business days calculator" className="max-w-2xl">
      <div className="flex flex-wrap gap-2 mb-6">
        {tab('between', 'Business days between dates')}
        {tab('add', 'Add or subtract business days')}
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Start date</span>
          <input id="start" type="date" value={start} onChange={(e) => setStart(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
        </label>
        {mode === 'between' ? (
          <label className="block text-sm text-[var(--muted)]">
            <span className="block mb-2">End date</span>
            <input id="end" type="date" value={end} onChange={(e) => setEnd(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
          </label>
        ) : (
          <label className="block text-sm text-[var(--muted)]">
            <span className="block mb-2">Business days to add (negative to subtract)</span>
            <input id="count" type="number" inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} className={inputCls} />
          </label>
        )}
        <label className="block text-sm text-[var(--muted)] sm:col-span-2">
          <span className="block mb-2">Public holidays to skip</span>
          <select id="region" value={region} onChange={(e) => setRegion(e.target.value as Region)} className={inputCls}>
            {(Object.keys(REGION_LABEL) as Region[]).map((r) => (
              <option key={r} value={r}>
                {REGION_LABEL[r]}
              </option>
            ))}
          </select>
        </label>
      </div>
      {mode === 'between' && (
        <label className="mt-4 flex items-center gap-3 text-sm text-[var(--muted)]">
          <input type="checkbox" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} />
          Count the end date too (inclusive)
        </label>
      )}

      <div className="mt-8" aria-live="polite">
        {result && 'error' in result && <p className="text-sm text-red-500">{result.error}</p>}
        {result && !('error' in result) && result.kind === 'between' && (
          <>
            <dl>
              <Row label="Business days" value={result.business.toLocaleString('en-US')} />
              <Row label="Weekdays (Mon to Fri)" value={result.weekdays.toLocaleString('en-US')} />
              <Row label="Holidays on weekdays" value={result.removed.length.toLocaleString('en-US')} />
              <Row label="Calendar days" value={result.calendar.toLocaleString('en-US')} />
            </dl>
            {result.removed.length > 0 && (
              <details className="mt-4 text-sm text-[var(--muted)]">
                <summary className="cursor-pointer hover:text-[var(--gold)]">Holidays removed from the count</summary>
                <ul className="mt-2 space-y-1">
                  {result.removed.slice(0, 60).map((h) => (
                    <li key={isoKey(h.d)}>
                      {fmt(h.d)}: {h.name}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
        {result && !('error' in result) && result.kind === 'add' && (
          <dl>
            <Row label="Resulting date" value={fmt(result.date)} />
            <Row label="Calendar days apart" value={result.calendar.toLocaleString('en-US')} />
          </dl>
        )}
        {!result && <p className="text-sm text-[var(--muted)]">Pick your dates and the holiday calendar to use. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
