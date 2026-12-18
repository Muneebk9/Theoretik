/* =====================================================================
   Theoretik mechanism engine (shared by every mechanism page)
   ---------------------------------------------------------------------
   A mechanism is pure data (see data/*.js). The data lists atoms and a
   sequence of STATES. Each state gives 3D positions, bonds (with order),
   lone-pair counts, formal charges and the curved arrows drawn at that
   state. The engine interpolates between states, draws skeletal or 3D
   ball-and-stick views, places lone pairs/charges automatically, runs
   practice mode, the energy diagram and the step text.
   Canonical frame: x right, y up, z toward the viewer.
   ===================================================================== */
window.TheoretikMechanism=(function(){
'use strict';
var NAVY='#02183d', VIOLET='#6b509c', MUTED='#5f6774';

/* ---------------- geometry helpers, also used by data files ---------------- */
var Geo={
  add:function(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];},
  sub:function(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];},
  sc:function(a,s){return [a[0]*s,a[1]*s,a[2]*s];},
  dot:function(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];},
  cross:function(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];},
  len:function(a){return Math.hypot(a[0],a[1],a[2]);},
  norm:function(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];},
  lerp:function(a,b,u){return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u];},
  /* three positions on `atom`, each 109.5° from the bond back to `parent` (staggered) */
  tetra:function(parent,atom,len,phase){
    var G=Geo,d=G.norm(G.sub(atom,parent)),ref=Math.abs(d[0])>0.9?[0,1,0]:[1,0,0];
    var u=G.norm(G.cross(d,ref)),v=G.cross(d,u),K=Math.sqrt(8)/3,out=[];
    for(var i=0;i<3;i++){var th=(phase||0)+i*2*Math.PI/3;
      out.push(G.add(atom,G.sc(G.add(G.sc(d,1/3),G.add(G.sc(u,K*Math.cos(th)),G.sc(v,K*Math.sin(th)))),len)));}
    return out;
  },
  /* the two remaining tetrahedral directions on an atom bonded to n1 and n2 */
  sp3Pair:function(atom,n1,n2){
    var G=Geo,u1=G.norm(G.sub(n1,atom)),u2=G.norm(G.sub(n2,atom));
    var b=G.norm(G.sc(G.add(u1,u2),-1)),n=G.norm(G.cross(u1,u2)),be=54.75*Math.PI/180;
    return [G.norm(G.add(G.sc(b,Math.cos(be)),G.sc(n,Math.sin(be)))),G.norm(G.sub(G.sc(b,Math.cos(be)),G.sc(n,Math.sin(be))))];
  },
  /* cyclohexane chair: ring in the x–z plane, alternating up/down atoms, C–C = bond, C–C–C ≈ 111° */
  chair:function(center,bond,startDeg){
    var a=111*Math.PI/180,R=bond*Math.sqrt((2-2*Math.cos(a))/3),h=Math.sqrt(Math.max(0,bond*bond-R*R))/2,out=[];
    for(var i=0;i<6;i++){var th=((startDeg||0)+60*i)*Math.PI/180;
      out.push([center[0]+R*Math.cos(th),center[1]+(i%2?-h:h),center[2]-R*Math.sin(th)]);}
    return out;
  }
};

var ELEMENTS={
  C:{name:'Carbon',r:.221,grad:'mC',col:NAVY,halo:'gC',sw:'radial-gradient(circle at 38% 34%,#8a93a8,#3b4559 55%,#1b2335)'},
  H:{name:'Hydrogen',r:.156,grad:'mH',col:NAVY,halo:null,sw:'radial-gradient(circle at 38% 34%,#fff,#e4e3ec 60%,#b9b7c7)'},
  N:{name:'Nitrogen',r:.201,grad:'mN',col:'#2f56c6',halo:'gN',sw:'radial-gradient(circle at 38% 34%,#9db4ff,#3256c8 55%,#1a2f7a)'},
  O:{name:'Oxygen',r:.197,grad:'mO',col:'#c0392b',halo:'gO',sw:'radial-gradient(circle at 38% 34%,#ffb1a6,#d0382a 55%,#7a1a12)'},
  B:{name:'Boron',r:.249,grad:'mB',col:'#b0346b',halo:'gB',sw:'radial-gradient(circle at 38% 34%,#f5b3cd,#b0346b 55%,#5f1636)'},
  Br:{name:'Bromine',r:.240,grad:'mBr',col:'#a24a1c',halo:'gBr',sw:'radial-gradient(circle at 38% 34%,#e7a27a,#a24a1c 55%,#5e2a0e)'},
  Al:{name:'Aluminum',r:.368,grad:'mAl',col:'#7b5f6e',halo:'gAl',sw:'radial-gradient(circle at 38% 34%,#eadde4,#7b5f6e 55%,#3d2d36)'},
  Fe:{name:'Iron',r:.34,grad:'mFe',col:'#a35f00',halo:'gFe',sw:'radial-gradient(circle at 38% 34%,#f6cf94,#a35f00 55%,#553000)'},
  Mg:{name:'Magnesium',r:.346,grad:'mMg',col:'#3f7a12',halo:'gMg',sw:'radial-gradient(circle at 38% 34%,#c6ec9b,#3f7a12 55%,#1f4108)'},
  P:{name:'Phosphorus',r:.25,grad:'mP',col:'#b8510b',halo:'gP',sw:'radial-gradient(circle at 38% 34%,#ffc48f,#d9690f 55%,#7a3500)'},
  S:{name:'Sulfur',r:.232,grad:'mS',col:'#8a6d00',halo:'gS',sw:'radial-gradient(circle at 38% 34%,#f7e38a,#b38f00 55%,#5c4900)'},
  Hg:{name:'Mercury',r:.30,grad:'mHg',col:'#4f6d7a',halo:'gHg',sw:'radial-gradient(circle at 38% 34%,#e3ecf1,#7f97a3 55%,#34444c)'},
  I:{name:'Iodine',r:.257,grad:'mI',col:'#7b2d5b',halo:'gI',sw:'radial-gradient(circle at 38% 34%,#eab3d2,#8c3d6b 55%,#43122d)'},
  Li:{name:'Lithium',r:.32,grad:'mLi',col:'#8e3b8a',halo:'gLi',sw:'radial-gradient(circle at 38% 34%,#f1c6ee,#a8509f 55%,#4f1a4b)'},
  Na:{name:'Sodium',r:.40,grad:'mNa',col:'#13817f',halo:'gNa',sw:'radial-gradient(circle at 38% 34%,#c9f2ef,#3fa7a2 55%,#0b4f4d)'},
  Cr:{name:'Chromium',r:.30,grad:'mCr',col:'#55703a',halo:'gCr',sw:'radial-gradient(circle at 38% 34%,#d6e8c2,#6f8f4c 55%,#2c3d1b)'},
  Os:{name:'Osmium',r:.30,grad:'mOs',col:'#266696',halo:'gOs',sw:'radial-gradient(circle at 38% 34%,#bcd9ee,#3f7fae 55%,#173f5e)'},
  Cl:{name:'Chlorine',r:.227,grad:'mCl',col:'#2e8b57',halo:'gCl',sw:'radial-gradient(circle at 38% 34%,#a6e8c0,#2e8b57 55%,#14502e)'}
};

