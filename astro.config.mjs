// Theoretik site config. Static output: `npm run build` writes plain files to dist/,
// which any static host can serve (Cloudflare Pages, Netlify, Vercel, GitHub Pages).
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMol from './src/lib/remark-mol.js';
import remarkTerms from './src/lib/remark-terms.js';
import rehypeTableWrap from './src/lib/rehype-table-wrap.js';

// Set SITE_URL in your host's environment variables once you have a domain.
const site = process.env.SITE_URL || 'https://theoretik.pages.dev';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [sitemap({ filter: (page) => !/\/account\/reset\/?$/.test(page) })],
  markdown: { remarkPlugins: [remarkMol, remarkTerms], rehypePlugins: [rehypeTableWrap] },   // ```mol blocks -> structures; [[term]] -> glossary links
  devToolbar: { enabled: false },
});
