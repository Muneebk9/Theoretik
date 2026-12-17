/* Theoretik accounts + saved progress.
 *
 * Two modes, same API:
 *  - "supabase": real accounts (email + password, or "Continue with Google" once Google is switched on
 *     in Supabase) and progress saved in Supabase.
 *     Turned on by setting PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY (see .env.example).
 *  - "local":    preview mode before keys exist. Accounts live only in this browser and
 *     passwords are not checked. Same data shape, so nothing else in the site changes.
 *
 * The user object every page reads (shape kept from the v7-v10 prototypes):
 *   { id, name, email, school, pref, created,
 *     progress: { "<unitId>.<conceptIndex>": timestamp },   // concept reviewed
 *     saved:    { "<unitId>": timestamp },                 // saved units
 *     notes:    { "<unitId>": "text" }, notesAt: { "<unitId>": timestamp },
 *     mechanisms: { "<slug>": timestamp },                // mechanism finished / practised
 *     read:     { "<unitId>/<sectionSlug>": timestamp },  // section marked as read (fix list #18)
 *     quiz:     { "<unitId>/<sectionSlug>/<n>": { f, ts } },  // checkpoint question: f = 1 if right on the first try (#30)
 *     last: { cid, ui, ts } | null,                       // last unit opened
 *     lastSec: { cid, unit, slug, title, ch, n, of, ts, next: { slug, title } | null } | null }   // last section opened ("Continue where you left off")
 *
 * Progress and notes are keyed by chapter id, so a unit shared by both courses
 * (Ch 12, 13, 16) shares them.
 *
 * Pages use window.TheoretikStore and listen for the "theoretik:auth" window event,
 * which fires whenever the signed-in user or their data is (re)loaded.
 *
 * Google sign-in (fix list #16) leaves the site and comes back, so before leaving we note where the person was
 * (OAUTH_KEY: page + homepage view). Google returns to that page; when the store has loaded the new session it
 * reopens the view and leaves a one-off notice ("Signed in as …" or why it didn't work) for takeNotice().
 *
 * Email-link sign-in (fix list #17): signInWithLink({ email, back }) emails a one-time link that signs the person
 * in without a password (also the way in for someone who forgot it, or who signed up with Google). It never
 * creates an account, and it answers the same whether or not the email has one, so it can't be used to find out
 * who has an account. The link opens `back` (a page, optionally with a homepage view) and comes back the same
 * way as Google: the token in the address, read by authReturn() below.
 */

import { CONTACT_EMAIL } from '../data/site.js';

const URL_ = import.meta.env.PUBLIC_SUPABASE_URL || '';
const KEY_ = import.meta.env.PUBLIC_SUPABASE_ANON_KEY || '';
const MODE = URL_ && KEY_ ? 'supabase' : 'local';

const LOCAL_KEY = 'theoretik.v1';
const LEGACY_KEY = 'theoretik.prototype.v7';
const CACHE_KEY = 'theoretik.cache.v1';
const OAUTH_KEY = 'theoretik.oauth';             // { back: '/path#view', at } while away at Google
const OAUTH_MAX_AGE = 15 * 60 * 1000;
const PROVIDERS_KEY = 'theoretik.providers';     // sessionStorage: { google, at }
const PROVIDERS_MAX_AGE = 10 * 60 * 1000;

const blankData = () => ({ progress: {}, saved: {}, notes: {}, notesAt: {}, mechanisms: {}, read: {}, quiz: {}, last: null, lastSec: null });
function normalise(u) {
  if (!u) return null;
  const d = blankData();
  for (const k of Object.keys(d)) if (u[k] == null) u[k] = d[k];
  return u;
}
function readJSON(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; } }
function writeJSON(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); } catch (_) { /* private mode / full */ } }

let current = null;          // the user object pages read and mutate
let notice = null;           // one-off message after coming back from Google, see takeNotice()
let readyResolve;
const ready = new Promise((r) => { readyResolve = r; });
function emit(reason) {
  try { window.dispatchEvent(new CustomEvent('theoretik:auth', { detail: { reason, user: current } })); } catch (_) {}
}

