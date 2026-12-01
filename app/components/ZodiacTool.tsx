'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { isCusp, zodiacFor } from '../../lib/zodiac';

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

export default function ZodiacTool() {
  const [birth, setBirth] = useState('');

  const result = useMemo(() => {
    if (!birth) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth);
    if (!m) return { error: 'Enter a valid date.', z: null, cusp: false };
    const year = Number(m[1]);
    const month = Number(m[2]);
    const day = Number(m[3]);
    const check = new Date(Date.UTC(year, month - 1, day));
    if (year < 1800 || year > 2200 || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
      return { error: 'Enter a valid date between 1800 and 2200.', z: null, cusp: false };
    }
    return { error: '', z: zodiacFor(month, day), cusp: isCusp(month, day) };
  }, [birth]);

  return (
    <section aria-label="Zodiac sign calculator" className="max-w-2xl">
      <label className="block text-sm text-[var(--muted)] max-w-sm">
        <span className="block mb-2">Date of birth</span>
        <input id="birth" type="date" value={birth} onChange={(e) => setBirth(e.target.value)} className={inputCls} min="1800-01-01" max="2200-12-31" />
      </label>

      <div className="mt-8" aria-live="polite">
        {result && !result.z && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.z && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              <span aria-hidden="true">{result.z.symbol}</span> {result.z.sign}
            </p>
            <dl className="mt-4">
              <Row label="Sign dates" value={result.z.dates} />
              <Row label="Element" value={result.z.element} />
              <Row label="Ruling planet" value={result.z.ruler} />
              <Row label="Common traits" value={result.z.traits} />
            </dl>
            {result.cusp && (
              <p className="mt-4 text-sm text-[var(--muted)]">
                This date is the first or last day of {result.z.sign}. The Sun changes sign on a slightly different date and time each year, so people born on a boundary day can fall in the neighbouring sign. For a precise answer, check an ephemeris for your birth year and time.
              </p>
            )}
            <p className="mt-6 text-sm text-[var(--muted)]">
              Read more about {result.z.sign} in the <Link href="/blog/zodiac-sign-by-birthday" className="underline">zodiac sign by birthday guide</Link>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
