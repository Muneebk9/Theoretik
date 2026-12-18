"""Port the approved homepage prototype (Theoretik_Branching_v10.html) into the site.

Writes:
  public/js/home.js        the prototype's script, with accounts wired to the shared store,
                           unit-page + mechanism links, deep links and site search added
  src/styles/home.css      the prototype's CSS (fonts moved to /fonts/*.woff2) + small additions
  src/components/HomeBody.html   the prototype's markup (+ footer links)

Geometry, chemistry drawing and animation code are copied unchanged. Every edit below is
an exact find/replace that must match once, so a changed prototype fails loudly instead of
silently. Usage:  python3 scripts/port-homepage.py /path/to/Theoretik_Branching_v10.html
"""
import re, sys, os

src = sys.argv[1]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# the theme switch's icons, shared with the rest of the site (src/lib/theme-icon.js)
THEME_ICON = re.search(r"ICON = '(.*?)'\s*\+\s*'(.*?)';", open(os.path.join(here, 'src/lib/theme-icon.js'), encoding='utf-8').read(), re.S)
THEME_ICON = THEME_ICON.group(1) + THEME_ICON.group(2)
s = open(src, encoding='utf-8').read()
styles = re.findall(r'<style[^>]*>(.*?)</style>', s, re.S)
js = re.findall(r'<script[^>]*>(.*?)</script>', s, re.S)[0]
body = re.search(r'<a class="skip".*?(?=<script)', s, re.S).group(0)


def rep(text, old, new, count=1):
    n = text.count(old)
    if n != count:
        raise SystemExit(f'expected {count} match(es), found {n}: {old[:90]!r}')
    return text.replace(old, new)


# ------------------------------------------------------------------ JS
# 1. Course data comes from src/data/courses.js (injected by index.astro), one source for every page.
a = js.index('var UNITS={')
b = js.index("Object.keys(UNITS).forEach")
js = js[:a] + 'var UNITS=window.THEORETIK_DATA.units;   /* from src/data/courses.js */\n' + js[b:]
a = js.index('var COURSES={')
b = js.index('/* Chemistry drawn on each course chain')
js = js[:a] + '''var COURSES={
  oc1:{id:'oc1',name:'Organic Chemistry I',roman:'I',units:seq(window.THEORETIK_DATA.order.oc1)},
  oc2:{id:'oc2',name:'Organic Chemistry II',roman:'II',units:seq(window.THEORETIK_DATA.order.oc2)}
};
var MECHS=window.THEORETIK_DATA.mechanisms||[];
function unitHref(cid,u){return '/learn/'+cid+'/'+u.id+'/';}
''' + js[b:]

# 2. Accounts: the browser-only DB becomes the shared store (Supabase when configured, else this browser).
a = js.index("var STORE_KEY='theoretik.prototype.v7';")
b = js.index('function esc(s)')
js = js[:a] + '''/* accounts + progress live in the shared store (src/lib/store.js): Supabase when configured,
   otherwise this browser only ("preview mode"). Same user object shape as the prototype. */
function store(){return window.TheoretikStore||null;}
function me(){var s=store();return s?s.user():null;}
function persist(){var s=store();if(s){s.save();}}
function realAccounts(){var s=store();return !!(s&&s.mode==='supabase');}
''' + js[b:]

# 3. Unit panel: link to the unit's page and its mechanisms.
js = rep(js, """      (user?'<h3 class="mini">Your notes</h3>""",
         """      (function(){var ms=MECHS.filter(function(m){return m.unit===u.id;});
        return (ms.length?'<h3 class="mini">Mechanisms</h3><ul class="mech-links">'+ms.map(function(m){return '<li><a href="/mechanisms/'+m.slug+'/"><b>'+m.nameHtml+'</b><span>'+esc(m.title.replace(/^[^:]+:\\s*/,''))+'</span></a></li>';}).join('')+'</ul>':'')+
          '<p class="unit-open"><a class="btn ghost" href="'+unitHref(cid,u)+'">Open unit page <span aria-hidden="true">&rarr;</span></a></p>';})()+
      (user?'<h3 class="mini">Your notes</h3>""")

# 4. Sign-in / create-account form: real accounts, legal links, forgotten password.
js = rep(js, "        '<p class=\"proto-note\">Prototype: accounts are stored only in this browser, and passwords are not saved or checked. Real sign-in needs a backend.</p>'+",
         """        (up?'<p class="legal-note">By creating an account you agree to the <a href="/terms/">Terms</a> and <a href="/privacy/">Privacy Policy</a>. You must be at least 13.</p>':(realAccounts()?'<p class="legal-note"><button type="button" class="linkish" data-act="forgot">Forgot your password?</button></p>':''))+
        (realAccounts()?'':'<p class="proto-note">Preview mode: accounts are stored only in this browser and passwords are not checked yet. Real accounts switch on when the site is connected to its database.</p>')+""")
