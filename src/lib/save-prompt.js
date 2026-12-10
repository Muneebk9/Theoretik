/* "Save your progress" prompt (fix list #15).
 *
 * Reading never needs an account. When a guest tries to SAVE something (check off a concept, save a unit),
 * this explains what a free account gives and offers Create account / Sign in. It never blocks reading.
 *
 *   TheoretikSavePrompt.open({ action, label, from })
 *     action: { kind: 'progress', key: '<unit>.<i>', unit } | { kind: 'saved', unit }
 *     label:  what they tried, shown in the prompt ("check off “Hybridization”")
 *     next:   where to come back to after signing in (default: this page)
 *
 * If they go on to sign in or create an account, the action is remembered (localStorage, 2 hours) and done for
 * them afterwards, back on the page they came from, so the click they made isn't lost. That also works when they
 * confirm a new account from the emailed link.
 * (#16 adds "Continue with Google" here.)
 */

const KEY = 'theoretik.pending';
const MAX_AGE = 2 * 60 * 60 * 1000;

let dlg = null, trigger = null, pending = null;
const $ = (id) => document.getElementById(id);
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (_) { return null; } };
const write = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} };
const here = () => location.pathname + location.hash;

function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'tksp';
  dlg.id = 'tksp';
  dlg.setAttribute('aria-labelledby', 'tksp-title');
  dlg.setAttribute('aria-describedby', 'tksp-lead');
  dlg.innerHTML = `
  <div class="tksp-in">
    <div class="tksp-top">
      <div><p class="tksp-kicker">Free account</p><h2 id="tksp-title">Save your progress</h2></div>
      <button type="button" class="tksp-x" data-tksp-close aria-label="Close">×</button>
    </div>
    <p class="tksp-lead" id="tksp-lead"></p>
    <ul class="tksp-list">
      <li>Check off concepts as you learn them</li>
      <li>Save units to come back to</li>
      <li>Keep notes beside each unit</li>
      <li>Pick up where you left off, on any device</li>
    </ul>
    <div class="tksp-actions">
      <a class="tksp-btn" href="/#signup" data-tksp-go>Create a free account</a>
      <a class="tksp-btn ghost" href="/#account" data-tksp-go>I have an account</a>
    </div>
    <p class="tksp-note">Every lesson, section and mechanism stays free and open, with or without an account.
      <button type="button" class="tksp-link" data-tksp-close>Not now</button></p>
  </div>`;
  document.body.append(dlg);
  dlg.addEventListener('keydown', (e) => e.stopPropagation());   // keep page shortcuts (homepage Escape = back) out
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-tksp-close]')) { close(); return; }
    const go = e.target.closest('[data-tksp-go]');
    if (go && pending) {
      write(KEY, { ...pending, at: Date.now() });   // done for them once they're signed in
      trigger = null;
      close();
    }
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('tksp-open');
    if (trigger && document.contains(trigger)) trigger.focus();
    trigger = null;
  });
}

function close() {
  document.documentElement.classList.remove('tksp-open');
  if (dlg && dlg.open) dlg.close();
}

export function openSavePrompt({ action = null, label = '', next = '', from = null } = {}) {
  if (!dlg) build();
  trigger = from || document.activeElement;
  pending = action ? { action, label, next: next || here() } : null;
  $('tksp-lead').textContent = label
    ? `To ${label}, sign in or create a free account. We’ll do it for you as soon as you’re in.`
    : 'Sign in or create a free account to keep track of what you’ve learned.';
  document.documentElement.classList.add('tksp-open');
  if (!dlg.open) dlg.showModal();
  dlg.querySelector('[data-tksp-go]').focus();
}

/* ---------------------------------------------------------------- after signing in */
function toast(msg) {
  const t = document.createElement('div');
  t.className = 'tksp-toast';
  t.setAttribute('role', 'status');
  document.body.append(t);
  setTimeout(() => { t.textContent = msg; t.classList.add('on'); }, 60);   // after insertion, so it is announced
  setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 400); }, 6000);
}

function apply(user, p) {
  const a = p.action || {};
  if (a.kind === 'progress' && a.key) user.progress[a.key] = user.progress[a.key] || Date.now();
  else if (a.kind === 'saved' && a.unit) user.saved[a.unit] = user.saved[a.unit] || Date.now();
  else return '';
  window.TheoretikStore.save();
  window.dispatchEvent(new CustomEvent('theoretik:auth', { detail: { reason: 'pending', user } }));   // pages repaint
  return a.kind === 'progress' ? `Saved. ${p.label ? p.label.replace(/^check off /, '') + ' is' : 'It’s'} checked off.` : 'Saved. This unit is in your account.';
}

window.addEventListener('theoretik:auth', (e) => {
  const d = e.detail || {};
  if (d.reason === 'pending' || d.reason === 'profile') return;
  const user = d.user || (window.TheoretikStore && window.TheoretikStore.user());
  if (!user) return;
  const p = read(KEY);
  if (!p) return;
  if (!p.at || Date.now() - p.at > MAX_AGE) { write(KEY, null); return; }
  const [path, hash = ''] = String(p.next || '/').split('#');
  if (path !== location.pathname) { location.assign(p.next); return; }   // signed in on the account page: go back, do it there
  write(KEY, null);
  const msg = apply(user, p);
  if (hash && location.hash !== '#' + hash) location.hash = hash;   // homepage: reopen the unit on the course map
  if (msg) toast(msg);
});

if (typeof window !== 'undefined') window.TheoretikSavePrompt = { open: openSavePrompt };
