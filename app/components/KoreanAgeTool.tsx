'use client';

import { useEffect, useMemo, useState } from 'react';
import { diffYMD, parseISODate } from '../../lib/dates';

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

export default function KoreanAgeTool() {
  const [birth, setBirth] = useState('');
  const [asOf, setAsOf] = useState('');

  useEffect(() => {
    const n = new Date();
    setAsOf(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);

  const result = useMemo(() => {
    if (!birth || !asOf) return null;
    const b = parseISODate(birth);
    const t = parseISODate(asOf);
    if (!b || !t) return { error: 'Enter two valid dates.', r: null };
    if (t.getTime() < b.getTime()) return { error: 'The "as of" date is before the birth date.', r: null };
    const international = diffYMD(b, t).years;
    const by = b.getUTCFullYear();
    const ty = t.getUTCFullYear();
    const traditional = ty - by + 1; // born age 1, +1 every 1 January
    const yearAge = ty - by; // "yeon nai": current year minus birth year
    return { error: '', r: { international, traditional, yearAge } };
  }, [birth, asOf]);

  return (
    <section aria-label="Korean age calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Date of birth</span>
          <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1900-01-01" max="2031-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">Age as of (today by default)</span>
          <input id="asof" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className={inputCls} min="1900-01-01" max="2031-12-31" />
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <dl>
            <Row label="International age (used in Korea since June 2023)" value={`${result.r.international}`} />
            <Row label="Traditional Korean age" value={`${result.r.traditional}`} />
            <Row label="Year age (yeon nai)" value={`${result.r.yearAge}`} />
          </dl>
        )}
      </div>
    </section>
  );
}
