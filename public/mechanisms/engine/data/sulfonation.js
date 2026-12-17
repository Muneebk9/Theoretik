/* Electrophilic aromatic substitution: sulfonation of benzene, fuming H2SO4 (SO3 + H2SO4) -> benzenesulfonic acid
   Added Dec 17 (source check: Ch 18 section 01 teaches it, no player yet).
   Chemistry notes
   - Electrophile: SO3 + H2SO4 <=> +SO3H + HSO4- (protonated sulfur trioxide). Stated in the text; the player starts from it,
     drawn as the condensed label ⁺SO3H, the way the lesson writes it.
   - Step 1 (slow): a ring π bond attacks S. Arenium ion (σ complex) with + on the ring; SO3H on a wedge, H on a dash.
   - Step 2 (fast): HSO4- takes the H on the sp3 carbon; the C–H electrons restore the ring. H2SO4 is regenerated.
   - Reversible: dilute H2SO4 + heat removes SO3H again (desulfonation), so it works as a blocking group.
   Same ring, view and sulfate drawing as the nitration player. The sulfonyl O's and the acid H are drawn in 3D only. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, SO=1.1, CS=1.15;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(n([C['C'+j][0],C['C'+j][1],0]),.62));
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
/* the electrophile / sulfonic acid group: S with three O's (one carries the H) placed tetrahedrally or trigonally */
function sgrp(Sp,from,flat){var o={S:Sp},q;
  if(flat){var u=n(G.sub(Sp,from)),p=n(G.cross(u,[0,0,1])),w=G.cross(u,p);
    q=[0,1,2].map(function(k){var a=k*2*Math.PI/3+0.5;return G.add(Sp,G.sc(G.add(G.sc(p,Math.cos(a)),G.sc(w,Math.sin(a))),SO));});}
  else q=G.tetra(from,Sp,SO,0.9);
  o.Sa=q[0];o.Sb=q[1];o.Sc=q[2];o.Hs=G.tetra(Sp,q[2],HL,0.3)[0];return o;}
/* hydrogen sulfate / sulfuric acid: Os (the O that takes the proton) + S2 (label SO3H), other O's 3D only */
function sulf(Os,sDeg){var S2=P(Os,sDeg,SO),q=G.tetra(Os,S2,SO,0.4);return {Os:Os,S2:S2,Q1:q[0],Q2:q[1],Q3:q[2],Hq:G.tetra(S2,q[2],HL,0.3)[0]};}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var HxP=P(C.C1,0,HL);
/* +SO3H out in front of C1, then close; HSO4- parked lower right */
var Sfar=G.add(C.C1,G.sc(FR,2.6)), Snear=G.add(C.C1,G.sc(FR,1.9));
var OsPark=[3.1,-1.5,0];
var S0=st({Hx:HxP},sgrp(Sfar,C.C1,true),sulf(OsPark,0));
var S1=st({Hx:HxP},sgrp(Snear,C.C1,true),sulf(OsPark,0));
/* arenium: SO3H on the wedge, H on the dash; HSO4- then lines up with the C–H */
var S4p=G.add(C.C1,G.sc(FR,CS)), HxS=G.add(C.C1,G.sc(BK,HL));
var S2=st({Hx:HxS},sgrp(S4p,C.C1,false),sulf(OsPark,0));
var Os3=P(HxS,320,1.3);Os3[2]=0;
var S3=st({Hx:HxS},sgrp(S4p,C.C1,false),sulf(Os3,0));
/* benzenesulfonic acid + H2SO4 */
var S5p=P(C.C1,0,CS), Os5=[3.3,-1.9,0];
var S4=st({Hx:P(Os5,150,HL)},sgrp(S5p,C.C1,false),sulf(Os5,0));

