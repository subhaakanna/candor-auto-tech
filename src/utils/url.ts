import type { CategorySlug } from '@/data/products';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Turns a root-relative path into one that respects the configured base path. */
export function href(path: string): string {
  const [, pathname = '/', suffix = ''] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  const slashed = isFile || pathname.endsWith('/') ? pathname : `${pathname}/`;
  return `${BASE}${slashed}${suffix}`;
}

/** Full address with the domain, for sharing tags, structured data and the sitemap. */
export const absoluteUrl = (path: string) => new URL(href(path), import.meta.env.SITE).href;

/** Contact page link that pre-selects a category and/or product in the enquiry form. */
export function enquiryHref(
  options: { category?: CategorySlug; product?: string; industry?: string } = {},
): string {
  const params = new URLSearchParams();
  if (options.category) params.set('category', options.category);
  if (options.product) params.set('product', options.product);
  if (options.industry) params.set('industry', options.industry);
  const query = params.toString();
  return href(`/contact${query ? `/?${query}` : '/'}#enquiry`);
}
