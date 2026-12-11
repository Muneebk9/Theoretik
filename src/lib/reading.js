/* Section progress (fix list #18).
 *
 * Saved on the account like concept ticks (src/lib/store.js):
 *   user.read    { "<unitId>/<sectionSlug>": timestamp }   sections marked as read
 *   user.lastSec { cid, unit, slug, title, ch, n, of, ts, next }  the last section opened, for "Continue where you left off"
 * Keys use the chapter id, so Ch 12, 13 and 16 (in both courses) share their read marks.
 *
 * initSectionProgress()  section page: "Mark as read" button, ticks in the chapter list, records lastSec.
 * initChapterProgress()  chapter page: "n of m sections read" bar, ticks, and a "Continue reading" button.
 * readCount(user, unit, slugs)  how many of those sections are read.
 *
 * Guests can press "Mark as read" too: that opens the save prompt (src/lib/save-prompt.js), which marks it
 * for them once they've signed in.
 */

const store = () => window.TheoretikStore;
const me = () => { const S = store(); return S && S.user(); };
const say = (m) => { const l = document.getElementById('live'); if (l) { l.textContent = ''; setTimeout(() => { l.textContent = m; }, 30); } };

export function readCount(user, unit, slugs) {
  const r = (user && user.read) || {};
  return slugs.filter((s) => r[`${unit}/${s}`]).length;
}

/* ------------------------------------------------------------------ section page */
export function initSectionProgress() {
  const row = document.getElementById('read-row');
  if (!row) return;
  const d = row.dataset;
  const btn = document.getElementById('mark-read');
  const status = document.getElementById('read-status');
  const tocLinks = [...document.querySelectorAll('.sec-toc a[data-key]')];
  const tocCount = document.getElementById('toc-count');
  const tag = document.querySelector('[data-read-tag]');
  let recordedFor = null;

  // "Continue where you left off": once per page view, but again whenever the store swaps in a fresh user object
  // (the cached copy paints first, then the account's saved data replaces it and would drop an earlier record).
  function record(u) {
    if (recordedFor === u) return;
    recordedFor = u;
    const now = Date.now();
    u.lastSec = { cid: d.cid, unit: d.unit, slug: d.slug, title: d.title, ch: +d.ch, n: +d.n, of: +d.of, ts: now,
      next: d.nextSlug ? { slug: d.nextSlug, title: d.nextTitle } : null };
    u.last = { cid: d.cid, ui: +d.ui, ts: now };
    store().save();
  }

  function paint() {
    const u = me();
    const read = (u && u.read) || {};
    const on = !!read[d.key];
    btn.setAttribute('aria-pressed', String(on));
    btn.querySelector('.lbl').textContent = on ? 'Read' : 'Mark as read';
    if (tag) tag.hidden = !on;
    let n = 0;
    tocLinks.forEach((a) => {
      const r = !!read[a.dataset.key]; if (r) n++;
      a.classList.toggle('done', r);
      const sr = a.querySelector('[data-read-sr]'); if (sr) sr.hidden = !r;
    });
    if (tocCount) { tocCount.hidden = !u; tocCount.textContent = `${n} of ${tocLinks.length} read`; }
    status.textContent = !u ? '' : on ? `${n} of ${tocLinks.length} sections in this chapter read.` : '';
    if (u) record(u);
  }

  btn.addEventListener('click', () => {
    const S = store(), u = me();
    if (!u) {
      if (window.TheoretikSavePrompt) {
        window.TheoretikSavePrompt.open({ action: { kind: 'read', key: d.key, unit: d.unit, title: d.title }, label: `mark “${d.title}” as read`, from: btn });
      }
      return;
    }
    u.read = u.read || {};
    if (u.read[d.key]) delete u.read[d.key]; else u.read[d.key] = Date.now();
    S.save(); paint();
    const n = readCount(u, d.unit, tocLinks.map((a) => a.dataset.key.split('/')[1]));
    say(u.read[d.key] ? `Marked as read. ${n} of ${tocLinks.length} sections in this chapter read.` : 'No longer marked as read.');
  });

  window.addEventListener('theoretik:auth', paint);
  paint();
}

/* ------------------------------------------------------------------ chapter page */
export function initChapterProgress() {
  const box = document.getElementById('sec-progress');
  if (!box) return;
  const unit = box.dataset.unit;
  const links = [...document.querySelectorAll('.sec-list a[data-slug]')];
  const slugs = links.map((a) => a.dataset.slug);
  const go = document.getElementById('sec-go');
  const goLabel = go && go.querySelector('.lbl');
  const bar = box.querySelector('.bar > span');
  const label = box.querySelector('.sec-progress-label');

  function paint() {
    const u = me();
    const read = (u && u.read) || {};
    let n = 0;
    links.forEach((a) => {
      const r = !!read[`${unit}/${a.dataset.slug}`]; if (r) n++;
      a.classList.toggle('done', r);
      const sr = a.querySelector('[data-read-sr]'); if (sr) sr.hidden = !r;
    });
    box.hidden = !u;
    if (u) {
      const pct = Math.round((n * 100) / slugs.length);
      bar.style.width = pct + '%';
      box.querySelector('.bar').setAttribute('aria-valuenow', String(n));
      label.textContent = n === slugs.length ? `All ${slugs.length} sections read` : `${n} of ${slugs.length} sections read`;
      box.querySelector('.bar').setAttribute('aria-valuetext', label.textContent);
    }
    if (!go) return;
    // Where to send them: the section they last opened in this chapter (if unread), else the first unread one.
    const first = links[0];
    let target = first, text = 'Start reading';
    if (u && n > 0) {
      const ls = u.lastSec;
      const lastHere = ls && ls.unit === unit && !read[`${unit}/${ls.slug}`] ? links.find((a) => a.dataset.slug === ls.slug) : null;
      const unread = lastHere || links.find((a) => !read[`${unit}/${a.dataset.slug}`]);
      if (unread) { target = unread; text = 'Continue: ' + unread.querySelector('.t').textContent; }
      else { target = first; text = 'Read again from the start'; }
    } else if (u && u.lastSec && u.lastSec.unit === unit && u.lastSec.slug !== slugs[0]) {
      const a = links.find((x) => x.dataset.slug === u.lastSec.slug);
      if (a) { target = a; text = 'Continue: ' + a.querySelector('.t').textContent; }
    }
    go.href = target.getAttribute('href');
    goLabel.textContent = text;
  }
  window.addEventListener('theoretik:auth', paint);
  paint();
}
