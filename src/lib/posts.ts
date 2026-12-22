import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** 보여 줄 글, 최신순. 초안(draft)은 개발 서버에서만 보입니다. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** 읽는 데 걸리는 시간(분). 한국어 기준 1분에 500자 정도로 셉니다. 코드 블록은 빼고 셉니다. */
export function readingMinutes(body = ''): number {
  const text = body.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`[\]()!|-]/g, '');
  const chars = text.replace(/\s+/g, '').length;
  return Math.max(1, Math.round(chars / 500));
}

const longDate = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'long', timeZone: 'Asia/Seoul' });

/** 2026년 12월 22일 */
export function formatDate(date: Date): string {
  return longDate.format(date);
}
