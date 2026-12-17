/* HBr + a conjugated diene (1,2 vs 1,4): isoprene + HBr -> 1-bromo-3-methylbut-2-ene (1,4) / 3-bromo-3-methylbut-1-ene (1,2)
   Added Dec 17 (source check: Ch 16 section 02 teaches it, no player yet). Lesson example: isoprene + HBr.
   Chemistry notes
   - Step 1: the C1=C2 π bond takes H+ at C1 (the end next to the methyl-bearing carbon) -> allylic cation that is 3° at C2.
     (Protonating C4 instead would give a cation that is only 2°/1° allylic: slower.)
   - The allylic cation has two resonance forms: + on C2 (3°) or + on C4 (1°) with the C=C moved to C2=C3. One ion, not two.
   - Step 2: Br- adds at C2 (1,2-product, 3-bromo-3-methylbut-1-ene) or at C4 (1,4-product, 1-bromo-3-methylbut-2-ene).
     The player follows the 1,4 path; the text covers 1,2 and kinetic (low T, 1,2) vs thermodynamic (high T, 1,4) control.
   Drawn flat in the page (s-trans), carbons C1..C4 left to right, methyl up on C2; the added H is drawn on C1. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8, T=Math.PI/180;
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
function at(o,deg,len){return G.add(o,d(deg,len));}
var C1=[-1.3,-0.25,0], C2=[-0.433,0.25,0], C3=[0.433,-0.25,0], C4=[1.3,0.25,0], Me=[-0.433,1.25,0];
var base={C1:C1,C2:C2,C3:C3,C4:C4,Me:Me,h3:at(C3,270,.62)};
function mix(a,b){var o={};for(var k in a)o[k]=a[k];for(var k2 in b)o[k2]=b[k2];return o;}
function st(o,c1sp3,c4sp3){var p=mix(base,o);
  if(c1sp3){var q=G.sp3Pair(C1,C2,p.Hp);p.h1a=G.add(C1,G.sc(q[0],.62));p.h1b=G.add(C1,G.sc(q[1],.62));}
  else{p.h1a=at(C1,150,.62);p.h1b=at(C1,270,.62);}
  if(c4sp3){var r=G.sp3Pair(C4,C3,p.Br);p.h4a=G.add(C4,G.sc(r[0],.62));p.h4b=G.add(C4,G.sc(r[1],.62));}
  else{p.h4a=at(C4,90,.62);p.h4b=at(C4,-30,.62);}
  G.tetra(C2,Me,.62,0.5).forEach(function(h,i){p['hm'+i]=h;});
  return p;}
var HpFar=at(C1,-35,2.3), BrFar=at(HpFar,-25,1.3);
var HpNear=at(C1,-85,1.1), BrNear=at(HpNear,-55,1.3);
var HpOn=at(C1,-100,HL);
var BrIon=[0.3,-1.9,0], BrAtt=at(C4,-30,2.15), BrOn=at(C4,-30,1.25);
var S0=st({Hp:HpFar,Br:BrFar},false,false);
var S1=st({Hp:HpNear,Br:BrNear},false,false);
var S2=st({Hp:HpOn,Br:BrIon},true,false);
var S5=st({Hp:HpOn,Br:BrAtt},true,false);
var S6=st({Hp:HpOn,Br:BrOn},true,true);

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},Me:{el:'C',label:''},Hp:{el:'H'},Br:{el:'Br'},
  h3:{el:'H',skel:false},h1a:{el:'H',skel:false},h1b:{el:'H',skel:false},h4a:{el:'H',skel:false},h4b:{el:'H',skel:false}};
['hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {C12, C23, C34, C1H, HBr, C4Br} */
  return [['C1','C2',o.C12],['C2','C3',o.C23],['C3','C4',o.C34],['C2','Me',1],['C1','Hp',o.C1H],['Br','Hp',o.HBr],['Br','C4',o.C4Br],
    ['C3','h3',1],['C1','h1a',1],['C1','h1b',1],['C4','h4a',1],['C4','h4b',1],['Me','hm0',1],['Me','hm1',1],['Me','hm2',1]];}
