/**
 * 블로그 RSS (/rss.xml). 네이버 서치어드바이저와 RSS 리더가 읽습니다.
 * 초안은 들어가지 않습니다 (배포 빌드 기준).
 */
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { blog } from '../data/sections';
import { site, isTodo } from '../site';
import { blogUrl } from '../lib/links';

const escape = (s: string) =>
  s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const owner = isTodo(site.name) ? site.role : site.name;
  const items = posts
    .map((p) => {
      const url = blogUrl(`/${p.id}/`);
      return `    <item>
      <title>${escape(p.data.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${p.data.date.toUTCString()}</pubDate>
      <description>${escape(p.data.description)}</description>
${p.data.tags.map((t) => `      <category>${escape(t)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${owner} ${blog.title}`)}</title>
    <link>${blogUrl('/')}</link>
    <description>${escape(blog.intro || site.headline)}</description>
    <language>ko</language>
    <atom:link href="${blogUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
${posts[0] ? `    <lastBuildDate>${(posts[0].data.updated ?? posts[0].data.date).toUTCString()}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
