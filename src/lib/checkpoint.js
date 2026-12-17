/* Checkpoint questions in the browser (fix list #30). The HTML comes from src/lib/quiz.js.
 *
 * Pick a choice, press Check. A wrong pick says what went wrong and stays crossed out; try again or show the answer.
 * Once it's solved (or shown) the worked steps appear.
 *
 * Saved as  quiz["<unit>/<slug>/<n>"] = { f: 1 | 0, ts }  where f = right on the first try of the latest attempt.
 * Signed in: on the account (src/lib/store.js). Guests: in this browser (localStorage 'theoretik.quiz'), merged into
 * the account the first time they sign in. Answering never asks anyone to sign in.
 * The key's "<unit>/<slug>" comes from the nearest [data-cp-key] (section body, or each group on the practice page).
 * Fires 'theoretik:quiz' on window after every save, so the practice page can update its score.
 */
const GUEST_KEY = 'theoretik.quiz';
const store = () => window.TheoretikStore;
const me = () => { const S = store(); return S && S.user(); };
const readGuest = () => { try { return JSON.parse(localStorage.getItem(GUEST_KEY)) || {}; } catch (_) { return {}; } };
const writeGuest = (v) => { try { localStorage.setItem(GUEST_KEY, JSON.stringify(v)); } catch (_) {} };

export function results() {
  const u = me();
  return u ? (u.quiz || {}) : readGuest();
}
function save(key, f) {
  const u = me(), rec = { f: f ? 1 : 0, ts: Date.now() };
  if (u) { u.quiz = u.quiz || {}; u.quiz[key] = rec; store().save(); }
  else { const g = readGuest(); g[key] = rec; writeGuest(g); }
  window.dispatchEvent(new CustomEvent('theoretik:quiz', { detail: { key, f: rec.f } }));
}
/* first sign-in in this browser: carry guest answers over (the account's own answers win) */
function mergeGuest() {
  const u = me(); if (!u) return;
  const g = readGuest(), keys = Object.keys(g); if (!keys.length) return;
  u.quiz = u.quiz || {};
  let n = 0;
  keys.forEach((k) => { if (!u.quiz[k]) { u.quiz[k] = g[k]; n++; } });
  writeGuest({});
  if (n) { store().save(); window.dispatchEvent(new CustomEvent('theoretik:quiz', { detail: { merged: n } })); }
}

function mount(q) {
  const box = q.closest('[data-cp-key]');
  if (!box) return;
  const key = `${box.dataset.cpKey}/${q.dataset.qid}`;
  const right = +q.dataset.right, letters = q.dataset.letters;
  const $ = (s) => q.querySelector(s);
  const radios = [...q.querySelectorAll('input[type="radio"]')];
  const labels = radios.map((r) => r.closest('.cp-choice'));
  const act = $('.cp-act'), check = $('.cp-check'), show = $('.cp-show'), again = $('.cp-again'), last = $('.cp-last');
  const fb = $('.cp-fb'), reveal = $('.cp-reveal'), sol = $('.cp-sol').innerHTML;
  const why = (i) => { const t = q.querySelector(`.cp-why[data-i="${i}"]`); return t ? t.innerHTML : ''; };
  reveal.hidden = true; act.hidden = false;
  let tries = 0, done = false;

  function paintLast() {
    const r = results()[key];
    last.textContent = done || !r ? '' : r.f ? 'You got this right last time.' : 'You missed this one last time.';
  }
  function finish(text) {
    done = true;
    radios.forEach((r) => { r.disabled = true; });
    labels[right].classList.add('ok');
    check.hidden = true; show.hidden = true; again.hidden = false; last.textContent = '';
    fb.innerHTML = text;
  }
  function onCheck() {
    const r = radios.find((x) => x.checked); if (!r || done) return;
    const i = +r.value; tries++;
    if (tries === 1) save(key, i === right);
    if (i === right) {
      finish(`<p class="cp-verdict ok">${tries === 1 ? 'Correct' : 'Correct this time'}.</p><p>${why(i)}</p><p class="cp-how">Step by step</p>${sol.slice(sol.indexOf('<ol'))}`);
      again.focus();
    } else {
      labels[i].classList.add('no'); r.checked = false; r.disabled = true; check.disabled = true;
      const left = radios.filter((x) => !x.disabled).length;
      fb.innerHTML = `<p class="cp-verdict no">Not quite: ${letters[i]} isn’t it.</p><p>${why(i)}</p>`
        + (left > 1 ? '<p class="cp-hint">Try another choice, or show the answer.</p>' : '');
      show.hidden = false;
      if (left === 1) onShow(); else (radios.find((x) => !x.disabled) || show).focus();
    }
  }
  function onShow() {
    if (tries === 0) save(key, false);
    const t = labels[right].querySelector('.cp-t > span');
    const text = why(right).replace(/^Right[.:,]?\s*/, '').replace(/^[a-z]/, (c) => c.toUpperCase());
    finish(`<p class="cp-verdict shown">The answer is ${letters[right]}${t ? `: ${t.innerHTML}` : ''}.</p><p>${text}</p><p class="cp-how">Step by step</p>${sol.slice(sol.indexOf('<ol'))}`);
    again.focus();
  }
  function reset() {
    done = false; tries = 0; fb.innerHTML = '';
    radios.forEach((r) => { r.disabled = false; r.checked = false; });
    labels.forEach((l) => l.classList.remove('ok', 'no'));
    check.hidden = false; check.disabled = true; show.hidden = true; again.hidden = true;
    paintLast(); radios[0].focus();
  }
  radios.forEach((r) => r.addEventListener('change', () => { check.disabled = !r.checked; }));
  q.querySelector('.cp-choices').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !check.disabled) { e.preventDefault(); onCheck(); } });
  check.addEventListener('click', onCheck);
  show.addEventListener('click', onShow);
  again.addEventListener('click', reset);
  window.addEventListener('theoretik:auth', paintLast);
  window.addEventListener('theoretik:quiz', (e) => { if (e.detail && e.detail.merged) paintLast(); });
  paintLast();
}

export function initCheckpoints(root = document) {
  root.querySelectorAll('.cp-q').forEach(mount);
  window.addEventListener('theoretik:auth', mergeGuest);
  const S = store(); if (S && S.ready) S.ready.then(mergeGuest);
}
