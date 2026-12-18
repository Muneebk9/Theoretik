/* Hofmann elimination: (pentan-2-yl)trimethylammonium hydroxide, heat -> pent-1-ene + N(CH3)3 + H2O
   Added Dec 17 (source check: Ch 22 section 04 teaches it with pentan-2-amine, no player yet).
   Chemistry notes
   - Before this: excess CH3I puts three methyls on N (exhaustive methylation), and Ag2O/H2O swaps I− for HO−
     (own player since Dec 18: exhaustive-methylation). This player starts from the trimethylammonium ion + hydroxide.
   - E2, one step, three arrows. The β-H is anti-periplanar to the C–N+ bond: H on a wedge, N(CH3)3 on a dash
     (same geometry and view as the E2 player).
   - Hydroxide takes an H from C1 (the CH3 end), not from C3: the bulky N(CH3)3+ group makes the less hindered H easier
     to reach, so the LESS substituted alkene (pent-1-ene, Hofmann product) is major. Pent-2-ene is minor (text only).
   - N(CH3)3 is drawn as a condensed label; its carbons and H's are 3D only. */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, S3=Math.sqrt(3)/2;
var Ca=[0,0,0];
function far(c,m,avoid,len){var best=0,bs=-1;for(var ph=0;ph<2.1;ph+=0.05){var hs=G.tetra(c,m,len||.62,ph),mn=1e9;hs.forEach(function(h){avoid.forEach(function(a){mn=Math.min(mn,G.len(G.sub(h,a)));});});if(mn>bs){bs=mn;best=ph;}}return G.tetra(c,m,len||.62,best);}
/* reactant: Cα (C2) tetrahedral; N straight back (dash); Cβ (C1) up front; propyl (C3) and Hα splayed */
var R={Ca:Ca,Cb:[K,0,1/3],C3:[-K/2,K*S3,1/3],Ha:G.sc([-K/2,-K*S3,1/3],.75),N:[0,0,-1.3]};
R.Hb=G.add(R.Cb,[0,0,0.78]);
R.h1=G.add(R.Cb,G.sc([K/2,K*S3,-1/3],.62)); R.h2=G.add(R.Cb,G.sc([K/2,-K*S3,-1/3],.62));
var T={Ca:Ca,Cb:[0.93,0,1/6],C3:G.add([-K/2,K*S3,0],[-0.03,0.03,1/6]),Ha:G.sc(G.add([-K/2,-K*S3,0],[-0.03,-0.03,1/6]),.75),N:[0,0,-1.75]};
T.Hb=G.add(T.Cb,[0,0,1.08]); T.h1=G.add(T.Cb,G.sc(G.norm([0.6,0.95,-1/6]),.62)); T.h2=G.add(T.Cb,G.sc(G.norm([0.6,-0.95,-1/6]),.62));
/* product: pent-1-ene flat in the page */
var P={Ca:Ca,Cb:[0.87,0,0],C3:[-0.5,S3,0],Ha:G.sc([-0.5,-S3,0],.75),N:[2.7,0.25,-0.8]};
P.h1=G.add(P.Cb,G.sc([0.5,S3,0],.62)); P.h2=G.add(P.Cb,G.sc([0.5,-S3,0],.62));
P.Hb=G.add(R.Cb,[0.55,0.05,1.45]);
/* hydroxide O (+ its H) far, close, in the TS (on the C–H axis), then water */
R.O=G.add(R.Hb,[0.95,0.3,0.95]);
var R1={}; for(var k in R)R1[k]=R[k]; R1.O=G.add(R.Hb,[0.42,0.1,1.0]);
T.O=G.add(T.Hb,[0.08,0,0.95]);
P.O=G.add(P.Hb,[0.08,0.05,0.85]);
function fill(s){
  s.Ho=G.add(s.O,G.sc(G.norm([0.9,0.35,0.2]),.7));
  /* propyl: C3 -> C4 -> C5, kept away from the rest */
  var c4=far(s.Ca,s.C3,[s.Cb,s.N,s.Ha,s.O],1.0);c4.sort(function(a,b){return (b[1]-0.3*b[0])-(a[1]-0.3*a[0]);});s.C4=c4[0];
  var c5=far(s.C3,s.C4,[s.Ca,s.Cb,s.N],1.0);c5.sort(function(a,b){return a[0]-b[0];});s.C5=c5[0];
  var r3=G.sp3Pair(s.C3,s.Ca,s.C4);s.p3a=G.add(s.C3,G.sc(r3[0],.62));s.p3b=G.add(s.C3,G.sc(r3[1],.62));
  var r4=G.sp3Pair(s.C4,s.C3,s.C5);s.p4a=G.add(s.C4,G.sc(r4[0],.62));s.p4b=G.add(s.C4,G.sc(r4[1],.62));
  G.tetra(s.C4,s.C5,.62,0.4).forEach(function(p,i){s['p5'+i]=p;});
  /* N(CH3)3: three methyls pointing away from Cα (3D only) */
  far(s.Ca,s.N,[s.Cb,s.C3,s.Ha,G.add(s.N,[0,-2,0])],1.0).forEach(function(p,i){s['Nm'+i]=p;G.tetra(s.N,p,.62,0.5).forEach(function(q,j){s['n'+i+j]=q;});});}
