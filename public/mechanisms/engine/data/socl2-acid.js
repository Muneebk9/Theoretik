/* Carboxylic acid + SOCl2 -> acyl chloride: propanoic acid -> propanoyl chloride + SO2 + HCl
   Added Dec 17 (source check: Ch 20 sections 02/03 use it, no player yet).
   Chemistry notes
   - Step 1: the OH oxygen attacks S and Cl leaves (substitution at S; some books add to S=O first, then expel Cl).
     The acid's OH becomes a protonated chlorosulfite, a far better leaving group than OH.
   - Step 2: chloride adds to the carbonyl carbon (activated by the O+ next to it); the C=O π electrons go to O
     -> tetrahedral intermediate.
   - Step 3: C=O re-forms and the neutral chlorosulfurous acid HO–S(=O)–Cl leaves.
   - HOS(O)Cl falls apart to SO2 + HCl, both gases, which drives the reaction (shown as the last state, text only).
   - Every atom is tracked: one Cl ends on the acyl chloride, the other with the acid H as HCl.
   - Some books draw the proton coming off earlier, or start with the C=O oxygen attacking S; the product is the same. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, OH=0.7, CO=0.85, CO1=0.88, OS=1.04, SO=0.93, SCl=1.34, CCl=1.15;
function n(v){return G.norm(v);}
function dir(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r),Math.sin(r),z||0]);}
function at(o,deg,len,z){return G.add(o,G.sc(dir(deg,z),len));}
var Ca=[0,0,0], Cb=at(Ca,210,1), Cc=at(Cb,150,1);
var CH={};var bp=G.sp3Pair(Cb,Ca,Cc);CH.b0=G.add(Cb,G.sc(bp[0],.62));CH.b1=G.add(Cb,G.sc(bp[1],.62));
G.tetra(Cb,Cc,.62,0.3).forEach(function(q,k){CH['c'+k]=q;});
function st(){var p=Object.assign({Ca:Ca,Cb:Cb,Cc:Cc},CH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var Oc0=at(Ca,90,CO), Oh0=at(Ca,-30,CO1);
/* SOCl2 (pyramidal at S: Os up, Cl2 down, Cl1 pointing away from the incoming O) */
function socl2(S){return {S:S,Os:at(S,70,SO,0.2),Cl2:at(S,-70,SCl,0.2),Cl1:at(S,10,SCl,-0.3)};}
var S0=st({Oc:Oc0,Oh:Oh0,Ho:at(Oh0,-110,OH)},socl2([3.1,-0.45,0]));
var S1=st({Oc:Oc0,Oh:Oh0,Ho:at(Oh0,-110,OH)},socl2([2.2,-0.6,0]));
/* protonated acyl chlorosulfite + Cl− */
var Sb=at(Oh0,-20,OS), GRP={Oh:Oh0,Ho:at(Oh0,-110,OH),S:Sb,Os:at(Sb,70,SO,0.2),Cl2:at(Sb,-70,SCl,0.2)};
var S2=st({Oc:Oc0,Cl1:[2.7,1.55,0]},GRP);
var S3=st({Oc:Oc0,Cl1:G.add(Ca,G.sc(n([0.6,0.35,0.72]),2.0))},GRP);
/* tetrahedral intermediate: Cl on the wedge, the rest bent slightly back */
function back(p){return [p[0],p[1],p[2]-0.25];}
var Oc4=back(Oc0), GRP4={};for(var k in GRP)GRP4[k]=back(GRP[k]);
var S4=st({Oc:Oc4,Cl1:G.add(Ca,G.sc(n([0.6,0.35,0.72]),CCl))},GRP4);
/* propanoyl chloride + chlorosulfurous acid */
var Oh5=[2.15,-1.2,0], S5p=at(Oh5,-20,OS);
var S5=st({Oc:Oc0,Cl1:at(Ca,-30,CCl),Oh:Oh5,Ho:at(Oh5,-150,OH),S:S5p,Os:at(S5p,70,SO,0.2),Cl2:at(S5p,-60,SCl,0.2)});
/* SO2 + HCl */
var S6s=[3.0,-0.95,0], Cl26=[2.6,-2.45,0];
var S6=st({Oc:Oc0,Cl1:at(Ca,-30,CCl),S:S6s,Os:at(S6s,30,SO),Oh:at(S6s,150,SO),Cl2:Cl26,Ho:at(Cl26,180,HL)});

