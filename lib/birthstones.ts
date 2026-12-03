export type Stone = { name: string; fact: string };
export type MonthStones = { month: string; stones: Stone[] };

export const BIRTHSTONES: MonthStones[] = [
  { month: 'January', stones: [{ name: 'Garnet', fact: 'A deep red gem; the name comes from the Latin for pomegranate seed.' }] },
  { month: 'February', stones: [{ name: 'Amethyst', fact: 'The purple variety of quartz.' }] },
  { month: 'March', stones: [{ name: 'Aquamarine', fact: 'A pale blue variety of beryl, named for seawater.' }] },
  { month: 'April', stones: [{ name: 'Diamond', fact: 'The hardest of all gemstones, made of pure carbon (GIA).' }] },
  { month: 'May', stones: [{ name: 'Emerald', fact: 'A green variety of beryl, colored by chromium or vanadium.' }] },
  {
    month: 'June',
    stones: [
      { name: 'Pearl', fact: 'Different from other gems because it forms inside a living mollusk; most pearls are cultured (GIA).' },
      { name: 'Moonstone', fact: 'A feldspar with a floating, moonlike sheen called adularescence.' },
      { name: 'Alexandrite', fact: 'Famously changes color: green in daylight, red under incandescent light. Added to the list in 1952.' },
    ],
  },
  { month: 'July', stones: [{ name: 'Ruby', fact: 'The red variety of corundum; every other color of corundum is a sapphire.' }] },
  {
    month: 'August',
    stones: [
      { name: 'Peridot', fact: 'The gem variety of olivine; it has even been recovered from meteorites (GIA).' },
      { name: 'Spinel', fact: 'For centuries mistaken for ruby in famous crown jewels. Added to the official list in 2016.' },
    ],
  },
  { month: 'September', stones: [{ name: 'Sapphire', fact: 'Best known in blue, though sapphires come in every color except red.' }] },
  {
    month: 'October',
    stones: [
      { name: 'Opal', fact: 'Shows play-of-color: flashes of rainbow that shift as the stone moves.' },
      { name: 'Tourmaline', fact: 'Shows such a vast range of colors it was long mistaken for other gems. Added to the list in 1952.' },
    ],
  },
  {
    month: 'November',
    stones: [
      { name: 'Topaz', fact: 'Widely known in golden yellow; it also occurs in blue and pink (GIA).' },
      { name: 'Citrine', fact: 'The yellow-to-orange variety of quartz. Added to the list in 1952.' },
    ],
  },
  {
    month: 'December',
    stones: [
      { name: 'Turquoise', fact: 'An opaque blue-green stone, one of the oldest gems ever mined.' },
      { name: 'Tanzanite', fact: 'Blue-violet, and found in only one place on Earth: near Mount Kilimanjaro in Tanzania. Added in 2002.' },
      { name: 'Blue Zircon', fact: 'Not to be confused with lab-made cubic zirconia; colorless zircon\u2019s fire caused centuries of confusion with diamond. Added in 1952.' },
    ],
  },
];
