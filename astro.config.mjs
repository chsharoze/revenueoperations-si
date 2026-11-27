// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://revenueoperations.si',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
