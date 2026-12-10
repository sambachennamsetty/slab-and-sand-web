// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // PLACEHOLDER domain until it is bought. The GitHub Pages preview build sets SITE_URL and BASE_PATH.
  site: process.env.SITE_URL ?? 'https://slabandsand.com',
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
