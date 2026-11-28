import type { CollectionEntry } from 'astro:content';

/** Drafts show up in the local preview (npm run dev) and are left out of the published build. */
export const isVisible = ({ data }: { data: { draft: boolean } }): boolean => import.meta.env.DEV || !data.draft;

/** The URL slug for a post: its file name without folders or the .md/.mdx extension. */
export function postSlug(post: CollectionEntry<'posts'>): string {
  return post.id.split('/').pop()!.replace(/\.mdx?$/, '');
}

/** The site path for a post, e.g. /musings/airport-chilis */
export function postUrl(post: CollectionEntry<'posts'>): string {
  return `/${post.data.section}/${postSlug(post)}`;
}