var atoms={Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cc:{el:'C',label:''},Oc:{el:'O'},Oh:{el:'O'},Ho:{el:'H'},S:{el:'S'},Os:{el:'O'},Cl1:{el:'Cl'},Cl2:{el:'Cl'},
  b0:{el:'H',skel:false},b1:{el:'H',skel:false},c0:{el:'H',skel:false},c1:{el:'H',skel:false},c2:{el:'H',skel:false}};
function bonds(o){ /* o: {CO, COh, OhS, SCl1, CCl1, OhH, SO, SCl2, HCl2, SOh} */
  return [['Ca','Cb',1],['Cb','Cc',1],['Ca','Oc',o.CO],['Ca','Oh',o.COh],['Oh','Ho',o.OhH],['Oh','S',o.OhS],['S','Os',2],['S','Cl1',o.SCl1],
    ['S','Cl2',o.SCl2],['Ca','Cl1',o.CCl1,{stereo:1}],['Cl2','Ho',o.HCl2],
    ['Cb','b0',1],['Cb','b1',1],['Cc','c0',1],['Cc','c1',1],['Cc','c2',1]];}
var B0={CO:2,COh:1,OhS:0,SCl1:1,CCl1:0,OhH:1,SCl2:1,HCl2:0}, B2=Object.assign({},B0,{OhS:1,SCl1:0}), B4=Object.assign({},B2,{CO:1,CCl1:1}),
    B5=Object.assign({},B4,{CO:2,COh:0}), B6=Object.assign({},B5,{OhH:0,SCl2:0,HCl2:1,OhS:2});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var LP0={Oc:2,Oh:2,S:1,Os:2,Cl1:3,Cl2:3}, LP2={Oc:2,Oh:1,S:1,Os:2,Cl1:4,Cl2:3}, LP4={Oc:3,Oh:1,S:1,Os:2,Cl1:3,Cl2:3},
    LP5={Oc:2,Oh:2,S:1,Os:2,Cl1:3,Cl2:3}, LP6={Oc:2,Oh:2,S:1,Os:2,Cl1:3,Cl2:3};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Carboxylic acid + SOCl₂ → acyl chloride',
    equation:'propanoic acid + SOCl<sub>2</sub> &nbsp;→&nbsp; propanoyl chloride + SO<sub>2</sub> + HCl',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Acid + SOCl₂ mechanism</b>',
    aria:'Animated mechanism of converting propanoic acid to propanoyl chloride with thionyl chloride: the OH attacks sulfur, chloride adds to the carbonyl carbon, and the chlorosulfite leaving group falls apart to sulfur dioxide and HCl'},
  view:{width:800,height:450,S:80,cx:300,cy:190,nameY:436,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:LP0,names:[{text:'propanoic acid',x:250},{text:chem('SOCl_2 (thionyl chloride)'),x:560}]},
    {pos:S1,bonds:bonds(B0),lp:LP0,glow:['Oh','S'],names:[{text:'1. the OH attacks S, Cl leaves',x:300}],
     arrows:[{from:'lp:Oh',to:'atom:S',bend:1,h:.5,title:'Arrow 1: the OH oxygen attacks sulfur',ok:'Arrow 1 is right: S is bonded to O and two Cl, so it is very electron-poor.'},
             {from:'bond:Cl1-S',to:'atom:Cl1',bend:-1,h:.6,title:'Arrow 2: chloride leaves from sulfur',ok:'Arrow 2 is right: Cl leaves with the S–Cl electrons.'}]},
    {pos:S2,bonds:bonds(B2),lp:LP2,charges:[['Oh','+',150],['Cl1','-']],glow:['Oh'],names:[{text:'protonated chlorosulfite',x:300},{text:chem('Cl^−'),x:520}]},
    {pos:S3,bonds:bonds(B2),lp:LP2,charges:[['Oh','+',150],['Cl1','-']],glow:['Ca'],names:[{text:'2. chloride adds to the C=O carbon',x:300}],
     arrows:[{from:'lp:Cl1',to:'atom:Ca',bend:1,h:.5,title:'Arrow 1: chloride adds to the carbonyl carbon',ok:'Arrow 1 is right: the C=O carbon is the electrophile.'},
             {from:'bond:Ca-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go to oxygen',ok:'Arrow 2 is right: a tetrahedral intermediate forms.'}]},
    {pos:S4,bonds:bonds(B4),lp:LP4,charges:[['Oh','+',150],['Oc','-']],glow:['Cl1'],names:[{text:'3. C=O re-forms, the leaving group goes',x:300}],
     arrows:[{from:'lp:Oc',to:'bond:Ca-Oc',bend:1,h:.6,title:'Arrow 1: an O lone pair re-forms the C=O',ok:'Arrow 1 is right: the C=O comes back.'},
             {from:'bond:Ca-Oh',to:'atom:Oh',bend:1,h:.6,title:'Arrow 2: the C–O bond to the leaving group breaks',ok:'Arrow 2 is right: neutral HO–S(=O)–Cl leaves. It is a great leaving group, unlike plain OH⁻.'}]},
    {pos:S5,bonds:bonds(B5),lp:LP5,glow:['Ca','Cl1'],names:[{text:'propanoyl chloride',x:250},{text:'HO–S(=O)–Cl',x:560}]},
    {pos:S6,bonds:bonds(B6),lp:LP6,glow:['S','Cl2'],names:[{text:'propanoyl chloride',x:250},{text:chem('SO_2 + HCl (gases)'),x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Propanoic acid</b> and <b>thionyl chloride</b>, SOCl<sub>2</sub>. The goal is to swap the acid’s OH for Cl.</p><p>OH<sup>−</sup> is a terrible leaving group, so first it has to be turned into a good one.</p>'},
    {t:'1. Attack at S',b:'<p><b>Arrow 1:</b> the OH oxygen attacks sulfur. <b>Arrow 2:</b> a Cl leaves as chloride.</p><p class="note">Same first step as an alcohol with SOCl<sub>2</sub>. Some books add to the S=O first, then expel Cl: same result.</p>'},
    {t:'Chlorosulfite',b:'<p>The old OH is now part of a <b>chlorosulfite</b> group, still holding its H (so the O carries a +). This group leaves easily.</p>'},
    {t:'2. Chloride adds',b:'<p><b>Arrow 1:</b> chloride adds to the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go to O: a tetrahedral intermediate.</p>'},
    {t:'3. Leaving group goes',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> re-forms the C=O. <b>Arrow 2:</b> the bond to the chlorosulfite breaks, and HO–S(=O)–Cl leaves as a neutral molecule.</p><p>This is nucleophilic acyl substitution: add, then eliminate.</p>'},
    {t:'Acyl chloride',b:'<p><b>Propanoyl chloride</b>: Cl has replaced the OH.</p>'},
    {t:'SO₂ + HCl',b:'<p>HO–S(=O)–Cl falls apart into <b>SO<sub>2</sub></b> and <b>HCl</b>. Both are gases that bubble out, which pulls the reaction to completion.</p><p class="note">Some books show the H coming off earlier, or the C=O oxygen attacking S first. Every version ends with RCOCl + SO<sub>2</sub> + HCl.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.8,ts:true,label:'TS ‡'},{t:2,E:.35,label:'chlorosulfite',small:true},{t:3,E:.35},{t:3.5,E:.75,ts:true},{t:4,E:.45,label:'tetrahedral',small:true},{t:4.5,E:.6,ts:true},{t:5,E:.05},{t:6,E:-.4,label:'products',below:true}],
    note:'',foot:'Losing SO₂ and HCl as gases makes the reaction go all the way.'},
  practice:{mistakes:{
    1:{'lp:S>*':'Sulfur is the electrophile here: attack it with an oxygen lone pair.',
       'bond:Cl1-S>atom:S':'The S–Cl electrons leave with chlorine.',
       'lp:Cl1>atom:Ca':'Chloride isn’t free yet. First the OH oxygen attacks S.'},
    3:{'lp:Cl1>atom:Ho':'In this version chloride adds to the C=O carbon. The H leaves at the end, as HCl.',
       'bond:Ca-Oc>atom:Ca':'The C=O π electrons go to oxygen.',
       'lp:Cl1>atom:S':'Chloride adds to the carbonyl carbon, the electrophile we want.'},
    4:{'bond:Ca-Cl1>atom:Cl1':'Keep the Cl: it’s the group you want. The chlorosulfite leaves.',
       'bond:Ca-Oh>atom:Ca':'The C–O electrons go with the leaving group.'}}}
};
})();
