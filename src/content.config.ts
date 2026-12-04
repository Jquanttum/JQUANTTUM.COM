import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Accept "github.com/x/y" typed without a scheme; it is normalised before validation.
const urlish = z.preprocess(
  (v) => (typeof v === 'string' && v.trim() !== '' && !/^https?:\/\//i.test(v.trim()) ? `https://${v.trim().replace(/^\/+/, '')}` : v),
  z.string().url().optional().or(z.literal('')),
);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Set by hand. GitHub cannot say whether a feature works.
    status: z.enum(['unverified', 'concept', 'planned', 'early-development', 'active-development', 'working-prototype', 'core-implementation', 'released', 'archived']),
    tier: z.enum(['featured', 'secondary']).default('secondary'),
    stack: z.array(z.string()).default([]),
    repo: urlish,
    demo: urlish,
    order: z.number().default(100),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }),
});

// Only publish what is confirmed. A missing year shows as "Date to be confirmed".
const milestones = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/milestones' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['education', 'leadership', 'academic', 'professional-development', 'event', 'certification', 'competition', 'project', 'recognition']),
    year: z.number().optional(),
    period: z.string().optional(),
    start: z.string().optional(), // YYYY-MM, used only for ordering
    current: z.boolean().default(false),
  }),
});

// Each entry says what it is. Coursework is never presented as a publication.
const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['interest', 'coursework', 'proposal', 'ongoing', 'completed', 'publication']),
    summary: z.string(),
    order: z.number().default(100),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('Notes'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, pages, milestones, research, journal };
