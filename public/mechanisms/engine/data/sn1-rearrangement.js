/* SN1 with a 1,2-hydride shift: 2-bromo-3-methylbutane + H2O (solvolysis) -> 2-methylbutan-2-ol + H3O+ + Br-
   Added Dec 17 (source check: carbocation rearrangement is taught in Ch 7 sections 03 and 05 but had no player).
   Chemistry notes
   - Chain C1-C2-C3-C4 drawn as a flat zigzag in the page; C5 is the methyl on C3.
   - Reactant: at C2, Br on a dash (back) and its H on a wedge (hidden in skeletal). At C3, the H that will move (Hs) on a
     wedge (front) and the C5 methyl on a dash (back).
   - Step 1, ionization: Br- leaves -> 2° carbocation at C2, sp2, empty p orbital perpendicular to the page (along z).
     The C3-H bond on the front face lines up with that p orbital, which is what lets it shift.
   - Step 2, 1,2-hydride shift: the C3-H bond electrons (H and both electrons) move to C2. C2 becomes CH2, C3 becomes a
     3° carbocation (C2, C4, C5 in the page, p along z). 2° -> 3° is downhill, so the shift is fast.
   - Step 3: water attacks the 3° carbon (front face shown) -> oxonium ion. C3 in the product is not a stereocenter
     (two methyls), so either face gives the same alcohol.
   - Step 4: a second water takes the proton -> 2-methylbutan-2-ol + H3O+. Br- is a spectator after step 1.
   - Unrearranged 3-methylbutan-2-ol is at most minor; E1 alkenes also form from the same cations (noted in the text).
   Flat chain, ACS proportions; wedge = toward the viewer. */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82;
function n(v){return G.norm(v);}
function on(o,deg,len,z){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,z==null?o[2]:z];}
/* zigzag, bond length 1 */
var C1=[-1.3,-0.25,0], C2=[-0.433,0.25,0], C3=[0.433,-0.25,0], C4=[1.3,0.25,0];
/* the front/back pairs are splayed left/right so they don't project onto the same 2D spot at pitch 0 */
var UPF=n([0.45,0.55,0.7]), UPB=n([-0.45,0.55,-0.7]), DNF=n([-0.45,-0.55,0.7]), DNB=n([0.45,-0.55,-0.7]);
/* reactant */
var Br0=G.add(C2,G.sc(UPB,1.2)), H2a=G.add(C2,G.sc(UPF,.62));
var Hs0=G.add(C3,G.sc(DNF,.75)), C5a=G.add(C3,DNB);
/* 2° cation: C2 trigonal, its H in the page (straight up); Br- drifts up and to the back left */
var H2b=G.add(C2,[0,.62,0]), BrIon=[-1.9,1.5,-0.5];
/* hydride on C2 (front, up), H2 behind; C3 trigonal with C5 straight down in the page */
var Hs1=G.add(C2,G.sc(UPF,.75)), H2c=G.add(C2,G.sc(UPB,.62)), C5b=G.add(C3,[0,-1,0]);
/* product: OH on the front face of C3 (down-front), C5 pushed to the back (down-back) */
var Ob=G.add(C3,DNF), C5c=G.add(C3,DNB);
/* water 1: parked down right, then over the front lobe of C3's p orbital */
var W1far=[2.35,-1.3,0.2], W1near=G.add(C3,[-0.95,-1.15,1.3]);
/* water 2: parked to the right, then next to the oxonium H */
var W2far=[2.9,-0.55,0];
function methyl(c,m,ph){var h=G.tetra(c,m,.62,ph||0.4);return h;}
function wat(O,a1,a2,idO,i1,i2){var o={};o[idO]=O;o[i1]=on(O,a1,OH);o[i2]=on(O,a2,OH);return o;}
function st(o){var p={C1:C1,C2:C2,C3:C3,C4:C4};
  methyl(C2,C1,0.2).forEach(function(h,i){p['h1'+i]=h;});
  methyl(C3,C4,0.9).forEach(function(h,i){p['h4'+i]=h;});
  for(var k in o)p[k]=o[k];
  methyl(C3,p.C5,0.5).forEach(function(h,i){p['h5'+i]=h;});
  return p;}
