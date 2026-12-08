/* Stereocenter toolkit for the R/S trainer and the 3D model widget (runs in the browser and in Node).
   - GROUPS: substituents with their CIP rank, the atoms used to explain ties, 2D labels and a 3D build recipe.
   - makeCenter(): one stereocenter, four groups in four drawing slots, plus a 3D model that matches the drawing.
   - answer(): R or S from the real 3D geometry. explain(): the same answer the way a student reads the drawing.
   Ranks are hand-checked CIP orders (higher = higher priority); every pair in the pool is decided at the first
   or second sphere, so no deeper tie-breaking is ever needed. */

export const GROUPS = {
  Br:      { rank: 13, first: 'Br', list: null,        label: ['Br', 'Br'],                 build: { el: 'Br' } },
  Cl:      { rank: 12, first: 'Cl', list: null,        label: ['Cl', 'Cl'],                 build: { el: 'Cl' } },
  OH:      { rank: 11, first: 'O',  list: null,        label: ['OH', 'HO'],                 build: { el: 'O', kids: [{ el: 'H' }] } },
  NH2:     { rank: 10, first: 'N',  list: null,        label: ['NH2', 'H2N'],               build: { el: 'N', kids: [{ el: 'H' }, { el: 'H' }] } },
  CH2Cl:   { rank: 9,  first: 'C',  list: 'Cl, H, H',  label: ['CH2Cl', 'ClH2{C}'],         build: { el: 'C', kids: [{ el: 'Cl' }, { el: 'H' }, { el: 'H' }] } },
  COOH:    { rank: 8,  first: 'C',  list: 'O, O, O',   label: ['COOH', 'HOO{C}'],           build: { el: 'C', sp2: true, kids: [{ el: 'O', order: 2 }, { el: 'O', kids: [{ el: 'H' }] }] } },
  CHO:     { rank: 7,  first: 'C',  list: 'O, O, H',   label: ['CHO', 'OH{C}'],             build: { el: 'C', sp2: true, kids: [{ el: 'O', order: 2 }, { el: 'H' }] } },
  CH2OH:   { rank: 6,  first: 'C',  list: 'O, H, H',   label: ['CH2OH', 'HOH2{C}'],         build: { el: 'C', kids: [{ el: 'O', kids: [{ el: 'H' }] }, { el: 'H' }, { el: 'H' }] } },
  tBu:     { rank: 5,  first: 'C',  list: 'C, C, C',   label: ['C(CH3)3', '(H3C)3{C}'],     build: { el: 'C', kids: [ME(), ME(), ME()] } },
  iPr:     { rank: 4,  first: 'C',  list: 'C, C, H',   label: ['CH(CH3)2', '(H3C)2H{C}'],   build: { el: 'C', kids: [ME(), ME(), { el: 'H' }] } },
  Et:      { rank: 3,  first: 'C',  list: 'C, H, H',   label: ['CH2CH3', 'H3CH2{C}'],       build: { el: 'C', kids: [ME(), { el: 'H' }, { el: 'H' }] } },
  Me:      { rank: 2,  first: 'C',  list: 'H, H, H',   label: ['CH3', 'H3C'],               build: ME() },
  H:       { rank: 1,  first: 'H',  list: null,        label: ['H', 'H'],                   build: { el: 'H' } },
};
function ME() { return { el: 'C', kids: [{ el: 'H' }, { el: 'H' }, { el: 'H' }] }; }
const Z = { H: 1, C: 6, N: 7, O: 8, Cl: 17, Br: 35 };
export const NAMES = { Br: 'Br', Cl: 'Cl', OH: 'OH', NH2: 'NH₂', CH2Cl: 'CH₂Cl', COOH: 'COOH', CHO: 'CHO', CH2OH: 'CH₂OH', tBu: 'C(CH₃)₃', iPr: 'CH(CH₃)₂', Et: 'CH₂CH₃', Me: 'CH₃', H: 'H' };

/* drawing slots: 2D angle used in the drawing, and the real tetrahedral direction (x right, y up, z toward you) */
const T = Math.sqrt(2 / 3), U = Math.sqrt(1 / 3);
export const SLOTS = {
  left:  { ang: 210, kind: 'plane', dir: [Math.cos(215.26 * Math.PI / 180), Math.sin(215.26 * Math.PI / 180), 0] },
  right: { ang: 330, kind: 'plane', dir: [Math.cos(324.74 * Math.PI / 180), Math.sin(324.74 * Math.PI / 180), 0] },
  wedge: { ang: 65,  kind: 'wedge', dir: [0, U, T] },
  dash:  { ang: 115, kind: 'dash',  dir: [0, U, -T] },
};
const SLOT_ORDER = ['left', 'right', 'wedge', 'dash'];

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sc = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return sc(a, 1 / l); };
const rotZ = (v, deg) => { const r = deg * Math.PI / 180, c = Math.cos(r), s = Math.sin(r); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };

