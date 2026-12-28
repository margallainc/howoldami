// Calendar-date arithmetic on yyyy-mm-dd strings. Uses UTC so daylight saving never shifts a result.

export function parseISODate(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  if (y < 1800 || y > 2200) return null;
  return dt;
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

/** Days in a month, where month is 1-12. */
export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}

/** True only for a real calendar date: no Feb 30, no Apr 31, no Feb 29 outside leap years. */
export function isRealCalendarDate(year: number, month: number, day: number): boolean {
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) return false;
  if (month < 1 || month > 12) return false;
  if (day < 1 || day > daysInMonth(year, month)) return false;
  return true;
}

export function totalDays(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86_400_000);
}

export function addMonthsClamped(d: Date, months: number): Date {
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + months;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(d.getUTCDate(), last)));
}

/** Whole years, months and days from earlier to later (earlier <= later). */
export function diffYMD(earlier: Date, later: Date): { years: number; months: number; days: number; totalMonths: number } {
  let months =
    (later.getUTCFullYear() - earlier.getUTCFullYear()) * 12 + (later.getUTCMonth() - earlier.getUTCMonth());
  if (later.getUTCDate() < earlier.getUTCDate()) months -= 1;
  if (months < 0) months = 0;
  const anchor = addMonthsClamped(earlier, months);
  const days = totalDays(anchor, later);
  return { years: Math.floor(months / 12), months: months % 12, days, totalMonths: months };
}

/** Monday-to-Friday days from start (inclusive) up to end (exclusive). Holidays are not removed. */
export function weekdaysBetween(start: Date, end: Date): number {
  const n = totalDays(start, end);
  if (n <= 0) return 0;
  const full = Math.floor(n / 7);
  let count = full * 5;
  const startDow = start.getUTCDay();
  for (let i = 0; i < n % 7; i++) {
    const dow = (startDow + i) % 7;
    if (dow !== 0 && dow !== 6) count++;
  }
  return count;
}

export function plural(n: number, word: string): string {
  return `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`;
}

/** The date of the Nth birthday. A 29 February birthday falls on 28 February in non-leap years. */
export function birthdayAt(b: Date, age: number): Date {
  const y = b.getUTCFullYear() + age;
  const m = b.getUTCMonth();
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m, Math.min(b.getUTCDate(), last)));
}
