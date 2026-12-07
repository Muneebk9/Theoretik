/* E1 on a ring: 1-bromo-1-methylcyclohexane, H2O, heat -> 1-methylcyclohexene + H3O+ + Br-
   Drawing rule (MONEY): rings are flat cyclic structures, never chairs unless the lesson is about chairs.
   Chemistry notes
   - Same substrate as the SN1 page; weak base + 3° substrate + heat -> E1 (SN1 competes).
   - Step 1 (ionization) is rate-determining: rate = k[RBr] (the "1" in E1).
   - 3° carbocation: planar, empty p orbital perpendicular to the page. The β C–H drawn on a wedge at C2 is lined up with
     that p orbital (hyperconjugation), so its electrons can slide straight into the new π bond.
   - Water (solvent) is the base; Br- is far too weak a base to compete.
   - Zaitsev: H from C2 or C6 (equivalent) gives 1-methylcyclohexene (trisubstituted, major);
     H from CH3 gives methylenecyclohexane (disubstituted, minor). */
(function(){
var G=TheoretikMechanism.Geo, VIEW={yaw:0,pitch:0}, OH=0.82, S3=Math.sqrt(3)/2;
function p2(q){return [q[0],q[1]];}
function d2(a,b){var A=p2(a),B=p2(b);return Math.hypot(A[0]-B[0],A[1]-B[1]);}
/* flat regular hexagon, side 1, centre at origin; C1 = right-hand vertex, C2 = upper right, numbering counter-clockwise */
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0],C2=C[1];
var FRONT=G.norm([0.55,0.5,0.67]), BACK=G.norm([0.55,-0.5,-0.67]);
var Me0=G.add(C1,FRONT), Br0=G.add(C1,G.sc(BACK,1.2)), MeP=G.add(C1,[1,0,0]);

/* ring CH2 hydrogens (3D only): one in front of the ring plane, one behind, both tilted outward */
function outw(c){return G.norm([c[0],c[1],0]);}
var ringH={};
for(var j=1;j<6;j++){var o=outw(C[j]);
  ringH['h'+j+'a']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+j+'b']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}
/* the β-H on C2 that is removed: the front one, drawn on a wedge and a little longer so it is easy to click */
var Hb0=G.add(C2,G.sc(G.norm(G.add(G.sc(outw(C2),0.58),[0,0,0.81])),.95));
delete ringH.h1a;
var h1bProd=G.add(C2,G.sc(outw(C2),.62));   /* sp2 C2: its remaining H moves into the ring plane */

function pickPhase(parent,atom,avoid){var best=0,bs=-1e9;for(var ph=0;ph<6.28;ph+=0.04){var hs=G.tetra(parent,atom,OH,ph),m=1e9;
  hs.slice(0,2).forEach(function(h){m=Math.min(m,d2(h,atom)*1.6);avoid.forEach(function(a){m=Math.min(m,d2(h,a));});});m=Math.min(m,d2(hs[0],hs[1]));
  var sc=m+0.15*(hs[0][0]+hs[1][0]+hs[0][1]+hs[1][1]);if(sc>bs){bs=sc;best=ph;}}return best;}
function waterH(O,toward,avoid){var h=G.tetra(toward,O,OH,pickPhase(toward,O,[toward].concat(avoid||[])));return [h[0],h[1]];}

/* water (the base): far, then lined up on the β C–H, then hydronium */
var Ofar=G.add(C2,[1.35,0.72,0.4]), Onear=G.add(Hb0,[0.42,0.42,0.8]);
var Oprod=G.add(Onear,[0.85,-0.3,0.1]), HbProd=G.add(Oprod,G.sc(G.norm(G.sub(Hb0,Onear)),OH));
var wFar=waterH(Ofar,G.add(Ofar,[-1,-0.3,0])), wNear=waterH(Onear,Hb0,[C2]), wProd=waterH(Oprod,HbProd,[C2]);

var Br2=G.add(C1,[1.3,-1.3,-1.1]), BrIon=G.add(C1,[2.5,-0.95,-0.6]);
function methylH(c,m){var h=G.tetra(c,m,.62,0.4);return {m0:h[0],m1:h[1],m2:h[2]};}
function state(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var j2=1;j2<6;j2++)p['C'+(j2+1)]=C[j2];for(var k2 in o)p[k2]=o[k2];return p;}