var W1=wat(W1far,60,170,'O1','Ha','Hb'), W2=wat(W2far,20,150,'O2','Hc','Hd');
var S0=st(Object.assign({Br:Br0,H2:H2a,Hs:Hs0,C5:C5a},W1,W2));
var S2=st(Object.assign({Br:BrIon,H2:H2b,Hs:Hs0,C5:C5a},W1,W2));
var S4=st(Object.assign({Br:BrIon,H2:H2c,Hs:Hs1,C5:C5b},W1,W2));
var S5=st(Object.assign({Br:BrIon,H2:H2c,Hs:Hs1,C5:C5b},wat(W1near,-20,200,'O1','Ha','Hb'),W2));
/* oxonium: Ha points right toward water 2, Hb down */
var HaOx=on(Ob,-45,OH), HbOx=on(Ob,200,OH);
var S6=st(Object.assign({Br:BrIon,H2:H2c,Hs:Hs1,C5:C5c,O1:Ob,Ha:HaOx,Hb:HbOx},W2));
var O2near=on(HaOx,-15,1.05,HaOx[2]);
var O2prod=on(Ob,-30,OH+1.15,Ob[2]), HaProd=on(O2prod,150,OH,O2prod[2]);
var S7=st(Object.assign({Br:BrIon,H2:H2c,Hs:Hs1,C5:C5c,O1:Ob,Ha:HaOx,Hb:HbOx},wat(O2near,70,-30,'O2','Hc','Hd')));
var S8=st(Object.assign({Br:BrIon,H2:H2c,Hs:Hs1,C5:C5c,O1:Ob,Ha:HaProd,Hb:HbOx},wat(O2prod,70,-30,'O2','Hc','Hd')));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},
  Br:{el:'Br'},H2:{el:'H',skel:false},Hs:{el:'H'},O1:{el:'O'},Ha:{el:'H'},Hb:{el:'H'},O2:{el:'O'},Hc:{el:'H'},Hd:{el:'H'}};
['h10','h11','h12','h40','h41','h42','h50','h51','h52'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CBr, H3, H2s, CO, OHa, O2Ha} */
  return [['C1','C2',1],['C2','C3',1],['C3','C4',1],['C3','C5',1,{stereo:1}],
    ['C2','Br',o.CBr,{stereo:1}],['C2','H2',1,{stereo:1}],['C3','Hs',o.H3,{stereo:1}],['C2','Hs',o.H2s,{stereo:1}],
    ['C3','O1',o.CO,{stereo:1}],['O1','Ha',o.OHa],['O2','Ha',o.O2Ha],['O1','Hb',1],['O2','Hc',1],['O2','Hd',1],
    ['C1','h10',1],['C1','h11',1],['C1','h12',1],['C4','h40',1],['C4','h41',1],['C4','h42',1],['C5','h50',1],['C5','h51',1],['C5','h52',1]];}
var B0={CBr:1,H3:1,H2s:0,CO:0,OHa:1,O2Ha:0}, B2=Object.assign({},B0,{CBr:0}), B4=Object.assign({},B2,{H3:0,H2s:1}),
    B6=Object.assign({},B4,{CO:1}), B8=Object.assign({},B6,{OHa:0,O2Ha:1});
