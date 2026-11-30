/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // age-in-days duplicated days-old-calculator; consolidate to one page.
    return [{ source: '/age-in-days', destination: '/days-old-calculator', permanent: true }];
  },
};

export default nextConfig;
