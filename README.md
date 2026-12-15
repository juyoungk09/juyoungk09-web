# portfolio-site

웹·앱 외주용 소개 페이지. Astro(정적 사이트) + Tailwind CSS + TypeScript.

## 실행

```bash
pnpm install
pnpm dev       # http://localhost:4321 개발 서버
pnpm build     # 타입 검사(astro check) 후 dist/ 에 빌드
pnpm preview   # 빌드 결과 미리 보기
```

## 고칠 곳

| 무엇 | 파일 |
|---|---|
| 이름, 한 줄 소개, 이메일, GitHub, 크몽 등 개인 정보 | `src/site.ts` |
| 가능한 작업 · 기술 · 진행 방식 · 준비 중 작품 문구 | `src/data/sections.ts` |
| 프로젝트 (한 개 = Markdown 파일 한 개) | `src/content/projects/*.md` |
| 색 · 글꼴 | `src/styles/global.css` |

`src/site.ts`에서 `TODO:`로 시작하는 값은 화면에 노란 표시로 나옵니다. 공개 전에 모두 채우세요.

### 프로젝트 추가

`src/content/projects/` 에 `새-프로젝트.md` 파일을 만들면 카드와 상세 페이지(`/projects/새-프로젝트/`)가 생깁니다.

```md
---
title: 프로젝트 이름
summary: 카드에 들어갈 한 줄 요약
role: 맡은 역할 (예: 기획·앱·서버 전체)
team: 개인 프로젝트        # 선택
period: 2026.09 – 2026.10
tags: [Kotlin, Go, Docker]
links:                    # 선택
  - { label: GitHub, href: https://github.com/... }
  - { label: 데모, href: https://... }
cover: ./images/my-project.png   # 선택, 없으면 자리 표시
coverAlt: 메인 화면              # 선택
order: 1                  # 작을수록 앞
---

상세 페이지 본문 (Markdown)
```

`cover` 이미지가 있는 프로젝트는 메인 화면 위쪽에 화면이 크게 나오고, 없는 프로젝트는 아래 목록에 한 줄로 나옵니다.
이미지는 `src/content/projects/images/`에 두면 빌드할 때 크기별 webp로 자동 변환됩니다.
지금 있는 `amply.png`, `moemoe.png`는 각 프로젝트의 빌드 결과를 로컬에서 띄워 찍은 화면입니다.

### 초안 프로젝트 (draft)

지금 들어 있는 다섯 프로젝트는 각 저장소의 README와 빌드 파일만 보고 만든 **초안**입니다(`draft: true`).
각 파일 맨 위 주석에 확인할 점이 적혀 있습니다. 설명·역할·공개 여부를 확인한 뒤 `draft: true` 줄을 지우세요.

- `src/site.ts`의 `showDrafts`가 `true`면 초안도 "검토 전 초안" 표시와 함께 보입니다 (지금 상태).
- 공개 배포 전에는 초안을 모두 정리하거나 `showDrafts: false`로 바꾸세요.

## 배포

Rock 5T(arm64) 홈서버에서 Docker로 띄우는 것을 기준으로 합니다. `Dockerfile`은 Node로 빌드한 뒤
정적 파일만 Caddy 이미지(`caddy:2-alpine`, 멀티 아키텍처)에 담아 **8080 포트**로 서빙합니다.

```bash
# Rock 5T에서 (저장소를 받아 둔 폴더)
docker build -t portfolio-site .
docker run -d --name portfolio --restart unless-stopped -p 8080:8080 portfolio-site
```

다른 PC(x86)에서 arm64 이미지를 만들어 옮기려면:

```bash
docker buildx build --platform linux/arm64 -t portfolio-site:arm64 --load .
```

- HTTPS는 앞단에서 처리한다고 보고 컨테이너는 HTTP만 엽니다. Cloudflare Tunnel이나 리버스 프록시(Caddy 등)를
  `http://<서버>:8080` 으로 연결하세요.
- 배포 주소가 정해지면 `src/site.ts`의 `url`을 채운 뒤 다시 빌드하세요 (canonical·OG 주소에 쓰입니다).
- 서버 설정(캐시, 404 페이지)은 `Caddyfile`에 있습니다.
