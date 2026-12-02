// Orbital periods in Earth days (NASA planetary fact sheets).
export const PLANETS: { name: string; days: number; note?: string }[] = [
  { name: 'Mercury', days: 87.969 },
  { name: 'Venus', days: 224.701 },
  { name: 'Mars', days: 686.98 },
  { name: 'Jupiter', days: 4332.589 },
  { name: 'Saturn', days: 10759.22 },
  { name: 'Uranus', days: 30688.5 },
  { name: 'Neptune', days: 60182 },
  { name: 'Pluto', days: 90560, note: 'dwarf planet' },
];
