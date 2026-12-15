/* Claisen condensation: 2 ethyl acetate, 1. NaOEt 2. H3O+ -> ethyl acetoacetate (ethyl 3-oxobutanoate) + ethanol
   Chemistry notes
   - Step 1: ethoxide removes an α-H of one ester -> ester enolate (drawn with O−, C=C). Only a little forms.
   - Step 2: the enolate's α-carbon attacks the C=O of a second ester -> tetrahedral alkoxide.
   - Step 3: the O− re-forms C=O and ethoxide leaves (nucleophilic acyl substitution): the β-keto ester.
   - Step 4 (driving force): ethoxide removes the very acidic H between the two C=O groups (pKa ~11) -> a stabilized
     enolate. This is why a full equivalent of base is needed and why the ester needs two α-H's.
   - Step 5 (workup, H3O+): protonate the enolate carbon -> neutral β-keto ester.
   - The base matches the ester (NaOEt with ethyl esters) so transesterification changes nothing.
   - Ethyl acetate is the textbook example; the lesson's ethyl propanoate works the same way. Na+ is a spectator. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function T(o,d){return G.add(o,d);}
/* ester A: A2 (α carbon) with A1(=Oa)–Oe–E1–E2 zigzag to the right, all at A2's depth */
function esterA(A2){var z=[0,0,A2[2]||0],A1=T(A2,[0.87,0.5,0]),Oe=T(A1,[0.87,-0.5,0]),E1=T(Oe,[0.87,0.5,0]);
  return {A2:A2,A1:A1,Oa:T(A1,[0,1,0]),Oe:Oe,E1:E1,E2:T(E1,[0.87,-0.5,0])};}
/* ester B in place: B1 with B2 (left-down), Ob (up) and the OEt (right-down, ethyl zigzag) */
var B1=[-0.87,0.5,0], B2=[-1.73,0,0];
function oet(O,d1,d2){var F1=P(O,d1,1);return {Oeb:O,F1:F1,F2:P(F1,d2,1)};}
var eB={B1:B1,B2:B2,Ob:[-0.87,1.5,0]};
var BACKO=G.add(B1,n([-0.5,0.55,-0.67]));
function st(){var p={};for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.B1,p.B2,.62,0.3).forEach(function(q,i){p['hb'+i]=q;});
  [['F1','Oeb','F2','hf','hg'],['E1','Oe','E2','he','hh'],['W1','Ow','W2','hw','hv']].forEach(function(t){
    var s=G.sp3Pair(p[t[0]],p[t[1]],p[t[2]]);p[t[3]+'a']=G.add(p[t[0]],G.sc(s[0],.62));p[t[3]+'b']=G.add(p[t[0]],G.sc(s[1],.62));
    G.tetra(p[t[0]],p[t[2]],.62,0.3).forEach(function(q,i){p[t[4]+i]=q;});});
  return p;}
