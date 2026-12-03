// Sidereal orbit periods in Earth days, from the NASA Goddard (NSSDC) planetary fact sheets,
// e.g. https://nssdc.gsfc.nasa.gov/planetary/factsheet/saturnfact.html. Checked 2 Dec 2026.
export const PLANETS: { name: string; days: number; note?: string }[] = [
  { name: 'Mercury', days: 87.969 },
  { name: 'Venus', days: 224.701 },
  { name: 'Mars', days: 686.98 },
  { name: 'Jupiter', days: 4332.589 },
  { name: 'Saturn', days: 10755.699 },
  { name: 'Uranus', days: 30685.4 },
  { name: 'Neptune', days: 60189.018 },
  { name: 'Pluto', days: 90560, note: 'dwarf planet' },
];