var DEFS='<defs>'+
 '<pattern id="hexgrid" width="34" height="58.9" patternUnits="userSpaceOnUse" patternTransform="translate(6 4)"><path d="M17 0 34 9.8V29.4L17 39.3 0 29.4V9.8Z M17 39.3V58.9" fill="none" stroke="#6b509c" stroke-opacity=".07" stroke-width="1"/></pattern>'+
 '<radialGradient id="gC"><stop offset="0" stop-color="#2a3d63" stop-opacity=".22"/><stop offset="1" stop-color="#2a3d63" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gN"><stop offset="0" stop-color="#2f56c6" stop-opacity=".28"/><stop offset="1" stop-color="#2f56c6" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gO"><stop offset="0" stop-color="#d0382a" stop-opacity=".24"/><stop offset="1" stop-color="#d0382a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gB"><stop offset="0" stop-color="#b0346b" stop-opacity=".26"/><stop offset="1" stop-color="#b0346b" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gBr"><stop offset="0" stop-color="#b5541f" stop-opacity=".28"/><stop offset="1" stop-color="#b5541f" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gAl"><stop offset="0" stop-color="#7b5f6e" stop-opacity=".26"/><stop offset="1" stop-color="#7b5f6e" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gP"><stop offset="0" stop-color="#b8510b" stop-opacity=".26"/><stop offset="1" stop-color="#b8510b" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gS"><stop offset="0" stop-color="#8a6d00" stop-opacity=".26"/><stop offset="1" stop-color="#8a6d00" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gFe"><stop offset="0" stop-color="#a35f00" stop-opacity=".26"/><stop offset="1" stop-color="#a35f00" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gMg"><stop offset="0" stop-color="#3f7a12" stop-opacity=".26"/><stop offset="1" stop-color="#3f7a12" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gHg"><stop offset="0" stop-color="#4f6d7a" stop-opacity=".26"/><stop offset="1" stop-color="#4f6d7a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gI"><stop offset="0" stop-color="#7b2d5b" stop-opacity=".26"/><stop offset="1" stop-color="#7b2d5b" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gLi"><stop offset="0" stop-color="#8e3b8a" stop-opacity=".26"/><stop offset="1" stop-color="#8e3b8a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gNa"><stop offset="0" stop-color="#13817f" stop-opacity=".26"/><stop offset="1" stop-color="#13817f" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gCr"><stop offset="0" stop-color="#55703a" stop-opacity=".26"/><stop offset="1" stop-color="#55703a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gOs"><stop offset="0" stop-color="#266696" stop-opacity=".26"/><stop offset="1" stop-color="#266696" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gCl"><stop offset="0" stop-color="#2e8b57" stop-opacity=".26"/><stop offset="1" stop-color="#2e8b57" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gV"><stop offset="0" stop-color="#6b509c" stop-opacity=".42"/><stop offset="1" stop-color="#6b509c" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="eDot"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#8f6fd0"/><stop offset="1" stop-color="#6b509c" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="lobeA" x1="0" x2="1"><stop offset="0" stop-color="#6b509c" stop-opacity=".05"/><stop offset="1" stop-color="#6b509c" stop-opacity=".32"/></linearGradient>'+
 '<radialGradient id="mC" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#8a93a8"/><stop offset=".55" stop-color="#3b4559"/><stop offset="1" stop-color="#1b2335"/></radialGradient>'+
 '<radialGradient id="mH" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e4e3ec"/><stop offset="1" stop-color="#b9b7c7"/></radialGradient>'+
 '<radialGradient id="mN" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#9db4ff"/><stop offset=".55" stop-color="#3256c8"/><stop offset="1" stop-color="#1a2f7a"/></radialGradient>'+
 '<radialGradient id="mO" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#ffb1a6"/><stop offset=".55" stop-color="#d0382a"/><stop offset="1" stop-color="#7a1a12"/></radialGradient>'+
 '<radialGradient id="mB" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#f5b3cd"/><stop offset=".55" stop-color="#b0346b"/><stop offset="1" stop-color="#5f1636"/></radialGradient>'+
 '<radialGradient id="mBr" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#e7a27a"/><stop offset=".55" stop-color="#a24a1c"/><stop offset="1" stop-color="#5e2a0e"/></radialGradient>'+
 '<radialGradient id="mAl" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#eadde4"/><stop offset=".55" stop-color="#7b5f6e"/><stop offset="1" stop-color="#3d2d36"/></radialGradient>'+
 '<radialGradient id="mP" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#ffc48f"/><stop offset=".55" stop-color="#d9690f"/><stop offset="1" stop-color="#7a3500"/></radialGradient>'+
 '<radialGradient id="mHg" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#e3ecf1"/><stop offset=".55" stop-color="#7f97a3"/><stop offset="1" stop-color="#34444c"/></radialGradient>'+
 '<radialGradient id="mI" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#eab3d2"/><stop offset=".55" stop-color="#8c3d6b"/><stop offset="1" stop-color="#43122d"/></radialGradient>'+
 '<radialGradient id="mLi" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#f1c6ee"/><stop offset=".55" stop-color="#a8509f"/><stop offset="1" stop-color="#4f1a4b"/></radialGradient>'+
 '<radialGradient id="mNa" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#c9f2ef"/><stop offset=".55" stop-color="#3fa7a2"/><stop offset="1" stop-color="#0b4f4d"/></radialGradient>'+
 '<radialGradient id="mCr" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#d6e8c2"/><stop offset=".55" stop-color="#6f8f4c"/><stop offset="1" stop-color="#2c3d1b"/></radialGradient>'+
 '<radialGradient id="mOs" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#bcd9ee"/><stop offset=".55" stop-color="#3f7fae"/><stop offset="1" stop-color="#173f5e"/></radialGradient>'+
 '<radialGradient id="mS" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#f7e38a"/><stop offset=".55" stop-color="#b38f00"/><stop offset="1" stop-color="#5c4900"/></radialGradient>'+
 '<radialGradient id="mFe" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#f6cf94"/><stop offset=".55" stop-color="#a35f00"/><stop offset="1" stop-color="#553000"/></radialGradient>'+
 '<radialGradient id="mMg" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#c6ec9b"/><stop offset=".55" stop-color="#3f7a12"/><stop offset="1" stop-color="#1f4108"/></radialGradient>'+
 '<radialGradient id="mCl" cx=".38" cy=".34" r=".7"><stop offset="0" stop-color="#a6e8c0"/><stop offset=".55" stop-color="#2e8b57"/><stop offset="1" stop-color="#14502e"/></radialGradient>'+
 '<linearGradient id="ef" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b509c" stop-opacity=".16"/><stop offset="1" stop-color="#6b509c" stop-opacity="0"/></linearGradient>'+
 '<marker id="eh" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 8 4 0 8z" fill="#6b509c"/></marker>'+
 '</defs>';

function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function ease(u){return u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;}
function f(n){return Math.round(n*10)/10;}
function op(v){return Math.round(clamp(v,0,1)*100)/100;}
function angDiff(a,b){var d=Math.abs(a-b)%(2*Math.PI);return d>Math.PI?2*Math.PI-d:d;}
function bkey(a,b){return a<b?a+'|'+b:b+'|'+a;}

