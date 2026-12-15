/* Acidic amide hydrolysis: butanamide + H3O+ (H2O, heat) -> butanoic acid + NH4+ (the Ch 20 lesson's example)
   Chemistry notes
   - Nucleophilic acyl substitution under acid: 1 protonate the C=O (the amide O, not N: the O is the basic site);
     2 water adds to the C=O carbon; 3 a water takes the H off the new O+; 4 H3O+ protonates the NH2 (turning it into
     NH3, a leaving group; NH2− never leaves); 5 an OH lone pair re-forms C=O and NH3 leaves; 6 NH3 takes the last H+.
   - Step 6 makes NH4+, which is not a nucleophile: that is why acidic amide hydrolysis can't run backward, and it
     uses up a full equivalent of acid. Amides are the least reactive acid derivative, so it needs heat.
   - Flat drawing (pitch 0). In the tetrahedral intermediate the new O is on a wedge and the old O on a dash. The O
     that pushes NH3 out is the new one, so the finished acid has C=O lower right and OH on top. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function Pz(o,deg,len){var p=P(o,deg,len);p[2]=o[2]||0;return p;}
var Cc=[0,0,0], Ca=[-0.87,-0.5,0], Cb=[-1.74,0,0], Cd=[-2.61,-0.5,0], UP=[0,1,0], N0=[0.87,-0.5,0];
var chain={Cc:Cc,Ca:Ca,Cb:Cb,Cd:Cd};
var q=G.sp3Pair(Ca,Cc,Cb); chain.ha1=G.add(Ca,G.sc(q[0],.62)); chain.ha2=G.add(Ca,G.sc(q[1],.62));
q=G.sp3Pair(Cb,Ca,Cd); chain.hb1=G.add(Cb,G.sc(q[0],.62)); chain.hb2=G.add(Cb,G.sc(q[1],.62));
G.tetra(Cb,Cd,.62,0.3).forEach(function(p,i){chain['hd'+i]=p;});
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
function spread(parent,Ow){var best=null,bs=-1e9;for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),d=function(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1]);};
  var m=Math.min(d(hs[0],hs[1]),d(hs[0],parent),d(hs[1],parent),1.5*d(hs[0],Ow),1.5*d(hs[1],Ow))+0.2*Math.min(hs[0][1],hs[1][1]);if(m>bs){bs=m;best=hs;}}return best;}
/* H3O+: the H being handed over (id h) sits at Hpos, pointing back at the atom that will take it */
function h3o(h,Hpos,dir){var Ow=G.add(Hpos,G.sc(n(dir),HL)),hs=spread(Hpos,Ow),o={Ow:Ow,Hw1:hs[0],Hw2:hs[1]};o[h]=Hpos;return o;}
function water(O,a1,a2){return {Ow:O,Hw1:Pz(O,a1,HL),Hw2:Pz(O,a2,HL)};}
function w2(O,ar,aq){return {Ow2:O,Hr:Pz(O,ar,HL),Hq:Pz(O,aq,HL)};}
/* amide NH2 in the page */
var NH0={N:N0,Hn1:P(N0,30,HL),Hn2:P(N0,270,HL)};
var W2park=w2([1.9,-1.85,0],20,160);
var Hp1=P(UP,20,1.15), S0=st({Oc:UP},NH0,h3o('Hp',P(UP,20,1.6),[0.94,0.34,0]),W2park);
var S1=st({Oc:UP},NH0,h3o('Hp',Hp1,[0.94,0.34,0]),W2park);
/* protonated amide; water comes in from the front upper right; the old H3O+ (now water) waits at the right */
var FRONT=n([0.5,0.55,0.67]), BACK=n([-0.5,0.55,-0.67]);
var Ow2b=G.add(Cc,G.sc(FRONT,2.05)), Wat1=water([2.75,0.35,0],30,150);
var S2=st({Oc:UP,Hp:P(UP,150,HL)},NH0,Wat1,w2(Ow2b,90,10));
/* tetrahedral: new O (wedge) has 2 H's; the water takes the right-hand one */
var Ow2t=G.add(Cc,G.sc(FRONT,1.15)), Oct=G.add(Cc,G.sc(BACK,1.15)), Hpt=Pz(Oct,150,HL);
var Hqt=Pz(Ow2t,10,HL), Owt=Pz(Hqt,10,1.15);
var NHt={N:N0,Hn1:P(N0,10,HL),Hn2:P(N0,265,HL)};
var S3=st({Oc:Oct,Hp:Hpt},NHt,{Ow:Owt,Hw1:P(Owt,60,HL),Hw2:P(Owt,300,HL)},{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL),Hq:Hqt});
/* H3O+ carries that H down to the NH2 */
var Hq4=P(N0,-35,1.1), S4=st({Oc:Oct,Hp:Hpt},NHt,h3o('Hq',Hq4,[0.82,-0.57,0]),{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL)});
var Ow4=S4.Ow;
var S5=st({Oc:Oct,Hp:Hpt},NHt,{Hq:P(N0,-35,HL)},water(Ow4,0,240),{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL)});
/* the new O now carries the C=O+; NH3 has left to the right and points its lone pair at that O–H */
var OcF=UP, Ow2F=[0.87,-0.5,0], HrF=P(Ow2F,-10,HL), NF=P(HrF,-10,1.2);
var nh3=function(N){var hs=G.tetra(HrF,N,HL,0.6);return {N:N,Hn1:hs[0],Hn2:hs[1],Hq:hs[2]};};
var S6=st({Oc:OcF,Hp:P(OcF,150,HL),Ow2:Ow2F,Hr:HrF},nh3(NF),water([2.2,-2.0,0],0,140));
var nh4=nh3(NF); nh4.Hr=P(NF,170,HL);
var S7=st({Oc:OcF,Hp:P(OcF,150,HL),Ow2:Ow2F},nh4,water([2.2,-2.0,0],0,140));

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},Oc:{el:'O'},N:{el:'N'},Hn1:{el:'H'},Hn2:{el:'H'},
  Hp:{el:'H'},Hq:{el:'H'},Hr:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Ow2:{el:'O'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CN, COw2, OcHp, OwHp, Ow2Hq, OwHq, NHq, Ow2Hr, NHr} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','Oc',o.CO,{stereo:1}],['Cc','N',o.CN],['Cc','Ow2',o.COw2,{stereo:1}],
    ['N','Hn1',1],['N','Hn2',1],['Hp','Oc',o.OcHp],['Hp','Ow',o.OwHp],['Hq','Ow2',o.Ow2Hq],['Hq','Ow',o.OwHq],['Hq','N',o.NHq],['Hr','Ow2',o.Ow2Hr],['Hr','N',o.NHr],
    ['Hw1','Ow',1],['Hw2','Ow',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1]];}
