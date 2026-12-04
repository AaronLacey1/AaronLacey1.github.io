import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';
import fs from 'node:fs';

// Post dates come from each post's front matter so the sitemap's "last updated" values are accurate.
const postDates = {};
for (const f of fs.readdirSync('src/content/blog')) {
  const m = fs.readFileSync(`src/content/blog/${f}`, 'utf8').match(/^date:\s*(\S+)/m);
  if (m) postDates[f.replace(/\.md$/, '')] = new Date(m[1]);
}
const latestPost = new Date(Math.max(0, ...Object.values(postDates).map(Number)));

// Live custom domain.
export default defineConfig({
  site: 'https://aaronlacey.com',
  integrations: [
    sitemap({
      serialize(item) {
        const path = new URL(item.url).pathname;
        const post = path.match(/^\/blog\/([^/]+)\/$/);
        const d = post && postDates[post[1]] ? postDates[post[1]] : path === '/blog/' ? latestPost : new Date();
        return { ...item, lastmod: d.toISOString() };
      },
    }),
  ],
  markdown: {
    rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }]],
  },
});
