/* "Continue with Google" (fix list #16).
 *
 * Pages leave an empty slot where the button goes:  <div data-gsi data-back="/#account" data-legal></div>
 * and this fills it in. The slot stays hidden until Supabase says Google sign-in is switched on (see
 * TheoretikStore.providers()), so nothing appears in preview mode or before Google is set up, and nothing
 * needs redeploying once it is.
 *
 *   data-back    where to come back to after Google (a path, optionally with a homepage view: /#oc1/ch7).
 *                Default: this page.
 *   data-legal   add "By continuing with Google, you agree to the Terms and Privacy Policy."
 *   data-or      add an "or use your email" divider under the button (sign-in forms).
 *
 * JS callers can use mountGoogle(slot, { back, legal, or, before }) instead; `before` runs just before
 * leaving for Google (the save prompt uses it to remember what the guest was trying to save).
 *
 * Button follows Google's branding guidelines for a custom button: standard four-colour "G" on white,
 * #747775 1px border, #1F1F1F text, 12px | G | 10px | text | 12px, text "Continue with Google".
 */

const G_LOGO = '<svg class="gbtn-g" viewBox="0 0 48 48" width="20" height="20" aria-hidden="true" focusable="false">'
  + '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>'
  + '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>'
  + '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>'
  + '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>'
  + '</svg>';
const LABEL = 'Continue with Google';

const opts = new WeakMap();
const store = () => window.TheoretikStore || null;

/* Fill a slot and show it once we know Google is on. */
export function mountGoogle(slot, o = {}) {
  if (!slot) return;
  opts.set(slot, o);
  if (!slot.hasAttribute('data-gsi-ready')) {
    slot.setAttribute('data-gsi', '');
    slot.setAttribute('data-gsi-ready', '');
    slot.classList.add('gsi');
    slot.hidden = true;
    slot.innerHTML =
      `<button type="button" class="gbtn" data-gsi-go>${G_LOGO}<span class="gbtn-t">${LABEL}</span></button>`
      + '<p class="gsi-err" role="alert"></p>'
      + (o.legal ? '<p class="gsi-legal">By continuing with Google, you agree to the <a href="/terms/">Terms</a> and <a href="/privacy/">Privacy Policy</a>.</p>' : '')
      + (o.or ? '<p class="gsi-or"><span>or use your email</span></p>' : '');
  }
  const S = store(), known = S && S.providersKnown ? S.providersKnown() : null;
  if (known) slot.hidden = !(known.google && S.mode === 'supabase');   // already known: show it straight away
  whenReady((S) => {
    if (S.mode !== 'supabase' || !S.providers) return;
    S.providers().then((p) => { if (p.google && slot.isConnected) slot.hidden = false; });
  });
}

/* Slots written into the page's HTML (the homepage account view). */
export function mountAll(root = document) {
  root.querySelectorAll('[data-gsi]:not([data-gsi-ready])').forEach((slot) => {
    mountGoogle(slot, { back: slot.getAttribute('data-back') || '', legal: slot.hasAttribute('data-legal'), or: slot.hasAttribute('data-or') });
  });
}

function whenReady(fn) {
  const S = store();
  if (S) S.ready.then(fn);
  else window.addEventListener('theoretik:auth', () => { const T = store(); if (T) fn(T); }, { once: true });
}

function setBusy(btn, busy) {
  btn.disabled = busy;
  if (busy) btn.setAttribute('aria-busy', 'true'); else btn.removeAttribute('aria-busy');
  btn.querySelector('.gbtn-t').textContent = busy ? 'Opening Google…' : LABEL;
}

document.addEventListener('click', async (e) => {
  const btn = e.target.closest && e.target.closest('[data-gsi-go]');
  if (!btn || btn.disabled) return;
  const slot = btn.closest('[data-gsi]') || btn.parentElement;
  const o = opts.get(slot) || {};
  const err = slot.querySelector('.gsi-err');
  const S = store();
  if (err) err.textContent = '';
  if (!S) { if (err) err.textContent = 'Still loading. Please try again in a moment.'; return; }
  setBusy(btn, true);
  try { if (o.before) o.before(); } catch (_) {}
  const r = await S.signInWithGoogle({ back: o.back || location.pathname + location.hash });
  if (!r.ok) {                                   // still here: say why
    setBusy(btn, false);
    if (err) err.textContent = r.error || 'Google sign-in didn’t start. Please try again.';
  }
});

/* Back button from Google's page: the old page can come back from the cache with the button still busy. */
window.addEventListener('pageshow', (e) => {
  if (e.persisted) document.querySelectorAll('[data-gsi-go][disabled]').forEach((b) => setBusy(b, false));
});

if (typeof window !== 'undefined' && !window.TheoretikGoogle) {
  window.TheoretikGoogle = { mount: mountAll };
  mountAll();
}
