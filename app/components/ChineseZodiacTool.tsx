'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { chineseZodiacFor, TRAITS } from '../../lib/chinese-zodiac';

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

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export default function ChineseZodiacTool() {
  const [birth, setBirth] = useState('');

  const result = useMemo(() => {
    if (!birth) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
    if (!m) return { error: 'Enter a valid date.', z: null };
    const year = Number(m[1]); const month = Number(m[2]); const day = Number(m[3]);
    const check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return { error: 'Enter a valid date.', z: null };
    const z = chineseZodiacFor(year, month, day);
    if (!z) return { error: 'This calculator covers birth dates from 1 January 1924 to 31 December 2031.', z: null };
    return { error: '', z };
  }, [birth]);

  return (
    <section aria-label="Chinese zodiac sign calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1924-01-01" max="2031-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.z && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.z && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {result.z.element} {result.z.animal}
            </p>
            <dl className="mt-4">
              <Row label="Animal" value={result.z.animal} />
              <Row label="Element" value={result.z.element} />
              <Row label="Lunar year" value={`${result.z.lunarYear} (from ${MONTHS[result.z.cnyMonth - 1]} ${result.z.cnyDay}, ${result.z.lunarYear})`} />
              <Row label="Common traits" value={TRAITS[result.z.animal]} />
            </dl>
            <p className="mt-6 text-sm text-[var(--muted)]">
              Looking for your Western star sign instead? Use the <Link href="/zodiac-sign-calculator" className="underline">zodiac sign calculator</Link>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
