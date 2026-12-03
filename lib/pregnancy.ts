// Pregnancy dating, consistent with /blog/how-many-weeks-pregnant-am-i:
// pregnancy is counted from the first day of the last menstrual period (LMP);
// due date = LMP + 280 days (Naegele's rule). Trimesters follow ACOG:
// first = LMP to 13w6d, second = 14w0d to 27w6d, third = 28w0d onward.
// Term labels follow ACOG Committee Opinion 579. See docs/fact-check/pregnancy.md.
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
  const trimester = weeks < 14 ? 'First' : weeks < 28 ? 'Second' : 'Third';
  const dueDate = new Date(lmp.getTime() + 280 * 86400000);
  const daysToDue = daysBetweenUTC(asOf, dueDate);
  const progressPct = Math.min(100, Math.round((totalDays / 280) * 100));
  let termStatus: string | null = null;
  if (totalDays >= 294) termStatus = 'Post-term (42 weeks or beyond)';
  else if (totalDays >= 287) termStatus = 'Late term (41 weeks 0 days to 41 weeks 6 days)';
  else if (totalDays >= 273) termStatus = 'Full term (39 weeks 0 days to 40 weeks 6 days)';
  else if (totalDays >= 259) termStatus = 'Early term (37 to 38 weeks)';
  return { weeks, days, totalDays, trimester, dueDate, daysToDue, progressPct, termStatus };
}
