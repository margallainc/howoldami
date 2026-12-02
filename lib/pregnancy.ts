// Pregnancy dating, consistent with /blog/how-many-weeks-pregnant-am-i:
// pregnancy is counted from the first day of the last menstrual period (LMP);
// due date = LMP + 280 days (Naegele's rule). Trimesters match the blog:
// first weeks 0-12, second 13-26, third 27+.
export function daysBetweenUTC(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

export type PregnancyResult = {
  weeks: number;
  days: number;
  totalDays: number;
  trimester: 'First' | 'Second' | 'Third';
  dueDate: Date;
  daysToDue: number;
  progressPct: number;
  termStatus: string | null;
};

export function pregnancyFromLMP(lmp: Date, asOf: Date): PregnancyResult | { error: string } {
  const totalDays = daysBetweenUTC(lmp, asOf);
  if (totalDays < 0) return { error: 'The "as of" date is before the last period date.' };
  if (totalDays > 320) return { error: 'That is more than 45 weeks. Check the dates; this calculator covers typical pregnancies.' };
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;
  const trimester = weeks < 13 ? 'First' : weeks < 27 ? 'Second' : 'Third';
  const dueDate = new Date(lmp.getTime() + 280 * 86400000);
  const daysToDue = daysBetweenUTC(asOf, dueDate);
  const progressPct = Math.min(100, Math.round((totalDays / 280) * 100));
  let termStatus: string | null = null;
  if (totalDays >= 294) termStatus = 'Post-term (42 weeks or beyond)';
  else if (totalDays >= 287) termStatus = 'Late term (41 weeks)';
  else if (totalDays >= 273) termStatus = 'Full term (39 weeks 0 days to 40 weeks 6 days)';
  else if (totalDays >= 259) termStatus = 'Early term (37 to 38 weeks)';
  return { weeks, days, totalDays, trimester, dueDate, daysToDue, progressPct, termStatus };
}
