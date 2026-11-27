import rss from '@astrojs/rss';
import { SITE } from '../lib/site';
import { publishedNotes } from '../lib/notes';
export async function GET(context) {
  const notes = await publishedNotes();
  return rss({ title: SITE.name, description: SITE.tagline, site: context.site,
    items: notes.map((n) => ({ title: n.data.title, description: n.data.answer, pubDate: n.data.published, link: `/notes/${n.id}/` })) });
}
