/**
 * All copy lives here. THÉA is a concept fine jewellery brand —
 * the pieces, prices and specs are bespoke editorial copy.
 */

export const brand = {
  name: 'THÉA',
  collection: 'Nocturne',
  tagline: 'Sculpted in dark waters',
};

export const hero = {
  headline: [
    [{t: 'Sculpted '}, {t: 'in', i: true}, {t: ' silence.'}],
    [{t: 'Luminous '}, {t: 'after', i: true}, {t: ' dark.'}],
  ],
  line: 'Rare Brazilian Paraíba tourmaline hand-set in 18K white gold, designed to catch the quietest light.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  price: number;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const products: Product[] = [
  {
    id: 'abyss-drops',
    index: '01',
    eyebrow: 'Articulated Drop Earrings',
    name: ['Abyss', 'Drops'],
    material: '18K white gold, Paraíba & diamonds',
    description:
      'Matched pear-cut Paraíba tourmalines suspended from diamond studs on concealed articulated links.',
    image: media('earrings.webp'),
    specs: [
      ['Gemstone', '2 × 2.05 ct'],
      ['Diamonds', '0.42 ct, D–F'],
      ['Drop', '28 mm'],
    ],
    price: 1145000,
  },
  {
    id: 'blue-depth-pendant',
    index: '02',
    eyebrow: 'Solitaire Pendant Necklace',
    name: ['Blue Depth', 'Pendant'],
    material: '18K white gold, Paraíba & diamond',
    description:
      'A 3.10-carat pear-cut Paraíba in four sculpted 18K white gold claws on a fine adjustable chain.',
    image: media('pendant.webp'),
    specs: [
      ['Gemstone', '3.10 ct'],
      ['Chain', '42 + 3 cm'],
      ['Metal', '18K White Gold'],
    ],
    price: 886500,
  },
  {
    id: 'midnight-tide-ring',
    index: '03',
    eyebrow: 'Pavé Halo Ring',
    name: ['Midnight Tide', 'Ring'],
    material: '18K white gold, Paraíba & micro-pavé',
    description:
      'A lagoon-blue Paraíba framed by twenty-eight hand-set micro-pavé diamonds on a knife-edge band.',
    image: media('ring.webp'),
    specs: [
      ['Gemstone', '3.40 ct'],
      ['Pavé Halo', '28 × 0.01 ct'],
      ['Band', '1.8 mm'],
    ],
    price: 1496000,
  },
];

export const outro = {
  line1: 'Three silhouettes.',
  line2: ['One ', 'Nocturne.'],
};

export const closing = {
  eyebrow: 'The Complete Collection',
  title: ['Three Pieces,', 'One Nocturne'],
  body: 'Earrings, pendant, and ring cut from the same rough Paraíba parcel so their vivid lagoon hue matches seamlessly under any light. Delivered together in a bespoke presentation case.',
  setNote: 'Complete Set of Three',
};

export const footer = {
  columns: [
    ['Collection', ['Nocturne', 'Drops', 'Pendants', 'Rings']],
    ['Maison', ['Gemmology', 'Private commissions', 'Aftercare', 'Appointments']],
  ] as [string, string[]][],
  concept: 'THÉA is a concept brand.',
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(n);
