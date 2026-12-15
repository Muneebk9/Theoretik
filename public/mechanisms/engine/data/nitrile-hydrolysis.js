/* Acidic nitrile hydrolysis, first half: butanenitrile + H3O+ (H2O) -> butanamide (the Ch 20 lesson's example)
   Chemistry notes
   - 1 Protonate the nitrile N (nitrilium ion, still linear). 2 Water adds to the C≡N+ carbon (one π bond goes to N).
     3 A water takes the H off O+ -> imidic acid (HO–C=NH), the enol-like tautomer of an amide.
     4 H3O+ protonates the N. 5 Water takes the O–H proton while the O lone pair makes C=O and the C=N π electrons
     go onto N -> the amide (tautomerization done in two proton moves).
   - With more acid and heat the amide hydrolyzes on to butanoic acid + NH4+: that's the amide-hydrolysis player,
     which starts from this same drawing (C=O up, NH2 lower right).
   - Flat drawing (pitch 0); the nitrile is linear. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var Cc=[0,0,0], Ca=[-0.87,-0.5,0], Cb=[-1.74,0,0], Cd=[-2.61,-0.5,0];
var chain={Cc:Cc,Ca:Ca,Cb:Cb,Cd:Cd};
var q=G.sp3Pair(Ca,Cc,Cb); chain.ha1=G.add(Ca,G.sc(q[0],.62)); chain.ha2=G.add(Ca,G.sc(q[1],.62));
q=G.sp3Pair(Cb,Ca,Cd); chain.hb1=G.add(Cb,G.sc(q[0],.62)); chain.hb2=G.add(Cb,G.sc(q[1],.62));
G.tetra(Cb,Cd,.62,0.3).forEach(function(p,i){chain['hd'+i]=p;});
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
function spread(parent,Ow){var best=null,bs=-1e9;for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),d=function(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1]);};
  var m=Math.min(d(hs[0],hs[1]),d(hs[0],parent),d(hs[1],parent),1.5*d(hs[0],Ow),1.5*d(hs[1],Ow))+0.2*Math.min(hs[0][1],hs[1][1]);if(m>bs){bs=m;best=hs;}}return best;}
function h3o(h,Hpos,deg){var Ow=P(Hpos,deg,HL),hs=spread(Hpos,Ow),o={Ow:Ow,Hw1:hs[0],Hw2:hs[1]};o[h]=Hpos;return o;}
function water(O,a1,a2){return {Ow:O,Hw1:P(O,a1,HL),Hw2:P(O,a2,HL)};}
function w2(O,ar,aq){return {Ow2:O,Hr:P(O,ar,HL),Hq:P(O,aq,HL)};}
/* linear nitrile: C≡N along 30° */
var Nl=P(Cc,30,1);
var W2park=w2([-1.75,1.95,0],160,40);
var S0=st({N:Nl},h3o('Hp',P(Nl,30,1.6),30),W2park);
var S1=st({N:Nl},h3o('Hp',P(Nl,30,1.15),30),W2park);
/* nitrilium; water comes in from the upper left, across the C≡N axis */
var Ow2b=P(Cc,115,1.9), Wat=water([2.75,1.15,0],60,300);
var S2=st({N:Nl,Hp:P(Nl,30,HL)},Wat,w2(Ow2b,160,60));
/* O+ on top, C=N–H lower right; a water takes the right-hand O–H */
var O3=[0,1,0], N3=[0.87,-0.5,0], Hq3=P(O3,30,HL), Ow3=P(Hq3,30,1.15);
var S3=st({N:N3,Hp:P(N3,270,HL),Ow2:O3,Hr:P(O3,150,HL),Hq:Hq3},{Ow:Ow3,Hw1:P(Ow3,80,HL),Hw2:P(Ow3,320,HL)});
/* imidic acid; H3O+ brings the proton to the N lone pair (lower right) */
var Hq4=P(N3,20,1.1);
var S4=st({N:N3,Hp:P(N3,270,HL),Ow2:O3,Hr:P(O3,40,HL)},h3o('Hq',Hq4,20));
/* C=N+H2; the water goes back up to take the O–H */
var Hr5=P(O3,40,HL), Ow5=P(Hr5,40,1.15);
var S5=st({N:N3,Hp:P(N3,270,HL),Hq:P(N3,30,HL),Ow2:O3,Hr:Hr5},{Ow:Ow5,Hw1:P(Ow5,100,HL),Hw2:P(Ow5,340,HL)});
var S6=st({N:N3,Hp:P(N3,270,HL),Hq:P(N3,30,HL),Ow2:O3},h3o('Hr',P(O3,40,1.15),40));

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},N:{el:'N'},Hp:{el:'H'},Hq:{el:'H'},Hr:{el:'H'},
  Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Ow2:{el:'O'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CN, CO, NHp, OwHp, Ow2Hq, OwHq, NHq, Ow2Hr, OwHr} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','N',o.CN],['Cc','Ow2',o.CO],
    ['Hp','N',o.NHp],['Hp','Ow',o.OwHp],['Hq','Ow2',o.Ow2Hq],['Hq','Ow',o.OwHq],['Hq','N',o.NHq],['Hr','Ow2',o.Ow2Hr],['Hr','Ow',o.OwHr],
    ['Hw1','Ow',1],['Hw2','Ow',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1]];}
