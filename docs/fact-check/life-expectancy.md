# Fact check: life expectancy and retirement pages

Pages: /life-expectancy-calculator, lib/data.ts (countryLifeExpectancies), /blog/life-expectancy-by-country, /retirement-countdown-calculator. Audited 2 Dec 2026.

| Claim | Source | Status |
|---|---|---|
| 31 countries' life expectancy at birth, both sexes, 2023 (lib/data.ts) | WHO GHO API, WHOSIS_000001, Dim1 SEX_BTSX, TimeDim 2023: every value matches | Verified |
| World average 73.3 | WHO GHO GLOBAL 2023: 73.3 [70.7-75.8] | Verified |
| 35-country ranking table (blog) values | WHO GHO 2023, all 185 countries fetched | Values verified; ranks recomputed (ties share a rank). Fixed ranks for France 13 (was 14), Singapore/Luxembourg/South Korea 3 (were 3/4/5), others unchanged except tie handling |
| Japan more than 30 years above lowest countries | WHO 2023: Japan 83.9, Central African Republic 52.7 | Verified, reworded |
| US 47th of 185 | WHO 2023 recomputed | Verified |
| US fell in 2020 and 2021, lowest since 1996 | CDC NCHS press release 22 Dec 2022 | Verified; "recovered in later years" removed (no source opened) |
| Japan: diet, universal coverage since 1961, obesity 4.3% vs 36%, ikigai, hara hachi bu | No source opened | Removed |
| Blue Zones (five regions, Okinawa/Sardinia/Nicoya/Ikaria/Loma Linda details, ikigai, plan de vida) | No source opened; Blue Zones claims are contested | Removed |
| Harvard study: relationships at 50 predicted health at 80 better than cholesterol | Harvard Gazette 2017 snippet supports satisfaction at 50 predicting health at 80; cholesterol comparison not confirmed | Fixed: cholesterol comparison removed |
| Loneliness as damaging as 15 cigarettes a day; purpose adds 7 years | No source opened | Removed |
| Genes 20-30% of longevity variance, twins separated at birth | PubMed abstract of Ruby 2018: estimates 15-30%; Ruby finds under 10% (about 7%) | Fixed |
| Five factors "explain most of the variation"; healthcare "single most powerful lever"; air pollution 7 million deaths; US 27th in life expectancy; GDP flattening | No source opened | Removed |
| US causes: obesity 36%, gun violence, opioids, walkability, inequality | NAP 2013 report is cited only for its overall statement (wealthy but far from healthiest) | Removed specific causes |
| Women outlive men by 4 to 7 years; reasons | WHO GHO GLOBAL 2023: female 76.1, male 70.6 (5.5 years) | Fixed |
| Diet could add roughly 10 years | PLOS Med (Fadnes 2022): up to 13.0 years (UI 9.4-14.3) for US men aged 20 | Fixed |
| Table notes (income groups, "below most high-income peers") | No source opened | Removed |
| "30+ countries" | Table has 30 countries plus world average | Fixed to 30 |
| Retirement: SSA full retirement age 66 (1943-54) to 67 (1960+) | SSA nra.html table | Verified |
| Retirement: worked example (14 Mar 2060 is a Sunday, 12,158 days from 30 Nov 2026) | Recomputed with Python | Verified |
| UK State Pension age set by law, check gov.uk; Canada OAS aged 65+ | gov.uk checker page; canada.ca OAS page | Verified |

Health note and sources added to /life-expectancy-calculator and the blog post.
