/* Small 3D ball-and-stick viewer (canvas, no libraries) for stereocenter models from stereo.js.
   Drag or use the arrow keys to turn it. "Put group 4 in the back" animates the R/S viewing position and
   then shows the 1 -> 2 -> 3 direction. Colours match the mechanism pages' element key. */

const EL = {
  C:  { name: 'Carbon',   r: 0.36, c: ['#8a93a8', '#3b4559', '#1b2335'] },
  H:  { name: 'Hydrogen', r: 0.24, c: ['#ffffff', '#e4e3ec', '#b9b7c7'] },
  N:  { name: 'Nitrogen', r: 0.34, c: ['#9db4ff', '#3256c8', '#1a2f7a'] },
  O:  { name: 'Oxygen',   r: 0.34, c: ['#ffb1a6', '#d0382a', '#7a1a12'] },
  Cl: { name: 'Chlorine', r: 0.42, c: ['#a6e8c0', '#2e8b57', '#14502e'] },
  Br: { name: 'Bromine',  r: 0.46, c: ['#e7a27a', '#a24a1c', '#5e2a0e'] },
};
const ORDER = ['C', 'H', 'N', 'O', 'Cl', 'Br'];
const VIOLET = '#6b509c', NAVY = '#02183d';

const mul = (A, B) => A.map((row) => [0, 1, 2].map((j) => row[0] * B[0][j] + row[1] * B[1][j] + row[2] * B[2][j]));
const app = (M, v) => [M[0][0] * v[0] + M[0][1] * v[1] + M[0][2] * v[2], M[1][0] * v[0] + M[1][1] * v[1] + M[1][2] * v[2], M[2][0] * v[0] + M[2][1] * v[1] + M[2][2] * v[2]];
const axisAngle = (u, a) => { const [x, y, z] = u, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
  return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]; };
const rotY = (d) => axisAngle([0, 1, 0], d * Math.PI / 180);
const rotX = (d) => axisAngle([1, 0, 0], d * Math.PI / 180);
const norm = (v) => { const l = Math.hypot(...v) || 1; return v.map((x) => x / l); };

