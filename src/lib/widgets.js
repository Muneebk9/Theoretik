/* Mounts interactive pieces placed in section Markdown with ```widget blocks (see remark-mol.js):
   model3d <demo>   rotatable 3D model of a named stereocenter (stereo.js DEMOS)
   rs-trainer       endless "R or S?" practice with step-by-step feedback and a 3D view */
import { renderMol } from './mol.js';
import { DEMOS, makeCenter, model3d, randomCenter, explain, drawSpec, NAMES } from './stereo.js';
import { mountViewer } from './viewer3d.js';

function mountModel(el) {
  const c = makeCenter(DEMOS[el.dataset.demo]);
  mountViewer(el, model3d(c), { title: el.dataset.title || '3D model' });
}

function mountTrainer(el) {
  el.classList.add('rst');
  el.innerHTML = `
    <div class="rst-head"><p class="rst-q" id="rst-q">Is this stereocenter <b>R</b> or <b>S</b>?</p><p class="rst-score" aria-live="polite"></p></div>
    <div class="rst-draw"></div>
    <div class="rst-btns" role="group" aria-labelledby="rst-q">
      <button type="button" class="btn rst-ans" data-a="R">R</button>
      <button type="button" class="btn rst-ans" data-a="S">S</button>
    </div>
    <div class="rst-fb" aria-live="polite"></div>
    <div class="rst-more" hidden>
      <button type="button" class="btn ghost rst-3d" aria-expanded="false">See it in 3D</button>
      <button type="button" class="btn rst-next">Next molecule <span aria-hidden="true">&rarr;</span></button>
    </div>
    <div class="rst-view" hidden></div>`;
  const $ = (s) => el.querySelector(s);
  let c, viewer = null, right = 0, total = 0, streak = 0;
  const describe = (cc) => cc.slots.map((s) => `${NAMES[s.g]} ${s.kind === 'plane' ? 'in the plane' : s.kind === 'wedge' ? 'on a wedge' : 'on a dash'}`).join(', ');
  function ask() {
    c = randomCenter();
    $('.rst-draw').innerHTML = renderMol(drawSpec(c, { alt: `Stereocenter with ${describe(c)}.` }));
    $('.rst-fb').innerHTML = ''; $('.rst-more').hidden = true; $('.rst-view').hidden = true; $('.rst-3d').setAttribute('aria-expanded', 'false');
    if (viewer) { viewer.destroy(); viewer = null; }
    el.querySelectorAll('.rst-ans').forEach((b) => { b.disabled = false; b.classList.remove('picked'); });
  }
  function check(a) {
    const ex = explain(c); const ok = a === ex.result; total++; if (ok) { right++; streak++; } else streak = 0;
    el.querySelectorAll('.rst-ans').forEach((b) => { b.disabled = true; if (b.dataset.a === a) b.classList.add('picked'); });
    $('.rst-draw').innerHTML = renderMol(drawSpec(c, { numbers: true, alt: `Same stereocenter with priorities: ${c.ranked.map((x) => `${x.p} ${NAMES[x.g]}`).join(', ')}.` }));
    const rank = ex.steps[0];
    $('.rst-fb').innerHTML = `<p class="rst-verdict ${ok ? 'ok' : 'no'}">${ok ? 'Correct' : 'Not quite'}: it's <b>${ex.result}</b>.</p>
      <ol class="rst-steps">
        <li>${rank.text}<details><summary>Why this order?</summary><ul>${rank.why.map((w) => `<li>${w}</li>`).join('')}</ul></details></li>
        ${ex.steps.slice(1).map((s) => `<li>${s.text}</li>`).join('')}
      </ol>`;
    $('.rst-score').textContent = `${right} of ${total} right${streak > 2 ? ` · ${streak} in a row` : ''}`;
    $('.rst-more').hidden = false; $('.rst-next').focus();
  }
  el.querySelectorAll('.rst-ans').forEach((b) => b.addEventListener('click', () => check(b.dataset.a)));
  $('.rst-next').addEventListener('click', () => { ask(); el.querySelector('.rst-ans').focus(); });
  $('.rst-3d').addEventListener('click', () => {
    const v = $('.rst-view'), open = v.hidden; v.hidden = !open; $('.rst-3d').setAttribute('aria-expanded', String(open));
    if (open && !viewer) viewer = mountViewer(v, model3d(c), { title: 'The same molecule in 3D' });
  });
  ask();
}

/* Mechanism frames (```widget mechanism <slug>): the embedded page posts its height; size the frame to fit. */
function mountMechanism(el) {
  const frame = el.querySelector('iframe');
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (e.origin !== location.origin || e.source !== frame.contentWindow || !d || d.type !== 'theoretik:mech-height') return;
    const h = Math.max(320, Math.min(2400, Number(d.h) || 0));
    if (h && Math.abs(frame.offsetHeight - h) > 2) frame.style.height = `${h}px`;
  });
}

const MOUNT = { model3d: mountModel, 'rs-trainer': mountTrainer, mechanism: mountMechanism };
document.querySelectorAll('[data-widget]').forEach((el) => { const f = MOUNT[el.dataset.widget]; if (f) f(el); });
