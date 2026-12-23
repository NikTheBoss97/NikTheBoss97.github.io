import { getCollection } from 'astro:content';

// Drafts show while you work (npm run dev) and never on the live site.
// SHOW_DRAFTS=1 npm run build makes a preview build that includes them.
const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

export async function getPosts() {
  const posts = await getCollection('writing', ({ data }) => showDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
