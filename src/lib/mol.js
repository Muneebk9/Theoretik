/* Theoretik structure drawer: turns a small text spec into an inline SVG skeletal structure.
   Used at build time by the ```mol code blocks in lesson sections (see remark-mol.js).
   Proportions follow the Theoretik drawing rules (fractions of bond length B, ACS-based):
   atom labels 0.46B, bonds stop ~0.1B short of labels, double bonds 0.18B apart,
   wedges widen to 0.14B, hashes ~0.17B apart. Rings are flat polygons, never chairs.
   Wedge = bond toward the viewer, hash = bond away from the viewer.

   Spec, one command per line (coordinates in bond lengths, y points up, angles in degrees, 0 = right):
     alt: text read to screen readers          caption: text shown under the figure
     at NAME X Y ["LABEL"]                     place an atom
     from NAME REF ANGLE [LENGTH] ["LABEL"]    place an atom bonded from REF (adds a single bond)
     ring PREFIX CX CY N [START_ANGLE]         flat N-ring, atoms PREFIX1..PREFIXn, bonds added
     bond A-B  A=B  A=B+  A=B-  A=B|  A#B  A>B (wedge, narrow at A)  A:B (hash, narrow at A)  A~B (plain, no trim)
     text X Y "TEXT" [num|cap|bold|start|end]  annotation
     arrow X1 Y1 X2 Y2 [both|eq]               reaction / relation arrow (eq = equilibrium half-arrows)
     line X1 Y1 X2 Y2 [dash]                   plain line (mirror planes, Fischer frames)
     origin X Y                                shift all later coordinates (to place several molecules)
     mark A [B ...]                            soft violet circle behind atoms (to point at them)
     color A [B ...] [COLOUR]                  coloured atom labels (default violet; to track a group between drawings)
     tint COLOUR A-B [C-D ...]                 colour bonds (the bond line, wedge or hash)
   COLOUR is one of red, blue, green, orange, violet (meanings in src/content/sections/_README.md).
   text, line, arrow, curve and mark also take a COLOUR word at the end.
     dot A                                     small filled dot at an atom (attachment point)
     poly X1 Y1 X2 Y2 ... [soft|grey|outline]  shape drawn behind everything (mountain silhouette, orbital boxes)
     arc CX CY R START END                     curved arrow; END < START runs clockwise
     circle CX CY R                            open circle (back carbon of a Newman projection)
     lp A ANGLE [ANGLE ...]                    lone pair(s) on atom A, in the given directions
     charge A + [ANGLE]  /  charge A - [ANGLE] circled charge next to atom A (default angle 45)
     rad A ANGLE                               single electron (radical) on atom A
     lobe P ANGLE LENGTH [soft|dark|empty]     p-orbital lobe from point P (dark = filled, empty = outline)
     curve P1 P2 [BEND] [half]                 curved electron-pushing arrow (half = fishhook, one electron)
   Points (P) in arrow, curve, line and lobe can be numbers "X Y" or "@atom" or "@atom1-atom2" (bond middle)
   or "@atom/ANGLE" (just outside a lone pair drawn at that angle, to start a curved arrow there).
   Text: _{x} is a subscript and ^{+} a superscript (p_{x}, sp^{3}).
   Labels: digits become subscripts (CH3, H2O). The label is centred on its first non-H element symbol,
   so write "OH" for a bond coming from the left and "HO" for one from the right. To centre on another
   part, wrap it in braces: "HOH2{C}". */

const B = 40;                       // bond length in SVG units
const LW = 0.042 * B;               // line width (ACS 0.6 pt on a 14.4 pt bond)
const FS = 0.46 * B;                // atom label size
const TRIM = 0.27 * B;              // bond end clearance at a labelled atom
const DBL = 0.18 * B;               // double bond spacing
const WEDGE = 0.14 * B;             // wedge / hash end width
const HASH_GAP = 0.17 * B;
const SHORT = 0.11 * B;             // inner double-bond line shortening

