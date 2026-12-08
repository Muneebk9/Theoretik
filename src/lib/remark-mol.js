/* Remark plugin: replaces ```mol code blocks with inline SVG structures (see mol.js) and ```widget blocks with
   placeholders for interactive parts (see widgets.js). */
import { renderMol } from './mol.js';

/* ```widget blocks: "model3d <demo> [title]" or "rs-trainer". Mounted in the browser by src/lib/widgets.js. */
function widget(src) {
  const [kind, demo, ...rest] = src.trim().split(/\s+/);
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const attrs = kind === 'model3d' ? ` data-demo="${esc(demo)}" data-title="${esc(rest.join(' '))}"` : '';
  return `<div class="widget" data-widget="${esc(kind)}"${attrs}><p class="widget-fallback">This interactive part needs JavaScript.</p></div>`;
}

export default function remarkMol() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((c) => {
      if (c.type === 'code' && c.lang === 'mol') return { type: 'html', value: renderMol(c.value) };
      if (c.type === 'code' && c.lang === 'widget') return { type: 'html', value: widget(c.value) };
      walk(c); return c;
    });
  };
  return (tree) => walk(tree);
}
