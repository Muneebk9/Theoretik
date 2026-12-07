/* E2: 2-bromo-2-methylpropane (tert-butyl bromide) + NaOEt (EtOH) -> 2-methylpropene + EtOH + NaBr
   Chemistry notes
   - 3° bromide + strong base: SN2 is blocked (too hindered), so E2 dominates.
   - The β-H and Br are anti-periplanar (H–Cβ–Cα–Br dihedral = 180°): H on a wedge, Br on a dash, exactly opposite.
     As they leave, the C–H σ electrons line up with the C–Br σ*, and the π bond forms in their place.
   - Product: all four substituents of the C=C lie in one plane (the page); the old H/Br axis becomes the p orbitals' axis.
   - All nine β-H are equivalent, so there is only one alkene (no Zaitsev/Hofmann choice here; noted in the text).
   - Rate = k[RBr][EtO-]. */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, S3=Math.sqrt(3)/2;
var Ca=[0,0,0];
/* reactant: Cα tetrahedral, Br straight back (dash); Cβ, CH3, CH3 tilted toward the viewer */
var R={Ca:Ca,Cb:[K,0,1/3],M1:[-K/2,K*S3,1/3],M2:[-K/2,-K*S3,1/3],Br:[0,0,-1.25]};
R.Hb=G.add(R.Cb,[0,0,0.78]);                                 /* β-H anti-periplanar to Br */
R.h1=G.add(R.Cb,G.sc([K/2,K*S3,-1/3],.62)); R.h2=G.add(R.Cb,G.sc([K/2,-K*S3,-1/3],.62));
/* transition state: both carbons flattening, C–H and C–Br stretched along the same axis */
var T={Ca:Ca,Cb:[0.93,0,1/6],M1:G.sc(G.add([-K/2,K*S3,0],[-0.03,0.03,1/6]),1),M2:G.add([-K/2,-K*S3,0],[-0.03,-0.03,1/6]),Br:[0,0,-1.7]};
T.Hb=G.add(T.Cb,[0,0,1.08]); T.h1=G.add(T.Cb,G.sc(G.norm([0.6,0.95,-1/6]),.62)); T.h2=G.add(T.Cb,G.sc(G.norm([0.6,-0.95,-1/6]),.62));
/* product: 2-methylpropene, flat in the page */
var P={Ca:Ca,Cb:[0.87,0,0],M1:[-0.5,S3,0],M2:[-0.5,-S3,0],Br:[3.1,-0.35,-0.8]};
P.h1=G.add(P.Cb,G.sc([0.5,S3,0],.62)); P.h2=G.add(P.Cb,G.sc([0.5,-S3,0],.62));
P.Hb=G.add(R.Cb,[0.55,0.05,1.45]);
/* ethoxide oxygen: far, close, in the TS (on the C–H axis), then ethanol */
R.O=G.add(R.Hb,[0.95,0.3,0.95]);
var R1={}; for(var k in R)R1[k]=R[k]; R1.O=G.add(R.Hb,[0.42,0.1,1.0]);
T.O=G.add(T.Hb,[0.08,0,0.95]);
P.O=G.add(P.Hb,[0.08,0.05,0.85]);
/* ethyl group on oxygen (CH2 labelled, CH3 and all its H only in 3D) */
function ethyl(s){s.Et=G.add(s.O,G.sc(G.norm([0.95,0.12,0.12]),1.0));
  var c=G.tetra(s.O,s.Et,1,0.4),bi=0,bd=-1;c.forEach(function(p,i){var d=p[0];if(d>bd){bd=d;bi=i;}});
  s.Et2=c[bi];var rest=c.filter(function(_,i){return i!==bi;});
  rest.forEach(function(p,i){s['e'+i]=G.add(s.Et,G.sc(G.norm(G.sub(p,s.Et)),.62));});
  G.tetra(s.Et,s.Et2,.62,0.9).forEach(function(p,i){s['f'+i]=p;});}
