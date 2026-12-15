import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../site';

export type Project = CollectionEntry<'projects'>;

/** 화면에 보여 줄 프로젝트 (draft는 site.showDrafts가 true일 때만) */
export async function getVisibleProjects(): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => site.showDrafts || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title, 'ko'));
}
