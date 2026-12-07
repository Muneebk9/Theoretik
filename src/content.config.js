// Lesson content. Drop one Markdown file per unit into src/content/lessons/ named after the
// chapter id (ch13.md, ch7.md ...). When a file exists, its lesson replaces the "coming soon"
// placeholder on that unit's page in both courses. Files starting with _ are ignored.
// Format: see src/content/lessons/_TEMPLATE.md.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lessons = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/lessons' }),
  schema: z.object({
    unit: z.string(),                 // chapter id, e.g. "ch13"
    title: z.string().optional(),     // defaults to the unit title
    status: z.enum(['draft', 'reviewed']).default('draft'),
    reviewedBy: z.string().optional(),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { lessons };