function etoh(Ow,d1,d2){var W1=P(Ow,d1,1);return {Ow:Ow,W1:W1,W2:P(W1,d2,1)};}
/* S0, S1: ester A to the right; ethoxide below its CH3 */
var A0=[3.0,0.8,0], eA0=esterA(A0), mh=G.tetra(eA0.A1,A0,HL,0.5).sort(function(a,b){return a[1]-b[1];});
var Hx0=mh[0], hyz=[mh[1],mh[2]].sort(function(a,b){return b[2]-a[2];});
var Ow0=T(Hx0,[0,-1.45,0]), Ow1=T(Hx0,[0,-1.15,0]);
var S0=st(eB,oet([0,0,0],330,30),eA0,{Hx:Hx0,Hy:hyz[0],Hz:hyz[1]},etoh(Ow0,340,30));
var S1=st(eB,oet([0,0,0],330,30),eA0,{Hx:Hx0,Hy:hyz[0],Hz:hyz[1]},etoh(Ow1,340,30));
/* S2: enolate lines up in front of the second ester's C=O; ethanol parks lower right */
var FR2=n([0.85,0.3,0.45]), A2e=G.add(B1,G.sc(FR2,1.8)), eA2=esterA(A2e);
var Owp=[4.6,-1.5,0], ethanol=Object.assign(etoh(Owp,30,330),{Hx:P(Owp,150,HL)});
var S2=st(eB,oet([0,0,0],330,30),eA2,{Hy:P(A2e,150,HL),Hz:P(A2e,270,HL)},ethanol);
S2.Hy[2]=S2.Hz[2]=A2e[2];
/* S3: tetrahedral alkoxide: A2 wedge (upper right), Ob dash (upper left) */
var A2t=G.add(B1,G.sc(FR2,1.0)), eA3=esterA(A2t), q3=G.sp3Pair(A2t,B1,eA3.A1).sort(function(a,b){return b[1]-a[1];});
var S3=st(eB,{Ob:BACKO},oet([0,0,0],330,30),eA3,{Hy:G.add(A2t,G.sc(q3[0],HL)),Hz:G.add(A2t,G.sc(q3[1],HL))},ethanol);
/* S4: β-keto ester; ethoxide comes back under the C–H between the two C=O */
var A2p=[0,0,0], eAp=esterA(A2p), qp=G.sp3Pair(A2p,B1,eAp.A1).sort(function(a,b){return b[2]-a[2];});
var Hy4=G.add(A2p,G.sc(qp[0],HL)), Hz4=G.add(A2p,G.sc(qp[1],HL));
var Oe4=T([Hy4[0],Hy4[1],0],[0.35,-1.25,0]);
var S4=st(eB,eAp,{Hy:Hy4,Hz:Hz4},oet(Oe4,30,330),ethanol);
/* S5: stabilized enolate (C=C to the ketone, O− on its O); H3O+ comes in from the front */
var Hz5=P(A2p,270,HL), dW=n([0.15,-0.55,0.82]), Hw5=G.add(A2p,G.sc(dW,1.25)), Oh5=G.add(Hw5,G.sc(dW,HL));
function spread(Hw,Oh){var best=null,bs=-1e9;for(var a=0;a<6.28;a+=0.05){var hs=G.tetra(Hw,Oh,HL,a);var m=Math.min(hs[0][1],hs[1][1])+0.5*Math.hypot(hs[0][0]-hs[1][0],hs[0][1]-hs[1][1]);if(m>bs){bs=m;best=hs;}}return best;}
var hs5=spread(Hw5,Oh5);
var OebE=[1.6,-1.95,0], ethanol2=Object.assign(oet(OebE,20,340),{Hy:P(OebE,160,HL)});
var S5=st(eB,eAp,{Hz:Hz5},ethanol2,{Hw:Hw5,Oh:Oh5,Hw1:hs5[0],Hw2:hs5[1]},ethanol);
/* S6: β-keto ester + water */
var Hw6=G.add(A2p,G.sc(qp[0],HL)), Oh6=[-1.0,-1.6,0];
var S6=st(eB,eAp,{Hz:Hz4,Hw:Hw6},ethanol2,{Oh:Oh6,Hw1:P(Oh6,20,HL),Hw2:P(Oh6,150,HL)},ethanol);
/* the H3O+ waits out of sight (below the frame) until the workup */
var Ohp=[-1.0,-3.6,0], park={Oh:Ohp,Hw:P(Ohp,60,HL),Hw1:P(Ohp,180,HL),Hw2:P(Ohp,300,HL)};
[S0,S1,S2,S3,S4].forEach(function(s){Object.assign(s,park);});

var atoms={B1:{el:'C',label:''},B2:{el:'C',label:''},Ob:{el:'O'},Oeb:{el:'O'},F1:{el:'C',label:''},F2:{el:'C',label:''},
  A1:{el:'C',label:''},A2:{el:'C',label:''},Oa:{el:'O'},Oe:{el:'O'},E1:{el:'C',label:''},E2:{el:'C',label:''},
  Hx:{el:'H'},Hy:{el:'H'},Hz:{el:'H',skel:false},Ow:{el:'O'},W1:{el:'C',label:''},W2:{el:'C',label:''},Oh:{el:'O'},Hw:{el:'H'},Hw1:{el:'H'},Hw2:{el:'H'}};
