/**
 * 사이트 전체에서 쓰는 개인 정보는 전부 여기에 모아 둡니다.
 *
 * "TODO:"로 시작하는 값은 아직 채우지 않은 자리입니다.
 * 화면에서는 눈에 띄는 표시와 함께 그대로 보이고, 링크로 만들지 않습니다.
 * 공개 배포 전에 모두 실제 값으로 바꾸세요.
 */
export const site = {
  /** 이름 또는 활동명 (헤더, 푸터, 페이지 제목에 쓰임) */
  name: 'TODO: 이름',

  /** 이름 옆에 붙는 짧은 직함 */
  role: '웹·앱 외주 개발자',

  /** 첫 화면 큰 제목 */
  headline: '웹·앱 외주 개발 — 기획부터 서버 배포까지',

  /** 첫 화면 한 줄 소개 (의뢰인에게 하는 말로) */
  intro:
    'TODO: 한 줄 소개 — 예) 예약·관리자 웹, 안드로이드 앱과 위젯, API 서버와 배포까지 한 사람이 끝까지 맡습니다.',

  /** 연락받을 이메일 */
  email: 'TODO: 이메일 주소',

  /** GitHub 프로필 주소 (https://github.com/...) */
  github: 'TODO: GitHub 주소',

  /** 크몽 서비스 또는 프로필 주소 */
  kmong: 'TODO: 크몽 주소',

  /** 선택: 위시켓·숨고 프로필 주소. 없으면 빈 문자열로 두면 화면에 나오지 않습니다. */
  wishket: '',
  soomgo: '',

  /** 배포 주소 (예: https://example.com). canonical·OG 주소에 쓰입니다. */
  url: 'TODO: 배포 주소',

  /**
   * draft: true 인 프로젝트를 보여줄지 여부.
   * 지금은 검토용으로 켜 두었습니다(카드에 "검토 전 초안" 표시가 붙습니다).
   * 공개 배포 전에 각 프로젝트를 확인해 draft를 지우거나, 이 값을 false로 바꾸세요.
   */
  showDrafts: true,
} as const;

/** 아직 채우지 않은 값인지 확인합니다. */
export function isTodo(value: string): boolean {
  return value.trim() === '' || value.trim().startsWith('TODO');
}
