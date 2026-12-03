// Generation year ranges. 1928-2012 follow the Pew Research Center definitions
// (Pew: https://www.pewresearch.org/short-reads/2019/01/17/where-millennials-end-and-generation-z-begins/).
// Generation Alpha (2010-2024) and Generation Beta (2025-2039) follow Mark McCrindle,
// who coined both names (https://mccrindle.com.au/article/topic/generation-alpha/generation-alpha-defined/).
// The Greatest Generation range (1901-1927) is the widely used convention; Pew's
// definitions start with the Silent Generation. Boundaries are conventions and vary
// slightly by source. Checked 2 Dec 2026.
export type Generation = {
  name: string;
  start: number;
  end: number;
  source: string;
  note: string;
};

export const GENERATIONS: Generation[] = [
  { name: 'Greatest Generation', start: 1901, end: 1927, source: 'Widely used convention', note: 'Grew up during the Great Depression and fought in World War II; the name was popularized by Tom Brokaw.' },
  { name: 'Silent Generation', start: 1928, end: 1945, source: 'Pew Research Center', note: 'Born during the Great Depression and World War II; came of age in the postwar boom.' },
  { name: 'Baby Boomers', start: 1946, end: 1964, source: 'Pew Research Center', note: 'The postwar birth surge; the largest US generation for decades.' },
  { name: 'Generation X', start: 1965, end: 1980, source: 'Pew Research Center', note: 'Grew up with cable TV and the arrival of home computers.' },
  { name: 'Millennials (Generation Y)', start: 1981, end: 1996, source: 'Pew Research Center', note: 'Came of age around the year 2000, alongside the rise of the internet.' },
  { name: 'Generation Z', start: 1997, end: 2012, source: 'Pew Research Center', note: 'The first generation to grow up with smartphones and social media from childhood.' },
  { name: 'Generation Alpha', start: 2010, end: 2024, source: 'Mark McCrindle', note: 'Born entirely in the 21st century, largely the children of Millennials. Pew\'s Gen Z runs to 2012, so 2010-2012 sits in both depending on the source; this calculator reports Gen Z for those years.' },
  { name: 'Generation Beta', start: 2025, end: 2039, source: 'Mark McCrindle', note: 'The cohort following Generation Alpha; most of its members are not yet born.' },
];

export function generationFor(year: number): Generation | null {
  if (year < 1901 || year > 2039) return null;
  return GENERATIONS.find((g) => year >= g.start && year <= g.end) ?? null;
}
