---
# ⚠ 초안 (draft): 각 폴더의 README, 계획서 초안, Cargo.toml·requirements.txt·package.json만 보고 작성했습니다.
# 공개 전에 직접 확인하세요:
#   - 학교 수업(인공지능과 미래사회)의 3인 팀 프로젝트입니다. 내가 맡은 부분만 역할에 적으세요.
#     (팀원 이름은 넣지 않았습니다. 넣으려면 팀원 동의를 받으세요.)
#   - 공개해도 되는지 (팀원·학교), 모델 파인튜닝 결과를 어디까지 말할지
#   - 기간, 링크, 대표 이미지
# 확인이 끝나면 draft: true 줄을 지우세요.

title: FGS
summary: Figma 기획 보드를 비전-언어 모델(VLM)로 읽어 기획 문서(Markdown)로 정리해 주는 서비스입니다.
role: 프론트엔드에서 SSE 스트리밍으로 백엔드와 연동 진행을 하였고 DGX SPARK 서버 내에서 cuda환경을 세팅해 SFT 학습을 진행
team: 3인 팀 학교 프로젝트
period: "일주일"
tags: [Rust, Axum, PostgreSQL, Python, FastAPI, Qwen3-VL, React, TypeScript]
links: []
cover: ./images/fgs-document.png
coverAlt: 피그마 보드로 만든 "스터디 매칭 앱 기획" 문서를 편집기에서 연 화면
kind: web
color: "#f5f5f7"
order: 4
---

<!-- 초안: 팀 프로젝트입니다. 내가 하지 않은 부분은 "팀에서 만든 부분"으로 구분해 적는 것이 좋습니다. -->

## 어떤 서비스인가

Figma·FigJam 보드의 주소를 넣으면, 보드의 노드 데이터(텍스트·위치·크기·계층)와 페이지 이미지를 함께
비전-언어 모델에 넣어 **기능 목록, 요구사항, 화면 흐름을 정리한 기획 문서**를 만들어 줍니다.
이미지만 넣을 때보다 위치 정보를 함께 주어 "무엇이 무엇과 묶여 있는지"를 반영하는 것이 특징입니다.

## 구성

- **백엔드 (Rust, Axum)**: Figma REST API 조회와 페이지 렌더링, AI 서버 호출을 담당합니다.
  api / domain / usecase / infra 계층으로 나눈 구조, SeaORM + PostgreSQL.
- **AI 서버 (Python, FastAPI)**: Qwen3-VL 모델로 문서를 생성합니다. LoRA 파인튜닝 어댑터 로딩,
  생성 결과를 SSE로 스트리밍, 오류 코드를 정리해 백엔드가 재시도 여부를 판단하게 했습니다.
- **프론트엔드 (React, TypeScript)**: 생성되는 글자를 실시간으로 보여 주고,
  결과 문서를 WYSIWYG 편집기(MDXEditor)에서 바로 고치고 내려받을 수 있습니다.

## 화면

![첫 화면: 피그마 보드 링크 입력 칸과 사용 방법 세 단계](./images/fgs-home.png)

![문서 생성 중: AI가 쓰는 Markdown이 실시간으로 나타나는 화면](./images/fgs-streaming.png)
