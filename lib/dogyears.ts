// Dog age to human-year equivalent. Same charts as /blog/dog-years-to-human-years:
// first year ~15, second ~24 (the AVMA/AKC guideline), then per-year steps that
// diverge by size from age 6, following widely published size-based veterinary charts
// (see AKC: https://www.akc.org/expert-advice/health/how-to-calculate-dog-years-to-human-years/).
// Medium dogs fall between the small and large charts (per the blog post), so the
// medium conversion is the midpoint of the two. Values between chart points are
// linearly interpolated.
export type SizeKey = 'small' | 'medium' | 'large';

export const SIZE_LABELS: Record<SizeKey, string> = {
  small: 'Small (under 20 lb, e.g. Chihuahua, Shih Tzu)',
  medium: 'Medium (20-50 lb, e.g. Beagle, Border Collie)',
  large: 'Large / Giant (50+ lb, e.g. Labrador, Great Dane)',
};

const SMALL: [number, number, string][] = [
  [1, 15, 'Puppy / adolescent'], [2, 24, 'Young adult'], [3, 28, 'Adult'], [4, 32, 'Adult'],
  [5, 36, 'Adult'], [6, 40, 'Mature adult'], [7, 44, 'Mature adult'], [8, 48, 'Senior'],
  [9, 52, 'Senior'], [10, 56, 'Senior'], [12, 64, 'Senior'], [14, 72, 'Senior'], [16, 80, 'Geriatric'],
];

const LARGE: [number, number, string][] = [
  [1, 15, 'Puppy / adolescent'], [2, 24, 'Young adult'], [3, 28, 'Adult'], [4, 32, 'Adult'],
  [5, 36, 'Adult'], [6, 45, 'Mature adult'], [7, 50, 'Senior'], [8, 55, 'Senior'],
  [9, 61, 'Senior'], [10, 66, 'Senior'], [11, 72, 'Geriatric'], [12, 77, 'Geriatric'],
];

function convert(chart: [number, number, string][], age: number): { human: number; stage: string } {
  if (age <= 0) return { human: 0, stage: 'Puppy' };
  if (age <= 1) {
    // Birth to first birthday: scale the first year.
    return { human: age * 15, stage: 'Puppy / adolescent' };
  }
  for (let i = 1; i < chart.length; i++) {
    const [a1, h1] = chart[i - 1];
    const [a2, h2, stage2] = chart[i];
    if (age <= a2) {
      const human = h1 + ((h2 - h1) * (age - a1)) / (a2 - a1);
      return { human, stage: stage2 };
    }
  }
  // Beyond the table: continue at the last per-year step.
  const [a1, h1] = chart[chart.length - 2];
  const [a2, h2, stage2] = chart[chart.length - 1];
  const step = (h2 - h1) / (a2 - a1);
  return { human: h2 + (age - a2) * step, stage: stage2 };
}

export function dogToHuman(ageYears: number, size: SizeKey): { human: number; stage: string } {
  if (size === 'medium') {
    const s = convert(SMALL, ageYears);
    const l = convert(LARGE, ageYears);
    return { human: (s.human + l.human) / 2, stage: l.stage === s.stage ? s.stage : l.stage };
  }
  return convert(size === 'small' ? SMALL : LARGE, ageYears);
}
