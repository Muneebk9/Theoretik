/* Site-wide feedback panel (fix list #10) and "Report a mistake" links (#11).
 *
 * Any element with a data-feedback attribute opens one shared dialog:
 *   data-feedback="mistake" | "bug" | "idea" | "question"   picks the type ("" = let the student pick)
 *   data-feedback-about="Ch 7 · Section 3: SN2"             names what is being reported (default: page title)
 * Give links a real href (e.g. /contact/?topic=mistake) so they still work without JavaScript.
 *
 * A message is saved through TheoretikStore.sendFeedback (Supabase table public.feedback), which emails
 * theoretik9@gmail.com (supabase/feedback-alerts.sql). Besides what the student types, it attaches the page
 * path and title, any page text they selected before opening the panel (quoted for mistakes), and their
 * browser and screen size. The Privacy Policy lists these ("If you contact us").
 */

const TYPES = [
  { v: 'mistake', topic: 'mistake', label: 'Mistake', title: 'Report a mistake',
    hint: 'What’s wrong, and what should it say? A source or page number helps.' },
  { v: 'bug', topic: 'bug', label: 'Bug', title: 'Report a bug',
    hint: 'What did you do, what happened, and what did you expect?' },
  { v: 'idea', topic: 'idea', label: 'Idea', title: 'Share an idea',
    hint: 'What would make Theoretik more useful for you?' },
  { v: 'question', topic: 'general', label: 'Question', title: 'Ask a question',
    hint: 'What would you like to ask?' },
];
const byV = Object.fromEntries(TYPES.map((t) => [t.v, t]));

let dlg = null;          // the <dialog>, built on first open
let trigger = null;      // element that opened it, gets focus back on close
let about = '';
let lastSel = null;      // { text, at } last text the student selected on the page
let quote = '';

const $ = (id) => document.getElementById(id);
const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();

/* "Chrome 131 on Windows, window 1280×720, screen 1920×1080" */
function device() {
  const ua = navigator.userAgent || '';
  const os = /iPhone|iPod/.test(ua) ? 'iOS' : /iPad/.test(ua) ? 'iPadOS' : /Android/.test(ua) ? 'Android'
    : /CrOS/.test(ua) ? 'ChromeOS' : /Macintosh|Mac OS X/.test(ua) ? (navigator.maxTouchPoints > 1 ? 'iPadOS' : 'macOS')
    : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : 'another system';
  const [name, key] = /Edg\//.test(ua) ? ['Edge', 'Edg'] : /OPR\//.test(ua) ? ['Opera', 'OPR']
    : /SamsungBrowser\//.test(ua) ? ['Samsung Internet', 'SamsungBrowser'] : /FxiOS\//.test(ua) ? ['Firefox', 'FxiOS']
    : /Firefox\//.test(ua) ? ['Firefox', 'Firefox'] : /CriOS\//.test(ua) ? ['Chrome', 'CriOS']
    : /Chrome\//.test(ua) ? ['Chrome', 'Chrome'] : /Safari\//.test(ua) ? ['Safari', 'Version'] : ['another browser', ''];
  const ver = key ? (ua.match(new RegExp(key + '/(\\d+)')) || [])[1] : '';
  const s = window.screen || {};
  return `${name}${ver ? ' ' + ver : ''} on ${os}, window ${window.innerWidth}×${window.innerHeight}, screen ${s.width || '?'}×${s.height || '?'}`.slice(0, 300);
}

function pageTitle() {
  if (location.pathname === '/') {   // homepage: say where in the map the student is
    const where = clean(document.getElementById('crumb-current')?.textContent);
    return 'Home page' + (where && where !== 'Home' ? ': ' + where : '');
  }
  return clean(document.title.replace(/\s*·\s*Theoretik\s*$/i, '').replace(/^Theoretik\s*[—–-]\s*/i, '')) || 'Theoretik';
}

/* Remember what the student selected, so "select the wrong words, then Report" quotes them.
   Phones clear the selection when a button is tapped, so the last selection is kept for a minute. */
document.addEventListener('selectionchange', () => {
  const sel = document.getSelection();
  if (!sel || (dlg && sel.anchorNode && dlg.contains(sel.anchorNode))) return;
  const text = clean(sel.toString());
  if (text.length >= 2) lastSel = { text: text.slice(0, 500), at: Date.now() };
});

