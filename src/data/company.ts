/**
 * Company facts. Everything here comes from the supplied product catalogue / company
 * profile or the approved website brief. Edit this file to update the whole site.
 */
export const company = {
  name: 'Candor Auto Technologies',
  tagline: 'Industrial products trading & distribution',
  description:
    'Trading and distribution of industrial minerals, specialty products, pigments and additives.',
  address: {
    lines: ['No.17, Selva Ganapathy Koil Street,', 'Narmadha Nagar, Ullagaram,'],
    city: 'Chennai',
    postalCode: '600 091',
    region: 'Tamil Nadu',
    country: 'India',
  },
  phone: { display: '+91 97911 73979', href: 'tel:+919791173979' },
  email: 'info@candorauto.in',
} as const;

/**
 * Picture shown when a page is shared on WhatsApp, LinkedIn, Facebook or X. These networks keep
 * their copy by address, so give a changed picture a new file name.
 */
export const shareImage = {
  path: '/social/candor-auto-technologies.jpg',
  type: 'image/jpeg',
  width: 1200,
  height: 630,
  alt: 'Candor Auto Technologies: Industrial Minerals, Specialty Products, Pigments & Additives. The logo and product range beside white mineral stones and bowls of coloured pigment.',
} as const;

/** "Business experience" section on the About page. */
export const leadership = {
  name: 'Ms. Akshitha Ramesh',
  statement:
    'Candor Auto Technologies is promoted by Ms. Akshitha Ramesh, who has more than 10 years of experience in minerals, engineered minerals and metal-based value-added products, and in their industrial applications.',
  source: 'Candor Auto Technologies company profile',
};

/** Facilities of ASSOCIATED companies. They do not belong to Candor. */
export const associatedFacilities = [
  { place: 'Udaipur, Rajasthan', site: 'RIICO Industrial Area' },
  { place: 'Vadodara, Gujarat', site: 'Industrial Estate' },
];

export const strengths = [
  {
    title: 'A range that covers the formulation',
    text: 'Fillers, extenders, white pigments, colour, processing aids and rheology control, available through one point of contact.',
  },
  {
    title: 'Technical queries answered',
    text: 'We support customers by helping to resolve their technical questions about products and grades.',
  },
  {
    title: 'Products for special requirements',
    text: 'Where a standard grade does not fit, tailor-made products can be developed for specific customer requirements.',
  },
  {
    title: 'Safety, health and environment in mind',
    text: 'New products and applications are developed with safety, health and environmental considerations in view.',
  },
];

/**
 * Vision and mission. Leave as null until the client approves the wording; the About
 * page shows the section automatically once both texts are filled in.
 */
export const visionMission: { vision: string; mission: string } | null = null;
