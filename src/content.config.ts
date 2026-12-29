import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tldr: z.string().optional(),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    video: z.object({ id: z.string(), title: z.string(), uploadDate: z.string(), duration: z.string() }).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
