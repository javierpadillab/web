import { getCollection } from 'astro:content';

export const formatDate = (date: Date, locale = 'es-ES') =>
  date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export async function getProjects() {
  const items = await getCollection('proyectos', ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function getDocuments() {
  const items = await getCollection('documentos', ({ data }) => import.meta.env.DEV || !data.draft);
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
