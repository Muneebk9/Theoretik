/* Wolff–Kishner reduction: acetophenone + 1. H2NNH2 (trace acid), 2. KOH, H2O, heat -> ethylbenzene + N2
   Chemistry notes (the Ch 19 lesson's own example)
   - Stage 1 (Dec 18, added after an OpenStax check): hydrazone formation, arrow-pushed like the imine player:
     hydrazine adds, O- protonated, N+ deprotonated, OH protonated, water leaves (N pushes), iminium N–H deprotonated.
     One H3O+/H2O carrier (Ow) shuttles every proton; it is hidden in stage 2, and KOH/water are hidden in stage 1.
   - 1 HO− takes an N–H from the NH2 -> an anion shared by N and C (resonance).
   - 2 The N lone pair pushes in to make N=N, and the C=N π electrons take a proton from water at CARBON
     (usually the slow step) -> the diazene R2CH–N=N–H, and HO− is back.
   - 3 HO− takes the last N–H -> diazenide anion. 4 It falls apart: N≡N forms and leaves, giving a carbanion
     (losing N2 gas is the huge driving force). 5 The carbanion takes a proton from water -> ethylbenzene + HO−.
   - Hydroxide is a catalyst overall; K+ is a spectator (captions only). The H's that end on the CH2 are drawn as a
     wedge and a dash. Flat benzene (never a chair). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function Pz(o,deg,len){var p=P(o,deg,len);p[2]=o[2]||0;return p;}
var Cc=[0,0,0], Cm=[0.87,-0.5,0];
var Ci=P(Cc,210,1), PC=P(Ci,210,1), base={Cc:Cc,Cm:Cm,Ci:Ci};
['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(id,i){base[id]=P(PC,90+60*i,1);});
['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(id){base['h'+id]=G.add(base[id],G.sc(n(G.sub(base[id],PC)),.62));});
function st(){var p=Object.assign({},base);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.Cc,p.Cm,.62,0.4).forEach(function(q,i){p['hm'+i]=q;});return p;}
function sp(deg,z,l){var r=deg*Math.PI/180;return G.add(Cc,G.sc(n([0.7*Math.cos(r),0.7*Math.sin(r),z]),l));}
/* hydrazone: C=N up, N–NH2 up and right */
var Na0=[0,1,0], Nb0=P(Na0,30,1), HZ={Na:Na0,Nb:Nb0,Hn1:P(Nb0,90,HL),Hn2:P(Nb0,-30,HL)};
function oh1(O,deg){return {O1:O,Hx1:Pz(O,deg,HL)};}
function w2(O,dh,dy){return {O2:O,Ha:Pz(O,dh,HL),Hy1:Pz(O,dy,HL)};}
var W2park=w2([2.55,-1.45,0],160,-40);
var S0=st(HZ,oh1([3.1,1.0,0],0),W2park);
var O1b=P(HZ.Hn2,-20,1.15), S1=st(HZ,oh1(O1b,-20),W2park);
/* anion; the water from step 1 drifts right; water 2 comes in at the front right with its H toward C */
var O1c=[3.3,0.6,0], W1={O1:O1c,Hx1:P(O1c,-20,HL),Hn2:P(O1c,200,HL)};
var Ha2=[0.95,0.42,1.0], O2b=G.add(Ha2,[0.75,-0.25,0.3]);
var S2=st(HZ,W1,{Ha:Ha2,O2:O2b,Hy1:Pz(O2b,-60,HL)});
/* diazene: C is sp3 (new H on a wedge, N on a dash); HO− waits by the N–H */
var Ha3=sp(60,0.71,1.0), Na3=sp(120,-0.71,1.15), Nb3=Pz(Na3,70,1), Hn13=Pz(Nb3,10,HL);
var O23=Pz(Hn13,10,1.15), S3=st({Na:Na3,Nb:Nb3,Hn1:Hn13,Ha:Ha3,O2:O23,Hy1:Pz(O23,40,HL)},W1);
var O24=[2.35,1.9,0], S4=st({Na:Na3,Nb:Nb3,Ha:Ha3,O2:O24,Hy1:P(O24,40,HL),Hn1:P(O24,180,HL)},W1);
/* carbanion: N2 gone up left; water 2 brings its H in where the C–N bond was */
var N2={Na:[-2.45,1.55,0],Nb:[-3.3,2.05,0]};
var Hn15=sp(120,-0.71,1.45), O25=Pz(Hn15,125,HL);
var S5=st(N2,{Ha:Ha3,Hn1:Hn15,O2:O25,Hy1:Pz(O25,60,HL)},W1);
var Hn16=sp(120,-0.71,0.95), O26=Pz(Hn16,125,1.6);
var S6=st(N2,{Ha:Ha3,Hn1:Hn16,O2:O26,Hy1:Pz(O26,60,HL)},W1);

