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
    '/blog/small-kitchen-spice-storage-ideas': '/blog/spice-storage-ideas-small-kitchens/',
    '/blog/small-bedroom-nightstand-storage-ideas': '/blog/small-bedroom-nightstand-organization-ideas/',
    '/blog/mudroom-organization-ideas': '/blog/small-mudroom-ideas-apartments/',
    '/blog/craft-supplies-storage-small-apartments': '/blog/craft-supply-organization-ideas-small-spaces/',          '/blog/kitchen-gadget-storage-ideas-small-kitchens': '/blog/small-kitchen-utensil-organization-ideas/',     '/blog/best-pull-out-trash-can-under-cabinet-2026': '/blog/kitchen-trash-bin-ideas-tiny-kitchens/',     '/blog/tiny-bathroom-storage-ideas-without-drilling': '/blog/small-bathroom-storage-ideas-renters/',     '/blog/lazy-susan-kitchen-organization-ideas': '/blog/blind-corner-kitchen-cabinet-storage-ideas/',     '/blog/best-under-sink-organizers-small-kitchens-2026': '/blog/under-sink-kitchen-organization-ideas/',     '/blog/dish-rack-ideas-tiny-kitchens': '/blog/small-kitchen-dish-drying-rack-ideas/',     '/blog/best-drawer-organizers-small-apartment-2026': '/blog/kitchen-drawer-organization-tiny-drawers/',     '/blog/best-over-toilet-storage-small-bathrooms-2026': '/blog/over-toilet-storage-ideas-small-bathrooms/',     '/blog/under-sink-storage-ideas-small-kitchens': '/blog/under-sink-kitchen-organization-ideas/',
    '/blog/bathroom-storage-ideas': '/blog/small-bathroom-storage-ideas/',
    '/blog/tiny-bathroom-organization-ideas': '/blog/small-bathroom-storage-ideas/',
    '/blog/small-pantry-organization-ideas': '/blog/small-apartment-pantry-organization-ideas/',
    '/blog/garage-storage-ideas': '/blog/small-garage-organization-ideas/',
    '/blog/kids-toy-storage-small-apartments': '/blog/kids-toy-storage-ideas-small-living-rooms/',
    '/blog/small-bathroom-countertop-organization-ideas': '/blog/small-bathroom-counter-organization-ideas/',
    '/blog/pantry-organization-bins': '/blog/small-apartment-pantry-organization-ideas/',
    '/blog/kids-room-organization-ideas': '/blog/kids-bedroom-storage-ideas-small-rooms/',
    '/blog/small-bathroom-storage-ideas-ikea': '/blog/small-bathroom-storage-ideas/',
    '/blog/garage-organization-ideas-on-a-budget': '/blog/small-garage-organization-ideas/',
    '/blog/garage-storage-ideas-diy': '/blog/small-garage-organization-ideas/',
    '/blog/studio-apartment-organization-ideas': '/blog/studio-apartment-organization-zones/',
    '/blog/entryway-organization-ideas': '/blog/small-entryway-organization-ideas-no-foyer/',
    '/blog/ikea-garage-storage-ideas': '/blog/small-garage-organization-ideas/',
    '/blog/small-laundry-room-organization-ideas-families': '/blog/laundry-room-organization-ideas/',
    '/blog/laundry-room-organization-ikea': '/blog/laundry-room-organization-ideas/',
    '/blog/small-apartment-cleaning-supply-storage-ideas': '/blog/cleaning-supplies-storage-small-apartments/',
    '/blog/sports-equipment-storage-small-apartments': '/blog/sports-gear-storage-small-apartments/',
    '/blog/small-makeup-organization-ideas': '/blog/makeup-storage-small-bathrooms/',
    '/blog/home-workout-equipment-storage-small-apartments': '/blog/small-home-gym-storage-ideas-apartments/',
    '/blog/small-laundry-room-iron-storage-ideas': '/blog/small-apartment-ironing-board-storage-ideas/',
    '/blog/coat-closet-organization-ideas': '/blog/hall-closet-organization-ideas-small/',
    '/blog/small-kitchen-spice-organization-ideas': '/blog/spice-storage-ideas-small-kitchens/',
    '/blog/small-dresser-organization-ideas-tiny-bedrooms': '/blog/small-bedroom-dresser-organization-ideas/',
    '/blog/small-bedroom-storage-ideas-ikea': '/blog/small-bedroom-storage-ideas/',
    '/blog/small-linen-closet-bed-sheet-storage-ideas': '/blog/tiny-linen-closet-organization-ideas/',
    '/blog/sneaker-storage-ideas-small-apartments': '/blog/shoe-storage-ideas-small-apartments/',
    '/blog/christmas-decoration-storage-small-apartments': '/blog/holiday-decoration-storage-ideas-small-apartments/',
  },
  markdown: {
    // Rewrites article-body <img> tags to their WebP twins + width/height.
    rehypePlugins: [rehypeImgWebp],
  },
});
