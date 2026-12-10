/* Site-wide search (fix list #13).
 *
 * Searches every chapter section (split at its headings, so a hit links straight to the right part),
 * every key term with its definition, the chapters, courses, mechanisms and site pages.
 * The index is /search-index.json (built by src/pages/search-index.json.js) and is only downloaded the
 * first time someone opens search.
 *
 * Opens from: any [data-search] element (the header's Search link), the "/" key, and Ctrl/Cmd+K.
 * On the homepage, which has its own search panel for the course map, the keys open that panel instead,
 * and the panel adds results from here (TheoretikSearch.appendTo, wired in scripts/port-homepage.py).
 *
 * Matching: every word you type must start a word on the page (so "anti" finds "anti-periplanar"),
 * small typos are forgiven ("zaitzev" finds Zaitsev), and Greek letters, sub/superscripts and accents
 * are folded (β = beta, sp³ = sp3). Titles and headings count more than body text.
 */

const KIND = { section: 'Section', term: 'Key term', chapter: 'Chapter', course: 'Course', mechanism: 'Mechanism', page: 'Page' };
const BOOST = { term: 1.2, chapter: 1.1, course: 1, mechanism: 1.15, page: 0.85, section: 1 };
const FIELD = { n: 8, h: 5, w: 2.5, s: 1.5, x: 1 };
const STOP = new Set('a an the of and or is are be to in on at for with by from what whats how why which when does do vs versus about'.split(' '));
const GREEK = { 'α': 'alpha', 'β': 'beta', 'γ': 'gamma', 'δ': 'delta', 'ε': 'epsilon', 'ζ': 'zeta', 'η': 'eta', 'θ': 'theta', 'ι': 'iota', 'κ': 'kappa', 'λ': 'lambda', 'μ': 'mu', 'ν': 'nu', 'ξ': 'xi', 'π': 'pi', 'ρ': 'rho', 'σ': 'sigma', 'ς': 'sigma', 'τ': 'tau', 'φ': 'phi', 'χ': 'chi', 'ψ': 'psi', 'ω': 'omega' };
/* spellings students use for names the lessons spell one way */
const SYN = { hoffman: ['hofmann', 'hoffmann'], hofman: ['hofmann'], saytzeff: ['zaitsev'], saytzev: ['zaitsev'], saytzef: ['zaitsev'],
  markownikoff: ['markovnikov'], markovnikoff: ['markovnikov'], fisher: ['fischer'], '13c': ['carbon13'], c13: ['carbon13', '13c'],
  huckels: ['huckel'], bronstead: ['bronsted'] };
