'use client';

import { useEffect, useMemo, useState } from 'react';
import { parseISODate, totalDays } from '../../lib/dates';
import { PLANETS } from '../../lib/planets';

const inputCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';



export default function PlanetAgeTool() {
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
    const daysAlive = totalDays(b, today);
    if (daysAlive < 0) return { error: 'Birth date must be in the past.', r: null };
    return { error: '', r: { daysAlive } };
  }, [birth, today]);

  return (
    <section aria-label="Age on other planets calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1900-01-01" max="2031-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="text-[var(--muted)] text-sm mb-6">
              Your age in each planet&apos;s years, from {result.r.daysAlive.toLocaleString('en-US')} days alive.
            </p>
            <dl>
              {PLANETS.map((p) => (
                <div key={p.name} className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] py-3">
                  <dt className="text-sm text-[var(--muted)]">
                    {p.name}
                    {p.note ? ` (${p.note})` : ''}
                  </dt>
                  <dd className="text-[var(--text)] text-right font-display text-xl">
                    {(result.r.daysAlive / p.days).toLocaleString('en-US', { maximumFractionDigits: 1 })} years
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
