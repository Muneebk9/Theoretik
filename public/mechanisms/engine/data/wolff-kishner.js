/* Wolff–Kishner reduction (second stage): acetophenone hydrazone + KOH, H2O, heat -> ethylbenzene + N2
   Chemistry notes (the Ch 19 lesson's own example)
   - Stage 1 (hydrazone formation from the ketone + H2NNH2) is imine formation, shown in the imine player; this player
     starts from the hydrazone.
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

var atoms={Cc:{el:'C',label:'C'},Cm:{el:'C',label:''},Ci:{el:'C',label:''},Co1:{el:'C',label:''},Cm1:{el:'C',label:''},Cp:{el:'C',label:''},Cm2:{el:'C',label:''},Co2:{el:'C',label:''},
  Na:{el:'N'},Nb:{el:'N'},Hn1:{el:'H'},Hn2:{el:'H'},Ha:{el:'H'},O1:{el:'O'},Hx1:{el:'H'},O2:{el:'O'},Hy1:{el:'H'}};
['hCo1','hCm1','hCp','hCm2','hCo2','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CN, NN, NbH1, NbH2, O1H2, CHa, O2Ha, O2H1, CH1} */
  var b=[['Cc','Ci',1],['Ci','Co1',2,{inner:PC}],['Co1','Cm1',1],['Cm1','Cp',2,{inner:PC}],['Cp','Cm2',1],['Cm2','Co2',2,{inner:PC}],['Co2','Ci',1],['Cc','Cm',1],
    ['Cc','Na',o.CN,{stereo:1}],['Na','Nb',o.NN],['Nb','Hn1',o.NbH1],['Nb','Hn2',o.NbH2],['O1','Hn2',o.O1H2],['O1','Hx1',1],
    ['Cc','Ha',o.CHa,{stereo:1}],['O2','Ha',o.O2Ha],['O2','Hy1',1],['O2','Hn1',o.O2H1],['Cc','Hn1',o.CH1,{stereo:1}],
    ['Cm','hm0',1],['Cm','hm1',1],['Cm','hm2',1]];
  ['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(c){b.push([c,'h'+c,1]);});
  return b;}
