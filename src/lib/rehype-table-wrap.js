/* Rehype plugin: wraps every Markdown table in <div class="table-wrap"> so a wide table scrolls sideways
   on a phone instead of widening the whole page. */
const cols = (table) => { // cells in the first row
  const find = (n) => (n.tagName === 'tr' ? n : (n.children || []).map(find).find(Boolean));
  const tr = find(table); return tr ? tr.children.filter((x) => x.type === 'element').length : 0;
};
export default function rehypeTableWrap() {
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((c) => {
      walk(c);
      if (c.type !== 'element' || c.tagName !== 'table') return c;
      // Wide tables (5+ columns) may scroll, so make the wrapper reachable by keyboard.
      const props = { className: ['table-wrap'] };
      if (cols(c) >= 5) Object.assign(props, { tabIndex: 0, role: 'region', ariaLabel: 'Table (scrolls sideways)' });
      return { type: 'element', tagName: 'div', properties: props, children: [c] };
    });
  };
  return (tree) => walk(tree);
}