function mount(M){
  var W=M.view.width||800,H=M.view.height||430,S=M.view.S,CX=M.view.cx,CY=M.view.cy,NAMEY=M.view.nameY||(H-30);
  var N=M.states.length, LAST=N-1;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var view={yaw:M.view.yaw,pitch:M.view.pitch}, k=1, mf=1;
  var t=0,target=0,playing=false,raf=0,lastTS=0,pauseUntil=0,curStep=-1;
  var opt={lp:true,pol:false,prac:false,model:false};
  var solved={}, sel=null;   /* practice: solved[state][arrowIndex]=true */
  var ids=Object.keys(M.atoms);
  var hasPol=M.states.some(function(s){return s.polarity&&s.polarity.length;});

  /* ---------- page skeleton ---------- */
  var root=document.getElementById(M.mountId||'app');
  root.innerHTML=
  '<header class="site-header"><div class="header-brand">'+(M.homeHref?'<a class="brand-btn" href="'+M.homeHref+'" aria-label="Theoretik home">':'')+'<svg class="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 2 L3 9 V23 L16 30" stroke="#011b41" stroke-width="1.8"/><path d="M16 2 L29 9 V23 L16 30" stroke="#6c4a9c" stroke-width="1.8"/></svg>'+(M.homeHref?'</a><span aria-hidden="true">THEORETIK</span>':'<span>THEORETIK</span>')+'</div>'+
  '<'+(M.homeHref?'nav aria-label="Breadcrumb"':'div')+' class="crumbs">'+M.meta.crumbs+'</'+(M.homeHref?'nav':'div')+'></header>'+
  '<main><div class="title-row"><h1><small>'+M.meta.kicker+'</small>'+M.meta.title+'</h1><p class="equation">'+M.meta.equation+'</p></div>'+
  '<div class="layout"><section class="card stage-card" aria-label="Mechanism animation"><div class="pills" id="pills"></div>'+
  '<div class="stage-top"><div class="seg" role="group" aria-label="Drawing style"><button type="button" id="vSkel" class="on" aria-pressed="true">Skeletal</button><button type="button" id="vModel" aria-pressed="false">3D model</button></div><span id="hint">Drag the molecule to rotate it</span><button class="linkbtn" id="resetView" type="button">Reset view</button></div>'+
  '<svg id="stage" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+M.meta.aria+'">'+DEFS+'<rect width="'+W+'" height="'+H+'" fill="url(#hexgrid)"/><g id="layer"></g></svg>'+
  '<div class="legend" id="legend" hidden></div><p id="feedback" aria-live="polite"></p>'+
  '<div class="controls"><button class="btn" id="prev" type="button" aria-label="Previous step"><svg viewBox="0 0 16 16"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
  '<button class="btn primary" id="play" type="button">Play</button><button class="btn" id="next" type="button" aria-label="Next step"><svg viewBox="0 0 16 16"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>'+
  '<input class="scrub" id="scrub" type="range" min="0" max="'+LAST+'" step="0.001" value="0" aria-label="Scrub through the mechanism"><button class="btn" id="restart" type="button">Restart</button></div></section>'+
  '<aside class="side"><div class="card panel" aria-live="polite"><div class="kicker" id="kicker"></div><h2 id="stepTitle"></h2><div id="stepBody"></div></div>'+
  '<div class="card toggles"><h3>Show</h3><label class="toggle"><span>Lone pairs</span><input type="checkbox" id="tLP" checked><span class="sw"></span></label>'+
  (hasPol?'<label class="toggle"><span>Bond polarity (δ+ / δ−)</span><input type="checkbox" id="tPol"><span class="sw"></span></label>':'')+
  '<label class="toggle"><span>Practice mode<small>Draw the curved arrows yourself</small></span><input type="checkbox" id="tPrac"><span class="sw"></span></label></div>'+
  '<div class="card energy"><div class="energy-head"><h3>Energy diagram</h3><button class="btn eplay" id="eplay" type="button" aria-label="Play the mechanism"><svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 1.5v9l8-4.5z" fill="currentColor"/></svg><span>Play</span></button></div>'+
  '<svg id="energy" viewBox="0 0 300 185" aria-label="Reaction energy diagram"></svg></div></aside></div></main>';
  var $=function(id){return document.getElementById(id);};
  var stage=$('stage'), layer=$('layer'), energy=$('energy'), scrub=$('scrub'), pills=$('pills'), fb=$('feedback');

  /* legend from the elements actually present */
  var els=[];ids.forEach(function(id){var e=M.atoms[id].el;if(els.indexOf(e)<0)els.push(e);});
  els.sort(function(a,b){var o=['C','H','N','O','F','Cl','Br','I'];return o.indexOf(a)-o.indexOf(b);});
  $('legend').innerHTML='<span class="ttl">Key</span>'+els.map(function(e){var E=ELEMENTS[e];return '<span class="k"><span class="sw" style="background:'+E.sw+'"></span>'+E.name+' ('+e+')</span>';}).join('')+'<span class="k"><span class="bnd"></span>Bond forming or breaking</span>';

  /* ---------- union of bonds across states ---------- */
  var BONDS={};
  M.states.forEach(function(s,si){(s.bonds||[]).forEach(function(b){var key=bkey(b[0],b[1]);
    if(!BONDS[key])BONDS[key]={a:b[0],b:b[1],ord:new Array(N).fill(0),flags:{}};
    BONDS[key].ord[si]=b[2]; if(b[3])for(var fl in b[3])BONDS[key].flags[fl]=b[3][fl];});});
  var BLIST=Object.keys(BONDS).map(function(k2){return BONDS[k2];});

  /* drawing style: every size is a fraction of the bond length S (ratios after the ACS 1996 document style) */
  var ST={line:.034,font:.27,dbl:.18,wedge:.14,hash:.17,margin:.07,stick:.12};
  [M.style,window.THEORETIK_STYLE].forEach(function(o){if(o)for(var key in o)ST[key]=o[key];});
  var FS=ST.font*S, LW=ST.line*S, QS=S/100;   /* base px; multiplied by k (small-screen boost) when drawn */
  /* per-state label override: state.labels = {id:'C'} (e.g. show the C of a linear N=C=N only while it is linear) */
  var CURLAB={}, CURRV={};   /* state.rvLabels = {id:'H3C'}: the right-to-left form of an overridden label */
  function lab(id){var A=M.atoms[id];return Object.prototype.hasOwnProperty.call(CURLAB,id)?CURLAB[id]:(A.label===undefined?A.el:A.label);}
  function labelW(id){var A=M.atoms[id],l=lab(id);if(!l)return 0;return (A.rv||l.length===1)?0.37*FS:0.62*FS;}
  function labelR(id){var w=labelW(id);return w?w+ST.margin*S:0;}
  /* distance from an atom centre to just outside what is drawn there, in direction a (final px) */
  function rimPx(id,a){if(opt.model)return ELEMENTS[M.atoms[id].el].r*S*(1+0.12*(curP[id]?curP[id].z:0))+0.05*S*k;
    var w=labelW(id);if(!w)return 0.26*FS*k;var c=Math.cos(a||0),sn=Math.sin(a||0);return (Math.hypot(w*c,0.38*FS*sn)+0.22*FS+0.035*S)*k;}
  var curP={};
  /* 3D model: terminal H at real bond lengths (Å / 1.54 Å C–C) */
  var REAL={C:1.09/1.54,O:0.96/1.54,N:1.01/1.54};
  function adjustH(F){ids.forEach(function(id){if(M.atoms[id].el!=='H')return;var bs=[];
    BLIST.forEach(function(b){if(b.a!==id&&b.b!==id)return;var o=order(b,F);if(o>0.03)bs.push([b.a===id?b.b:b.a,o]);});
    if(!bs.length)return;bs.sort(function(x,y){return y[1]-x[1];});var par=bs[0][0],L=REAL[M.atoms[par].el];if(!L)return;
    var w=clamp((bs[0][1]-0.6)/0.37,0,1)*(bs[1]?1-clamp(bs[1][1]/0.4,0,1):1);if(w<=0)return;
    var d=Geo.sub(F.P3[id],F.P3[par]),l=Geo.len(d)||1,tgt=Geo.add(F.P3[par],Geo.sc(d,L/l));
    F.P3[id]=Geo.lerp(F.P3[id],tgt,w);F.P[id]=proj(F.P3[id]);});}

  /* ---------- projection ---------- */
  function rot(p){
    var b=view.yaw*Math.PI/180,a=view.pitch*Math.PI/180;
    var x=p[0]*Math.cos(b)+p[2]*Math.sin(b), z=-p[0]*Math.sin(b)+p[2]*Math.cos(b), y=p[1];
    return [x,y*Math.cos(a)-z*Math.sin(a),y*Math.sin(a)+z*Math.cos(a)];
  }
  function proj(p){var r=rot(p);return {x:CX+S*r[0],y:CY-S*r[1],z:r[2]};}
  function frame(tt){
    var i=Math.min(LAST-1,Math.floor(tt)),u=clamp(tt-i,0,1),e=ease(u),A=M.states[i],B=M.states[i+1]||A;
    var P3={},P={},vis={};
    ids.forEach(function(id){P3[id]=Geo.lerp(A.pos[id],B.pos[id],e);P[id]=proj(P3[id]);
      var va=(A.hide&&A.hide.indexOf(id)>=0)?0:1, vb=(B.hide&&B.hide.indexOf(id)>=0)?0:1; vis[id]=va+(vb-va)*e;
      /* skelHide: hidden in the skeletal view only (e.g. an H that is drawn only while it moves) */
      if(!opt.model&&(A.skelHide||B.skelHide)){var sa=(A.skelHide&&A.skelHide.indexOf(id)>=0)?0:1, sb=(B.skelHide&&B.skelHide.indexOf(id)>=0)?0:1; vis[id]*=sa+(sb-sa)*e;}});
    return {i:i,u:u,e:e,A:A,B:B,P3:P3,P:P,vis:vis};
  }
  function order(b,F){return b.ord[F.i]+(b.ord[F.i+1]-b.ord[F.i])*F.e;}
  function changing(b,F){return b.ord[F.i]!==b.ord[F.i+1];}

  /* ---------- drawing primitives ---------- */
  function ang(a,b){return Math.atan2(b.y-a.y,b.x-a.x);}
  function off(p,a,d){return {x:p.x+Math.cos(a)*d,y:p.y+Math.sin(a)*d};}
  function chem(s,anchor,x,y,col,o){
    var out='<text x="'+f(x)+'" y="'+f(y)+'" text-anchor="'+anchor+'" dominant-baseline="central" font-size="'+f(FS*k)+'" font-weight="500" fill="'+(col||NAVY)+'" stroke="#f7f5fb" stroke-width="'+f(0.2*FS*k)+'" paint-order="stroke" stroke-linejoin="round" opacity="'+op(o)+'">';
    var parts=s.match(/\d+|\D+/g),sh=false;
    parts.forEach(function(p){if(/\d/.test(p)){out+='<tspan font-size="'+f(0.7*FS*k)+'" dy="'+f(0.24*FS*k)+'">'+p+'</tspan>';sh=true;}else{out+='<tspan'+(sh?' dy="'+f(-0.24*FS*k)+'"':'')+'>'+p+'</tspan>';sh=false;}});
    return out+'</text>';
  }
  function trimmed(a,b,ra,rb){var d=Math.hypot(b.x-a.x,b.y-a.y)||1,ux=(b.x-a.x)/d,uy=(b.y-a.y)/d;
    return {x1:a.x+ux*ra,y1:a.y+uy*ra,x2:b.x-ux*rb,y2:b.y-uy*rb,ux:ux,uy:uy,len:d-ra-rb};}
  function line(s,w,col,extra){return '<line x1="'+f(s.x1)+'" y1="'+f(s.y1)+'" x2="'+f(s.x2)+'" y2="'+f(s.y2)+'" stroke="'+(col||NAVY)+'" stroke-width="'+f((w||LW)*k)+'" stroke-linecap="round"'+(extra||'')+'/>';}
  function radDot(c,col,o){var r=Math.max(1.6,0.8*LW)*k*1.15;return '<circle cx="'+f(c.x)+'" cy="'+f(c.y)+'" r="'+f(r)+'" fill="'+col+'" opacity="'+op(o)+'"/>';}
  function lpDots(c,a,col,o){var sp=0.13*FS*k,r=Math.max(1.6,0.8*LW)*k,px=-Math.sin(a)*sp,py=Math.cos(a)*sp;
    return '<g opacity="'+op(o)+'"><circle cx="'+f(c.x+px)+'" cy="'+f(c.y+py)+'" r="'+f(r)+'" fill="'+col+'"/><circle cx="'+f(c.x-px)+'" cy="'+f(c.y-py)+'" r="'+f(r)+'" fill="'+col+'"/></g>';}
  var CR=0.22;   /* charge circle radius, fraction of FS */
  function chargeSVG(c,sign,o){var R=CR*FS*k,h=0.55*R,sw=f(Math.max(1.2,0.55*LW)*k);
    return '<g opacity="'+op(o)+'"><circle cx="'+f(c.x)+'" cy="'+f(c.y)+'" r="'+f(R)+'" fill="#fff" stroke="'+NAVY+'" stroke-width="'+sw+'"/><line x1="'+f(c.x-h)+'" y1="'+f(c.y)+'" x2="'+f(c.x+h)+'" y2="'+f(c.y)+'" stroke="'+NAVY+'" stroke-width="'+sw+'"/>'+
      (sign==='+'?'<line x1="'+f(c.x)+'" y1="'+f(c.y-h)+'" x2="'+f(c.x)+'" y2="'+f(c.y+h)+'" stroke="'+NAVY+'" stroke-width="'+sw+'"/>':'')+'</g>';}
  function deltaSVG(c,sign,o){return '<text x="'+f(c.x)+'" y="'+f(c.y)+'" text-anchor="middle" dominant-baseline="central" font-size="'+f(0.72*FS*k)+'" fill="'+VIOLET+'" opacity="'+op(o)+'">δ'+(sign==='+'?'+':'−')+'</text>';}

  /* free direction around an atom: maximise distance from occupied angles, with a bias */
  function freeAngle(occ,bias,biasW){
    var best=0,bs=-1e9;
    for(var a=-Math.PI;a<Math.PI;a+=Math.PI/36){var m=Math.PI;occ.forEach(function(o){m=Math.min(m,angDiff(a,o));});
      var sc=m+(bias===undefined?0:(biasW||0.25)*Math.cos(a-bias));if(sc>bs){bs=sc;best=a;}}
    return best;
  }

  /* ---------- lone pairs: counts from data, directions chosen on screen ---------- */
  function lonePairs(F){
    var res={}, A=F.A, B=F.B;
    ids.forEach(function(id){
      var na=(A.lp&&A.lp[id])||0, nb=(B.lp&&B.lp[id])||0, ra=(A.rad&&A.rad[id])||0, rb=(B.rad&&B.rad[id])||0; if(!na&&!nb&&!ra&&!rb) return;
      var p=F.P[id], occ=[], pref=[];
      BLIST.forEach(function(b){if(b.a!==id&&b.b!==id)return;var o=order(b,F);if(o<0.05)return;occ.push(ang(p,F.P[b.a===id?b.b:b.a]));});
      /* the reacting pair: the arrow source in A (leaving), or the partner of a breaking bond (arriving).
         Lone pairs ('lp') and single electrons of a radical ('rad', drawn as one dot) are handled the same way. */
      var pairs=[];
      function add(kind,n0,n1){var common=Math.min(n0,n1), extra=Math.abs(n0-n1), single=kind==='rad';
        if(n0>n1){var tgt=null;(A.arrows||[]).forEach(function(ar){if(ar.from===kind+':'+id)tgt=ar.to.split(':')[1];});
          for(var x=0;x<extra;x++)pairs.push({o:1-F.e,toward:x===0?tgt:null,react:true,single:single});}
        if(n1>n0){var src=null;BLIST.forEach(function(b){if((b.a===id||b.b===id)&&b.ord[F.i+1]<b.ord[F.i])src=b.a===id?b.b:b.a;});
          for(var y=0;y<extra;y++)pairs.push({o:F.e,toward:y===0?src:null,arrive:true,single:single});}
        /* an arrow that starts from these electrons at the current arrow state */
        var arrowT=null; (A.arrows||[]).forEach(function(ar){if(ar.from===kind+':'+id)arrowT=ar.to.split(':')[1];});
        for(var c=0;c<common;c++)pairs.push({o:1,toward:(c===0&&arrowT&&n0===n1)?arrowT:null,react:(c===0&&arrowT&&n0===n1),single:single});}
      add('rad',ra,rb); add('lp',na,nb);
      var placed=[];
      pairs.forEach(function(q){if(q.toward&&F.P[q.toward]){q.a=ang(p,F.P[q.toward]);
        /* if the partner sits on a bond line, nudge off it */
        occ.forEach(function(o){if(angDiff(q.a,o)<0.35)q.a=o+(q.a>=o?0.45:-0.45);});
        placed.push(q.a);}});
      /* lpAway: {atom: other} keeps this atom's idle pairs on the side away from `other` (e.g. an incoming nucleophile) */
      var AW=((F.e<0.5?A:B).lpAway||{})[id], awA=(AW&&F.P[AW])?ang(F.P[AW],p):undefined;
      pairs.forEach(function(q){if(q.a===undefined){q.a=freeAngle(occ.concat(placed),awA,1.0);placed.push(q.a);}});
      pairs.forEach(function(q){q.c=off(p,q.a,rimPx(id,q.a)+(q.single&&!opt.model&&!labelW(id)?0.22*FS*k:0));});   /* a lone electron on an unlabelled carbon sits clear of the vertex */
      res[id]={pairs:pairs,occ:occ.concat(placed)};
    });
    return res;
  }

  /* ---------- curved arrows ---------- */
  function endpoint(spec,F,LP,isHead,other){
    var kind=spec.split(':')[0],ref=spec.split(':')[1];
    if(kind==='lp'||kind==='rad'){var L=LP[ref],q=null,single=kind==='rad';if(L)L.pairs.forEach(function(p){if(p.react&&!!p.single===single&&!q)q=p;});
      if(!q&&L)L.pairs.forEach(function(p){if(!!p.single===single&&!q)q=p;}); if(!q)return {p:F.P[ref]}; return {p:off(F.P[ref],q.a,rimPx(ref,q.a)+0.3*FS*k),a:q.a};}
    if(kind==='bond'){var ab=ref.split('-'),a=F.P[ab[0]],b=F.P[ab[1]];return {p:{x:(a.x+b.x)/2,y:(a.y+b.y)/2},bond:[a,b]};}
    return {p:F.P[ref],atom:ref};
  }
  function arrowPath(ar,F,LP){
    var s=endpoint(ar.from,F,LP), e=endpoint(ar.to,F,LP);
    var P0=s.p, T=e.p, dx=T.x-P0.x, dy=T.y-P0.y, d=Math.hypot(dx,dy)||1, nx=-dy/d, ny=dx/d, side=ar.bend||1;
    if(s.bond){var bx=s.bond[1].x-s.bond[0].x,by=s.bond[1].y-s.bond[0].y,bl=Math.hypot(bx,by)||1,px=-by/bl,py=bx/bl;
      if((px*nx+py*ny)*side<0){px=-px;py=-py;} P0={x:P0.x+px*6*k,y:P0.y+py*6*k};}
    var h=Math.max(d*(ar.h||0.42),30*k)*side;
    var P1={x:P0.x+dx*0.22+nx*h,y:P0.y+dy*0.22+ny*h}, P2={x:T.x-dx*0.22+nx*h*0.9,y:T.y-dy*0.22+ny*h*0.9};
    var stop=e.atom?rimPx(e.atom,Math.atan2(P2.y-T.y,P2.x-T.x))+0.1*FS*k:0.12*FS*k, tx=T.x-P2.x, ty=T.y-P2.y, tl=Math.hypot(tx,ty)||1;
    var P3={x:T.x-tx/tl*stop,y:T.y-ty/tl*stop};
    return [P0,P1,P2,P3];
  }
  function bez(A,prog,title,fish){
    if(prog<=0.01)return '';
    var P2=A[2],P3=A[3],tx=P3.x-P2.x,ty=P3.y-P2.y,tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
    var aw=0.9*LW*k,E={x:P3.x-tx*3*aw,y:P3.y-ty*3*aw};
    var d='M'+f(A[0].x)+' '+f(A[0].y)+' C'+f(A[1].x)+' '+f(A[1].y)+' '+f(P2.x)+' '+f(P2.y)+' '+f(E.x)+' '+f(E.y);
    var out='<g class="arrow"><title>'+(title||'')+'</title><path d="'+d+'" pathLength="1" fill="none" stroke="'+VIOLET+'" stroke-width="'+f(aw)+'" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="'+f((1-prog)*1000)/1000+'"/>';
    if(prog>.9){var nx=-ty,ny=tx;
      if(fish){   /* fishhook: one barb only, for a single electron; the barb sits on the outside of the curve */
        var cx=(A[1].x+A[2].x)/2-P3.x,cy=(A[1].y+A[2].y)/2-P3.y,sd=(cx*nx+cy*ny)>0?1:-1;
        out+='<polygon opacity="'+op((prog-.9)/.1)+'" points="'+f(P3.x)+','+f(P3.y)+' '+f(P3.x-tx*5*aw+nx*sd*2.6*aw)+','+f(P3.y-ty*5*aw+ny*sd*2.6*aw)+' '+f(P3.x-tx*3.4*aw)+','+f(P3.y-ty*3.4*aw)+'" fill="'+VIOLET+'"/>';}
      else out+='<polygon opacity="'+op((prog-.9)/.1)+'" points="'+f(P3.x)+','+f(P3.y)+' '+f(P3.x-tx*4.8*aw+nx*2.2*aw)+','+f(P3.y-ty*4.8*aw+ny*2.2*aw)+' '+f(P3.x-tx*3.5*aw)+','+f(P3.y-ty*3.5*aw)+' '+f(P3.x-tx*4.8*aw-nx*2.2*aw)+','+f(P3.y-ty*4.8*aw-ny*2.2*aw)+'" fill="'+VIOLET+'"/>';}
    return out+'</g>';
  }
  function bpt(A,u){var v=1-u;return {x:v*v*v*A[0].x+3*v*v*u*A[1].x+3*v*u*u*A[2].x+u*u*u*A[3].x,y:v*v*v*A[0].y+3*v*v*u*A[1].y+3*v*u*u*A[2].y+u*u*u*A[3].y};}

  /* ---------- skeletal bonds ---------- */
  function bondSkel(b,F,o,hl){
    var A=F.P[b.a],B=F.P[b.b],s=trimmed(A,B,labelR(b.a)*k,labelR(b.b)*k),col=hl?VIOLET:NAVY,out='';
    if(s.len<=2)return '';
    var nx=-s.uy,ny=s.ux, lw=LW*k, g=ST.dbl*S, DOT=' stroke-dasharray="0.1 '+f(2.6*LW*k)+'"';
    function par(d,sh,w,extra){var dx=s.ux*sh,dy=s.uy*sh;   /* a line parallel to the bond, offset d, shortened sh at each end */
      return line({x1:s.x1+dx+nx*d,y1:s.y1+dy+ny*d,x2:s.x2-dx+nx*d,y2:s.y2-dy+ny*d},w||LW,col,extra);}
    if(o>=0.97){
      var n=Math.floor(o+0.03),fr=clamp(o-n,0,1),inner=b.flags.inner;
      if(inner){ /* ring double bond: one line on the ring bond, the second inside the ring, shortened (ACS style) */
        var ci=proj(inner),mx=(s.x1+s.x2)/2,my=(s.y1+s.y2)/2,side=((ci.x-mx)*nx+(ci.y-my)*ny)>=0?1:-1,sh=0.6*g;
        if(n>=3)return par(0,0)+par(g*side,sh)+par(-g*side,sh);   /* ring triple (benzyne): third line outside */
        if(n===2)return par(0,0)+par(g*side,sh)+(fr>0.03?par(-g*side,sh,LW,DOT+' opacity="'+op(clamp(fr*1.6,0,1))+'"'):'');
        if(fr>0.03)return par(0,0)+par(g*side,sh,LW,DOT+' opacity="'+op(clamp(fr*1.6,0,1))+'"');
      } else {   /* acyclic: double centred on the bond axis, triple = centre ± spacing */
        if(n>=3)return par(0,0)+par(g,0)+par(-g,0);
        if(n===2){out=par(-g/2,0)+par(g/2,0);if(fr>0.03)out+=par(g*1.5,0,LW,DOT+' opacity="'+op(fr)+'"');return out;}
        if(fr>0.03)return par(-g/2*fr,0)+par(g/2*fr*1.0+0.001,0,LW,DOT+' opacity="'+op(clamp(fr*1.6,0,1))+'"');
      }
      if(b.flags.stereo){var P3a=F.P3[b.a],P3b=F.P3[b.b],L=Geo.len(Geo.sub(P3b,P3a))||1,dz=(rot(P3b)[2]-rot(P3a)[2])/L;
        var wn=lw*0.5,ww=ST.wedge*S*k*0.5;   /* wedge: a point at the stereocentre, ACS bold width at the far end */
        if(dz>0.62)return '<polygon points="'+f(s.x1+nx*wn)+','+f(s.y1+ny*wn)+' '+f(s.x2+nx*ww)+','+f(s.y2+ny*ww)+' '+f(s.x2-nx*ww)+','+f(s.y2-ny*ww)+' '+f(s.x1-nx*wn)+','+f(s.y1-ny*wn)+'" fill="'+col+'" stroke="'+col+'" stroke-width="'+f(lw*0.35)+'" stroke-linejoin="round"/>';
        if(dz<-0.62){var cnt=Math.max(2,Math.floor(s.len/(ST.hash*S*0.8)));   /* never pack hashes tighter than ~0.14B, or a short dash reads as a wedge */
          for(var i=1;i<=cnt;i++){var u=cnt===1?1:(i-1)/(cnt-1)*0.92+0.08,w=wn+(ww-wn)*u,x=s.x1+(s.x2-s.x1)*u,y=s.y1+(s.y2-s.y1)*u;
            out+='<line x1="'+f(x+nx*w)+'" y1="'+f(y+ny*w)+'" x2="'+f(x-nx*w)+'" y2="'+f(y-ny*w)+'" stroke="'+col+'" stroke-width="'+f(lw*0.8)+'" stroke-linecap="butt"/>';}return out;}}
      return line(s,LW,col);
    }
    if(o<=0.03)return '';
    var solid=clamp((o-.8)/.17,0,1),dotted=(1-solid)*clamp((o-.03)/.12,0,1);
    if(dotted>0)out+=line(s,LW*1.1,col,DOT+' opacity="'+op(dotted)+'"');
    if(solid>0)out+=line(s,LW,col,' opacity="'+op(solid)+'"');
    return out;
  }
  function labelSkel(id,F,o){
    var A=M.atoms[id],l=lab(id),p=F.P[id],col=(ELEMENTS[A.el]||{}).col;
    if(!l)return '';
    if(!A.rv)return chem(l,'middle',p.x,p.y,col,o);
    var nb=A.attach&&F.P[A.attach];
    if(!nb)BLIST.forEach(function(b){if(!nb&&(b.a===id||b.b===id)&&order(b,F)>0.5)nb=F.P[b.a===id?b.b:b.a];});
    var dx=nb?p.x-nb.x:1,dy=nb?p.y-nb.y:0,d=Math.hypot(dx,dy)||1,LD=((F.e<0.5?F.A:F.B).labelDir||{})[id];
    if(LD==='left'||(LD!=='right'&&dx/d<-0.3))return chem(Object.prototype.hasOwnProperty.call(CURRV,id)?CURRV[id]:A.rv,'end',p.x+0.33*FS*k,p.y,col,o);
    return chem(l,'start',p.x-0.33*FS*k,p.y,col,o);
  }

  /* ---------- 3D ball-and-stick ---------- */
  function modelSVG(F,hlOK){
    var items=[];
    BLIST.forEach(function(b){var o=order(b,F);if(o<=0.03)return;var v=Math.min(F.vis[b.a],F.vis[b.b]);if(v<=0.02)return;
      items.push({z:(F.P[b.a].z+F.P[b.b].z)/2-0.01,b:b,o:o,v:v});});
    ids.forEach(function(id){if(F.vis[id]>0.02)items.push({z:F.P[id].z,a:id});});
    items.sort(function(x,y){return x.z-y.z;});
    var out='';
    items.forEach(function(it){
      if(it.b){var p=F.P[it.b.a],q=F.P[it.b.b],col=(hlOK&&changing(it.b,F))?VIOLET:'#7d8599',s={x1:p.x,y1:p.y,x2:q.x,y2:q.y},o=it.o,g='';
        var D=ST.stick*S/k, core=col===VIOLET?'#b8a6d6':'#c3c8d4';   /* line() multiplies by k */
        function stick(a2,b2,w,extra){return line({x1:a2.x,y1:a2.y,x2:b2.x,y2:b2.y},w,col,extra)+line({x1:a2.x,y1:a2.y,x2:b2.x,y2:b2.y},w*0.32,core,(extra||'')+' stroke-opacity=".75"');}
        if(o>=0.97&&Math.floor(o+0.03)>=2){var dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy)||1,n=Math.floor(o+0.03),sp=D*k*1.05,nx=-dy/l*sp,ny=dx/l*sp,w2=D*0.62;
          (n===3?[-1,0,1]:[-.55,.55]).forEach(function(m){g+=stick({x:p.x+nx*m,y:p.y+ny*m},{x:q.x+nx*m,y:q.y+ny*m},w2);});}
        else if(o>=0.97)g=stick(p,q,D);
        else{var solid=clamp((o-.8)/.17,0,1),dotted=(1-solid)*clamp((o-.03)/.12,0,1);
          if(dotted>0)g+=line(s,D*0.7,col,' stroke-dasharray="0.1 '+f(D*1.5*k)+'" opacity="'+op(dotted)+'"');
          if(solid>0)g+=stick(p,q,D,' opacity="'+op(solid)+'"');}
        out+='<g opacity="'+op(it.v)+'">'+g+'</g>';return;}
      var a=M.atoms[it.a],q2=F.P[it.a],E=ELEMENTS[a.el],R=E.r*S*(1+0.12*q2.z);
      out+='<circle cx="'+f(q2.x)+'" cy="'+f(q2.y)+'" r="'+f(R)+'" fill="url(#'+E.grad+')" stroke="rgba(2,24,61,.25)" stroke-width="0.8" opacity="'+op(F.vis[it.a])+'"/>';
      /* a condensed group (R, Cy) shown as one ball carries its name */
      if(a.ball)out+='<text x="'+f(q2.x)+'" y="'+f(q2.y)+'" text-anchor="middle" dominant-baseline="central" font-size="'+f(R*0.9)+'" font-weight="600" fill="#fff" opacity="'+op(F.vis[it.a])+'" aria-hidden="true">'+a.ball+'</text>';
    });
    return out;
  }

  /* crossfade helpers for per-state items */
  function fadeA(F){return clamp(1-2*F.u,0,1);} function fadeB(F){return clamp(2*F.u-1,0,1);}
  function eachFaded(F,key,fn){var a=F.A[key]||[],b=F.B[key]||[];
    if(F.A===F.B){a.forEach(function(x){fn(x,1);});return;}
    var same=JSON.stringify(a)===JSON.stringify(b);
    if(same){a.forEach(function(x){fn(x,1);});return;}
    a.forEach(function(x){fn(x,fadeA(F));});b.forEach(function(x){fn(x,fadeB(F));});}
  function stateIdx(){return clamp(Math.round(t),0,LAST);}
  function arrowStateSolved(si){var ar=M.states[si].arrows||[];if(!ar.length)return true;for(var i=0;i<ar.length;i++)if(!(solved[si]&&solved[si][i]))return false;return true;}

  /* ---------- render ---------- */
  function render(){
    var w=stage.clientWidth||W; k=clamp(620/w,1,1.55);
    var F=frame(t);CURLAB=(F.e<0.5?F.A:F.B).labels||{};CURRV=(F.e<0.5?F.A:F.B).rvLabels||{};if(opt.model)adjustH(F);curP=F.P;var P=F.P, out='', LP=lonePairs(F);
    var atState=Math.abs(t-Math.round(t))<0.002, si=stateIdx();
    var arrowsHidden=opt.prac&&!arrowStateSolved(F.i);
    var hlOK=!(opt.prac&&!arrowStateSolved(F.i)&&(F.A.arrows||[]).length);

    /* halos for labelled heteroatoms / labelled carbons */
    if(!opt.model)ids.forEach(function(id){var A=M.atoms[id],l=lab(id),E=ELEMENTS[A.el];
      if(!l||A.rv||!E.halo||A.el==='H'||A.skel===false)return;var R=(labelW(id)+0.45*FS)*k*(1+0.18*P[id].z);
      out+='<circle cx="'+f(P[id].x)+'" cy="'+f(P[id].y)+'" r="'+f(R)+'" fill="url(#'+E.halo+')" opacity="'+op(F.vis[id])+'"/>';});
    /* glow on the reacting centre */
    eachFaded(F,'glow',function(id,o){out+='<circle cx="'+f(P[id].x)+'" cy="'+f(P[id].y)+'" r="'+f(0.4*S*k)+'" fill="url(#gV)" opacity="'+op(o*0.9)+'"/>';});
    /* orbitals */
    eachFaded(F,'orbitals',function(ob,o){if(o<=0.01)return;var c=P[ob.at],g='';
      if(ob.type==='back'){var ub=ang(c,P[ob.away]),deg=ub*180/Math.PI,back=off(c,ub+Math.PI,40*QS*k*mf),front=off(c,ub,15*QS*k*mf);
        g='<ellipse cx="'+f(back.x)+'" cy="'+f(back.y)+'" rx="'+f(34*QS*k)+'" ry="'+f(19*QS*k)+'" transform="rotate('+f(deg)+' '+f(back.x)+' '+f(back.y)+')" fill="url(#lobeA)" stroke="'+VIOLET+'" stroke-opacity=".45" stroke-width="1.2"/>'+
          '<ellipse cx="'+f(front.x)+'" cy="'+f(front.y)+'" rx="'+f(11*QS*k)+'" ry="'+f(9*QS*k)+'" transform="rotate('+f(deg)+' '+f(front.x)+' '+f(front.y)+')" fill="#9aa6c2" fill-opacity=".22" stroke="#7d8aa8" stroke-opacity=".5" stroke-width="1"/>'+
          '<text x="'+f(back.x-4*k)+'" y="'+f(back.y-27*k)+'" text-anchor="middle" font-size="'+f(12.5*k)+'" fill="'+VIOLET+'">'+ob.label+'</text>';}
      if(ob.type==='p'){ /* each lobe = ellipsoid of revolution, projected orthographically (end-on -> circles) */
        var ra=rot(Geo.norm(ob.axis)),sIn=Math.hypot(ra[0],ra[1]),vz=ra[2],L=(ob.len||38)*QS*k*mf,A1=L*0.55,B1=L*0.32;
        var ua=sIn>1e-3?Math.atan2(-ra[1],ra[0]):-Math.PI/2,deg2=ua*180/Math.PI,rx=Math.sqrt(A1*A1*sIn*sIn+B1*B1*vz*vz);
        var lobes=[[1,vz],[-1,-vz]].sort(function(x,y){return x[1]-y[1];}); /* back lobe first */
        lobes.forEach(function(lb){var sgn=lb[0],m=off(c,ua+(sgn<0?Math.PI:0),A1*sIn);
          g+='<ellipse cx="'+f(m.x)+'" cy="'+f(m.y)+'" rx="'+f(rx)+'" ry="'+f(B1)+'" transform="rotate('+f(deg2)+' '+f(m.x)+' '+f(m.y)+')" fill="#6b509c" fill-opacity="'+(lb[1]>=0?.16:.08)+'" stroke="'+VIOLET+'" stroke-opacity="'+(lb[1]>=0?.55:.35)+'" stroke-width="1.2"'+(lb[1]<0&&sIn<0.5?' stroke-dasharray="3 3"':'')+'/>';});
        var la=ob.labelDeg!=null&&!opt.model&&Math.abs(view.yaw-M.view.yaw)<1&&Math.abs(view.pitch-M.view.pitch)<1?ob.labelDeg*Math.PI/180:ua,
            lt=off(c,la,Math.max(rx+A1*sIn,B1)+14*k);
        g+='<text x="'+f(lt.x+(ob.ldx||0)*k)+'" y="'+f(lt.y+(ob.ldy||0)*k)+'" text-anchor="middle" font-size="'+f(12.5*k)+'" fill="'+VIOLET+'">'+ob.label+'</text>';}
      out+='<g opacity="'+op(o)+'">'+g+'</g>';});
    /* brackets for a transition state */
    var br=(F.A.bracket?fadeA(F)+(F.A===F.B?1:0):0)+(F.B!==F.A&&F.B.bracket?fadeB(F):0); br=clamp(br,0,1);
    if(F.A.bracket&&F.B.bracket)br=1;
    if(br>0.01){var xs=[],ys=[];ids.forEach(function(id){if(F.vis[id]<.5||M.atoms[id].skel===false)return;xs.push(P[id].x);ys.push(P[id].y);});
      var pad=opt.model?1.6:1,x0=Math.min.apply(0,xs)-24*k*pad,x1=Math.max.apply(0,xs)+26*k*pad,y0=Math.min.apply(0,ys)-34*k*pad,y1=Math.max.apply(0,ys)+30*k*pad;
      out+='<g opacity="'+op(br)+'" fill="none" stroke="'+NAVY+'" stroke-width="1.6"><path d="M'+f(x0+9)+' '+f(y0)+'H'+f(x0)+'V'+f(y1)+'H'+f(x0+9)+'"/><path d="M'+f(x1-9)+' '+f(y0)+'H'+f(x1)+'V'+f(y1)+'H'+f(x1-9)+'"/></g><text x="'+f(x1+6)+'" y="'+f(y0+6)+'" font-size="20" fill="'+NAVY+'" opacity="'+op(br)+'">‡</text>';}

    /* molecule */
    if(opt.model){out+=modelSVG(F,hlOK);}
    else{
      BLIST.forEach(function(b){if(M.atoms[b.a].skel===false||M.atoms[b.b].skel===false)return;var v=Math.min(F.vis[b.a],F.vis[b.b]);if(v<=0.02)return;
        out+='<g opacity="'+op(v)+'">'+bondSkel(b,F,order(b,F),hlOK&&changing(b,F))+'</g>';});
      ids.forEach(function(id){if(M.atoms[id].skel===false||F.vis[id]<=0.02)return;out+=labelSkel(id,F,F.vis[id]);});
    }
    /* lone pairs */
    var lpHot=[];
    for(var id in LP){(function(id){if(F.vis[id]<=0.02)return;LP[id].pairs.forEach(function(q){
      var hl=q.react&&hlOK&&(F.A.arrows||[]).length&&!(F.A===F.B);
      var qc=(q.react&&hlOK&&(F.A.arrows||[]).length)?VIOLET:NAVY;
      if(q.single)out+=radDot(q.c,qc,q.o*F.vis[id]);   /* unpaired electrons are always drawn */
      else if(opt.lp)out+=lpDots(q.c,q.a,qc,q.o*F.vis[id]);
      if(q.o>0.5&&(opt.lp||opt.prac||q.single))lpHot.push({id:(q.single?'rad:':'lp:')+id,c:q.c});});})(id);}
    /* formal charges */
    function chargePos(id,biasDeg){var L=LP[id],occ=L?L.occ.slice():[];
      if(!L)BLIST.forEach(function(b){if((b.a===id||b.b===id)&&order(b,F)>0.05)occ.push(ang(P[id],P[b.a===id?b.b:b.a]));});
      var a=biasDeg!==undefined?freeAngle(occ,biasDeg*Math.PI/180,1.2):freeAngle(occ,-Math.PI/4,0.35),d=rimPx(id,a)+(CR*FS+0.06*FS)*k;return off(P[id],a,d);}
    function deltaPos(id){var L=LP[id],occ=L?L.occ.slice():[];BLIST.forEach(function(b){if((b.a===id||b.b===id)&&order(b,F)>0.05)occ.push(ang(P[id],P[b.a===id?b.b:b.a]));});
      var a=freeAngle(occ,-Math.PI/2,0.6),d=rimPx(id,a)+0.42*FS*k;return off(P[id],a,d);}
    eachFaded(F,'charges',function(c,o){out+=chargeSVG(chargePos(c[0],c[2]),c[1],o*F.vis[c[0]]);});
    eachFaded(F,'deltas',function(c,o){out+=deltaSVG(deltaPos(c[0]),c[1],o);});
    if(opt.pol)eachFaded(F,'polarity',function(c,o){out+=deltaSVG(deltaPos(c[0]),c[1],o);});
    /* stereodescriptor tags (default view only) */
    if(Math.abs(view.yaw-M.view.yaw)<1&&Math.abs(view.pitch-M.view.pitch)<1)eachFaded(F,'tags',function(g,o){if(o<=0.01)return;var c={x:P[g.at].x+g.dx*k,y:P[g.at].y+g.dy*k};
      out+='<g opacity="'+op(o)+'"><circle cx="'+f(c.x)+'" cy="'+f(c.y)+'" r="'+f(10.5*k)+'" fill="#fff" stroke="'+VIOLET+'" stroke-width="1.2"/><text x="'+f(c.x)+'" y="'+f(c.y)+'" text-anchor="middle" dominant-baseline="central" font-size="'+f(12.5*k)+'" font-style="italic" fill="'+VIOLET+'">'+g.text+'</text></g>';});
    /* species names */
    eachFaded(F,'names',function(n,o){if(o<=0.01)return;var x=n.x!==undefined?n.x:(n.at?P[n.at].x+(n.dx||0):CX+(n.dx||0));
      out+='<text x="'+f(x)+'" y="'+NAMEY+'" text-anchor="middle" font-size="'+f(13.5*k)+'" fill="'+MUTED+'" opacity="'+op(o)+'">'+n.text+'</text>';});

    /* curved arrows: drawn in at an arrow state, fade as the next state forms */
    var ars=F.A.arrows||[];
    if(ars.length){
      var into=F.i===si&&F.u<0.002;      /* sitting exactly on the arrow state */
      var fade=clamp(1-F.u/0.3,0,1);
      ars.forEach(function(ar,ai){
        var show=!opt.prac||(solved[F.i]&&solved[F.i][ai]);
        if(!show)return;
        var A=arrowPath(ar,F,LP);
        out+=bez(A,fade,ar.title,ar.fish);
        var fl=clamp(F.u/0.75,0,1);
        if(fl>0.001&&fl<0.999){var fo=Math.sin(fl*Math.PI),q=bpt(A,ease(fl)),q2=bpt(A,Math.max(0,ease(fl)-0.045));
          out+='<g opacity="'+op(fo)+'"><circle cx="'+f(q.x)+'" cy="'+f(q.y)+'" r="'+f(9*k)+'" fill="url(#eDot)"/>'+(ar.fish?'':'<circle cx="'+f(q2.x)+'" cy="'+f(q2.y)+'" r="'+f(9*k)+'" fill="url(#eDot)"/>')+'</g>';}
      });
    }
    /* arrows also draw IN while approaching an arrow state from the previous one */
    if(F.B.arrows&&F.B.arrows.length&&F.B!==F.A&&!opt.prac){
      F.B.arrows.forEach(function(ar,ai){var Fb=frame(F.i+1);if(opt.model)adjustH(Fb);var LPb=lonePairs(Fb);var A=arrowPath(ar,F,LPb);
        out+=bez(A,clamp((F.u-0.35-ai*0.12)/0.5,0,1),ar.title,ar.fish);});
    }

    /* practice hotspots */
    var practiceLive=opt.prac&&atState&&!playing&&(M.states[si].arrows||[]).length&&!arrowStateSolved(si);
    if(practiceLive){
      var hs=[];
      lpHot.forEach(function(h){hs.push([h.id,h.c,9]);});
      BLIST.forEach(function(b){if(order(b,F)<0.5)return;if(!opt.model&&(M.atoms[b.a].skel===false||M.atoms[b.b].skel===false))return;
        hs.push(['bond:'+b.a+'-'+b.b,{x:(P[b.a].x+P[b.b].x)/2,y:(P[b.a].y+P[b.b].y)/2},9]);});
      ids.forEach(function(id){if(F.vis[id]<0.5||(!opt.model&&M.atoms[id].skel===false))return;hs.push(['atom:'+id,P[id],(opt.model?ELEMENTS[M.atoms[id].el].r*S/k:labelW(id)?labelW(id)+3:0.3*FS)]);});
      hs.forEach(function(h){out+='<circle class="hot'+(sel===h[0]?' sel':'')+'" data-hot="'+h[0]+'" cx="'+f(h[1].x)+'" cy="'+f(h[1].y)+'" r="'+f(h[2]*k)+'"/>';});
    }
    layer.innerHTML=out;
    renderEnergy(); scrub.value=t; updateUI();
  }

  /* ---------- energy diagram (from data points) ---------- */
  var EP=M.energy.points, Emin=Math.min.apply(0,EP.map(function(p){return p.E;})), Emax=Math.max.apply(0,EP.map(function(p){return p.E;}));
  function Ex(tt){return 30+tt/LAST*254;}
  function Eval(tt){
    for(var i=0;i<EP.length-1;i++){var a=EP[i],b=EP[i+1];if(tt<=b.t||i===EP.length-2){var u=clamp((tt-a.t)/((b.t-a.t)||1),0,1);return a.E+(b.E-a.E)*(1-Math.cos(Math.PI*u))/2;}}
    return EP[EP.length-1].E;
  }
  function Ey(tt){return 142-(Eval(tt)-Emin)/((Emax-Emin)||1)*112;}
  var pts=[];for(var tt=0;tt<=LAST+1e-9;tt+=LAST/160)pts.push(f(Ex(tt))+','+f(Ey(tt)));
  var top=EP.reduce(function(a,b){return b.E>a.E?b:a;});
  /* labels get a white halo so they stay readable where they cross the curve; the first and last labels are
     anchored inward so they never run off the edge, and the note sits on the side away from the highest peak */
  var HALO=' stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"';
  var noteLeft=Ex(top.t)>157;
  function Elabel(p){
    var x=Ex(p.t),anchor='middle';
    if(p.t<=1e-9){x=Math.max(x-8,22);anchor='start';}
    else if(p.t>=LAST-1e-9){x=Math.min(x+8,296);anchor='end';}
    var y=p.below?Ey(p.t)+15:Ey(p.t)-8;
    if(p.below&&y>143&&y<159)y=159;   // would sit on the x-axis line: drop it just below the axis
    return '<text x="'+f(x)+'" y="'+f(y)+'" font-size="'+(p.small?9:10.5)+'" fill="'+(p.ts?NAVY:MUTED)+'" text-anchor="'+anchor+'"'+HALO+'>'+p.label+'</text>';
  }
  var Ebase='<path d="M30,150 L'+pts.join(' L')+' L284,150Z" fill="url(#ef)"/>'+
    '<line x1="18" y1="12" x2="18" y2="150" stroke="#cfcad6"/><line x1="18" y1="150" x2="292" y2="150" stroke="#cfcad6"/>'+
    '<text x="10" y="80" font-size="10" fill="#8a8f99" transform="rotate(-90 10 80)" text-anchor="middle">Free energy</text>'+
    '<text x="155" y="166" font-size="10" fill="#8a8f99" text-anchor="middle">Reaction coordinate</text>'+
    '<polyline points="'+pts.join(' ')+'" fill="none" stroke="'+NAVY+'" stroke-width="1.8"/>'+
    '<line x1="30" y1="'+f(Ey(0))+'" x2="'+f(Ex(top.t))+'" y2="'+f(Ey(0))+'" stroke="#cfcad6" stroke-dasharray="3 3"/>'+
    '<line x1="'+f(Ex(top.t)-0)+'" y1="'+f(Ey(0))+'" x2="'+f(Ex(top.t))+'" y2="'+f(Ey(top.t)+4)+'" stroke="'+VIOLET+'" stroke-width="1.2" stroke-dasharray="2 2" marker-end="url(#eh)" opacity=".8"/>'+
    '<text x="'+f(Ex(top.t)-5)+'" y="'+f((Ey(0)+Ey(top.t))/2+4)+'" font-size="11" text-anchor="end" fill="'+VIOLET+'"'+HALO+'><tspan font-style="italic">E</tspan><tspan font-size="8" dy="3">a</tspan></text>'+
    EP.filter(function(p){return p.label;}).map(Elabel).join('')+
    (M.energy.note?'<text x="'+(noteLeft?26:288)+'" y="22" font-size="10" fill="#5f6774" text-anchor="'+(noteLeft?'start':'end')+'">'+M.energy.note+'</text>':'')+
    '<text x="30" y="178" font-size="9.5" fill="#8a8f99">'+(M.energy.foot||'')+'</text>';
  function renderEnergy(){
    var x=Ex(t),trail=[];
    for(var tt=0;tt<t;tt+=LAST/160)trail.push(f(Ex(tt))+','+f(Ey(tt)));trail.push(f(x)+','+f(Ey(t)));
    var ticks='';for(var i=0;i<N;i++){ticks+='<circle cx="'+f(Ex(i))+'" cy="'+f(Ey(i))+'" r="3" fill="#fff" stroke="'+(t>=i-1e-6?VIOLET:'#b9b3c6')+'" stroke-width="1.4"/>';}
    energy.innerHTML=DEFS+Ebase+'<polyline points="'+trail.join(' ')+'" fill="none" stroke="'+VIOLET+'" stroke-width="3" stroke-linecap="round" opacity=".85"/>'+ticks+
      '<circle cx="'+f(x)+'" cy="'+f(Ey(t))+'" r="9" fill="url(#gV)"/><circle cx="'+f(x)+'" cy="'+f(Ey(t))+'" r="5.5" fill="'+VIOLET+'" stroke="#fff" stroke-width="2"/>';
  }

  /* ---------- steps / UI ---------- */
  M.steps.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.className='pill';b.innerHTML='<span class="n">'+(i+1)+'</span>'+s.t;b.addEventListener('click',function(){go(i);});pills.appendChild(b);});
  function updateUI(){
    var s=stateIdx();
    if(s!==curStep){curStep=s;
      $('kicker').textContent='Step '+(s+1)+' of '+N;
      $('stepTitle').textContent=M.steps[s].t;
      $('stepBody').innerHTML=M.steps[s].b+((M.states[s].arrows||[]).length&&!opt.prac?'<button type="button" class="trybtn" data-try>Try drawing the arrows yourself →</button>':'');
      Array.prototype.forEach.call(pills.children,function(p,i){p.classList.toggle('on',i===s);p.setAttribute('aria-current',i===s?'step':'false');});
    }
    var lbl=playing?'Pause':(t>=LAST-0.001?'Replay':'Play');
    $('play').textContent=lbl;var ep=$('eplay');ep.querySelector('span').textContent=lbl;
    ep.querySelector('path').setAttribute('d',playing?'M2.5 1.5h2.6v9H2.5zM6.9 1.5h2.6v9H6.9z':'M2.5 1.5v9l8-4.5z');
  }
  function say(s,bad){fb.innerHTML=s;fb.classList.toggle('bad',!!bad);}
  var PROMPT='Your turn: draw the curved arrow'+'s. Click where the electrons start, then where they go.';
  function blockedAt(v){ /* first unsolved arrow state at or before v */
    if(!opt.prac)return null;for(var s=0;s<=LAST;s++){if(s>=v-1e-6&&s>v)break;if(s<v-1e-6&&(M.states[s].arrows||[]).length&&!arrowStateSolved(s))return s;}return null;}

  function tick(ts){
    raf=0;var dt=lastTS?Math.min(.05,(ts-lastTS)/1000):0;lastTS=ts;
    if(playing&&ts<pauseUntil){raf=requestAnimationFrame(tick);return;}
    var dir=Math.sign(target-t);
    if(dir!==0){t+=dir*0.62*dt;if((dir>0&&t>=target)||(dir<0&&t<=target)){t=target;
      if(opt.prac){var sa=Math.round(t);if((M.states[sa].arrows||[]).length&&!arrowStateSolved(sa))say(PROMPT);else say('');}}}
    if(t===target&&playing){
      var s=Math.round(t);
      if(opt.prac&&(M.states[s].arrows||[]).length&&!arrowStateSolved(s)){playing=false;say(PROMPT);}
      else if(target<LAST){target+=1;pauseUntil=ts+(reduce?0:1100);}
      else playing=false;
    }
    render();
    if(t!==target||playing)raf=requestAnimationFrame(tick);else lastTS=0;
  }
  function animate(){if(reduce&&!playing){t=target;render();return;}if(!raf){lastTS=0;raf=requestAnimationFrame(tick);}}
  function go(i){i=clamp(i,0,LAST);var b=blockedAt(i);
    if(b!==null&&i>b){target=b;playing=false;animate();say('Draw the arrows for step '+(b+1)+' first, or switch off Practice mode to see them.',true);return;}
    playing=false;target=i;animate();}
  function togglePlay(){
    if(playing){playing=false;target=t;render();return;}
    if(t>=LAST-0.001)t=0;
    var s=Math.round(t);
    if(opt.prac&&Math.abs(t-s)<0.002&&(M.states[s].arrows||[]).length&&!arrowStateSolved(s)){say(PROMPT);return;}
    playing=true;target=Math.min(LAST,Math.floor(t+1e-6)+1);animate();
  }
  $('next').addEventListener('click',function(){go(Math.floor(t+1e-6)+1);});
  $('prev').addEventListener('click',function(){go(Math.ceil(t-1e-6)-1);});
  $('restart').addEventListener('click',function(){playing=false;t=0;target=0;say('');render();});
  $('play').addEventListener('click',togglePlay);$('eplay').addEventListener('click',togglePlay);
  energy.addEventListener('click',function(e){var r=energy.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*300;go(clamp((x-30)/254*LAST,0,LAST));});
  scrub.addEventListener('input',function(){playing=false;var v=parseFloat(scrub.value),b=blockedAt(v);
    if(b!==null&&v>b){v=b;say('Draw the arrows for step '+(b+1)+' first, or switch off Practice mode to see them.',true);}t=target=v;render();});
  document.addEventListener('keydown',function(e){if(e.target.tagName==='INPUT'&&e.target.type==='range')return;
    if(e.key==='ArrowRight'){go(Math.floor(t+1e-6)+1);e.preventDefault();}else if(e.key==='ArrowLeft'){go(Math.ceil(t-1e-6)-1);e.preventDefault();}});

  /* toggles */
  $('tLP').addEventListener('change',function(e){opt.lp=e.target.checked;render();});
  if(hasPol)$('tPol').addEventListener('change',function(e){opt.pol=e.target.checked;render();});
  function setPrac(on){opt.prac=on;solved={};sel=null;$('tPrac').checked=on;
    if(on){playing=false;var first=0;for(var s=0;s<=LAST;s++)if((M.states[s].arrows||[]).length){first=s;break;}
      if(!(M.states[stateIdx()].arrows||[]).length||Math.abs(t-stateIdx())>0.002){t=target=first;}say(PROMPT);}
    else say('');curStep=-1;render();}
  $('tPrac').addEventListener('change',function(e){setPrac(e.target.checked);});
  $('stepBody').addEventListener('click',function(e){if(!e.target.closest('[data-try]'))return;var s=stateIdx();t=target=s;setPrac(true);
    stage.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});});
  function setModel(m){opt.model=m;mf=m?1.4:1;$('legend').hidden=!m;
    $('vSkel').classList.toggle('on',!m);$('vModel').classList.toggle('on',m);$('vSkel').setAttribute('aria-pressed',!m);$('vModel').setAttribute('aria-pressed',m);render();}
  $('vSkel').addEventListener('click',function(){setModel(false);});$('vModel').addEventListener('click',function(){setModel(true);});
  $('resetView').addEventListener('click',function(){view.yaw=M.view.yaw;view.pitch=M.view.pitch;render();});

  /* practice: source → sink */
  function isElectrons(h){return h.indexOf('lp:')===0||h.indexOf('rad:')===0||h.indexOf('bond:')===0;}
  function sameBond(a,b){if(a.indexOf('bond:')!==0||b.indexOf('bond:')!==0)return a===b;var x=a.slice(5).split('-'),y=b.slice(5).split('-');return bkey(x[0],x[1])===bkey(y[0],y[1]);}
  function judge(src,dst){
    var s=stateIdx(),ars=M.states[s].arrows||[];
    for(var i=0;i<ars.length;i++){var ar=ars[i];
      var okFrom=sameBond(ar.from,src)||(ar.alsoFrom||[]).indexOf(src)>=0, okTo=sameBond(ar.to,dst)||(ar.alsoTo||[]).indexOf(dst)>=0;
      if(okFrom&&okTo){if(!solved[s])solved[s]={};solved[s][i]=true;return [ar.ok||'Correct.',0];}}
    var mk=(M.practice&&M.practice.mistakes)||{}, sm=mk[s]||{};
    function norm(h){if(h.indexOf('bond:')!==0)return h;var x=h.slice(5).split('-');return 'bond:'+(x[0]<x[1]?x[0]+'-'+x[1]:x[1]+'-'+x[0]);}
    var keys=[norm(src)+'>'+norm(dst),norm(src)+'>*','*>'+norm(dst)];
    for(var j=0;j<keys.length;j++){if(sm[keys[j]])return [sm[keys[j]],1];if(mk['*']&&mk['*'][keys[j]])return [mk['*'][keys[j]],1];}
    if(src.indexOf('bond:')===0)return ['That bond doesn’t break in this step. Look for the bond whose electrons move.',1];
    return ['Not quite. Start at the electrons that move, and end at the atom that receives them.',1];
  }
  stage.addEventListener('click',function(e){
    if(dragMoved)return;var h=e.target.getAttribute&&e.target.getAttribute('data-hot');if(!h)return;
    if(!sel){if(!isElectrons(h)){say('Arrows start at electrons: a lone pair, an unpaired electron or a bond, not at an atom.',true);return;}
      sel=h;say('Now click where those electrons go.');render();return;}
    var src=sel;sel=null;if(src===h){say('');render();return;}
    var r=judge(src,h),s=stateIdx(),n=(M.states[s].arrows||[]).length,done=0;for(var i=0;i<n;i++)if(solved[s]&&solved[s][i])done++;
    if(!r[1]&&done===n)say(r[0]+' '+(n>1?'All '+n+' arrows are right. ':'')+'Press Play or Next to see what happens.');
    else if(!r[1])say(r[0]+' '+(n-done)+' more to go.');
    else say(r[0],true);
    curStep=-1;render();
  });

  /* drag to rotate */
  var drag=null,dragMoved=false;
  stage.addEventListener('pointerdown',function(e){drag={x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,id:e.pointerId};dragMoved=false;});
  stage.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!dragMoved&&Math.hypot(dx,dy)<5)return;
    if(!dragMoved){dragMoved=true;stage.classList.add('dragging');try{stage.setPointerCapture(drag.id);}catch(_){}}
    view.yaw=drag.yaw+dx*0.5;view.pitch=clamp(drag.pitch-dy*0.5,-85,85);
    $('hint').textContent=opt.model?'Rotate to see the geometry from any angle':'Wedges and dashes update as you rotate';render();});
  function endDrag(){drag=null;stage.classList.remove('dragging');setTimeout(function(){dragMoved=false;},0);}
  stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
  window.addEventListener('resize',render);

  render();
  return {render:render,go:go,state:function(){return t;}};
}
return {Geo:Geo,mount:mount,ELEMENTS:ELEMENTS};
})();
