// Age milestones (days, weeks, months, seconds) as calendar dates. UTC arithmetic keeps daylight saving out of the result.
import { totalDays } from './dates';

export type Milestone = {
  id: string;
  label: string;
  unit: 'days' | 'weeks' | 'seconds' | 'minutes' | 'hours';
  value: number;
};

export const MILESTONES: Milestone[] = [
  { id: 'd1000', label: '1,000 days old', unit: 'days', value: 1000 },
  { id: 'd5000', label: '5,000 days old', unit: 'days', value: 5000 },
  { id: 'd10000', label: '10,000 days old', unit: 'days', value: 10000 },
  { id: 'd15000', label: '15,000 days old', unit: 'days', value: 15000 },
  { id: 'd20000', label: '20,000 days old', unit: 'days', value: 20000 },
  { id: 'd25000', label: '25,000 days old', unit: 'days', value: 25000 },
  { id: 'd30000', label: '30,000 days old', unit: 'days', value: 30000 },
  { id: 'w1000', label: '1,000 weeks old', unit: 'weeks', value: 1000 },
  { id: 'w2000', label: '2,000 weeks old', unit: 'weeks', value: 2000 },
  { id: 'w3000', label: '3,000 weeks old', unit: 'weeks', value: 3000 },
  { id: 'w4000', label: '4,000 weeks old', unit: 'weeks', value: 4000 },
  { id: 'h100000', label: '100,000 hours old', unit: 'hours', value: 100000 },
  { id: 'h250000', label: '250,000 hours old', unit: 'hours', value: 250000 },
  { id: 'm1000000', label: '1 million minutes old', unit: 'minutes', value: 1_000_000 },
  { id: 'm10000000', label: '10 million minutes old', unit: 'minutes', value: 10_000_000 },
  { id: 's500000000', label: '500 million seconds old', unit: 'seconds', value: 500_000_000 },
  { id: 's1000000000', label: '1 billion seconds old', unit: 'seconds', value: 1_000_000_000 },
  { id: 's1500000000', label: '1.5 billion seconds old', unit: 'seconds', value: 1_500_000_000 },
  { id: 's2000000000', label: '2 billion seconds old', unit: 'seconds', value: 2_000_000_000 },
];

const SECONDS_PER_UNIT = { seconds: 1, minutes: 60, hours: 3600, days: 86400, weeks: 604800 } as const;

/** Whole days after the birth date at which the milestone is reached, plus seconds into that day (birth at 00:00). */
export function milestoneOffset(m: Milestone): { days: number; secondsIntoDay: number } {
  const totalSeconds = m.value * SECONDS_PER_UNIT[m.unit];
  return { days: Math.floor(totalSeconds / 86400), secondsIntoDay: totalSeconds % 86400 };
}

export function milestoneDate(birth: Date, m: Milestone): Date {
  const { days } = milestoneOffset(m);
  return new Date(birth.getTime() + days * 86_400_000);
}

export function clockTime(secondsIntoDay: number): string {
  const h = Math.floor(secondsIntoDay / 3600);
  const min = Math.floor((secondsIntoDay % 3600) / 60);
  return `${String(h).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
}

export function daysFromTo(from: Date, to: Date): number {
  return totalDays(from, to);
}