[R,R1,T,P].forEach(fill);

var atoms={Ca:{el:'C',label:''},Cb:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},Ha:{el:'H',skel:false},
  N:{el:'N',label:'N(CH3)3',rv:'(H3C)3N'},Hb:{el:'H'},O:{el:'O'},Ho:{el:'H'},h1:{el:'H',skel:false},h2:{el:'H',skel:false},
  p3a:{el:'H',skel:false},p3b:{el:'H',skel:false},p4a:{el:'H',skel:false},p4b:{el:'H',skel:false},p50:{el:'H',skel:false},p51:{el:'H',skel:false},p52:{el:'H',skel:false}};
for(var i=0;i<3;i++){atoms['Nm'+i]={el:'C',skel:false};for(var j=0;j<3;j++)atoms['n'+i+j]={el:'H',skel:false};}
function bonds(o){ /* o: {CC, CH, CN, OH} */
  var b=[['Ca','Cb',o.CC],['Ca','C3',1,{stereo:1}],['Ca','Ha',1],['Ca','N',o.CN,{stereo:1}],['Cb','Hb',o.CH,{stereo:1}],
    ['Cb','h1',1],['Cb','h2',1],['Hb','O',o.OH],['Ho','O',1],['C3','C4',1],['C4','C5',1],
    ['C3','p3a',1],['C3','p3b',1],['C4','p4a',1],['C4','p4b',1],['C5','p50',1],['C5','p51',1],['C5','p52',1]];
  for(var i=0;i<3;i++){b.push(['N','Nm'+i,1]);for(var j=0;j<3;j++)b.push(['Nm'+i,'n'+i+j,1]);}
  return b;}
