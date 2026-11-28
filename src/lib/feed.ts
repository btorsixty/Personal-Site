import { getCollection } from 'astro:content';
import { postUrl, isVisible } from './posts';

/** Where an item lives on the site; matches the homepage card it belongs to. */
export type Group = 'longform' | 'short-articles' | 'collaborations' | 'musings' | 'album-reviews' | 'projects' | 'personal-projects';

export interface FeedItem {
  title: string;
  summary?: string;
  date: Date;
  url: string;
  external: boolean;
  /** Human label, e.g. "Longform", "Musing", "Project". */
  type: string;
  group: Group;
}

const POST_TYPE: Record<string, string> = {
  longform: 'Longform',
  'short-articles': 'Short Article',
  collaborations: 'Collaboration',
  musings: 'Musing',
  'album-reviews': 'Album Review',
};

/** Every published post and project, newest first. */
export async function getFeed(): Promise<FeedItem[]> {
  const posts = await getCollection('posts', isVisible);
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const items: FeedItem[] = [
    ...posts.map((p) => ({
      title: p.data.title,
      summary: p.data.dek,
      date: p.data.date,
      url: postUrl(p),
      external: false,
      type: POST_TYPE[p.data.section],
      group: p.data.section as Group,
    })),
    ...projects.map((p) => {
      const url = p.data.link || p.data.repo || '#';
      return {
        title: p.data.title,
        summary: p.data.description,
        date: p.data.date,
        url,
        external: /^https?:/.test(url),
        type: p.data.domain === 'personal' ? 'Personal Project' : 'Project',
        group: (p.data.domain === 'personal' ? 'personal-projects' : 'projects') as Group,
      };
    }),
  ];
  return items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

export const fmtMonth = (d: Date) => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
