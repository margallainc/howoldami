// Public holiday rules computed from calendar rules. UTC dates, yyyy-mm-dd keys.
export type Region = 'none' | 'us' | 'ca' | 'uk';

const key = (d: Date) => d.toISOString().slice(0, 10);
const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m, d));

function easter(y: number): Date {
  // Anonymous Gregorian algorithm (Meeus/Jones/Butcher).
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utc(y, month - 1, day);
}
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

/** nth (1-based) given weekday (0=Sun) of a month. */
function nth(y: number, m: number, dow: number, n: number): Date {
  const first = utc(y, m, 1);
  const offset = (dow - first.getUTCDay() + 7) % 7;
  return utc(y, m, 1 + offset + (n - 1) * 7);
}
function lastDow(y: number, m: number, dow: number): Date {
  const last = utc(y, m + 1, 0);
  return addDays(last, -((last.getUTCDay() - dow + 7) % 7));
}

export type Holiday = { date: string; name: string };

function usObserved(d: Date): Date {
  const w = d.getUTCDay();
  return w === 6 ? addDays(d, -1) : w === 0 ? addDays(d, 1) : d;
}

function us(y: number): Holiday[] {
  const h: [Date, string][] = [
    [utc(y, 0, 1), "New Year's Day"],
    [nth(y, 0, 1, 3), 'Martin Luther King Jr. Day'],
    [nth(y, 1, 1, 3), "Washington's Birthday"],
    [lastDow(y, 4, 1), 'Memorial Day'],
    [utc(y, 5, 19), 'Juneteenth'],
    [utc(y, 6, 4), 'Independence Day'],
    [nth(y, 8, 1, 1), 'Labor Day'],
    [nth(y, 9, 1, 2), 'Columbus Day'],
    [utc(y, 10, 11), 'Veterans Day'],
    [nth(y, 10, 4, 4), 'Thanksgiving'],
    [utc(y, 11, 25), 'Christmas Day'],
  ];
  return h.map(([d, name]) => ({ date: key(usObserved(d)), name }));
}

function ca(y: number): Holiday[] {
  const gf = addDays(easter(y), -2);
  const victoria = addDays(utc(y, 4, 25), -(((utc(y, 4, 25).getUTCDay() - 1 + 7) % 7) || 7));
  const h: [Date, string][] = [
    [utc(y, 0, 1), "New Year's Day"],
    [gf, 'Good Friday'],
    [victoria, 'Victoria Day'],
    [utc(y, 6, 1), 'Canada Day'],
    [nth(y, 8, 1, 1), 'Labour Day'],
    [utc(y, 8, 30), 'National Day for Truth and Reconciliation'],
    [nth(y, 9, 1, 2), 'Thanksgiving'],
    [utc(y, 10, 11), 'Remembrance Day'],
    [utc(y, 11, 25), 'Christmas Day'],
    [utc(y, 11, 26), 'Boxing Day'],
  ];
  return h.map(([d, name]) => ({ date: key(d), name }));
}

// One-off changes to England and Wales bank holidays (gov.uk).
const UK_MOVED: Record<string, string> = { '2020-05-04': '2020-05-08', '2022-05-30': '2022-06-02' };
const UK_EXTRA: Holiday[] = [
  { date: '2022-06-03', name: 'Platinum Jubilee bank holiday' },
  { date: '2022-09-19', name: 'State Funeral of Queen Elizabeth II' },
  { date: '2023-05-08', name: 'Coronation of King Charles III' },
];

function uk(y: number): Holiday[] {
  const e = easter(y);
  const ny = utc(y, 0, 1);
  const nyw = ny.getUTCDay();
  const x = utc(y, 11, 25).getUTCDay();
  const bx = utc(y, 11, 26).getUTCDay();
  const h: [Date, string][] = [
    [nyw === 6 ? utc(y, 0, 3) : nyw === 0 ? utc(y, 0, 2) : ny, "New Year's Day"],
    [addDays(e, -2), 'Good Friday'],
    [addDays(e, 1), 'Easter Monday'],
    [nth(y, 4, 1, 1), 'Early May bank holiday'],
    [lastDow(y, 4, 1), 'Spring bank holiday'],
    [lastDow(y, 7, 1), 'Summer bank holiday'],
    [x === 6 || x === 0 ? utc(y, 11, 27) : utc(y, 11, 25), 'Christmas Day'],
    [bx === 6 || bx === 0 ? utc(y, 11, 28) : utc(y, 11, 26), 'Boxing Day'],
  ];
  const out = h.map(([d, name]) => ({ date: UK_MOVED[key(d)] ?? key(d), name }));
  return [...out, ...UK_EXTRA.filter((x2) => x2.date.startsWith(String(y)))];
}

export function holidaysForYear(region: Region, y: number): Holiday[] {
  if (region === 'us') return us(y);
  if (region === 'ca') return ca(y);
  if (region === 'uk') return uk(y);
  return [];
}

/** Holiday lookup covering years from..to (plus the year before, since a holiday can be observed across New Year). */
export function holidayMap(region: Region, fromYear: number, toYear: number): Map<string, string> {
  const m = new Map<string, string>();
  for (let y = fromYear - 1; y <= toYear + 1; y++) for (const h of holidaysForYear(region, y)) m.set(h.date, h.name);
  return m;
}

export const REGION_LABEL: Record<Region, string> = {
  none: 'No holidays (weekends only)',
  us: 'United States (federal)',
  ca: 'Canada (federal statutory)',
  uk: 'United Kingdom (England and Wales)',
};
