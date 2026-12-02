'use client';

import { useEffect, useMemo, useState } from 'react';
import { pregnancyFromLMP } from '../../lib/pregnancy';
import { parseISODate } from '../../lib/dates';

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

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export default function PregnancyTool() {
  const [lmp, setLmp] = useState('');
  const [asOf, setAsOf] = useState('');

  useEffect(() => {
    const n = new Date();
    setAsOf(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`);
  }, []);

  const result = useMemo(() => {
    if (!lmp || !asOf) return null;
    const l = parseISODate(lmp);
    const t = parseISODate(asOf);
    if (!l || !t) return { error: 'Enter two valid dates.' };
    const r = pregnancyFromLMP(l, t);
    if ('error' in r) return { error: r.error, r: null };
    return { error: '', r };
  }, [lmp, asOf]);

  return (
    <section aria-label="Pregnancy weeks calculator" className="max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">First day of last period</span>
          <input id="lmp" type="date" value={lmp} onChange={(e) => setLmp(e.target.value)} className={inputCls} min="2020-01-01" max="2031-12-31" />
        </label>
        <label className="block text-sm text-[var(--muted)]">
          <span className="block mb-2">As of (today by default)</span>
          <input id="asof" type="date" value={asOf} onChange={(e) => setAsOf(e.target.value)} className={inputCls} min="2020-01-01" max="2031-12-31" />
        </label>
      </div>

      <div className="mt-8" aria-live="polite">
        {result && !result.r && <p className="text-[var(--muted)]">{result.error}</p>}
        {result && result.r && (
          <div>
            <p className="font-display text-[var(--text)] text-4xl sm:text-5xl mb-2">
              {result.r.weeks} weeks, {result.r.days} {result.r.days === 1 ? 'day' : 'days'}
            </p>
            <dl className="mt-4">
              <Row label="Trimester" value={result.r.trimester} />
              <Row label="Estimated due date" value={fmt(result.r.dueDate)} />
              <Row label="Time to due date" value={result.r.daysToDue >= 0 ? `${result.r.daysToDue} days` : `${-result.r.daysToDue} days past`} />
              <Row label="Progress" value={`${result.r.progressPct}% of 40 weeks`} />
              {result.r.termStatus && <Row label="Term status" value={result.r.termStatus} />}
            </dl>
            <p className="mt-4 text-sm text-[var(--muted)]">
              Estimates only. Pregnancy is conventionally counted from the last period, about two weeks before conception, and only about 5% of babies arrive on their due date. Your provider may date the pregnancy differently, especially with an early ultrasound.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
