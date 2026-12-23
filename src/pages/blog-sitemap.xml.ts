/**
 * 블로그(blog.juyoungk09.dev)의 페이지 목록.
 * vercel.json이 blog.juyoungk09.dev/sitemap.xml 요청을 이 파일로 보냅니다.
 * 초안과, 글이 하나도 없을 때의 빈 목록 페이지는 넣지 않습니다.
 */
import type { APIRoute } from 'astro';
import { getPosts } from '../lib/posts';
import { blogUrl } from '../lib/links';

export const GET: APIRoute = async () => {
  const posts = (await getPosts()).filter((p) => !p.data.draft);
  const entries = posts.length
    ? [
        { loc: blogUrl('/'), lastmod: posts[0].data.updated ?? posts[0].data.date },
        ...posts.map((p) => ({ loc: blogUrl(`/${p.id}/`), lastmod: p.data.updated ?? p.data.date })),
      ]
    : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc><lastmod>${e.lastmod.toISOString().slice(0, 10)}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
