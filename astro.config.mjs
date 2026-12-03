import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` to your custom domain (e.g. https://aaronlacey.com) when you have one.
export default defineConfig({
  site: 'https://aaronlacey1.github.io',
  integrations: [sitemap()],
});