['hb0','hb1','hb2','hfa','hfb','hg0','hg1','hg2','hea','heb','hh0','hh1','hh2','hwa','hwb','hv0','hv1','hv2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {A1Oa, A1A2, A2Hx, OwHx, A2B1, B1Ob, B1Oeb, A2Hy, OebHy, A2Hw, OhHw} */
  var b=[['B1','B2',1],['B1','Ob',o.B1Ob,{stereo:1}],['B1','Oeb',o.B1Oeb],['F1','Oeb',1],['F1','F2',1],
    ['A1','A2',o.A1A2],['A1','Oa',o.A1Oa],['A1','Oe',1],['E1','Oe',1],['E1','E2',1],
    ['A2','Hx',o.A2Hx],['Hx','Ow',o.OwHx],['A2','B1',o.A2B1,{stereo:1}],['A2','Hy',o.A2Hy,{stereo:1}],['Hy','Oeb',o.OebHy],['A2','Hz',1],
    ['A2','Hw',o.A2Hw,{stereo:1}],['Hw','Oh',o.OhHw],['Hw1','Oh',1],['Hw2','Oh',1],['Ow','W1',1],['W1','W2',1],
    ['B2','hb0',1],['B2','hb1',1],['B2','hb2',1],['F1','hfa',1],['F1','hfb',1],['F2','hg0',1],['F2','hg1',1],['F2','hg2',1],
    ['E1','hea',1],['E1','heb',1],['E2','hh0',1],['E2','hh1',1],['E2','hh2',1],['W1','hwa',1],['W1','hwb',1],['W2','hv0',1],['W2','hv1',1],['W2','hv2',1]];
  return b;}
var B0={A1Oa:2,A1A2:1,A2Hx:1,OwHx:0,A2B1:0,B1Ob:2,B1Oeb:1,A2Hy:1,OebHy:0,A2Hw:0,OhHw:1},
    B2=Object.assign({},B0,{A1Oa:1,A1A2:2,A2Hx:0,OwHx:1}), B3=Object.assign({},B2,{A1Oa:2,A1A2:1,A2B1:1,B1Ob:1}),
    B4=Object.assign({},B3,{B1Ob:2,B1Oeb:0}), B5=Object.assign({},B4,{A2Hy:0,OebHy:1,A2B1:2,B1Ob:1}), B6=Object.assign({},B5,{A2B1:1,B1Ob:2,A2Hw:1,OhHw:0});
