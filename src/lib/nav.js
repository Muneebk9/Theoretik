/* Main nav Menu button (below 900px the tabs fold into a dropdown; src/styles/nav.css).
   Opens on click, closes on Escape, a click outside, picking a tab, tabbing away, or widening the window. */
function wire(nav) {
  const btn = nav.querySelector('.nav-menu');
  const panel = nav.querySelector('.nav-tabs');
  if (!btn || !panel || btn.dataset.wired) return;
  btn.dataset.wired = '1';
  const isOpen = () => btn.getAttribute('aria-expanded') === 'true';
  const set = (open, focusFirst) => {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    panel.classList.toggle('open', open);
    if (open && focusFirst) (panel.querySelector('.current') || panel.querySelector('a,button'))?.focus();
  };
  btn.addEventListener('click', (e) => set(!isOpen(), e.detail === 0));   // keyboard opens move focus into the menu
  panel.addEventListener('click', (e) => { if (e.target.closest('a,button')) set(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { set(false); btn.focus(); } });
  document.addEventListener('pointerdown', (e) => { if (isOpen() && !nav.contains(e.target)) set(false); });
  panel.addEventListener('focusout', (e) => { if (isOpen() && e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== btn) set(false); });
  matchMedia('(min-width: 900px)').addEventListener('change', (m) => { if (m.matches) set(false); });
}
function init() { document.querySelectorAll('.site-header .main-nav').forEach(wire); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