function far(c,m,avoid){var best=0,bs=-1;for(var ph=0;ph<2.1;ph+=0.05){var hs=G.tetra(c,m,.62,ph),mn=1e9;hs.forEach(function(h){avoid.forEach(function(a){mn=Math.min(mn,G.len(G.sub(h,a)));});});if(mn>bs){bs=mn;best=ph;}}return G.tetra(c,m,.62,best);}
function methyls(s){far(s.Ca,s.M1,[s.Br,s.Cb,s.M2]).forEach(function(p,i){s['a'+i]=p;});far(s.Ca,s.M2,[s.Br,s.Cb,s.M1]).forEach(function(p,i){s['b'+i]=p;});}
[R,R1,T,P].forEach(function(s){ethyl(s);methyls(s);});

var atoms={Ca:{el:'C',label:''},Cb:{el:'C',label:''},M1:{el:'C',label:''},M2:{el:'C',label:''},Br:{el:'Br'},Hb:{el:'H'},
  O:{el:'O'},Et:{el:'C',label:'CH2CH3',rv:'H3CH2C',attach:'O'},Et2:{el:'C',skel:false},h1:{el:'H',skel:false},h2:{el:'H',skel:false}};
['a0','a1','a2','b0','b1','b2','e0','e1','f0','f1','f2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CC, CH, CBr, OH} */
  var b=[['Ca','Cb',o.CC],['Ca','M1',1,{stereo:1}],['Ca','M2',1,{stereo:1}],['Ca','Br',o.CBr,{stereo:1}],['Cb','Hb',o.CH,{stereo:1}],
         ['Cb','h1',1],['Cb','h2',1],['O','Hb',o.OH],['O','Et',1],['Et','Et2',1]];
  ['a0','a1','a2'].forEach(function(h){b.push(['M1',h,1]);});['b0','b1','b2'].forEach(function(h){b.push(['M2',h,1]);});
  ['e0','e1'].forEach(function(h){b.push(['Et',h,1]);});['f0','f1','f2'].forEach(function(h){b.push(['Et2',h,1]);});
  return b;}