var B0={C12:2,C23:1,C34:2,C1H:0,HBr:1,C4Br:0}, BA={C12:1,C23:1,C34:2,C1H:1,HBr:0,C4Br:0}, BB={C12:1,C23:2,C34:1,C1H:1,HBr:0,C4Br:0}, B6={C12:1,C23:2,C34:1,C1H:1,HBr:0,C4Br:1};
var L=300, R=600;
var NUM=[{at:'C1',dx:-22,dy:-8,text:'1'},{at:'C2',dx:0,dy:28,text:'2'},{at:'C3',dx:0,dy:-26,text:'3'},{at:'C4',dx:6,dy:-26,text:'4'}];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 16',title:'HBr + a conjugated diene (1,4-addition)',
    equation:'isoprene + HBr &nbsp;<span class="cond">→</span>&nbsp; 1-bromo-3-methylbut-2-ene (1,4) + 3-bromo-3-methylbut-1-ene (1,2)',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 16 Conjugated Systems &nbsp;›&nbsp; <b>HBr + diene mechanism</b>',
    aria:'Animated mechanism of HBr adding to isoprene: protonation at C1 gives an allylic cation with two resonance forms, and bromide adds at C4 to give the 1,4-product'},
  view:{width:800,height:440,S:84,cx:370,cy:190,nameY:425,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Br:3},polarity:[['Hp','+'],['Br','-']],tags:NUM,names:[{text:'isoprene (2-methylbuta-1,3-diene)',x:250},{text:'HBr',x:500}]},
    {pos:S1,bonds:bonds(B0),lp:{Br:3},polarity:[['Hp','+'],['Br','-']],tags:NUM,glow:['C1','Hp'],names:[{text:'1. protonate C1',x:L}],
     arrows:[{from:'bond:C1-C2',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C1=C2 π electrons take the proton, bonding it to C1',ok:'Right: H goes on C1, so the + lands on C2, which is 3° and allylic.'},
             {from:'bond:Br-Hp',to:'atom:Br',bend:1,h:.5,title:'Arrow 2: the H–Br electrons go to Br',ok:'Right: bromide is left behind.'}]},
    {pos:S2,bonds:bonds(BA),lp:{Br:4},charges:[['C2','+',330],['Br','-']],tags:NUM,glow:['C2'],names:[{text:'allylic cation: + on C2 (3°)',x:L}]},
    {pos:S2,bonds:bonds(BA),lp:{Br:4},charges:[['C2','+',330],['Br','-']],tags:NUM,glow:['C2','C4'],names:[{text:'resonance: move the C3=C4 π bond',x:L}],
     arrows:[{from:'bond:C3-C4',to:'bond:C2-C3',bend:-1,h:.5,title:'Resonance arrow: the C3=C4 π electrons shift toward C2',ok:'Right: that moves the + from C2 to C4. Same ion, another drawing.'}]},
    {pos:S2,bonds:bonds(BB),lp:{Br:4},charges:[['C4','+',90],['Br','-']],tags:NUM,glow:['C4'],names:[{text:'same cation: + on C4',x:L}]},
    {pos:S5,bonds:bonds(BB),lp:{Br:4},charges:[['C4','+',90],['Br','-']],tags:NUM,glow:['C4','Br'],names:[{text:'2. bromide adds at C4',x:L}],
     arrows:[{from:'lp:Br',to:'atom:C4',bend:1,h:.4,title:'Bromide’s lone pair bonds to C4',ok:'Right: attack at C4 gives the 1,4-product.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Br:3},tags:NUM,glow:['C4','Br','C2','C3'],names:[{text:'1-bromo-3-methylbut-2-ene (1,4-product)',x:L+40}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Isoprene</b> is a conjugated diene: two C=C’s separated by one single bond. HBr is a strong acid.</p><p class="note">Carbons are numbered 1 to 4 along the diene.</p>'},
    {t:'1. Protonate C1',b:'<p><b>Arrow 1:</b> the C1=C2 π bond takes the proton, and H bonds to C1. <b>Arrow 2:</b> the H–Br electrons stay on bromine.</p><p>Why C1? The + then lands on C2, which is <b>3°</b> and next to the other C=C (<b>allylic</b>).</p>'},
    {t:'Allylic cation',b:'<p>The + sits on C2, right next to the C3=C4 π bond. That π bond can share the charge.</p>'},
    {t:'Resonance',b:'<p>Move the C3=C4 π electrons toward C2. The + is now drawn on C4, and the C=C is between C2 and C3.</p><p class="note">This is a resonance arrow: no atoms move. It is the same ion drawn a second way.</p>'},
    {t:'Two places for Br⁻',b:'<p>The real cation is a blend: C2 and C4 both carry part of the + charge. So bromide can bond to <b>either</b> one.</p><ul><li>At <b>C2</b>: 1,2-addition (H and Br on neighboring carbons).</li><li>At <b>C4</b>: 1,4-addition (H and Br on the two ends; the C=C moves to the middle).</li></ul>'},
    {t:'2. Bromide adds at C4',b:'<p>Bromide’s lone pair bonds to C4. This is the 1,4 path.</p>'},
    {t:'Product (1,4)',b:'<p><b>1-Bromo-3-methylbut-2-ene</b>, the 1,4-product. Its C=C is in the middle of the chain and more substituted, so it is the more stable product.</p><p class="note">Bromide at C2 instead gives 3-bromo-3-methylbut-1-ene (1,2). Low temperature favors the product that forms faster (usually 1,2, kinetic control); higher temperature lets it reverse and favors the more stable one (usually 1,4, thermodynamic control).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.85,ts:true,label:'TS ‡'},{t:2,E:.45,label:'allylic C⁺',below:true},{t:3,E:.45},{t:4,E:.45},{t:5,E:.45},{t:5.5,E:.58,ts:true},{t:6,E:-.25,label:'1,4-product',below:true}],
    note:'',foot:'Step 1, making the allylic cation, is the slow step. Resonance costs no energy: it is the same ion.'},
  practice:{mistakes:{
    1:{'bond:C3-C4>atom:Hp':'Protonating C4 works, but it gives a less stable cation. Use the C1=C2 π bond, so the + lands on the 3° carbon.',
       'bond:Br-Hp>atom:Hp':'The H–Br electrons go to bromine; only the proton moves.',
       'lp:Br>*':'Bromine is still bonded to H. First the alkene takes the proton.'},
    3:{'bond:C3-C4>atom:C4':'Push the π electrons toward the + carbon (C2), so they form the C2=C3 π bond.',
       'bond:C1-C2>*':'C1–C2 is now a single bond. Use the C3=C4 π bond, next to the + charge.'},
    5:{'lp:Br>atom:C3':'C3 has no + charge in either resonance form. Bromide bonds to C2 or C4.',
       'lp:Br>atom:C2':'That works too: it gives the 1,2-product. Here, follow the 1,4 path: attack C4.'}}}
};
})();
