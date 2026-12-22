/**
 * 페이지 섹션 문구. 문장을 고치려면 이 파일만 수정하면 됩니다.
 * (개인 정보는 src/site.ts, 프로젝트는 src/content/projects/*.md)
 *
 * 문체: 1인칭 존댓말, 한 문장에 한 가지 내용. 사실만 적고, 모르는 건 TODO로 남깁니다.
 */

/** 가능한 작업: 이름과 설명 문장들 */
export const services = [
  {
    title: '웹',
    body: [
      '가게나 회사 소개 페이지, 관리자 페이지, 예약 시스템을 만듭니다.',
      '휴대폰 화면을 먼저 맞추고 PC 화면을 맞춥니다.',
      '주로 React와 TypeScript를 씁니다.',
    ],
  },
  {
    title: '안드로이드 앱과 위젯',
    body: [
      'Kotlin으로 안드로이드 앱과 홈 화면 위젯을 만듭니다.',
      '위젯은 크기별 화면, 영역별 터치, 주기적 갱신까지 맡습니다.',
      'React Native(Expo 사용)로 만든 앱도 있습니다.',
    ],
  },
  {
    title: 'API 서버와 DB',
    body: [
      '앱과 웹이 쓰는 API 서버를 만듭니다.',
      '로그인, 데이터 저장, 관리자 기능이 여기 들어갑니다.',
      'DB는 PostgreSQL이나 MySQL을 쓰고, API 문서(Swagger)도 같이 드립니다.',
    ],
  },
  {
    title: '배포와 운영',
    body: [
      '만든 서비스를 Docker 이미지로 묶어 서버에 올립니다.',
      '도메인 연결, 자동 재시작, 백업까지 설정해 드립니다.',
      // TODO: 이 사이트를 홈서버(Rock 5T)에 올린 뒤 "이 사이트도 제 홈서버에서 돌아갑니다." 추가
    ],
  },
  {
    title: '자동화와 디스코드 봇',
    body: [
      '정해진 시간마다 데이터를 모으는 프로그램을 만듭니다.',
      '조건이 맞으면 디스코드나 이메일로 알림을 보냅니다.',
      '데이터는 공식 API로 가져옵니다.',
    ],
  },
] as const;

/** 기술: 이름과 어디에 쓰는지 */
export const skills = {
  main: [
    { name: 'TypeScript', note: '웹 화면, API 서버(NestJS), React Native 앱' },
    { name: 'Kotlin', note: '안드로이드 앱, 홈 화면 위젯' },
    { name: 'Go', note: '작은 API 서버, 서버 상태 수집' },
    { name: 'Python', note: '자동화, 디스코드 봇, AI 모델 서버(FastAPI)' },
  ],
  experienced: [
    { name: 'Rust', note: 'Axum 웹 서버' },
    { name: 'C#', note: '.NET API 서버, Unity 게임' },
    { name: 'C++', note: '' },
    { name: 'Elixir', note: '' },
  ],
  /** 자주 쓰는 도구 (한 줄로 나열) */
  tools: ['React', 'Expo', 'Astro', 'Tailwind CSS', 'NestJS', 'FastAPI', 'Prisma', 'PostgreSQL', 'MySQL', 'Docker'],
} as const;

/** 작업 진행 방식: 실제로 일어나는 순서대로 */
export const process = [
  '만들고 싶은 것을 메시지로 받습니다. 참고하는 앱이나 사이트가 있으면 같이 보내 주세요.',
  '기능별로 나눈 견적과 일정을 보내 드립니다. 작업 범위, 수정 횟수, 납품물은 글로 정해 둡니다.',
  '개발 전에 주요 화면 구성을 보여 드리고 확인을 받습니다.',
  '개발 중간에 실제로 동작하는 화면을 보여 드립니다.',
  '소스 코드와 실행 방법을 넘겨 드립니다. 정한 횟수만큼 수정합니다.',
] as const;

/**
 * 준비 중인 작품 (실제 작업이 아니라 계획입니다).
 * place: widget = 첫 화면 위젯(Ember), home = 홈 화면의 "설치 중" 아이콘, web = 웹 서비스 탭
 */
export const planned = [
  {
    name: 'Ember',
    place: 'widget',
    summary: '홈서버의 온도, 부하, 서비스 상태를 보여 주는 안드로이드 위젯과 API 서버',
    tech: 'Kotlin, Glance, Go',
  },
  {
    name: '한칸',
    place: 'web',
    summary: '손님은 예약하고 사장님은 예약과 영업시간을 관리하는 소상공인 예약 웹앱',
    tech: 'Next.js, TypeScript, PostgreSQL',
  },
  {
    name: '바닥가',
    place: 'home',
    summary: '관심 상품이 목표 가격 아래로 내려가면 알려 주는 디스코드 봇',
    tech: 'Python, discord.py, PostgreSQL',
  },
] as const;

/** 블로그 목록 페이지 문구 (TODO: 내 말투로 고치세요) */
export const blog = {
  title: '블로그',
  intro: '만들면서 막혔던 문제와 풀어 낸 방법을 적습니다.',
  empty: '첫 글을 준비하고 있습니다.',
} as const;