js = rep(js, "    '<p class=\"muted\" style=\"margin:0 0 12px\">Everything is stored in this browser for now. Download a copy any time.</p>'+",
         "    '<p class=\"muted\" style=\"margin:0 0 12px\">'+(realAccounts()?'Your progress and notes are saved to your Theoretik account. Download a copy any time. See the <a href=\"/privacy/\">Privacy Policy</a>.':'Preview mode: everything is stored in this browser for now. Download a copy any time.')+'</p>'+")

# 4b. "Continue with Google" (fix list #16): an empty slot between the tabs and the email form. src/lib/google.js
#     fills it and shows it only once Google sign-in is switched on in Supabase. Google returns to the homepage;
#     the store then reopens the account view, or the unit they were signing in for (V.returnTo).
js = rep(js, """'<div class="tabs" role="tablist"><button type="button" class="tab" role="tab" data-auth="signin" aria-selected="'+!up+'">Sign in</button><button type="button" class="tab" role="tab" data-auth="signup" aria-selected="'+up+'">Create account</button></div>'+""",
         """'<div class="tabs" role="tablist"><button type="button" class="tab" role="tab" data-auth="signin" aria-selected="'+!up+'">Sign in</button><button type="button" class="tab" role="tab" data-auth="signup" aria-selected="'+up+'">Create account</button></div>'+
        (realAccounts()?'<div data-gsi data-or'+(up?'':' data-legal')+' data-back="'+esc(acctBack())+'"></div>':'')+""")
js = rep(js, "    return;\n  }\n  var tabs=[['overview','Overview']",
         "    if(window.TheoretikGoogle){window.TheoretikGoogle.mount(accountView);}\n    return;\n  }\n  var tabs=[['overview','Overview']")
js = rep(js, "function renderAccount(){",
         "function acctBack(){var rt=V.returnTo;return rt?'/#'+rt.cid+'/'+ukey(rt.cid,rt.ui):'/#account';}\nfunction renderAccount(){")
# /#account when already signed in (e.g. back from Google): show the Overview tab, not an empty tab list.
js = rep(js, "  if(tab){if(me()){V.acctTab=tab;}else{V.authTab=tab==='signup'?'signup':'signin';}}",
         "  if(tab){if(me()){V.acctTab=/^(overview|progress|saved|settings)$/.test(tab)?tab:'overview';}else{V.authTab=tab==='signup'?'signup':'signin';}}")

old_submit = js[js.index("    var sum=errSummary(f,errs);if(bad){sum.focus();return;}"):js.index("  if(f.id==='settings-form'){")]
js = js.replace(old_submit, """    var sum=errSummary(f,errs);if(bad){sum.focus();return;}
    var st=store(); if(!st){formErr.textContent='Still loading. Please try again in a moment.';return;}
    var btn=f.querySelector('button[type="submit"]'); btn.disabled=true; var label=btn.textContent; btn.textContent=up?'Creating account…':'Signing in…';
    var p=up?st.signUp({name:val('name'),email:email,password:f.querySelector('#password').value,school:val('school'),pref:val('pref')||'oc1'})
            :st.signIn({email:email,password:f.querySelector('#password').value});
    p.then(function(r){
      btn.disabled=false; btn.textContent=label;
      if(!r.ok){formErr.textContent=r.error||'Something went wrong. Please try again.';return;}
      if(r.confirm){
        f.innerHTML='<p class="form-ok" role="status">Almost done. We sent a confirmation link to <b>'+esc(email)+'</b>. Open it on this device to finish creating your account.</p>';
        return;
      }
      afterSignIn();
    },function(){btn.disabled=false;btn.textContent=label;formErr.textContent='We couldn’t reach the server. Check your connection and try again.';});
    return;
  }
""")
js = rep(js, "    u.name=val('name'); u.school=val('school'); u.pref=val('pref'); persist();\n    renderAccount();\n    var fl=document.getElementById('settings-flash'); if(fl){fl.textContent='Saved';}",
         "    store().updateProfile({name:val('name'),school:val('school'),pref:val('pref')}).then(function(r){\n      renderAccount();\n      var fl=document.getElementById('settings-flash'); if(fl){fl.textContent=r.ok?'Saved':(r.error||'Could not save');}\n    });")