/* one stereocenter: groups = { left, right, wedge, dash } (keys of GROUPS); turn = in-plane rotation of the whole drawing */
export function makeCenter(groups, turn = 0) {
  const slots = SLOT_ORDER.map((s) => ({ slot: s, g: groups[s], kind: SLOTS[s].kind, ang: SLOTS[s].ang + turn, dir: rotZ(SLOTS[s].dir, turn) }));
  const ranked = [...slots].sort((a, b) => GROUPS[b.g].rank - GROUPS[a.g].rank);
  ranked.forEach((x, i) => { x.p = i + 1; });
  return { slots, ranked, turn };
}

/* the answer from 3D: look from the side opposite group 4; clockwise 1 -> 2 -> 3 is R */
export function answer(c) {
  const [v1, v2, v3] = c.ranked.map((x) => x.dir);
  return dot(cross(v1, v2), v3) < 0 ? 'R' : 'S';
}

/* the answer the way a student reads the drawing, with the steps */
export function explain(c) {
  const [g1, g2, g3, g4] = c.ranked;
  const turnDir = (a, b, d) => { // apparent direction of a -> b -> d in the drawing
    const p = (x) => [Math.cos(x.ang * Math.PI / 180), Math.sin(x.ang * Math.PI / 180)];
    const [A, B, D] = [p(a), p(b), p(d)];
    const cr = (B[0] - A[0]) * (D[1] - B[1]) - (B[1] - A[1]) * (D[0] - B[0]);
    return cr < 0 ? 'clockwise' : 'counter-clockwise';
  };
  const flip = (x) => (x === 'R' ? 'S' : 'R');
  const fromDir = (d) => (d === 'clockwise' ? 'R' : 'S');
  const steps = [];
  steps.push({ k: 'rank', text: `Rank the groups: ${c.ranked.map((x) => `${x.p} = ${NAMES[x.g]}`).join(', ')}.`, why: rankReasons(c.ranked) });
  let result;
  if (g4.kind === 'dash') {
    const d = turnDir(g1, g2, g3);
    steps.push({ k: 'where', text: 'Group 4 is on the dash, pointing away from you. Read the drawing as it is.' });
    steps.push({ k: 'trace', text: `1 → 2 → 3 runs ${d}.` });
    result = fromDir(d);
    steps.push({ k: 'answer', text: `${d === 'clockwise' ? 'Clockwise' : 'Counter-clockwise'} = ${result}.` });
  } else if (g4.kind === 'wedge') {
    const d = turnDir(g1, g2, g3);
    steps.push({ k: 'where', text: 'Group 4 is on the wedge, pointing at you. Read it, then flip the answer.' });
    steps.push({ k: 'trace', text: `1 → 2 → 3 runs ${d}, which looks like ${fromDir(d)}.` });
    result = flip(fromDir(d));
    steps.push({ k: 'answer', text: `Group 4 points at you, so flip it: ${result}.` });
  } else {
    const dashG = c.slots.find((x) => x.kind === 'dash');
    const swapped = c.ranked.map((x) => (x === g4 ? { ...x, ang: dashG.ang } : x === dashG ? { ...x, ang: g4.ang } : x));
    const d = turnDir(swapped[0], swapped[1], swapped[2]);
    steps.push({ k: 'where', text: `Group 4 is in the plane. Swap it with the dashed group (${NAMES[dashG.g]}), so group 4 is now on the dash.` });
    steps.push({ k: 'trace', text: `In the swapped drawing, 1 → 2 → 3 runs ${d}: ${fromDir(d)}.` });
    result = flip(fromDir(d));
    steps.push({ k: 'answer', text: `One swap inverts the stereocenter, so the original is the opposite: ${result}.` });
  }
  return { result, steps };
}

function rankReasons(r) {
  const out = [];
  for (let i = 0; i < 3; i++) {
    const a = GROUPS[r[i].g], b = GROUPS[r[i + 1].g];
    if (a.first !== b.first) out.push(`${NAMES[r[i].g]} beats ${NAMES[r[i + 1].g]}: ${a.first} (${Z[a.first]}) > ${b.first} (${Z[b.first]}).`);
    else out.push(`${NAMES[r[i].g]} beats ${NAMES[r[i + 1].g]}: both start with ${a.first}, then (${a.list}) beats (${b.list}).`);
  }
  return out;
}

