# secondsalive.com roadmap

Status as of 1 Dec 2026. Goal: grow organic traffic with useful calculators, then monetize with ads once AdSense approves. Zero spend: free tools and organic methods only. PRs are opened by agents and merged by the owner only.

Baseline (Search Console, 3 months to 29 Nov 2026): 161 clicks, 29.7K impressions, 0.5% CTR, average position 14.9. About half of impressions come from "how many seconds old am I" style queries.

## Workstream 1: Calculators and on-page SEO

| Priority | Item | Status |
|---|---|---|
| 1 | Seconds, days, minutes, months calculators with query-matched titles | Done (#16, #19, #20) |
| 2 | Zodiac sign calculator (blog post already gets 1.9K impressions on "birthday zodiac" queries) | Done (#27, live) |
| 3 | Hours and weeks title/description pass | Done (#28, live) |
| 4 | Next "how many X old am I" variants, ranked by Search Console demand (candidates: age in years/week of year, Chinese zodiac year, age in dog years, generation/birth-year lookup) | Research, not started |
| 5 | Re-check titles against new Search Console data every two weeks | Ongoing (daily check wake) |

Note: at average position 15 to 20, title changes move CTR very little. Ranking depends on indexing and links.

## Workstream 2: Technical SEO

| Priority | Item | Status |
|---|---|---|
| 1 | www to apex 301, sitemap fixed and resubmitted, Search Console domain property | Done |
| 2 | Validate Fix for 3 indexing issues (alternate page with canonical, page with redirect, duplicate without user-selected canonical) | Started 30 Nov, Google takes weeks to recheck |
| 3 | Request indexing for each new page after it ships | Ongoing |
| 4 | BreadcrumbList structured data on inner pages | Done (#21) |
| 5 | Review the 4 "crawled, not indexed" blog posts (content depth, internal links) | Not started |
| 6 | Core Web Vitals and mobile check from Search Console | Not started |

## Workstream 3: AdSense readiness and monetization

Ads stay off until AdSense approves the site. No AdSense account changes without the owner.

| Priority | Item | Status |
|---|---|---|
| 1 | Privacy policy covering analytics and ads, cookie consent bar (consent denied by default) | Done (#17, #18) |
| 2 | Original-content and thin-page review before applying (tools hub explainer, longer FAQs) | Done (#26, #22) |
| 3 | ads.txt cleanup | Done (#25) |
| 4 | Ad master switch and placement plan; blog in-content slot (both off until enabled) | Done (#23, #24) |
| 5 | AdSense application | Review pending (owner reactivated it Nov 30 and confirmed it is in review); decision not independently checked |
| 6 | Certified consent platform for EEA/UK/CH ad serving after approval | Open: the current bar is custom, not Google-certified |

## Workstream 4: Content and backlinks

| Priority | Item | Status |
|---|---|---|
| 1 | Link each blog post to the matching calculator and back | Started (#16) |
| 2 | FAQ expansion on calculator pages | Started: hours done (#22); other pages next |
| 3 | New blog topics from Search Console queries that blog pages already get impressions for | Not started |
| 4 | Free backlink candidates (directories, resource pages, relevant forums). Draft only. No outreach or posting without the owner approving the exact text | Draft outreach pack with the owner |

## Rules

- Open PRs from current main, keep them independent, never merge.
- No invented facts. Verify date math and data independently before shipping.
- No spend, no external messages or public posts without the owner's approval.
- Report milestones, not every step.
