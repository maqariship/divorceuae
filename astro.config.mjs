import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';
import { readFileSync } from 'node:fs';

// Last edit date per route, written by scripts/gen-lastmod.mjs from git history.
const lastmod = JSON.parse(readFileSync(new URL('./src/data/lastmod.json', import.meta.url), 'utf8'));

export default defineConfig({
  site: 'https://divorceu.ae',
  trailingSlash: 'always',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => {
        const p = decodeURIComponent(page);
        return (
          // The root only 301s to /en/, so it does not belong in the sitemap
          new URL(page).pathname !== '/' &&
          !p.includes('/thank-you') &&
          !p.includes('/404') &&
          !p.includes('/disclaimer') &&
          !p.includes('/privacy') &&
          !p.includes('إخلاء-المسؤولية') &&
          !p.includes('سياسة-الخصوصية') &&
          // Off-topic dream-interpretation pages are noindexed
          !p.includes('/en/dreaming-about-divorce-meaning/') &&
          !p.includes('تفسير-الطلاق-في-المنام')
        );
      },
      serialize(item) {
        const date = lastmod[decodeURIComponent(new URL(item.url).pathname)];
        if (date) item.lastmod = date;
        return item;
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
});
