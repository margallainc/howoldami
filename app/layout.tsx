import type { Metadata } from 'next';
import { DM_Serif_Display, DM_Sans } from 'next/font/google';
import './globals.css';
import DarkModeToggle from './components/DarkModeToggle';
import Link from 'next/link';
import Script from 'next/script';
import BreadcrumbSchema from './components/BreadcrumbSchema';
import SiteAd from './components/SiteAd';
import ConsentBanner from './components/ConsentBanner';
import CookieSettingsButton from './components/CookieSettingsButton';

const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://secondsalive.com'),
  title: {
    default: 'Seconds Alive — How Old Am I? Exact Age Calculator',
    template: '%s | Seconds Alive',
  },
  description:
    'Find out exactly how old you are in years, months, days, hours, minutes and seconds. See your life stats: heartbeats, breaths, and more — all counting live.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Seconds Alive',
    title: 'Seconds Alive — How Old Am I? Exact Age Calculator',
    description:
      'Find out exactly how old you are in years, months, days, hours, minutes and seconds. See your life stats: heartbeats, breaths, and more — all counting live.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Seconds Alive — How Old Am I? Exact Age Calculator',
    description:
      'Find out exactly how old you are in years, months, days, hours, minutes and seconds. See your life stats counting live.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${dmSans.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0d0d0d" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f9f6f1" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              (function() {
                var v = 'denied';
                try { if (localStorage.getItem('sa-consent') === 'granted') v = 'granted'; } catch(e) {}
                gtag('consent', 'default', {
                  analytics_storage: v,
                  ad_storage: v,
                  ad_user_data: v,
                  ad_personalization: v
                });
              })();
            `,
          }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3426561171885671"
          crossOrigin="anonymous"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'light') {
                    document.documentElement.classList.remove('dark');
                  } else {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen transition-colors duration-300">
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-BY5MGZ569J" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">
          {`gtag('js', new Date());
gtag('config', 'G-BY5MGZ569J');`}
        </Script>
        {/* ── Navigation ── */}
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between">
            {/* Wordmark */}
            <Link
              href="/"
              className="text-[var(--text)] text-xs sm:text-sm font-medium tracking-[0.1em] sm:tracking-[0.15em] whitespace-nowrap shrink-0 uppercase hover:text-[var(--gold)] transition-colors duration-200"
            >
              Seconds Alive
            </Link>

            {/* Nav links */}
            <nav className="flex items-center gap-3 sm:gap-8" aria-label="Main">
              <Link
                href="/blog"
                className="text-[11px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="text-[11px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-[11px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-[var(--muted)] hover:text-[var(--text)] transition-colors duration-200"
              >
                Contact
              </Link>
              <DarkModeToggle />
            </nav>
          </div>
        </header>

        {/* ── Main content ── */}
        <main className="max-w-5xl mx-auto px-6 sm:px-8 py-12 sm:py-16">
          <BreadcrumbSchema />
          {children}
          <SiteAd />
        </main>

        {/* ── Footer ── */}
        <footer className="border-t border-[var(--border)] mt-24">
          <div className="max-w-5xl mx-auto px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[var(--muted)] text-xs tracking-wide">
            <span>© {new Date().getFullYear()} Seconds Alive. Your birthdate is calculated in your browser and never sent to us. Analytics and ad cookies are off unless you accept; see Privacy.</span>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link href="/tools" className="hover:text-[var(--text)] transition-colors">All tools</Link>
              <Link href="/blog" className="hover:text-[var(--text)] transition-colors">Blog</Link>
              <Link href="/about" className="hover:text-[var(--text)] transition-colors">About</Link>
              <Link href="/contact" className="hover:text-[var(--text)] transition-colors">Contact</Link>
              <Link href="/privacy-policy" className="hover:text-[var(--text)] transition-colors">Privacy</Link>
              <Link href="/terms-of-service" className="hover:text-[var(--text)] transition-colors">Terms</Link>
              <CookieSettingsButton />
            </div>
          </div>
        </footer>
        <ConsentBanner />
      </body>
    </html>
  );
}
