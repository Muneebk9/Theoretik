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

// Chapter intro + summary (fix list #22, #23): src/content/chapters/<chapter id>.md, shown on the chapter page.
// Frontmatter: a real-world hook (title, one or two sentences, a ```mol-style drawing spec) and the chapter goals.
// Body (Markdown, ```mol blocks and [[terms]] work): the chapter summary, shown after the sections.
const chapters = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/chapters' }),
  schema: z.object({
    unit: z.string(),                 // chapter id, e.g. "ch5"
    hook: z.object({
      title: z.string(),              // the molecule or situation, e.g. "Carvone: spearmint or caraway?"
      text: z.string(),               // one or two sentences; simple HTML allowed (<b>, <sub>)
      mol: z.string(),                // drawing spec for src/lib/mol.js (alt: and caption: lines too)
    }),
    goals: z.array(z.string()).min(3).max(7),   // "By the end of this chapter you can ..." (start each with a verb)
    status: z.enum(['draft', 'reviewed']).default('draft'),
    updated: z.coerce.date().optional(),
  }),
});

export const collections = { lessons, sections, chapters };
