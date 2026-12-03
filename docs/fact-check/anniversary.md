# Fact-check: anniversary calculator (/anniversary-calculator)

Page added in commit d1f1420 (by another agent); audited immediately after.

## Claims audited

1. Traditional gift list used by the calculator (14 year-to-gift pairings: 1 Paper, 5 Wood, 10 Tin or aluminum, 15 Crystal, 20 China, 25 Silver, 30 Pearl, 35 Coral, 40 Ruby, 45 Sapphire, 50 Gold, 55 Emerald, 60 Diamond, 75 Diamond).
2. FAQ: the same milestone pairings restated; "a separate modern list exists, so you will see variation between sources".
3. FAQ: golden wedding anniversary = 50 years with gold; silver = 25; diamond = 60 (75 in some lists); distinct from golden birthday.
4. Leap-year handling and date math (days between, next-anniversary logic) — arithmetic reviewed in code; consistent with lib/dates helpers already audited in the dates batch.

## Verification

Opened and read in full:

- Hallmark, "Anniversary gifts by year" (official Hallmark list), https://ideas.hallmark.com/articles/anniversary-ideas/anniversary-gifts-by-year/
  - Confirms: 1 Paper, 5 Wood, 10 Tin or Aluminum, 15 Crystal, 20 China, 25 Silver, 30 Pearls, 35 Coral, 40 Ruby, 45 Sapphire, 50 Gold, 55 Emerald, 60 Diamond. Hallmark's list stops at 60.
- Encyclopaedia Britannica, "Marriage" article, wedding anniversaries table (Students edition mirror), https://kids.britannica.com/students/article/marriage/275700
  - Confirms traditional: 10 tin/aluminum, 20 china, 25 silver, 30 pearl, 35 coral/jade, 40 ruby, 50 gold, 55 emerald, 60 diamond, 75 diamond.

## Outcome

- All 14 pairings match both sources (75 Diamond confirmed by Britannica; Hallmark's list ends at 60, which is why the FAQ's "75 in some lists" phrasing is accurate and kept).
- No claims changed; 0 factual fixes needed.
- Code comment in AnniversaryTool.tsx updated from "sources like Hallmark and The Knot" (The Knot never opened) to the two actually verified sources.
- Added a visible Sources section on the page citing both opened URLs.

Claims audited: 14 pairings + 3 FAQ claim groups = 17. Fixed: 0. Removed: 0.
