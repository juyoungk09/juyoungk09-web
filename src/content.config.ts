import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 프로젝트 한 개 = src/content/projects/ 안의 Markdown 파일 한 개.
 * 파일 이름이 주소가 됩니다 (예: estimeet.md → /projects/estimeet/).
 * 바로 아래 파일만 읽습니다. expired/ 같은 하위 폴더에 옮긴 파일은 내린 프로젝트로 보고 건너뜁니다.
 * (하위 폴더 파일은 id가 "expired/amply"처럼 /가 들어가 [id] 주소로 만들 수 없어 빌드가 깨집니다.)
 */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      /** 카드와 상세 페이지 제목 */
      title: z.string(),
      /** 카드에 들어가는 한 줄 요약 */
      summary: z.string(),
      /** 내가 맡은 역할 (예: "앱·백엔드 전체 개발") */
      role: z.string(),
      /** 작업 형태 (예: "개인 프로젝트", "3인 팀", "외주") */
      team: z.string().optional(),
      /** 기간 (예: "2026.09 – 2026.10") */
      period: z.string(),
      /** 기술 태그 */
      tags: z.array(z.string()).default([]),
      /** 데모·GitHub·스토어 등 링크 */
      links: z
        .array(z.object({ label: z.string(), href: z.url() }))
        .default([]),
      /** 대표 이미지 (파일 옆에 두고 상대 경로로, 예: ./images/estimeet.png). 없으면 자리 표시가 나옵니다. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /**
       * 어디에 놓을지: app = 첫 화면 홈 화면의 앱 아이콘, web = 웹 서비스 브라우저 탭,
       * widget = 첫 화면 위젯 데모(Ember). widget은 목록에 따로 들어가지 않고 위젯 아래 링크로 열립니다.
       */
      kind: z.enum(['app', 'web', 'widget']).default('web'),
      /** 앱 아이콘과 상세 페이지 윗부분 색 (예: "#0A0A0B") */
      color: z.string().default('#2b2a27'),
      /** 앱 아이콘 이미지 (정사각형). 없으면 이름 첫 글자로 만듭니다. */
      icon: image().optional(),
      /** 정렬 순서 (작을수록 앞) */
      order: z.number().default(100),
      /** true면 검토 전 초안. site.showDrafts가 false면 숨겨집니다. */
      draft: z.boolean().default(false),
    }),
});

/**
 * 블로그 글 하나 = src/content/posts/ 안의 Markdown 파일 하나.
 * 파일 이름이 주소가 됩니다 (예: docker-on-rock5t.md → /blog/docker-on-rock5t/).
 */
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      /** 글 제목 */
      title: z.string(),
      /** 목록과 검색 결과에 나오는 한두 문장 요약 */
      description: z.string(),
      /** 처음 올린 날 (예: 2026-12-22) */
      date: z.coerce.date(),
      /** 크게 고친 날. 있으면 "수정"으로 표시하고 검색엔진에도 알립니다. */
      updated: z.coerce.date().optional(),
      /** 태그 */
      tags: z.array(z.string()).default([]),
      /** 대표 이미지 (파일 옆에 두고 상대 경로로) */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** true면 초안. 개발 서버(pnpm dev)에서만 보이고 배포에는 빠집니다. */
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects, posts };
