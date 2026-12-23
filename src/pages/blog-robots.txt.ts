/**
 * 블로그 서브도메인용 robots.txt.
 * vercel.json이 blog.juyoungk09.dev/robots.txt 요청을 이 파일로 보냅니다.
 * (포트폴리오의 robots.txt는 public/robots.txt)
 */
import type { APIRoute } from 'astro';
import { blogUrl } from '../lib/links';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${blogUrl('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