/* ------------------------------------------------------------------ local (preview) mode */
const local = (() => {
  let db = readJSON(LOCAL_KEY);
  if (!db || !db.users) {
    const legacy = readJSON(LEGACY_KEY);          // carry over accounts made in the prototypes
    db = legacy && legacy.users ? legacy : { users: {}, session: null };
  }
  Object.values(db.users).forEach(normalise);
  const persist = () => writeJSON(LOCAL_KEY, db);
  return {
    init() { current = (db.session && db.users[db.session]) || null; if (current) current.id = current.id || 'local:' + current.email; },
    save() { persist(); },
    async signUp({ name, email, school, pref }) {
      if (db.users[email]) return { ok: false, code: 'exists', error: 'An account with this email already exists in this browser. Sign in instead.' };
      db.users[email] = normalise({ id: 'local:' + email, name, email, school: school || '', pref: pref || 'oc1', created: Date.now() });
      db.session = email; persist(); current = db.users[email];
      return { ok: true };
    },
    async signIn({ email }) {
      if (!db.users[email]) return { ok: false, code: 'nouser', error: 'No account with that email in this browser. Create one first.' };
      db.session = email; persist(); current = db.users[email];
      return { ok: true };
    },
    async signOut() { db.session = null; persist(); current = null; },
    async updateProfile(fields) { Object.assign(current, fields); persist(); return { ok: true }; },
    async deleteAccount() { if (current) delete db.users[current.email]; db.session = null; persist(); current = null; return { ok: true }; },
    async resetPassword() { return { ok: false, error: 'Password reset needs real accounts, which are not switched on yet.' }; },
    async updatePassword() { return { ok: false, error: 'Password reset needs real accounts, which are not switched on yet.' }; },
    async sendFeedback() { return { ok: false, code: 'offline' }; },
    async providers() { return { google: false }; },
    providersKnown: () => ({ google: false }),
    async signInWithGoogle() { return { ok: false, error: 'Google sign-in needs real accounts, which are not switched on yet.' }; },
    async signInWithLink() { return { ok: false, error: 'Sign-in links need real accounts, which are not switched on yet.' }; },
  };
})();