js = rep(js, "  if(b.hasAttribute('data-unsave')&&user){delete user.saved[b.getAttribute('data-unsave')];persist();renderAccount();announce('Removed from saved.');return;}",
         """  if(b.hasAttribute('data-unsave')&&user){delete user.saved[b.getAttribute('data-unsave')];persist();renderAccount();announce('Removed from saved.');return;}
  if(b.getAttribute('data-act')==='forgot'){
    var em=(document.getElementById('email')||{}).value||'', fe=document.getElementById('form-error');
    em=em.trim().toLowerCase();
    if(!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(em)){setErr('email','Enter your email above, then choose “Forgot your password?”.');document.getElementById('email').focus();return;}
    setErr('email','');
    store().resetPassword(em).then(function(r){if(fe){fe.className=r.ok?'form-ok':'form-error';fe.textContent=r.ok?'If that email has an account, a reset link is on its way.':r.error;}});
    return;
  }""")
js = rep(js, "  if(act==='signout'){DB.session=null;persist();V.authTab='signin';renderAccount();announce('Signed out.');}",
         "  if(act==='signout'){store().signOut().then(function(){V.authTab='signin';renderAccount();refreshFromStore();announce('Signed out.');});}")
js = rep(js, "  else if(act==='delete-yes'&&user){delete DB.users[user.email];DB.session=null;V.confirmDelete=false;persist();V.authTab='signup';renderAccount();announce('Account deleted from this browser.');}",
         "  else if(act==='delete-yes'&&user){b.disabled=true;store().deleteAccount().then(function(r){V.confirmDelete=false;if(!r.ok){renderAccount();announce(r.error||'Could not delete the account.');return;}V.authTab='signup';renderAccount();refreshFromStore();announce('Account and all its data deleted.');});}")
a = js.index("  else if(act==='export'&&user){")
b = js.index("\n});", a)
js = js[:a] + "  else if(act==='export'&&user){store().exportData();}" + js[b:]

# 4c. Email-link sign-in (fix list #17). The Sign in tab can switch to "Email me a sign-in link": email only, no
#     password. Store.signInWithLink sends a one-time link that comes back to this view (or the unit, or the page a
#     guest was saving from, see src/lib/save-prompt.js). The answer is the same whether or not the email has an
#     account. V.authMode = 'password' | 'link'; V.linkSent = the address a link went to (shows "Check your email").
js = rep(js, "authTab:'signin',acctTab:'overview',", "authTab:'signin',authMode:'password',authEmail:'',linkSent:null,acctTab:'overview',")
js = rep(js, "  V.returnTo=returnTo||null; V.account=true; V.confirmDelete=false;\n",
         "  V.returnTo=returnTo||null; V.account=true; V.confirmDelete=false; V.linkSent=null;\n")
js = rep(js, "function acctBack(){",
         """function linkBack(){var p=null;try{p=JSON.parse(localStorage.getItem('theoretik.pending'));}catch(_){}return p&&p.next&&p.at&&Date.now()-p.at<7200000?String(p.next):acctBack();}
function linkSentHtml(em){
  return '<div class="link-sent" id="link-sent" tabindex="-1">'+
    '<p class="form-ok" role="status"><b>Check your email.</b> If an account uses <b>'+esc(em)+'</b>, a sign-in link is on its way. Open it to sign in. It works once and expires after an hour.</p>'+
    '<p class="form-error" id="form-error" role="alert"></p>'+
    '<p class="legal-note">Nothing arrived? Check your spam folder, or <button type="button" class="linkish" data-act="link-resend">send it again</button>. '+
    '<button type="button" class="linkish" data-act="link-change">Use a different email</button>. No account yet? <button type="button" class="linkish" data-auth="signup">Create one</button>.</p></div>';
}
function acctBack(){""")
js = rep(js, "    var up=V.authTab==='signup';\n    accountView.innerHTML=",
         "    var up=V.authTab==='signup', lk=!up&&V.authMode==='link'&&realAccounts();\n    accountView.innerHTML=")
