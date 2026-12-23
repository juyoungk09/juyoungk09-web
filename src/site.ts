/**
 * 사이트 전체에서 쓰는 개인 정보는 전부 여기에 모아 둡니다.
 *
 * "TODO:"로 시작하는 값은 아직 채우지 않은 자리입니다.
 * 화면에서는 눈에 띄는 표시와 함께 그대로 보이고, 링크로 만들지 않습니다.
 * 공개 배포 전에 모두 실제 값으로 바꾸세요.
 */
export const site = {
  /** 이름 또는 활동명 (헤더, 푸터, 페이지 제목에 쓰임) */
  name: '김주영 Juyoungk09',

  /** 이름이 비어 있을 때 대신 쓰는 짧은 소개 (탭 제목 등) */
  role: '웹·안드로이드 앱 개발',

  /** 첫 화면 이름 아래 한 줄. 내 말투로, 짧게. */
  headline: '웹과 안드로이드 앱을 만듭니다.',

  /** 첫 화면 두 번째 문장 (한 문장만). 비워 두면 나오지 않습니다. */
  intro: 'API 서버를 만들고 Docker로 서버에 올려 운영, 관리 일도 가능합니다.',

  /** 연락받을 이메일 */
  email: 'juyoungk09@gmail.com',

  /** GitHub 프로필 주소 (https://github.com/...) */
  github: 'https://github.com/juyoungk09',

  /** 크몽 서비스 또는 프로필 주소 */
  kmong: 'https://kmong.com/@JY09',

  /** 선택: 위시켓·숨고 프로필 주소. 없으면 빈 문자열로 두면 화면에 나오지 않습니다. */
  wishket: '',
  soomgo: '',

  /** 배포 주소 (예: https://example.com). canonical·OG 주소에 쓰입니다. */
  url: 'https://juyoungk09.dev',

  /** 블로그 주소 (서브도메인). 블로그 글의 canonical·RSS·사이트맵에 쓰입니다. */
  blogUrl: 'https://blog.juyoungk09.dev',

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
