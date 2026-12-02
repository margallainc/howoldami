'use client';

import { useMemo, useState } from 'react';
import { generationFor } from '../../lib/generations';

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

export default function GenerationTool() {
  const [birth, setBirth] = useState('');

  const result = useMemo(() => {
    if (!birth) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
    if (!m) return { error: 'Enter a valid date.', g: null };
    const year = Number(m[1]); const month = Number(m[2]); const day = Number(m[3]);
    const check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return { error: 'Enter a valid date.', g: null };
    const g = generationFor(year);
    if (!g) return { error: 'This calculator covers birth years from 1901 to 2039.', g: null };
    return { error: '', g };
  }, [birth]);

  return (
    <section aria-label="Generation calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1901-01-01" max="2039-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.g && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.g && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">{result.g.name}</p>
            <dl className="mt-4">
              <Row label="Birth years" value={`${result.g.start} – ${result.g.end}`} />
              <Row label="Definition" value={result.g.source} />
            </dl>
            <p className="mt-4 text-sm text-[var(--muted)]">{result.g.note}</p>
          </div>
        )}
      </div>
    </section>
  );
}
