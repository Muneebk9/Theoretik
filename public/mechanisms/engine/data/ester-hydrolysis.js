/* Acidic ester hydrolysis: ethyl butanoate + H3O+ (excess H2O) <=> butanoic acid + ethanol (the Ch 20 lesson's example)
   Chemistry notes
   - Fischer esterification run backward, same six steps: 1 protonate the C=O; 2 water adds to the C=O carbon;
     3 a water takes the H off the new O+; 4 H3O+ protonates the OEt (making ethanol a leaving group);
     5 an OH lone pair re-forms C=O and ethanol leaves; 6 water takes the last H+ off the C=O+–H, so H3O+ is back.
   - Every step is reversible; a large excess of water pushes it toward the acid (Le Chatelier). Saponification is the
     one-way basic version.
   - Flat drawing (pitch 0). In the tetrahedral intermediate the new O is on a wedge and the old O on a dash. The O
     that pushes ethanol out is the new one, so the finished acid has C=O lower right and OH on top (as in the amide
     hydrolysis player). */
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
/* ester O–CH2CH3 in the page (zigzag to the right); the ethyl H's are 3D-only */
function et(O,a){var C1=P(O,a,1),C2=P(C1,a-60,1),o={N:O,Ce1:C1,Ce2:C2},sp=G.sp3Pair(C1,O,C2);
  o.he1=G.add(C1,G.sc(sp[0],.62));o.he2=G.add(C1,G.sc(sp[1],.62));G.tetra(C1,C2,.62,0.3).forEach(function(p,i){o['hf'+i]=p;});return o;}
var NH0=et(N0,30);
var W2park=w2([1.9,-1.85,0],20,160);
var Hp1=P(UP,20,1.15), S0=st({Oc:UP},NH0,h3o('Hp',P(UP,20,1.6),[0.94,0.34,0]),W2park);
var S1=st({Oc:UP},NH0,h3o('Hp',Hp1,[0.94,0.34,0]),W2park);
/* protonated amide; water comes in from the front upper right; the old H3O+ (now water) waits at the right */
var FRONT=n([0.5,0.55,0.67]), BACK=n([-0.5,0.55,-0.67]);
var Ow2b=G.add(Cc,G.sc(FRONT,2.05)), Wat1=water([2.95,1.05,0],30,150);
var S2=st({Oc:UP,Hp:P(UP,150,HL)},NH0,Wat1,w2(Ow2b,90,10));
/* tetrahedral: new O (wedge) has 2 H's; the water takes the right-hand one */
var Ow2t=G.add(Cc,G.sc(FRONT,1.15)), Oct=G.add(Cc,G.sc(BACK,1.15)), Hpt=Pz(Oct,150,HL);
var Hqt=Pz(Ow2t,10,HL), Owt=Pz(Hqt,10,1.15);
var NHt=et(N0,30);
var S3=st({Oc:Oct,Hp:Hpt},NHt,{Ow:Owt,Hw1:P(Owt,60,HL),Hw2:P(Owt,300,HL)},{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL),Hq:Hqt});
/* H3O+ carries that H down to the NH2 */
var Hq4=P(N0,-35,1.1), S4=st({Oc:Oct,Hp:Hpt},NHt,h3o('Hq',Hq4,[0.82,-0.57,0]),{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL)});
var Ow4=S4.Ow;
var S5=st({Oc:Oct,Hp:Hpt},NHt,{Hq:P(N0,-35,HL)},water(Ow4,0,240),{Ow2:Ow2t,Hr:Pz(Ow2t,95,HL)});
/* the new O now carries the C=O+; ethanol has left up and right; the water comes for that O–H */
var OcF=UP, Ow2F=[0.87,-0.5,0], HrF=P(Ow2F,-10,HL), OeF=[2.75,1.25,0], EtOH=Object.assign(et(OeF,20),{Hq:P(OeF,200,HL)});
var Ow6=P(HrF,-10,1.15);
var S6=st({Oc:OcF,Hp:P(OcF,150,HL),Ow2:Ow2F,Hr:HrF},EtOH,{Ow:Ow6,Hw1:P(Ow6,60,HL),Hw2:P(Ow6,280,HL)});
var S7=st({Oc:OcF,Hp:P(OcF,150,HL),Ow2:Ow2F},EtOH,h3o('Hr',P(Ow2F,-10,1.15),[0.98,-0.17,0]));

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},Oc:{el:'O'},N:{el:'O'},Ce1:{el:'C',label:''},Ce2:{el:'C',label:''},
  Hp:{el:'H'},Hq:{el:'H'},Hr:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Ow2:{el:'O'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2','he1','he2','hf0','hf1','hf2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CN, COw2, OcHp, OwHp, Ow2Hq, OwHq, NHq, Ow2Hr, NHr} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','Oc',o.CO,{stereo:1}],['Cc','N',o.CN],['Cc','Ow2',o.COw2,{stereo:1}],
    ['N','Ce1',1],['Ce1','Ce2',1],['Ce1','he1',1],['Ce1','he2',1],['Ce2','hf0',1],['Ce2','hf1',1],['Ce2','hf2',1],['Hp','Oc',o.OcHp],['Hp','Ow',o.OwHp],['Hq','Ow2',o.Ow2Hq],['Hq','Ow',o.OwHq],['Hq','N',o.NHq],['Hr','Ow2',o.Ow2Hr],['Hr','Ow',o.OwHr],
    ['Hw1','Ow',1],['Hw2','Ow',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1]];}
