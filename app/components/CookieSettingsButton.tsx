'use client';

export default function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('sa-open-consent'))}
      className="hover:text-[var(--text)] transition-colors"
    >
      Cookie settings
    </button>
  );
}
