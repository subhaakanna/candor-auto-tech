import type { ImageMetadata } from 'astro';
import paints from '@/assets/images/industries/paints-coatings.jpg';
import plastics from '@/assets/images/industries/plastics.jpg';
import rubber from '@/assets/images/industries/rubber.jpg';
import inks from '@/assets/images/industries/inks.jpg';
import construction from '@/assets/images/industries/construction-building.jpg';
import other from '@/assets/images/industries/other-industrial.jpg';

export type IndustrySlug =
  'paints-coatings' | 'plastics' | 'rubber' | 'inks' | 'construction-building' | 'other';

export interface Industry {
  slug: IndustrySlug;
  name: string;
  /** Limited to uses the catalogue lists for the related products. */
  intro: string;
  image: ImageMetadata;
  imageAlt: string;
}

/** Related products are not listed here: they come from `industries` in products.ts. */
export const industries: Industry[] = [
  {
    slug: 'paints-coatings',
    name: 'Paints & Coatings',
    intro:
      'White pigments, extenders, anti-corrosive pigments and rheology control for solvent-based and water-based paints, powder coatings and coil coatings.',
    image: paints,
    imageAlt: 'Open pots of orange, violet, green and yellow paint',
  },
  {
    slug: 'plastics',
    name: 'Plastics',
    intro:
      'Grades listed for white and colour masterbatches, PVC pipe, profile, sheet and cable, along with anti-blocking and anti-moisture products.',
    image: plastics,
    imageAlt: 'Close-up of small glossy teal plastic pieces',
  },
  {
    slug: 'rubber',
    name: 'Rubber',
    intro:
      'White pigments, Blankfix, gloss grades, flame retardants and fluorescent pigments listed for use in rubber.',
    image: rubber,
    imageAlt: 'Stacked rubber tyres showing their tread patterns',
  },
  {
    slug: 'inks',
    name: 'Inks',
    intro:
      'Ultrafine and sub-micron grades, waxes and an organoclay rheological additive listed for ink and printing ink.',
    image: inks,
    imageAlt: 'Blue and orange ink swirling through dark water',
  },
  {
    slug: 'construction-building',
    name: 'Construction & Building',
    intro: 'Products listed for construction chemicals, epoxy grouts, flooring and texture paints.',
    image: construction,
    imageAlt: 'Multi-storey concrete building under construction against a blue sky',
  },
  {
    slug: 'other',
    name: 'Other Industrial Uses',
    intro:
      'Adhesives and sealants, epoxy insulators, FRP and GRP, SMC, paper, industrial grease and oil-based drilling mud are among the other uses listed in our catalogue.',
    image: other,
    imageAlt: 'Bundle of colourful insulated electrical wires',
  },
];