const W = { // Arial advance widths (em) for label layout
  A: .667, B: .667, C: .722, D: .722, E: .667, F: .611, G: .778, H: .722, I: .278, K: .667, L: .556, M: .833, N: .722,
  O: .778, P: .667, R: .722, S: .667, T: .611, X: .667, Y: .667, Z: .611,
  '(': .333, ')': .333, '*': .389, a: .556, e: .556, h: .556, i: .222, l: .222, n: .556, o: .556, r: .333, s: .5, t: .278, u: .556, '+': .584, '−': .584, '-': .333,
};
const COLOURS = ['red', 'blue', 'green', 'orange', 'violet'];
const colourOf = (toks) => toks.find((x) => COLOURS.includes(x)) || '';
const cw = (ch, sub) => (W[ch] ?? (/\d/.test(ch) ? .556 : .6)) * (sub ? 0.7 : 1);
const f = (n) => Math.round(n * 10) / 10;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function tokenize(line) {
  const out = []; const re = /"([^"]*)"|(\S+)/g; let m;
  while ((m = re.exec(line))) out.push(m[1] !== undefined ? { q: m[1] } : m[2]);
  return out;
}

const lwidth = (s) => [...s].reduce((w, ch) => w + cw(ch, /\d/.test(ch)), 0) * FS;
function splitLabel(label) { // [before, anchor, after]: the label is centred on the anchor part
  const braced = /^(.*)\{(.+?)\}(.*)$/.exec(label); const first = /^((?:H\d*)*)([A-Z][a-z]?)(.*)$/.exec(label);
  if (braced) return [braced[1], braced[2], braced[3]];
  if (first && first[2] !== 'H') return [first[1], first[2], first[3]];
  if (first) return ['', first[2], first[3]];
  return ['', label, ''];
}
function labelExtent(label) { const [pre, mid, post] = splitLabel(label); const wm = lwidth(mid); return { left: wm / 2 + lwidth(pre), right: wm / 2 + lwidth(post) }; }

