import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeImgWebp from './scripts/rehype-img-webp.mjs';

export default defineConfig({
  site: 'https://mysortednest.life',
  output: 'static',
  integrations: [sitemap()],
  redirects: {
    '/blog/small-apartment-balcony-storage-ideas': '/blog/apartment-balcony-storage-ideas/',
    '/blog/board-game-storage-small-apartments': '/blog/board-game-storage-ideas-small-apartments/',
    '/blog/jewelry-storage-small-spaces': '/blog/jewelry-organization-ideas-small-spaces/',
    '/blog/craft-supply-storage-small-apartments': '/blog/craft-supply-organization-ideas-small-spaces/',
  },
  markdown: {
    rehypePlugins: [rehypeImgWebp],
  },
});
