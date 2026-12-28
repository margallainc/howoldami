import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Seconds Alive uses Google Analytics, stores your cookie choice and handles the dates you enter.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-2">
        Privacy Policy
      </h1>
      <p className="text-sm text-slate-400 dark:text-slate-500 mb-10">
        Last updated: December 28, 2026
      </p>

      <div className="prose prose-slate dark:prose-invert max-w-none space-y-8 text-slate-600 dark:text-slate-400">
        {/* Introduction */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Introduction
          </h2>
          <p>
            How Old Am I? (&quot;we,&quot; &quot;our,&quot; or &quot;the Site&quot;) respects your
            privacy and is committed to protecting any information that may be collected while you
            use our website at secondsalive.com. This Privacy Policy explains what data we collect, how
            we use it, and your choices regarding that data.
          </p>
        </section>

        {/* Information We Collect */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Information We Collect
          </h2>

          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Personal Information
          </h3>
          <p>
            The calculator uses the birth date you type into its fields to work out your results in
            your browser. It does not put that date in the page address or send the field value to
            our servers or Google Analytics when calculating your results.
          </p>
          <p>
            When you copy your results or download an image, the calculator does that in your
            browser. If you choose Post on X, the link opens X with your calculated age and other
            stats in the draft text, but does not include the birth date you entered.
          </p>

          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Automatically Collected Information
          </h3>
          <p>
            Our hosting provider, Cloudflare, processes requests to deliver and protect the Site.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Google Analytics and Your Choices
          </h2>
          <p>
            We use Google Analytics 4 to understand how people use the Site. Before you choose,
            or if you decline, Google Analytics still receives limited measurements without using
            analytics cookies. These can include the page address and title, your browser language,
            and basic device information. The page address can include query parameters. If you
            accept, Google Analytics can set cookies to distinguish browsers and visits.
          </p>
          <p>
            Your choice and your light or dark theme preference are saved in this browser&apos;s local
            storage. Use Cookie settings in the footer to change your choice. Declining doesn&apos;t
            delete analytics cookies set earlier. To remove those cookies and reset your choice,
            clear this Site&apos;s data in your browser.
          </p>
          <p>
            Learn more about{' '}
            <a href="https://developers.google.com/tag-platform/security/concepts/consent-mode" className="underline">
              Google&apos;s consent settings
            </a>{' '}
            and{' '}
            <a href="https://policies.google.com/technologies/partner-sites" className="underline">
              how Google uses information from sites that use its services
            </a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Advertising
          </h2>
          <p>Google AdSense is currently disabled on this Site.</p>
        </section>

        {/* Children's Privacy */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Children&apos;s Privacy
          </h2>
          <p>
            Our Site is not directed to children under the age of 13. We do not knowingly collect
            personal information from children under 13. If you are a parent or guardian and believe
            that your child has provided personal information to us, please contact us so that we
            can take appropriate action.
          </p>
        </section>

        {/* Your Rights */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Your Rights
          </h2>
          <p>Depending on your location, you may have certain rights regarding your data, including:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>The right to access data collected about you</li>
            <li>The right to request deletion of your data</li>
            <li>The right to opt out of data collection and personalized advertising</li>
            <li>The right to data portability</li>
          </ul>
          <p>
            To exercise any of these rights, please contact us using the information provided below.
          </p>
        </section>

        {/* Changes */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Changes to This Privacy Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. Any changes will be posted on this
            page with a revised &quot;Last updated&quot; date. We encourage you to review this page
            periodically to stay informed about how we protect your information.
          </p>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Contact Us
          </h2>
          <p>
            If you have any questions about this Privacy Policy or our data practices, please
            contact us at:
          </p>
          <p>
            <strong>Email:</strong>{' '}
            <a
              href="mailto:info@townframe.ca"
              className="text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 underline"
            >
              info@townframe.ca
            </a>{' '}
            (or use the <a href="/contact" className="underline">contact page</a>)
          </p>
        </section>
      </div>
    </div>
  );
}
