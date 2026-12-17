/* Acid-catalyzed dehydration (E1): 2-methylbutan-2-ol, conc. H2SO4, heat -> 2-methylbut-2-ene + H2O
   Added Dec 17 (source check: Ch 12 section 05 teaches it, no player yet). Lesson example: 2-methylbutan-2-ol.
   Chemistry notes
   - Step 1: the OH takes a proton from H2SO4 (drawn H-OSO3H) -> oxonium ion + HSO4-.
   - Step 2 (slow): water leaves -> 3° carbocation at C2 (flat, empty p perpendicular to the page).
   - Step 3: HSO4- (water works too) removes a β-H from C3. That C-H is on the front face, lined up with the empty p
     orbital, so its electrons slide into the new π bond. H2SO4 is regenerated: a catalyst.
   - Zaitsev: H from C3 gives 2-methylbut-2-ene (trisubstituted, major); H from C1 or the C5 methyl gives
     2-methylbut-1-ene (disubstituted, minor). Heat + a non-nucleophilic acid favors elimination over substitution.
   Flat chain; wedge = toward the viewer. */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82, T=Math.PI/180;
function n(v){return G.norm(v);}
function on(o,deg,len,z){return [o[0]+Math.cos(deg*T)*len,o[1]+Math.sin(deg*T)*len,z==null?o[2]:z];}
var C1=[-1.3,-0.25,0], C2=[-0.433,0.25,0], C3=[0.433,-0.25,0], C4=[1.3,0.25,0];
var UPF=n([0.45,0.55,0.7]), UPB=n([-0.45,0.55,-0.7]), DNF=n([-0.45,-0.55,0.7]), DNB=n([0.45,-0.55,-0.7]);
/* alcohol: OH on a wedge (up right), CH3 (C5) on a dash (up left); at C3 the β-H on a wedge (down left), its twin behind */
var O0=G.add(C2,UPF), C5a=G.add(C2,UPB), Hb0=G.add(C3,G.sc(DNF,.8)), h3a=G.add(C3,G.sc(DNB,.62));
var Ho0=on(O0,150,OH);
/* carbocation / alkene: C5 straight up in the page; at C3 the remaining H goes into the page, pointing down */
var C5p=G.add(C2,[0,1,0]), h3p=G.add(C3,[0,-.62,0]);
/* acid H-OSO3H: far right, then its H next to the OH oxygen */
var HaFar=[1.6,1.55,0.3], OsFar=on(HaFar,10,1.0);
var HaNear=on(O0,25,1.0), OsNear=on(HaNear,0,1.0);
var HaOx=on(O0,30,OH), HoOx=on(O0,150,OH);
/* after protonation HSO4- drifts down right; later it sits next to the β-H */
var OsMid=[2.0,0.15,0], OsBase=on(Hb0,215,1.05,Hb0[2]), OsEnd=on(Hb0,215,1.05+OH,Hb0[2]);
var HbEnd=on(OsEnd,35,OH,OsEnd[2]);
/* water leaves up and to the right */
var Ow=[1.35,1.3,0.3];
function st(o){var p={C1:C1,C2:C2,C3:C3,C4:C4};for(var k in o)p[k]=o[k];
  G.tetra(C2,C1,.62,0.2).forEach(function(h,i){p['h1'+i]=h;});
  G.tetra(C3,C4,.62,0.9).forEach(function(h,i){p['h4'+i]=h;});
  G.tetra(C2,p.C5,.62,0.5).forEach(function(h,i){p['h5'+i]=h;});return p;}
var S0=st({O:O0,Ho:Ho0,C5:C5a,Hb:Hb0,h3:h3a,Ha:HaFar,Os:OsFar});
var S1=st({O:O0,Ho:Ho0,C5:C5a,Hb:Hb0,h3:h3a,Ha:HaNear,Os:OsNear});
var S2=st({O:O0,Ho:HoOx,C5:C5a,Hb:Hb0,h3:h3a,Ha:HaOx,Os:OsMid});
var S4=st({O:Ow,Ho:on(Ow,150,OH),C5:C5p,Hb:Hb0,h3:h3a,Ha:on(Ow,40,OH),Os:OsMid});
var S5=st(Object.assign({},S4,{Os:OsBase}));
var S6=st(Object.assign({},S4,{Os:OsEnd,Hb:HbEnd,h3:h3p}));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},
  O:{el:'O'},Ho:{el:'H'},Ha:{el:'H'},Os:{el:'O',label:'OSO3H',rv:'HO3SO'},Hb:{el:'H'},h3:{el:'H',skel:false}};
