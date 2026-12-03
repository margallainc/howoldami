# Fact check: dates (leap year, business days, holidays, week/day of year)

Pages: /leap-year-calculator, /business-days-calculator, /week-of-year-calculator, /day-of-year-calculator, lib/dates.ts, lib/holidays.ts. Audited 2 Dec 2026.

Sources opened: timeanddate.com leap years, iso.org ISO 8601 page, OPM federal holidays (5 U.S.C. 6103), canada.ca CRA public holidays, GOV.UK bank holidays.

| Claim | Source | Status |
|---|---|---|
| Leap rule: /4 except /100 unless /400; 2000 yes, 1900/2100 no | timeanddate | Verified |
| 2026 not a leap year; next leap day 29 Feb 2028 | timeanddate | Verified |
| Tropical year about 365.2422 days | timeanddate: 365.242189 | Verified |
| ISO 8601 weeks Monday-Sunday; week 1 = week with first Thursday = contains Jan 4 | ISO 8601 (iso.org) | Verified |
| Jan 1, 2027 is a Friday in week 53 of ISO 2026; 2026 has 53 ISO weeks | Hand-checked (Jan 1 2026 is a Thursday -> 53-week year) | Verified |
| Day numbers: Feb 1 = 32, Jul 1 = 182, Dec 31 = 365; July 2 noon midpoint | Hand-checked arithmetic | Verified |
| US federal holidays (11) + Sat->Fri/Sun->Mon observed | OPM page | Verified |
| Canada list (10 holidays) = Canada Labour Code federal statutory set | canada.ca page (CRA adds Easter Monday etc., which are not Code statutory days; lib label "federal statutory" correct) | Verified; spot-checked Victoria Day May 18 2026 and Good Friday Apr 3 2026 against CRA |
| England & Wales rules + one-off moves (2020-05-08 VE Day, 2022-06-02/03 Jubilee, 2022-09-19 funeral, 2023-05-08 coronation) | GOV.UK bank holidays | Verified; 2027 dates spot-checked (Good Friday 26 Mar 2027, substitute Christmas days) |
| Easter via Meeus/Jones/Butcher algorithm | Standard algorithm, 2026 (Apr 5) and 2027 (Mar 28) spot-checked | Verified |

Result: 10 claim groups, all verified, none fixed. All four calculator pages gained Sources sections.
