# Theoretik website

The real, deployable version of Theoretik: the approved branching homepage (v10), the four approved
mechanism animations, a page for every unit of Orgo I and II, accounts with saved progress, and the
site basics (privacy, terms, contact, analytics, SEO, 404).

Built with [Astro](https://astro.build). `npm run build` produces plain static files in `dist/`, so it
runs on any static host. Recommended: **Cloudflare Pages** (free, allows a commercial site later, and
sells domains at cost). See **LAUNCH_CHECKLIST.md** for the go-live steps.

## Run it on your computer

Needs Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev          # http://localhost:4321, reloads as you edit
npm run build        # production files in dist/
npm run preview      # serve dist/ locally
npm run check:links  # after a build: every internal link must resolve
```

Without Supabase keys the site runs in **preview mode**: accounts and progress are saved only in the
visitor's browser (same as the prototypes). Add the keys from `.env.example` and real accounts switch on;
no code changes.

## What's where

| Path | What it is |
|---|---|
| `src/pages/index.astro` | Homepage. Markup/CSS/JS come from the v10 prototype via `scripts/port-homepage.py`, geometry untouched (screenshots of every state match v10 pixel for pixel). |
| `public/js/home.js`, `src/styles/home.css`, `src/components/HomeBody.html` | Generated homepage code. Re-run the port script rather than hand-editing if the prototype changes. |
| `src/data/courses.js` | **The one list of units and key concepts.** Homepage map, unit pages, search and sitemap all read it. |
| `src/data/mechanisms.js` | List of built mechanisms. Adding an entry puts it on /mechanisms/, its unit page, the homepage unit panel and search. |
| `public/mechanisms/engine/` | The shared mechanism engine + one data file per mechanism (copied from `mechanisms/template/`). |
| `src/pages/mechanisms/[slug].astro` | Mechanism page (engine + data), with a home link, breadcrumbs, footer and progress saving. |
| `src/pages/learn/[course]/[unit].astro` | Unit page template: key concepts checklist, mechanisms, lesson (or "coming soon" outline), notes, prev/next. |
| `src/content/lessons/` | Lesson text, one Markdown file per unit (`ch13.md`). Format: `_TEMPLATE.md`. |
| `src/lib/store.js` | Accounts + progress. Supabase when configured, browser-only preview otherwise. |
| `supabase/schema.sql` | Database tables + security rules. Paste into Supabase SQL Editor once. |
| `src/pages/privacy.astro`, `terms.astro` | **Drafts**: review, fill in `[brackets]`, set `DRAFT = false`. |
| `src/pages/contact.astro` | Feedback form → Supabase `feedback` table (falls back to email). |
| `src/layouts/Base.astro` | SEO tags, social preview, icons, analytics. |
| `public/_headers`, `public/_redirects` | Security headers and short links (Cloudflare Pages / Netlify). |

## Add a mechanism

1. Build its data file with the template in the project's `mechanisms/template/` (see its README), and
   check it as a standalone page first.
2. Copy the data file to `public/mechanisms/engine/data/<slug>.js`. If `engine.js`/`engine.css` changed,
   copy them too, then keep the two site-only edits: `--faint:#6e7380` in engine.css (contrast) and the
   `M.homeHref` header link in engine.js.
3. Add an entry to `src/data/mechanisms.js` (with a few search `keywords`).
4. Add its card drawing to `src/data/mechanism-schemes.js`: reactant → product with the reagents over the arrow,
   in the ```mol language of `src/lib/mol.js`, same reaction and stereochemistry as the animation. The build
   stops if a mechanism has no drawing.

## Add a lesson

Copy `src/content/lessons/_TEMPLATE.md` to `src/content/lessons/<chapter id>.md` and write it. The unit
page in both courses shows it instead of the "coming soon" outline. Keep `status: draft` until a founder
has checked it.

## Drawing rules (apply to anything new)

Flat rings, never chairs (unless the lesson is about chairs). Wedge = toward the viewer, dash = away, and
they must match the 3D model. ACS proportions: labels 0.46 B outside mechanisms (0.27 B inside the
mechanism engine), double-bond spacing 0.18 B, wedge 0.14 B wide.

## Dark mode

The sun/moon switch in every header flips `<html data-theme>`; with no saved choice the site follows the
device setting. Light mode is the original design. Dark colours live in `src/styles/theme.css` only:
the other stylesheets write colours as `var(--token, light colour)`, so a token does nothing until dark mode
defines it. After adding CSS with a hard-coded colour, run `python3 scripts/themeify.py` (homepage CSS goes
through `scripts/port-homepage.py`, which runs it too); it rewrites known colours and lists any it can't map.
SVG drawn with colour attributes (logo, homepage chain, mechanism engine) is recoloured by attribute rules
in theme.css. Printing always uses light colours. Check both themes before shipping a page.

## Accessibility

Every page passes axe WCAG 2.2 AA at desktop and phone widths, in light and dark mode, with no sideways scrolling at 375 px.
Keep it that way: a skip link and landmarks on each page, visible focus, 4.5:1 text contrast.
