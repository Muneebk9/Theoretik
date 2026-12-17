/* Double elimination: 2,3-dibromopentane + 2 NaNH2 -> pent-2-yne + 2 NH3 + 2 NaBr
   Added Dec 17 (source check: Ch 9 section 02 teaches it, no player yet). Lesson example: 2,3-dibromopentane (from pent-2-ene + Br2).
   Chemistry notes
   - Two E2 reactions in a row. E2 #1: amide takes the H on C3 that is anti-periplanar to the Br on C2 (H wedge, Br dash on
     neighboring carbons) -> (Z)-3-bromopent-2-ene.
   - The H on C2 and the Br on C3 were also anti in the alkane, so in the vinyl bromide they are trans: lined up for E2 #2,
     which turns the C=C into C≡C. A vinyl halide eliminates more slowly, so a very strong base (NH2-) is needed.
   - Z check: on C2, CH3 > H; on C3, Br > CH2CH3; CH3 and Br are on the same side -> Z.
   - Na+ is a spectator and is not drawn. Terminal alkynes need a third equivalent + water workup (noted in the text).
   Geometry: chain flat in the page (zigzag). Each H/Br pair is exactly antiparallel (anti-periplanar) and splayed so the
   wedge and dash on one carbon don't project onto each other. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8, T=Math.PI/180;
function n(v){return G.norm(v);}
function d(deg,len){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,0];}
function on(o,v,len){return G.add(o,G.sc(n(v),len));}
var C1=[-1.3,-0.25,0], C2=[-0.433,0.25,0], C3=[0.433,-0.25,0], C4=[1.3,0.25,0], C5=[2.166,-0.25,0];
var uH2=n([0.45,0.55,0.7]), uBr2=n([-0.45,0.55,-0.7]), uH3=G.sc(uBr2,-1), uBr3=G.sc(uH2,-1);
/* amide: N with two H's, lone-pair side toward the H it will take */
function amide(N,dirToH){var u=n(dirToH),p=n(G.cross(u,[0,0,1]));
  return [G.add(N,G.sc(n(G.add(G.sc(u,-.34),G.sc(p,.94))),HL)),G.add(N,G.sc(n(G.add(G.sc(u,-.34),G.sc(p,-.94))),HL))];}
function nh3(N,Hin,a,b){var v=n(G.sub(Hin,N)),p=n(G.cross(v,[0,0,1]));   /* H already placed; two more, tipped back */
  return [G.add(N,G.sc(n(G.add(G.add(G.sc(v,-.33),G.sc(p,.9)),[0,0,-.3])),HL)),G.add(N,G.sc(n(G.add(G.add(G.sc(v,-.33),G.sc(p,-.9)),[0,0,-.3])),HL))];}
/* --- alkane --- */
var A={C1:C1,C2:C2,C3:C3,C4:C4,C5:C5,H2:on(C2,uH2,HL),Br2:on(C2,uBr2,1.25),H3:on(C3,uH3,HL),Br3:on(C3,uBr3,1.25)};
/* --- first amide: far, then on the C3–H axis --- */
var NaFar=on(A.H3,[1.0,-0.55,0.35],2.0), NaNear=on(A.H3,uH3,1.05);
/* --- TS 1: H3 and Br2 stretched along their shared axis; C2, C3 half flat --- */
var TS1={C1:C1,C2:C2,C3:C3,C4:C4,C5:C5,H2:on(C2,G.add(uH2,[0,0.25,-0.4]),HL),Br3:on(C3,G.add(uBr3,[0,-0.25,0.4]),1.25),
  H3:on(C3,uH3,1.1),Br2:on(C2,uBr2,1.75)};
