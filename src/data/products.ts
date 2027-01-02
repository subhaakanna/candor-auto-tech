import type { ImageMetadata } from 'astro';
import mineralsImage from '@/assets/images/products/industrial-minerals.jpg';
import specialtyImage from '@/assets/images/products/specialty-products.jpg';
import pigmentsImage from '@/assets/images/products/pigments-additives.jpg';
import iclayPowder from '@/assets/images/products/iclay-21-powder.jpg';
import iclayGel from '@/assets/images/products/iclay-21-gel.jpg';
import iclayGrades from '@/assets/images/products/iclay-21-grades-powder.jpg';
import iclayBag from '@/assets/images/products/iclay-21-bag.jpg';
import iclayPallets from '@/assets/images/products/iclay-21-pallets.jpg';
import type { IndustrySlug } from './industries';

/**
 * PRODUCT DATA
 * All names, grades and values are transcribed from the supplied Candor product
 * catalogue. Leave a field out when the catalogue does not state it: every template
 * hides empty fields, so nothing has to be invented to fill a layout.
 *
 * To add a product, append an object to `products`. It appears on its category page,
 * on the matching industry sections and in the enquiry form. Add a `detail` block to
 * give it a page of its own at /products/<slug>/.
 */

export type CategorySlug = 'industrial-minerals' | 'specialty-products' | 'pigments-additives';

export interface ProductCategory {
  slug: CategorySlug;
  name: string;
  /** Homepage and overview cards */
  summary: string;
  /** Mega menu */
  menuText: string;
  /** Category page introduction */
  intro: string;
  /** Browser tab and search result title; the company name is added after it */
  seoTitle: string;
  /** Search result and sharing text, up to about 150 characters */
  seoDescription: string;
  /** How Candor supplies this category, as described in the catalogue */
  supply: string;
  image: ImageMetadata;
  imageAlt: string;
}