var AB=[{at:'Ca',dx:-30,dy:-10,text:'α'},{at:'Cb',dx:22,dy:14,text:'β'}];
var nSub={text:'<tspan font-style="italic">tert</tspan>-butyl bromide',x:300}, nBase={text:'ethoxide (base)',x:560};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 7',title:'E2: bimolecular elimination',
    equation:'2-bromo-2-methylpropane + NaOCH<sub>2</sub>CH<sub>3</sub> &nbsp;<span class="cond">—EtOH→</span>&nbsp; 2-methylpropene + CH<sub>3</sub>CH<sub>2</sub>OH + NaBr',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 7 Alkyl Halides &nbsp;›&nbsp; <b>E2 mechanism</b>',aria:'Animated E2 mechanism of ethoxide with tert-butyl bromide'},
  view:{width:800,height:420,S:100,cx:320,cy:262,nameY:404,yaw:0,pitch:-42},
  atoms:atoms,
  states:[
    {pos:R,bonds:bonds({CC:1,CH:1,CBr:1,OH:0}),lp:{O:3,Br:3},charges:[['O','-']],polarity:[['Ca','+'],['Br','-']],tags:AB,names:[nSub,nBase]},
    {pos:R1,bonds:bonds({CC:1,CH:1,CBr:1,OH:0}),lp:{O:3,Br:3},charges:[['O','-']],polarity:[['Ca','+'],['Br','-']],tags:AB,glow:['Hb'],names:[nSub,nBase],
     arrows:[{from:'lp:O',to:'atom:Hb',bend:-1,h:.5,title:'Arrow 1: an ethoxide lone pair takes the β-hydrogen',ok:'Arrow 1 is right: ethoxide acts as a base and takes the β-hydrogen.'},
             {from:'bond:Cb-Hb',to:'bond:Ca-Cb',bend:-1,h:.7,title:'Arrow 2: the C–H bond electrons swing in to make the C=C π bond',ok:'Arrow 2 is right: the C–H electrons become the new π bond.'},
             {from:'bond:Ca-Br',to:'atom:Br',bend:1,h:.7,title:'Arrow 3: the C–Br bond electrons leave with bromine',ok:'Arrow 3 is right: bromide leaves with the C–Br electrons.'}]},
    {pos:T,bonds:bonds({CC:1.5,CH:.5,CBr:.5,OH:.5}),lp:{O:3,Br:3},deltas:[['O','-'],['Br','-']],bracket:true,glow:['Ca','Cb'],names:[{text:'transition state (not isolable)',x:320}]},
    {pos:P,bonds:bonds({CC:2,CH:0,CBr:0,OH:1}),lp:{O:2,Br:4},charges:[['Br','-']],
     names:[{text:'2-methylpropene',x:300},{text:'ethanol',x:500},{text:'bromide',x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b><i>tert</i>-Butyl bromide</b> is a tertiary alkyl bromide. <b>Ethoxide</b> (from sodium ethoxide) is a <b>strong base</b>.</p><p>The carbon holding Br is the <b>α carbon</b>. Its neighbours are the <b>β carbons</b>, and their hydrogens are the ones a base can remove. The α carbon is far too crowded for S<sub>N</sub>2 backside attack, so ethoxide acts as a base instead.</p><p class="note">Look at the geometry: the β-H is on a wedge and Br is on a dash, exactly opposite each other.</p>'},
    {t:'Push the arrows',b:'<p>Three arrows, all at once:</p><p><b>Arrow 1:</b> an ethoxide lone pair takes the β-hydrogen. <b>Arrow 2:</b> the C–H bond electrons swing in between the two carbons to form the π bond. <b>Arrow 3:</b> the C–Br bond electrons leave with bromine.</p><p>This only works when H and Br are <b>anti-periplanar</b>: in one plane, on opposite sides (180°). Then the C–H electrons line up with the C–Br σ* orbital they push into.</p>'},
    {t:'Transition state',b:'<p>Everything happens in <b>one concerted step</b>. The O–H bond is forming, the C–H and C–Br bonds are breaking, and the C–C bond is partly double.</p><p>Both the base and the substrate are in this step, so rate = <i>k</i>[RBr][EtO<sup>−</sup>]. That’s the “2” in E2.</p>'},
    {t:'Products',b:'<p><b>2-Methylpropene</b>, plus ethanol and bromide. Both alkene carbons are now sp², so all four groups on the C=C lie flat in one plane.</p><p>The p orbitals of the new π bond point along the old H…Br axis, which is why that axis had to be lined up.</p><p class="note">All nine β-hydrogens here are equivalent, so only one alkene forms. When the β carbons differ, the more substituted alkene (<b>Zaitsev</b>) usually wins, but a bulky base like <i>tert</i>-butoxide favours the less substituted one (<b>Hofmann</b>).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:1,ts:true,label:'TS ‡'},{t:3,E:-.3,label:'products',below:true}],note:'one step, no intermediate'},
  practice:{mistakes:{1:{
    'lp:O>atom:Ca':'Ethoxide is acting as a base here, not a nucleophile: the 3° carbon is too crowded to attack. Aim at the β-hydrogen.',
    'lp:O>atom:Cb':'Not the carbon. A base takes a proton: aim at the β-hydrogen.',
    'lp:O>atom:Br':'Bromine is already electron-rich. The base takes the β-hydrogen.',
    'bond:Cb-Hb>atom:Hb':'The C–H electrons stay with carbon. The H leaves as H⁺, taken by the base.',
    'bond:Cb-Hb>atom:Cb':'Close: aim at the C–C bond itself, where those electrons become the new π bond.',
    'bond:Cb-Hb>atom:Ca':'Close: aim at the middle of the C–C bond, where the new π bond forms.',
    'bond:Br-Ca>atom:Ca':'The C–Br electrons go to bromine, the more electronegative atom.',
    'lp:Br>*':'Bromine’s lone pairs don’t move. It’s the C–Br bond that breaks.'}}}
};
})();
