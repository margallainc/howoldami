# Fact-check: home page, about page, age-milestone, conception, retirement countdown, site config

## Home page (app/page.tsx)

- 30y ~ 10,957 days; 25y ~ 9,131 days. Recomputed: correct.
- 70 bpm -> 30y ~ 1.1 billion heartbeats: 70 x 525,960 x 30 = 1,104,516,000. Correct.
- "WHO life expectancy data for 30+ countries": lib/data.ts countryLifeExpectancies has 31 countries + global. Correct; values audited in the life-expectancy batch (bb3f38f).
- Privacy claims (browser-only): match the code.

## About page (app/about/page.tsx) and lib/site.ts

- Operator facts (Townframe, Calgary, info@townframe.ca) are owner-confirmed per lib/site.ts comments; not independently verifiable, taken as the owner's own statements.
- 70 bpm = 1.167 beats/s. Correct arithmetic.
- 16 breaths/min within the standard 12-20 adult resting range. Consistent with medical references.
- FIXED: "8 hours is the standard recommendation for adults" overstated it. CDC (opened: cdc.gov/sleep/about) recommends 7 or more hours for adults 18-60 (7-9 for 61-64, 7-8 for 65+). Reworded to "8 hours sits inside the CDC's adult recommendation of 7 or more hours per night".
- WHO global default 73 years: WHO 73.3 (2023). Correct.

## age-milestone-calculator

- 10,000 days ~ 27y 5m; 14 Mar 1995 + 10,000 d = Saturday 30 July 2022. Recomputed: exact match.
- Billion-second example (Friday 20 Nov 2026) verified in the billion-seconds batch.
- 15,000 days ~ early 40s (41.1y); 20,000 ~ mid 50s (54.8y); 1,000 weeks ~ 19y (19.2); 4,000 weeks ~ 77y (76.6). All verified.
- 19-milestone count verified against lib/milestones.ts.

## conception-calculator

- 280-day rule, ovulation ~day 14, due date minus 266 days, "40 weeks vs ~38 weeks" explanation: standard obstetric convention, consistent with ACOG sources opened in the pregnancy batch (c55f849). Hedged wording on accuracy and paternity kept.

## retirement-countdown-calculator

- Worked example: born 14 Mar 1995, retiring at 65 -> Sunday 14 Mar 2060; from 30 Nov 2026 = 12,158 days = 1,736 weeks 6 days. Recomputed: exact match.
- US Social Security full retirement age 66 for 1943-1954, rising 2 months/year to 66y10m for 1959, 67 for 1960+: verified against the opened SSA NRA table (ssa.gov/oact/progdata/nra.html).
- UK State Pension age set in law and reviewed: gov.uk/state-pension-age opened, on-topic.
- Canada OAS for 65+: canada.ca OAS page opened, on-topic.

Fixed: 1 (About sleep claim). Everything else verified; 0 removed.
