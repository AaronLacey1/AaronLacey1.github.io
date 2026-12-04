import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

// Generated at build time, so it always matches the site's current content.
export const GET: APIRoute = async ({ site: base }) => {
  const origin = base!.origin;
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.role} at ${site.company}. Helps real estate agents, teams and brokers grow through strategy, marketing, technology and AI.`,
    '',
    `${site.name} is a speaker and educator on real estate marketing, technology, AI search visibility and business growth. Full details for AI tools are in ${origin}/llms-full.txt.`,
    '',
    '## Pages',
    `- [Home](${origin}/): About ${site.name}, what he does, speaking appearances, and latest Instagram posts`,
    `- [Blog](${origin}/blog/): Practical writing on marketing, technology and AI for real estate professionals`,
    `- [Connect](${origin}/connect/): Contact form for strategy sessions and speaking or training requests`,
    '',
    '## Blog posts',
    ...posts.map((p) => `- [${p.data.title}](${origin}/blog/${p.id}/): ${p.data.description}`),
    '',
    '## Speaking and appearances',
    ...site.talks.map((t) => `- [${t.title}](${t.url}): ${t.type}, ${t.event}, ${t.date}`),
    '',
    '## Profiles',
    ...site.socials.map((s) => `- [${s.name}](${s.url})`),
    '',
    '## Optional',
    `- [Full text for AI tools](${origin}/llms-full.txt): Complete bio, services and blog post text`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