js = rep(js, """        '<form class="form" id="auth-form" novalidate>'+
          (up?field('name','Full name','text','autocomplete="name" required'):'')+
          field('email','Email','email','autocomplete="email" required')+
          field('password','Password','password','autocomplete="'+(up?'new-password':'current-password')+'" required'+(up?' minlength="8"':''))+""",
         """        (lk&&V.linkSent?linkSentHtml(V.linkSent):'<form class="form" id="auth-form" novalidate>'+
          (lk?'<p class="form-hint">No password needed. We’ll email you a link that signs you in.</p>':'')+
          (up?field('name','Full name','text','autocomplete="name" required'):'')+
          field('email','Email','email','autocomplete="email" required',V.authEmail)+
          (lk?'':field('password','Password','password','autocomplete="'+(up?'new-password':'current-password')+'" required'+(up?' minlength="8"':'')))+""")
js = rep(js, """          '<button class="btn" type="submit">'+(up?'Create account':'Sign in')+'</button>'+
        '</form>'+""",
         """          '<button class="btn" type="submit">'+(lk?'Email me a sign-in link':up?'Create account':'Sign in')+'</button>'+
        '</form>')+""")
js = rep(js, """(realAccounts()?'<p class="legal-note"><button type="button" class="linkish" data-act="forgot">Forgot your password?</button></p>':'')""",
         """(!realAccounts()?'':lk?'<p class="legal-note"><button type="button" class="linkish" data-act="mode-pw">Sign in with your password instead</button></p>'
          :'<p class="legal-note auth-alt"><button type="button" class="linkish" data-act="mode-link">Email me a sign-in link instead</button><button type="button" class="linkish" data-act="forgot">Forgot your password?</button></p>')""")
# submit: link mode asks for the email only
js = rep(js, """    chk('password',!val('password')?'Enter a password.':(up&&val('password').length<8?'Use at least 8 characters.':''));
    var sum=errSummary(f,errs);if(bad){sum.focus();return;}
    var st=store(); if(!st){formErr.textContent='Still loading. Please try again in a moment.';return;}
""", """    var lk=!up&&V.authMode==='link'; V.authEmail=email;
    if(!lk){chk('password',!val('password')?'Enter a password.':(up&&val('password').length<8?'Use at least 8 characters.':''));}
    var sum=errSummary(f,errs);if(bad){sum.focus();return;}
    var st=store(); if(!st){formErr.textContent='Still loading. Please try again in a moment.';return;}
    if(lk){
      var lb=f.querySelector('button[type="submit"]'); lb.disabled=true; lb.textContent='Sending…';
      st.signInWithLink({email:email,back:linkBack()}).then(function(r){
        lb.disabled=false; lb.textContent='Email me a sign-in link';
        if(!r.ok){formErr.textContent=r.error||'Something went wrong. Please try again.';return;}
        V.linkSent=email; renderAccount();
        var ls=document.getElementById('link-sent'); if(ls){try{ls.focus();}catch(_){}}
      },function(){lb.disabled=false;lb.textContent='Email me a sign-in link';formErr.textContent='We couldn’t reach the server. Check your connection and try again.';});
      return;
    }
""")
# clicks: switch mode, resend, change address (the typed email is carried across)
js = rep(js, "  if(b.hasAttribute('data-auth')){V.authTab=b.getAttribute('data-auth');renderAccount();",
         """  var ae=document.getElementById('email'); if(ae&&!user){V.authEmail=ae.value.trim();}
  if(b.hasAttribute('data-auth')){V.authTab=b.getAttribute('data-auth');V.linkSent=null;renderAccount();""")
js = rep(js, "  if(b.getAttribute('data-act')==='forgot'){",
         """  if(/^mode-(pw|link)$/.test(b.getAttribute('data-act')||'')){
    V.authMode=b.getAttribute('data-act')==='mode-link'?'link':'password'; V.linkSent=null; renderAccount();
    var ei=document.getElementById(V.authEmail&&V.authMode==='password'?'password':'email'); if(ei){ei.focus();}
    announce(V.authMode==='link'?'Sign in with an emailed link.':'Sign in with your password.');
    return;
  }
  if(b.getAttribute('data-act')==='link-change'){V.linkSent=null;renderAccount();var ce=document.getElementById('email');if(ce){ce.focus();ce.select();}return;}
  if(b.getAttribute('data-act')==='link-resend'&&V.linkSent){
    var re=document.getElementById('form-error'); b.disabled=true;
    store().signInWithLink({email:V.linkSent,back:linkBack()}).then(function(r){
      b.disabled=false; if(!re){return;}
      re.className=r.ok?'form-ok':'form-error'; re.textContent=r.ok?'Sent again. Use the newest email; earlier links stop working.':(r.error||'Something went wrong. Please try again.');
    },function(){b.disabled=false;if(re){re.className='form-error';re.textContent='We couldn’t reach the server. Check your connection and try again.';}});
    return;
  }
  if(b.getAttribute('data-act')==='forgot'){""")