/* ------------------------------------------------------------------ Supabase mode */
const remote = (() => {
  let sb = null, saveTimer = null, pendingSave = false, uid = null;
  const client = async () => {
    if (sb) return sb;
    const { createClient } = await import('@supabase/supabase-js');
    sb = createClient(URL_, KEY_, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
    return sb;
  };
  const friendly = (err) => {
    const m = (err && err.message) || String(err || '');
    if (/invalid login credentials/i.test(m)) return 'That email and password don’t match an account.';
    if (/email not confirmed/i.test(m)) return 'Please confirm your email first. We sent you a link when you signed up.';
    if (/already registered|already exists/i.test(m)) return 'An account with this email already exists. Sign in instead.';
    if (/password should be at least|weak password/i.test(m)) return 'Choose a longer password (at least 8 characters).';
    if (/rate limit|too many/i.test(m)) return 'Too many tries. Please wait a minute and try again.';
    if (/failed to fetch|network/i.test(m)) return 'We couldn’t reach the server. Check your connection and try again.';
    return m || 'Something went wrong. Please try again.';
  };
  async function load(session) {
    const c = await client();
    uid = session.user.id;
    const [{ data: prof }, { data: prog }] = await Promise.all([
      c.from('profiles').select('*').eq('id', uid).maybeSingle(),
      c.from('user_progress').select('data').eq('user_id', uid).maybeSingle(),
    ]);
    const meta = session.user.user_metadata || {};
    current = normalise(Object.assign({
      id: uid,
      email: session.user.email,
      name: (prof && prof.display_name) || meta.name || meta.full_name || session.user.email.split('@')[0],
      school: (prof && prof.school) || meta.school || '',
      pref: (prof && prof.course_pref) || meta.pref || 'oc1',
      created: Date.parse((prof && prof.created_at) || session.user.created_at) || Date.now(),
    }, (prog && prog.data) || {}));
    writeJSON(CACHE_KEY, current);
  }
  async function flush() {
    if (!current || !uid) return;
    pendingSave = false;
    const c = await client();
    const { progress, saved, notes, notesAt, mechanisms, read, quiz, last, lastSec } = current;
    const { error } = await c.from('user_progress').upsert({ user_id: uid, data: { progress, saved, notes, notesAt, mechanisms, read, quiz, last, lastSec }, updated_at: new Date().toISOString() });
    if (error) { console.warn('[theoretik] save failed', error); pendingSave = true; }
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', () => { if (pendingSave) flush(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && pendingSave) flush(); });
  }
  /* Is "Continue with Google" switched on in Supabase? Asked once per 10 minutes per tab, so the button
     appears by itself once Google is set up (and disappears if it's turned off), with no redeploy. */
  let providersP = null, providersVal = null;     // providersVal: the answer, once known (no waiting)
  function providers() {
    if (providersP) return providersP;
    let cached = null;
    try { cached = JSON.parse(sessionStorage.getItem(PROVIDERS_KEY)); } catch (_) {}
    if (cached && Date.now() - cached.at < PROVIDERS_MAX_AGE) return (providersP = Promise.resolve(providersVal = { google: !!cached.google }));
    providersP = fetch(URL_.replace(/\/$/, '') + '/auth/v1/settings', { headers: { apikey: KEY_ } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('settings ' + r.status))))
      .then((j) => {
        const v = providersVal = { google: !!(j && j.external && j.external.google) };
        try { sessionStorage.setItem(PROVIDERS_KEY, JSON.stringify({ ...v, at: Date.now() })); } catch (_) {}
        return v;
      })
      .catch(() => { providersP = null; return { google: false }; });
    return providersP;
  }
  /* Supabase comes back to the site with the result in the address: #access_token=… when sign-in worked,
     error=…&error_description=… when it didn't (Google cancelled, or an emailed link that expired). Read it
     before the client starts, because the client tidies the address. A homepage view in front of the result
     ("/#account#access_token=…", from the sign-up email) is split off so the client can still read it. */
  function authReturn() {
    let hash = location.hash.replace(/^#/, ''), view = '';
    const m = hash.match(/^([\w/-]*)#(.*)$/);
    if (m) { view = m[1]; hash = m[2]; }
    const params = new URLSearchParams(location.search);
    new URLSearchParams(hash).forEach((v, k) => params.set(k, v));
    const error = params.get('error_description') || params.get('error') || '';
    const signedIn = params.has('access_token');
    if (!error && !signedIn) return null;
    if (m) { try { history.replaceState(history.state, '', location.pathname + location.search + '#' + hash); } catch (_) {} }
    let g = readJSON(OAUTH_KEY);
    if (g && (!g.at || Date.now() - g.at > OAUTH_MAX_AGE)) g = null;
    localStorage.removeItem(OAUTH_KEY);
    return {
      google: !!g, error, signedIn, type: params.get('type') || '',
      code: params.get('error_code') || params.get('error') || '',
      // An emailed link that failed comes back without the homepage view: reopen sign-in so they can ask again.
      back: g ? String(g.back || '/') : view ? location.pathname + '#' + view : error && location.pathname === '/' ? '/#account' : '',
    };
  }
  function returnNotice(r) {
    if (r.error) {
      const t = r.error + ' ' + r.code;
      if (r.google) {
        if (/access_denied|denied|cancel/i.test(t)) return { kind: 'error', text: 'Google sign-in was cancelled. Nothing was changed.' };
        if (/provider is not enabled|unsupported provider/i.test(t)) return { kind: 'error', text: 'Google sign-in isn’t switched on yet. Please use your email for now.' };
        if (/signups? (are )?not allowed|signup_disabled/i.test(t)) return { kind: 'error', text: 'New accounts are paused right now. Please try again later.' };
        return { kind: 'error', text: 'Google sign-in didn’t work this time (' + r.error.slice(0, 120) + '). Please try again, or use your email.' };
      }
      if (/expired|invalid|otp/i.test(t)) return { kind: 'error', text: 'That email link has expired or was already used. Sign in, or ask for a new link.' };
      return { kind: 'error', text: 'That link didn’t work (' + r.error.slice(0, 120) + '). Please try again.' };
    }
    if (!current) return null;
    if (r.google) return { kind: 'signin', text: 'Signed in with Google as ' + current.name + '.' };
    if (r.type === 'signup') return { kind: 'signin', text: 'Email confirmed. You’re signed in as ' + current.name + '.' };
    if (r.type === 'magiclink') return { kind: 'signin', text: 'Signed in as ' + current.name + '.' };
    return null;
  }
  return {
    async init() {
      const cached = readJSON(CACHE_KEY);              // instant paint while the real data loads
      const ret = authReturn();
      const c = await client();
      const { data } = await c.auth.getSession();
      if (data.session) {
        if (cached && cached.id === data.session.user.id) { current = normalise(cached); emit('cache'); }
        try { await load(data.session); } catch (e) { console.warn('[theoretik] load failed', e); }
      } else { current = null; localStorage.removeItem(CACHE_KEY); }
      if (ret && ret.type !== 'recovery') {          // tidy the address, reopen where they were, say what happened
        notice = returnNotice(ret);
        const [path, view = ''] = ret.back.split('#');
        try {
          if (location.search || location.hash || /#$/.test(location.href)) history.replaceState(history.state, '', location.pathname);
          if (view && path === location.pathname && (current || ret.error)) location.hash = view;   // homepage view
        } catch (_) {}
      }
      if (!current) {                                  // a guest: find out early whether to offer Google
        if (window.requestIdleCallback) window.requestIdleCallback(() => providers(), { timeout: 3000 });
        else setTimeout(providers, 1500);
      }
      c.auth.onAuthStateChange((event, session) => {
        if (event === 'SIGNED_OUT') { current = null; uid = null; localStorage.removeItem(CACHE_KEY); emit('signout'); }
        else if (event === 'PASSWORD_RECOVERY') { emit('recovery'); }
        else if (event === 'SIGNED_IN' && session && session.user.id !== uid) { load(session).then(() => emit('signin')); }
      });
    },
    save() {
      if (!current) return;
      writeJSON(CACHE_KEY, current);
      pendingSave = true;
      clearTimeout(saveTimer); saveTimer = setTimeout(flush, 700);
    },
    async signUp({ name, email, password, school, pref }) {
      const c = await client();
      const { data, error } = await c.auth.signUp({ email, password, options: { data: { name, school: school || '', pref: pref || 'oc1' }, emailRedirectTo: location.origin + '/#account' } });
      if (error) return { ok: false, error: friendly(error) };
      if (!data.session) return { ok: true, confirm: true };     // email confirmation is on (recommended)
      await load(data.session); return { ok: true };
    },
    async signIn({ email, password }) {
      const c = await client();
      const { data, error } = await c.auth.signInWithPassword({ email, password });
      if (error) return { ok: false, error: friendly(error) };
      await load(data.session); return { ok: true };
    },
    async signOut() { await flush(); const c = await client(); await c.auth.signOut(); current = null; uid = null; localStorage.removeItem(CACHE_KEY); },
    async updateProfile(fields) {
      Object.assign(current, fields);
      const c = await client();
      const { error } = await c.from('profiles').update({ display_name: current.name, school: current.school, course_pref: current.pref }).eq('id', uid);
      writeJSON(CACHE_KEY, current);
      return error ? { ok: false, error: friendly(error) } : { ok: true };
    },
    async deleteAccount() {
      const c = await client();
      const { error } = await c.rpc('delete_my_account');
      if (error) return { ok: false, error: friendly(error) };
      await c.auth.signOut(); current = null; uid = null; localStorage.removeItem(CACHE_KEY);
      return { ok: true };
    },
    async resetPassword(email) {
      const c = await client();
      const { error } = await c.auth.resetPasswordForEmail(email, { redirectTo: location.origin + '/account/reset/' });
      return error ? { ok: false, error: friendly(error) } : { ok: true };
    },
    async updatePassword(password) {
      const c = await client();
      const { error } = await c.auth.updateUser({ password });
      return error ? { ok: false, error: friendly(error) } : { ok: true };
    },
    async sendFeedback(row) {
      const c = await client();
      const { error } = await c.from('feedback').insert({ ...row, user_id: uid || null, page: row.page || location.pathname });
      return error ? { ok: false, error: friendly(error) } : { ok: true };
    },
    providers,
    providersKnown: () => providersVal,
    /* Leaves for Google and comes back to `back` (a path, optionally with a homepage view such as /#account).
       Google can only return to a page, not a homepage view, so the view is kept in OAUTH_KEY meanwhile. */
    async signInWithGoogle({ back } = {}) {
      const to = new URL(back || location.pathname + location.hash, location.origin);
      writeJSON(OAUTH_KEY, { back: to.pathname + to.hash, at: Date.now() });
      const c = await client();
      const { error } = await c.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: location.origin + to.pathname, queryParams: { prompt: 'select_account' } },
      });
      if (error) { localStorage.removeItem(OAUTH_KEY); return { ok: false, error: friendly(error) }; }
      return { ok: true };                                 // the browser is on its way to Google
    },
    async signInWithLink({ email, back } = {}) {
      const to = new URL(back || location.pathname + location.hash, location.origin);
      const c = await client();
      const { error } = await c.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: false, emailRedirectTo: location.origin + to.pathname + to.hash },
      });
      if (!error) return { ok: true };
      const m = (error.message || '') + ' ' + (error.code || '');
      // No account with that email: say the same as when one exists (the page words it "if an account uses …").
      if (/signups? not allowed|otp_disabled|user not found/i.test(m)) return { ok: true };
      const wait = m.match(/after (\d+) seconds?/i);
      if (wait) return { ok: false, code: 'wait', wait: +wait[1], error: 'For security, please wait ' + wait[1] + ' seconds before asking for another link.' };
      if (/rate limit|over_email_send_rate_limit/i.test(m)) return { ok: false, code: 'rate', error: 'Too many sign-in emails have gone out in the last hour. Please try again later, or sign in with your password.' };
      if (/not authorized|email_address_not_authorized/i.test(m)) return { ok: false, code: 'smtp', error: 'Theoretik can’t email that address yet, because its email sending is still being set up. Please sign in with your password for now.' };
      return { ok: false, error: friendly(error) };
    },
  };
})();

