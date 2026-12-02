export type Stone = { name: string; fact: string };
export type MonthStones = { month: string; stones: Stone[] };

export const BIRTHSTONES: MonthStones[] = [
  { month: 'January', stones: [{ name: 'Garnet', fact: 'A deep red gem; the name comes from the Latin for pomegranate seed.' }] },
  { month: 'February', stones: [{ name: 'Amethyst', fact: 'The purple variety of quartz.' }] },
  { month: 'March', stones: [{ name: 'Aquamarine', fact: 'A pale blue variety of beryl, named for seawater.' }] },
  { month: 'April', stones: [{ name: 'Diamond', fact: 'The hardest natural material, made of pure carbon.' }] },
  { month: 'May', stones: [{ name: 'Emerald', fact: 'A green variety of beryl, colored by chromium or vanadium.' }] },
  {
    month: 'June',
    stones: [
      { name: 'Pearl', fact: 'The only gem made by a living creature, formed inside mollusks.' },
      { name: 'Moonstone', fact: 'A feldspar with a floating, moonlike sheen called adularescence.' },
      { name: 'Alexandrite', fact: 'Famously changes color: green in daylight, red under incandescent light. Added to the list in 1952.' },
    ],
  },
  { month: 'July', stones: [{ name: 'Ruby', fact: 'The red variety of corundum; every other color of corundum is a sapphire.' }] },
  {
    month: 'August',
    stones: [
      { name: 'Peridot', fact: 'An olive-green gem that only ever occurs in green.' },
      { name: 'Spinel', fact: 'For centuries mistaken for ruby in famous crown jewels. Added to the official list in 2016.' },
    ],
  },
  { month: 'September', stones: [{ name: 'Sapphire', fact: 'Best known in blue, though sapphires come in every color except red.' }] },
  {
    month: 'October',
    stones: [
      { name: 'Opal', fact: 'Shows play-of-color: flashes of rainbow that shift as the stone moves.' },
      { name: 'Tourmaline', fact: 'Comes in more color varieties than any other gem. Added to the list in 1952.' },
    ],
  },
  {
    month: 'November',
    stones: [
      { name: 'Topaz', fact: 'Naturally colorless; treated blue topaz is the most common form in jewelry.' },
      { name: 'Citrine', fact: 'The yellow-to-orange variety of quartz. Added to the list in 1952.' },
    ],
  },
  {
    month: 'December',
    stones: [
      { name: 'Turquoise', fact: 'An opaque blue-green stone, one of the oldest gems ever mined.' },
      { name: 'Tanzanite', fact: 'Blue-violet, and found in only one place on Earth: near Mount Kilimanjaro in Tanzania. Added in 2002.' },
      { name: 'Blue Zircon', fact: 'Not to be confused with lab-made cubic zirconia; zircon is a natural gem, and the oldest mineral on Earth. Added in 1952.' },
    ],
  },
];