var AB=[{at:'Ca',dx:-30,dy:-10,text:'α'},{at:'Cb',dx:22,dy:14,text:'β'}];
var nSub={text:'(pentan-2-yl)trimethylammonium',x:300}, nBase={text:'hydroxide (base)',x:590};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 22',title:'Hofmann elimination',
    equation:'(pentan-2-yl)trimethylammonium hydroxide &nbsp;<span class="cond">—heat→</span>&nbsp; pent-1-ene + N(CH<sub>3</sub>)<sub>3</sub> + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 22 Amines &nbsp;›&nbsp; <b>Hofmann elimination mechanism</b>',
    aria:'Animated Hofmann elimination: hydroxide removes a hydrogen from the methyl end, anti to the trimethylammonium group, giving pent-1-ene, the less substituted alkene'},
  view:{width:800,height:470,S:96,cx:320,cy:236,nameY:456,yaw:0,pitch:-42},
  atoms:atoms,
  states:[
    {pos:R,bonds:bonds({CC:1,CH:1,CN:1,OH:0}),lp:{O:3},charges:[['N','+'],['O','-']],tags:AB,names:[nSub,nBase]},
    {pos:R1,bonds:bonds({CC:1,CH:1,CN:1,OH:0}),lp:{O:3},charges:[['N','+'],['O','-']],tags:AB,glow:['Hb'],names:[nSub,nBase],
     arrows:[{from:'lp:O',to:'atom:Hb',bend:-1,h:.5,title:'Arrow 1: hydroxide takes an H from the CH3 end',ok:'Arrow 1 is right: the least hindered β-H, anti to the leaving group.'},
             {from:'bond:Cb-Hb',to:'bond:Ca-Cb',bend:-1,h:.7,title:'Arrow 2: the C–H electrons make the C=C π bond',ok:'Arrow 2 is right: the C–H electrons become the new π bond.'},
             {from:'bond:Ca-N',to:'atom:N',bend:1,h:.7,title:'Arrow 3: the C–N bond breaks; trimethylamine leaves',ok:'Arrow 3 is right: N(CH₃)₃ leaves as a neutral amine.'}]},
    {pos:T,bonds:bonds({CC:1.5,CH:.5,CN:.5,OH:.5}),lp:{O:3},deltas:[['O','-'],['N','+']],bracket:true,glow:['Ca','Cb'],names:[{text:'transition state (one step)',x:320}]},
    {pos:P,bonds:bonds({CC:2,CH:0,CN:0,OH:1}),lp:{O:2,N:1},labelDir:{N:'right'},
     names:[{text:'pent-1-ene (Hofmann, major)',x:290},{text:'water',x:500},{text:chem3('N(CH_3)_3'),x:650}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Pentan-2-amine was first treated with <b>excess CH<sub>3</sub>I</b>, which puts three methyls on N, then with <b>Ag<sub>2</sub>O, H<sub>2</sub>O</b>, which swaps iodide for hydroxide. Those steps have their own player, “Exhaustive methylation”.</p><p>Now –N(CH<sub>3</sub>)<sub>3</sub><sup>+</sup> is a decent leaving group (it leaves as neutral trimethylamine), and HO<sup>−</sup> is the base. Heat drives the E2.</p>'},
    {t:'Push the arrows',b:'<p>One step, three arrows, just like E2: <b>Arrow 1:</b> hydroxide takes a β-H. <b>Arrow 2:</b> the C–H electrons make the π bond. <b>Arrow 3:</b> the C–N bond breaks.</p><p>The H (wedge) and N(CH<sub>3</sub>)<sub>3</sub><sup>+</sup> (dash) are <b>anti-periplanar</b>.</p>'},
    {t:'Transition state',b:'<p>All bonds change at once. The big N(CH<sub>3</sub>)<sub>3</sub><sup>+</sup> group crowds the CH<sub>2</sub> side (C3), so the base reaches the H’s on the CH<sub>3</sub> end (C1) much more easily.</p>'},
    {t:'Products',b:'<p><b>Pent-1-ene</b>, the <b>less substituted</b> alkene (Hofmann product), is the major product. Pent-2-ene (Zaitsev) is minor.</p><p class="note">Opposite of most E2 reactions with small bases. Bulky bases (like <i>t</i>-BuO<sup>−</sup>) also favor the Hofmann product.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:1,ts:true,label:'TS ‡'},{t:3,E:-.3,label:'products',below:true}],note:'one step, no intermediate'},
  practice:{mistakes:{1:{
    'lp:O>atom:Ca':'Hydroxide acts as a base here. Aim at a β-hydrogen.',
    'lp:O>atom:N':'The N is already full (four bonds and a +). The base takes the β-hydrogen.',
    'bond:Cb-Hb>atom:Hb':'The C–H electrons stay with carbon and make the π bond.',
    'bond:Ca-N>atom:Ca':'The C–N electrons go with nitrogen, which leaves as neutral N(CH₃)₃.'}}}
};
function chem3(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
})();