var P0=state(Object.assign({C1:C1,Me:Me0,Br:Br0,Hb:Hb0,O:Ofar,Ha:wFar[0],Hc:wFar[1]},methylH(C1,Me0)));
var P2=state(Object.assign({C1:C1,Me:MeP,Br:Br2,Hb:Hb0,O:Ofar,Ha:wFar[0],Hc:wFar[1]},methylH(C1,MeP)));
var P3=state(Object.assign({},P2,{Br:BrIon,O:Onear,Ha:wNear[0],Hc:wNear[1]}));
var P4=state(Object.assign({},P3,{Hb:HbProd,O:Oprod,Ha:wProd[0],Hc:wProd[1],h1b:h1bProd}));

var atoms={C1:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},Br:{el:'Br'},Hb:{el:'H'},
  O:{el:'O'},Ha:{el:'H'},Hc:{el:'H'},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r=2;r<=6;r++)atoms['C'+r]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};

function bonds(o){ /* o: {CBr, CC, CH, OH} */
  var IN={inner:[0,0,0]};
  var bl=[['C1','C2',o.CC,IN],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],['C1','Me',1,{stereo:1}],
          ['C1','Br',o.CBr,{stereo:1}],['C2','Hb',o.CH,{stereo:1}],['O','Hb',o.OH],['O','Ha',1],['O','Hc',1],['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var j3=1;j3<6;j3++){if(ringH['h'+j3+'a'])bl.push(['C'+(j3+1),'h'+j3+'a',1]);bl.push(['C'+(j3+1),'h'+j3+'b',1]);}
  return bl;
}
var W='H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O</tspan>';
var nmSub={text:'1-bromo-1-methylcyclohexane',x:250}, nmW={text:W+' (solvent and weak base)',x:560};
var nmCat={text:'3° carbocation',x:250}, nmBr={text:'bromide',x:600};
var ORB={type:'p',at:'C1',axis:[0,0,1],label:'empty p orbital',len:64,labelDeg:62,ldx:34,ldy:6};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 7',title:'E1: unimolecular elimination',
    equation:'1-bromo-1-methylcyclohexane + H<sub>2</sub>O &nbsp;<span class="cond">—heat→</span>&nbsp; 1-methylcyclohexene + H<sub>3</sub>O<sup>+</sup> + Br<sup>−</sup>',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 7 Alkyl Halides &nbsp;›&nbsp; <b>E1 mechanism</b>',aria:'Animated E1 mechanism of 1-bromo-1-methylcyclohexane in hot water'},
  view:{width:800,height:430,S:96,cx:250,cy:262,nameY:414,yaw:VIEW.yaw,pitch:VIEW.pitch},
  atoms:atoms,
  states:[
    {pos:P0,bonds:bonds({CBr:1,CC:1,CH:1,OH:0}),lp:{Br:3,O:2},polarity:[['C1','+'],['Br','-']],names:[nmSub,nmW]},
    {pos:P0,bonds:bonds({CBr:1,CC:1,CH:1,OH:0}),lp:{Br:3,O:2},polarity:[['C1','+'],['Br','-']],glow:['C1'],names:[nmSub,nmW],
     arrows:[{from:'bond:C1-Br',to:'atom:Br',bend:-1,h:.8,title:'The C–Br bond breaks: both electrons go to bromine',ok:'Right: the C–Br bond breaks and both electrons go to bromine. No base is involved yet.'}]},
    {pos:P2,bonds:bonds({CBr:0,CC:1,CH:1,OH:0}),lp:{Br:4,O:2},charges:[['C1','+',55],['Br','-']],glow:['C1'],orbitals:[ORB],names:[nmCat,nmBr]},
    {pos:P3,bonds:bonds({CBr:0,CC:1,CH:1,OH:0}),lp:{Br:4,O:2},charges:[['C1','+',55],['Br','-']],glow:['Hb'],orbitals:[ORB],names:[nmCat,nmBr],
     arrows:[{from:'lp:O',to:'atom:Hb',bend:1,h:.55,title:'Arrow 1: a water lone pair takes the β-hydrogen',ok:'Arrow 1 is right: water acts as a base and takes the β-hydrogen.'},
             {from:'bond:C2-Hb',to:'bond:C1-C2',bend:-1,h:.6,title:'Arrow 2: the C–H bond electrons move in to form the C=C π bond',ok:'Arrow 2 is right: the C–H electrons fill the empty p orbital and become the π bond.'}]},
    {pos:P4,bonds:bonds({CBr:0,CC:2,CH:0,OH:1}),lp:{Br:4,O:1},charges:[['O','+'],['Br','-']],
     names:[{text:'1-methylcyclohexene',x:250},{text:'hydronium',x:470},nmBr]}
  ],
  steps:[
    {t:'Reactants',b:'<p>The same <b>tertiary</b> bromide as on the S<sub>N</sub>1 page, but now the water is <b>hot</b>. Water is a weak base and a weak nucleophile.</p><p>Weak base + 3° substrate + heat favours <b>E1</b>. The carbons next to C1 (C2, C6 and the CH<sub>3</sub> carbon) are the <b>β carbons</b>; one of their hydrogens will be lost.</p><p class="note">S<sub>N</sub>1 competes under the same conditions. Heat tips the balance toward elimination.</p>'},
    {t:'Ionization',b:'<p>Exactly as in S<sub>N</sub>1: the C–Br bond breaks on its own and both electrons leave with bromine.</p><p>This is the <b>slow, rate-determining step</b>, so rate = <i>k</i>[RBr]. Only one molecule is in it: that’s the “1” in E1.</p>'},
    {t:'Carbocation',b:'<p>C1 is a flat <b>3° carbocation</b> with an <b>empty p orbital</b> pointing straight out of the page.</p><p>Look at the β-H on C2 drawn on a <b>wedge</b>: its C–H bond points the same way as that p orbital. The two overlap a little (<b>hyperconjugation</b>), which stabilizes the cation and makes that H acidic enough for even water to remove.</p>'},
    {t:'Deprotonation',b:'<p>Two arrows, in one fast step:</p><p><b>Arrow 1:</b> a water lone pair takes the β-hydrogen. <b>Arrow 2:</b> the C–H bond electrons slide into the empty p orbital and become the C1=C2 <b>π bond</b>.</p><p class="note">Bromide could act as the base in principle, but it is far too weak. The solvent water does it.</p>'},
    {t:'Products',b:'<p><b>1-Methylcyclohexene</b>, plus H<sub>3</sub>O<sup>+</sup> and Br<sup>−</sup>.</p><p>Losing an H from C2 (or C6, which gives the same alkene) makes the <b>more substituted</b>, more stable alkene: the <b>Zaitsev</b> product, which is major. Losing an H from CH<sub>3</sub> gives methylenecyclohexane, the minor product.</p><p class="note">Heat favours elimination over S<sub>N</sub>1 because two molecules become three (an entropy gain).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1,ts:true,label:'TS₁ ‡'},{t:2,E:.6,label:'C⁺',below:true},{t:3,E:.6},{t:3.5,E:.74,ts:true,label:'TS₂'},{t:4,E:-.05,label:'products',below:true}],
    note:'',foot:'Step 1 (ionization) is slowest: it sets the rate.'},
  practice:{mistakes:{
    1:{'lp:O>atom:C1':'Not yet. In E1 the leaving group leaves first; the base acts only after the carbocation forms.',
       'lp:O>atom:Hb':'Not yet. In E1 the leaving group leaves first; the base removes a proton only after the carbocation forms.',
       'bond:Br-C1>atom:C1':'Both electrons of the C–Br bond go to bromine, the more electronegative atom.',
       'lp:Br>*':'Bromine’s lone pairs don’t move. It’s the C–Br bond that breaks.'},
    3:{'lp:O>atom:C1':'Attacking C1 would give the S<sub>N</sub>1 product (an alcohol). For E1, water acts as a base: take a β-hydrogen.',
       'lp:O>atom:C2':'A base takes a proton: aim at the β-hydrogen, not the carbon.',
       'bond:C2-Hb>atom:Hb':'The C–H electrons stay behind and form the π bond; only the proton (H⁺) leaves.',
       'bond:C2-Hb>atom:C1':'Close: aim at the C1–C2 bond itself, where the new π bond forms.',
       'bond:C2-Hb>atom:C2':'Close: aim at the C1–C2 bond, where the new π bond forms.',
       'lp:Br>atom:Hb':'Bromide is far too weak a base. The solvent water removes the proton.',
       'lp:Br>*':'Bromide is far too weak a base to take part. Use a water lone pair.'}}}
};
})();
