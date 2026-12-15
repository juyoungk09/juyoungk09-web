/**
 * 페이지 섹션 문구. 문장을 고치려면 이 파일만 수정하면 됩니다.
 * (개인 정보는 src/site.ts, 프로젝트는 src/content/projects/*.md)
 */

export const services = [
  {
    title: '웹',
    lead: '랜딩 페이지 · 관리자 페이지 · 예약 시스템',
    points: [
      '휴대폰에서 먼저 보기 좋은 반응형 화면',
      '로그인이 있는 관리자 페이지 (목록, 검색, 상태 변경)',
      '예약·주문 접수와 알림',
    ],
  },
  {
    title: '안드로이드 앱 · 홈 화면 위젯',
    lead: 'Kotlin · Jetpack Compose · Glance',
    points: [
      '앱 화면과 서버 API 연동',
      '크기별 위젯 레이아웃, 영역별 터치 처리',
      '주기적 갱신(WorkManager)과 알림',
    ],
  },
  {
    title: 'API 서버 · DB',
    lead: 'REST API · PostgreSQL · MySQL',
    points: [
      '회원가입·로그인(JWT), 권한 처리',
      'DB 설계와 마이그레이션',
      'API 문서(Swagger) 함께 전달',
    ],
  },
  {
    title: '배포 · 운영',
    lead: 'Docker · 홈서버 · 도메인 연결',
    points: [
      'Docker 이미지와 Compose 구성',
      '홈서버·클라우드 서버 배포, HTTPS 연결',
      '자동 재시작과 백업 설정',
    ],
  },
  {
    title: '자동화 · 디스코드 봇',
    lead: '데이터 수집 · 알림 · 정기 작업',
    points: [
      '공식 API를 이용한 데이터 수집과 가공',
      '조건이 맞으면 디스코드·이메일로 알림',
      '슬래시 명령어가 있는 디스코드 봇',
    ],
  },
] as const;

export const skills = {
  main: [
    { name: 'TypeScript / JavaScript', note: '웹 프론트엔드, API 서버, React Native 앱' },
    { name: 'Kotlin', note: '안드로이드 앱, 홈 화면 위젯' },
    { name: 'Go', note: '가벼운 API 서버, 상주 에이전트' },
    { name: 'Python', note: '자동화, 디스코드 봇, AI 모델 서빙' },
  ],
  experienced: [
    { name: 'Rust', note: 'Axum 웹 서버' },
    { name: 'C#', note: '.NET API, Unity' },
    { name: 'C++', note: '' },
    { name: 'Elixir', note: '' },
  ],
  tools: [
    'React',
    'React Native (Expo)',
    'Astro',
    'Tailwind CSS',
    'NestJS',
    'FastAPI',
    'Prisma',
    'PostgreSQL',
    'MySQL',
    'Docker',
    'Git',
  ],
} as const;

export const process = [
  {
    title: '요구사항 정리',
    body: '만들고 싶은 것, 참고하는 앱·사이트, 꼭 필요한 기능을 함께 정리합니다. 기획서가 없어도 괜찮습니다.',
  },
  {
    title: '견적 · 일정',
    body: '기능 단위로 나눈 견적과 일정을 드립니다. 작업 범위, 수정 횟수, 납품물을 글로 남기고 시작합니다.',
  },
  {
    title: '화면 설계 확인',
    body: '개발 전에 주요 화면의 구성과 흐름을 먼저 보여 드리고 확인을 받습니다.',
  },
  {
    title: '개발 · 중간 시연',
    body: '진행 중에 실제로 동작하는 화면을 보여 드리고, 의견을 바로 반영합니다.',
  },
  {
    title: '납품 · 수정',
    body: '소스 코드와 실행·배포 방법을 함께 전달하고, 약속한 횟수만큼 수정합니다.',
  },
] as const;

/** 준비 중인 작품 (실제 작업이 아니라 계획입니다). */
export const planned = [
  {
    name: 'Ember',
    title: '홈서버 상태 안드로이드 위젯',
    summary: '홈서버의 온도·부하·서비스 상태를 홈 화면 위젯으로 보여 주는 앱과 이를 제공하는 API 서버.',
    tags: ['Kotlin', 'Glance', 'Go'],
  },
  {
    name: '한칸',
    title: '소상공인 예약 웹앱',
    summary: '손님은 날짜와 시간을 골라 예약하고, 사장님은 관리자 페이지에서 예약과 영업시간을 관리합니다.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    name: '바닥가',
    title: '가격 알림 디스코드 봇',
    summary: '관심 상품의 최저가를 주기적으로 확인하고, 목표가 아래로 내려가면 디스코드로 알려 줍니다.',
    tags: ['Python', 'discord.py', 'PostgreSQL'],
  },
] as const;