var NaTS=on(TS1.H3,uH3,0.95);
/* --- vinyl bromide, flat in the page --- */
var V={C1:C1,C2:C2,C3:C3,C4:C4,C5:C5,H2:G.add(C2,d(90,HL)),Br3:G.add(C3,d(270,1.25)),Br2:[-2.2,1.3,0]};
var NaV=[3.0,-1.45,0], H3V=G.add(NaV,d(160,HL));
/* --- second amide comes in above H2 --- */
var NbFar=[1.7,1.9,0], NbNear=G.add(V.H2,d(40,1.0));
/* --- TS 2 --- */
var u23=n(G.sub(C3,C2));
var TS2={C1:G.lerp(C1,G.sub(C2,u23),0.5),C2:C2,C3:C3,C4:G.lerp(C4,G.add(C3,u23),0.5),H2:G.add(C2,d(90,1.1)),Br3:G.add(C3,d(270,1.7)),Br2:V.Br2};
TS2.C5=G.add(TS2.C4,G.sub(C5,C4));
var NbTS=G.add(TS2.H2,d(40,0.95));
/* --- alkyne: C1–C2≡C3–C4 in a straight line --- */
var P={C1:G.sub(C2,u23),C2:C2,C3:C3,C4:G.add(C3,u23)};P.C5=G.add(P.C4,d(40,1));
P.Br2=V.Br2; P.Br3=[0.15,-2.05,0];
var NbP=[0.35,2.0,0], H2P=G.add(NbP,d(-120,HL));

function st(o){var p={};for(var k in o)p[k]=o[k];
  G.tetra(p.C2,p.C1,.62,0.3).forEach(function(h,i){p['h1'+i]=h;});
  var q=G.sp3Pair(p.C4,p.C3,p.C5);p.h4a=G.add(p.C4,G.sc(q[0],.62));p.h4b=G.add(p.C4,G.sc(q[1],.62));
  G.tetra(p.C4,p.C5,.62,0.6).forEach(function(h,i){p['h5'+i]=h;});
  return p;}
function withNa(s,N,H3pos,Hin){var r={};for(var k in s)r[k]=s[k];r.Na=N;if(H3pos)r.H3=H3pos;
  var hh=Hin?nh3(N,r.H3,0,0):amide(N,G.sub(r.H3,N));r.ha1=hh[0];r.ha2=hh[1];return r;}
function withNb(s,N,H2pos,Hin,target){var r={};for(var k in s)r[k]=s[k];r.Nb=N;if(H2pos)r.H2=H2pos;
  var hh=Hin?nh3(N,r.H2,0,0):amide(N,G.sub(target||r.H2,N));r.hb1=hh[0];r.hb2=hh[1];return r;}
var S0=st(withNb(withNa(A,NaFar),NbFar,null,false,[0.55,1.0,0]));
var S1=st(withNb(withNa(A,NaNear),NbFar,null,false,[0.55,1.0,0]));
var S2=st(withNb(withNa(TS1,NaTS),NbFar,null,false,[0.55,1.0,0]));
var S3=st(withNb(withNa(V,NaV,H3V,true),NbFar));
var S4=st(withNb(withNa(V,NaV,H3V,true),NbNear));
var S5=st(withNb(withNa(TS2,NaV,H3V,true),NbTS));
var S6=st(withNb(withNa(P,NaV,H3V,true),NbP,H2P,true));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},
  H2:{el:'H'},H3:{el:'H'},Br2:{el:'Br'},Br3:{el:'Br'},Na:{el:'N'},Nb:{el:'N'},ha1:{el:'H'},ha2:{el:'H'},hb1:{el:'H'},hb2:{el:'H'}};
['h10','h11','h12','h4a','h4b','h50','h51','h52'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CC, C3H, NaH, C2Br, C2H, NbH, C3Br} */
  var b=[['C1','C2',1],['C2','C3',o.CC],['C3','C4',1],['C4','C5',1],
    ['C3','H3',o.C3H,{stereo:1}],['H3','Na',o.NaH],['C2','Br2',o.C2Br,{stereo:1}],
    ['C2','H2',o.C2H,{stereo:1}],['H2','Nb',o.NbH],['C3','Br3',o.C3Br,{stereo:1}],
    ['Na','ha1',1],['Na','ha2',1],['Nb','hb1',1],['Nb','hb2',1],
    ['C1','h10',1],['C1','h11',1],['C1','h12',1],['C4','h4a',1],['C4','h4b',1],['C5','h50',1],['C5','h51',1],['C5','h52',1]];
  return b;}
var B0={CC:1,C3H:1,NaH:0,C2Br:1,C2H:1,NbH:0,C3Br:1}, BT1={CC:1.5,C3H:.5,NaH:.5,C2Br:.5,C2H:1,NbH:0,C3Br:1},
    B3={CC:2,C3H:0,NaH:1,C2Br:0,C2H:1,NbH:0,C3Br:1}, BT2={CC:2.5,C3H:0,NaH:1,C2Br:0,C2H:.5,NbH:.5,C3Br:.5},
    B6={CC:3,C3H:0,NaH:1,C2Br:0,C2H:0,NbH:1,C3Br:0};
