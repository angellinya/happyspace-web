import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lang = z.enum(['tr', 'en']);
const dateish = z.union([z.string(), z.date()]);

/** Long-form page copy, one YAML file per page per language. */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.yml', base: './src/content/pages' }),
  schema: z.object({}).passthrough(),
});

const settings = defineCollection({
  loader: glob({ pattern: '*.yml', base: './src/content/settings' }),
  schema: z.object({
    email: z.string(),
    calendly: z.string().url(),
    instagram: z.string().url(),
    linkedin: z.string().url(),
    hours: z.object({ tueFri: z.string(), sat: z.string() }),
    gtm: z.string().regex(/^GTM-[A-Z0-9]+$/).optional(),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.enum(['workshop', 'talk', 'programme', 'retreat', 'gathering']),
    start: dateish,
    end: dateish.optional(),
    schedule: z.string().optional(),
    format: z.enum(['online', 'inperson', 'hybrid']).optional(),
    location: z.string().optional(),
    languages: z.array(lang).min(1),
    price: z.string().optional(),
    capacity: z.string().optional(),
    host: z.string(),
    translationKey: z.string(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    registerUrl: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({ title: z.string(), description: z.string(), updated: dateish }),
});

export const collections = { pages, settings, events, legal };
