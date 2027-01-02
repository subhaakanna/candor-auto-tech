import type { APIRoute } from 'astro';
import { absoluteUrl } from '@/utils/url';

/** Generated so the sitemap address always follows the configured site and base path. */
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