/* ---- stage 1: hydrazone formation (states H0-H6) ---- */
function hydr(Na,nbDeg,hp,hq){var z=Na[2]||0,Nb=Pz(Na,nbDeg,1),r={Na:Na,Nb:Nb,Hn1:Pz(Nb,nbDeg+60,HL),Hn2:Pz(Nb,nbDeg-60,HL)};
  if(hp!=null)r.Hp=Pz(Na,hp,HL);if(hq!=null)r.Hq=Pz(Na,hq,HL);return r;}
function h3o(Ow,a1,a2,a3,id3){var r={Ow:Ow,Hw1:Pz(Ow,a1,HL),Hw2:Pz(Ow,a2,HL)};if(id3)r[id3]=Pz(Ow,a3,HL);return r;}
var OcK=[0,1,0];
var Ow0=[-1.6,1.8,0], AC0=h3o(Ow0,160,80,0,'Hw3');
var H0=st({Oc:OcK},hydr([1.9,0.9,0],30,310,110),AC0);
var H1=st({Oc:OcK},hydr([1.4,0.75,0],30,310,110),AC0);
/* tetrahedral: N wedge (upper right), O dash (upper left), both tipped ~0.69 out of / into the page */
function d3(o,deg,dz,len){var r=deg*Math.PI/180;return G.add(o,G.sc(n([Math.cos(r),Math.sin(r),dz]),len));}
var NaT=d3(Cc,40,0.95,1.15), OcT=d3(Cc,140,-0.95,1.15);
var NbT=d3(NaT,40,0.35,1), HpT=d3(NaT,-30,0.35,HL), HqT=d3(NaT,110,0.35,HL);
function hydT(){return {Na:NaT,Nb:NbT,Hn1:d3(NbT,95,0.2,HL),Hn2:d3(NbT,-15,0.2,HL)};}
function flat(o){return [o[0],o[1],0];}
var Hw3a=Pz(flat(OcT),150,1.05), Ow2=Pz(Hw3a,150,HL);
var H2=st({Oc:OcT,Hp:HpT,Hq:HqT,Hw3:Hw3a},hydT(),h3o(Ow2,90,230));
var Hw3b=d3(OcT,150,-0.3,HL);
var Ow3=Pz(flat(HpT),-30,1.15);
var H3=st({Oc:OcT,Hp:HpT,Hq:HqT,Hw3:Hw3b},hydT(),h3o(Ow3,20,-80));
var HpC=Pz(flat(OcT),100,1.1), Ow4=Pz(HpC,100,HL);
var H4=st({Oc:OcT,Hp:HpC,Hq:HqT,Hw3:Hw3b},hydT(),h3o(Ow4,30,170));
var HpO=d3(OcT,100,-0.3,HL), Ow5=[-2.3,2.2,0];
var H5=st({Oc:OcT,Hp:HpO,Hq:HqT,Hw3:Hw3b},hydT(),h3o(Ow5,40,200));
/* iminium: C=N in the page (where the hydrazone N sits); water drifts off left; the carrier comes in at the N–H */
var Na6=[0,1,0], hy6=hydr(Na6,30,null,120), Ow6=Pz(hy6.Hq,170,1.1);
var Oc6=[-3.2,1.3,0], H6=st({Oc:Oc6,Hw3:Pz(Oc6,100,HL),Hp:Pz(Oc6,200,HL)},hy6,h3o(Ow6,130,230));
/* stage-1 atoms parked (hidden) for stage 2: carrier holds Hq (H3O+ back) */
var PARK1={Oc:Oc6,Hw3:Pz(Oc6,100,HL),Hp:Pz(Oc6,200,HL)};Object.assign(PARK1,h3o(Ow6,130,230,350,'Hq'));
[S0,S1,S2,S3,S4,S5,S6].forEach(function(S){for(var k in PARK1)if(!(k in S))S[k]=PARK1[k];});
var ST2=['O1','Hx1','O2','Ha','Hy1'];
[H0,H1,H2,H3,H4,H5,H6].forEach(function(S){ST2.forEach(function(k){S[k]=S0[k];});});
var ST1=['Oc','Hw1','Hw2','Hw3','Hp','Hq','Ow'];

