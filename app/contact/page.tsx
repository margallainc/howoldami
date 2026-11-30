import type { Metadata } from 'next';
import { SITE } from '../../lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Seconds Alive with questions, corrections, or privacy requests about the age calculators and guides.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-8">
        Contact
      </h1>
      <div className="prose prose-slate dark:prose-invert max-w-none space-y-6 text-slate-600 dark:text-slate-400">
        <p className="text-lg">
          Questions, corrections, or feedback about a calculator or article? Send an email and a
          real person will read it.
        </p>
        <p>
          <strong>Email:</strong>{' '}
          <a
            href={`mailto:${SITE.contactEmail}`}
            className="text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 underline"
          >
            {SITE.contactEmail}
          </a>
        </p>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8">
          What to include
        </h2>
        <ul className="list-disc pl-6 space-y-1">
          <li>The page address (URL) you are writing about.</li>
          <li>For a calculation problem: the date you entered and the result you expected.</li>
          <li>For a privacy request: say so in the subject line.</li>
        </ul>
        <p>
          We aim to reply within a few business days. We do not give medical advice, and the
          calculators are estimates for general interest.
        </p>
        <p>
          See also the <a href="/about" className="underline">About page</a>,{' '}
          <a href="/privacy-policy" className="underline">Privacy Policy</a> and{' '}
          <a href="/terms-of-service" className="underline">Terms of Service</a>.
        </p>
      </div>
    </div>
  );
}
