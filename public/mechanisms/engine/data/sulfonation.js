/* Electrophilic aromatic substitution: sulfonation of benzene, fuming H2SO4 (SO3 + H2SO4) -> benzenesulfonic acid
   Added Dec 17; Dec 18 rebuilt after an online source check (OpenStax, LibreTexts): every bond change now has an arrow.
   Chemistry notes
   - Electrophile: SO3 + H2SO4 <=> +SO3H + HSO4-. Step 1 draws it: an SO3 oxygen takes a proton from H2SO4, giving
     HO+=SO2 (the + on the protonated O in this resonance form; the lesson writes it as +SO3H).
   - Step 2 (slow): a ring π bond attacks S while the S=O+ π electrons move onto that O (it becomes a neutral OH).
     Arenium ion (σ complex) with + on the ring; SO3H on a wedge, H on a dash.
   - Step 3 (fast): HSO4- takes the H on the sp3 carbon; the C–H electrons restore the ring. H2SO4 is regenerated.
   - Reversible: dilute H2SO4 + heat removes SO3H again (desulfonation), so it works as a blocking group.
   Same ring, view and sulfate drawing as the nitration player. All sulfonyl O's are drawn explicitly. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, SO=1.1;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(n([C['C'+j][0],C['C'+j][1],0]),.62));
var BK=n([0.55,-0.5,-0.67]);
/* flat SO3 / HO+=SO2 in the page: O's at the given angles (deg) around S; Hs on Sc at hDeg (or on Os when hDeg is null) */
function so3(Sp,a,b,c,hDeg){var o={S:Sp,Sa:P(Sp,a,SO),Sb:P(Sp,b,SO),Sc:P(Sp,c,SO)};if(hDeg!=null)o.Hs=P(o.Sc,hDeg,HL);return o;}
/* tetrahedral-ish S on a wedge: O directions given in the page plane, tipped toward the viewer by dz, kept at bond length */
function tip(Sp,deg,dz,len){var r=deg*Math.PI/180,d=n([Math.cos(r),Math.sin(r),dz]);return G.add(Sp,G.sc(d,len));}
/* hydrogen sulfate / sulfuric acid: Os (the O that gives/takes the proton) + S2 (label SO3H), other O's 3D only */
function sulf(Os,sDeg){var S2=P(Os,sDeg,SO),q=G.tetra(Os,S2,SO,0.4);return {Os:Os,S2:S2,Q1:q[0],Q2:q[1],Q3:q[2],Hq:G.tetra(S2,q[2],HL,0.3)[0]};}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var HxP=P(C.C1,0,HL);
/* 0-1: SO3 up right, H2SO4 to its lower right with its proton pointing back at Sc */
var Sp0=[3.0,1.45,0], Sc0=P(Sp0,300,SO), Hs0=P(Sc0,300,1.05), Os0=P(Hs0,300,HL);
var S0=st({Hx:HxP},so3(Sp0,60,180,300,null),{Hs:P(Os0,120,HL)},sulf(Os0,0));
var Hs1=P(Sc0,300,0.92), Os1=P(Hs1,300,HL);
var S1=st({Hx:HxP},so3(Sp0,60,180,300,null),{Hs:Hs1},sulf(Os1,0));
/* 2: HO+=SO2 formed; HSO4- stays */
var S2=st({Hx:HxP},so3(Sp0,60,180,300,0),sulf(Os1,0));
/* 3: the cation moves in above C1, attack runs between Sb and Sc */
var S3=st({Hx:HxP},so3([2.0,1.75,0],60,180,300,0),sulf(Os1,0));
/* 4: arenium; S on the wedge (dz/L > 0.62), H on the dash */
var Sw=G.add(C.C1,[0.62,0.55,0.75]), HxS=G.add(C.C1,G.sc(BK,HL));
var Sc4=tip(Sw,-35,0.35,SO);
var arS={S:Sw,Sa:tip(Sw,95,0.45,SO),Sb:tip(Sw,25,0.3,SO),Sc:Sc4,Hs:P(Sc4,10,HL)};arS.Hs[2]=Sc4[2];
var OsPark=[3.3,-1.45,0];
var S4=st({Hx:HxS},arS,sulf(OsPark,0));
var Os5=P(HxS,320,1.3);Os5[2]=0;
var S5=st({Hx:HxS},arS,sulf(Os5,0));
/* 6: benzenesulfonic acid drawn as a cross on S; H2SO4 lower right */
var S6p=P(C.C1,0,1.15), Os6=[4.3,-1.3,0], Sc6=P(S6p,0,SO);
var S6=st({Hx:P(Os6,150,HL)},{S:S6p,Sa:P(S6p,90,SO),Sb:P(S6p,270,SO),Sc:Sc6,Hs:P(Sc6,60,HL)},sulf(Os6,0));

