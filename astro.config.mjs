import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Live custom domain.
export default defineConfig({
  site: 'https://aaronlacey.com',
  integrations: [sitemap()],
});