var NB=['Nb','hb1','hb2'];
var L=300, R=610;
function sub(t){return '<tspan font-size="70%" dy="3">'+t+'</tspan><tspan dy="-3"></tspan>';}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 9',title:'Making an alkyne: two E2 eliminations',
    equation:'2,3-dibromopentane &nbsp;<span class="cond">—2 NaNH<sub>2</sub>→</span>&nbsp; pent-2-yne + 2 NH<sub>3</sub> + 2 NaBr',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 9 Alkynes &nbsp;›&nbsp; <b>Double elimination mechanism</b>',
    aria:'Animated mechanism of a double elimination: amide removes an H anti to a Br in an E2 step to give a vinyl bromide, then a second amide removes the vinyl H trans to the remaining Br in a second E2 to give pent-2-yne'},
  view:{width:800,height:470,S:84,cx:330,cy:240,nameY:452,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:NB,lp:{Na:2,Br2:3,Br3:3},charges:[['Na','-']],polarity:[['C2','+'],['Br2','-']],
     names:[{text:'2,3-dibromopentane',x:L},{text:'amide (NaNH'+sub('2')+')',x:R}]},
    {pos:S1,bonds:bonds(B0),hide:NB,lp:{Na:2,Br2:3,Br3:3},charges:[['Na','-']],glow:['H3','Br2'],names:[{text:'E2 #1: H and Br anti',x:L}],
     arrows:[{from:'lp:Na',to:'atom:H3',bend:1,h:.45,title:'Arrow 1: amide takes the H on C3',ok:'Arrow 1 is right: NH₂⁻ is a very strong base.'},
             {from:'bond:C3-H3',to:'bond:C2-C3',bend:1,h:.5,title:'Arrow 2: the C–H electrons make a π bond',ok:'Arrow 2 is right: the C–H electrons become the new π bond.'},
             {from:'bond:Br2-C2',to:'atom:Br2',bend:1,h:.5,title:'Arrow 3: bromide leaves from C2',ok:'Arrow 3 is right: the Br anti to that H leaves, all in one step.'}]},
    {pos:S2,bonds:bonds(BT1),hide:NB,lp:{Na:2,Br2:3,Br3:3},deltas:[['Na','-'],['Br2','-']],bracket:true,glow:['C2','C3'],names:[{text:'transition state (not isolable)',x:L}]},
    {pos:S3,bonds:bonds(B3),hide:NB,lp:{Na:1,Br2:4,Br3:3},charges:[['Br2','-']],glow:['C2','C3'],
     names:[{text:'(<tspan font-style="italic">Z</tspan>)-3-bromopent-2-ene',x:L},{text:'NH'+sub('3')+' + Br<tspan font-size="70%" dy="-6">−</tspan>',x:R}]},
    {pos:S4,bonds:bonds(B3),lp:{Na:1,Nb:2,Br2:4,Br3:3},charges:[['Br2','-'],['Nb','-']],glow:['H2','Br3'],names:[{text:'E2 #2: H and Br trans',x:L},{text:'second NH'+sub('2')+'<tspan font-size="70%" dy="-6">−</tspan>',x:R}],
     arrows:[{from:'lp:Nb',to:'atom:H2',bend:1,h:.45,title:'Arrow 1: a second amide takes the vinyl H on C2',ok:'Arrow 1 is right: it takes the H trans to the Br.'},
             {from:'bond:C2-H2',to:'bond:C2-C3',bend:-1,h:.5,title:'Arrow 2: the C–H electrons make a second π bond',ok:'Arrow 2 is right: the C=C becomes a C≡C.'},
             {from:'bond:Br3-C3',to:'atom:Br3',bend:1,h:.5,title:'Arrow 3: bromide leaves from C3',ok:'Arrow 3 is right: the second bromide leaves.'}]},
    {pos:S5,bonds:bonds(BT2),lp:{Na:1,Nb:2,Br2:4,Br3:3},charges:[['Br2','-']],deltas:[['Nb','-'],['Br3','-']],glow:['C2','C3'],names:[{text:'transition state (not isolable)',x:L}]},
    {pos:S6,bonds:bonds(B6),lp:{Na:1,Nb:1,Br2:4,Br3:4},charges:[['Br2','-'],['Br3','-']],glow:['C2','C3'],
     names:[{text:'pent-2-yne',x:L},{text:'2 NH'+sub('3')+' + 2 Br<tspan font-size="70%" dy="-6">−</tspan>',x:R}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2,3-Dibromopentane</b>, a vicinal dibromide (you make it from pent-2-ene + Br<sub>2</sub>), and <b>sodium amide</b>. NH<sub>2</sub><sup>−</sup> is a very strong base (NH<sub>3</sub> p<i>K</i><sub>a</sub> ≈ 38).</p><p>To make a C≡C, the molecule has to lose <b>two</b> H–Br: two E2 reactions in a row.</p>'},
    {t:'E2 #1',b:'<p>The H on C3 (wedge) and the Br on C2 (dash) are <b>anti-periplanar</b>. <b>Arrow 1:</b> amide takes the H. <b>Arrow 2:</b> the C–H electrons make a π bond. <b>Arrow 3:</b> bromide leaves. One step.</p>'},
    {t:'Transition state',b:'<p>C–H and C–Br both half-broken along the same axis, and the π bond half-formed.</p>'},
    {t:'Vinyl bromide',b:'<p><b>(<i>Z</i>)-3-Bromopent-2-ene</b>. The other H and Br were also anti in the alkane, so now they sit <b>trans</b> on the C=C: lined up for a second E2.</p><p class="note">Z: on C2, CH<sub>3</sub> beats H; on C3, Br beats ethyl; CH<sub>3</sub> and Br are on the same side.</p>'},
    {t:'E2 #2',b:'<p>A second amide takes the vinyl H. Its C–H electrons become a second π bond, and the second bromide leaves.</p><p class="note">Vinyl halides eliminate more slowly, which is why you need a base as strong as NaNH<sub>2</sub>.</p>'},
    {t:'Transition state',b:'<p>The C=C is becoming C≡C, and C1 and C4 swing into a straight line with it (sp carbons are linear).</p>'},
    {t:'Products',b:'<p><b>Pent-2-yne</b> + 2 NH<sub>3</sub> + 2 Br<sup>−</sup> (as NaBr). A geminal dihalide (both Br on one carbon) gives the same alkyne the same way.</p><p class="note">Making a <b>terminal</b> alkyne? NaNH<sub>2</sub> also removes the terminal ≡C–H, so use 3 equivalents and add water at the end.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.7,ts:true,label:'TS₁ ‡'},{t:3,E:-.05,label:'vinyl bromide',small:true},{t:4,E:-.05},{t:5,E:.9,ts:true,label:'TS₂ ‡'},{t:6,E:-.25,label:'products',below:true}],
    note:'',foot:'The second E2, from the vinyl bromide, has the higher barrier.'},
  practice:{mistakes:{
    1:{'lp:Na>atom:C2':'Amide is used as a base here, not a nucleophile: it takes an H.',
       'lp:Na>atom:C3':'Amide is used as a base here, not a nucleophile: it takes an H.',
       'lp:Na>atom:H2':'That H is anti to the Br on C3, so it would work too (giving the other vinyl bromide). Here, take the H on C3, anti to the Br on C2.',
       'bond:C3-H3>atom:H3':'The C–H electrons stay behind and become the π bond; only the proton goes to the base.',
       'bond:Br2-C2>atom:C2':'The C–Br electrons leave with bromine.',
       'bond:Br3-C3>atom:Br3':'Not this Br: it isn’t anti to the H being removed. Use the Br on C2.'},
    4:{'lp:Nb>atom:C2':'Amide is a base here: it takes the vinyl H.',
       'lp:Nb>atom:C3':'Amide is a base here: it takes the vinyl H.',
       'bond:C2-H2>atom:Nb':'The C–H electrons form the second π bond; only the proton goes to the base.',
       'bond:C2-H2>atom:H2':'The C–H electrons stay behind and become the second π bond.',
       'bond:Br3-C3>atom:C3':'The C–Br electrons leave with bromine.'}}}
};
})();