function build() {
  dlg = document.createElement('dialog');
  dlg.className = 'tkfb';
  dlg.id = 'tkfb';
  dlg.setAttribute('aria-labelledby', 'tkfb-title');
  dlg.innerHTML = `
  <div class="tkfb-in">
    <form id="tkfb-form" novalidate>
      <div class="tkfb-top">
        <div><p class="tkfb-kicker">Feedback</p><h2 id="tkfb-title">Send feedback</h2></div>
        <button type="button" class="tkfb-x" data-tkfb-close aria-label="Close">×</button>
      </div>
      <fieldset class="tkfb-types">
        <legend>What is it?</legend>
        <div class="tkfb-seg">${TYPES.map((t) => `<label><input type="radio" name="tkfb-type" value="${t.v}"><span>${t.label}</span></label>`).join('')}</div>
      </fieldset>
      <p class="tkfb-about">About <b id="tkfb-about"></b></p>
      <div class="tkfb-quote" id="tkfb-quote" hidden>
        <p class="tkfb-ql">The text you selected</p>
        <blockquote id="tkfb-quote-t"></blockquote>
        <button type="button" class="tkfb-link" id="tkfb-quote-x">Don’t include it</button>
      </div>
      <p class="tkfb-tip" id="tkfb-tip" hidden>Tip: select the wrong words on the page before you open this, and we’ll quote them.</p>
      <label class="tkfb-field" id="tkfb-f-msg"><span id="tkfb-msg-l">Message</span><textarea id="tkfb-msg" rows="5" maxlength="5000" required></textarea></label>
      <label class="tkfb-field" id="tkfb-f-email">Email (optional, so we can reply)<input id="tkfb-email" type="email" autocomplete="email" maxlength="254"></label>
      <div class="tkfb-hp" aria-hidden="true"><label>Leave this empty<input id="tkfb-website" type="text" tabindex="-1" autocomplete="off"></label></div>
      <p class="tkfb-meta">We also send the page you’re on and your browser and screen size, to help us find the problem. <a href="/privacy/">Privacy</a></p>
      <p class="tkfb-err" id="tkfb-err" role="alert"></p>
      <div class="tkfb-actions"><button type="submit" class="tkfb-btn" id="tkfb-send">Send</button><button type="button" class="tkfb-btn ghost" data-tkfb-close>Cancel</button></div>
    </form>
    <div class="tkfb-done" id="tkfb-done" hidden>
      <p class="tkfb-kicker">Sent</p>
      <h2 id="tkfb-done-h" tabindex="-1">Thank you!</h2>
      <p id="tkfb-done-t"></p>
      <div class="tkfb-actions"><button type="button" class="tkfb-btn" data-tkfb-close>Close</button><button type="button" class="tkfb-btn ghost" id="tkfb-again">Send something else</button></div>
    </div>
  </div>`;
  document.body.appendChild(dlg);

  dlg.addEventListener('click', (e) => {
    if (e.target === dlg || e.target.closest('[data-tkfb-close]')) close();
  });
  dlg.addEventListener('keydown', (e) => e.stopPropagation());   // typing here mustn't trigger page shortcuts (mechanism arrow keys, "/" search)
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('tkfb-open');
    if (trigger && document.contains(trigger)) trigger.focus();
    trigger = null;
  });
  dlg.querySelectorAll('input[name="tkfb-type"]').forEach((r) => r.addEventListener('change', () => setType(r.value)));
  $('tkfb-quote-x').addEventListener('click', () => { quote = ''; showQuote(); $('tkfb-msg').focus(); });
  $('tkfb-again').addEventListener('click', () => { $('tkfb-done').hidden = true; $('tkfb-form').hidden = false; $('tkfb-msg').focus(); });
  $('tkfb-form').addEventListener('submit', send);
}

function current() {
  const r = dlg.querySelector('input[name="tkfb-type"]:checked');
  return r ? byV[r.value] : null;
}

function setType(v) {
  const t = byV[v] || null;
  dlg.querySelectorAll('input[name="tkfb-type"]').forEach((r) => { r.checked = !!t && r.value === t.v; });
  $('tkfb-title').textContent = t ? t.title : 'Send feedback';
  $('tkfb-msg').placeholder = t ? t.hint : 'Pick a type above, then tell us what’s on your mind.';
  $('tkfb-msg-l').textContent = t && t.v === 'mistake' ? 'What’s wrong?' : 'Message';
  showQuote();
}

function showQuote() {
  const t = current();
  $('tkfb-quote').hidden = !quote;
  $('tkfb-quote-t').textContent = quote ? `“${quote}”` : '';
  $('tkfb-tip').hidden = !!quote || !t || t.v !== 'mistake';
}

