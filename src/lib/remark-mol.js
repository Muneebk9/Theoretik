/* Remark plugin: replaces ```mol code blocks with inline SVG structures (see mol.js), ```widget blocks with
   placeholders for interactive parts (see widgets.js) and ```quiz blocks with checkpoint questions (see quiz.js). */
import { renderMol } from './mol.js';
import { MECHANISMS } from '../data/mechanisms.js';
import { renderQuiz } from './quiz.js';

/* ```widget blocks: "model3d <demo> [title]", "rs-trainer" or "mechanism <slug>". Mounted in the browser by src/lib/widgets.js.
   "mechanism <slug>" embeds that mechanism's page (src/data/mechanisms.js) in a frame that grows to fit it. */
function widget(src) {
  const [kind, demo, ...rest] = src.trim().split(/\s+/);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  if (kind === 'mechanism') {
    const m = MECHANISMS.find((x) => x.slug === demo);
    if (!m) throw new Error(`widget: unknown mechanism "${demo}" (see src/data/mechanisms.js)`);
    const href = `/mechanisms/${m.slug}/`;
    return `<figure class="mech-frame" data-widget="mechanism" data-slug="${esc(m.slug)}">`
      + `<iframe src="${href}?embed=1" title="${esc(m.name)} mechanism, interactive step-by-step animation" loading="lazy" height="760"></iframe>`
      + `<figcaption><span>Step through the arrows, turn the 3D model, or try drawing the arrows yourself.</span> <a href="${href}">Open full screen <span aria-hidden="true">&rarr;</span></a></figcaption></figure>`;
  }
  const attrs = kind === 'model3d' ? ` data-demo="${esc(demo)}" data-title="${esc(rest.join(' '))}"` : '';
  return `<div class="widget" data-widget="${esc(kind)}"${attrs}><p class="widget-fallback">This interactive part needs JavaScript.</p></div>`;
}

export default function remarkMol() {
  let where = 'quiz';
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((c) => {
      if (c.type === 'code' && c.lang === 'mol') return { type: 'html', value: renderMol(c.value) };
      if (c.type === 'code' && c.lang === 'widget') return { type: 'html', value: widget(c.value) };
      if (c.type === 'code' && c.lang === 'quiz') return { type: 'html', value: renderQuiz(c.value, { where }) };
      walk(c); return c;
    });
  };
  return (tree, file) => { where = (file && file.path) || 'quiz'; walk(tree); };
}
