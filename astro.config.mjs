// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL is set by the GitHub Pages workflow (.github/workflows/deploy.yml),
// so the test address and the final domain each get correct links.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.happyspacewellbeing.com',
  // Old Squarespace address, kept working (GitHub Pages has no server redirects).
  redirects: { '/hizmetler': '/deneyimler/' },
  trailingSlash: 'always',
  build: { format: 'directory' },
  i18n: {
    locales: ['tr', 'en'],
    defaultLocale: 'tr',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/admin/'),
      i18n: { defaultLocale: 'tr', locales: { tr: 'tr-TR', en: 'en-GB' } },
    }),
  ],
  image: { responsiveStyles: false },
});
