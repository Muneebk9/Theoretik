/* PBr3: (R)-pentan-2-ol + PBr3 -> (S)-2-bromopentane + HOPBr2
   Added Dec 17 (source check: Ch 12 section 05 teaches PBr3 with inversion, no player yet). Lesson example: (R)-pentan-2-ol.
   Chemistry notes
   - Step 1: an O lone pair attacks P and a bromide leaves P (substitution at phosphorus). The OH becomes R-O(H)+-PBr2,
     a good leaving group, and the acid-free reaction hands us Br- as the nucleophile.
   - Step 2: Br- attacks the carbinol carbon from the back (SN2), HOPBr2 leaves. No carbocation: no rearrangement, and the
     stereocenter inverts. Works for 1° and 2° alcohols, not 3°. Some books show the O-H proton removed before step 2;
     either way the leaving group is a good one. HOPBr2 can react with two more ROH (3 ROH : 1 PBr3).
   Stereocenter like sn2.js (umbrella twisted, see core()): CH3 up, propyl toward the viewer, H away, leaving group on +x. Priorities O > propyl > CH3 > H (R);
   product Br > propyl > CH3 > H with the three groups flipped (S). */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, T=Math.PI/180;
function sub(sx,phi,len){var p=phi*T;return [sx*len,K*Math.sin(p)*len,K*Math.cos(p)*len];}
function tbp(phi,len){var p=phi*T;return [0,Math.sin(p)*len,Math.cos(p)*len];}
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
var U=-30;                                   /* O -> P approach direction */
function lg(O,Pdist,BraOn){                  /* O, its H, and the P/Br group */
  var o={O:O,Ho:G.add(O,d(85,.82))}, P=G.add(O,d(U,Pdist));o.P=P;
  o.Brb=G.add(P,d(U+108,1.25,.35)); o.Brc=G.add(P,d(U-110,1.25,-.35));
  if(BraOn)o.Bra=G.add(P,d(U,1.25));
  return o;}
/* tw twists the CH3/propyl/H umbrella about the reaction axis (a whole-molecule rotation; no stereo change) so that, at
   this yaw, the propyl reads as a wedge and the H as a dash in every frame: +15 before, +5 at the TS, -5 after */
function core(sx,mode,tw){var s={C:[0,0,0]},f=mode==='tbp'?function(a){return tbp(a+tw,1);}:function(a){return sub(sx,a+tw,1);};
  s.Me=f(90);s.Pr=f(330);s.H=f(210);return s;}
function mix(a,b){var o={};for(var k in a)o[k]=a[k];for(var k2 in b)o[k2]=b[k2];return o;}
var O0=[1,0,0];
var KF=[
  mix(core(-1/3,0,15),lg(O0,2.6,true)),
  mix(core(-1/3,0,15),lg(O0,1.85,true)),
  mix(core(-1/3,0,15),mix(lg(O0,1.15),{Bra:[-1.9,-2.25,0]})),
  mix(core(-1/3,0,15),mix(lg(O0,1.15),{Bra:[-2.55,.35,0]})),
  mix(core(0,'tbp',5),mix(lg([1.45,0,0],1.15),{Bra:[-1.75,0,0]})),
  mix(core(1/3,0,-5),mix(lg([2.6,0,0],1.15),{Bra:[-1.25,0,0]}))
];
/* explicit hydrogens for the 3D model; the propyl chain runs away from the reaction axis */
var k0=G.tetra(KF[0].C,KF[0].Pr,1,0.3),P2I=0,best=-1;
k0.forEach(function(p,i){var q=p[1]*p[1]+p[2]*p[2];if(q>best){best=q;P2I=i;}});
KF.forEach(function(s){
  G.tetra(s.C,s.Me,.62,0.5).forEach(function(p,i){s['m'+i]=p;});
  var a=G.tetra(s.C,s.Pr,1,0.3); s.Pr2=a[P2I];
  a.filter(function(_,i){return i!==P2I;}).forEach(function(p,i){s['p'+i]=G.add(s.Pr,G.sc(G.norm(G.sub(p,s.Pr)),.62));});
  var b=G.tetra(s.Pr,s.Pr2,1,0.9),bi=0,bb=-1;b.forEach(function(p,i){var q=G.len(G.sub(p,s.C));if(q>bb){bb=q;bi=i;}});
  s.Pr3=b[bi];
  b.filter(function(_,i){return i!==bi;}).forEach(function(p,i){s['q'+i]=G.add(s.Pr2,G.sc(G.norm(G.sub(p,s.Pr2)),.62));});
  G.tetra(s.Pr2,s.Pr3,.62,0.4).forEach(function(p,i){s['r'+i]=p;});
});
function bonds(o){
  var b=[['C','O',o.CO],['Ho','O',1],['O','P',o.OP],['Bra','P',o.PBr],['Brb','P',1],['Brc','P',1],['Bra','C',o.CBr],
    ['C','Me',1,{stereo:1}],['C','Pr',1,{stereo:1}],['C','H',1,{stereo:1}],['Pr','Pr2',1],['Pr2','Pr3',1]];
  ['m0','m1','m2'].forEach(function(h){b.push(['Me',h,1]);});['p0','p1'].forEach(function(h){b.push(['Pr',h,1]);});
  ['q0','q1'].forEach(function(h){b.push(['Pr2',h,1]);});['r0','r1','r2'].forEach(function(h){b.push(['Pr3',h,1]);});
  return b;
}
var B0={CO:1,OP:0,PBr:1,CBr:0}, B2={CO:1,OP:1,PBr:0,CBr:0}, BT={CO:.5,OP:1,PBr:0,CBr:.5}, B5={CO:0,OP:1,PBr:0,CBr:1};
var atoms={C:{el:'C',label:'C'},O:{el:'O'},Ho:{el:'H'},P:{el:'P'},Bra:{el:'Br'},Brb:{el:'Br'},Brc:{el:'Br'},
  Me:{el:'C',label:'CH3',rv:'H3C',attach:'C'},Pr:{el:'C',label:'CH2CH2CH3',rv:'H3CH2CH2C',attach:'C'},H:{el:'H'},
  Pr2:{el:'C',skel:false},Pr3:{el:'C',skel:false}};
