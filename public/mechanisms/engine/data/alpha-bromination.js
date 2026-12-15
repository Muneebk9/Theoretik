/* Acid-catalyzed α-bromination: 2-methylcyclohexanone + Br2, H3O+ (acetic acid) -> 2-bromo-2-methylcyclohexanone + HBr
   Chemistry notes (the Ch 21 lesson's own example)
   - Step 1: the C=O oxygen takes H+ from H3O+ (protonated ketone).
   - Step 2: water removes an α-H. Under acid the MORE substituted enol forms (C1=C2, next to the methyl), which is why
     the Br ends up on C2. Three arrows: water -> α-H, C–H electrons -> C=C, C=O+ π electrons -> O.
   - Step 3: the enol C=C attacks Br2 (O lone pair pushes); Br− leaves -> protonated α-bromo ketone.
   - Step 4: water removes the O–H proton -> product; H3O+ comes back (acid catalyst). Only ONE Br adds under acid: the
     Br pulls electron density from the C=O, so the protonation that starts the next round is slower.
   - Flat ring (never a chair). C2's front/back pair is splayed so both stay readable: the α-H (wedge) then the Br (wedge)
     point right, the methyl behind points up right. The product is racemic; one enantiomer is drawn. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var RC=[0,-1,0], ring={};
['C1','C2','C3','C4','C5','C6'].forEach(function(id,i){ring[id]=P(RC,90-60*i,1);});
var nb={C3:['C2','C4'],C4:['C3','C5'],C5:['C4','C6'],C6:['C5','C1']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
var C2=ring.C2, O0=[0,1,0];
function xyz(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r)*0.58,Math.sin(r)*0.58,z]);}
var FRONT=xyz(-10,0.81), BACK=xyz(70,-0.81);
var Ha0=G.add(C2,G.sc(FRONT,.95)), MeT=G.add(C2,G.sc(BACK,1)), MeP=P(C2,30,1);
function methyl(p){G.tetra(p.C2,p.Me,.62,0.4).forEach(function(x,i){p['hm'+i]=x;});}
/* water with its two H's turned to keep the labels clear (2D, pitch 0) */
function water(Ow,parent,pre,s,lim){var best=null,bs=-1e9,others=['C1','C2','C3','O','Me','Ha','Hp','Br1','Br2'].map(function(k){return s[k];}).filter(function(x){return x&&x!==parent;});
  for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),m=Math.min(d2(hs[0],hs[1]),d2(hs[0],parent),d2(hs[1],parent),d2(hs[0],Ow)*1.4,d2(hs[1],Ow)*1.4);
    others.forEach(function(x){m=Math.min(m,d2(hs[0],x),d2(hs[1],x));});
    var top=Math.max(hs[0][1],hs[1][1]),bot=Math.min(hs[0][1],hs[1][1]);if(top>(lim||2.4))m-=(top-(lim||2.4))*3;if(bot<-2.3)m-=(-2.3-bot)*3;
    if(m>bs){bs=m;best=hs;}}
  s[pre]=Ow;s[pre==='Ow'?'Hw1':'Hx1']=best[0];s[pre==='Ow'?'Hw2':'Hx2']=best[1];return s;}
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);methyl(p);return p;}
/* second water (the last base) parked off to the upper left, hidden until step 4 */
function w2(s,Ow2,Hp){return water(Ow2,Hp||G.add(Ow2,[-0.8,0,0]),'Ow2',s);}
var BR0={Br1:[2.55,-1.8,0],Br2:[4.0,-1.8,0]};
var OwFar=[-2.4,1.6,0];
/* S0, S1: H3O+ comes in at the C=O oxygen from the upper right */
var Hp0=P(O0,30,1.6), Hp1=P(O0,30,1.05);
function s01(Hp){var s=st({O:O0,Ha:Ha0,Me:MeT,Hp:Hp},BR0);water(P(Hp,30,HL),Hp,'Ow',s,2.5);return w2(s,OwFar);}
var S0=s01(Hp0), S1=s01(Hp1);
/* S2, S3: protonated ketone; the water moves down to the α-H on C2 */
var HpO=P(O0,30,HL), Ow3=G.add(Ha0,G.sc(n([0.9,-0.25,0]),1.25)); Ow3[2]=Ha0[2];
var S2=w2(water(P(Hp1,30,HL),Hp1,'Ow',st({O:O0,Ha:Ha0,Me:MeT,Hp:HpO},BR0),2.5),OwFar);
var S3=w2(water(Ow3,Ha0,'Ow',st({O:O0,Ha:Ha0,Me:MeT,Hp:HpO},BR0)),OwFar);
/* S4: enol (C1=C2, methyl now in the page); the new H3O+ drifts up right. S5: Br2 comes in at C2 from the front */
var HaP=[2.15,1.05,0];
var S4=w2(water(P(HaP,40,HL),HaP,'Ow',st({O:O0,Ha:HaP,Me:MeP,Hp:HpO},BR0)),OwFar);
var dB=n([0.75,-0.35,0.55]), Br1n=G.add(C2,G.sc(dB,1.75));
var S5=w2(water(P(HaP,40,HL),HaP,'Ow',st({O:O0,Ha:HaP,Me:MeP,Hp:HpO,Br1:Br1n,Br2:G.add(Br1n,G.sc(dB,1.45))})),OwFar);
/* S6: protonated α-bromo ketone: Br on the wedge, methyl to the back; Br− drifts down right */
var BrW=G.add(C2,G.sc(FRONT,1.15)), BrM=[2.5,-1.75,0];
var S6=w2(water(P(HaP,40,HL),HaP,'Ow',st({O:O0,Ha:HaP,Me:MeT,Hp:HpO,Br1:BrW,Br2:BrM})),OwFar);
/* S7: a second water takes the O–H proton; S8: done */
var Ow7=P(HpO,150,1.2);
var S7=w2(Object.assign({},S6),Ow7,HpO); Object.assign(S7,{Ow:S6.Ow,Hw1:S6.Hw1,Hw2:S6.Hw2});
var Ow8=P(HpO,150,0.95), Hp8=P(Ow8,330,HL);
var S8=w2(Object.assign({},S6,{Hp:Hp8}),Ow8,Hp8); Object.assign(S8,{Ow:S6.Ow,Hw1:S6.Hw1,Hw2:S6.Hw2});

