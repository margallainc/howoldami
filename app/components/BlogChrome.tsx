'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { POSTS, formatDate } from '../../lib/blog';
import { TOOLS } from './RelatedTools';
import AdUnit from './AdUnit';
import { SITE } from '../../lib/site';

const NOTICE_LABEL = {
  medical: 'Health information notice',
  entertainment: 'Entertainment notice',
  estimate: 'About these numbers',
} as const;

/**
 * Wraps every blog post with a byline and dates, a content notice where one applies,
 * a sources list, and related reading. The blog index (/blog) is left untouched.
 */
export default function BlogChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? '';
  const slug = pathname.replace(/^\/blog\/?/, '').replace(/\/$/, '');
  const post = POSTS[slug];
  if (!post) return <>{children}</>;

  return (
    <div className="max-w-3xl mx-auto">
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
        By the Seconds Alive team at Townframe. Published{' '}
        <time dateTime={post.published}>{formatDate(post.published)}</time>. Updated{' '}
        <time dateTime={post.updated}>{formatDate(post.updated)}</time>.
      </p>

      {post.notice && (
        <aside
          role="note"
          className="mb-8 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 px-4 py-3 text-sm text-slate-600 dark:text-slate-300"
        >
          <strong className="text-slate-900 dark:text-white">{NOTICE_LABEL[post.notice.kind]}.</strong>{' '}
          {post.notice.text}
        </aside>
      )}

      {children}

      {/* Off until NEXT_PUBLIC_ADS_ENABLED=true and a slot id is set. Reserves height to avoid CLS. */}
      <AdUnit slot={SITE.adSlots.inContent} minHeight={280} />

      <footer className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-400">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">Sources and further reading</h2>
        <ul className="list-disc pl-5 space-y-1.5">
          {post.refs.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
          Spotted a mistake? <Link href="/contact" className="underline">Tell us</Link> and we will check and correct it.
        </p>

        {post.tool && (
          <p className="mt-8">
            Try the tool: <Link href={post.tool.href} className="underline">{post.tool.label}</Link>
          </p>
        )}

        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mt-8 mb-3">Keep reading</h2>
        <ul className="space-y-1.5">
          {post.related.map((s) => (
            <li key={s}>
              <Link href={`/blog/${s}`} className="underline">{POSTS[s].title}</Link>
            </li>
          ))}
        </ul>

        <h2 className="text-lg font-semibold text-slate-900 dark:text-white mt-8 mb-3">Calculators</h2>
        <ul className="space-y-1.5">
          {TOOLS.filter((t) => t.href !== post.tool?.href).slice(0, 5).map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="underline">{t.label}</Link>
              <span className="text-slate-500 dark:text-slate-400">: {t.note}</span>
            </li>
          ))}
        </ul>
      </footer>
    </div>
  );
}