# 4d. Section-level "Continue where you left off" (fix list #18). Section pages record user.lastSec; when that is newer
#     than the last unit opened here, the Overview card links straight to the section (or the next one, once it's read).
js = rep(js, "    var last=user.last, cont='';\n    if(last&&COURSES[last.cid]){",
         """    var last=user.last, cont='', ls=user.lastSec;
    if(ls&&COURSES[ls.cid]&&ls.unit&&ls.slug&&(!last||(ls.ts||0)>=(last.ts||0))){
      var lsRead=!!(user.read||{})[ls.unit+'/'+ls.slug], lsNext=lsRead&&ls.next&&ls.next.slug?ls.next:null;
      var lsT=lsNext?lsNext.title:ls.title, lsN=lsNext?ls.n+1:ls.n, lsHref='/learn/'+ls.cid+'/'+ls.unit+'/'+(lsNext?lsNext.slug:ls.slug)+'/';
      cont='<div class="continue"><div><p class="kicker">'+(lsNext?'Up next':'Continue where you left off')+'</p><h3>'+esc(lsT)+'</h3><p class="muted">'+COURSES[ls.cid].name+' · Ch '+esc(String(ls.ch))+' · Section '+lsN+' of '+ls.of+'</p></div><a class="btn" href="'+esc(lsHref)+'">'+(lsNext?'Read next':'Continue')+' &rarr;</a></div>';
    }
    else if(last&&COURSES[last.cid]){""")

# 5. Search: mechanisms and site pages too (they navigate to their own pages).
js = rep(js, "btn.addEventListener('click',function(){searchDialog.close();if(item.unit){",
         "btn.addEventListener('click',function(){searchDialog.close();if(item.href){location.href=item.href;return;}if(item.unit){")
# 5b. Search also reaches every section and key term (fix list #13): src/lib/search.js adds them under the
#     map's own results. The results box is no longer a live region; a short status line announces the count.
a = js.index("function renderSearch(){")
b = js.index("    searchResults.appendChild(btn);\n  });\n}", a) + len("    searchResults.appendChild(btn);\n  });\n}")
old = js[a:b]
assert "if(!matches.length){var none=document.createElement('p');none.className='empty-result';none.textContent='No subjects found yet.';searchResults.appendChild(none);return;}" in old
new = old.replace("  var query=searchInput.value.toLocaleLowerCase().trim();",
                  "  var raw=searchInput.value.trim(), query=raw.toLocaleLowerCase();")
new = new.replace("  if(!matches.length){var none=document.createElement('p');none.className='empty-result';none.textContent='No subjects found yet.';searchResults.appendChild(none);return;}\n", "")
new = new[:-1] + """  var TS=window.TheoretikSearch, more=0;
  if(query&&TS){more=TS.appendTo(searchResults,raw,{exclude:['course','chapter','mechanism','page'],onPick:function(){searchDialog.close();},rerender:function(){if(searchDialog.open&&searchInput.value.trim()===raw){renderSearch();}}});}
  if(!searchResults.childNodes.length){var none=document.createElement('p');none.className='empty-result';none.textContent='Nothing found. Check the spelling, or try a shorter word.';searchResults.appendChild(none);}
  clearTimeout(searchSayTimer);
  if(more===null){return;}
  var n=matches.length+more;
  searchSayTimer=setTimeout(function(){searchStatus.textContent=!query?'':(n?n+(n===1?' result.':' results.'):'No results.');},450);
}
var searchStatus=document.getElementById('search-status'), searchSayTimer=0;"""
js = js[:a] + new + js[b:]
js = rep(js, "searchInput.addEventListener('input',renderSearch);",
         """searchInput.addEventListener('input',renderSearch);
/* keyboard: Enter opens the first result, arrow keys move through them */
function searchHits(){return [].slice.call(searchResults.querySelectorAll('.result:not(:disabled),a.tks-r'));}
searchInput.addEventListener('keydown',function(e){
  if(e.key!=='Enter'&&e.key!=='ArrowDown'){return;}
  var first=searchHits()[0];if(!first){return;}
  e.preventDefault();if(e.key==='Enter'){first.click();}else{first.focus();}
});
searchResults.addEventListener('keydown',function(e){
  if(e.key!=='ArrowDown'&&e.key!=='ArrowUp'){return;}
  var all=searchHits(),i=all.indexOf(document.activeElement);if(i<0){return;}
  e.preventDefault();(all[i+(e.key==='ArrowDown'?1:-1)]||(e.key==='ArrowUp'?searchInput:all[i])).focus();
});""")

