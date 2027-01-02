/**
 * Structured data (schema.org) that search engines read. Every value comes from the same data
 * files as the visible pages. Prices, ratings, opening hours and social profiles are left out
 * because none has been supplied. The breadcrumb list is in components/common/Breadcrumb.astro.
 */
import logo from '@/assets/images/branding/candor-logo.png';
import { company } from '@/data/company';
import { productPath, type Product } from '@/data/products';
import { absoluteUrl } from './url';

export type SchemaNode = Record<string, unknown>;

const home = absoluteUrl('/');
const organisationId = `${home}#organization`;
const { address } = company;

/** Who runs the site. Repeated on every page, so any page can be understood alone. */
export const siteSchema: SchemaNode[] = [
  {
    '@type': 'Organization',
    '@id': organisationId,
    name: company.name,
    description: company.description,
    url: home,
    logo: {
      '@type': 'ImageObject',
      url: new URL(logo.src, home).href,
      width: logo.width,
      height: logo.height,
    },
    email: company.email,
    telephone: company.phone.display,
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.lines.join(' ').replace(/,$/, ''),
      addressLocality: address.city,
      postalCode: address.postalCode,
      addressRegion: address.region,
      addressCountry: 'IN',
    },
  },
  {
    '@type': 'WebSite',
    '@id': `${home}#website`,
    name: company.name,
    url: home,
    inLanguage: 'en-IN',
    publisher: { '@id': organisationId },
  },
];

/**
 * For a product with a page of its own. No picture is listed while the rights to the ICLAY 21
 * photos are unconfirmed (see docs/image-licence-audit.md).
 */
export function productSchema(product: Product): SchemaNode {
  const url = absoluteUrl(productPath(product));
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.detail?.intro,
    category: product.type,
    url,
    additionalProperty: product.detail?.specifications?.map(({ label, value }) => ({
      '@type': 'PropertyValue',
      name: label,
      value,
    })),
  };
}