var atoms={O:{el:'O'},Me:{el:'C',label:''},Ha:{el:'H'},Hp:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Ow2:{el:'O'},Hx1:{el:'H'},Hx2:{el:'H'},Br1:{el:'Br'},Br2:{el:'Br'}};
['C1','C2','C3','C4','C5','C6'].forEach(function(c){atoms[c]={el:'C',label:''};});
['hC3a','hC3b','hC4a','hC4b','hC5a','hC5b','hC6a','hC6b','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, OHp, OwHp, C12, C2Ha, OwHa, C2Br, BrBr, O2Hp} */
  var b=[['C1','C2',o.C12,{inner:RC}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],['C1','O',o.CO],
    ['C2','Me',1,{stereo:1}],['C2','Ha',o.C2Ha,{stereo:1}],['Ha','Ow',o.OwHa],['Hp','O',o.OHp],['Hp','Ow',o.OwHp],['Hp','Ow2',o.O2Hp],
    ['C2','Br1',o.C2Br,{stereo:1}],['Br1','Br2',o.BrBr],['Hw1','Ow',1],['Hw2','Ow',1],['Hx1','Ow2',1],['Hx2','Ow2',1],['Me','hm0',1],['Me','hm1',1],['Me','hm2',1]];
  ['C3','C4','C5','C6'].forEach(function(c){b.push([c,'h'+c+'a',1]);b.push([c,'h'+c+'b',1]);});
  return b;}