const TRY = ['anti-periplanar', 'Zaitsev', 'meso compound', 'SN2', 'Diels–Alder', 'chemical shift'];
const WORD_RE = /[\p{L}\p{N}²³¹⁰-ₜ'’]+/gu;   // a word as written on the page

/* ---------------------------------------------------------------- text folding */
function fold(s) {
  return String(s || '').normalize('NFKD').toLowerCase()
    .replace(/[̀-ͯ]/g, '')
    .replace(/[α-ω]/g, (c) => GREEK[c] || c)
    .replace(/[øæßłđı]/g, (c) => ({ 'ø': 'o', 'æ': 'ae', 'ß': 'ss', 'ł': 'l', 'đ': 'd', 'ı': 'i' })[c])
    .replace(/['’]/g, '')
    .replace(/[‐-―−]/g, '-');
}
/* words for the index: "anti-periplanar" -> anti, periplanar, antiperiplanar */
function indexWords(s) {
  const out = [];
  for (const w of fold(s).split(/[^a-z0-9-]+/)) {
    if (!w) continue;
    if (w.includes('-')) {
      const parts = w.split('-').filter(Boolean);
      out.push(...parts);
      if (parts.length > 1) out.push(parts.join(''));
    } else out.push(w);
  }
  return out;
}
const queryWords = (s) => fold(s).split(/[^a-z0-9]+/).filter(Boolean);
const flat = (s) => fold(s).replace(/[^a-z0-9]+/g, ' ').trim();

/* edit distance with swaps, giving up above max */
function near(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  const m = a.length, n = b.length;
  let pp = null, p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const c = [i]; let low = i;
    for (let j = 1; j <= n; j++) {
      let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (pp && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, pp[j - 2] + 1);
      c[j] = v; if (v < low) low = v;
    }
    if (low > max) return false;
    pp = p; p = c;
  }
  return p[n] <= max;
}

/* ---------------------------------------------------------------- index */
let DOCS = null;       // [{k,n,s,u,x,h,w, i, base, fn, fh, fx}]
let VOCAB = null;      // word -> [[docIndex, score], ...]
let WORDS = null;      // VOCAB keys
let loading = null;

function buildIndex(docs) {
  const vocab = new Map();
  docs.forEach((d, i) => {
    d.i = i;
    d.h = d.h || ''; d.w = d.w || ''; d.s = d.s || '';
    d.base = (d.u || '').split('#')[0];
    d.fn = flat(d.n); d.fh = flat(d.h); d.fx = flat(d.x);
    const best = new Map(), body = new Map(), count = new Map();
    for (const f of ['n', 'h', 'w', 's', 'x']) {
      for (const t of indexWords(d[f])) {
        if (FIELD[f] > (best.get(t) || 0)) best.set(t, FIELD[f]);
        if ((f === 'h' || f === 'x') && FIELD[f] > (body.get(t) || 0)) body.set(t, FIELD[f]);
        if (f === 'x') count.set(t, (count.get(t) || 0) + 1);
      }
    }
    for (const [t, wt] of best) {
      let list = vocab.get(t); if (!list) vocab.set(t, (list = []));
      const tf = Math.min(count.get(t) || 0, 5) * 0.08;
      list.push([i, wt + tf, body.has(t) ? body.get(t) + tf : 0]);   // body = heading/text only, to pick a section's best part
    }
  });
  DOCS = docs; VOCAB = vocab; WORDS = [...vocab.keys()];
}

export function load() {
  if (DOCS) return Promise.resolve();
  if (!loading) {
    loading = fetch('/search-index.json', { credentials: 'same-origin' })
      .then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then((j) => buildIndex(j.docs || []))
      .catch((e) => { loading = null; throw e; });
  }
  return loading;
}

/* vocabulary words a query word stands for, with how well each matches */
function expand(tok) {
  const hits = new Map();
  for (const alt of SYN[tok] || []) if (VOCAB.has(alt)) hits.set(alt, 1);
  for (const w of WORDS) {
    if (w === tok) hits.set(w, 1);
    else if (tok.length > 1 && w.startsWith(tok)) hits.set(w, 0.55 + 0.4 * (tok.length / w.length));
  }
  if (!hits.size && tok.length >= 4) {   // nothing starts with it: forgive a typo
    const max = tok.length >= 7 ? 2 : 1;
    for (const w of WORDS) {
      if (near(tok, w, max) || (w.length > tok.length + 1 && near(tok, w.slice(0, tok.length), max))) hits.set(w, 0.45);
    }
  }
  return hits;
}

/* Returns [{ d, score }] best first, and .words (the matched vocabulary, for highlighting), .partial */
export function query(q, { exclude = [], limit = 40 } = {}) {
  const res = []; res.words = new Set(); res.partial = false;
  if (!DOCS) return res;
  let toks = [...new Set(queryWords(q))];
  const content = toks.filter((t) => !STOP.has(t));
  if (content.length) toks = content;
  if (!toks.length) return res;

  const per = toks.map((t) => {
    const scores = new Map();   // doc -> [score, bodyScore]
    for (const [w, f] of expand(t)) {
      res.words.add(w);
      for (const [i, s, b] of VOCAB.get(w)) {
        const cur = scores.get(i);
        if (!cur) scores.set(i, [s * f, b * f]);
        else { if (s * f > cur[0]) cur[0] = s * f; if (b * f > cur[1]) cur[1] = b * f; }
      }
    }
    return scores;
  });

  const phrase = flat(toks.join(' '));
  const skip = new Set(exclude);
  const score = (need) => {
    const out = new Map();
    const tally = new Map();
    per.forEach((m) => { for (const i of m.keys()) tally.set(i, (tally.get(i) || 0) + 1); });
    for (const [i, hit] of tally) {
      if (hit < need) continue;
      const d = DOCS[i];
      if (skip.has(d.k)) continue;
      let s = 0, b = 0;
      per.forEach((m) => { const v = m.get(i); if (v) { s += v[0]; b += v[1]; } });
      s *= hit / toks.length;
      if (phrase.length > 2) {
        if (d.fn === phrase) s += 24;
        else if (d.fn.startsWith(phrase)) s += 14;
        else if (d.fn.includes(phrase)) s += 10;
        if (d.fh && d.fh.includes(phrase)) { s += 6; b += 6; }
        else if (d.fx.includes(phrase)) { s += 2.5; b += 2.5; }
      }
      s *= BOOST[d.k] || 1;
      if (d.k !== 'section') { out.set('d' + i, { d, score: s }); continue; }
      /* one result per section. It ranks by its best part, and links to the part whose heading or text
         matches best; when only the title matches, to the top of the section. */
      const g = out.get(d.base) || { d: null, score: 0, body: -1, intro: null };
      if (s > g.score) g.score = s;
      if (!d.h) g.intro = d;
      if (b > g.body || (b === g.body && d.i < g.d.i)) { g.body = b; g.d = d; }
      out.set(d.base, g);
    }
    const starts = (f) => f === phrase || f.startsWith(phrase + ' ');
    for (const g of out.values()) {
      if (!g.intro) continue;
      // nothing matched below the title, or the whole section is about the search ("SN2 reactions")
      if (g.body === 0 || (phrase && starts(g.intro.fn) && !starts(g.d.fh))) g.d = g.intro;
    }
    return [...out.values()];
  };
  let list = score(toks.length);
  if (!list.length && toks.length > 1) { list = score(Math.ceil(toks.length / 2)); res.partial = list.length > 0; }
  list.sort((a, b) => b.score - a.score || a.d.i - b.d.i);
  res.push(...list.slice(0, limit));
  res.total = list.length;
  return res;
}

/* ---------------------------------------------------------------- rendering */
/* text with the matched words wrapped in <mark>; long text is cut to a window around the best match */
function highlight(text, words, max = 0) {
  text = String(text || '');
  const hits = [];
  for (const m of text.matchAll(WORD_RE)) {
    const f = queryWords(m[0])[0];
    if (f && words.has(f)) hits.push([m.index, m.index + m[0].length]);
  }
  let from = 0, to = text.length;
  if (max && text.length > max) {
    let at = hits.length ? hits[0][0] : 0, most = 0;
    for (let a = 0; a < hits.length && a < 60; a++) {   // window holding the most matches
      let c = 0; for (let b = a; b < hits.length && hits[b][1] - hits[a][0] < max - 50; b++) c++;
      if (c > most) { most = c; at = hits[a][0]; }
    }
    from = Math.max(0, at - 45);
    if (from > 0) { const sp = text.indexOf(' ', from); from = sp > -1 && sp < at ? sp + 1 : from; }
    to = Math.min(text.length, from + max);
    if (to < text.length) { const sp = text.lastIndexOf(' ', to); if (sp > from + max / 2) to = sp; }
  }
  const frag = document.createDocumentFragment();
  if (from > 0) frag.append('… ');
  let pos = from;
  for (const [a, b] of hits) {
    if (a < from || b > to) continue;
    if (a > pos) frag.append(text.slice(pos, a));
    const mk = document.createElement('mark'); mk.textContent = text.slice(a, b); frag.append(mk);
    pos = b;
  }
  if (pos < to) frag.append(text.slice(pos, to));
  if (to < text.length) frag.append(' …');
  return frag;
}

function el(tag, cls, kids) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (kids != null) e.append(...[].concat(kids));
  return e;
}

/* one result row: a real link, so ctrl/cmd-click and "open in new tab" work */
function row({ d }, words) {
  const a = el('a', 'tks-r tks-' + d.k);
  a.href = d.u || '/';
  const top = el('span', 'tks-r-top', [el('span', 'tks-r-n', highlight(d.n, words)), el('span', 'tks-tag', KIND[d.k] || '')]);
  a.append(top);
  if (d.k === 'section') {
    a.append(el('span', 'tks-r-s', d.h ? [d.s + ' › ', el('b', null, highlight(d.h, words))] : d.s));
    if (d.x) a.append(el('span', 'tks-r-x', highlight(d.x, words, 170)));
  } else if (d.k === 'term') {
    a.append(el('span', 'tks-r-x', highlight(d.x, words, 220)));
    a.append(el('span', 'tks-r-s', d.u ? 'Taught in ' + d.s : d.s));
  } else {
    a.append(el('span', 'tks-r-s', d.s));
    if (d.x) a.append(el('span', 'tks-r-x', highlight(d.x, words, 150)));
  }
  return el('li', null, a);
}

function resultList(res) {
  const ul = el('ul', 'tks-list');
  res.forEach((r) => ul.append(row(r, res.words)));
  return ul;
}

/* Homepage panel: add the lesson results under its own (course map) results.
   Returns how many were added, or null while the index is still loading (rerender is called when it's in). */
export function appendTo(box, q, { exclude = [], limit = 30, onPick, rerender } = {}) {
  if (!q || !q.trim()) return 0;
  if (!DOCS) {
    box.append(el('p', 'tks-note', 'Searching the lessons…'));
    load().then(() => rerender && rerender(), () => {
      box.querySelector('.tks-note')?.replaceChildren('Couldn’t load the lessons for search. Check your connection and try again.');
    });
    return null;   // still loading
  }
  const res = query(q, { exclude, limit });
  if (!res.length) return 0;
  box.append(el('p', 'tks-group', res.partial ? 'Lessons with some of those words' : 'In the lessons'));
  const ul = resultList(res);
  if (onPick) ul.addEventListener('click', (e) => { if (e.target.closest('a') && !e.ctrlKey && !e.metaKey && !e.shiftKey) onPick(); });
  box.append(ul);
  return res.length;
}

/* ---------------------------------------------------------------- the dialog */
let dlg = null, input, out, status, trigger = null, sayTimer = 0;
const $ = (id) => document.getElementById(id);

function build() {
  dlg = el('dialog', 'tks');
  dlg.id = 'tks';
  dlg.setAttribute('aria-labelledby', 'tks-title');
  dlg.innerHTML = `
  <div class="tks-top">
    <div><p class="tks-kicker">Find anything</p><h2 id="tks-title">Search Theoretik</h2></div>
    <button type="button" class="tks-x" data-tks-close aria-label="Close search">×</button>
  </div>
  <form class="tks-form" role="search" action="/" method="get">
    <label class="tks-field"><span>Search sections, key terms, chapters and mechanisms</span>
      <span class="tks-box"><svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="M12.6 12.6 17 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      <input id="tks-q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="Try anti-periplanar or Zaitsev" aria-describedby="tks-status"></span>
    </label>
  </form>
  <p id="tks-status" class="tks-status" aria-live="polite"></p>
  <div id="tks-out" class="tks-out"></div>
  <p class="tks-keys" aria-hidden="true"><kbd>/</kbd> opens search on any page · <kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>Enter</kbd> opens</p>`;
  document.body.append(dlg);
  input = $('tks-q'); out = $('tks-out'); status = $('tks-status');

  input.addEventListener('input', run);
  dlg.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const first = out.querySelector('a.tks-r');
    if (first) first.click();
  });
  dlg.addEventListener('keydown', (e) => {
    e.stopPropagation();   // keep page shortcuts (the mechanism player's arrow keys) out of the search box
    const links = [...out.querySelectorAll('a.tks-r')];
    const i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') {
      if (document.activeElement === input || i > -1) { e.preventDefault(); (links[i + 1] || links[i] || input).focus(); }
    } else if (e.key === 'ArrowUp' && i > -1) {
      e.preventDefault(); (i ? links[i - 1] : input).focus();
    } else if (i > -1 && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      input.focus();   // typing while on a result goes back to the box
    }
  });
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-tks-close]')) { close(); return; }
    const chip = e.target.closest('[data-tks-try]');
    if (chip) { input.value = chip.getAttribute('data-tks-try'); run(); input.focus(); return; }
    const a = e.target.closest('a');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && e.button === 0) {
      trigger = null;   // the link takes the student somewhere; don't pull focus back to the header
      close();          // also for links to a part of this same page
    }
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('tks-open');
    if (trigger && document.contains(trigger)) trigger.focus();
    trigger = null;
  });
}

