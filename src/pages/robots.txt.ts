import type { APIRoute } from 'astro';
import { href } from '@/utils/url';

/** Generated so the sitemap address always follows the configured site and base path. */
export const GET: APIRoute = ({ site }) =>
  new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${new URL(href('/sitemap-index.xml'), site).href}\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