js = rep(js, "document.getElementById('nav-account').addEventListener('click',function(){if(V.account){closeAccount();}else{openAccount();}});",
         """document.getElementById('nav-account').addEventListener('click',function(){if(V.account){closeAccount();}else{openAccount();}});
MECHS.forEach(function(m){searchItems.push({name:m.title,tag:'Mechanism',href:'/mechanisms/'+m.slug+'/',terms:m.name+' mechanism arrow pushing '+m.summary});});
searchItems.push({name:'All mechanisms',tag:'Page',href:'/mechanisms/',terms:'mechanisms arrow pushing animations'});
[['About Theoretik','/about/','about who team mission'],['Contact and feedback','/contact/','contact feedback mistake report email help'],['Privacy Policy','/privacy/','privacy data cookies'],['Terms of Use','/terms/','terms rules']]
  .forEach(function(p){searchItems.push({name:p[0],tag:'Page',href:p[1],terms:p[2]});});

/* ---------- store events: re-render when the account loads, signs in or out ---------- */
function refreshFromStore(){
  var ae=document.activeElement, typing=ae&&ae.closest&&ae.closest('input,textarea,select');
  if(V.course&&CH[V.course]){drawMarks(V.course);}
  if(V.panel&&V.course&&!(typing&&unitPanel.contains(ae))){renderDetail();}
  if(V.account&&!(typing&&accountView.contains(ae))){renderAccount();}
}
window.addEventListener('theoretik:auth',function(e){if(e.detail&&e.detail.reason==='profile'){return;}refreshFromStore();});

/* ---------- deep links: /#account, /#signup, /#search, /#oc1, /#oc2/ch19, /?account=welcome ---------- */
function openFromURL(){
  var h=decodeURIComponent(location.hash.replace(/^#/,'')), q=location.search;
  if(/access_token|error_description/.test(h)){h='';}
  if(/[?&]account=/.test(q)){h='account';}
  if(!h){return;}
  var m=h.match(/^(oc[12])(?:\\/(ch\\d+))?$/);
  if(h==='account'||h==='signin'){openAccount('signin');}
  else if(h==='signup'){openAccount('signup');}
  else if(h==='search'){openPanel(searchDialog,document.getElementById('nav-search'));}
  else if(m){
    pinned=true;
    var ui=m[2]?COURSES[m[1]].units.findIndex(function(u){return u.id===m[2];}):-1;
    if(ui>-1){openUnit(m[1],ui);}else{go(m[1]);}
  }else{return;}
  try{history.replaceState(null,'',location.pathname);}catch(_){}
}
window.addEventListener('hashchange',openFromURL);""")
js = rep(js, "function boot(){rebuild();lastW=W;lastH=H;}",
         "var booted=false;\nfunction boot(){rebuild();lastW=W;lastH=H;if(!booted){booted=true;setTimeout(openFromURL,0);}}")

js = rep(js, "  oc1:'Organic Chemistry I. 14 units, drawn as a carbon chain. Choose a unit.',\n  oc2:'Organic Chemistry II. 14 units, drawn as a carbon chain. Choose a unit.'",
         "  oc1:'Organic Chemistry I. '+window.THEORETIK_DATA.order.oc1.length+' units, drawn as a carbon chain. Choose a unit.',\n  oc2:'Organic Chemistry II. '+window.THEORETIK_DATA.order.oc2.length+' units, drawn as a carbon chain. Choose a unit.'")
# 6. "Save your progress" prompt (fix list #15): guests can tick concepts and press Save unit; that opens the
#    site-wide prompt (src/lib/save-prompt.js), which does the action for them once they sign in.
js = rep(js, "(on?' checked':'')+(user?'':' disabled')+'>", "(on?' checked':'')+'>")
js = rep(js, """       :'<div class="callout"><span>Sign in to track your progress, save units and keep notes.</span><button type="button" class="btn" data-act="signin">Sign in</button></div>')+""",
         """       :'<div class="detail-actions"><button type="button" class="btn ghost save-btn" data-act="save" aria-pressed="false">Save unit</button></div><div class="callout"><span>Sign in to track your progress, save units and keep notes.</span><button type="button" class="btn" data-act="signin">Sign in</button></div>')+""")
js = rep(js, "  else if(act==='save'&&user){",
         "  else if(act==='save'&&!user){savePrompt({kind:'saved',unit:ukey(cid,ui)},'save \\u201c'+COURSES[cid].units[ui].t+'\\u201d to your account',b,cid,ui);}\n  else if(act==='save'&&user){")
