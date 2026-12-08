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

// Chapter sections: the full chapter content, one subpage per section, in the course workbook's order.
// File: src/content/sections/<chapter id>/<NN>-<slug>.md  ->  page /learn/<course>/<chapter id>/<slug>/
// Written in our own words with our own drawings (```mol blocks). See src/content/sections/_README.md.
const sections = defineCollection({
  loader: glob({ pattern: '*/[^_]*.md', base: './src/content/sections', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    unit: z.string(),                 // chapter id, e.g. "ch5"
    order: z.number(),                // position within the chapter
    slug: z.string(),                 // URL part, e.g. "r-and-s"
    title: z.string(),
    summary: z.string(),              // one line, shown in the chapter's section list
    terms: z.array(z.string()).default([]), // extra glossary keys for Key terms (terms marked [[like this]] are added automatically)
    status: z.enum(['draft', 'reviewed']).default('draft'),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { lessons, sections };
