import type { APIRoute } from 'astro';
import { absoluteUrl } from '@/utils/url';

/**
 * Gives the sitemap its usual address. The page list itself is sitemap-0.xml, which the sitemap
 * integration writes at the end of every build.
 */
export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap><loc>${absoluteUrl('/sitemap-0.xml')}</loc></sitemap>
</sitemapindex>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
