import type { Metadata } from 'next';
import Link from 'next/link';
import CopySnippet from '../components/CopySnippet';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Free Age Milestone Widget for Your Site',
  description:
    'Add a free age milestone calculator to your website or blog with one line of code. Visitors enter a birth date and see when they reach 10,000 days, 1 billion seconds and more.',
  alternates: { canonical: '/embed' },
  robots: { index: false },
};

const SNIPPET = `<iframe src="https://secondsalive.com/embed/milestone.html" title="Age milestone calculator" width="100%" height="620" style="border:1px solid #ddd;max-width:480px" loading="lazy"></iframe>
<p style="font-size:12px">Calculator by <a href="https://secondsalive.com/age-milestone-calculator">Seconds Alive</a></p>`;

export default function EmbedPage() {
  return (
    <>
      <section className="mb-12 pt-4">
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          Free Age Milestone Widget for Your Site
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Add the age milestone calculator to your own page. Visitors enter a birth date and see the date they reach 10,000 days, one billion seconds, 4,000 weeks and 16 other milestones. It is free, has no ads, no tracking and no sign-up.
        </p>
      </section>

      <section className="max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Copy and Paste</h2>
        <p>Paste this where you want the calculator to appear. It works in any page editor that accepts HTML, including WordPress (Custom HTML block), Squarespace, Wix and Webflow embeds. Please keep the small credit link under the widget.</p>
        <CopySnippet code={SNIPPET} />
      </section>

      <section className="mt-12 max-w-2xl">
        <h2 className="font-display text-[var(--text)] text-2xl mb-4">Preview</h2>
        <iframe
          src="/embed/milestone.html"
          title="Age milestone calculator preview"
          width="100%"
          height="620"
          loading="lazy"
          style={{ border: '1px solid var(--border)', maxWidth: 480 }}
        />
      </section>

      <section className="mt-12 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">Good to Know</h2>
        <p>The widget runs entirely in the visitor&apos;s browser: the birth date is never sent to us or anyone else. It adapts to light and dark mode. Use it on classroom, parenting, birthday, genealogy or life-stats pages. If you want a different size or colour, tell us through the <Link href="/contact" className="underline hover:text-[var(--gold)]">contact page</Link>.</p>
        <p>Prefer a plain link? Point to the <Link href="/age-milestone-calculator" className="underline hover:text-[var(--gold)]">age milestone calculator</Link>.</p>
      </section>

      <RelatedTools current="/embed" />
    </>
  );
}