['m0','m1','m2','p0','p1','q0','q1','r0','r1','r2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
var R=[{at:'C',dx:36,dy:36,text:'R'}], S=[{at:'C',dx:46,dy:-40,text:'S'}];
var LP0={O:2,P:1,Bra:3,Brb:3,Brc:3}, LP2={O:1,P:1,Bra:4,Brb:3,Brc:3}, LPT={O:2,P:1,Bra:3,Brb:3,Brc:3};
var NM0=[{text:'(<tspan font-style="italic">R</tspan>)-pentan-2-ol',x:250},{text:'PBr<tspan font-size="70%" dy="3">3</tspan>',x:600}];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Alcohol + PBr<sub>3</sub>',
    equation:'(<i>R</i>)-pentan-2-ol + PBr<sub>3</sub> &nbsp;<span class="cond">→</span>&nbsp; (<i>S</i>)-2-bromopentane + HOPBr<sub>2</sub>',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols and Phenols &nbsp;›&nbsp; <b>PBr<sub>3</sub> mechanism</b>',
    aria:'Animated mechanism of (R)-pentan-2-ol with PBr3: the oxygen attacks phosphorus and a bromide leaves, then bromide attacks the carbon from the back in an SN2 step to give (S)-2-bromopentane with inversion'},
  view:{width:800,height:440,S:86,cx:330,cy:165,nameY:420,yaw:-25,pitch:0},
  atoms:atoms,
  states:[
    {pos:KF[0],bonds:bonds(B0),lp:LP0,lpAway:{P:'O'},polarity:[['P','+'],['Bra','-']],tags:R,names:NM0},
    {pos:KF[1],bonds:bonds(B0),lp:LP0,lpAway:{P:'O'},polarity:[['P','+'],['Bra','-']],tags:R,glow:['O','P'],
     names:[{text:'1. O attacks phosphorus',x:250}],
     arrows:[{from:'lp:O',to:'atom:P',bend:-1,h:.5,title:'Arrow 1: an O lone pair attacks phosphorus',ok:'Arrow 1 is right: the alcohol oxygen is the nucleophile and P is the electrophile.'},
             {from:'bond:Bra-P',to:'atom:Bra',bend:-1,h:.5,title:'Arrow 2: a P–Br bond breaks and bromide leaves',ok:'Arrow 2 is right: bromide leaves phosphorus, opposite the incoming oxygen.'}]},
    {pos:KF[2],bonds:bonds(B2),lp:LP2,charges:[['O','+',90],['Bra','-']],polarity:[['C','+']],tags:R,
     names:[{text:'OH turned into a good leaving group',x:300},{text:'bromide',x:110}]},
    {pos:KF[3],bonds:bonds(B2),lp:LP2,charges:[['O','+',90],['Bra','-']],polarity:[['C','+']],tags:R,glow:['C'],
     names:[{text:'2. S<tspan font-size="70%" dy="3">N</tspan><tspan dy="-3">2: bromide attacks from the back</tspan>',x:330}],
     arrows:[{from:'lp:Bra',to:'atom:C',bend:-1,h:.25,title:'Arrow 1: bromide attacks the carbon from the back',ok:'Arrow 1 is right: backside attack, opposite the C–O bond.'},
             {from:'bond:C-O',to:'atom:O',bend:-1,h:.5,title:'Arrow 2: the C–O bond breaks and HOPBr₂ leaves',ok:'Arrow 2 is right: the oxygen takes the C–O electrons and HOPBr₂ leaves as a neutral molecule.'}]},
    {pos:KF[4],bonds:bonds(BT),lp:LPT,deltas:[['Bra','-'],['O','+']],bracket:true,glow:['C'],names:[{text:'transition state (not isolable)',x:330}]},
    {pos:KF[5],labelDir:{Pr:'left'},bonds:bonds(B5),lp:LPT,tags:S,glow:['C','Bra'],
     names:[{text:'(<tspan font-style="italic">S</tspan>)-2-bromopentane',x:250},{text:'HOPBr<tspan font-size="70%" dy="3">2</tspan>',x:610}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>(<i>R</i>)-Pentan-2-ol</b>, a 2° alcohol, and <b>phosphorus tribromide</b>. OH<sup>−</sup> is a terrible leaving group, so PBr<sub>3</sub> first turns the OH into a better one.</p><p>The three bromines pull electron density off phosphorus, so P is the <b>electrophile</b> (δ+).</p><p class="note">Phosphorus also has a lone pair, but it isn’t the one that reacts here.</p>'},
    {t:'1. O attacks P',b:'<p><b>Arrow 1:</b> an oxygen lone pair attacks phosphorus. <b>Arrow 2:</b> at the same time a P–Br bond breaks and bromide leaves.</p><p class="note">This is a substitution at phosphorus, so bromide leaves from the side opposite the incoming oxygen.</p>'},
    {t:'Good leaving group',b:'<p>The oxygen now has three bonds and a positive charge. The leaving group would be <b>HOPBr<sub>2</sub></b>, a weak base and a good leaving group. The C–O carbon is still untouched, so it is still (<i>R</i>).</p><p>Step 1 also made the nucleophile we need: <b>Br<sup>−</sup></b>.</p><p class="note">Some books remove the O–H proton at this point. Either way, the leaving group is a good one.</p>'},
    {t:'2. S<sub>N</sub>2',b:'<p><b>Arrow 1:</b> bromide attacks the carbon from the <b>back</b>, opposite the C–O bond. <b>Arrow 2:</b> the C–O bond breaks and HOPBr<sub>2</sub> leaves, in the same step.</p><p class="note">No carbocation forms, so there are no rearrangements.</p>'},
    {t:'Transition state',b:'<p>C–Br half-made, C–O half-broken, and the other three groups (CH<sub>3</sub>, propyl, H) lie flat. They are about to flip like an umbrella.</p>'},
    {t:'Products: inversion',b:'<p><b>(<i>S</i>)-2-Bromopentane</b>: the OH was swapped for Br with <b>inversion</b>, the wedge-to-dash flip you see in the lesson.</p><p>HOPBr<sub>2</sub> still has two P–Br bonds, so it can convert two more alcohols. Overall, one PBr<sub>3</sub> handles up to three ROH.</p><p class="note">Works for 1° and 2° alcohols. 3° alcohols are too crowded for the back-side attack: use HBr instead (S<sub>N</sub>1).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.45,ts:true},{t:2,E:.2,label:'intermediate',small:true},{t:3,E:.2},{t:4,E:.85,ts:true,label:'TS ‡'},{t:5,E:-.35,label:'products',below:true}],
    note:'',foot:'Step 2, the S<sub>N</sub>2 step, is the slow one.'},
  practice:{mistakes:{
    1:{'lp:O>atom:Bra':'Attack phosphorus, not bromine. P is the δ+ atom.',
       'lp:O>bond:Bra-P':'Close, but aim at phosphorus itself: the new bond forms O–P.',
       'lp:P>*':'Phosphorus’s lone pair stays put. Here P is the electrophile, and the alcohol oxygen is the nucleophile.',
       'bond:Bra-P>atom:P':'The P–Br electrons leave with bromine, not toward phosphorus.',
       'bond:C-O>atom:O':'Not yet: the leaving group would be OH⁻, which is terrible. First turn the OH into a good leaving group.',
       'bond:Ho-O>atom:O':'The O–H bond stays in this step. The oxygen uses a lone pair to attack phosphorus.'},
    3:{'lp:Bra>atom:P':'Attacking phosphorus again just undoes step 1. Attack the carbon from the back.',
       'lp:Bra>atom:O':'Bromide attacks carbon, not oxygen.',
       'lp:Bra>atom:Ho':'Some books remove this proton, but it isn’t needed: HOPBr₂ is already a good leaving group. Attack the carbon.',
       'bond:C-O>atom:C':'The C–O electrons go with oxygen: HOPBr₂ leaves.'}}}
};
})();