var B0={CO:2,CN:1,COw2:0,OcHp:0,OwHp:1,Ow2Hq:1,OwHq:0,NHq:0,Ow2Hr:1,OwHr:0}, B2=Object.assign({},B0,{OcHp:1,OwHp:0}),
    B3=Object.assign({},B2,{CO:1,COw2:1}), B4=Object.assign({},B3,{Ow2Hq:0,OwHq:1}), B5=Object.assign({},B4,{OwHq:0,NHq:1}),
    B6=Object.assign({},B5,{CN:0,COw2:2,CO:1}), B7=Object.assign({},B6,{COw2:2,Ow2Hr:0,OwHr:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=250;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Acidic ester hydrolysis',
    equation:'ethyl butanoate + H<sub>2</sub>O &nbsp;<span class="cond">⇌ H<sub>3</sub>O<sup>+</sup></span>&nbsp; butanoic acid + ethanol',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Acidic ester hydrolysis mechanism</b>',aria:'Animated mechanism of the acid-catalyzed hydrolysis of ethyl butanoate: the carbonyl is protonated, water adds, a proton moves to the ethoxy oxygen, ethanol leaves, and water takes the last proton so the acid catalyst is regenerated'},
  view:{width:800,height:430,S:76,cx:350,cy:208,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,N:2,Ow:1,Ow2:2},charges:[['Ow','+']],names:[{text:'ethyl butanoate',x:L},{text:chem('H_3O^+'),x:560},{text:chem('H_2O'),x:470}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,N:2,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton from H₃O⁺',ok:'Arrow 1 is right: the protonated C=O is a much better electrophile.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:1,N:2,Ow:2,Ow2:2},charges:[['Oc','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'2. water adds',x:L}],
     arrows:[{from:'lp:Ow2',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: water attacks the carbonyl carbon',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto O⁺',ok:'Arrow 2 is right: it becomes a neutral OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,N:2,Ow:2,Ow2:1},charges:[['Ow2','+']],glow:['Hq'],names:[{text:'3. take the H off O⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hq',bend:1,h:.5,title:'Arrow 1: water takes a proton off O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hq-Ow2',to:'atom:Ow2',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the tetrahedral intermediate is neutral.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,N:2,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['N'],names:[{text:'4. protonate the OEt',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hq',bend:-1,h:.5,title:'Arrow 1: the OEt oxygen takes a proton from H₃O⁺',ok:'Arrow 1 is right: ethanol can leave; ethoxide can’t (not under acid).'},
             {from:'bond:Hq-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:2,N:1,Ow:2,Ow2:2},charges:[['N','+',90]],glow:['N'],names:[{text:'5. ethanol leaves',x:L}],
     arrows:[{from:'lp:Ow2',to:'bond:Cc-Ow2',bend:1,h:.6,title:'Arrow 1: an OH lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes the ethanol out.'},
             {from:'bond:Cc-N',to:'atom:N',bend:-1,h:.55,title:'Arrow 2: the C–O electrons leave with ethanol',ok:'Arrow 2 is right: ethanol leaves as a neutral molecule.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:2,N:2,Ow:2,Ow2:1},charges:[['Ow2','+']],glow:['Hr'],names:[{text:'6. deprotonate',x:L},{text:'ethanol',x:600}],
     arrows:[{from:'lp:Ow',to:'atom:Hr',bend:-1,h:.5,title:'Arrow 1: water takes the proton off the C=O⁺–H',ok:'Arrow 1 is right.'},
             {from:'bond:Hr-Ow2',to:'atom:Ow2',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: that leaves the neutral acid, and H₃O⁺ is back.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Oc:2,N:2,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['Cc'],names:[{text:'butanoic acid',x:L},{text:'ethanol',x:600},{text:chem('H_3O^+ (back)'),x:470}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Ethyl butanoate</b> in water with an acid catalyst. The acid’s proton is drawn as H<sub>3</sub>O<sup>+</sup>; a second water will add.</p><p>This is <b>Fischer esterification run backward</b>.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes a proton. <b>Arrow 2:</b> the H–O electrons stay on water.</p>'},
    {t:'2. Water adds',b:'<p><b>Arrow 1:</b> water attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto O<sup>+</sup>.</p>'},
    {t:'3. Deprotonate O⁺',b:'<p><b>Arrow 1:</b> water takes the H off the new O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on O.</p><p>This is the neutral <b>tetrahedral intermediate</b>, the same one Fischer esterification goes through.</p>'},
    {t:'4. Protonate the OEt',b:'<p><b>Arrow 1:</b> the OEt oxygen takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on water.</p><p>Ethoxide is a poor leaving group; <b>ethanol</b> is a good one.</p>'},
    {t:'5. Ethanol leaves',b:'<p><b>Arrow 1:</b> an OH lone pair re-forms the C=O. <b>Arrow 2:</b> the C–O bond breaks and <b>ethanol</b> leaves.</p>'},
    {t:'6. Deprotonate',b:'<p><b>Arrow 1:</b> water takes the H off the C=O<sup>+</sup>–H. <b>Arrow 2:</b> the electrons stay on O.</p><p>H<sub>3</sub>O<sup>+</sup> is back: the acid is a <b>catalyst</b>.</p>'},
    {t:'Products',b:'<p><b>Butanoic acid</b> + <b>ethanol</b>. The ester’s OEt was swapped for OH.</p><p class="note">Every step is reversible. Lots of water pushes it to the acid; lots of alcohol (Fischer) pushes it back to the ester. For a one-way hydrolysis, use base: <b>saponification</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.2},{t:2.5,E:.65,ts:true,label:'TS ‡'},{t:3,E:.35},{t:3.5,E:.45,ts:true},{t:4,E:.2,label:'tetrahedral',small:true},{t:4.5,E:.3,ts:true},{t:5,E:.25},{t:5.5,E:.6,ts:true},{t:6,E:.2},{t:6.5,E:.28,ts:true},{t:7,E:-.05,label:'products',below:true}],
    note:'',foot:'All steps reversible: excess water drives it toward the acid.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Hp':'Protonate the C=O oxygen first: that is what makes the carbonyl carbon electrophilic.',
       'lp:Oc>atom:Ow':'Take the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    2:{'lp:Ow2>atom:Oc':'Water attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-N>*':'Not yet: first add water. The OEt can’t leave until it’s protonated.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto the oxygen.'},
    3:{'lp:Ow>atom:Ow2':'Water takes the H, not the oxygen.',
       'bond:Hq-Ow2>atom:Hq':'The O–H electrons stay on oxygen.'},
    4:{'lp:Oc>atom:Hq':'Protonating that OH would let water leave and undo step 2. Protonate the OEt.',
       'lp:Ow2>atom:Hq':'Protonating that OH would let water leave and undo step 2. Protonate the OEt.',
       'bond:Hq-Ow>atom:Hq':'The H–O electrons stay on water.'},
    5:{'bond:Cc-Oc>*':'Keep that C–O bond: ethanol is the leaving group.',
       'bond:Cc-N>atom:Cc':'The C–O electrons leave with ethanol’s oxygen.'},
    6:{'lp:N>atom:Hr':'Ethanol could take it, but water is far more plentiful here. Use the water.',
       'bond:Hr-Ow2>atom:Hr':'The O–H electrons stay on oxygen.'}}}
};
})();
