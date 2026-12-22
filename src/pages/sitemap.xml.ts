/**
 * 검색엔진에 알려 줄 페이지 목록 (/sitemap.xml).
 * 검토 전 초안(draft)은 검색 결과에 넣지 않으므로 빼 둡니다.
 */
import type { APIRoute } from 'astro';
import { getVisibleProjects } from '../lib/projects';
import { getPosts } from '../lib/posts';
import { site } from '../site';

type Entry = { loc: string; lastmod?: Date };

export const GET: APIRoute = async () => {
  const projects = (await getVisibleProjects()).filter((p) => !p.data.draft);
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const entries: Entry[] = [
    { loc: `${site.url}/` },
    ...projects.map((p) => ({ loc: `${site.url}/projects/${p.id}/` })),
    // 글이 하나도 없으면 빈 목록 페이지라 넣지 않습니다.
    ...(posts.length ? [{ loc: `${site.url}/blog/`, lastmod: posts[0].data.updated ?? posts[0].data.date }] : []),
    ...posts.map((p) => ({ loc: `${site.url}/blog/${p.id}/`, lastmod: p.data.updated ?? p.data.date })),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map((e) =>
    e.lastmod
      ? `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod.toISOString().slice(0, 10)}</lastmod></url>`
      : `  <url><loc>${e.loc}</loc></url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
