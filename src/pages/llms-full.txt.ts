import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';

export const GET: APIRoute = async ({ site: base }) => {
  const origin = base!.origin;
  const posts = (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const out = [
    `# ${site.name}`,
    '',
    `${site.role} at ${site.company}. Website: ${origin}/`,
    '',
    '## About',
    ...site.bio.flatMap((p) => [p, '']),
    '## What I do',
    ...site.services.map((s) => `- **${s.title}:** ${s.text}`),
    '',
    '## Speaking and appearances',
    ...site.talks.map((t) => `- ${t.title} (${t.type}, ${t.event}, ${t.date}): ${t.url}`),
    '',
    '## How to connect',
    `- Contact form: ${origin}/connect/`,
    ...site.socials.map((s) => `- ${s.name}: ${s.url}`),
    '',
    '## Blog posts',
    ...posts.flatMap((p) => [
      `### ${p.data.title}`,
      `Published ${p.data.date.toISOString().slice(0, 10)} | ${origin}/blog/${p.id}/`,
      '',
      (p.body ?? '').trim(),
      '',
    ]),
  ];
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
