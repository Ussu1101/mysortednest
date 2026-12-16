import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeImgWebp from './scripts/rehype-img-webp.mjs';

export default defineConfig({
  site: 'https://mysortednest.life',
  output: 'static',
  integrations: [sitemap({ filter: (page) => !/(?:\/\d+|\/search)\/$/.test(new URL(page).pathname) })],
  // Cannibalizer cleanup 2026-12-15: duplicate-topic articles merged into
  // the stronger original (inbound links + pins). Static host, so Astro
  // emits meta-refresh redirect pages for these.
  redirects: {
    '/blog/small-apartment-balcony-storage-ideas': '/blog/apartment-balcony-storage-ideas/',
    '/blog/board-game-storage-small-apartments': '/blog/board-game-storage-ideas-small-apartments/',
    '/blog/jewelry-storage-small-spaces': '/blog/jewelry-organization-ideas-small-spaces/',
    '/blog/craft-supply-storage-small-apartments': '/blog/craft-supply-organization-ideas-small-spaces/',
    '/blog/small-kitchen-spice-storage-ideas': '/blog/small-kitchen-spice-organization-ideas/',
    '/blog/small-bedroom-nightstand-storage-ideas': '/blog/small-bedroom-nightstand-organization-ideas/',
    '/blog/mudroom-organization-ideas': '/blog/small-mudroom-ideas-apartments/',
    '/blog/craft-supplies-storage-small-apartments': '/blog/craft-supply-organization-ideas-small-spaces/',
  },
  markdown: {
    // Rewrites article-body <img> tags to their WebP twins + width/height.
    rehypePlugins: [rehypeImgWebp],
  },
});
