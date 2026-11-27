import { getCollection } from 'astro:content';
export async function publishedNotes() {
  const all = await getCollection('notes', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.lastVerified.getTime() - a.data.lastVerified.getTime());
}
