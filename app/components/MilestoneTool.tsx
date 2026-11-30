'use client';

import { useMemo, useState } from 'react';
import { clockTime, milestoneDate, milestoneOffset, MILESTONES } from '../../lib/milestones';
import { parseISODate, plural, totalDays } from '../../lib/dates';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function fmt(d: Date): string {
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export default function MilestoneTool() {
  const [birth, setBirth] = useState('');

  const rows = useMemo(() => {
    const b = parseISODate(birth);
    if (!birth) return null;
    if (!b) return { error: 'Enter a valid birth date between 1800 and 2200.' } as const;
    const n = new Date();
    const today = new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
    if (b.getTime() > today.getTime()) return { error: 'The birth date is in the future. Enter a past date.' } as const;
    const list = MILESTONES.map((m) => {
      const date = milestoneDate(b, m);
      return { m, date, away: totalDays(today, date), time: clockTime(milestoneOffset(m).secondsIntoDay) };
    }).sort((x, y) => x.date.getTime() - y.date.getTime());
    const next = list.find((r) => r.away >= 0) ?? null;
    return { list, next, ageDays: totalDays(b, today) } as const;
  }, [birth]);

  return (
    <section aria-label="Age milestone calculator" className="max-w-3xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Your birth date</span>
        <input type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {rows && 'error' in rows && <p className="text-sm text-red-500">{rows.error}</p>}
        {rows && !('error' in rows) && (
          <>
            <p className="text-[var(--text)] mb-2">
              You are <strong>{rows.ageDays.toLocaleString('en-US')}</strong> days old today.
            </p>
            {rows.next && (
              <p className="text-[var(--muted)] mb-6">
                Your next milestone is <strong className="text-[var(--text)]">{rows.next.m.label}</strong> on{' '}
                <strong className="text-[var(--text)]">
                  {WEEKDAYS[rows.next.date.getUTCDay()]}, {fmt(rows.next.date)}
                </strong>
                , {rows.next.away === 0 ? 'today' : `in ${plural(rows.next.away, 'day')}`}.
              </p>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="text-left text-[var(--muted)] border-b border-[var(--border)]">
                    <th className="py-2 pr-4 font-normal">Milestone</th>
                    <th className="py-2 pr-4 font-normal">Date</th>
                    <th className="py-2 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.list.map((r) => (
                    <tr key={r.m.id} className="border-b border-[var(--border)]">
                      <td className="py-3 pr-4 text-[var(--text)]">{r.m.label}</td>
                      <td className="py-3 pr-4 text-[var(--text)] whitespace-nowrap">
                        {WEEKDAYS[r.date.getUTCDay()].slice(0, 3)}, {fmt(r.date)}
                        {r.m.unit !== 'days' && r.m.unit !== 'weeks' ? <span className="text-[var(--muted)]"> (about {r.time})</span> : null}
                      </td>
                      <td className="py-3 text-[var(--muted)]">
                        {r.away < 0 ? `${plural(-r.away, 'day')} ago` : r.away === 0 ? 'Today' : `in ${plural(r.away, 'day')}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-[var(--muted)]">Times assume birth at midnight on the birth date, in your own time zone. Nothing you enter leaves your device.</p>
          </>
        )}
        {!rows && <p className="text-sm text-[var(--muted)]">Enter your birth date to see when you reach each milestone. Nothing you enter leaves your device.</p>}
      </div>
    </section>
  );
}
