# Ad placement plan (AdSense is off)

The site does not load the AdSense script or render manual slots. Cloudflare
variables cannot enable ads. Leave `public/ads.txt` in place for verification.
After approval, a separate code release must add consent- and route-aware
loading and check the account's Auto ads settings before enabling ads.

Rules
- Only on pages with real content: calculator result areas and blog posts.
- Never on /about, /contact, /privacy-policy, /terms-of-service, /tools, /embed, 404, or above the fold.
- Max one ad per ~600 words and no more than 2 per page. Always labelled "Advertisement".
- Every slot reserves its height (`minHeight`) so the page does not shift (CLS).
- When ads are enabled in a future release, load ads only after applicable consent.
- Placement: after the results block on calculators, and after the main content on blog posts.
