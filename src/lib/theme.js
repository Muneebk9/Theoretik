/* Light / dark theme (fix list #20).
   <html data-theme> is set before first paint by the inline script in Base.astro: the saved choice
   (localStorage 'theoretik.theme'), else the device setting. Any [data-theme-toggle] button switches it.
   Picking the theme the device already uses forgets the saved choice, so the site follows the device again.
   Colours live in src/styles/theme.css. Fires 'theoretik:theme' on window with detail.theme. */
import { ICON } from './theme-icon.js';

const KEY = 'theoretik.theme';
const root = document.documentElement;
const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

const device = () => (mq && mq.matches ? 'dark' : 'light');
const saved = () => { try { const v = localStorage.getItem(KEY); return v === 'dark' || v === 'light' ? v : null; } catch (e) { return null; } };
export const current = () => (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

function sync() {
  const dark = current() === 'dark';
  document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
    if (!b.firstElementChild) b.innerHTML = ICON;
    b.setAttribute('aria-pressed', String(dark));
  });
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? '#0d1322' : '#ffffff';
  const c = document.querySelector('meta[name="color-scheme"]'); if (c) c.content = dark ? 'dark' : 'light';
}
function apply(t) {
  if (t === current()) { sync(); return; }
  root.setAttribute('data-theme', t);
  sync();
  window.dispatchEvent(new CustomEvent('theoretik:theme', { detail: { theme: t } }));
}
export function setTheme(t) {
  apply(t);
  try { if (t === device()) localStorage.removeItem(KEY); else localStorage.setItem(KEY, t); } catch (e) { /* private mode: this page only */ }
}

document.addEventListener('click', (e) => {
  const b = e.target.closest && e.target.closest('[data-theme-toggle]');
  if (b) setTheme(current() === 'dark' ? 'light' : 'dark');
});
if (mq) { const f = () => { if (!saved()) apply(device()); }; mq.addEventListener ? mq.addEventListener('change', f) : mq.addListener(f); }
window.addEventListener('storage', (e) => { if (e.key === KEY) apply(saved() || device()); });   // other tabs
sync();
window.TheoretikTheme = { set: setTheme, current };