['h10','h11','h12','h40','h41','h42','h50','h51','h52'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CC, CO, OHa, OsHa, C3Hb, OsHb} */
  return [['C1','C2',1],['C2','C3',o.CC],['C3','C4',1],['C2','C5',1,{stereo:1}],['C2','O',o.CO,{stereo:1}],['Ho','O',1],
    ['Ha','O',o.OHa],['Ha','Os',o.OsHa],['C3','Hb',o.C3Hb,{stereo:1}],['Hb','Os',o.OsHb],['C3','h3',1,{stereo:1}],
    ['C1','h10',1],['C1','h11',1],['C1','h12',1],['C4','h40',1],['C4','h41',1],['C4','h42',1],['C5','h50',1],['C5','h51',1],['C5','h52',1]];}
var B0={CC:1,CO:1,OHa:0,OsHa:1,C3Hb:1,OsHb:0}, B2=Object.assign({},B0,{OHa:1,OsHa:0}), B4=Object.assign({},B2,{CO:0}), B6=Object.assign({},B4,{CC:2,C3Hb:0,OsHb:1});
var PORB={type:'p',at:'C2',axis:[0,0,1],label:'empty p orbital',len:58,labelDeg:200,ldx:-40,ldy:-4};
var L=330, R=640;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Acid-catalyzed dehydration (E1)',
    equation:'2-methylbutan-2-ol &nbsp;<span class="cond">—H<sub>2</sub>SO<sub>4</sub>, heat→</span>&nbsp; 2-methylbut-2-ene + H<sub>2</sub>O',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols and Phenols &nbsp;›&nbsp; <b>Dehydration mechanism</b>',
    aria:'Animated E1 mechanism of alcohol dehydration: 2-methylbutan-2-ol is protonated by sulfuric acid, water leaves to give a tertiary carbocation, and hydrogen sulfate removes a beta hydrogen to give 2-methylbut-2-ene'},
  view:{width:800,height:430,S:100,cx:330,cy:200,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2},polarity:[['Ha','+']],names:[{text:'2-methylbutan-2-ol',x:L},{text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">SO</tspan><tspan font-size="70%" dy="3">4</tspan><tspan dy="-3">, heat</tspan>',x:R}]},
    {pos:S1,bonds:bonds(B0),lp:{O:2},polarity:[['Ha','+']],glow:['O','Ha'],names:[{text:'1. protonate the OH',x:L}],
     arrows:[{from:'lp:O',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 1: an O lone pair takes the proton',ok:'Arrow 1 is right: that turns OH into a good leaving group.'},
             {from:'bond:Ha-Os',to:'atom:Os',bend:-1,h:.5,title:'Arrow 2: the H–O electrons stay on the sulfate O',ok:'Arrow 2 is right: H₂SO₄ becomes HSO₄⁻.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:1},charges:[['O','+',100],['Os','-']],names:[{text:'oxonium ion',x:L},{text:'HSO<tspan font-size="70%" dy="3">4</tspan><tspan font-size="70%" dy="-9">−</tspan>',x:R}]},
    {pos:S2,bonds:bonds(B2),lp:{O:1},charges:[['O','+',100],['Os','-']],glow:['C2'],names:[{text:'2. water leaves (slow)',x:L}],
     arrows:[{from:'bond:C2-O',to:'atom:O',bend:-1,h:.5,title:'The C–O bond breaks; water leaves with both electrons',ok:'Right: water is a good leaving group. This makes the carbocation.'}]},
    {pos:S4,bonds:bonds(B4),lp:{O:2},charges:[['C2','+',200],['Os','-']],glow:['C2'],orbitals:[PORB],names:[{text:'3° carbocation',x:L},{text:'water',x:R}]},
    {pos:S5,bonds:bonds(B4),lp:{O:2,Os:3},charges:[['C2','+',200],['Os','-']],glow:['Hb'],orbitals:[PORB],names:[{text:'3. remove a β-H (Zaitsev)',x:L}],
     arrows:[{from:'lp:Os',to:'atom:Hb',bend:1,h:.45,title:'Arrow 1: HSO₄⁻ takes the β-H on C3',ok:'Arrow 1 is right: the base takes a proton from a carbon next to the + carbon.'},
             {from:'bond:C3-Hb',to:'bond:C2-C3',bend:1,h:.45,title:'Arrow 2: the C–H electrons make the new π bond',ok:'Arrow 2 is right: they slide into the empty p orbital.'}]},
    {pos:S6,bonds:bonds(B6),lp:{O:2},glow:['C2','C3'],names:[{text:'2-methylbut-2-ene (major)',x:L},{text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O + H</tspan><tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">SO</tspan><tspan font-size="70%" dy="3">4</tspan>',x:R}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylbutan-2-ol</b>, a 3° alcohol, with concentrated <b>H<sub>2</sub>SO<sub>4</sub></b> and heat.</p><p>OH<sup>−</sup> can’t leave. The acid’s job is to turn it into water, which can.</p>'},
    {t:'1. Protonate the OH',b:'<p><b>Arrow 1:</b> an O lone pair takes the proton. <b>Arrow 2:</b> the H–O electrons stay on the sulfate oxygen, leaving HSO<sub>4</sub><sup>−</sup>.</p>'},
    {t:'Oxonium ion',b:'<p>The leaving group is now <b>water</b>. HSO<sub>4</sub><sup>−</sup> is a very weak nucleophile, which is why H<sub>2</sub>SO<sub>4</sub> gives elimination instead of substitution.</p>'},
    {t:'2. Water leaves',b:'<p>The C–O bond breaks and water leaves with both electrons. This is the <b>slow step</b>: rate depends on the alcohol only, as in every E1.</p><p class="note">The more stable the carbocation, the faster: 3° &gt; 2° &gt; 1°.</p>'},
    {t:'Carbocation',b:'<p>C2 is a flat <b>3° carbocation</b> with an empty p orbital. The C3–H on the front face lines up with it.</p><p class="note">With a 2° alcohol, check for a hydride or methyl shift at this point.</p>'},
    {t:'3. Remove a β-H',b:'<p><b>Arrow 1:</b> HSO<sub>4</sub><sup>−</sup> (or water) takes the β-H on C3. <b>Arrow 2:</b> the C–H electrons drop into the empty p orbital and make the C=C.</p><p>C3 is chosen because it gives the <b>more substituted</b> alkene (Zaitsev).</p>'},
    {t:'Products',b:'<p><b>2-Methylbut-2-ene</b> (trisubstituted, major) + water. H<sub>2</sub>SO<sub>4</sub> is back: it’s a catalyst.</p><p class="note">Taking an H from C1 or the other CH<sub>3</sub> instead gives 2-methylbut-1-ene (disubstituted, minor). This is acid-catalyzed hydration run backward; heat and removing water push it this way.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.2,ts:true},{t:2,E:.1,label:'oxonium',small:true},{t:3,E:.1},{t:3.5,E:.95,ts:true,label:'TS ‡'},{t:4,E:.6,label:'C⁺',below:true},{t:5,E:.6},{t:5.5,E:.72,ts:true},{t:6,E:.05,label:'products',below:true}],
    note:'',foot:'Step 2, losing water to make the carbocation, is the slow step.'},
  practice:{mistakes:{
    1:{'bond:C2-O>atom:O':'Not yet: OH⁻ is a bad leaving group. Protonate it first.',
       'lp:Os>atom:Hb':'Not yet: there is no carbocation, so the C–H isn’t ready to leave.',
       'bond:Ha-Os>atom:Ha':'The H–O electrons stay on the sulfate O; only the proton moves.'},
    3:{'lp:Os>atom:Hb':'Not yet: the β-H comes off after the carbocation forms (E1, not E2).',
       'bond:C2-O>atom:C2':'Water leaves with both C–O electrons.'},
    5:{'lp:Os>atom:C2':'HSO₄⁻ is a very weak nucleophile; here it acts as a base on the β-H.',
       'bond:C3-Hb>atom:Os':'The C–H electrons stay with carbon and make the π bond; only the proton goes to the base.',
       'lp:O>atom:Hb':'Water could be the base, but here use the HSO₄⁻ sitting next to the β-H.'}}}
};
})();