function setErr(id, msg) {
  const box = $('tkfb-f-' + id), input = $('tkfb-' + id);
  box.querySelector('.tkfb-ferr')?.remove();
  if (msg) {
    box.setAttribute('data-invalid', '');
    const s = document.createElement('span'); s.className = 'tkfb-ferr'; s.id = 'tkfb-ferr-' + id; s.textContent = msg; box.appendChild(s);
    input.setAttribute('aria-invalid', 'true'); input.setAttribute('aria-describedby', s.id);
  } else {
    box.removeAttribute('data-invalid'); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby');
  }
  return !!msg;
}

export function openFeedback(type = '', aboutText = '', from = null) {
  if (!dlg) build();
  trigger = from || document.activeElement;
  about = clean(aboutText) || pageTitle();
  const sel = clean(document.getSelection()?.toString());
  quote = sel.length >= 2 ? sel.slice(0, 500) : (lastSel && Date.now() - lastSel.at < 60000 ? lastSel.text : '');
  lastSel = null;
  $('tkfb-about').textContent = about;
  $('tkfb-err').textContent = '';
  setErr('msg', ''); setErr('email', '');
  $('tkfb-done').hidden = true; $('tkfb-form').hidden = false;
  setType(type in byV ? type : (current()?.v || ''));
  const S = window.TheoretikStore, u = S && S.user && S.user();
  if (u && u.email && !$('tkfb-email').value) $('tkfb-email').value = u.email;
  document.documentElement.classList.add('tkfb-open');
  if (!dlg.open) dlg.showModal();
  (current() ? $('tkfb-msg') : dlg.querySelector('input[name="tkfb-type"]')).focus();
}

function close() { if (dlg && dlg.open) dlg.close(); }

function mailtoFor(row) {
  const S = window.TheoretikStore; const to = (S && S.contactEmail) || '';
  if (!to) return '';
  const body = `${row.message}${row.quote ? `\n\nQuoted text: "${row.quote}"` : ''}\n\nPage: ${row.page} (${row.page_title})\n${row.device}`;
  return `mailto:${to}?subject=${encodeURIComponent('Theoretik ' + (current()?.title.toLowerCase() || 'feedback'))}&body=${encodeURIComponent(body)}`;
}

async function send(e) {
  e.preventDefault();
  const err = $('tkfb-err'); err.textContent = '';
  const t = current();
  const message = $('tkfb-msg').value.trim();
  const email = $('tkfb-email').value.trim().toLowerCase();
  if (!t) { err.textContent = 'Pick what this is: a mistake, a bug, an idea or a question.'; dlg.querySelector('input[name="tkfb-type"]').focus(); return; }
  let bad = setErr('msg', message.length < 5 ? 'Write a few words so we know what you mean.' : '');
  bad = setErr('email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Check the email address, or leave it empty.' : '') || bad;
  if (bad) { dlg.querySelector('[aria-invalid="true"]')?.focus(); return; }

  const S = window.TheoretikStore, u = S && S.user && S.user();
  const row = {
    topic: t.topic, message: message.slice(0, 5000), email, name: clean(u && u.name).slice(0, 120),
    page: (location.pathname + location.search).slice(0, 300), page_title: about.slice(0, 200),
    quote: quote.slice(0, 500), device: device(),
  };
  const done = () => {
    $('tkfb-form').hidden = true; $('tkfb-done').hidden = false;
    $('tkfb-done-t').textContent = t.v === 'mistake'
      ? 'Thanks for helping us keep the chemistry right. We read every report and fix confirmed mistakes quickly.'
      : 'We read every message.' + (email ? ' We’ll reply to ' + email + '.' : '');
    $('tkfb-msg').value = ''; quote = ''; showQuote();
    $('tkfb-done-h').focus();
  };
  if ($('tkfb-website').value) { done(); return; }   // bot filled the hidden field

  const btn = $('tkfb-send'); btn.disabled = true; btn.textContent = 'Sending…';
  const r = S ? await S.sendFeedback(row).catch(() => ({ ok: false })) : { ok: false };
  btn.disabled = false; btn.textContent = 'Send';
  if (r.ok) { done(); return; }
  const mt = mailtoFor(row);
  err.innerHTML = '';
  if (mt) {
    err.append('We couldn’t send it online. ');
    const a = document.createElement('a'); a.href = mt; a.textContent = 'Send it by email instead';
    err.append(a, ' (your message is already filled in).');
  } else err.textContent = (r && r.error) || 'Messages can’t be sent right now. Please try again later.';
}

/* Open from any [data-feedback] element (header buttons, "Report a mistake" links). */
document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('[data-feedback]');
  if (!el || e.defaultPrevented || e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  openFeedback(el.getAttribute('data-feedback') || '', el.getAttribute('data-feedback-about') || '', el);
});

if (typeof window !== 'undefined') window.TheoretikFeedback = { open: openFeedback };
