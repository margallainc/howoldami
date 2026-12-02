'use client';

import { useMemo, useState } from 'react';
import { dogToHuman, SIZE_LABELS, type SizeKey } from '../../lib/dogyears';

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

export default function DogYearsTool() {
  const [age, setAge] = useState('');
  const [size, setSize] = useState<SizeKey>('medium');

  const result = useMemo(() => {
    if (!age) return null;
    const a = Number(age);
    if (!Number.isFinite(a) || a < 0 || a > 30) return { error: 'Enter an age between 0 and 30 years.', r: null };
    return { error: '', r: dogToHuman(a, size) };
  }, [age, size]);

  return (
    <section aria-label="Dog years calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Dog&apos;s age (years, decimals ok)</span>
          <input id="age" type="number" min="0" max="30" step="0.5" value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} placeholder="e.g. 3.5" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Size</span>
          <select id="size" value={size} onChange={(e) => setSize(e.target.value as SizeKey)} className={inputCls}>
            {(Object.keys(SIZE_LABELS) as SizeKey[]).map((k) => (
              <option key={k} value={k}>{SIZE_LABELS[k]}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              ≈ {Math.round(result.r.human)} human years
            </p>
            <dl className="mt-4">
              <Row label="Life stage" value={result.r.stage} />
            </dl>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Not the old &quot;multiply by 7&quot; rule: dogs mature much faster in their first two years (about 15 and 24 human years), then age at a pace that depends on size.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