const impl = MODE === 'supabase' ? remote : local;

const Store = {
  mode: MODE,
  ready,
  contactEmail: CONTACT_EMAIL,
  user: () => current,
  save: () => impl.save(),
  async signUp(p) { const r = await impl.signUp(p); if (r.ok && !r.confirm) emit('signin'); return r; },
  async signIn(p) { const r = await impl.signIn(p); if (r.ok) emit('signin'); return r; },
  async signOut() { await impl.signOut(); emit('signout'); },
  async updateProfile(f) { const r = await impl.updateProfile(f); emit('profile'); return r; },
  async deleteAccount() { const r = await impl.deleteAccount(); if (r.ok) emit('signout'); return r; },
  resetPassword: (email) => impl.resetPassword(email),
  updatePassword: (pw) => impl.updatePassword(pw),
  sendFeedback: (row) => impl.sendFeedback(row),
  providers: () => impl.providers(),
  providersKnown: () => impl.providersKnown(),
  signInWithGoogle: (o) => impl.signInWithGoogle(o),
  signInWithLink: (o) => impl.signInWithLink(o),
  takeNotice() { const n = notice; notice = null; return n; },
  exportData() {
    if (!current) return;
    const blob = new Blob([JSON.stringify(current, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'theoretik-account.json';
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  },
};

if (typeof window !== 'undefined' && !window.TheoretikStore) {
  window.TheoretikStore = Store;
  Promise.resolve(impl.init())
    .catch((e) => console.warn('[theoretik] store init failed', e))
    .then(() => { readyResolve(Store); emit('ready'); });
}

export default Store;