export interface Grade {
  name: string;
  brightness?: string;
  size?: string;
  note?: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface ProductDetail {
  intro: string;
  /** As for a category. Without them, the product's name, type and introduction are used. */
  seoTitle?: string;
  seoDescription?: string;
  image: ImageMetadata;
  imageAlt: string;
  gallery?: { image: ImageMetadata; alt: string; caption: string }[];
  specifications?: Spec[];
  advantages?: string[];
  applications?: string[];
  dosage?: string;
  incorporation?: string[];
  shelfLife?: string;
  packaging?: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategorySlug;
  /** One-line description, e.g. "Sub-micron CaCO₃" */
  type?: string;
  /** Mineral families list their grades in a table */
  grades?: Grade[];
  /** Extra line under a grade table */
  gradeNote?: string;
  specs?: Spec[];
  properties?: string;
  applications?: string[];
  industries?: IndustrySlug[];
  detail?: ProductDetail;
}

export const categories: ProductCategory[] = [
  {
    slug: 'industrial-minerals',
    name: 'Industrial Minerals',
    summary: 'Talc, calcium carbonate, dolomite, silica, china clay, kaolin, baryte and more.',
    menuText: 'Talc, calcium carbonate, dolomite, silica, kaolin and baryte grades.',
    intro:
      'Talc, calcium carbonate, dolomite, silica, kaolin, baryte and other minerals, listed by grade with brightness and particle size.',
    seoTitle: 'Industrial Minerals: Talc, Calcite, Silica',
    seoDescription:
      'Talc, calcium carbonate, dolomite, silica, china clay, calcined kaolin, baryte and red oxide grades, listed with brightness and micron or mesh size.',
    supply: 'Manufactured by associated companies and distributed by Candor.',
    image: mineralsImage,
    imageAlt: 'Pile of rough white and pale beige mineral stones',
  },
  {
    slug: 'specialty-products',
    name: 'Specialty Products',
    summary: 'APS pigments, optical grades, Blankfix, gloss grades and other specialty products.',
    menuText: 'White pigments for TiO₂ reduction, Blankfix, gloss and anti-blocking grades.',
    intro:
      'White pigments for TiO₂ reduction, synthetic barium sulphate, ultrafine kaolin, sub-micron calcium carbonate and functional additives.',
    seoTitle: 'Specialty Products & White Pigments',
    seoDescription:
      'White pigments for TiO2 reduction, Blankfix, ultrafine kaolin, sub-micron calcium carbonate and functional additives for coatings, plastics and rubber.',
    supply: 'Manufactured by associated companies and distributed by Candor.',
    image: specialtyImage,
    imageAlt: 'Fine white powder spilling from a glass jar against a dark blue background',
  },
  {
    slug: 'pigments-additives',
    name: 'Pigments & Additives',
    summary:
      'Chrome and anti-corrosive pigments, zinc oxide, flame retardants, wax, pigment paste and carbon black.',
    menuText: 'Chromes, anti-corrosive pigments, zinc oxide, flame retardants and waxes.',
    intro:
      'Chrome, anti-corrosive and fluorescent pigments, zinc oxide, flame retardants, waxes, pigment pastes, carbon black and rheological additives.',
    seoTitle: 'Pigments & Additives Distributor',
    seoDescription:
      'Chrome and anti-corrosive pigments, zinc oxide, flame retardants, waxes, pigment pastes, carbon black and organoclay for paints and plastics.',
    supply: 'Sourced and supplied by Candor as a distributor.',
    image: pigmentsImage,
    imageAlt: 'Metal bowls filled with yellow, red, violet and pink pigment powders',
  },
];

const spec = (brightness: string, size: string): Spec[] => [
  { label: 'Brightness', value: brightness },
  { label: 'Micron size', value: size },
];

export const products: Product[] = [
  /* ------------------------------------------------------------ Industrial minerals */
  {
    slug: 'talc-soapstone',
    name: 'Talc / Soapstone',
    category: 'industrial-minerals',
    industries: ['plastics'],
    grades: [
      {
        name: 'Talc APS IP',
        brightness: '95 – 98',
        size: '10 µ',
        note: 'Specially for masterbatch',
      },
      { name: 'Fine Talc APS Super', brightness: '94 – 97', size: '700#' },
      { name: 'Fine Talc APS ST-10', brightness: '91 – 94', size: '10 µ' },
      { name: 'Fine Talc APS GT-10', brightness: '93 – 96', size: '700#' },
      { name: 'Fine Talc APS-50', brightness: '91 – 94', size: '700#' },
      { name: 'Fine Talc APS-40', brightness: '92 – 95', size: '700#' },
      { name: 'Fine Talc APS GT-40', brightness: 'Off colour', size: '300#' },
    ],
  },
  {
    slug: 'calcium-carbonate-domestic',
    name: 'Calcium Carbonate (Calcite), Domestic',
    category: 'industrial-minerals',
    grades: [
      { name: 'Carb APS-1010', brightness: '96 – 99', size: '2 µ' },
      { name: 'Carb APS-Super 2µ', brightness: '95 – 98', size: '2 µ' },
      { name: 'Carb APS-10µ', brightness: '94 – 97', size: '10 µ' },
      { name: 'Carb APS Super-50', brightness: '93 – 96', size: '20 µ' },
      { name: 'Marble Powder-10µ', brightness: '93 – 96', size: '10 µ' },
      { name: 'Carb APS C-50', brightness: '93 – 96', size: '700#' },
      { name: 'Carb APS C-40', brightness: '91 – 94', size: '400#' },
      { name: 'Carb APS 10µ CTD', brightness: '92 – 95', size: '10 µ' },
      { name: 'Carb APS 20µ CTD', brightness: '91 – 94', size: '20 µ' },
    ],
  },
  {
    slug: 'calcium-carbonate-imported',
    name: 'Calcium Carbonate (Calcite), Imported',
    category: 'industrial-minerals',
    grades: [{ name: 'APS Fine-08', brightness: '96 – 99', size: '1.2 µ' }],
    gradeNote: 'Coated grades available in 5 µ, 10 µ, 15 µ and 20 µ.',
  },
  {
    slug: 'dolomite',
    name: 'Dolomite',
    category: 'industrial-minerals',
    grades: [
      { name: 'Carb APS-DL 10µ', brightness: '94 – 97', size: '10 µ' },
      { name: 'Carb APS-DL 50', brightness: '92 – 95', size: '700#' },
      { name: 'Carb APS-DL 40', brightness: '92 – 95', size: '400#' },
      { name: 'Carb APS-DL 30', brightness: '90 – 93', size: '300#' },
    ],
  },
  {
    slug: 'white-whiting',
    name: 'White Whiting (Chalk Powder)',
    category: 'industrial-minerals',
    grades: [
      { name: 'Whiting Chalk APS-05', brightness: '93 – 96', size: '5 µ' },
      { name: 'Whiting Chalk APS-50', brightness: '93 – 96', size: '700#' },
    ],
  },
  {
    slug: 'quartz-silica',
    name: 'Quartz / Silica',
    category: 'industrial-minerals',
    grades: [
      { name: 'Silica APS-80 (Snow)', brightness: '92 – 95', size: '10 µ' },
      { name: 'Silica APS-50 (Super)', brightness: '87 – 90', size: '10 µ' },
      { name: 'Silica APS-40', brightness: '91 – 94', size: '300#' },
    ],
  },
  {
    slug: 'china-clay-kaolin',
    name: 'China Clay (Kaolin), Hydrous',
    category: 'industrial-minerals',
    grades: [
      { name: 'China APS-80', brightness: '78 – 81', size: '700#' },
      { name: 'China APS-40', brightness: '75 – 78', size: '400#' },
      { name: 'Coatgloss APS-90 (Levi.)', brightness: '82 – 85', size: '700#' },
      { name: 'White China PYJ', brightness: '90 – 94', size: '700#' },
    ],
  },
  {
    slug: 'calcined-kaolin',
    name: 'Calcined Kaolin',
    category: 'industrial-minerals',
    grades: [
      { name: 'APS Tex', brightness: '91 – 94', size: '2M = 60%' },
      { name: 'APS Tex-90 (Imp)', brightness: '93 – 96', size: '2M = 80%' },
      { name: 'APS Lite (Hydrophobic)', brightness: '91 – 94', size: '2 – 4 µ' },
      { name: 'APS Plast 33', brightness: '90 – 93', size: '2M = 70%' },
    ],
  },
  {
    slug: 'baryte',
    name: 'Baryte (Natural)',
    category: 'industrial-minerals',
    grades: [
      { name: 'Baryte APS ESSW', brightness: '90 – 94', size: '700#' },
      { name: 'Baryte APS SSW', brightness: '88 – 92', size: '700#' },
      { name: 'Baryte APS Super', brightness: '70 – 74', size: '300 – 700#' },
      { name: 'Baryte APS Off Colour' },
    ],
  },
  {
    slug: 'red-oxide',
    name: 'Red Oxide (Natural)',
    category: 'industrial-minerals',
    grades: [
      { name: 'Redox APS-500', size: '500#' },
      { name: 'Redox APS-240', size: '240#' },
    ],
  },
  {
    slug: 'mineral-grains',
    name: 'Grains',
    category: 'industrial-minerals',
    grades: [
      { name: 'Marble Grains', brightness: 'White', size: 'All sizes' },
      { name: 'Quartz (Silica) Grains', brightness: 'White / off-white', size: 'All sizes' },
    ],
  },
  {
    slug: 'other-minerals',
    name: 'Other Minerals',
    category: 'industrial-minerals',
    grades: [
      { name: 'Mica APS', size: '400#, 20 µ and 10 µ' },
      { name: 'Feldspar' },
      { name: 'Diatomaceous Earth' },
      { name: 'Bentonite' },
      { name: 'Hydrated & Quick Lime Powder' },
    ],
  },

  /* ------------------------------------------------------------- Specialty products */
  {
    slug: 'aps-pigments-90',
    name: 'APS Pigments-90',
    category: 'specialty-products',
    type: 'White pigment for TiO₂ reduction in water-based applications',
    specs: spec('95 – 98%', '0.5 – 0.8 µ'),
    properties:
      'For TiO₂ replacement up to 100%. Can make distemper and mid-PVC paint without TiO₂; in low-PVC paint it can replace up to 50%.',
    applications: [
      'Paints & coatings',
      'PVC cable and pipe',
      'Foam',
      'Adhesive-sealants',
      'Construction chemicals',
      'Ink',
      'Pigments',
    ],
    industries: ['paints-coatings', 'plastics', 'inks', 'construction-building', 'other'],
  },
  {
    slug: 'aps-optical-r',
    name: 'APS Optical-R',
    category: 'specialty-products',
    type: 'White pigment for TiO₂ reduction',
    specs: spec('95 – 98%', '0.5 – 0.8 µ'),
    properties: 'For TiO₂ replacement up to 50%.',
    applications: [
      'Solvent-based paints',
      'Powder coatings',
      'Coil coatings',
      'White and colour masterbatches',
      'PVC pipe and profile',
      'Rubber',
    ],
    industries: ['paints-coatings', 'plastics', 'rubber'],
  },
  {
    slug: 'aps-optical-uv',
    name: 'APS Optical-UV',
    category: 'specialty-products',
    type: 'White pigment with UV resistance',
    specs: spec('95 – 98%', '0.5 – 0.8 µ'),
    properties: 'For TiO₂ replacement up to 50%, with UV resistance.',
    applications: [
      'Solvent-based paints',
      'Powder coatings',
      'Coil coatings',
      'White and colour masterbatches',
      'PVC pipe and profile',
      'Rubber',
    ],
    industries: ['paints-coatings', 'plastics', 'rubber'],
  },
  {
    slug: 'aps-blankfix',
    name: 'APS Blankfix',
    category: 'specialty-products',
    type: 'High-performance synthetic BaSO₄',
    specs: spec('95 – 98%', '0.5 – 0.9 µ'),
    properties: 'Gives excellent dispersion and high gloss. Partial replacement of polymer.',
    applications: [
      'Solvent-based paints',
      'Powder coatings',
      'Coil coatings',
      'White and colour masterbatches',
      'PVC pipe and profile',
      'Rubber',
    ],
    industries: ['paints-coatings', 'plastics', 'rubber'],
  },
  {
    slug: 'aps-blankfix-90',
    name: 'APS Blankfix-90',
    category: 'specialty-products',
    type: 'High-performance Blankfix',
    specs: spec('95 – 98%', '0.5 – 0.9 µ'),
    properties: 'Gives excellent dispersion and high gloss. Partial replacement of polymer.',
    applications: [
      'Solvent-based paints',
      'Powder coatings',
      'Coil coatings',
      'White and colour masterbatches',
      'PVC pipe and profile',
      'Rubber',
    ],
    industries: ['paints-coatings', 'plastics', 'rubber'],
  },
  {
    slug: 'aps-gloss-90',
    name: 'APS Gloss-90',
    category: 'specialty-products',
    type: 'Ultrafine hydrous kaolin',
    specs: spec('86 – 89%', '0.1 – 0.2 µ'),
    properties: 'Works as a spacer and enhances dispersion and gloss.',
    applications: ['High-gloss solvent- and water-based paints', 'Ink', 'Pigments', 'Rubber'],
    industries: ['paints-coatings', 'rubber', 'inks'],
  },
  {
    slug: 'aps-hi-gloss',
    name: 'APS Hi-Gloss / Hi-Gloss GU',
    category: 'specialty-products',
    type: 'Sub-micron CaCO₃',
    specs: spec('96 – 98%', '0.6 – 0.9 µ'),
    properties: 'Better dispersion; enhances gloss and whiteness.',
    applications: [
      'High-gloss solvent- and water-based paints',
      'Plastic',
      'Rubber',
      'Ink',
      'Pigments',
      'Adhesive-sealant',
    ],
    industries: ['paints-coatings', 'plastics', 'rubber', 'inks', 'other'],
  },
  {
    slug: 'apsblock',
    name: 'APSBLOCK',
    category: 'specialty-products',
    type: 'Anti-blocking agent',
    specs: spec('88 – 94%', '4 – 6 µ'),
    properties: 'High clarity and excellent anti-blocking property.',
    applications: ['Paints', 'Plastics', 'Rubber'],
    industries: ['paints-coatings', 'plastics', 'rubber'],
  },
  {
    slug: 'aps-desiccant',
    name: 'APS Desiccant',
    category: 'specialty-products',
    type: 'Anti-moisture',
    specs: [
      { label: 'Appearance', value: 'White powder' },
      { label: 'Size', value: '400#' },
    ],
    properties: 'Excellent moisture absorbency.',
    applications: ['Plastics', 'Rubber'],
    industries: ['plastics', 'rubber'],
  },
  {
    slug: 'colored-silica-quartz',
    name: 'Colored Silica / Quartz',
    category: 'specialty-products',
    specs: [
      { label: 'Colours', value: '45 shades' },
      { label: 'Size', value: 'All grain sizes' },
    ],
    properties:
      'Stable, bright and glossy colour, with no effect of temperature, solvent or chemicals.',
    applications: ['Epoxy grouts', 'Flooring', 'Texture paints'],
    industries: ['paints-coatings', 'construction-building'],
  },
  {
    slug: 'apsil-zx',
    name: 'APSIL-ZX',
    category: 'specialty-products',
    type: 'Opacifier',
    specs: spec('93 – 96%', '2 – 4 µ'),
    properties: 'Improved opacity and low binder demand.',
    applications: ['TiO₂ replacement in paints', 'Paper', 'Adhesive-sealants', 'Lacquers'],
    industries: ['paints-coatings', 'other'],
  },

  /* ----------------------------------------------------------- Pigments & additives */
  {
    slug: 'iclay-21',
    name: 'ICLAY 21®',
    // The catalogue gives ICLAY 21 its own page without naming a category. It is filed
    // here because its packaging describes it as an "organoclay rheological additive".
    category: 'pigments-additives',
    type: 'Organoclay rheological additive',
    specs: [
      { label: 'Appearance', value: 'Cream white powder' },
      { label: 'Bulk density', value: '0.4 – 0.5 g/cm³' },
    ],
    applications: ['Paints and coatings', 'Industrial adhesive', 'Grease', 'Printing ink'],
    industries: ['paints-coatings', 'inks', 'other'],
    detail: {
      intro:
        'ICLAY 21® is based on quaternary ammonium modified hectorite bentonite clay chemistry. It can be used as a pre-gel or added directly as a dry powder.',
      seoTitle: 'ICLAY 21® Organoclay Additive',
      seoDescription:
        'ICLAY 21® organoclay rheological additive for coatings, inks, adhesives and grease, with specifications, dosage, shelf life and packaging.',
      image: iclayPowder,
      imageAlt: 'ICLAY 21 cream white powder on a black dish',
      gallery: [
        { image: iclayGel, alt: 'Translucent ICLAY 21 gel', caption: 'ICLAY 21® gel' },
        {
          image: iclayGrades,
          alt: 'Tubs and dishes of ICLAY 21E and ICLAY 21 powder side by side',
          caption: 'Two grades of ICLAY 21® powder',
        },
        { image: iclayBag, alt: 'White 25 kg bag of ICLAY 21', caption: 'ICLAY 21® 25 kg bag' },
        {
          image: iclayPallets,
          alt: 'Palletised cartons of ICLAY 21 in a warehouse',
          caption: 'Warehouse batch of ICLAY 21®',
        },
      ],
      specifications: [
        { label: 'Appearance', value: 'Cream white powder' },
        { label: 'Granularity (325 mesh)', value: '≥ 95%' },
        { label: 'Moisture H₂O (105 °C)', value: '0.5 – 3%' },
        { label: 'Pass viscosity (mPa·s)', value: '≥ 1.5' },
        { label: 'Loss on ignition (LOI)', value: '28 – 35%' },
        { label: 'Bulk density', value: '0.4 – 0.5 g/cm³' },
      ],
      advantages: [
        'Easy to disperse, with pre-gel consistency',
        'Easy to use directly in systems',
        'Easy to control viscosity',
        'Easy to control thixotropy',
        'Easy sag and settling control',
        'Easy to maintain flow and levelling',
      ],
      applications: [
        'Synthetic enamels & QD',
        'OEM & automotive refinish',
        'Pipeline coating',
        'High DFT epoxy coating',
        'Marine & anti-fouling coating',
        'Heavy-duty / industrial coating',
        'High-performance coating',
        'Silicon heat-resistance paint',
        '1K TPA, 2K PU & clear coating',
        'Anti-corrosive & wood coating',
        'Powder coating & aerosol spray',
        'Road marking paint',
        'Industrial adhesive',
        'Industrial grease & printing ink',
        'Oil-based drilling mud (fluid)',
      ],
      dosage: '0.1% – 2.0%, based on total formulation.',
      incorporation: [
        'As a 10% pre-gel: at any stage of the manufacturing process.',
        'As a direct dry powder: during the grinding process.',
      ],
      shelfLife: '24 months from the date of manufacturing.',
      packaging: '25 kg paper bag; 1250 kg pallet.',
    },
  },
  {
    slug: 'high-performance-chromes',
    name: 'High Performance Chromes',
    category: 'pigments-additives',
    specs: [{ label: 'Available as', value: 'Middle, Lemon, Scarlet, Primerose' }],
    applications: ['Paints & coatings', 'Masterbatches', 'PVC cable and pipe', 'FRP / GRP'],
    industries: ['paints-coatings', 'plastics', 'other'],
  },
  {
    slug: 'anti-corrosive-pigments',
    name: 'Anti-corrosive Pigments',
    category: 'pigments-additives',
    specs: [
      { label: 'Available as', value: 'Zinc Phosphate, Zinc Chromate, Zinc Tetroxy Chromate' },
    ],
    applications: [
      'Paints & coatings',
      'Anti-corrosive coatings',
      'Masterbatches',
      'PVC cable and pipe',
      'FRP',
    ],
    industries: ['paints-coatings', 'plastics', 'other'],
  },
  {
    slug: 'fluorescent-pigment',
    name: 'Fluorescent Pigment',
    category: 'pigments-additives',
    specs: [{ label: 'Available as', value: 'Lemon Yellow, Pink, Orange, Green and others' }],
    applications: ['Rubber', 'Plastics', 'FRP / GRP'],
    industries: ['plastics', 'rubber', 'other'],
  },
  {
    slug: 'zinc-oxide',
    name: 'Zinc Oxide',
    category: 'pigments-additives',
    specs: [{ label: 'Purity', value: 'More than 99.5% pure, with less heavy metals' }],
    applications: ['Zinc chrome pigments', 'Zinc stearate'],
    industries: ['other'],
  },
  {
    slug: 'flame-retardants',
    name: 'Flame Retardants / Smoke Suppressant',
    category: 'pigments-additives',
    specs: [{ label: 'Available as', value: 'ATH / MDH, Zinc Borate' }],
    applications: ['Cable', 'PVC sheet', 'FRP', 'SMC', 'Rubber', 'Paints'],
    industries: ['paints-coatings', 'plastics', 'rubber', 'other'],
  },
  {
    slug: 'wax-stearates',
    name: 'Wax & Stearates',
    category: 'pigments-additives',
    type: 'Processing aid',
    specs: [{ label: 'Available as', value: 'PE Wax, Amide Wax (wood sealer), Zinc Stearate' }],
    applications: [
      'Wood coating',
      'Ink',
      'PVC',
      'Masterbatches',
      'Paints',
      'Adhesive-sealant',
      'Road marking paint',
    ],
    industries: ['paints-coatings', 'plastics', 'inks', 'other'],
  },
  {
    slug: 'pigment-paste',
    name: 'Pigment Paste',
    category: 'pigments-additives',
    specs: [{ label: 'Available as', value: 'Water based, Polyester pigment paste' }],
    applications: ['Water-based paints & emulsions', 'Polyester (FRP)'],
    industries: ['paints-coatings', 'other'],
  },
  {
    slug: 'carbon-black',
    name: 'Carbon Black',
    category: 'pigments-additives',
    specs: [{ label: 'Available as', value: 'Powder form' }],
    applications: ['Paints', 'Construction chemical'],
    industries: ['paints-coatings', 'construction-building'],
  },
];

export const getCategory = (slug: CategorySlug) => categories.find((c) => c.slug === slug)!;
export const productsIn = (slug: CategorySlug) => products.filter((p) => p.category === slug);
export const productsFor = (industry: IndustrySlug) =>
  products.filter((p) => p.industries?.includes(industry));

/** Path of a product: its own page when it has one, otherwise its entry on the category page. */
export const productPath = (p: Product) =>
  p.detail ? `/products/${p.slug}/` : `/products/${p.category}/#${p.slug}`;
