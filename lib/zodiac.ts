// Western (tropical) zodiac date ranges, the same ranges used on /blog/zodiac-sign-by-birthday.
export type ZodiacSign = {
  sign: string;
  symbol: string;
  startMonth: number; // 1-12
  startDay: number;
  endMonth: number;
  endDay: number;
  element: string;
  ruler: string;
  traits: string;
  dates: string;
};

export const ZODIAC: ZodiacSign[] = [
  { sign: 'Aries', symbol: '♈', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19, element: 'Fire', ruler: 'Mars', traits: 'Bold, ambitious, impulsive, energetic', dates: 'March 21 – April 19' },
  { sign: 'Taurus', symbol: '♉', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20, element: 'Earth', ruler: 'Venus', traits: 'Patient, reliable, stubborn, sensual', dates: 'April 20 – May 20' },
  { sign: 'Gemini', symbol: '♊', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20, element: 'Air', ruler: 'Mercury', traits: 'Curious, adaptable, witty, inconsistent', dates: 'May 21 – June 20' },
  { sign: 'Cancer', symbol: '♋', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22, element: 'Water', ruler: 'Moon', traits: 'Nurturing, intuitive, moody, protective', dates: 'June 21 – July 22' },
  { sign: 'Leo', symbol: '♌', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22, element: 'Fire', ruler: 'Sun', traits: 'Confident, generous, dramatic, warm', dates: 'July 23 – August 22' },
  { sign: 'Virgo', symbol: '♍', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22, element: 'Earth', ruler: 'Mercury', traits: 'Analytical, hardworking, critical, precise', dates: 'August 23 – September 22' },
  { sign: 'Libra', symbol: '♎', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22, element: 'Air', ruler: 'Venus', traits: 'Diplomatic, charming, indecisive, fair-minded', dates: 'September 23 – October 22' },
  { sign: 'Scorpio', symbol: '♏', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21, element: 'Water', ruler: 'Pluto & Mars', traits: 'Intense, determined, secretive, perceptive', dates: 'October 23 – November 21' },
  { sign: 'Sagittarius', symbol: '♐', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21, element: 'Fire', ruler: 'Jupiter', traits: 'Adventurous, philosophical, blunt, optimistic', dates: 'November 22 – December 21' },
  { sign: 'Capricorn', symbol: '♑', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19, element: 'Earth', ruler: 'Saturn', traits: 'Ambitious, disciplined, patient, reserved', dates: 'December 22 – January 19' },
  { sign: 'Aquarius', symbol: '♒', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18, element: 'Air', ruler: 'Uranus & Saturn', traits: 'Independent, humanitarian, eccentric, visionary', dates: 'January 20 – February 18' },
  { sign: 'Pisces', symbol: '♓', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20, element: 'Water', ruler: 'Neptune & Jupiter', traits: 'Compassionate, artistic, intuitive, escapist', dates: 'February 19 – March 20' },
];

/** Sign for a month (1-12) and day (1-31). */
export function zodiacFor(month: number, day: number): ZodiacSign {
  const v = month * 100 + day;
  for (const z of ZODIAC) {
    const s = z.startMonth * 100 + z.startDay;
    const e = z.endMonth * 100 + z.endDay;
    if (s <= e ? v >= s && v <= e : v >= s || v <= e) return z;
  }
  return ZODIAC[0];
}

/** True if the date is on the first or last day of a sign's range (cusp). */
export function isCusp(month: number, day: number): boolean {
  const v = month * 100 + day;
  return ZODIAC.some((z) => v === z.startMonth * 100 + z.startDay || v === z.endMonth * 100 + z.endDay);
}
