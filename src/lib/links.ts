/**
 * 포트폴리오(juyoungk09.dev)와 블로그(blog.juyoungk09.dev)는 같은 빌드에서 나오지만 주소가 다릅니다.
 * 블로그 서브도메인에서는 "/"가 블로그 첫 화면이라, 서로 오가는 링크는 배포에서 전체 주소를 써야 합니다.
 * 개발 서버(pnpm dev)에서는 한 주소에서 다 보이도록 상대 주소를 씁니다.
 * 주소를 나누는 규칙은 vercel.json에 있습니다.
 */
import { site } from '../site';

const prod = import.meta.env.PROD;

/** 포트폴리오 쪽 링크. 예: siteHref('/#contact') */
export const siteHref = (path: string) => (prod ? `${site.url}${path}` : path);

/** 블로그 쪽 링크. path는 블로그 안의 경로. 예: blogHref('/'), blogHref('/docker/') */
export const blogHref = (path = '/') => (prod ? `${site.blogUrl}${path}` : `/blog${path}`);

/** 블로그 페이지의 대표 주소 (canonical). 개발 중에도 항상 서브도메인입니다. */
export const blogUrl = (path = '/') => `${site.blogUrl}${path}`;
