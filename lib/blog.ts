export type Ref = { label: string; url: string };

export type PostMeta = {
  title: string;
  published: string; // ISO date, first commit of the post in this repo
  updated: string; // ISO date
  notice?: { kind: 'medical' | 'entertainment' | 'estimate'; text: string };
  refs: Ref[];
  related: string[]; // slugs
  tool?: { href: string; label: string };
};

const MEDICAL =
  'This article is general information, not medical advice. It cannot replace a conversation with your doctor, midwife or another qualified health professional about your own situation.';

export const POSTS: Record<string, PostMeta> = {
  'how-many-weeks-pregnant-am-i': {
    title: 'How Many Weeks Pregnant Am I?',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'medical',
      text:
        MEDICAL +
        ' Due dates and gestational age are confirmed by your care provider, usually with an ultrasound. Contact them or local emergency services for any urgent symptom.',
    },
    refs: [
      { label: 'ACOG: How Your Fetus Grows During Pregnancy', url: 'https://www.acog.org/womens-health/faqs/how-your-fetus-grows-during-pregnancy' },
      { label: 'ACOG Committee Opinion 579: Definition of Term Pregnancy', url: 'https://www.acog.org/clinical/guidance/committee-opinion/2013/11/definition-of-term-pregnancy/' },
      { label: 'ACOG Committee Opinion 700: Methods for Estimating the Due Date', url: 'https://www.acog.org/clinical/guidance/committee-opinion/2017/05/methods-for-estimating-the-due-date/' },
      { label: 'ACOG: Understanding and navigating viability', url: 'https://www.acog.org/advocacy/facts-are-important/understanding-and-navigating-viability' },
      { label: 'Office on Women\u2019s Health: Stages of pregnancy', url: 'https://womenshealth.gov/pregnancy/youre-pregnant-now-what/stages-pregnancy' },
      { label: 'NHS: Your baby\u2019s movements', url: 'https://www.nhs.uk/pregnancy/keeping-well/your-babys-movements/' },
      { label: 'NHS: 20-week screening scan', url: 'https://www.nhs.uk/pregnancy/your-pregnancy-care/20-week-scan/' },
      { label: 'NHS: Overdue, have you gone past your due date?', url: 'https://www.nhs.uk/best-start-in-life/pregnancy/preparing-for-labour-and-birth/overdue-have-you-gone-past-your-due-date/' },
      { label: 'NHS: Pregnancy due date calculator', url: 'https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/' },
    ],
    related: ['milestone-birthdays', 'how-to-calculate-your-exact-age', 'birth-month-personality'],
    tool: { href: '/weeks-old-calculator', label: 'Weeks Old Calculator' },
  },
  'dog-years-to-human-years': {
    title: 'Dog Years to Human Years',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'medical',
      text: 'Age conversions are estimates. For your own dog\u2019s health, diet and vet visits, ask your veterinarian.',
    },
    refs: [
      { label: 'Wang et al. (2020), Cell Systems: Quantitative translation of dog-to-human aging by conserved remodeling of the DNA methylome', url: 'https://doi.org/10.1016/j.cels.2020.06.006' },
      { label: 'National Institute on Aging: Epigenetics study updates the dog-to-human age formula', url: 'https://www.nia.nih.gov/news/epigenetics-study-updates-dog-human-age-formula-implications-cross-species-comparison-help' },
      { label: 'AAHA: Canine Life Stage Definitions', url: 'https://www.aaha.org/resources/life-stage-canine-2019/canine-life-stage-definitions/' },
      { label: 'UC Davis School of Veterinary Medicine: Calculating Your Dog\u2019s Age', url: 'https://healthtopics.vetmed.ucdavis.edu/health-topics/canine/calculating-your-dogs-age' },
      { label: 'American Kennel Club: How to Calculate Dog Years to Human Years', url: 'https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/' },
      { label: 'American Kennel Club: How Long Do Dogs Live?', url: 'https://www.akc.org/expert-advice/health/how-long-do-dogs-live/' },
      { label: 'Kraus, Snyder-Mackler & Promislow (2022), GeroScience: How size and genetic diversity shape lifespan across breeds of purebred dogs', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9886701/' },
      { label: 'Kealy et al. (2002), JAVMA: Effects of diet restriction on life span and age-related changes in dogs', url: 'https://pubmed.ncbi.nlm.nih.gov/11991408/' },
      { label: 'Salvin et al. (2010), The Veterinary Journal: Under diagnosis of canine cognitive dysfunction', url: 'https://pubmed.ncbi.nlm.nih.gov/20005753/' },
      { label: 'Hart et al. (2020), Frontiers in Veterinary Science: Assisting Decision-Making on Age of Neutering for 35 Breeds of Dogs', url: 'https://www.frontiersin.org/journals/veterinary-science/articles/10.3389/fvets.2020.00388/full' },
      { label: 'AVSAB: Position Statement on Puppy Socialization', url: 'https://www.avsab.org/wp-content/uploads/2024/12/Puppy-Socialization-Position-Statement-FINAL.pdf' },
      { label: 'Guinness World Records: Oldest dog ever review concluded (2024)', url: 'https://www.guinnessworldrecords.com/news/2024/2/guinness-world-records-concludes-oldest-dog-ever-review-launched-after-bobis-dea-765022' },
      { label: 'Guinness World Records: Oldest dog ever record broken by 30-year-old Bobi (2023, on Bluey)', url: 'https://www.guinnessworldrecords.com/news/2023/2/oldest-dog-ever-record-broken-by-30-year-old-bobi-from-portugal-736224' },
    ],
    related: ['how-to-calculate-your-exact-age', 'milestone-birthdays', 'heartbeats-in-a-lifetime'],
    tool: { href: '/', label: 'Exact Age Calculator' },
  },
  'life-expectancy-by-country': {
    title: 'Life Expectancy by Country',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'estimate',
      text: 'Life expectancy is a population average at birth. It is not a prediction for any one person, and figures differ by source, year and method.',
    },
    refs: [
      { label: 'WHO: Life expectancy and healthy life expectancy', url: 'https://www.who.int/data/gho/data/themes/mortality-and-global-health-estimates/ghe-life-expectancy-and-healthy-life-expectancy' },
      { label: 'World Bank: Life expectancy at birth, total (years)', url: 'https://data.worldbank.org/indicator/SP.DYN.LE00.IN' },
      { label: 'United Nations: World Population Prospects', url: 'https://population.un.org/wpp/' },
      { label: 'CDC NCHS: U.S. life expectancy fell again in 2021', url: 'https://www.cdc.gov/nchs/pressroom/releases/20221222.html' },
      { label: 'Fadnes et al. (2022), PLOS Medicine: Estimating impact of food choices on life expectancy', url: 'https://journals.plos.org/plosmedicine/article?id=10.1371%2Fjournal.pmed.1003889' },
      { label: 'WHO Global Health Observatory API, indicator WHOSIS_000001 (life expectancy at birth)', url: 'https://ghoapi.azureedge.net/api/WHOSIS_000001' },
      { label: 'National Research Council and Institute of Medicine (2013): U.S. Health in International Perspective', url: 'https://www.ncbi.nlm.nih.gov/books/NBK115854/' },
    ],
    related: ['milestone-birthdays', 'heartbeats-in-a-lifetime', 'what-generation-am-i'],
    tool: { href: '/life-expectancy-calculator', label: 'Life Expectancy Calculator' },
  },
  'heartbeats-in-a-lifetime': {
    title: 'Heartbeats in a Lifetime',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'medical',
      text: 'Heartbeat totals are estimates based on an average resting rate. If you are worried about your own heart rate, speak to a doctor.',
    },
    refs: [
      { label: 'American Heart Association: All About Heart Rate', url: 'https://www.heart.org/en/health-topics/high-blood-pressure/the-facts-about-high-blood-pressure/all-about-heart-rate-pulse' },
      { label: 'Mayo Clinic: Heart rate, what\u2019s normal?', url: 'https://www.mayoclinic.org/healthy-lifestyle/fitness/expert-answers/heart-rate/faq-20057979' },
      { label: 'MedlinePlus (NIH): Pulse, resting heart rate by age and for athletes', url: 'https://medlineplus.gov/ency/article/003399.htm' },
      { label: 'Aune et al. (2017): Resting heart rate and the risk of cardiovascular disease, total cancer and all-cause mortality', url: 'https://pubmed.ncbi.nlm.nih.gov/28552551/' },
      { label: 'Levine (1997), J Am Coll Cardiol: Rest heart rate and life expectancy', url: 'https://pubmed.ncbi.nlm.nih.gov/9316546/' },
      { label: 'University of Minnesota: Development timeline of human heart embryology', url: 'https://www.vhlab.umn.edu/atlas/congenital-defects-tutorial/normal-cardiac-development/development-timeline-of-human-heart-embryology.shtml' },
    ],
    related: ['life-expectancy-by-country', 'milestone-birthdays', 'how-to-calculate-your-exact-age'],
    tool: { href: '/heartbeats-since-birth', label: 'Heartbeats Calculator' },
  },
  'what-generation-am-i': {
    title: 'What Generation Am I?',
    published: '2026-04-16',
    updated: '2026-11-30',
    refs: [
      { label: 'Pew Research Center: Where Millennials end and Generation Z begins', url: 'https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/' },
      { label: 'McCrindle: Understanding Generation Alpha (born 2010\u20132024)', url: 'https://mccrindle.com.au/article/topic/generation-alpha/generation-alpha-defined/' },
      { label: 'McCrindle: Generation Beta, the complete guide (born 2025\u20132039)', url: 'https://mccrindle.com.au/article/generation-beta-the-complete-guide/' },
      { label: 'Library of Congress: Generations research guide', url: 'https://guides.loc.gov/consumer-research/market-segments/generations' },
    ],
    related: ['milestone-birthdays', 'birthday-facts-and-statistics', 'life-expectancy-by-country'],
    tool: { href: '/', label: 'Exact Age Calculator' },
  },
  'zodiac-sign-by-birthday': {
    title: 'Zodiac Sign by Birthday',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'entertainment',
      text: 'Astrology is a cultural tradition, not a science. Personality descriptions here are for entertainment and do not predict real outcomes.',
    },
    refs: [
      { label: 'Encyclopaedia Britannica: Zodiac', url: 'https://www.britannica.com/topic/zodiac' },
      { label: 'Carlson (1985), Nature: A double-blind test of astrology', url: 'https://www.nature.com/articles/318419a0' },
    ],
    related: ['birth-month-personality', 'birthday-facts-and-statistics', 'milestone-birthdays'],
    tool: { href: '/what-day-was-i-born', label: 'What Day Was I Born?' },
  },
  'birth-month-personality': {
    title: 'What Your Birth Month Says About You',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'medical',
      text:
        'Birth-month studies describe small differences across large groups, and they show association, not cause. They say little about any individual. ' +
        MEDICAL,
    },
    refs: [
      { label: 'Boland et al. (2015), JAMIA: Birth month affects lifetime disease risk, a phenome-wide method', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4986668/' },
      { label: 'Columbia University Irving Medical Center: Data scientists find connections between birth month and health', url: 'https://www.cuimc.columbia.edu/news/data-scientists-find-connections-between-birth-month-and-health' },
      { label: 'Davies et al. (2003), Schizophrenia Bulletin: Meta-analysis of Northern Hemisphere season-of-birth studies in schizophrenia', url: 'https://pubmed.ncbi.nlm.nih.gov/14609251/' },
      { label: 'Willer et al. (2005), BMJ: Timing of birth and risk of multiple sclerosis', url: 'https://pubmed.ncbi.nlm.nih.gov/15585537/' },
      { label: 'CDC NCHS: Birth data (National Vital Statistics System)', url: 'https://www.cdc.gov/nchs/nvss/births.htm' },
      { label: 'Gavrilov and Gavrilova (2011), Journal of Aging Research: Season of birth and exceptional longevity', url: 'https://pubmed.ncbi.nlm.nih.gov/22187646/' },
      { label: 'Crawford, Dearden & Greaves (2013), IFS Report R80: When you are born matters, evidence for England', url: 'https://ifs.org.uk/sites/default/files/output_url_files/r80.pdf' },
      { label: 'Bedard & Dhuey (2006), Quarterly Journal of Economics: The persistence of early childhood maturity', url: 'https://faculty.econ.ucsb.edu/~kelly/maturity_feb06.pdf' },
      { label: 'Cobley et al. (2009), Sports Medicine: Meta-analytical review of relative age effects in sport', url: 'https://pubmed.ncbi.nlm.nih.gov/19290678/' },
    ],
    related: ['zodiac-sign-by-birthday', 'birthday-facts-and-statistics', 'milestone-birthdays'],
    tool: { href: '/what-day-was-i-born', label: 'What Day Was I Born?' },
  },
  'milestone-birthdays': {
    title: 'Milestone Birthdays',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: { kind: 'medical', text: MEDICAL },
    refs: [
      { label: 'National Institute on Aging: What Is Menopause? (average age 52 in the US)', url: 'https://www.nia.nih.gov/health/menopause/what-menopause' },
      { label: 'U.S. Social Security Administration: Retirement age and benefit reduction (62 earliest, 67 full for 1960+)', url: 'https://www.ssa.gov/benefits/retirement/planner/agereduction.html' },
      { label: 'NIMH: The Teen Brain, 7 Things to Know (brain matures into the mid-to-late 20s)', url: 'https://www.nimh.nih.gov/health/publications/the-teen-brain-7-things-to-know' },
      { label: 'Harvard Health: A guide to combatting sarcopenia (3-5% muscle loss per decade from 30)', url: 'https://www.health.harvard.edu/staying-healthy/a-guide-to-combatting-sarcopenia-and-preserving-muscle-mass-as-you-get-older' },
      { label: 'American Academy of Ophthalmology: What is presbyopia? (starts shortly after age 40)', url: 'https://www.aao.org/eye-health/diseases/what-is-presbyopia' },
      { label: 'Japan Ministry of Justice: Age of majority reduced from 20 to 18, effective April 1, 2022', url: 'https://www.moj.go.jp/EN/MINJI/minji07_00218.html' },
      { label: 'Department of Justice Canada: Age of majority is 18 or 19 by province', url: 'https://justice.canada.ca/eng/rp-pr/fl-lf/child-enfant/guide/step2-etap2.html' },
      { label: 'Harvard Gazette: Over nearly 80 years, Harvard study has been showing how to live a healthy and happy life', url: 'https://news.harvard.edu/gazette/story/2017/04/over-nearly-80-years-harvard-study-has-been-showing-how-to-live-a-healthy-and-happy-life/' },
      { label: 'Blanchflower & Oswald (2008), Social Science & Medicine: Is well-being U-shaped over the life cycle?', url: 'https://pubmed.ncbi.nlm.nih.gov/18316146/' },
      { label: 'Carstensen, Isaacowitz & Charles (1999), American Psychologist: Taking time seriously, a theory of socioemotional selectivity', url: 'https://pubmed.ncbi.nlm.nih.gov/10199217/' },
      { label: 'U.S. Census Bureau: Age and Sex', url: 'https://www.census.gov/topics/population/age-and-sex.html' },
    ],
    related: ['life-expectancy-by-country', 'what-generation-am-i', 'birthday-facts-and-statistics'],
    tool: { href: '/next-birthday-countdown', label: 'Birthday Countdown' },
  },
  'birthday-facts-and-statistics': {
    title: 'Birthday Facts and Statistics',
    published: '2026-04-16',
    updated: '2026-11-30',
    notice: {
      kind: 'medical',
      text:
        'Some facts below touch on health research. These studies describe small differences across large groups and show association, not cause. ' +
        MEDICAL,
    },
    refs: [
      { label: 'Parents: These are the most (and least) common birthdays in the US (FiveThirtyEight analysis of 1994-2014 US records)', url: 'https://www.parents.com/fun/birthdays/these-are-the-most-common-birthdays-the-least/' },
      { label: 'Popular Science: Why September 9 is the most common birthday', url: 'https://www.popsci.com/science/why-september-9-most-common-birthday/' },
      { label: 'CDC NCHS: Birth data (National Vital Statistics System)', url: 'https://www.cdc.gov/nchs/nvss/births.htm' },
      { label: 'Ajdacic-Gross et al. (2012), Annals of Epidemiology: Death has a preference for birthdays', url: 'https://pubmed.ncbi.nlm.nih.gov/22658822/' },
      { label: 'Boland et al. (2015), JAMIA: Birth month affects lifetime disease risk, a phenome-wide method', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4986668/' },
      { label: 'Columbia University Irving Medical Center: Data scientists find connections between birth month and health', url: 'https://www.cuimc.columbia.edu/news/data-scientists-find-connections-between-birth-month-and-health' },
      { label: 'Bedard & Dhuey (2006), Quarterly Journal of Economics: The persistence of early childhood maturity', url: 'https://faculty.econ.ucsb.edu/~kelly/maturity_feb06.pdf' },
      { label: 'Gilovich, Medvec & Savitsky (2000), JPSP: The spotlight effect in social judgment', url: 'https://pubmed.ncbi.nlm.nih.gov/10707330/' },
      { label: 'CBS News: Judge frees "Happy Birthday" song of copyright protection (2016)', url: 'https://www.cbsnews.com/losangeles/news/judge-to-free-happy-birthday-song-of-copyright-protection/' },
      { label: 'Guinness World Records: Oldest person ever (Jeanne Calment)', url: 'https://www.guinnessworldrecords.com/world-records/oldest-person' },
      { label: 'Guinness World Records: Most prolific mother ever', url: 'https://www.guinnessworldrecords.com/world-records/most-prolific-mother-ever' },
      { label: 'Cobley et al. (2009), Sports Medicine: Meta-analytical review of relative age effects in sport', url: 'https://pubmed.ncbi.nlm.nih.gov/19290678/' },
      { label: 'Carlson (1985), Nature: A double-blind test of astrology', url: 'https://www.nature.com/articles/318419a0' },
      { label: 'Blanchflower & Oswald (2008), Social Science & Medicine: Is well-being U-shaped over the life cycle?', url: 'https://pubmed.ncbi.nlm.nih.gov/18316146/' },
      { label: 'Horvath (2013), Genome Biology: DNA methylation age of human tissues and cell types', url: 'https://pubmed.ncbi.nlm.nih.gov/24138928/' },
      { label: "Reader's Digest: Why we blow out birthday candles (18th-century Germany, historian interview)", url: 'https://www.rd.com/article/why-we-blow-out-birthday-candles/' },
      { label: 'Levine (1999), Scand J Work Environ Health: Seasonal variation of semen quality and fertility (birth patterns differ between countries)', url: 'https://pubmed.ncbi.nlm.nih.gov/10235406/' },
    ],
    related: ['birth-month-personality', 'zodiac-sign-by-birthday', 'milestone-birthdays'],
    tool: { href: '/next-birthday-countdown', label: 'Birthday Countdown' },
  },
  'how-to-calculate-your-exact-age': {
    title: 'How to Calculate Your Exact Age',
    published: '2026-04-16',
    updated: '2026-11-30',
    refs: [
      { label: 'timeanddate.com: Leap years', url: 'https://www.timeanddate.com/date/leapyear.html' },
      { label: 'Encyclopaedia Britannica: Gregorian calendar', url: 'https://www.britannica.com/science/Gregorian-calendar' },
    ],
    related: ['milestone-birthdays', 'heartbeats-in-a-lifetime', 'what-generation-am-i'],
    tool: { href: '/', label: 'Exact Age Calculator' },
  },
};

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC',
  });
}