var HIDE=['Oh','Hw','Hw1','Hw2'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Claisen condensation',
    equation:'2 ethyl acetate &nbsp;<span class="cond">—1. NaOEt 2. H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; ethyl acetoacetate + EtOH',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Claisen condensation mechanism</b>',aria:'Animated mechanism of the Claisen condensation of ethyl acetate with sodium ethoxide: enolate formation, attack on a second ester, loss of ethoxide, deprotonation of the beta-keto ester, and acid workup'},
  view:{width:800,height:430,S:80,cx:200,cy:232,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:HIDE,lp:{Ob:2,Oeb:2,Oa:2,Oe:2,Ow:3},charges:[['Ow','-']],names:[{text:'ethyl acetate',x:150},{text:'ethyl acetate',x:560},{text:chem('EtO^−'),x:400}]},
    {pos:S1,bonds:bonds(B0),hide:HIDE,lp:{Ob:2,Oeb:2,Oa:2,Oe:2,Ow:3},charges:[['Ow','-']],glow:['Hx'],names:[{text:'1. make the enolate',x:150}],
     arrows:[{from:'lp:Ow',to:'atom:Hx',bend:-1,h:.5,title:'Arrow 1: ethoxide takes an α-H',ok:'Arrow 1 is right: the H next to the ester C=O is weakly acidic.'},
             {from:'bond:A2-Hx',to:'bond:A1-A2',bend:-1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right.'},
             {from:'bond:A1-Oa',to:'atom:Oa',bend:1,h:.55,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: this is the ester enolate. Only a little forms, but it reacts.'}]},
    {pos:S2,bonds:bonds(B2),hide:HIDE,lp:{Ob:2,Oeb:2,Oa:3,Oe:2,Ow:2},charges:[['Oa','-']],polarity:[['B1','+'],['Ob','-']],glow:['A2','B1'],names:[{text:'2. the enolate attacks a second ester',x:220},{text:'EtOH',x:470}],
     arrows:[{from:'lp:Oa',to:'bond:A1-Oa',bend:-1,h:.5,title:'Arrow 1: the O⁻ lone pair re-forms C=O',ok:'Arrow 1 is right.'},
             {from:'bond:A1-A2',to:'atom:B1',bend:1,h:.5,title:'Arrow 2: the C=C π electrons attack the other ester’s C=O carbon',ok:'Arrow 2 is right: the α-carbon is the nucleophile.'},
             {from:'bond:B1-Ob',to:'atom:Ob',bend:1,h:.55,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: a tetrahedral alkoxide forms.'}]},
    {pos:S3,bonds:bonds(B3),hide:HIDE,lp:{Ob:3,Oeb:2,Oa:2,Oe:2,Ow:2},charges:[['Ob','-']],glow:['Ob'],names:[{text:'3. ethoxide leaves',x:150},{text:'EtOH',x:470}],
     arrows:[{from:'lp:Ob',to:'bond:B1-Ob',bend:-1,h:.5,title:'Arrow 1: the O⁻ lone pair re-forms C=O',ok:'Arrow 1 is right.'},
             {from:'bond:B1-Oeb',to:'atom:Oeb',bend:-1,h:.55,title:'Arrow 2: ethoxide leaves',ok:'Arrow 2 is right: addition, then elimination, like any acid derivative.'}]},
    {pos:S4,bonds:bonds(B4),hide:HIDE,lp:{Ob:2,Oeb:3,Oa:2,Oe:2,Ow:2},charges:[['Oeb','-']],glow:['Hy'],names:[{text:'β-keto ester: 4. deprotonate',x:200},{text:'EtOH',x:470}],
     arrows:[{from:'lp:Oeb',to:'atom:Hy',bend:1,h:.5,title:'Arrow 1: ethoxide takes the H between the two C=O groups',ok:'Arrow 1 is right: that H is far more acidic (pKa ≈ 11) than ethanol (pKa ≈ 16).'},
             {from:'bond:A2-Hy',to:'bond:A2-B1',bend:1,h:.5,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right.'},
             {from:'bond:B1-Ob',to:'atom:Ob',bend:-1,h:.55,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: a very stable enolate, shared by both C=O groups.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Ob:3,Oeb:2,Oa:2,Oe:2,Ow:2,Oh:1},charges:[['Ob','-'],['Oh','+']],glow:['A2'],names:[{text:'stabilized enolate: 5. acid workup',x:220},{text:'2 EtOH',x:470}],
     arrows:[{from:'lp:Ob',to:'bond:B1-Ob',bend:-1,h:.5,title:'Arrow 1: the O⁻ lone pair re-forms C=O',ok:'Arrow 1 is right.'},
             {from:'bond:A2-B1',to:'atom:Hw',bend:1,h:.5,title:'Arrow 2: the C=C π electrons take a proton from H₃O⁺',ok:'Arrow 2 is right: the α-carbon is protonated.'},
             {from:'bond:Hw-Oh',to:'atom:Oh',bend:1,h:.55,title:'Arrow 3: the H–O electrons stay on water',ok:'Arrow 3 is right.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Ob:2,Oeb:2,Oa:2,Oe:2,Ow:2,Oh:2},glow:['A2'],names:[{text:'ethyl acetoacetate',x:200},{text:'2 EtOH',x:470},{text:chem('H_2O'),x:110}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Two molecules of <b>ethyl acetate</b> and sodium ethoxide (Na<sup>+</sup> is a spectator). One ester will be the nucleophile, the other the electrophile.</p><p>The base matches the ester’s OEt, so swapping OEt for OEt changes nothing.</p>'},
    {t:'1. Make the enolate',b:'<p><b>Arrow 1:</b> ethoxide takes an α-H. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O electrons go onto oxygen.</p><p>Only a small amount of enolate forms (ethanol and the ester’s α-H are similar in acidity), but it is enough.</p>'},
    {t:'2. The enolate attacks',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> re-forms C=O. <b>Arrow 2:</b> the α-carbon attacks the C=O carbon of a second ester. <b>Arrow 3:</b> that C=O’s π electrons go onto oxygen.</p>'},
    {t:'3. Ethoxide leaves',b:'<p>Tetrahedral alkoxide. <b>Arrow 1:</b> the O<sup>−</sup> re-forms C=O. <b>Arrow 2:</b> ethoxide leaves.</p><p>Like an aldol, but an ester has a leaving group, so the C=O comes back: a <b>β-keto ester</b>.</p>'},
    {t:'4. Deprotonate (driving force)',b:'<p>The H between the two C=O groups is quite acidic (pKa ≈ 11). <b>Arrow 1:</b> ethoxide takes it. <b>Arrows 2 and 3:</b> the electrons spread onto oxygen.</p><p class="note">This downhill step pulls the whole equilibrium forward. It’s why the Claisen needs a full equivalent of base, and an ester with two α-H’s.</p>'},
    {t:'5. Acid workup',b:'<p>In a separate step, H<sub>3</sub>O<sup>+</sup> is added. <b>Arrow 1:</b> the O<sup>−</sup> re-forms C=O. <b>Arrow 2:</b> the C=C takes a proton. <b>Arrow 3:</b> the H–O electrons stay on water.</p>'},
    {t:'Product',b:'<p><b>Ethyl acetoacetate</b> (ethyl 3-oxobutanoate), a <b>β-keto ester</b>. The new C–C bond joins the α-carbon of one ester to the carbonyl carbon of the other, which lost its OEt.</p><p>Same steps for the lesson’s ethyl propanoate (it just carries an extra CH<sub>3</sub>).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.45,ts:true},{t:2,E:.35},{t:2.5,E:.75,ts:true,label:'TS ‡'},{t:3,E:.5},{t:3.5,E:.68,ts:true},{t:4,E:.3},{t:4.5,E:.38,ts:true},{t:5,E:-.3,label:'enolate',small:true},{t:5.5,E:-.15,ts:true},{t:6,E:-.4,label:'product',below:true}],
    note:'',foot:'Deprotonating the β-keto ester (step 4) drives it forward.'},
  practice:{mistakes:{
    1:{'lp:Ow>atom:B1':'Ethoxide would just swap OEt for OEt there. Make the enolate: take an α-H.',
       'lp:Ow>atom:A1':'Ethoxide would just swap OEt for OEt there. Make the enolate: take an α-H.',
       'bond:A2-Hx>atom:Hx':'The C–H electrons stay behind and make the C=C; only the proton moves.'},
    2:{'bond:A1-A2>atom:Ob':'The α-carbon attacks the C=O carbon, not the oxygen.',
       'lp:Oa>atom:B1':'The enolate attacks through carbon (the α-carbon), not oxygen.',
       'bond:B1-Oeb>*':'Not yet: add first, then the ethoxide leaves.'},
    3:{'bond:A2-B1>*':'Keep the new C–C bond: ethoxide is what leaves.',
       'bond:B1-Oeb>atom:B1':'The C–O electrons leave with ethoxide.'},
    4:{'lp:Oeb>atom:B1':'Ethoxide would attack the ketone reversibly. The step that drives the reaction is taking the H between the C=O groups.',
       'lp:Oeb>atom:Hz':'Either H on that carbon works; here take the one next to the ethoxide.',
       'bond:A2-Hy>atom:Hy':'The C–H electrons stay and make the C=C.'},
    5:{'lp:Oh>*':'The O⁻ and the C=C are the electron sources; H₃O⁺ gives the proton.',
       'bond:A2-B1>atom:Oh':'The C=C electrons take the H, not the oxygen.'}}}
};
})();
