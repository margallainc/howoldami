'use client';

import { useMemo, useState } from 'react';
import { BIRTHSTONES } from '../../lib/birthstones';



const selectCls =
  'w-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text)] px-4 py-3 text-base focus:outline-none focus:border-[var(--gold)]';

export default function BirthstoneTool() {
  const [month, setMonth] = useState('');

  const result = useMemo(() => {
    if (!month) return null;
    return BIRTHSTONES[Number(month)];
  }, [month]);

  return (
    <section aria-label="Birthstone calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Birth month</span>
        <select value={month} onChange={(e) => setMonth(e.target.value)} className={selectCls}>
          <option value="">Choose a month</option>
          {BIRTHSTONES.map((m, i) => (
            <option key={m.month} value={i}>
              {m.month}
            </option>
          ))}
        </select>
      </label>

      <div className="mt-8" aria-live="polite">
        {result && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {result.stones.map((s) => s.name).join(', ')}
            </p>
            <p className="text-[var(--muted)] text-sm mb-6">
              {result.stones.length > 1 ? `Birthstones for ${result.month}` : `The birthstone for ${result.month}`}
            </p>
            <dl>
              {result.stones.map((s) => (
                <div key={s.name} className="border-b border-[var(--border)] py-3">
                  <dt className="text-sm text-[var(--text)] font-medium">{s.name}</dt>
                  <dd className="text-sm text-[var(--muted)] mt-1 leading-relaxed">{s.fact}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </section>
  );
}