export function mountViewer(host, model, { title = 'Rotatable 3D model', start = 25 } = {}) {
  const els = [...new Set(model.atoms.map((a) => a.el))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  host.classList.add('viewer');
  host.innerHTML = `
    <canvas tabindex="0" role="img" aria-label="${title}. Drag or use the arrow keys to rotate."></canvas>
    <p class="viewer-hint">Drag to turn it. Arrow keys work too.</p>
    <div class="viewer-btns">
      <button type="button" class="btn ghost v-back">Put group 4 in the back</button>
      <button type="button" class="btn ghost v-num" aria-pressed="true">Priorities</button>
      <button type="button" class="btn ghost v-reset">Match the drawing</button>
    </div>
    <p class="viewer-say" aria-live="polite"></p>
    <ul class="viewer-key" aria-label="Colour key">${els.map((e) => `<li><span style="background:radial-gradient(circle at 38% 34%,${EL[e].c[0]},${EL[e].c[1]} 55%,${EL[e].c[2]})"></span>${EL[e].name}</li>`).join('')}</ul>`;
  const cv = host.querySelector('canvas'), ctx = cv.getContext('2d'), say = host.querySelector('.viewer-say');
  const START = rotY(start);
  let M = START, showNum = true, overlay = null, anim = null;
  const center = model.atoms[0].p;
  const R0 = Math.max(...model.atoms.map((a) => Math.hypot(a.p[0] - center[0], a.p[1] - center[1], a.p[2] - center[2]) + EL[a.el].r));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() { const w = host.clientWidth || 320, h = Math.min(340, Math.max(240, w * 0.62)); const d = window.devicePixelRatio || 1;
    cv.style.width = w + 'px'; cv.style.height = h + 'px'; cv.width = Math.round(w * d); cv.height = Math.round(h * d); ctx.setTransform(d, 0, 0, d, 0, 0); return { w, h }; }
  let dim = size();

  function draw() {
    const { w, h } = dim; ctx.clearRect(0, 0, w, h);
    const s = (Math.min(w, h) / 2 - 18) / R0, cx = w / 2, cy = h / 2;
    const P = model.atoms.map((a) => { const q = app(M, [a.p[0] - center[0], a.p[1] - center[1], a.p[2] - center[2]]); const k = 1 / (1 - q[2] / 14); return { x: cx + q[0] * s * k, y: cy - q[1] * s * k, z: q[2], k, a }; });
    const items = [];
    model.bonds.forEach(([i, j, o]) => items.push({ z: (P[i].z + P[j].z) / 2 - 0.05, bond: [P[i], P[j], o] }));
    P.forEach((p) => items.push({ z: p.z, atom: p }));
    items.sort((a, b) => a.z - b.z);
    for (const it of items) {
      if (it.bond) {
        const [a, b, o] = it.bond; const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1; const nx = -dy / L, ny = dx / L;
        const wdt = 0.13 * s * (a.k + b.k) / 2; const offs = o === 2 ? [-0.11 * s, 0.11 * s] : [0];
        for (const off of offs) {
          ctx.lineCap = 'round'; ctx.strokeStyle = '#6f7686'; ctx.lineWidth = wdt + 2;
          ctx.beginPath(); ctx.moveTo(a.x + nx * off, a.y + ny * off); ctx.lineTo(b.x + nx * off, b.y + ny * off); ctx.stroke();
          ctx.strokeStyle = '#c9ccd4'; ctx.lineWidth = wdt;
          ctx.beginPath(); ctx.moveTo(a.x + nx * off, a.y + ny * off); ctx.lineTo(b.x + nx * off, b.y + ny * off); ctx.stroke();
        }
      } else {
        const p = it.atom, e = EL[p.a.el], r = e.r * s * p.k;
        const g = ctx.createRadialGradient(p.x - r * 0.3, p.y - r * 0.35, r * 0.1, p.x, p.y, r);
        g.addColorStop(0, e.c[0]); g.addColorStop(0.55, e.c[1]); g.addColorStop(1, e.c[2]);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (showNum) {
      P.forEach((p) => { if (!p.a.rank) return; const ox = p.x - cx, oy = p.y - cy, l = Math.hypot(ox, oy) || 1; const r = EL[p.a.el].r * s * p.k;
        const x = p.x + (ox / l) * (r + 13), y = p.y + (oy / l) * (r + 13);
        ctx.fillStyle = VIOLET; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = '600 12px Outfit, system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(p.a.rank), x, y + 0.5); });
    }
    if (overlay) drawTurn(P, cx, cy);
  }

  function drawTurn(P, cx, cy) {
    const top = [1, 2, 3].map((r) => P.find((p) => p.a.rank === r));
    const ang = top.map((p) => Math.atan2(p.y - cy, p.x - cx));
    const rad = Math.min(dim.w, dim.h) * 0.2;
    // screen angles grow clockwise (y down)
    const cw = overlay === 'R';
    ctx.strokeStyle = VIOLET; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      let a0 = ang[i], a1 = ang[i + 1];
      if (cw) { while (a1 <= a0) a1 += 2 * Math.PI; } else { while (a1 >= a0) a1 -= 2 * Math.PI; }
      const pad = 0.28 * (cw ? 1 : -1);
      ctx.beginPath(); ctx.arc(cx, cy, rad, a0 + pad, a1 - pad, !cw); ctx.stroke();
      const e = a1 - pad, hx = cx + rad * Math.cos(e), hy = cy + rad * Math.sin(e); const tx = cw ? -Math.sin(e) : Math.sin(e), ty = cw ? Math.cos(e) : -Math.cos(e);
      ctx.fillStyle = VIOLET; ctx.beginPath(); ctx.moveTo(hx + tx * 9, hy + ty * 9); ctx.lineTo(hx - ty * 5, hy + tx * 5); ctx.lineTo(hx + ty * 5, hy - tx * 5); ctx.fill();
    }
    ctx.fillStyle = NAVY; ctx.font = '500 14px Outfit, system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(`${cw ? 'Clockwise' : 'Counter-clockwise'} = ${overlay}`, 12, 10);
  }

  function animateTo(steps, done) {
    if (anim) cancelAnimationFrame(anim);
    if (reduce) { steps.forEach((st) => { M = mul(axisAngle(st.axis, st.angle), M); }); draw(); done && done(); return; }
    let i = 0, t0 = null, base = M;
    const tick = (ts) => {
      if (i >= steps.length) { anim = null; done && done(); return; }
      if (t0 === null) { t0 = ts; base = M; }
      const st = steps[i]; const u = Math.min(1, (ts - t0) / 650); const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
      M = mul(axisAngle(st.axis, st.angle * e), base); draw();
      if (u >= 1) { i++; t0 = null; }
      anim = requestAnimationFrame(tick);
    };
    anim = requestAnimationFrame(tick);
  }

  function putBack() {
    overlay = null;
    const g = (r) => model.atoms.find((a) => a.rank === r);
    const v = (a) => norm(app(M, [a.p[0] - center[0], a.p[1] - center[1], a.p[2] - center[2]]));
    const a4 = v(g(4)), target = [0, 0, -1];
    const d = a4[0] * target[0] + a4[1] * target[1] + a4[2] * target[2];
    let axis = [a4[1] * target[2] - a4[2] * target[1], a4[2] * target[0] - a4[0] * target[2], a4[0] * target[1] - a4[1] * target[0]];
    let angle = Math.acos(Math.max(-1, Math.min(1, d)));
    if (Math.hypot(...axis) < 1e-6) axis = [0, 1, 0]; axis = norm(axis);
    const step1 = { axis, angle };
    const M1 = mul(axisAngle(axis, angle), M);
    const v1 = app(M1, [g(1).p[0] - center[0], g(1).p[1] - center[1], g(1).p[2] - center[2]]);
    const twist = Math.PI / 2 - Math.atan2(v1[1], v1[0]);
    animateTo([step1, { axis: [0, 0, 1], angle: twist }], () => {
      // read the direction from the final screen positions
      const P = [1, 2, 3].map((r) => app(M, [g(r).p[0] - center[0], g(r).p[1] - center[1], g(r).p[2] - center[2]]));
      const cr = (P[1][0] - P[0][0]) * (P[2][1] - P[1][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[1][0]);
      overlay = cr < 0 ? 'R' : 'S'; draw();
      say.textContent = `Group 4 now points straight back. Going 1 to 2 to 3 is ${overlay === 'R' ? 'clockwise, so this is R' : 'counter-clockwise, so this is S'}.`;
    });
  }

  // interaction
  let drag = null;
  cv.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY }; cv.setPointerCapture(e.pointerId); if (anim) { cancelAnimationFrame(anim); anim = null; } });
  cv.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY };
    M = mul(mul(rotY(dx * 0.6), rotX(dy * 0.6)), M); overlay = null; draw(); });
  const end = () => { drag = null; };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  cv.addEventListener('keydown', (e) => { const m = { ArrowLeft: rotY(-10), ArrowRight: rotY(10), ArrowUp: rotX(-10), ArrowDown: rotX(10) }[e.key];
    if (m) { M = mul(m, M); overlay = null; draw(); e.preventDefault(); } });
  host.querySelector('.v-back').addEventListener('click', putBack);
  host.querySelector('.v-reset').addEventListener('click', () => { overlay = null; say.textContent = 'Back to the same view as the drawing.'; animateTo([], null); M = START; draw(); });
  const nb = host.querySelector('.v-num');
  nb.addEventListener('click', () => { showNum = !showNum; nb.setAttribute('aria-pressed', String(showNum)); draw(); });
  const ro = new ResizeObserver(() => { dim = size(); draw(); }); ro.observe(host);
  draw();
  return { destroy() { ro.disconnect(); if (anim) cancelAnimationFrame(anim); host.innerHTML = ''; } };
}