var B0={CN:3,CO:0,NHp:0,OwHp:1,Ow2Hq:1,OwHq:0,NHq:0,Ow2Hr:1,OwHr:0}, B2=Object.assign({},B0,{NHp:1,OwHp:0}),
    B3=Object.assign({},B2,{CN:2,CO:1}), B4=Object.assign({},B3,{Ow2Hq:0,OwHq:1}), B5=Object.assign({},B4,{OwHq:0,NHq:1}),
    B6=Object.assign({},B5,{Ow2Hr:0,OwHr:1,CO:2,CN:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=260;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Acidic nitrile hydrolysis (to the amide)',
    equation:'butanenitrile &nbsp;<span class="cond">—H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; butanamide &nbsp;<span class="cond">—H<sub>3</sub>O<sup>+</sup>, heat→</span>&nbsp; butanoic acid',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Acidic nitrile hydrolysis mechanism</b>',aria:'Animated mechanism of the acid-catalyzed hydration of butanenitrile: the nitrogen is protonated, water adds to the carbon, and two proton transfers turn the imidic acid into butanamide'},
  view:{width:800,height:430,S:76,cx:370,cy:252,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{N:1,Ow:1,Ow2:2},charges:[['Ow','+']],names:[{text:'butanenitrile',x:300},{text:chem('H_3O^+'),x:580},{text:chem('H_2O'),x:170}]},
    {pos:S1,bonds:bonds(B0),lp:{N:1,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['Hp'],names:[{text:'1. protonate the N',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the nitrile N takes a proton from H₃O⁺',ok:'Arrow 1 is right: that makes the nitrile carbon much more electrophilic.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Ow:2,Ow2:2},charges:[['N','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'nitrilium ion: 2. water adds',x:L}],
     arrows:[{from:'lp:Ow2',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: water attacks the nitrile carbon',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-N',to:'atom:N',bend:1,h:.6,title:'Arrow 2: one π bond goes onto N',ok:'Arrow 2 is right: C≡N⁺ becomes a neutral C=N.'}]},
    {pos:S3,bonds:bonds(B3),lp:{N:1,Ow:2,Ow2:1},charges:[['Ow2','+']],glow:['Hq'],names:[{text:'3. take the H off O⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hq',bend:-1,h:.5,title:'Arrow 1: water takes a proton off O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hq-Ow2',to:'atom:Ow2',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: that gives the imidic acid.'}]},
    {pos:S4,bonds:bonds(B4),lp:{N:1,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['N'],names:[{text:'imidic acid: 4. protonate the N',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hq',bend:1,h:.5,title:'Arrow 1: the N takes a proton from H₃O⁺',ok:'Arrow 1 is right: N is the most basic site of the imidic acid.'},
             {from:'bond:Hq-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Ow:2,Ow2:2},charges:[['N','+',90]],glow:['Hr'],names:[{text:'5. take the O–H',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hr',bend:1,h:.5,title:'Arrow 1: water takes the O–H proton',ok:'Arrow 1 is right.'},
             {from:'bond:Hr-Ow2',to:'bond:Cc-Ow2',bend:1,h:.55,title:'Arrow 2: the O–H electrons make the C=O',ok:'Arrow 2 is right: the O–H electrons stay and form the C=O π bond.'},
             {from:'bond:Cc-N',to:'atom:N',bend:-1,h:.6,title:'Arrow 3: the C=N π electrons go onto N',ok:'Arrow 3 is right: N is neutral again.'}]},
    {pos:S6,bonds:bonds(B6),lp:{N:1,Ow:1,Ow2:2},charges:[['Ow','+']],glow:['Cc','Ow2','N'],names:[{text:'butanamide',x:L},{text:chem('H_3O^+ (back)'),x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butanenitrile</b> (C≡N) in aqueous acid. The acid’s proton is drawn as H<sub>3</sub>O<sup>+</sup>.</p><p>The nitrile adds one water to become an <b>amide</b>; with more heat the amide goes on to the acid.</p>'},
    {t:'1. Protonate the N',b:'<p><b>Arrow 1:</b> the nitrile N lone pair takes a proton. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p>A neutral nitrile is a weak electrophile; the <b>nitrilium ion</b> is a strong one.</p>'},
    {t:'2. Water adds',b:'<p><b>Arrow 1:</b> water attacks the nitrile carbon. <b>Arrow 2:</b> one of the π bonds goes onto N.</p>'},
    {t:'3. Deprotonate O⁺',b:'<p><b>Arrow 1:</b> a water takes the H off O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on O.</p><p>This is an <b>imidic acid</b>, HO–C=NH: the amide’s tautomer, the way an enol is a ketone’s.</p>'},
    {t:'4. Protonate the N',b:'<p><b>Arrow 1:</b> the N takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the electrons stay on water.</p>'},
    {t:'5. Deprotonate the O',b:'<p><b>Arrow 1:</b> water takes the O–H proton. <b>Arrow 2:</b> those electrons make the C=O. <b>Arrow 3:</b> the C=N π electrons go onto N.</p><p>Steps 4–5 are a tautomerization: H moved from O to N.</p>'},
    {t:'Amide',b:'<p><b>Butanamide</b>, and H<sub>3</sub>O<sup>+</sup> is back.</p><p class="note">With more acid and heat the amide hydrolyzes on to <b>butanoic acid + NH<sub>4</sub><sup>+</sup></b>: see the amide hydrolysis mechanism, which starts from this exact drawing.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'nitrile',below:true},{t:1,E:0},{t:1.5,E:.35,ts:true},{t:2,E:.3},{t:2.5,E:.75,ts:true,label:'TS ‡'},{t:3,E:.35},{t:3.5,E:.45,ts:true},{t:4,E:.15,label:'imidic acid',small:true},{t:4.5,E:.3,ts:true},{t:5,E:.2},{t:5.5,E:.3,ts:true},{t:6,E:-.4,label:'amide',below:true}],
    note:'',foot:'The amide is more stable than its imidic acid tautomer.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Ow':'Take the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    2:{'lp:Ow2>atom:N':'Water attacks the carbon, not the N⁺.',
       'bond:Cc-N>atom:Cc':'The π electrons go onto nitrogen.'},
    3:{'lp:Ow>atom:Ow2':'Water takes the H, not the oxygen.',
       'bond:Hq-Ow2>atom:Hq':'The O–H electrons stay on oxygen.'},
    4:{'lp:Ow2>atom:Hq':'Protonating the OH would just let water leave and undo step 2. Protonate the N.',
       'bond:Hq-Ow>atom:Hq':'The H–O electrons stay on water.'},
    5:{'bond:Hr-Ow2>atom:Ow2':'Those electrons don’t just stay on O: they make the C=O π bond.',
       'bond:Cc-N>atom:Cc':'The C=N π electrons go onto nitrogen.',
       'lp:Ow>atom:Hp':'Take the O–H proton: the N–H’s stay to make the amide NH₂.'}}}
};
})();
