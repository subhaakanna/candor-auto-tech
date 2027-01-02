import type { APIRoute } from 'astro';
import { company } from '@/data/company';
import { href } from '@/utils/url';

/** Name and icon used when someone saves the site to a phone's home screen. */
export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: company.name,
      short_name: 'Candor',
      start_url: href('/'),
      display: 'browser',
      background_color: '#ffffff',
      theme_color: '#092b50',
      icons: [{ src: href('/favicon-192.png'), sizes: '192x192', type: 'image/png' }],
    }),
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
