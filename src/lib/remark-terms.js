/* Remark plugin: turns [[term]] / [[shown text|term]] in Markdown into glossary links (_{x} in shown text is a subscript), and records the
   terms a page uses (in order) as frontmatter.termsUsed for its "Key terms" panel. Unknown terms fail the build. */
import { GLOSSARY, termKey } from '../data/glossary.js';

const RE = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>'); // S_{N}1 -> S<sub>N</sub>1

export default function remarkTerms() {
  return (tree, file) => {
    const used = [];
    const walk = (node) => {
      if (!node.children) return;
      const kids = [];
      for (const c of node.children) {
        if (c.type !== 'text' || !c.value.includes('[[')) { walk(c); kids.push(c); continue; }
        let last = 0; let m; RE.lastIndex = 0;
        while ((m = RE.exec(c.value))) {
          const shown = m[1].trim(); const key = termKey(m[2] || m[1]);
          if (!GLOSSARY[key]) throw new Error(`Unknown glossary term "${key}" in ${file.path}. Add it to src/data/glossary.js.`);
          if (!used.includes(key)) used.push(key);
          if (m.index > last) kids.push({ type: 'text', value: c.value.slice(last, m.index) });
          kids.push({ type: 'html', value: `<a class="term" href="#term-${key}" data-term="${key}" aria-describedby="def-${key}">${esc(shown)}</a>` });
          last = m.index + m[0].length;
        }
        if (last < c.value.length) kids.push({ type: 'text', value: c.value.slice(last) });
      }
      node.children = kids;
    };
    walk(tree);
    const fm = ((file.data.astro ||= {}).frontmatter ||= {});
    fm.termsUsed = used;
  };
}
