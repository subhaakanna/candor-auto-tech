// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Deployment address. Nothing else in the project hardcodes a domain or a
 * repository name, so these two variables are the only things to change:
 *
 *   SITE_URL   origin only, e.g. https://www.example.com
 *   BASE_PATH  sub-folder, e.g. /candor-auto-technologies (empty on a custom domain)
 *
 * The GitHub Actions workflow fills both in from the repository's Pages settings.
 */
const site = process.env.SITE_URL || 'https://candorauto.in';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  // Keep the spaces between inline elements (the default setting removes them at line breaks).
  compressHTML: true,
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  vite: {
    plugins: [tailwindcss()],
    // Styles used by a single page go into that page when small, so they cost no extra request.
    build: { assetsInlineLimit: 8192 },
  },
  // Google Fonts are downloaded at build time and served from this site.
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-manrope',
      weights: ['600 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Source Sans 3',
      cssVariable: '--font-source-sans',
      weights: ['400 700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