var B0={CO:2,CN:1,COw2:0,OcHp:0,OwHp:1,Ow2Hq:1,OwHq:0,NHq:0,Ow2Hr:1,NHr:0}, B2=Object.assign({},B0,{OcHp:1,OwHp:0}),
    B3=Object.assign({},B2,{CO:1,COw2:1}), B4=Object.assign({},B3,{Ow2Hq:0,OwHq:1}), B5=Object.assign({},B4,{OwHq:0,NHq:1}),
    B6=Object.assign({},B5,{CN:0,COw2:2,CO:1}), B7=Object.assign({},B6,{COw2:2,Ow2Hr:0,NHr:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=260;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Acidic amide hydrolysis',
    equation:'butanamide &nbsp;<span class="cond">—H<sub>3</sub>O<sup>+</sup>, heat→</span>&nbsp; butanoic acid + NH<sub>4</sub><sup>+</sup>',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Acidic amide hydrolysis mechanism</b>',aria:'Animated mechanism of the acid-catalyzed hydrolysis of butanamide: the carbonyl is protonated, water adds, protons move to nitrogen, ammonia leaves and then takes the last proton to become ammonium'},
  view:{width:800,height:430,S:76,cx:370,cy:208,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1,Ow2:2},charges:[['Ow','+']],names:[{text:'butanamide',x:L},{text:chem('H_3O^+'),x:570},{text:chem('H_2O'),x:490}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton from H₃O⁺',ok:'Arrow 1 is right: an amide is protonated on O, not N (the N lone pair is tied up in resonance).'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:1,N:1,Ow:2,Ow2:2},charges:[['Oc','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'2. water adds',x:L}],
     arrows:[{from:'lp:Ow2',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: water attacks the carbonyl carbon',ok:'Arrow 1 is right: water is weak, but the protonated C=O is a strong electrophile.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto O⁺',ok:'Arrow 2 is right: it becomes a neutral OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,N:1,Ow:2,Ow2:1},charges:[['Ow2','+']],glow:['Hq'],names:[{text:'3. take the H off O⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hq',bend:1,h:.5,title:'Arrow 1: water takes a proton off O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hq-Ow2',to:'atom:Ow2',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the tetrahedral intermediate is neutral.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,N:1,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['N'],names:[{text:'4. protonate the N',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hq',bend:-1,h:.5,title:'Arrow 1: the NH₂ takes a proton from H₃O⁺',ok:'Arrow 1 is right: NH₃ can leave; NH₂⁻ can’t.'},
             {from:'bond:Hq-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:2,Ow:2,Ow2:2},charges:[['N','+',90]],glow:['N'],names:[{text:chem('5. NH_3 leaves'),x:L}],
     arrows:[{from:'lp:Ow2',to:'bond:Cc-Ow2',bend:1,h:.6,title:'Arrow 1: an OH lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes the ammonia out.'},
             {from:'bond:Cc-N',to:'atom:N',bend:-1,h:.55,title:'Arrow 2: the C–N electrons leave with NH₃',ok:'Arrow 2 is right: ammonia leaves as a neutral molecule.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:2,Ow:2,Ow2:1,N:1},charges:[['Ow2','+']],glow:['Hr'],names:[{text:'6. NH₃ takes the last H⁺',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hr',bend:-1,h:.5,title:'Arrow 1: ammonia takes the proton off the C=O⁺–H',ok:'Arrow 1 is right: NH₃ is a base, and NH₄⁺ can’t attack anything.'},
             {from:'bond:Hr-Ow2',to:'atom:Ow2',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: that leaves the neutral acid.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Oc:2,Ow:2,Ow2:2},charges:[['N','+',90]],glow:['Cc'],names:[{text:'butanoic acid',x:L},{text:chem('NH_4^+'),x:610},{text:chem('H_2O'),x:530}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butanamide</b> in hot aqueous acid. The acid’s proton is drawn as H<sub>3</sub>O<sup>+</sup>; a second water will add.</p><p>Amides are the least reactive acid derivative: this needs heat.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes a proton. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p class="note">Amides protonate on O, not N: the N lone pair is shared with the C=O by resonance.</p>'},
    {t:'2. Water adds',b:'<p><b>Arrow 1:</b> water attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto O<sup>+</sup>.</p>'},
    {t:'3. Deprotonate O⁺',b:'<p><b>Arrow 1:</b> water takes the H off the new O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on O.</p><p>This is the neutral <b>tetrahedral intermediate</b>.</p>'},
    {t:'4. Protonate the N',b:'<p><b>Arrow 1:</b> the NH<sub>2</sub> takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on water.</p><p>NH<sub>2</sub><sup>−</sup> is far too basic to leave; NH<sub>3</sub> leaves easily.</p>'},
    {t:'5. NH₃ leaves',b:'<p><b>Arrow 1:</b> an OH lone pair re-forms the C=O. <b>Arrow 2:</b> the C–N bond breaks and <b>ammonia</b> leaves.</p>'},
    {t:'6. NH₃ takes the last H⁺',b:'<p><b>Arrow 1:</b> NH<sub>3</sub> takes the proton off the C=O<sup>+</sup>–H. <b>Arrow 2:</b> the electrons stay on O.</p><p class="note">NH<sub>4</sub><sup>+</sup> has no lone pair, so it can’t attack the acid: the reaction <b>can’t run backward</b>, and it uses up a full equivalent of acid.</p>'},
    {t:'Products',b:'<p><b>Butanoic acid</b> + <b>NH<sub>4</sub><sup>+</sup></b>. The amide’s NH<sub>2</sub> was swapped for OH.</p><p class="note">Under base (1. NaOH, H<sub>2</sub>O, heat; 2. H<sub>3</sub>O<sup>+</sup>) it works like saponification, with NH<sub>2</sub><sup>−</sup> leaving and grabbing the acid’s proton at once.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.2},{t:2.5,E:.7,ts:true,label:'TS ‡'},{t:3,E:.35},{t:3.5,E:.45,ts:true},{t:4,E:.25,label:'tetrahedral',small:true},{t:4.5,E:.35,ts:true},{t:5,E:.2},{t:5.5,E:.6,ts:true},{t:6,E:.05},{t:6.5,E:.12,ts:true},{t:7,E:-.6,label:'products',below:true}],
    note:'',foot:'Making NH₄⁺ (step 6) is downhill for good: no way back.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Hp':'Protonating N makes a dead end: the N lone pair is in resonance, so the amide’s O is the basic site.',
       'lp:Oc>atom:Ow':'Take the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    2:{'lp:Ow2>atom:Oc':'Water attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-N>*':'Not yet: first add water. NH₂ can’t leave until it’s protonated.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto the oxygen.'},
    3:{'lp:Ow>atom:Ow2':'Water takes the H, not the oxygen.',
       'bond:Hq-Ow2>atom:Hq':'The O–H electrons stay on oxygen.'},
    4:{'lp:Oc>atom:Hq':'Protonating that OH would let water leave and undo step 2. Protonate the N.',
       'lp:Ow2>atom:Hq':'Protonating that OH would let water leave and undo step 2. Protonate the N.',
       'bond:Hq-Ow>atom:Hq':'The H–O electrons stay on water.'},
    5:{'bond:Cc-Oc>*':'Keep the C–O bonds: NH₃ is the leaving group.',
       'bond:Cc-N>atom:Cc':'The C–N electrons leave with nitrogen.',
       'lp:N>*':'N⁺ has no lone pair. Push from the OH oxygen.'},
    6:{'lp:N>atom:Cc':'Ammonia adding back to the C=O would just undo step 5. Take the proton.',
       'bond:Hr-Ow2>atom:Hr':'The O–H electrons stay on oxygen.'}}}
};
})();