var B0={CO:2,OHp:0,OwHp:1,C12:1,C2Ha:1,OwHa:0,C2Br:0,BrBr:1,O2Hp:0}, B2=Object.assign({},B0,{OHp:1,OwHp:0}), B4=Object.assign({},B2,{CO:1,C12:2,C2Ha:0,OwHa:1}),
    B6=Object.assign({},B4,{CO:2,C12:1,C2Br:1,BrBr:0}), B8=Object.assign({},B6,{OHp:0,O2Hp:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var W2=['Ow2','Hx1','Hx2'], L=170;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Acid-catalyzed α-bromination',
    equation:'2-methylcyclohexanone &nbsp;<span class="cond">—Br<sub>2</sub>, H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; 2-bromo-2-methylcyclohexanone + HBr',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Acid-catalyzed α-bromination mechanism</b>',aria:'Animated mechanism of acid-catalyzed alpha bromination: the ketone is protonated, water removes an alpha hydrogen to give the more substituted enol, the enol attacks bromine, and water removes the O-H proton'},
  view:{width:800,height:430,S:76,cx:330,cy:232,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:W2,lp:{O:2,Ow:1,Br1:3,Br2:3},charges:[['Ow','+']],names:[{text:'2-methylcyclohexanone',x:L},{text:chem('H_3O^+'),x:440},{text:chem('Br_2'),x:720}]},
    {pos:S1,bonds:bonds(B0),hide:W2,lp:{O:2,Ow:1,Br1:3,Br2:3},charges:[['Ow','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:O',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton from H₃O⁺',ok:'Arrow 1 is right: that makes the C=O much more electron-poor.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S2,bonds:bonds(B2),hide:W2,lp:{O:1,Ow:2,Br1:3,Br2:3},charges:[['O','+']],glow:['O'],names:[{text:'protonated ketone',x:L}]},
    {pos:S3,bonds:bonds(B2),hide:W2,lp:{O:1,Ow:2,Br1:3,Br2:3},charges:[['O','+']],glow:['Ha'],names:[{text:'2. water takes the α-H on C2',x:L+30}],
     arrows:[{from:'lp:Ow',to:'atom:Ha',bend:1,h:.5,title:'Arrow 1: water takes the α-H on C2',ok:'Arrow 1 is right: under acid the more substituted enol forms.'},
             {from:'bond:C2-Ha',to:'bond:C1-C2',bend:-1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right.'},
             {from:'bond:C1-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto the positive oxygen',ok:'Arrow 3 is right: O is neutral again, as an OH.'}]},
    {pos:S4,bonds:bonds(B4),hide:W2,lp:{O:2,Ow:1,Br1:3,Br2:3},charges:[['Ow','+']],glow:['C1','C2'],names:[{text:'enol (more substituted)',x:L},{text:chem('H_3O^+'),x:440}]},
    {pos:S5,bonds:bonds(B4),hide:W2,lp:{O:2,Ow:1,Br1:3,Br2:3},charges:[['Ow','+']],glow:['C2','Br1'],names:[{text:'3. the enol attacks Br₂',x:L}],
     arrows:[{from:'lp:O',to:'bond:C1-O',bend:-1,h:.6,title:'Arrow 1: the O lone pair pushes in to make C=O',ok:'Arrow 1 is right: the OH oxygen pushes electrons toward the C=C.'},
             {from:'bond:C1-C2',to:'atom:Br1',bend:1,h:.5,title:'Arrow 2: the C=C attacks the nearer Br',ok:'Arrow 2 is right: the enol carbon bonds to Br.'},
             {from:'bond:Br1-Br2',to:'atom:Br2',bend:1,h:.55,title:'Arrow 3: the Br–Br electrons go to the far Br',ok:'Arrow 3 is right: bromide leaves.'}]},
    {pos:S6,bonds:bonds(B6),lp:{O:1,Ow:1,Br1:3,Br2:4,Ow2:2},charges:[['O','+'],['Ow','+'],['Br2','-']],glow:['Br1'],names:[{text:'protonated α-bromo ketone',x:L+20},{text:chem('Br^−'),x:540}]},
    {pos:S7,bonds:bonds(B6),lp:{O:1,Ow:1,Br1:3,Br2:4,Ow2:2},charges:[['O','+'],['Ow','+'],['Br2','-']],glow:['Hp'],names:[{text:'4. remove the O–H proton',x:L+20}],
     arrows:[{from:'lp:Ow2',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: water takes the H off the positive oxygen',ok:'Arrow 1 is right.'},
             {from:'bond:Hp-O',to:'atom:O',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the C=O is neutral again.'}]},
    {pos:S8,bonds:bonds(B8),lp:{O:2,Ow:1,Br1:3,Br2:4,Ow2:1},charges:[['Ow','+'],['Ow2','+'],['Br2','-']],glow:['Br1','C2'],names:[{text:'2-bromo-2-methylcyclohexanone',x:L+40},{text:chem('H_3O^+ + Br^− (HBr)'),x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylcyclohexanone</b>, <b>Br<sub>2</sub></b> and an acid (here drawn as H<sub>3</sub>O<sup>+</sup>; acetic acid or HBr also work).</p><p>Under acid the ketone reacts through its <b>enol</b>.</p>'},
    {t:'Step 1: protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes H<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p>'},
    {t:'Protonated ketone',b:'<p>The positive charge makes the α-H’s more acidic, so even water can remove one.</p>'},
    {t:'Step 2: make the enol',b:'<p><b>Arrow 1:</b> water takes the α-H on <b>C2</b> (the carbon with the methyl). <b>Arrow 2:</b> the C–H electrons make C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p>Under acid the <b>more substituted</b> enol (the more stable alkene) is favored.</p>'},
    {t:'Enol',b:'<p>The enol C=C is electron-rich: the OH lone pair pushes into it. It is the nucleophile in the next step.</p>'},
    {t:'Step 3: the enol attacks Br₂',b:'<p><b>Arrow 1:</b> the O lone pair pushes in. <b>Arrow 2:</b> the C=C attacks the nearer Br. <b>Arrow 3:</b> the Br–Br electrons leave with the far Br, as Br<sup>−</sup>.</p>'},
    {t:'Protonated α-bromo ketone',b:'<p>Br is now on C2, next to the methyl.</p>'},
    {t:'Step 4: remove the O–H proton',b:'<p><b>Arrow 1:</b> water takes the H off the positive oxygen. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Product',b:'<p><b>2-Bromo-2-methylcyclohexanone</b> + HBr. The acid is regenerated: it is a <b>catalyst</b>.</p><p class="note">Under acid only <b>one</b> Br adds: the Br pulls electrons from the C=O, so step 1 gets slower. Under base, each Br makes the next α-H <b>more</b> acidic, so it keeps going.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.2,ts:true},{t:2,E:.1},{t:3,E:.1},{t:3.5,E:.75,ts:true,label:'TS ‡'},{t:4,E:.4,label:'enol',small:true},{t:5,E:.4},{t:5.5,E:.6,ts:true},{t:6,E:.2},{t:7,E:.2},{t:7.5,E:.3,ts:true},{t:8,E:-.35,label:'product',below:true}],
    note:'',foot:'Making the enol (step 2) is the slow step: the rate doesn’t depend on [Br₂].'},
  practice:{mistakes:{
    1:{'bond:C1-O>atom:Hp':'Start from an oxygen lone pair: the lone pair takes the proton, and the C=O stays.',
       'lp:O>atom:Ow':'Take the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    3:{'lp:Ow>atom:C1':'Water adding to the C=O carbon makes a hydrate. Here it acts as a base: take the α-H.',
       'bond:C2-Ha>atom:Ha':'The C–H electrons stay and make the C=C; only the proton moves.',
       'bond:C1-O>atom:C1':'The π electrons go onto the positive oxygen.'},
    5:{'lp:O>atom:Br1':'The enol reacts through carbon: let the C=C attack Br, with the O lone pair pushing.',
       'bond:C1-C2>atom:Br2':'Attack the nearer Br; the far one leaves as Br⁻.',
       'bond:Br1-Br2>atom:Br1':'The Br–Br electrons go to the far Br, which leaves.'},
    7:{'lp:Br2>atom:Hp':'Bromide is a very weak base; here water takes the proton.',
       'lp:Ow2>atom:O':'Water takes the H, not the oxygen.',
       'bond:Hp-O>atom:Hp':'The O–H electrons stay on oxygen.'}}}
};
})();