function close() {
  document.documentElement.classList.remove('tks-open');   // now, so a #link on this page can scroll
  if (dlg && dlg.open) dlg.close();
}

function say(text) {
  clearTimeout(sayTimer);
  sayTimer = setTimeout(() => { status.textContent = text; }, 450);
}

function emptyState() {
  const tries = el('div', 'tks-try', [el('p', 'tks-group', 'Try')]);
  const chips = el('div', 'tks-chips');
  TRY.forEach((t) => { const b = el('button', 'tks-chip', t); b.type = 'button'; b.setAttribute('data-tks-try', t); chips.append(b); });
  tries.append(chips);
  const go = el('div', 'tks-try', [el('p', 'tks-group', 'Go to')]);
  const ul = el('ul', 'tks-quick');
  [['Organic Chemistry I', '/learn/oc1/'], ['Organic Chemistry II', '/learn/oc2/'], ['All mechanisms', '/mechanisms/'], ['Course map', '/']].forEach(([n, u]) => {
    const a = el('a', null, n); a.href = u; ul.append(el('li', null, a));
  });
  go.append(ul);
  out.replaceChildren(tries, go);
}

function run() {
  const q = input.value;
  if (!q.trim()) { emptyState(); say(''); return; }
  if (!DOCS) {
    out.replaceChildren(el('p', 'tks-note', 'Loading search…'));
    load().then(run, () => {
      const retry = el('button', 'tks-link', 'Try again'); retry.type = 'button';
      retry.addEventListener('click', run);
      out.replaceChildren(el('p', 'tks-note', ['Search couldn’t load. Check your connection. ', retry]));
      say('Search couldn’t load.');
    });
    return;
  }
  const res = query(q);
  if (!res.length) {
    const tell = el('a', 'tks-link', 'Tell us what you were looking for');
    tell.href = '/contact/?topic=idea';
    tell.setAttribute('data-feedback', 'idea');
    tell.setAttribute('data-feedback-about', 'Search: ' + q.trim().slice(0, 80));
    out.replaceChildren(el('p', 'tks-note', [`No results for “${q.trim()}”. Check the spelling, or try fewer or shorter words.`]), el('p', 'tks-note', tell));
    say('No results.');
    return;
  }
  const n = res.total;
  const head = res.partial ? [el('p', 'tks-group', 'No page has all of those words. Closest matches:')] : [];
  out.replaceChildren(...head, resultList(res));
  if (n > res.length) out.append(el('p', 'tks-more', `Showing the best ${res.length} of ${n}. Add a word to narrow it down.`));
  out.scrollTop = 0;
  say(n === 1 ? '1 result.' : `${n} results.`);
}