js = rep(js, "  var k=e.target.getAttribute&&e.target.getAttribute('data-ckey'), user=me(); if(!k||!user){return;}",
         """  var k=e.target.getAttribute&&e.target.getAttribute('data-ckey'), user=me(); if(!k){return;}
  if(!user){e.target.checked=false;var cl=e.target.closest('label');savePrompt({kind:'progress',key:k,unit:ukey(V.course,V.unit[V.course])},'check off \\u201c'+(cl?cl.textContent.trim():'this concept')+'\\u201d',e.target,V.course,V.unit[V.course]);return;}""")
js = rep(js, "function closePanel(){",
         """function savePrompt(action,label,from,cid,ui){
  var P=window.TheoretikSavePrompt;
  if(P){P.open({action:action,label:label,from:from,next:'/#'+cid+'/'+ukey(cid,ui)});}else{openAccount('signin',{cid:cid,ui:ui});}
}
function closePanel(){""")
assert 'DB.' not in js and 'DB=' not in js, 'leftover prototype DB use'
# dark mode (fix list #20): atom labels take their colour from the theme tokens (same values in light mode)
js = rep(js, "class:'atom fade',style:'fill:'+color}", "class:'atom fade',style:'fill:'+(color===NAVY?'var(--navy)':color===VIOLET?'var(--violet)':color)}")
open(os.path.join(here, 'public/js/home.js'), 'w', encoding='utf-8').write(
    '/* Theoretik homepage. Ported from Theoretik_Branching_v10.html by scripts/port-homepage.py.\n'
    '   Geometry and chemistry drawing are unchanged from the approved prototype. */\n' + js)

# ------------------------------------------------------------------ CSS
css = styles[1]
css = re.sub(r'@font-face\{.*?\}', '', css, flags=re.S)        # fonts come from /fonts/*.woff2 (Base.astro)
reset = styles[0]
css = reset + '\n' + css + '''

/* ================= site additions (not in the prototype) ================= */
/* footer: site links between the breadcrumb and "Explore subjects" */
.site-footer{grid-template-columns:minmax(0,1fr) auto auto}
.foot-links{display:flex;gap:18px;font-size:12px}
.foot-links a{padding:9px 0;color:var(--navy);text-decoration:none;transition:color 180ms ease}
.foot-links a:hover{color:var(--violet)}
.foot-links a:focus-visible{outline:2px solid var(--violet);outline-offset:4px;border-radius:2px}
.foot-links .wide{display:inline}
@media (max-width:899px){.foot-links .wide{display:none}}
@media (max-width:600px){.site-footer{grid-template-columns:minmax(0,1fr) auto auto}.foot-links{gap:12px}}
/* unit panel: mechanisms + unit page */
.mech-links{list-style:none;margin:0;padding:0;border-top:1px solid #f0edea}
.mech-links a{display:flex;align-items:baseline;gap:12px;padding:10px 2px;border-bottom:1px solid #f0edea;color:var(--navy);text-decoration:none;font-weight:500}
.mech-links a b{font-weight:500;white-space:nowrap}
.mech-links a span{color:var(--muted);font-weight:400;font-size:13px}
.mech-links a:hover,.mech-links a:hover span{color:var(--violet)}
.unit-open{margin:18px 0 0}
.unit-panel a:focus-visible{outline:2px solid var(--violet);outline-offset:3px}
.legal-note{margin:14px 0 0;color:var(--muted);font-size:12px;line-height:1.5}
.legal-note a,.view .muted a{color:var(--violet)}
.form-ok{margin:0;color:var(--violet);font-size:14px;line-height:1.55}
.form-hint{margin:0;color:var(--muted);font-size:14px;line-height:1.55}
.auth-alt{display:flex;flex-wrap:wrap;gap:4px 18px}
.link-sent{margin-top:24px;outline:none}
.link-sent .legal-note{font-size:13px}
.link-sent .linkish{padding:2px 0}
.link-sent .form-error:not(:empty){margin-top:10px}
.sr-status{position:absolute;width:1px;height:1px;margin:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
'''
# dark mode (fix list #20): hard-coded colours become var(--token, colour); tokens live in src/styles/theme.css
sys.path.insert(0, os.path.join(here, 'scripts'))
from themeify import themeify, unmapped
css = themeify(css)
for (p, c), n in unmapped.most_common(): print('home.css: no dark token for', p, c, 'x', n)
open(os.path.join(here, 'src/styles/home.css'), 'w', encoding='utf-8').write(css)