export function renderMol(src) {
  const atoms = {}; const order = []; const bonds = new Map(); const texts = []; const arrows = []; const lines = [];
  const rings = []; const marks = []; const dots = []; const polys = []; const arcs = []; const circles = []; const lps = []; const charges = []; const rads = []; const lobes = []; const curves = []; let alt = ''; let caption = ''; let ox = 0, oy = 0;
  const key = (a, b) => (a < b ? `${a}|${b}` : `${b}|${a}`);
  const addAtom = (n, x, y, label) => { if (atoms[n]) throw new Error(`mol: atom ${n} defined twice`); atoms[n] = { n, x, y, label: label || '' }; order.push(n); };
  const need = (n) => { if (!atoms[n]) throw new Error(`mol: unknown atom "${n}"`); return atoms[n]; };
  const setBond = (a, b, type, side) => { need(a); need(b); bonds.set(key(a, b), { a, b, type, side }); };

  const readPts = (toks, count) => { // returns [points..., rest tokens]
    const pts = []; let i = 0;
    while (pts.length < count && i < toks.length) {
      const t = toks[i];
      if (typeof t === 'string' && t[0] === '@') {
        const [ref, lpAng] = t.slice(1).split('/'); const [a, b] = ref.split('-');
        if (lpAng !== undefined) { const A = need(a), r = (+lpAng * Math.PI) / 180, d = A.label ? 0.5 : 0.36; pts.push({ x: A.x + Math.cos(r) * d, y: A.y + Math.sin(r) * d }); i += 1; continue; }
        const A = need(a); if (b) { const Bb = need(b); pts.push({ x: (A.x + Bb.x) / 2, y: (A.y + Bb.y) / 2 }); } else pts.push({ x: A.x, y: A.y, atom: A });
        i += 1;
      } else { pts.push({ x: ox + +toks[i], y: oy + +toks[i + 1] }); i += 2; }
    }
    return [pts, toks.slice(i)];
  };
  for (const raw of src.split('\n')) {
    const line = raw.replace(/\s*\/\/.*$/, '').trim(); // "// comment" to end of line
    if (!line) continue;
    if (/^alt:/i.test(line)) { alt = line.slice(4).trim(); continue; }
    if (/^caption:/i.test(line)) { caption = line.slice(8).trim(); continue; }
    const t = tokenize(line); const cmd = t[0];
    const lab = () => { const q = t.find((x) => typeof x === 'object'); return q ? q.q : ''; };
    const nums = t.slice(1).filter((x) => typeof x === 'string');
    if (cmd === 'origin') { ox = +nums[0]; oy = +nums[1]; }
    else if (cmd === 'at') addAtom(nums[0], ox + +nums[1], oy + +nums[2], lab());
    else if (cmd === 'from') {
      const [n, ref, ang, len] = nums; const r = need(ref); const L = len !== undefined ? +len : 1; const a = (+ang * Math.PI) / 180;
      addAtom(n, r.x + L * Math.cos(a), r.y + L * Math.sin(a), lab()); setBond(ref, n, '-');
    } else if (cmd === 'ring') {
      const [p, cx, cy, nn, st] = nums; const N = +nn; const R = 1 / (2 * Math.sin(Math.PI / N));
      const s0 = st !== undefined ? +st : 90; const names = [];
      for (let i = 0; i < N; i++) { const a = ((s0 - (360 / N) * i) * Math.PI) / 180; const n = `${p}${i + 1}`; addAtom(n, ox + +cx + R * Math.cos(a), oy + +cy + R * Math.sin(a), ''); names.push(n); }
      names.forEach((n, i) => setBond(n, names[(i + 1) % N], '-'));
      rings.push({ names, cx: ox + +cx, cy: oy + +cy });
    } else if (cmd === 'bond') {
      for (const spec of t.slice(1)) {
        const m = /^([^-=#>:~]+)([-=#>:~])([^+\-|]+)([+\-|]?)$/.exec(spec);
        if (!m) throw new Error(`mol: bad bond "${spec}"`);
        setBond(m[1], m[3], m[2], m[4] || '');
      }
    } else if (cmd === 'text') texts.push({ x: ox + +nums[0], y: oy + +nums[1], s: lab(), opts: nums.slice(2) });
    else if (cmd === 'mark') { const c = colourOf(nums); nums.filter((n) => !COLOURS.includes(n)).forEach((n) => marks.push({ a: need(n), c })); }
    else if (cmd === 'color') { const c = colourOf(nums) || 'violet'; nums.filter((n) => !COLOURS.includes(n)).forEach((n) => { need(n).hl = c; }); }
    else if (cmd === 'tint') { const c = colourOf(nums); for (const spec of nums.filter((n) => !COLOURS.includes(n))) { const m = /^(.+?)[-=#>:~](.+)$/.exec(spec); if (!m) throw new Error(`mol: bad tint "${spec}"`); const k = key(m[1], m[2]); if (!bonds.has(k)) throw new Error(`mol: no bond ${spec} to tint`); bonds.get(k).c = c; } }
    else if (cmd === 'circle') circles.push({ x: ox + +nums[0], y: oy + +nums[1], r: +nums[2] });
    else if (cmd === 'dot') dots.push(need(nums[0]));
    else if (cmd === 'poly') { const v = nums.filter((x) => !isNaN(+x)).map(Number); const pts = []; for (let i = 0; i + 1 < v.length; i += 2) pts.push([ox + v[i], oy + v[i + 1]]); polys.push({ pts, cls: nums.includes('grey') ? 'grey' : nums.includes('outline') ? 'outline' : 'soft' }); }
    else if (cmd === 'arc') arcs.push({ cx: ox + +nums[0], cy: oy + +nums[1], r: +nums[2], a0: +nums[3], a1: +nums[4] });
    else if (cmd === 'arrow') { const [[p, q], rest] = readPts(nums, 2); arrows.push({ x1: p.x, y1: p.y, x2: q.x, y2: q.y, both: rest.includes('both'), eq: rest.includes('eq'), c: colourOf(rest) }); }
    else if (cmd === 'line') { const [[p, q], rest] = readPts(nums, 2); lines.push({ x1: p.x, y1: p.y, x2: q.x, y2: q.y, dash: rest.includes('dash'), c: colourOf(rest) }); }
    else if (cmd === 'lp') { const a = need(nums[0]); nums.slice(1).forEach((g) => lps.push({ a, ang: +g })); }
    else if (cmd === 'charge') charges.push({ a: need(nums[0]), sign: nums[1], ang: nums[2] !== undefined ? +nums[2] : 45 });
    else if (cmd === 'rad') rads.push({ a: need(nums[0]), ang: +nums[1] });
    else if (cmd === 'lobe') { const [[p], rest] = readPts(nums, 1); lobes.push({ p, ang: +rest[0], len: +rest[1], cls: rest[2] || 'soft' }); }
    else if (cmd === 'curve') { const [[p, q], rest] = readPts(nums, 2); const num = rest.find((x) => !isNaN(+x)); curves.push({ p, q, bend: num !== undefined ? +num : 0.35, half: rest.includes('half'), c: colourOf(rest) }); }
    else throw new Error(`mol: unknown command "${cmd}"`);
  }

  const P = (a) => ({ x: a.x * B, y: -a.y * B });
  const neighbours = (n) => [...bonds.values()].filter((b) => b.a === n || b.b === n).map((b) => (b.a === n ? b.b : b.a));
  const out = []; const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const grow = (x, y, r = 0) => { box.x0 = Math.min(box.x0, x - r); box.y0 = Math.min(box.y0, y - r); box.x1 = Math.max(box.x1, x + r); box.y1 = Math.max(box.y1, y + r); };
  const seg = (x1, y1, x2, y2, w = LW, cls = '') => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="${f(w)}"${cls ? ` class="${cls}"` : ''}/>`;

  for (const pg of polys) { pg.pts.forEach(([x, y]) => grow(x * B, -y * B)); out.push(`<polygon points="${pg.pts.map(([x, y]) => `${f(x * B)},${f(-y * B)}`).join(' ')}" class="${pg.cls}"/>`); }
  for (const l of lobes) {
    const r = (l.ang * Math.PI) / 180, L = l.len * B; const g = l.p.atom && l.p.atom.label ? 0.24 * B : 0; // clear the atom label
    const cx = l.p.x * B + Math.cos(r) * (g + L / 2), cy = -l.p.y * B - Math.sin(r) * (g + L / 2);
    grow(cx, cy, L / 2);
    out.push(`<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(L / 2)}" ry="${f(L * 0.27)}" transform="rotate(${f(-l.ang)} ${f(cx)} ${f(cy)})" class="lobe ${l.cls}" stroke-width="${f(LW * 0.8)}"/>`);
  }
  for (const { a, c } of marks) { const p = P(a); grow(p.x, p.y, 0.34 * B); out.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(0.3 * B)}" class="mark${c ? ` c-${c}` : ''}"/>`); }
  // how far a bond leaving labelled atom A in screen direction (ux, uy) must stop to clear the whole label
  const trimFor = (A, ux, uy) => {
    const { left, right } = labelExtent(A.label); const pad = 0.09 * B, h = 0.36 * FS + 0.1 * B;
    const tx = ux > 1e-6 ? (right + pad) / ux : ux < -1e-6 ? (left + pad) / -ux : Infinity;
    const ty = Math.abs(uy) > 1e-6 ? h / Math.abs(uy) : Infinity;
    return Math.max(TRIM, Math.min(tx, ty));
  };
  for (const b of bonds.values()) {
    const A = atoms[b.a], Bt = atoms[b.b]; const p = P(A), q = P(Bt);
    const d = Math.hypot(q.x - p.x, q.y - p.y); const ux = (q.x - p.x) / d, uy = (q.y - p.y) / d; const nx = -uy, ny = ux; // left normal (screen)
    const ta = b.type !== '~' && A.label ? trimFor(A, ux, uy) : 0, tb = b.type !== '~' && Bt.label ? trimFor(Bt, -ux, -uy) : 0;
    const s = { x: p.x + ux * ta, y: p.y + uy * ta }, e = { x: q.x - ux * tb, y: q.y - uy * tb };
    grow(p.x, p.y); grow(q.x, q.y);
    if (b.c) out.push(`<g class="c-${b.c}">`);
    if (b.type === '-' || b.type === '~') out.push(seg(s.x, s.y, e.x, e.y));
    else if (b.type === '#') { out.push(seg(s.x, s.y, e.x, e.y)); for (const k of [1, -1]) out.push(seg(s.x + nx * DBL * k, s.y + ny * DBL * k, e.x + nx * DBL * k, e.y + ny * DBL * k)); }
    else if (b.type === '=') {
      let side = b.side === '+' ? 1 : b.side === '-' ? -1 : 0; let auto = !b.side;
      if (auto) {
        const ring = rings.find((r) => r.names.includes(b.a) && r.names.includes(b.b));
        if (ring) { const c = { x: ring.cx * B, y: -ring.cy * B }; const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2; side = (c.x - mx) * nx + (c.y - my) * ny > 0 ? 1 : -1; }
        else {
          const others = [...neighbours(b.a).filter((n) => n !== b.b), ...neighbours(b.b).filter((n) => n !== b.a)];
          const terminal = !neighbours(b.a).some((n) => n !== b.b) || !neighbours(b.b).some((n) => n !== b.a) || A.label || Bt.label;
          if (!terminal) { let sc = 0; for (const n of others) { const o = P(atoms[n]); sc += (o.x - (p.x + q.x) / 2) * nx + (o.y - (p.y + q.y) / 2) * ny; } side = sc >= 0 ? 1 : -1; }
        }
      }
      if (!side) { const h = DBL / 2; for (const k of [1, -1]) out.push(seg(s.x + nx * h * k, s.y + ny * h * k, e.x + nx * h * k, e.y + ny * h * k)); }
      else {
        out.push(seg(s.x, s.y, e.x, e.y));
        const sa = ta ? 0 : SHORT, sb = tb ? 0 : SHORT;
        out.push(seg(s.x + ux * sa + nx * DBL * side, s.y + uy * sa + ny * DBL * side, e.x - ux * sb + nx * DBL * side, e.y - uy * sb + ny * DBL * side));
      }
    } else if (b.type === '>') {
      const h = WEDGE / 2;
      out.push(`<polygon points="${f(s.x)},${f(s.y)} ${f(e.x + nx * h)},${f(e.y + ny * h)} ${f(e.x - nx * h)},${f(e.y - ny * h)}" class="fill"/>`);
    } else if (b.type === ':') {
      const L = Math.hypot(e.x - s.x, e.y - s.y); const n = Math.max(3, Math.round(L / HASH_GAP));
      for (let i = 0; i <= n; i++) {
        const u = i / n; const w = Math.max(0.03 * B, WEDGE * u) / 2; const cx = s.x + (e.x - s.x) * u, cy = s.y + (e.y - s.y) * u;
        out.push(seg(cx + nx * w, cy + ny * w, cx - nx * w, cy - ny * w, LW * 0.8));
      }
    }
    if (b.c) out.push('</g>');
  }

  // atom labels
  for (const n of order) {
    const a = atoms[n]; if (!a.label) continue; const p = P(a); grow(p.x, p.y, FS * 0.6);
    let pre = '', mid = a.label, post = '';
    const braced = /^(.*)\{(.+?)\}(.*)$/.exec(a.label);   // "ClH2{C}": centre on the braced part
    const first = /^((?:H\d*)*)([A-Z][a-z]?)(.*)$/.exec(a.label);
    if (braced) { pre = braced[1]; mid = braced[2]; post = braced[3]; }
    else if (first && first[2] !== 'H') { pre = first[1]; mid = first[2]; post = first[3]; }
    else if (first) { mid = first[2]; post = first[3]; }
    const width = (s) => [...s].reduce((w, ch) => w + cw(ch, /\d/.test(ch)), 0) * FS;
    const span = (s) => [...s].map((ch) => (/\d/.test(ch) ? `<tspan dy="${f(0.22 * FS)}" font-size="${f(0.7 * FS)}">${ch}</tspan><tspan dy="${f(-0.22 * FS)}">​</tspan>` : esc(ch))).join('');
    const y = p.y + 0.36 * FS; const wm = width(mid);
    const ac = a.hl ? `atom hl c-${a.hl}` : 'atom';
    out.push(`<text x="${f(p.x)}" y="${f(y)}" text-anchor="middle" class="${ac}">${span(mid)}</text>`);
    if (pre) { out.push(`<text x="${f(p.x - wm / 2)}" y="${f(y)}" text-anchor="end" class="${ac}">${span(pre)}</text>`); grow(p.x - wm / 2 - width(pre), p.y, FS * 0.5); }
    if (post) { out.push(`<text x="${f(p.x + wm / 2)}" y="${f(y)}" text-anchor="start" class="${ac}">${span(post)}</text>`); grow(p.x + wm / 2 + width(post), p.y, FS * 0.5); }
  }

  for (const l of lines) {
    const x1 = l.x1 * B, y1 = -l.y1 * B, x2 = l.x2 * B, y2 = -l.y2 * B; grow(x1, y1); grow(x2, y2);
    out.push(`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="${f(LW)}" class="${l.dash ? 'dash' : 'aux'}${l.c ? ` c-${l.c}` : ''}"/>`);
  }
  for (const r of arrows) {
    if (r.c) out.push(`<g class="c-${r.c}">`);
    const x1 = r.x1 * B, y1 = -r.y1 * B, x2 = r.x2 * B, y2 = -r.y2 * B; grow(x1, y1, 6); grow(x2, y2, 6);
    const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, nx = -uy, ny = ux; const hl = 0.24 * B, hw = 0.09 * B;
    const head = (x, y, sx) => `<polygon points="${f(x)},${f(y)} ${f(x - sx * ux * hl + nx * hw)},${f(y - sx * uy * hl + ny * hw)} ${f(x - sx * ux * hl - nx * hw)},${f(y - sx * uy * hl - ny * hw)}" class="fill"/>`;
    if (r.eq) { // equilibrium: two half-headed arrows
      const g = 0.075 * B, ax = x1 - nx * g, ay = y1 - ny * g, bx = x2 - nx * g, by = y2 - ny * g, cx = x1 + nx * g, cy = y1 + ny * g, dx = x2 + nx * g, dy = y2 + ny * g;
      out.push(seg(ax, ay, bx, by)); out.push(`<polygon points="${f(bx)},${f(by)} ${f(bx - ux * hl - nx * hw * 1.3)},${f(by - uy * hl - ny * hw * 1.3)} ${f(bx - ux * hl)},${f(by - uy * hl)}" class="fill"/>`);
      out.push(seg(cx, cy, dx, dy)); out.push(`<polygon points="${f(cx)},${f(cy)} ${f(cx + ux * hl + nx * hw * 1.3)},${f(cy + uy * hl + ny * hw * 1.3)} ${f(cx + ux * hl)},${f(cy + uy * hl)}" class="fill"/>`);
      if (r.c) out.push('</g>');
      continue;
    }
    out.push(seg(x1 + (r.both ? ux * hl * 0.8 : 0), y1 + (r.both ? uy * hl * 0.8 : 0), x2 - ux * hl * 0.8, y2 - uy * hl * 0.8));
    out.push(head(x2, y2, 1)); if (r.both) out.push(head(x1, y1, -1));
    if (r.c) out.push('</g>');
  }
  for (const c of circles) { grow(c.x * B, -c.y * B, c.r * B); out.push(`<circle cx="${f(c.x * B)}" cy="${f(-c.y * B)}" r="${f(c.r * B)}" class="ring" stroke-width="${f(LW)}"/>`); }
  const off = (a, ang, d) => { const p = P(a), r = (ang * Math.PI) / 180; return { x: p.x + Math.cos(r) * d, y: p.y - Math.sin(r) * d, ux: Math.cos(r), uy: -Math.sin(r) }; };
  for (const e of lps) {
    const c = off(e.a, e.ang, (e.a.label ? 0.36 : 0.22) * B); const px = -c.uy * 0.075 * B, py = c.ux * 0.075 * B; grow(c.x, c.y, 0.1 * B);
    for (const k of [1, -1]) out.push(`<circle cx="${f(c.x + px * k)}" cy="${f(c.y + py * k)}" r="${f(0.036 * B)}" class="fill"/>`);
  }
  for (const e of rads) { const c = off(e.a, e.ang, (e.a.label ? 0.36 : 0.22) * B); grow(c.x, c.y, 0.1 * B); out.push(`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${f(0.04 * B)}" class="fill"/>`); }
  for (const e of charges) {
    const c = off(e.a, e.ang, (e.a.label ? 0.42 : 0.3) * B), R = 0.12 * B, h = 0.065 * B; grow(c.x, c.y, R + 2);
    out.push(`<circle cx="${f(c.x)}" cy="${f(c.y)}" r="${f(R)}" class="ring" stroke-width="${f(LW * 0.7)}"/>`);
    out.push(seg(c.x - h, c.y, c.x + h, c.y, LW * 0.7));
    if (e.sign === '+') out.push(seg(c.x, c.y - h, c.x, c.y + h, LW * 0.7));
  }
  for (const c of curves) {
    let p = { x: c.p.x * B, y: -c.p.y * B }, q = { x: c.q.x * B, y: -c.q.y * B };
    const d = Math.hypot(q.x - p.x, q.y - p.y) || 1, ux = (q.x - p.x) / d, uy = (q.y - p.y) / d;
    const nx = uy, ny = -ux; // left of p->q in math orientation
    const ctrl = { x: (p.x + q.x) / 2 + nx * c.bend * d, y: (p.y + q.y) / 2 + ny * c.bend * d };
    const trimEnd = c.q.atom && c.q.atom.label ? 0.28 * B : 0.06 * B; const trimStart = c.p.atom && c.p.atom.label ? 0.22 * B : 0;
    const tq = { x: q.x - ctrl.x, y: q.y - ctrl.y }; const tl = Math.hypot(tq.x, tq.y) || 1; q = { x: q.x - (tq.x / tl) * trimEnd, y: q.y - (tq.y / tl) * trimEnd };
    const tp = { x: ctrl.x - p.x, y: ctrl.y - p.y }; const pl = Math.hypot(tp.x, tp.y) || 1; p = { x: p.x + (tp.x / pl) * trimStart, y: p.y + (tp.y / pl) * trimStart };
    const hx = (q.x - ctrl.x) / tl, hy = (q.y - ctrl.y) / tl, hl = 0.22 * B, hw = 0.085 * B; const bx = q.x - hx * hl, by = q.y - hy * hl;
    grow(p.x, p.y); grow(q.x, q.y); grow(ctrl.x, ctrl.y);
    if (c.c) out.push(`<g class="c-${c.c}">`);
    out.push(`<path d="M${f(p.x)} ${f(p.y)} Q${f(ctrl.x)} ${f(ctrl.y)} ${f(bx + hx * hl * 0.3)} ${f(by + hy * hl * 0.3)}" class="arcl" stroke-width="${f(LW)}"/>`);
    out.push(c.half ? `<polygon points="${f(q.x)},${f(q.y)} ${f(bx + hy * hw * 1.2)},${f(by - hx * hw * 1.2)} ${f(bx)},${f(by)}" class="fill accent"/>`
      : `<polygon points="${f(q.x)},${f(q.y)} ${f(bx + hy * hw)},${f(by - hx * hw)} ${f(bx - hy * hw)},${f(by + hx * hw)}" class="fill accent"/>`);
    if (c.c) out.push('</g>');
  }
  for (const a of dots) { const p = P(a); out.push(`<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(0.07 * B)}" class="fill"/>`); }
  for (const c of arcs) {
    const pt = (deg) => { const r = (deg * Math.PI) / 180; return { x: (c.cx + c.r * Math.cos(r)) * B, y: -(c.cy + c.r * Math.sin(r)) * B }; };
    const cwise = c.a1 < c.a0; const span = Math.abs(c.a1 - c.a0); const s0 = pt(c.a0), e0 = pt(c.a1);
    const hl = 0.24 * B, hw = 0.09 * B; const back = (hl * 0.8) / (c.r * B) * (180 / Math.PI); const eArc = pt(cwise ? c.a1 + back : c.a1 - back);
    out.push(`<path d="M${f(s0.x)} ${f(s0.y)} A${f(c.r * B)} ${f(c.r * B)} 0 ${span - back > 180 ? 1 : 0} ${cwise ? 1 : 0} ${f(eArc.x)} ${f(eArc.y)}" class="arcl" stroke-width="${f(LW)}"/>`);
    const r1 = (c.a1 * Math.PI) / 180; let tx = cwise ? Math.sin(r1) : -Math.sin(r1), ty = cwise ? Math.cos(r1) : -Math.cos(r1); // screen tangent
    const nx = -ty, ny = tx;
    out.push(`<polygon points="${f(e0.x)},${f(e0.y)} ${f(e0.x - tx * hl + nx * hw)},${f(e0.y - ty * hl + ny * hw)} ${f(e0.x - tx * hl - nx * hw)},${f(e0.y - ty * hl - ny * hw)}" class="fill accent"/>`);
    grow((c.cx - c.r) * B, -(c.cy - c.r) * B); grow((c.cx + c.r) * B, -(c.cy + c.r) * B);
  }
  for (const t of texts) {
    const x = t.x * B, y = -t.y * B; const o = t.opts;
    const cls = o.includes('num') ? 'num' : o.includes('cap') ? 'cap' : o.includes('bold') ? 'bold' : 'note';
    const size = cls === 'num' ? 0.36 * B : 0.38 * B;
    const anchor = o.includes('start') ? 'start' : o.includes('end') ? 'end' : 'middle';
    const est = t.s.replace(/[_^]\{|\}/g, '').length * size * 0.55; grow(anchor === 'start' ? x + est : anchor === 'end' ? x - est : x - est / 2, y, size * 0.7); grow(anchor === 'middle' ? x + est / 2 : x, y, size * 0.7);
    out.push(`<text x="${f(x)}" y="${f(y + size * 0.35)}" text-anchor="${anchor}" font-size="${f(size)}" class="${cls}${colourOf(o) ? ` c-${colourOf(o)}` : ''}">${esc(t.s).replace(/([_^])\{([^}]*)\}/g, (m, k, v) => { const d = f((k === '_' ? 0.25 : -0.38) * size); return `<tspan dy="${d}" font-size="${f(0.7 * size)}">${v}</tspan><tspan dy="${f(-d)}">\u200b</tspan>`; })}</text>`);
  }

  const pad = 0.3 * B; const vx = box.x0 - pad, vy = box.y0 - pad, vw = box.x1 - box.x0 + 2 * pad, vh = box.y1 - box.y0 + 2 * pad;
  const scale = 0.85; // 1 bond ≈ 34 CSS px
  const svg = `<svg class="mol" viewBox="${f(vx)} ${f(vy)} ${f(vw)} ${f(vh)}" width="${f(vw * scale)}" height="${f(vh * scale)}" role="img" aria-label="${esc(alt || caption || 'Chemical structure')}" font-size="${f(FS)}">${out.join('')}</svg>`;
  return `<figure class="mol-fig">${svg}${caption ? `<figcaption>${caption}</figcaption>` : ''}</figure>`;
}
