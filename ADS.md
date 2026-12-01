# Ad placement plan (ads are OFF until AdSense approves the site)

Switch on, after approval only: set `NEXT_PUBLIC_ADS_ENABLED=true` plus the slot env vars
`NEXT_PUBLIC_ADSENSE_SLOT_RESULTS` and `NEXT_PUBLIC_ADSENSE_SLOT_INCONTENT` in Cloudflare.
With the flag unset, `AdUnit` renders nothing and takes no space.

Rules
- Only on pages with real content: calculator result areas and blog posts.
- Never on /about, /contact, /privacy-policy, /terms-of-service, /tools, /embed, 404, or above the fold.
- Max one ad per ~600 words and no more than 2 per page. Always labelled "Advertisement".
- Every slot reserves its height (`minHeight`) so the page does not shift (CLS).
- Ads load only after consent (consent mode defaults ad_storage to denied).
- Placement: after the results block on calculators, and after the main content on blog posts.
