/**
 * 포트폴리오(juyoungk09.dev)의 페이지 목록 (/sitemap.xml).
 * 블로그는 서브도메인이라 따로 있습니다 (blog-sitemap.xml.ts → blog.juyoungk09.dev/sitemap.xml).
 * 검토 전 초안(draft)은 검색 결과에 넣지 않으므로 빼 둡니다.
 */
import type { APIRoute } from 'astro';
import { getVisibleProjects } from '../lib/projects';
import { site } from '../site';

export const GET: APIRoute = async () => {
  const projects = (await getVisibleProjects()).filter((p) => !p.data.draft);
  const urls = [`${site.url}/`, ...projects.map((p) => `${site.url}/projects/${p.id}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