/* mol.js spec for the 2D drawing. numbers: show priorities. */
export function drawSpec(c, { numbers = false, alt = '' } = {}) {
  const L = ['at x 0 0'];
  const bonds = [];
  c.slots.forEach((s, i) => {
    const left = Math.cos(s.ang * Math.PI / 180) < -0.3;
    const lab = GROUPS[s.g].label[left ? 1 : 0];
    L.push(`from g${i} x ${s.ang} 1 "${lab}"`);
    if (s.kind === 'wedge') bonds.push(`x>g${i}`); else if (s.kind === 'dash') bonds.push(`x:g${i}`);
    if (numbers) { // beside the middle of the bond, on the side away from the other bonds
      const r = s.ang * Math.PI / 180, d = [Math.cos(r), Math.sin(r)];
      const others = c.slots.filter((o) => o !== s).reduce((acc, o) => [acc[0] + Math.cos(o.ang * Math.PI / 180), acc[1] + Math.sin(o.ang * Math.PI / 180)], [0, 0]);
      let n = [-d[1], d[0]]; if (n[0] * others[0] + n[1] * others[1] > 0) n = [d[1], -d[0]];
      L.push(`text ${(d[0] * 0.5 + n[0] * 0.32).toFixed(2)} ${(d[1] * 0.5 + n[1] * 0.32).toFixed(2)} "${s.p}" num`);
    }
  });
  if (bonds.length) L.push('bond ' + bonds.join(' '));
  if (alt) L.unshift('alt: ' + alt);
  return L.join('\n');
}

/* a random question. Mostly includes H, like real exam questions. */
export function randomCenter(rand = Math.random) {
  const pool = Object.keys(GROUPS).filter((k) => k !== 'H');
  const pick = [];
  if (rand() < 0.8) pick.push('H');
  const HETERO = ['Br', 'Cl', 'OH', 'NH2']; // at most one on the stereocenter, so every molecule is a stable, real one
  while (pick.length < 4) { const g = pool[Math.floor(rand() * pool.length)]; if (pick.includes(g)) continue; if (HETERO.includes(g) && pick.some((x) => HETERO.includes(x))) continue; pick.push(g); }
  for (let i = pick.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pick[i], pick[j]] = [pick[j], pick[i]]; }
  const groups = {}; SLOT_ORDER.forEach((s, i) => { groups[s] = pick[i]; });
  const turn = [0, 0, 90, 180, 270][Math.floor(rand() * 5)];
  return makeCenter(groups, turn);
}

/* 3D model: atoms [{el, p:[x,y,z], group, rank}] and bonds [[i, j, order]] in ångström-ish units */
const BL = { 'C-H': 1.09, 'C-C': 1.54, 'C-O': 1.43, 'C=O': 1.21, 'C-N': 1.47, 'C-Cl': 1.77, 'C-Br': 1.94, 'O-H': 0.96, 'N-H': 1.01 };
const blen = (a, b, o) => BL[`${a}${o === 2 ? '=' : '-'}${b}`] || BL[`${b}${o === 2 ? '=' : '-'}${a}`] || 1.5;

export function model3d(c) {
  const atoms = [{ el: 'C', p: [0, 0, 0], center: true }]; const bonds = [];
  const place = (node, parentIdx, dir, group, rank, top) => {
    const parent = atoms[parentIdx]; const L = blen(parent.el, node.el, node.order || 1);
    const p = add(parent.p, sc(dir, L)); const idx = atoms.length;
    atoms.push({ el: node.el, p, group, rank: top ? rank : 0 }); bonds.push([parentIdx, idx, node.order || 1]);
    const kids = node.kids || []; if (!kids.length) return;
    const back = sc(dir, -1); // direction back to the parent
    const ref = Math.abs(back[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    const u = norm(cross(back, ref)), v = cross(back, u);
    if (node.sp2) {
      kids.forEach((k, i) => { const th = (i === 0 ? 1 : -1) * (120 * Math.PI / 180); place(k, idx, norm(add(sc(back, Math.cos(th)), sc(u, Math.sin(th)))), group, rank, false); });
    } else {
      const a = 109.47 * Math.PI / 180; const phase = 0.3;
      kids.forEach((k, i) => { const th = phase + i * 2 * Math.PI / 3; const d = norm(add(sc(back, Math.cos(a)), sc(add(sc(u, Math.cos(th)), sc(v, Math.sin(th))), Math.sin(a)))); place(k, idx, d, group, rank, false); });
    }
  };
  c.slots.forEach((s) => place(GROUPS[s.g].build, 0, s.dir, s.g, s.p, true));
  return { atoms, bonds };
}

/* named demo molecules for the model widget */
export const DEMOS = {
  'R-butan-2-ol': { left: 'Me', right: 'Et', wedge: 'OH', dash: 'H' },
};