var atoms={Hx:{el:'H'},S:{el:'S',label:'SO3H',rv:'HO3S'},Sa:{el:'O',skel:false},Sb:{el:'O',skel:false},Sc:{el:'O',skel:false},Hs:{el:'H',skel:false},
  Os:{el:'O'},S2:{el:'S',label:'SO3H',rv:'HO3S'},Q1:{el:'O',skel:false},Q2:{el:'O',skel:false},Q3:{el:'O',skel:false},Hq:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders; o: {CS, CH, HxOs, Sa} (Sa: S=O order of the O that is drawn double in the cation) */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C1','S',o.CS,{stereo:1}],['C1','Hx',o.CH,{stereo:1}],['Hx','Os',o.HxOs],
    ['S','Sa',2],['S','Sb',2],['S','Sc',1],['Hs','Sc',1],['Os','S2',1],['Q1','S2',2],['Q2','S2',2],['Q3','S2',1],['Hq','Q3',1]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K=[2,1,2,1,2,1], A=[1,1,2,1,2,1];
var B0={CS:0,CH:1,HxOs:0}, B2={CS:1,CH:1,HxOs:0}, B4={CS:1,CH:0,HxOs:1};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Electrophilic aromatic substitution: sulfonation',
    equation:'benzene + SO<sub>3</sub> &nbsp;<span class="cond">—H<sub>2</sub>SO<sub>4</sub> (fuming)→</span>&nbsp; benzenesulfonic acid',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>EAS sulfonation mechanism</b>',
    aria:'Animated mechanism of the sulfonation of benzene: the ring attacks protonated sulfur trioxide, then hydrogen sulfate removes the proton to give benzenesulfonic acid'},
  view:{width:800,height:430,S:80,cx:200,cy:205,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K,B0),lp:{Os:3},charges:[['S','+'],['Os','-']],names:[{text:'benzene',x:200},{text:chem('^+SO_3H (from SO_3 + H_2SO_4)'),x:375},{text:chem('HSO_4^−'),x:540}],labelDir:{S:'right'}},
    {pos:S1,bonds:bonds(K,B0),lp:{Os:3},charges:[['S','+'],['Os','-']],polarity:[['S','+']],glow:['S'],names:[{text:'1. the ring attacks S (slow)',x:260}],labelDir:{S:'right'},
     arrows:[{from:'bond:C1-C2',to:'atom:S',bend:1,h:.55,title:'A ring π bond attacks the sulfur',ok:'Right: the ring’s π electrons bond to the S of ⁺SO₃H.'}]},
    {pos:S2,bonds:bonds(A,B2),lp:{Os:3},charges:[['C2','+',120],['Os','-']],glow:['C1','C2'],names:[{text:'arenium ion (σ complex)',x:200},{text:chem('HSO_4^−'),x:540}]},
    {pos:S3,bonds:bonds(A,B2),lp:{Os:3},charges:[['C2','+',120],['Os','-']],glow:['Hx'],names:[{text:'2. lose H⁺ (fast)',x:260}],
     arrows:[{from:'lp:Os',to:'atom:Hx',bend:1,h:.5,title:'Arrow 1: HSO₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: hydrogen sulfate is the base.'},
             {from:'bond:C1-Hx',to:'bond:C1-C2',bend:1,h:.6,title:'Arrow 2: the C–H electrons rebuild the π bond',ok:'Arrow 2 is right: the ring is aromatic again.'}]},
    {pos:S4,bonds:bonds(K,B4),lp:{Os:2},glow:['S'],names:[{text:'benzenesulfonic acid',x:200},{text:chem('H_2SO_4 (back)'),x:500}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Fuming sulfuric acid</b> is H<sub>2</sub>SO<sub>4</sub> with extra SO<sub>3</sub> dissolved in it. Sulfuric acid protonates SO<sub>3</sub>:</p><p>SO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> ⇌ <b><sup>+</sup>SO<sub>3</sub>H</b> + HSO<sub>4</sub><sup>−</sup></p><p>⁺SO<sub>3</sub>H is the electrophile: the sulfur is very electron-poor.</p>'},
    {t:'1. The ring attacks (slow)',b:'<p>A ring π bond attacks the sulfur. This is the <b>slow</b> step: the ring gives up its aromaticity.</p>'},
    {t:'Arenium ion',b:'<p>C1 is now sp<sup>3</sup>, holding SO<sub>3</sub>H (wedge) and H (dash). The ring carries a + charge, spread ortho and para by resonance (as in the bromination player).</p>'},
    {t:'2. Lose H⁺ (fast)',b:'<p><b>Arrow 1:</b> HSO<sub>4</sub><sup>−</sup> takes the H on C1. <b>Arrow 2:</b> the C–H electrons rebuild the π bond. Aromaticity is back.</p>'},
    {t:'Products',b:'<p><b>Benzenesulfonic acid</b>, and H<sub>2</sub>SO<sub>4</sub> is regenerated.</p><p class="note">Sulfonation is <b>reversible</b>: dilute H<sub>2</sub>SO<sub>4</sub> and heat take the SO<sub>3</sub>H off again. That makes it a handy temporary blocking group. SO<sub>3</sub>H is a deactivator and a <b>meta</b> director.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.95,ts:true,label:'TS ‡'},{t:2,E:.6,label:'arenium',small:true},{t:3,E:.6},{t:3.5,E:.7,ts:true},{t:4,E:-.15,label:'product',below:true}],
    note:'',foot:'Attacking ⁺SO₃H (losing aromaticity) is the slow step.'},
  practice:{mistakes:{
    1:{'bond:C1-Hx>*':'Not yet: the H comes off in the last step.',
       'lp:Os>*':'HSO₄⁻ isn’t needed yet. The ring attacks the electrophile first.'},
    3:{'lp:Os>atom:C1':'HSO₄⁻ takes the H, not the carbon.',
       'bond:C1-S>*':'Keep the new C–S bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Os':'The C–H electrons stay in the ring and rebuild the π bond.'}}}
};
})();