# ------------------------------------------------------------------ markup
body = rep(body, '''    <button id="restart" class="restart" type="button">''',
           '''    <nav class="foot-links" aria-label="Site information"><a href="/about/">About</a><a class="wide" href="/mechanisms/">Mechanisms</a><a class="wide" href="/privacy/">Privacy</a><a class="wide" href="/terms/">Terms</a><a class="wide" href="/contact/">Contact</a></nav>
    <button id="restart" class="restart" type="button">''')
# Feedback button in the nav: opens the site-wide panel (src/lib/feedback.js), fix list #10.
body = rep(body, '''<button id="nav-search" type="button" aria-haspopup="dialog" aria-controls="search-dialog" aria-expanded="false">Search</button>''',
         '''<button id="nav-search" type="button" aria-haspopup="dialog" aria-controls="search-dialog" aria-expanded="false">Search</button>
      <button id="nav-feedback" class="nav-fb" type="button" aria-haspopup="dialog" data-feedback><span class="nav-fb-t">Feedback</span><svg class="nav-fb-i" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3.5 4.5h13v9h-7l-4 3v-3h-2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg></button>''')

# Search panel: now finds sections and key terms too (fix list #13); a status line replaces the noisy live list.
body = rep(body, '''<label class="search-field">Search subjects, courses, units and concepts<input id="search-input" type="search" autocomplete="off" placeholder="Try stereoisomerism or Diels–Alder" /></label>
  <div id="search-results" class="search-results" aria-live="polite"></div>''',
           '''<label class="search-field">Search courses, units, sections and key terms<input id="search-input" type="search" autocomplete="off" spellcheck="false" placeholder="Try anti-periplanar or Diels–Alder" aria-describedby="search-status" /></label>
  <p id="search-status" class="sr-status" aria-live="polite"></p>
  <div id="search-results" class="search-results"></div>''')

# Light / dark switch at the end of the nav (src/lib/theme.js + styles/theme.css), fix list #20.
body = rep(body, '''<button id="nav-account" type="button">Account</button>''',
           '''<button id="nav-account" type="button">Account</button>
      <button type="button" class="theme-btn" data-theme-toggle aria-pressed="false" aria-label="Dark mode" title="Dark mode">''' + THEME_ICON + '''</button>''')

# Fuller nav (fix list #12): Home / Courses / Mechanisms / Account tabs with a pill on the current one, Search with an
# icon and a "/" hint, and a Menu button that folds the tabs into a dropdown below 900px (styles/nav.css, lib/nav.js).
# Same markup as src/components/MainNav.astro, except Home, Account and Search stay buttons wired by home.js.
NAV_ICONS = open(os.path.join(here, 'src/lib/nav-icons.js'), encoding='utf-8').read()
SEARCH_ICON = re.search(r"SEARCH_ICON = '(.*?)';", NAV_ICONS).group(1)
MENU_ICON = re.search(r"MENU_ICON = '(.*?)';", NAV_ICONS).group(1)
body = rep(body, '''<nav class="main-nav" aria-label="Main navigation">
      <button id="nav-home" class="current" type="button" aria-current="page">Home</button>
      <button id="nav-search" type="button" aria-haspopup="dialog" aria-controls="search-dialog" aria-expanded="false">Search</button>''',
           '''<nav class="main-nav" aria-label="Main navigation">
      <button type="button" class="nav-menu" aria-expanded="false" aria-controls="nav-tabs" aria-label="Menu">''' + MENU_ICON + '''</button>
      <div class="nav-tabs" id="nav-tabs">
        <button id="nav-home" class="current" type="button" aria-current="page">Home</button>
        <a href="/learn/">Courses</a>
        <a href="/mechanisms/">Mechanisms</a>
        <button id="nav-account" type="button">Account</button>
      </div>
      <button id="nav-search" class="nav-search" type="button" aria-haspopup="dialog" aria-controls="search-dialog" aria-expanded="false" aria-keyshortcuts="/">''' + SEARCH_ICON + '''<span class="nav-search-t">Search</span><kbd aria-hidden="true">/</kbd></button>''')
body = rep(body, '''</svg></button>
      <button id="nav-account" type="button">Account</button>
      <button type="button" class="theme-btn"''', '''</svg></button>
      <button type="button" class="theme-btn"''')

open(os.path.join(here, 'src/components/HomeBody.html'), 'w', encoding='utf-8').write(body.strip() + '\n')
print('ported: home.js', len(js), 'home.css', len(css), 'body', len(body))
