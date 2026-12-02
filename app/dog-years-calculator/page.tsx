import type { Metadata } from 'next';
import Link from 'next/link';
import DogYearsTool from '../components/DogYearsTool';
import RelatedTools from '../components/RelatedTools';

export const metadata: Metadata = {
  title: 'Dog Years to Human Years Calculator (Accurate, by Size)',
  description:
    'How old is your dog in human years? Size-adjusted conversion for small, medium and large dogs, not the multiply-by-7 myth, with life stage from puppy to geriatric.',
  alternates: { canonical: '/dog-years-calculator' },
  openGraph: {
    title: 'Dog Years to Human Years Calculator (Accurate, by Size)',
    description: 'Convert your dog\u2019s age to human years with size-adjusted charts, plus life stage.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
};

const faqs = [
  {
    q: 'Is one dog year really seven human years?',
    a: 'No. Dogs mature far faster early on: the first year is about 15 human years and the second about 24. After that, each year adds roughly 4 to 5 human years for small dogs and more for large breeds. The multiply-by-7 rule overestimates young dogs and underestimates old ones.',
  },
  {
    q: 'Why does size matter for dog years?',
    a: 'Larger dogs age faster after maturity. A 10-year-old small dog is about 56 in human years, while a 10-year-old large dog is about 66. Medium dogs fall between the two charts.',
  },
  {
    q: 'When is a dog considered senior?',
    a: 'Veterinarians generally call a dog senior in the last quarter of its expected lifespan for its size: roughly age 7 for large breeds, 8 to 9 for medium breeds, and 10 to 11 for small breeds.',
  },
  {
    q: 'How accurate is this calculator?',
    a: 'It is an estimate based on widely used veterinary charts, the same ones in our dog years to human years chart. Individual dogs vary with breed, genetics and health, so treat the result as approximate.',
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'WebApplication',
        name: 'Dog Years to Human Years Calculator', url: 'https://secondsalive.com/dog-years-calculator',
        applicationCategory: 'UtilityApplication', operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }) }} />

      <section className="mb-12 pt-4">
        <p className="text-[var(--muted)] text-xs tracking-[0.35em] uppercase mb-6">Dog years calculator</p>
        <h1 className="font-display text-[var(--text)] leading-[1.05] mb-5" style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}>
          How Old Is My Dog in Human Years?
        </h1>
        <p className="text-[var(--muted)] text-base sm:text-lg max-w-2xl leading-relaxed">
          Enter your dog&apos;s age and size for a human-year equivalent and life stage. The conversion uses size-adjusted charts, not the multiply-by-7 myth.
        </p>
      </section>

      <DogYearsTool />

      <section className="mt-16 max-w-2xl space-y-5 text-[var(--muted)] leading-relaxed">
        <h2 className="font-display text-[var(--text)] text-2xl">How the conversion works</h2>
        <p>A dog&apos;s first year is about 15 human years and the second about 24. From age three the charts diverge by size: small dogs add roughly 4 human years per year, large dogs add more and reach senior status sooner. For ages between the chart points the calculator interpolates, and medium dogs get the midpoint of the small and large charts.</p>
        <p>For the full charts, breed-size life expectancies and the research behind the formula, read the <Link href="/blog/dog-years-to-human-years" className="underline">dog years to human years chart</Link>. For your own age in unusual units, try the <Link href="/" className="underline">exact age calculator</Link>.</p>
      </section>

      <section className="mt-16 max-w-2xl">
        <p className="text-[var(--muted)] text-xs tracking-[0.3em] uppercase mb-6">Questions</p>
        <div className="divide-y divide-[var(--border)]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="py-4 cursor-pointer text-[var(--text)] text-sm font-medium hover:text-[var(--gold)] list-none">{f.q}</summary>
              <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedTools current="/dog-years-calculator" />
    </>
  );
}
