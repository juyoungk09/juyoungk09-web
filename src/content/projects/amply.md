---
# ⚠ 초안 (draft): README와 package.json만 보고 자동으로 작성했습니다.
# 공개 전에 직접 확인하세요:
#   - 설명이 맞는지, 역할(혼자 했는지 / 팀인지)이 맞는지
#   - 공개해도 되는 프로젝트인지 (README의 "모든 프로젝트에서 공통으로 구현하는 회원 관리"라는
#     문구로 보아 수업·과제일 수 있습니다)
#   - README의 기능 명세 중 실제로 완성된 기능만 남기기
#   - 기간, 링크(GitHub·데모), 대표 이미지
# 확인이 끝나면 draft: true 줄을 지우세요.
draft: true
title: Amply
summary: 기타 연주를 분석하고 연습곡과 연습 기록을 관리하는 웹 서비스입니다.
role: "TODO: 역할 확인 (예: 프론트엔드와 API 서버 개발)"
team: "TODO: 개인 / 팀 확인"
period: "TODO: 기간"
tags: [React, TypeScript, Web Audio API, Tailwind CSS, NestJS, Prisma, MySQL]
links: []
# 화면: client/dist 빌드를 로컬에서 띄워 찍은 첫 화면입니다. 공개해도 되는지 확인하세요.
cover: ./images/amply.png
coverAlt: Amply 첫 화면. 왼쪽에 세로로 AMPLY 로고, 가운데에 "연주를 직접 확인해보세요." 제목과 ANALYZE, TUNER, METRONOME, TRACK, RECORD 메뉴
kind: web
color: "#15151f"
order: 2
---

<!-- 초안: 아래 내용은 README의 기능 명세 기준입니다. 실제로 구현된 것만 남기세요. -->

## 어떤 서비스인가

기타 연주자가 자신의 연주를 분석하고, 연습곡과 연습 기록을 관리하며, 연습 도구를 쓸 수 있는 웹 서비스입니다.

## 주요 기능

- **음향 분석**: 마이크·오디오 인터페이스 입력을 Web Audio API로 받아 파형, 주파수(FFT), 음량, 음정을 보여 주고 결과를 저장합니다.
- **연습 도구**: 메트로놈(박자 설정), 기타 튜너(Standard, Drop D 등 튜닝 선택).
- **연습곡 관리**: 목표 BPM, 튜닝, 난이도, 연습 상태(예정·진행·완료)를 기록합니다.
- **연습 기록과 통계**: 날짜별·곡별 기록, 주간 연습 시간 통계, 목표 설정.
- **녹음과 비교**: 연주 녹음, 구간 반복, 재생 속도 조절, 이전 연주와 비교.

## 기술

- 프론트엔드: React + Vite + TypeScript, Tailwind CSS, wavesurfer.js(파형)
- 서버: NestJS, Prisma(마이그레이션), MySQL, 파일 업로드(multer)
- 인증: JWT, 비밀번호 bcrypt 암호화
- 테스트: Jest + supertest (API 테스트)
