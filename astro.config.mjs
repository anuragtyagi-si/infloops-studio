import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.SITE_URL || 'https://anuragtyagi-si.github.io',
  base: process.env.BASE_PATH || '/infloops-studio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: { plugins: [tailwind()], build: { assetsInlineLimit: 0 } },
  build: { inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
});
