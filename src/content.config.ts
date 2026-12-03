import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Set by hand. GitHub cannot say whether a feature works.
    status: z.enum(['unverified', 'concept', 'planning', 'active', 'tested', 'complete']),
    repo: z.string().url().optional(),
    order: z.number().default(100),
  }),
});

export const collections = { projects };
