# Fact-check: billion-seconds, half-birthday, golden-birthday pages

## /billion-seconds-old

All claims are arithmetic; every one recomputed:
- 1,000,000,000 s = 11,574.074 days = 11,574 whole days + 6,400 s = 1 h 46 min 40 s. Correct.
- 11,574.074 / 365.2425 = 31.689 years ~ "31.69 years", "about 31 years and 8 months", "a bit under 31 years and 9 months". Correct.
- Worked examples verified by date arithmetic: 14 Mar 1995 + 11,574 days = Friday 20 Nov 2026 (weekday checked); 1 Jan 2000 + 11,574 days = 9 Sep 2031. Correct.
- Birth-year table logic (1 Jan / 31 Dec + 11,574 days) checked in code.
- "19 milestones" in the age milestone calculator: lib/milestones.ts MILESTONES has exactly 19 entries. Correct.
- "Nothing is sent anywhere": the page is client-side only (TodayMilestones uses device date). Consistent with code.

## /half-birthday-calculator

- 14 Mar -> 14 Sep; 31 Aug -> 28/29 Feb; 31 Oct -> 30 Apr. Calendar arithmetic verified; the tool uses addMonthsClamped from lib/dates (clamp-to-last-day behavior audited in the dates batch). All FAQ statements match the code behavior.

## /golden-birthday-calculator

- Definitions (golden = age matches birth date; champagne birthday as a synonym; happens exactly once; Feb 29 edge case) are cultural/pop-culture definitions. No authoritative reference work covers the term; the page already hedges it as "a modern tradition rather than an ancient one". Kept hedged wording; no junk-source citations added. Arithmetic in the tool verified.

## Outcome

Fixed: 0. Removed: 0. ~15 claim groups audited, all verified by recomputation or code review. No external sources needed beyond those already opened for the dates batch (leap-year behavior).
