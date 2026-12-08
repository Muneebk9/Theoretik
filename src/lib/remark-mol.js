/* Remark plugin: replaces ```mol code blocks in Markdown with inline SVG structures (see mol.js). */
import { renderMol } from './mol.js';

export default function remarkMol() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((c) => {
      if (c.type === 'code' && c.lang === 'mol') return { type: 'html', value: renderMol(c.value) };
      walk(c); return c;
    });
  };
  return (tree) => walk(tree);
}