var atoms={Cc:{el:'C',label:'C'},Cm:{el:'C',label:''},Ci:{el:'C',label:''},Co1:{el:'C',label:''},Cm1:{el:'C',label:''},Cp:{el:'C',label:''},Cm2:{el:'C',label:''},Co2:{el:'C',label:''},
  Na:{el:'N'},Nb:{el:'N'},Hn1:{el:'H'},Hn2:{el:'H'},Ha:{el:'H'},O1:{el:'O'},Hx1:{el:'H'},O2:{el:'O'},Hy1:{el:'H'},
  Oc:{el:'O'},Hp:{el:'H'},Hq:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Hw3:{el:'H'}};
['hCo1','hCm1','hCp','hCm2','hCo2','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CN, NN, NbH1, NbH2, O1H2, CHa, O2Ha, O2H1, CH1} */
  var b=[['Cc','Ci',1],['Ci','Co1',2,{inner:PC}],['Co1','Cm1',1],['Cm1','Cp',2,{inner:PC}],['Cp','Cm2',1],['Cm2','Co2',2,{inner:PC}],['Co2','Ci',1],['Cc','Cm',1],
    ['Cc','Na',o.CN,{stereo:1}],['Na','Nb',o.NN],['Nb','Hn1',o.NbH1],['Nb','Hn2',o.NbH2],['O1','Hn2',o.O1H2],['O1','Hx1',1],
    ['Cc','Ha',o.CHa,{stereo:1}],['O2','Ha',o.O2Ha],['O2','Hy1',1],['O2','Hn1',o.O2H1],['Cc','Hn1',o.CH1,{stereo:1}],
    ['Cm','hm0',1],['Cm','hm1',1],['Cm','hm2',1],
    ['Cc','Oc',o.CO||0,{stereo:1}],['Hp','Na',o.NaHp||0],['Hq','Na',o.NaHq||0],['Hw3','Oc',o.OcHw3||0],['Hp','Oc',o.OcHp||0],
    ['Hw3','Ow',o.OwHw3||0],['Hp','Ow',o.OwHp||0],['Hq','Ow',o.OwHq||0],['Hw1','Ow',1],['Hw2','Ow',1]];
  ['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(c){b.push([c,'h'+c,1]);});
  return b;}
var B0={CN:2,NN:1,NbH1:1,NbH2:1,O1H2:0,CHa:0,O2Ha:1,O2H1:0,CH1:0,OcHw3:1,OcHp:1,OwHq:1}, B2=Object.assign({},B0,{NbH2:0,O1H2:1}),
    B3=Object.assign({},B2,{CN:1,NN:2,CHa:1,O2Ha:0}), B4=Object.assign({},B3,{NbH1:0,O2H1:1}), B5=Object.assign({},B4,{CN:0,NN:3}),
    B6=Object.assign({},B5,{O2H1:0,CH1:1});
var Q0={CN:0,NN:1,NbH1:1,NbH2:1,O2Ha:1,CO:2,NaHp:1,NaHq:1,OwHw3:1}, Q2=Object.assign({},Q0,{CO:1,CN:1}),
    Q3=Object.assign({},Q2,{OwHw3:0,OcHw3:1}), Q4=Object.assign({},Q3,{NaHp:0,OwHp:1}), Q5=Object.assign({},Q4,{OwHp:0,OcHp:1}),
    Q6=Object.assign({},Q5,{CO:0,CN:2});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=300;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Wolff–Kishner reduction',
    equation:'acetophenone &nbsp;<span class="cond">—1. H<sub>2</sub>NNH<sub>2</sub> &nbsp;2. KOH, H<sub>2</sub>O, heat→</span>&nbsp; ethylbenzene + N<sub>2</sub>',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Wolff–Kishner reduction mechanism</b>',aria:'Animated mechanism of the Wolff–Kishner reduction: hydrazine turns acetophenone into a hydrazone, then hydroxide removes the hydrazone N–H protons, water protonates the carbon, nitrogen gas leaves, and the carbanion takes a proton to give ethylbenzene'},
  view:{width:800,height:430,S:66,cx:390,cy:228,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:H0,hide:ST2,bonds:bonds(Q0),lp:{Oc:2,Na:1,Nb:1,Ow:1},charges:[['Ow','+']],names:[{text:'acetophenone',x:L},{text:'hydrazine',x:560},{text:chem('H_3O^+ (trace acid)'),x:150}]},
    {pos:H1,hide:ST2,bonds:bonds(Q0),lp:{Oc:2,Na:1,Nb:1,Ow:1},charges:[['Ow','+']],polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:'1. hydrazine adds',x:L}],
     arrows:[{from:'lp:Na',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: the hydrazine N attacks the carbonyl carbon',ok:'Arrow 1 is right: the NH₂ lone pair is the nucleophile.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.5,title:'Arrow 2: the C=O π electrons move onto oxygen',ok:'Arrow 2 is right: O⁻ forms.'}]},
    {pos:H2,hide:ST2,bonds:bonds(Q2),lp:{Oc:3,Nb:1,Ow:1},charges:[['Oc','-'],['Na','+'],['Ow','+']],glow:['Hw3'],names:[{text:'2. protonate the O⁻',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hw3',bend:-1,h:.5,title:'Arrow 1: O⁻ takes a proton from H₃O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hw3-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the water',ok:'Arrow 2 is right: H₃O⁺ becomes water.'}]},
    {pos:H3,hide:ST2,bonds:bonds(Q3),lp:{Oc:2,Nb:1,Ow:2},charges:[['Na','+']],glow:['Hp'],names:[{text:'3. deprotonate the N⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: water takes a proton off the N⁺',ok:'Arrow 1 is right: the same water carries the proton.'},
             {from:'bond:Hp-Na',to:'atom:Na',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N is neutral again.'}]},
    {pos:H4,hide:ST2,bonds:bonds(Q4),lp:{Oc:2,Na:1,Nb:1,Ow:1},charges:[['Ow','+']],glow:['Oc'],names:[{text:'carbinolamine: 4. protonate the OH',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the OH takes a proton from H₃O⁺',ok:'Arrow 1 is right: that turns OH into a good leaving group.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the water',ok:'Arrow 2 is right.'}]},
    {pos:H5,hide:ST2,bonds:bonds(Q5),lp:{Oc:1,Na:1,Nb:1,Ow:2},charges:[['Oc','+']],glow:['Na','Oc'],names:[{text:'5. lose water',x:L}],
     arrows:[{from:'lp:Na',to:'bond:Cc-Na',bend:1,h:.5,title:'Arrow 1: the N lone pair pushes in to make C=N',ok:'Arrow 1 is right: nitrogen pushes the water out.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.5,title:'Arrow 2: water leaves with the C–O electrons',ok:'Arrow 2 is right: water is a good leaving group.'}]},
    {pos:H6,hide:ST2,bonds:bonds(Q6),lp:{Oc:2,Nb:1,Ow:2},charges:[['Na','+']],glow:['Hq'],names:[{text:'6. deprotonate the C=N⁺–H',x:L},{text:chem('H_2O'),x:160}],
     arrows:[{from:'lp:Ow',to:'atom:Hq',bend:-1,h:.5,title:'Arrow 1: water takes the N–H proton',ok:'Arrow 1 is right: the acid comes back as H₃O⁺.'},
             {from:'bond:Hq-Na',to:'atom:Na',bend:-1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: that gives the neutral hydrazone.'}]},
    {pos:S0,hide:ST1,bonds:bonds(B0),lp:{Na:1,Nb:1,O1:3,O2:2},charges:[['O1','-']],names:[{text:'hydrazone',x:L},{text:chem('HO^− (KOH)'),x:640},{text:chem('H_2O'),x:560}]},
    {pos:S1,hide:ST1,bonds:bonds(B0),lp:{Na:1,Nb:1,O1:3,O2:2},charges:[['O1','-']],glow:['Hn2'],names:[{text:'7. take an N–H',x:L}],
     arrows:[{from:'lp:O1',to:'atom:Hn2',bend:1,h:.5,title:'Arrow 1: hydroxide takes an N–H proton',ok:'Arrow 1 is right: the NH₂ next to C=N is the most acidic H.'},
             {from:'bond:Hn2-Nb',to:'atom:Nb',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N⁻ is shared with the carbon by resonance.'}]},
    {pos:S2,hide:ST1,bonds:bonds(B2),lp:{Na:1,Nb:2,O1:2,O2:2},charges:[['Nb','-']],glow:['Cc'],names:[{text:'8. protonate the carbon',x:L},{text:chem('H_2O'),x:650}],
     arrows:[{from:'lp:Nb',to:'bond:Na-Nb',bend:1,h:.55,title:'Arrow 1: the N⁻ lone pair makes N=N',ok:'Arrow 1 is right: nitrogen pushes in.'},
             {from:'bond:Cc-Na',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 2: the C=N π electrons take a proton from water at carbon',ok:'Arrow 2 is right: the carbon gets its first new H.'},
             {from:'bond:Ha-O2',to:'atom:O2',bend:-1,h:.55,title:'Arrow 3: the H–O electrons stay on oxygen',ok:'Arrow 3 is right: water becomes HO⁻.'}]},
    {pos:S3,hide:ST1,bonds:bonds(B3),lp:{Na:1,Nb:1,O1:2,O2:3},charges:[['O2','-']],glow:['Hn1'],names:[{text:'9. take the other N–H',x:L}],
     arrows:[{from:'lp:O2',to:'atom:Hn1',bend:-1,h:.5,title:'Arrow 1: hydroxide takes the last N–H',ok:'Arrow 1 is right.'},
             {from:'bond:Hn1-Nb',to:'atom:Nb',bend:-1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: that gives the diazenide anion.'}]},
    {pos:S4,hide:ST1,bonds:bonds(B4),lp:{Na:1,Nb:2,O1:2,O2:2},charges:[['Nb','-']],glow:['Na','Nb'],names:[{text:chem('10. lose N_2'),x:L}],
     arrows:[{from:'lp:Nb',to:'bond:Na-Nb',bend:1,h:.55,title:'Arrow 1: the N⁻ lone pair makes N≡N',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-Na',to:'atom:Cc',bend:1,h:.6,title:'Arrow 2: the C–N electrons stay on carbon as N₂ leaves',ok:'Arrow 2 is right: N₂ gas leaves and a carbanion is left behind.'}]},
    {pos:S5,hide:ST1,bonds:bonds(B5),lp:{Na:1,Nb:1,O1:2,O2:2,Cc:1},charges:[['Cc','-',-30]],glow:['Cc'],names:[{text:'11. the carbanion takes a proton',x:L},{text:chem('N_2'),x:150}],
     arrows:[{from:'lp:Cc',to:'atom:Hn1',bend:-1,h:.5,title:'Arrow 1: the carbanion takes a proton from water',ok:'Arrow 1 is right: a carbanion is a very strong base.'},
             {from:'bond:Hn1-O2',to:'atom:O2',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on oxygen',ok:'Arrow 2 is right: HO⁻ is back.'}]},
    {pos:S6,hide:ST1,bonds:bonds(B6),lp:{Na:1,Nb:1,O1:2,O2:3},charges:[['O2','-']],glow:['Cc'],names:[{text:'ethylbenzene',x:330},{text:chem('N_2 (gas)'),x:130},{text:chem('H_2O'),x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Two reactions in one.</b> Stage 1: the ketone and <b>hydrazine</b> (H<sub>2</sub>N–NH<sub>2</sub>) make a <b>hydrazone</b>, exactly like imine formation, with a trace of acid. Stage 2: <b>KOH, water, heat</b> turn the hydrazone into CH<sub>2</sub>.</p>'},
    {t:'1. Hydrazine adds',b:'<p><b>Arrow 1:</b> an NH<sub>2</sub> lone pair attacks the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons move onto O.</p>'},
    {t:'2. Protonate the O⁻',b:'<p><b>Arrow 1:</b> O<sup>−</sup> takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> H<sub>3</sub>O<sup>+</sup> becomes water.</p>'},
    {t:'3. Deprotonate the N⁺',b:'<p><b>Arrow 1:</b> water takes the extra proton off N<sup>+</sup>. <b>Arrow 2:</b> the N–H electrons stay on N.</p><p>The result is a <b>carbinolamine</b>: OH and NH on the same carbon.</p>'},
    {t:'4. Protonate the OH',b:'<p><b>Arrow 1:</b> the OH takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the O–H electrons stay on the water. OH<sub>2</sub><sup>+</sup> is a good leaving group.</p>'},
    {t:'5. Lose water',b:'<p><b>Arrow 1:</b> the N lone pair pushes in to make C=N. <b>Arrow 2:</b> water leaves with the C–O electrons.</p>'},
    {t:'6. Deprotonate',b:'<p><b>Arrow 1:</b> water takes the N–H proton. <b>Arrow 2:</b> the electrons stay on N. The acid catalyst comes back.</p>'},
    {t:'Hydrazone',b:'<p>Stage 1 is done: the C=O is now a <b>hydrazone</b>, C=N–NH<sub>2</sub>. Stage 2 starts here: <b>KOH, water, heat</b>.</p><p>Goal: turn the old C=O carbon into a CH<sub>2</sub>.</p>'},
    {t:'7. Take an N–H',b:'<p><b>Arrow 1:</b> HO<sup>−</sup> takes an H from the NH<sub>2</sub>. <b>Arrow 2:</b> the N–H electrons stay on N.</p><p class="note">The negative charge is shared by N and the carbon (resonance through the C=N).</p>'},
    {t:'8. Protonate the carbon',b:'<p><b>Arrow 1:</b> the N<sup>−</sup> lone pair makes N=N. <b>Arrow 2:</b> the C=N π electrons take a proton from water, <b>at carbon</b>. <b>Arrow 3:</b> water becomes HO<sup>−</sup>.</p><p>The carbon now has its first new H. This is usually the slow step.</p>'},
    {t:'9. Take the other N–H',b:'<p><b>Arrow 1:</b> HO<sup>−</sup> takes the last N–H. <b>Arrow 2:</b> the electrons stay on N.</p>'},
    {t:'10. Lose N₂',b:'<p><b>Arrow 1:</b> the N<sup>−</sup> lone pair makes N≡N. <b>Arrow 2:</b> the C–N bond breaks and <b>N<sub>2</sub> gas</b> leaves; its electrons stay on carbon.</p><p class="note">Making N≡N, a very stable gas that bubbles out, drives the whole reaction.</p>'},
    {t:'11. Protonate the carbanion',b:'<p><b>Arrow 1:</b> the carbanion takes a proton from water. <b>Arrow 2:</b> HO<sup>−</sup> is back.</p>'},
    {t:'Products',b:'<p><b>Ethylbenzene</b>: the C=O became CH<sub>2</sub>. One new H came from water in step 8, the other in step 11.</p><p class="note">Same result as Clemmensen (Zn(Hg), HCl, Ch 18), but under base: pick Wolff–Kishner when the molecule can’t take strong acid.</p>'}
  ],
  energy:{points:[{t:0,E:.1,label:'ketone',below:true},{t:1,E:.1},{t:1.5,E:.35,ts:true},{t:2,E:.25},{t:2.5,E:.32,ts:true},{t:3,E:.15},{t:3.5,E:.22,ts:true},{t:4,E:.1},{t:4.5,E:.17,ts:true},{t:5,E:.2},{t:5.5,E:.42,ts:true},{t:6,E:.25},{t:6.5,E:.3,ts:true},{t:7,E:0,label:'hydrazone',small:true},{t:8,E:0},{t:8.5,E:.3,ts:true},{t:9,E:.2},{t:9.5,E:.75,ts:true,label:'TS ‡'},{t:10,E:.1},{t:10.5,E:.3,ts:true},{t:11,E:.2},{t:11.5,E:.45,ts:true},{t:12,E:-.3},{t:12.5,E:-.2,ts:true},{t:13,E:-.75,label:'products',below:true}],
    note:'',foot:'Losing N₂ (step 10) makes it all downhill.'},
  practice:{mistakes:{
    1:{'lp:Oc>*':'Start at the nucleophile: the hydrazine N lone pair.',
       'lp:Na>atom:Oc':'Nitrogen attacks the carbonyl carbon, not the oxygen.',
       'lp:Nb>atom:Cc':'Either NH₂ can attack; use the one next to the carbonyl (the highlighted carbon is the target).',
       'bond:Cc-Oc>atom:Cc':'The C=O π electrons move onto oxygen.'},
    2:{'lp:Oc>atom:Ow':'O⁻ takes a proton (H), not the oxygen.',
       'bond:Hw3-Ow>atom:Hw3':'The O–H electrons stay on the water oxygen.'},
    3:{'lp:Ow>atom:Na':'Water takes the H on N⁺, not the nitrogen.',
       'bond:Hp-Na>atom:Hp':'The N–H electrons stay on nitrogen.'},
    4:{'lp:Na>*':'Not yet: first make the OH a better leaving group by protonating it.',
       'bond:Hp-Ow>atom:Hp':'The O–H electrons stay on the water oxygen.'},
    5:{'bond:Cc-Oc>atom:Cc':'Water leaves with the C–O electrons.',
       'lp:Nb>*':'Use the N attached to the carbon: its lone pair makes the C=N.'},
    6:{'lp:Ow>atom:Na':'Water takes the H on N⁺, not the nitrogen.',
       'bond:Hq-Na>atom:Hq':'The N–H electrons stay on nitrogen.'},
    8:{'lp:O1>atom:Nb':'Hydroxide takes the H, not the nitrogen.',
       'bond:Hn2-Nb>atom:Hn2':'The N–H electrons stay on nitrogen; only the proton moves.'},
    9:{'bond:Cc-Na>atom:Cc':'The C=N π electrons don’t just sit on carbon: they take water’s proton.',
       'lp:Nb>atom:Ha':'The N⁻ makes N=N here; the proton goes to carbon, not back to nitrogen.',
       'bond:Ha-O2>atom:Ha':'The H–O electrons stay on oxygen.'},
    10:{'lp:O2>atom:Ha':'That C–H isn’t acidic. Take the N–H.',
       'bond:Hn1-Nb>atom:Hn1':'The N–H electrons stay on nitrogen.'},
    11:{'bond:Cc-Na>atom:Na':'The C–N electrons stay on carbon: N₂ leaves as a neutral molecule.',
       'lp:Nb>atom:Cc':'Make the N≡N triple bond: aim at the N–N bond.'},
    12:{'lp:Cc>atom:O2':'The carbanion takes the H, not the oxygen.',
       'bond:Hn1-O2>atom:Hn1':'The H–O electrons stay on oxygen.'}}}
};
})();
