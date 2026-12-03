# Fact-check: blog post "How to Calculate Your Exact Age" (/blog/how-to-calculate-your-exact-age)

## Claims audited

- Age-by-unit table (1, 5, 10, 18, 21, 25, 30, 40, 50, 60, 70, 80, 100 years in days/hours/seconds at 365.25 d/yr): every row recomputed; all 13 rows consistent and correct. The footnote disclosing the 365.25-day average is accurate.
- Intro figures: 30y ~ 10,950 days (table 10,957.5, "approximately" holds), 50y ~ 18,263 days (18,262.5, correct).
- Worked example: born Dec 10 1994, today Mar 15 2025 = 30 years, 3 months, 5 days. Recomputed: correct.
- Billion seconds = 11,574 days = ~31 years 8 months. Recomputed: correct (1e9/86400 = 11,574.07 days = 31.69 years).
- 10,000 days at about age 27. Correct (27.38 years).
- 2024 leap year, 2025 not. Correct per timeanddate leap year rules (opened in dates batch).
- Feb 29 edge-case handling and calendar-millisecond method: consistent with lib/dates code already audited.
- Refs: timeanddate leap years (opened), Britannica Gregorian calendar (opened this batch, resolves).

## Fixes

- JSON-LD FAQ said a 30-year-old is "approximately 262,800 hours old" and the visible FAQ said "262,968"; the post's own table says 262,980 (30 x 365.25 x 24). Aligned both FAQs to 262,980.
- Softened "over 350,000 hours of consciousness" (a 40-year-old is awake for roughly 2/3 of their hours) to "has been alive for over 350,000 hours".

Fixed: 3. Removed: 0. Sources: 2 (both opened).