var P2={type:'p',at:'C2',axis:[0,0,1],label:'empty p orbital',len:58,labelDeg:40,ldx:34,ldy:-16};
var P3={type:'p',at:'C3',axis:[0,0,1],label:'empty p orbital',len:58,labelDeg:62,ldx:34,ldy:6};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=330, nSub={text:'2-bromo-3-methylbutane',x:L}, nW={text:chem('H_2O')+' (solvent)',x:640}, nBr={text:'bromide',x:130};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 7',title:'S<sub>N</sub>1 with a 1,2-hydride shift',
    equation:'2-bromo-3-methylbutane + H<sub>2</sub>O &nbsp;<span class="cond">→</span>&nbsp; 2-methylbutan-2-ol + H<sub>3</sub>O<sup>+</sup> + Br<sup>−</sup>',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 7 Alkyl Halides &nbsp;›&nbsp; <b>Carbocation rearrangement mechanism</b>',
    aria:'Animated SN1 mechanism with a carbocation rearrangement: 2-bromo-3-methylbutane ionizes to a secondary carbocation, a 1,2-hydride shift gives a tertiary carbocation, and water adds there to give 2-methylbutan-2-ol'},
  view:{width:800,height:430,S:100,cx:330,cy:180,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:['O2','Hc','Hd'],lp:{Br:3,O1:2},polarity:[['C2','+'],['Br','-']],names:[nSub,nW]},
    {pos:S0,bonds:bonds(B0),hide:['O2','Hc','Hd'],lp:{Br:3,O1:2},polarity:[['C2','+'],['Br','-']],glow:['C2'],names:[{text:'1. ionization (slow)',x:L}],
     arrows:[{from:'bond:C2-Br',to:'atom:Br',bend:1,h:.7,title:'The C–Br bond breaks: both electrons go to bromine',ok:'Right: the C–Br electrons leave with bromine. Water doesn’t take part yet.'}]},
    {pos:S2,bonds:bonds(B2),hide:['O2','Hc','Hd'],lp:{Br:4,O1:2},charges:[['C2','+',100],['Br','-']],glow:['C2'],orbitals:[P2],names:[{text:'2° carbocation',x:L},nBr]},
    {pos:S2,bonds:bonds(B2),hide:['O2','Hc','Hd'],lp:{Br:4,O1:2},charges:[['C2','+',100],['Br','-']],glow:['Hs'],orbitals:[P2],names:[{text:'2. 1,2-hydride shift',x:L},nBr],
     arrows:[{from:'bond:C3-Hs',to:'atom:C2',bend:-1,h:.45,title:'The C–H bond on the next carbon moves over to the + carbon, H and both electrons together',ok:'Right: the arrow starts at the C–H bond. The H moves with its two electrons (a hydride) to the + carbon.'}]},
    {pos:S4,bonds:bonds(B4),hide:['O2','Hc','Hd'],lp:{Br:4,O1:2},charges:[['C3','+',280],['Br','-']],glow:['C3'],orbitals:[P3],names:[{text:'3° carbocation (more stable)',x:L},nBr]},
    {pos:S5,bonds:bonds(B4),hide:['O2','Hc','Hd'],lp:{Br:4,O1:2},charges:[['C3','+',280],['Br','-']],glow:['C3'],orbitals:[P3],names:[{text:'3. water attacks',x:L},nBr],
     arrows:[{from:'lp:O1',to:'atom:C3',bend:1,h:.5,title:'A water lone pair attacks the 3° carbocation',ok:'Right: water attacks the new, more stable cation, not the carbon Br left from.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Br:4,O1:1,O2:2},charges:[['O1','+',200],['Br','-']],names:[{text:'oxonium ion',x:L},nBr]},
    {pos:S7,bonds:bonds(B6),lp:{Br:4,O1:1,O2:2},charges:[['O1','+',200],['Br','-']],glow:['Ha'],names:[{text:'4. deprotonate',x:L},nBr],
     arrows:[{from:'lp:O2',to:'atom:Ha',bend:-1,h:.5,title:'A second water takes the proton',ok:'Right: water is the base here.'},
             {from:'bond:Ha-O1',to:'atom:O1',bend:-1,h:.55,title:'The O–H electrons stay on oxygen',ok:'Right: that cancels the + charge on the alcohol oxygen.'}]},
    {pos:S8,bonds:bonds(B8),lp:{Br:4,O1:2,O2:1},charges:[['O2','+'],['Br','-']],glow:['C2','C3','Hs'],names:[{text:'2-methylbutan-2-ol',x:L},{text:chem('H_3O^+'),x:640},nBr]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Bromo-3-methylbutane</b>, a 2° bromide, in water. Water is a weak nucleophile and a polar protic solvent, so this is an S<sub>N</sub>1 solvolysis.</p><p>Look at C3, the carbon next door: it is 3° and carries an H (drawn on the wedge). That H is about to move.</p>'},
    {t:'1. Ionization',b:'<p>The C–Br bond breaks and bromide leaves with both electrons. This is the <b>slow step</b>, as in every S<sub>N</sub>1.</p>'},
    {t:'2° carbocation',b:'<p>C2 is now a <b>2° carbocation</b>: flat, with an empty p orbital.</p><p>Its neighbor C3 is 3°. If the + charge were on C3 instead, it would be more stable. The C3–H bond on the front face lines up with the empty p orbital, so it can slide over.</p>'},
    {t:'2. 1,2-Hydride shift',b:'<p><b>Arrow:</b> the C3–H bond moves to C2. The H takes <b>both</b> bond electrons with it (a hydride, H<sup>−</sup>), so C2 gains a bond and C3 loses one.</p><p>“1,2” means it moves to the <b>next</b> carbon. The curved arrow starts at the bond, not at the H.</p>'},
    {t:'3° carbocation',b:'<p>Now C2 is a CH<sub>2</sub> and the + sits on <b>C3</b>, a <b>3° carbocation</b> (three carbon neighbors). It is more stable, so this shift runs downhill and fast, before water arrives.</p><p class="note">A rearrangement only happens when it makes a more stable cation (here 2° → 3°). If the neighbor carried no H but a CH<sub>3</sub>, a 1,2-methyl shift would do the same job.</p>'},
    {t:'3. Water attacks',b:'<p>A water lone pair attacks the <b>3°</b> carbon’s empty p orbital, not C2 where the Br was.</p><p>That is why the OH in the product is one carbon over from where Br started.</p>'},
    {t:'Oxonium ion',b:'<p>The oxygen has three bonds and one lone pair, so it carries +1. It is a strong acid and won’t stay protonated.</p>'},
    {t:'4. Deprotonate',b:'<p><b>Arrow 1:</b> a second water takes a proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Products',b:'<p><b>2-Methylbutan-2-ol</b> (major), plus H<sub>3</sub>O<sup>+</sup> and Br<sup>−</sup>. The OH is on C3 of the old chain, one carbon over from where Br was.</p><p class="note">Without the shift you would get 3-methylbutan-2-ol, the “expected” answer on paper but at most a minor product. Whenever a 2° cation sits next to a 3° or 4° carbon, check for a shift first. E1 alkenes form from the same cations too.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1,ts:true,label:'TS₁ ‡'},{t:2,E:.68,label:'2° C⁺',small:true},{t:3,E:.68},{t:3.5,E:.76,ts:true},{t:4,E:.45,label:'3° C⁺',below:true,small:true},{t:5,E:.45},{t:5.5,E:.55,ts:true},{t:6,E:.05,label:'oxonium',below:true,small:true},{t:7,E:.05},{t:7.5,E:.16,ts:true},{t:8,E:-.2,label:'products',below:true}],
    note:'',foot:'The shift has a tiny barrier and goes downhill: 2° → 3°.'},
  practice:{mistakes:{
    1:{'lp:O1>atom:C2':'Not yet. In S<sub>N</sub>1 the leaving group leaves first; water attacks only after the carbocation forms.',
       'bond:Br-C2>atom:C2':'Both electrons of the C–Br bond go to bromine.'},
    3:{'lp:O1>atom:C2':'Water could add here, but the 2° cation rearranges first: look at the C–H bond on the next carbon.',
       'bond:C2-C3>atom:C3':'The C2–C3 bond stays. It is the C3–H bond that moves.',
       'bond:C3-C5>atom:C2':'A methyl shift would give another 2° cation here. The H shift gives a 3° one.'},
    5:{'lp:O1>atom:C2':'C2 is no longer the cation. After the shift the + is on C3.',
       'lp:Br>atom:C3':'Bromide could add, but water vastly outnumbers it. Use a water lone pair.'},
    7:{'lp:O2>atom:O1':'The water takes the proton (H), not the oxygen.',
       'bond:Ha-O1>atom:O2':'The O–H electrons stay on the alcohol oxygen.',
       'lp:O2>atom:Hb':'Either proton could go, but take the one facing the second water.'}}}
};
})();
