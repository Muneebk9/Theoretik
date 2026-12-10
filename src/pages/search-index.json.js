/* Site search index (fix list #13), built at build time to /search-index.json and loaded by
   src/lib/search.js the first time someone opens search. One entry per searchable thing:
     k  kind: section | term | chapter | course | mechanism | page
     n  name shown in results           s  where it lives (chapter, course...)
     u  link                            x  text to search and quote from   w  extra keywords (searched, never shown)
     h  (sections) heading of this part, so a hit in "Anti-periplanar geometry" links straight to it
   Sections are split at their ## / ### headings; each part links to its heading's anchor. */
import { getCollection, render } from 'astro:content';
import { UNITS, COURSE_ORDER, COURSE_META, plain } from '../data/courses.js';
import { MECHANISMS } from '../data/mechanisms.js';
import { GLOSSARY, termKey } from '../data/glossary.js';

const TERM_RE = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ', '&rarr;': '→', '&larr;': '←', '&harr;': '↔', '&rightleftharpoons;': '⇌' };

/* Markdown (already without fenced blocks) -> plain text */
function mdToText(md) {
  return md
    .replace(TERM_RE, (_, shown) => shown)
    .replace(/_\{([^}]*)\}/g, '$1')                       // S_{N}1 -> SN1
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z#0-9]+;/gi, (e) => ENT[e] ?? ' ')
    .replace(/^\s*\|?\s*:?-{3,}.*$/gm, ' ')                // table separator rows
    .replace(/^\s*\|(.*)\|\s*$/gm, (_, row) => {             // table rows -> "cell – cell."
      const t = row.split('|').map((c) => c.trim()).filter(Boolean).join(' – ');
      return t && !/[.!?:]$/.test(t) ? t + '.' : t;
    })
    .replace(/^\s{0,3}(?:[-*+]|\d+\.)\s+/gm, '')           // list markers
    .replace(/^\s{0,3}>\s?/gm, '')                         // blockquotes
    .replace(/\*\*([^*\n]+)\*\*/g, '$1')                    // **bold**
    .replace(/\*([^*\s][^*\n]*?)\*/g, '$1')                 // *italic* (e.g. *R*)
    .replace(/(^|[\s(])_([^_\n]+)_(?=[\s).,;:!?]|$)/gm, '$1$2')
    .replace(/`([^`\n]*)`/g, '$1')
    .replace(/\|/g, ' ')                                   // table cells
    .replace(/[*_#]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?)])/g, '$1').replace(/\(\s+/g, '(')
    .trim();
}

/* Fenced blocks: keep a drawing's caption (students can see it), drop everything else */
function stripFences(md) {
  return md.replace(/```(\w*)[^\n]*\n([\s\S]*?)```/g, (_, lang, body) => {
    if (lang !== 'mol') return '\n';
    const cap = body.match(/^caption:\s*(.*)$/m);
    return cap ? `\n${cap[1]}\n` : '\n';
  });
}

/* words students search for that a chapter's own text doesn't use */
const CH_WORDS = { ch14: 'IR MS', ch15: 'H-NMR proton carbon-13', ch18: 'EAS SNAr', ch21: 'enolates', ch23: 'Grignard Gilman' };
const GREEK = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'π': 'pi', 'σ': 'sigma' };
const flat = (s) => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[αβγδπσ]/g, (c) => ` ${GREEK[c]} `).replace(/[^a-z0-9]+/g, ' ').trim();
const hasWords = (hay, needle) => ` ${hay} `.includes(` ${needle} `) || ` ${hay} `.includes(` ${needle}s `) || ` ${hay} `.includes(` ${needle}es `);
const sameWords = (hay, needle) => hay === needle || hay === needle + 's' || hay === needle + 'es';
const startsWords = (hay, needle) => sameWords(hay, needle) || [' ', 's ', 'es '].some((e) => hay.startsWith(needle + e));

const canonicalCourse = (unitId) => (COURSE_ORDER.oc1.includes(unitId) ? 'oc1' : 'oc2');
const unitOrder = [...new Set([...COURSE_ORDER.oc1, ...COURSE_ORDER.oc2])];

export async function GET() {
  const docs = [];
  const termHome = {};   // glossary key -> { u, s } where the term is first taught

  // ---- courses
  for (const cid of ['oc1', 'oc2']) {
    const m = COURSE_META[cid];
    docs.push({ k: 'course', n: m.name, s: `${m.short} · ${COURSE_ORDER[cid].length} chapters`, u: `/learn/${cid}/`,
      x: COURSE_ORDER[cid].map((id) => UNITS[id].t).join(', '), w: `${m.short} orgo ${cid === 'oc1' ? '1 one' : '2 two'} course syllabus` });
  }

  // ---- chapters
  for (const id of unitOrder) {
    const u = UNITS[id];
    const inBoth = COURSE_ORDER.oc1.includes(id) && COURSE_ORDER.oc2.includes(id);
    const cid = canonicalCourse(id);
    docs.push({ k: 'chapter', n: `Ch ${u.ch}: ${u.t}`, s: inBoth ? 'Orgo I and Orgo II' : COURSE_META[cid].short,
      u: `/learn/${cid}/${id}/`, x: `${plain(u.s)} ${u.c.map(plain).join('. ')}.`, w: `chapter ${u.ch} ch${u.ch} unit ${CH_WORDS[id] || ''}`.trim() });
  }

  // ---- sections, split at headings
  const all = (await getCollection('sections'))
    .sort((a, b) => unitOrder.indexOf(a.data.unit) - unitOrder.indexOf(b.data.unit) || a.data.order - b.data.order);
  for (const sec of all) {
    const u = UNITS[sec.data.unit];
    const cid = canonicalCourse(sec.data.unit);
    const base = `/learn/${cid}/${sec.data.unit}/${sec.data.slug}/`;
    const title = plain(sec.data.title).replace(/_\{([^}]*)\}/g, '$1');
    const where = `Ch ${u.ch} ${u.t}`;
    const { headings } = await render(sec);
    const hs = headings.filter((h) => h.depth === 2 || h.depth === 3);
    const body = stripFences(sec.body || '');
    const chunks = body.split(/^(#{2,3})\s+(.+)$/m);   // [intro, hashes, heading, text, hashes, heading, text...]
    const parts = [{ a: '', h: '', md: chunks[0] }];
    for (let i = 1; i < chunks.length; i += 3) parts.push({ a: '', h: mdToText(chunks[i + 1]), md: chunks[i + 2] || '' });
    const anchored = parts.length - 1 === hs.length;   // only trust anchors when the counts line up
    parts.forEach((p, i) => {
      if (i > 0 && anchored) p.a = hs[i - 1].slug;
      const x = mdToText(p.md);
      const url = base + (p.a ? `#${p.a}` : '');
      for (const m of p.md.matchAll(TERM_RE)) {
        const key = termKey(m[2] || m[1]);
        if (GLOSSARY[key] && !termHome[key]) termHome[key] = { u: url, s: `${where} · ${title}` };
      }
      if (i === 0) docs.push({ k: 'section', n: title, s: where, u: base, h: '', x: `${plain(sec.data.summary)} ${x}`.trim() });
      else if (x || p.h) docs.push({ k: 'section', n: title, s: where, u: url, h: p.h, x });
    });
    for (const key of sec.data.terms.map(termKey)) if (GLOSSARY[key] && !termHome[key]) termHome[key] = { u: base, s: `${where} · ${title}` };
  }

  // ---- key terms (definition shown right in the results)
  /* Where a term links: the first section whose title starts with it ("SN2 reactions") or, for terms of
     two or more words, a heading that is exactly the term ("Meso compounds"); else where it is first
     marked as a key term (usually where it's defined); else the first part whose text mentions it.
     (One-word headings like "Alcohols" are skipped: they're often a later summary's sub-list.) */
  const secDocs = docs.filter((d) => d.k === 'section');
  const place = (d) => ({ u: d.u, s: `${d.s} · ${d.n}` });
  for (const [key, g] of Object.entries(GLOSSARY)) {
    const base = flat(plain(g.term).replace(/\s*\(.*?\)\s*/g, ' '));
    let hit = secDocs.find((d) => (d.h ? base.includes(' ') && sameWords(flat(d.h), base) : startsWords(flat(d.n), base)));
    let home = hit ? place(hit) : termHome[key];
    if (hit && !hit.h && termHome[key] && termHome[key].u.split('#')[0] === hit.u) home = termHome[key];   // same section: keep the exact spot
    if (!home) { hit = secDocs.find((d) => d.h && hasWords(flat(d.h), base)) || secDocs.find((d) => hasWords(flat(d.x), base)); if (hit) home = place(hit); }
    docs.push({ k: 'term', n: plain(g.term), s: home ? home.s : 'Key term', u: home ? home.u : '', x: plain(g.def) });
  }

  // ---- mechanisms + pages
  for (const m of MECHANISMS) {
    const u = UNITS[m.unit];
    docs.push({ k: 'mechanism', n: m.title, s: `Mechanism · Ch ${u.ch} ${u.t}`, u: `/mechanisms/${m.slug}/`,
      x: m.summary, w: `${m.name} mechanism arrow pushing curved arrows animation step by step 3D model energy diagram practice` });
  }
  const pages = [
    ['All mechanisms', '/mechanisms/', 'Every arrow-pushing animation, by chapter.', 'mechanisms arrow pushing animations list'],
    ['All courses', '/learn/', 'Organic Chemistry I and II, chapter by chapter.', 'courses orgo organic chemistry learn'],
    ['Your account', '/#account', 'Sign in to save your progress.', 'account sign in sign up log in progress saved notes settings delete download data'],
    ['About Theoretik', '/about/', 'Who makes Theoretik and why.', 'about who mission founder'],
    ['Contact and feedback', '/contact/', 'Report a mistake, a bug, an idea or a question.', 'contact feedback mistake report bug idea question email help'],
    ['Privacy Policy', '/privacy/', 'What we collect and how to delete it.', 'privacy data cookies analytics delete'],
    ['Terms of Use', '/terms/', 'The rules for using Theoretik.', 'terms rules'],
  ];
  for (const [n, u, x, w] of pages) docs.push({ k: 'page', n, s: 'Page', u, x, w });

  return new Response(JSON.stringify({ v: 1, docs }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
