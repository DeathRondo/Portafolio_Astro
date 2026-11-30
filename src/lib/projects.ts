import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

/** "es/gym-tracker" → "gym-tracker" */
export function projectSlug(id: string): string {
  return id.split('/').slice(1).join('/');
}

/** Proyectos de un idioma, ordenados por `order`. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projects', (p) => p.id.startsWith(`${lang}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}