var B0={CN:2,NN:1,NbH1:1,NbH2:1,O1H2:0,CHa:0,O2Ha:1,O2H1:0,CH1:0}, B2=Object.assign({},B0,{NbH2:0,O1H2:1}),
    B3=Object.assign({},B2,{CN:1,NN:2,CHa:1,O2Ha:0}), B4=Object.assign({},B3,{NbH1:0,O2H1:1}), B5=Object.assign({},B4,{CN:0,NN:3}),
    B6=Object.assign({},B5,{O2H1:0,CH1:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=300;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Wolff–Kishner reduction',
    equation:'acetophenone hydrazone &nbsp;<span class="cond">—KOH, H<sub>2</sub>O, heat→</span>&nbsp; ethylbenzene + N<sub>2</sub>',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Wolff–Kishner reduction mechanism</b>',aria:'Animated mechanism of the Wolff–Kishner reduction: hydroxide removes the hydrazone N–H protons, water protonates the carbon, nitrogen gas leaves, and the carbanion takes a proton to give ethylbenzene'},
  view:{width:800,height:430,S:74,cx:390,cy:215,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Na:1,Nb:1,O1:3,O2:2},charges:[['O1','-']],names:[{text:'hydrazone (from acetophenone)',x:L},{text:chem('HO^− (KOH)'),x:640},{text:chem('H_2O'),x:560}]},
    {pos:S1,bonds:bonds(B0),lp:{Na:1,Nb:1,O1:3,O2:2},charges:[['O1','-']],glow:['Hn2'],names:[{text:'1. take an N–H',x:L}],
     arrows:[{from:'lp:O1',to:'atom:Hn2',bend:1,h:.5,title:'Arrow 1: hydroxide takes an N–H proton',ok:'Arrow 1 is right: the NH₂ next to C=N is the most acidic H.'},
             {from:'bond:Hn2-Nb',to:'atom:Nb',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N⁻ is shared with the carbon by resonance.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Na:1,Nb:2,O1:2,O2:2},charges:[['Nb','-']],glow:['Cc'],names:[{text:'2. protonate the carbon',x:L},{text:chem('H_2O'),x:650}],
     arrows:[{from:'lp:Nb',to:'bond:Na-Nb',bend:1,h:.55,title:'Arrow 1: the N⁻ lone pair makes N=N',ok:'Arrow 1 is right: nitrogen pushes in.'},
             {from:'bond:Cc-Na',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 2: the C=N π electrons take a proton from water at carbon',ok:'Arrow 2 is right: the carbon gets its first new H.'},
             {from:'bond:Ha-O2',to:'atom:O2',bend:-1,h:.55,title:'Arrow 3: the H–O electrons stay on oxygen',ok:'Arrow 3 is right: water becomes HO⁻.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Na:1,Nb:1,O1:2,O2:3},charges:[['O2','-']],glow:['Hn1'],names:[{text:'3. take the other N–H',x:L}],
     arrows:[{from:'lp:O2',to:'atom:Hn1',bend:-1,h:.5,title:'Arrow 1: hydroxide takes the last N–H',ok:'Arrow 1 is right.'},
             {from:'bond:Hn1-Nb',to:'atom:Nb',bend:-1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: that gives the diazenide anion.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Na:1,Nb:2,O1:2,O2:2},charges:[['Nb','-']],glow:['Na','Nb'],names:[{text:chem('4. lose N_2'),x:L}],
     arrows:[{from:'lp:Nb',to:'bond:Na-Nb',bend:1,h:.55,title:'Arrow 1: the N⁻ lone pair makes N≡N',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-Na',to:'atom:Cc',bend:1,h:.6,title:'Arrow 2: the C–N electrons stay on carbon as N₂ leaves',ok:'Arrow 2 is right: N₂ gas leaves and a carbanion is left behind.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Na:1,Nb:1,O1:2,O2:2,Cc:1},charges:[['Cc','-',-30]],glow:['Cc'],names:[{text:'5. the carbanion takes a proton',x:L},{text:chem('N_2'),x:150}],
     arrows:[{from:'lp:Cc',to:'atom:Hn1',bend:-1,h:.5,title:'Arrow 1: the carbanion takes a proton from water',ok:'Arrow 1 is right: a carbanion is a very strong base.'},
             {from:'bond:Hn1-O2',to:'atom:O2',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on oxygen',ok:'Arrow 2 is right: HO⁻ is back.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Na:1,Nb:1,O1:2,O2:3},charges:[['O2','-']],glow:['Cc'],names:[{text:'ethylbenzene',x:330},{text:chem('N_2 (gas)'),x:130},{text:chem('H_2O'),x:640}]}
  ],
  steps:[
    {t:'Hydrazone',b:'<p>Stage 1, ketone + H<sub>2</sub>NNH<sub>2</sub> → <b>hydrazone</b>, works like imine formation. Stage 2 starts here: <b>KOH, water, heat</b>.</p><p>Goal: turn the old C=O carbon into a CH<sub>2</sub>.</p>'},
    {t:'1. Take an N–H',b:'<p><b>Arrow 1:</b> HO<sup>−</sup> takes an H from the NH<sub>2</sub>. <b>Arrow 2:</b> the N–H electrons stay on N.</p><p class="note">The negative charge is shared by N and the carbon (resonance through the C=N).</p>'},
    {t:'2. Protonate the carbon',b:'<p><b>Arrow 1:</b> the N<sup>−</sup> lone pair makes N=N. <b>Arrow 2:</b> the C=N π electrons take a proton from water, <b>at carbon</b>. <b>Arrow 3:</b> water becomes HO<sup>−</sup>.</p><p>The carbon now has its first new H. This is usually the slow step.</p>'},
    {t:'3. Take the other N–H',b:'<p><b>Arrow 1:</b> HO<sup>−</sup> takes the last N–H. <b>Arrow 2:</b> the electrons stay on N.</p>'},
    {t:'4. Lose N₂',b:'<p><b>Arrow 1:</b> the N<sup>−</sup> lone pair makes N≡N. <b>Arrow 2:</b> the C–N bond breaks and <b>N<sub>2</sub> gas</b> leaves; its electrons stay on carbon.</p><p class="note">Making N≡N, a very stable gas that bubbles out, drives the whole reaction.</p>'},
    {t:'5. Protonate the carbanion',b:'<p><b>Arrow 1:</b> the carbanion takes a proton from water. <b>Arrow 2:</b> HO<sup>−</sup> is back.</p>'},
    {t:'Products',b:'<p><b>Ethylbenzene</b>: the C=O became CH<sub>2</sub>. One new H came from water in step 2, the other in step 5.</p><p class="note">Same result as Clemmensen (Zn(Hg), HCl, Ch 18), but under base: pick Wolff–Kishner when the molecule can’t take strong acid.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'hydrazone',below:true},{t:1,E:0},{t:1.5,E:.3,ts:true},{t:2,E:.2},{t:2.5,E:.75,ts:true,label:'TS ‡'},{t:3,E:.1},{t:3.5,E:.3,ts:true},{t:4,E:.2},{t:4.5,E:.45,ts:true},{t:5,E:-.3},{t:5.5,E:-.2,ts:true},{t:6,E:-.75,label:'products',below:true}],
    note:'',foot:'Losing N₂ (step 4) makes it all downhill.'},
  practice:{mistakes:{
    1:{'lp:O1>atom:Nb':'Hydroxide takes the H, not the nitrogen.',
       'bond:Hn2-Nb>atom:Hn2':'The N–H electrons stay on nitrogen; only the proton moves.'},
    2:{'bond:Cc-Na>atom:Cc':'The C=N π electrons don’t just sit on carbon: they take water’s proton.',
       'lp:Nb>atom:Ha':'The N⁻ makes N=N here; the proton goes to carbon, not back to nitrogen.',
       'bond:Ha-O2>atom:Ha':'The H–O electrons stay on oxygen.'},
    3:{'lp:O2>atom:Ha':'That C–H isn’t acidic. Take the N–H.',
       'bond:Hn1-Nb>atom:Hn1':'The N–H electrons stay on nitrogen.'},
    4:{'bond:Cc-Na>atom:Na':'The C–N electrons stay on carbon: N₂ leaves as a neutral molecule.',
       'lp:Nb>atom:Cc':'Make the N≡N triple bond: aim at the N–N bond.'},
    5:{'lp:Cc>atom:O2':'The carbanion takes the H, not the oxygen.',
       'bond:Hn1-O2>atom:Hn1':'The H–O electrons stay on oxygen.'}}}
};
})();
