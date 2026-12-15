---
# ⚠ 초안 (draft): README, package.json, docker-compose.yml만 보고 자동으로 작성했습니다.
# 공개 전에 직접 확인하세요:
#   - work 폴더에 있어서 의뢰받은 작업일 수 있습니다. 의뢰인 허락 없이 공개하지 마세요.
#   - README에 "최적화 알고리즘이 아직 제대로 구현되지 않음"이라고 되어 있습니다.
#     완성도를 어떻게 소개할지 정하세요 (지금은 "진행 중"으로 적었습니다).
#   - 역할, 개인/팀, 기간, 링크, 대표 이미지
# 확인이 끝나면 draft: true 줄을 지우세요.
draft: true
title: Slice
summary: 필름 조각을 원단 위에 배치해 버려지는 면적을 줄이는 재단 계획 웹 서비스입니다. 아직 만드는 중입니다.
role: "TODO: 역할 확인 (예: 프론트엔드와 API 서버 개발)"
team: "TODO: 개인 / 팀 / 외주 확인"
period: "TODO: 기간"
tags: [C#, .NET 8, React, TypeScript, Konva, Docker Compose]
links: []
kind: web
color: "#2b2a27"
order: 3
---

<!-- 초안: README와 폴더 구조 기준입니다. -->

## 어떤 서비스인가

필요한 필름 조각의 크기와 수량을 입력하면, 원단(롤) 위에 조각을 배치해 **버려지는 면적을 줄이는 재단 계획**을 만들어 주는 서비스입니다.
배치 알고리즘은 MaxRects 방식을 사용합니다. 현재 알고리즘을 다듬는 중입니다.

## 구성

- **API 서버**: .NET 8 (C#). API, 핵심 로직(Core), 공용 모델(Shared), 테스트 프로젝트로 나눈 구조.
- **프론트엔드**: React + TypeScript + Vite. 배치 결과를 Konva 캔버스로 그려 보여 주고,
  입력 폼은 react-hook-form + Zod로 검증, 서버 통신은 TanStack Query.
- **실행**: 프론트엔드와 백엔드를 각각 Docker 이미지로 만들고 Docker Compose 한 번으로 띄웁니다.