export function openSearch(from = null, q = null) {
  if (!dlg) build();
  trigger = from || document.activeElement;
  if (q != null) input.value = q;
  document.documentElement.classList.add('tks-open');
  if (!dlg.open) dlg.showModal();
  run();
  input.focus();
  input.select();
  load().catch(() => {});
}

/* ---------------------------------------------------------------- triggers */
function typing(t) {
  return t && t.closest && (t.closest('input,textarea,select') || t.isContentEditable);
}
document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.altKey) return;
  const cmdK = (e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'k';
  const slash = e.key === '/' && !e.ctrlKey && !e.metaKey && !typing(e.target);
  if (!cmdK && !slash) return;
  if (document.querySelector('dialog[open]')) return;   // another panel is open
  e.preventDefault();
  const home = document.getElementById('nav-search');   // homepage: its own search panel
  if (home) home.click(); else openSearch(null);
});
document.addEventListener('click', (e) => {
  const t = e.target.closest && e.target.closest('[data-search]');
  if (!t || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  openSearch(t);
});
/* start downloading the index when a student is about to search */
['pointerover', 'focusin'].forEach((ev) => document.addEventListener(ev, (e) => {
  if (!DOCS && e.target.closest && e.target.closest('[data-search],#nav-search')) load().catch(() => {});
}));

if (typeof window !== 'undefined') window.TheoretikSearch = { open: openSearch, load, query, appendTo, ready: () => !!DOCS };
