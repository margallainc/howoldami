'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'sa-consent';

type Choice = 'granted' | 'denied';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function apply(choice: Choice) {
  try {
    window.localStorage.setItem(KEY, choice);
  } catch {}
  window.gtag?.('consent', 'update', {
    analytics_storage: choice,
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
}

/**
 * Small bar at the bottom of the page. Analytics and ad cookies stay off (Google consent mode,
 * set to denied in the page head) until the visitor accepts. The choice is kept in localStorage.
 * The footer "Cookie settings" button reopens it.
 */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
    const reopen = () => setOpen(true);
    window.addEventListener('sa-open-consent', reopen);
    return () => window.removeEventListener('sa-open-consent', reopen);
  }, []);

  if (!open) return null;

  const choose = (c: Choice) => {
    apply(c);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-[var(--border)] bg-[var(--bg)]/95 backdrop-blur-md"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center gap-3 text-xs text-[var(--muted)]">
        <p className="flex-1 leading-relaxed">
          We use cookies for anonymous traffic stats (Google Analytics) and ads. They stay off unless you accept.{' '}
          <Link href="/privacy-policy" className="underline hover:text-[var(--text)]">Privacy</Link>
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose('denied')}
            className="px-4 py-2 border border-[var(--border)] text-[var(--text)] hover:bg-[var(--surface)] transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="px-4 py-2 border border-[var(--text)] text-[var(--text)] hover:bg-[var(--surface)] transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
