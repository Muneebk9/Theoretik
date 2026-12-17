# Chapter sections

Each chapter page lists its sections; each section is its own page at `/learn/<course>/<chapter id>/<slug>/`.

- One folder per chapter id (`ch5/`), one file per section: `01-types-of-isomers.md`, `02-...`.
- Frontmatter: `unit`, `order`, `slug`, `title`, `summary` (one line), `status` (`draft` until a founder checks it), `updated`.
- Sections follow the course workbook's order and cover the same material in the same depth, but are written
  in our own words with our own drawings. Never copy the workbook's text, figures or problems.
- Draw structures with a ```mol code block (spec documented at the top of `src/lib/mol.js`). Follow the drawing
  rules: flat rings, wedge = toward the viewer, dash = away, ACS proportions. Check every stereocenter.
- Shared chapters (Ch 12, 13, 16) appear in both courses automatically.
- Style (MONEY, Dec 7): short and direct like the workbook. Bullets and one-line rules, a short "why" only where
  it helps. Show examples as drawings (highlight atoms with `mark`, color groups with `color`), not paragraphs.
- Key terms: mark a term with `[[term]]` or `[[shown text|term]]`. Definitions live in `src/data/glossary.js`
  (shared by all chapters); each page lists the terms it marks in its Key terms panel. Unknown terms fail the build.
  Inside a table write `[[shown\|key]]` (escaped pipe). Term marks do not work inside ```mol captions.
- Write ≈ for "about", never ~ (a single ~ can turn into strikethrough).
- In a term mark, `_{x}` in the shown text becomes a subscript: `[[S_{N}1|sn1]]`.
- Changed a remark/rehype plugin or mol.js and the pages did not change? Astro caches rendered Markdown in node_modules/.astro/data-store.json. Delete that file and build again.
- Meaning colors (MONEY, Dec 9): drawings use color to show what is what, before and after a reaction. In ```mol: `color ATOM.. red`,
  `tint red A-B` (bond), and a color word at the end of text, line, arrow, curve and mark. Key: red = leaving group and the bond
  that breaks; blue = nucleophile / incoming group and the bond it forms; orange = an H added or removed (acid/base, the β-H in an
  elimination); green = a group being tracked or that moves (shifts, spectators); violet = the reacting carbon / new π bond.
  NMR: each kind of H (or C) has its own color, in order a blue, b orange, c green, d red, e violet; its peak uses the same color.
  Always keep a text label as well (letters, names), so color is never the only cue.
- Search (fix list #13): every `##`/`###` heading becomes its own search result that links straight to it, and
  each key term links to the section whose title starts with it ("SN2 reactions"), else to where it is first
  marked. So name headings by what they teach ("Anti-periplanar geometry", not "Part 2"). The index is built
  by `src/pages/search-index.json.js`; nothing to update by hand.
- Checkpoint questions (fix list #30): end each section (not the Common mistakes page) with ONE ```quiz block holding
  1–2 questions. Format at the top of `src/lib/quiz.js` (YAML: q, optional mol drawing, 2–5 choices with exactly one
  `ok: true`, a `why` for every choice, and `steps` for the worked answer). Every wrong choice's `why` names the
  mistake that leads to it. The build fails on a malformed block. The chapter's Practice page
  (`/learn/<course>/<chapter>/practice/`) collects them all; answers are saved per question (src/lib/checkpoint.js).
  Put the right answer in different positions across questions. Quote YAML text that contains ": ".
