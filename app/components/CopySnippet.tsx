'use client';

import { useState } from 'react';

export default function CopySnippet({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div>
      <pre className="overflow-x-auto bg-[var(--surface)] border border-[var(--border)] p-4 text-xs text-[var(--text)] whitespace-pre-wrap break-all">{code}</pre>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          });
        }}
        className="mt-3 px-4 py-2 text-sm border border-[var(--border)] text-[var(--text)] hover:border-[var(--gold)]"
      >
        {copied ? 'Copied' : 'Copy code'}
      </button>
    </div>
  );
}
