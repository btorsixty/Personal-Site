import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    section: z.enum(['longform', 'short-articles', 'collaborations', 'musings', 'album-reviews']),
    category: z.string().optional(),
    dek: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    domain: z.enum(['professional', 'personal']),
    kind: z.string().optional(),
    repo: z.string().url().optional(),
    link: z.string().refine((s) => s.startsWith('/') || /^https?:\/\//.test(s), 'link must be a full URL or a path on this site').optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, projects };
