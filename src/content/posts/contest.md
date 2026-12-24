````markdown
---
title: 블로그 글 쓰는 방법 (예시)
description: 이 블로그에 글을 올리는 방법을 정리한 예시 글입니다. 목록과 검색 결과에 이 문장이 나옵니다.
date: 2026-12-22
# updated: 2026-12-30   # 크게 고쳤을 때만
tags: [블로그, Astro]
# cover: ./images/example.png   # 대표 이미지 (선택)
# coverAlt: 이미지 설명
draft: true
---

글은 `src/content/posts/` 폴더에 Markdown 파일로 씁니다.
파일 이름이 주소가 됩니다. `docker-on-rock5t.md`로 저장하면 `/blog/docker-on-rock5t/`에서 열립니다.

## 맨 위 정보

`---` 사이에 제목, 요약, 날짜, 태그를 적습니다.

- **title**: 글 제목입니다. 검색 결과 제목에도 쓰입니다.
- **description**: 한두 문장 요약입니다. 검색 결과 설명과 RSS에 들어갑니다.
- **date**: 처음 올린 날입니다. 목록은 이 날짜의 최신순으로 정렬됩니다.
- **draft**: `true`면 내 컴퓨터에서만 보입니다. 다 쓰면 이 줄을 지웁니다.

## 본문

소제목은 `##`로 씁니다. `##` 소제목이 세 개 이상이면 글 위에 목차가 자동으로 생깁니다.

코드는 언어 이름을 붙여 감싸면 색이 입혀집니다.

```ts
const posts = await getPosts();
console.log(`${posts.length}개의 글`);
```

이미지는 글 옆 `images` 폴더에 두고 `![설명](./images/파일.png)`처럼 넣습니다.

## 올리기

글을 커밋하고 푸시하면 배포됩니다. 첫 글이 올라가면 헤더 메뉴와 첫 화면에 블로그 입구가 생기고, 사이트맵과 RSS(`/rss.xml`)에도 자동으로 들어갑니다.

````