var atoms={Hx:{el:'H'},S:{el:'S'},Sa:{el:'O'},Sb:{el:'O'},Sc:{el:'O'},Hs:{el:'H'},
  Os:{el:'O'},S2:{el:'S',label:'SO3H',rv:'HO3S'},Q1:{el:'O',skel:false},Q2:{el:'O',skel:false},Q3:{el:'O',skel:false},Hq:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders; o: {CS, CH, HxOs, SSc (S–Sc order), HsSc, HsOs} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C1','S',o.CS,{stereo:1}],['C1','Hx',o.CH,{stereo:1}],['Hx','Os',o.HxOs],
    ['S','Sa',2],['S','Sb',2],['S','Sc',o.SSc],['Hs','Sc',o.HsSc],['Hs','Os',o.HsOs],
    ['Os','S2',1],['Q1','S2',2],['Q2','S2',2],['Q3','S2',1],['Hq','Q3',1]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K=[2,1,2,1,2,1], A=[1,1,2,1,2,1];
var B0={CS:0,CH:1,HxOs:0,SSc:2,HsSc:0,HsOs:1}, B2={CS:0,CH:1,HxOs:0,SSc:2,HsSc:1,HsOs:0},
    B4={CS:1,CH:1,HxOs:0,SSc:1,HsSc:1,HsOs:0}, B6={CS:1,CH:0,HxOs:1,SSc:1,HsSc:1,HsOs:0};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var LP0={Sa:2,Sb:2,Sc:2,Os:2}, LP2={Sa:2,Sb:2,Sc:1,Os:3}, LP4={Sa:2,Sb:2,Sc:2,Os:3}, LP6={Sa:2,Sb:2,Sc:2,Os:2};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Electrophilic aromatic substitution: sulfonation',
    equation:'benzene + SO<sub>3</sub> &nbsp;<span class="cond">—H<sub>2</sub>SO<sub>4</sub> (fuming)→</span>&nbsp; benzenesulfonic acid',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>EAS sulfonation mechanism</b>',
    aria:'Animated mechanism of the sulfonation of benzene: the ring attacks protonated sulfur trioxide, then hydrogen sulfate removes the proton to give benzenesulfonic acid'},
  view:{width:800,height:430,S:80,cx:200,cy:250,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K,B0),lp:LP0,names:[{text:'benzene',x:180},{text:chem('SO_3'),x:420},{text:chem('H_2SO_4'),x:580}]},
    {pos:S1,bonds:bonds(K,B0),lp:LP0,glow:['Hs'],names:[{text:'1. make the electrophile',x:300}],
     arrows:[{from:'lp:Sc',to:'atom:Hs',bend:-1,h:.5,title:'Arrow 1: an SO₃ oxygen takes the proton from H₂SO₄',ok:'Arrow 1 is right: SO₃ is protonated on oxygen.'},
             {from:'bond:Hs-Os',to:'atom:Os',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the sulfate oxygen',ok:'Arrow 2 is right: that leaves HSO₄⁻.'}]},
    {pos:S2,bonds:bonds(K,B2),lp:LP2,charges:[['Sc','+'],['Os','-']],glow:['Sc'],names:[{text:'benzene',x:180},{text:chem('^+SO_3H'),x:420},{text:chem('HSO_4^−'),x:580}]},
    {pos:S3,bonds:bonds(K,B2),lp:LP2,charges:[['Sc','+'],['Os','-']],polarity:[['S','+']],glow:['S'],names:[{text:'2. the ring attacks S (slow)',x:260}],
     arrows:[{from:'bond:C1-C2',to:'atom:S',bend:1,h:.55,title:'Arrow 1: a ring π bond attacks the sulfur',ok:'Arrow 1 is right: the ring’s π electrons bond to S.'},
             {from:'bond:S-Sc',to:'atom:Sc',bend:-1,h:.5,title:'Arrow 2: the S=O⁺ π electrons move onto that oxygen',ok:'Arrow 2 is right: S keeps its electron count and the O⁺ becomes a neutral OH.'}]},
    {pos:S4,bonds:bonds(A,B4),lp:LP4,charges:[['C2','+',120],['Os','-']],glow:['C1','C2'],names:[{text:'arenium ion (σ complex)',x:200},{text:chem('HSO_4^−'),x:580}]},
    {pos:S5,bonds:bonds(A,B4),lp:LP4,charges:[['C2','+',120],['Os','-']],glow:['Hx'],names:[{text:'3. lose H⁺ (fast)',x:260}],
     arrows:[{from:'lp:Os',to:'atom:Hx',bend:1,h:.5,title:'Arrow 1: HSO₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: hydrogen sulfate is the base.'},
             {from:'bond:C1-Hx',to:'bond:C1-C2',bend:1,h:.6,title:'Arrow 2: the C–H electrons rebuild the π bond',ok:'Arrow 2 is right: the ring is aromatic again.'}]},
    {pos:S6,bonds:bonds(K,B6),lp:LP6,glow:['S'],names:[{text:'benzenesulfonic acid',x:200},{text:chem('H_2SO_4 (back)'),x:580}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Fuming sulfuric acid</b> is H<sub>2</sub>SO<sub>4</sub> with extra SO<sub>3</sub> dissolved in it. SO<sub>3</sub> is electron-poor at sulfur, but sulfuric acid makes it far more reactive by protonating it.</p>'},
    {t:'1. Make the electrophile',b:'<p><b>Arrow 1:</b> an oxygen of SO<sub>3</sub> takes the proton from H<sub>2</sub>SO<sub>4</sub>. <b>Arrow 2:</b> the O–H electrons stay behind on the sulfate oxygen.</p><p>SO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> ⇌ <b><sup>+</sup>SO<sub>3</sub>H</b> + HSO<sub>4</sub><sup>−</sup></p>'},
    {t:'The electrophile: ⁺SO₃H',b:'<p>Protonated sulfur trioxide, written <b><sup>+</sup>SO<sub>3</sub>H</b>. In this resonance form the + sits on the protonated O (S=O<sup>+</sup>–H); in the other it sits on S. Either way, the sulfur is the electron-poor atom the ring attacks.</p>'},
    {t:'2. The ring attacks (slow)',b:'<p><b>Arrow 1:</b> a ring π bond attacks the sulfur. <b>Arrow 2:</b> the S=O<sup>+</sup> π electrons move onto that O, which becomes a neutral OH.</p><p>This is the <b>slow</b> step: the ring gives up its aromaticity.</p>'},
    {t:'Arenium ion',b:'<p>C1 is now sp<sup>3</sup>, holding SO<sub>3</sub>H (wedge) and H (dash). The ring carries a + charge, spread ortho and para by resonance (as in the bromination player).</p>'},
    {t:'3. Lose H⁺ (fast)',b:'<p><b>Arrow 1:</b> HSO<sub>4</sub><sup>−</sup> takes the H on C1. <b>Arrow 2:</b> the C–H electrons rebuild the π bond. Aromaticity is back.</p>'},
    {t:'Products',b:'<p><b>Benzenesulfonic acid</b>, and H<sub>2</sub>SO<sub>4</sub> is regenerated.</p><p class="note">Sulfonation is <b>reversible</b>: dilute H<sub>2</sub>SO<sub>4</sub> and heat take the SO<sub>3</sub>H off again. That makes it a handy temporary blocking group. SO<sub>3</sub>H is a deactivator and a <b>meta</b> director.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.15},{t:3,E:.15},{t:3.5,E:1.0,ts:true,label:'TS ‡'},{t:4,E:.62,label:'arenium',small:true},{t:5,E:.62},{t:5.5,E:.72,ts:true},{t:6,E:-.15,label:'product',below:true}],
    note:'',foot:'Attacking ⁺SO₃H (losing aromaticity) is the slow step.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>*':'Not yet: make the electrophile first. SO₃ needs a proton from H₂SO₄.',
       'lp:Os>*':'H₂SO₄ is the acid here: its O–H bond breaks. An SO₃ oxygen is the base.',
       'lp:Sc>atom:Os':'Take the proton, not the oxygen.'},
    3:{'bond:C1-Hx>*':'Not yet: the H comes off in the last step.',
       'lp:Os>*':'HSO₄⁻ isn’t needed yet. The ring attacks the electrophile first.',
       'bond:C1-C2>atom:Sc':'The ring attacks sulfur, the electron-poor atom, not the oxygen.',
       'bond:S-Sa>*':'Break the π bond to the protonated O (the O⁺), so it ends up neutral.',
       'bond:S-Sb>*':'Break the π bond to the protonated O (the O⁺), so it ends up neutral.'},
    5:{'lp:Os>atom:C1':'HSO₄⁻ takes the H, not the carbon.',
       'bond:C1-S>*':'Keep the new C–S bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Os':'The C–H electrons stay in the ring and rebuild the π bond.'}}}
};
})();
