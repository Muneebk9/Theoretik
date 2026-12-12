/* Williamson ether synthesis: butan-2-ol + NaH, then CH3CH2Br -> 2-ethoxybutane (the Ch 13 lesson's example)
   Chemistry notes
   - Step 1: hydride (H⁻ from NaH) is a strong base: it takes the O–H proton, giving the alkoxide and H2 gas,
     which bubbles off (that makes this step irreversible). Na⁺ is a spectator, shown only in the names.
   - Step 2: the alkoxide does SN2 on bromoethane: backside attack on the CH2 carbon, opposite Br, one step.
     A 1° halide is used on purpose: a 2° or 3° halide with a strong base like RO⁻ mostly gives E2.
   - The alcohol's stereocenter (C2) isn't touched (its C–O bond never breaks), so its configuration is kept.
     Shown without a wedge, as in the lesson (either enantiomer works the same way).
   - Flat drawing (pitch 0); the CH2 carbon flips like an umbrella in the SN2 step. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
function n(v){return G.norm(v);}
var C1=[-0.87,-0.5,0],C2=[0,0,0],C3=[0.87,-0.5,0],C4=[1.73,0,0];
var O=G.add(C2,n([0,0.87,0.49]));
var Hc2=G.add(C2,G.sc(n(G.sc(G.add(G.add(n(C1),n(C3)),n(O)),-1)),.62));
var dH=n([-0.87,0.45,0]), Ho0=G.add(O,G.sc(dH,HL));
var u=n([1,0.25,0]), TR=n([-0.45,0.9,0.1]), TP=n([0.45,0.9,0]);
var chain={C1:C1,C2:C2,C3:C3,C4:C4,O:O,Hc2:Hc2};
G.tetra(C2,C1,.62,0.4).forEach(function(q,i){chain['a'+i]=q;});
G.tetra(C3,C4,.62,0.4).forEach(function(q,i){chain['c'+i]=q;});
var q3=G.sp3Pair(C3,C2,C4); chain.b0=G.add(C3,G.sc(q3[0],.62)); chain.b1=G.add(C3,G.sc(q3[1],.62));
/* bromoethane: Ce on the line from O, Br beyond it; CH3 and the two H's point back toward O (before) or away (after) */
function ethyl(Ce,par,tgt,s){var best=null,bs=-9;for(var ph=0;ph<6.28;ph+=0.02){var hs=G.tetra(par,Ce,1,ph);var sc=G.dot(n(G.sub(hs[0],Ce)),tgt);if(sc>bs){bs=sc;best=hs;}}
  s.Ce=Ce;s.Cf=best[0];s.e1=G.add(Ce,G.sc(n(G.sub(best[1],Ce)),.62));s.e2=G.add(Ce,G.sc(n(G.sub(best[2],Ce)),.62));
  G.tetra(Ce,s.Cf,.62,0.5).forEach(function(q,i){s['f'+i]=q;});return s;}
function st(o){var s=Object.assign({},chain);for(var k in o)s[k]=o[k];return s;}
var Ce0=G.add(O,G.sc(u,2.7)), Br0=G.add(Ce0,G.sc(u,1.25));
var Ce3=G.add(O,G.sc(u,2.0)), Br3=G.add(Ce3,G.sc(u,1.25));
var Ce4=G.add(O,G.sc(u,1.0)), Br4=G.add(Ce4,G.sc(u,2.5));
/* hydride first sits up-left of the O–H; then H2 drifts away */
var S0=ethyl(Ce0,Br0,TR,st({Ho:Ho0,Hh:G.add(Ho0,G.sc(dH,1.6)),Br:Br0}));
var S1=ethyl(Ce0,Br0,TR,st({Ho:Ho0,Hh:G.add(Ho0,G.sc(dH,1.3)),Br:Br0}));
var H2a=G.add(O,G.sc(dH,1.7)), S2=ethyl(Ce0,Br0,TR,st({Ho:H2a,Hh:G.add(H2a,G.sc(n([-0.95,-0.3,0]),0.75)),Br:Br0}));
var H2b=G.add(O,G.sc(dH,2.3)), S3=ethyl(Ce3,Br3,TR,st({Ho:H2b,Hh:G.add(H2b,G.sc(n([-0.95,-0.3,0]),0.75)),Br:Br3}));
var S4=ethyl(Ce4,O,TP,st({Ho:H2b,Hh:G.add(H2b,G.sc(n([-0.95,-0.3,0]),0.75)),Br:Br4}));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},O:{el:'O'},Ho:{el:'H'},Hh:{el:'H'},
  Ce:{el:'C',label:''},Cf:{el:'C',label:''},Br:{el:'Br'},Hc2:{el:'H',skel:false}};
['a0','a1','a2','b0','b1','c0','c1','c2','e1','e2','f0','f1','f2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {OH, HH, CeO, CeBr} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C2','O',1],['C2','Hc2',1],['Ho','O',o.OH],['Hh','Ho',o.HH],['Ce','O',o.CeO],['Br','Ce',o.CeBr],['Ce','Cf',1],
         ['Ce','e1',1],['Ce','e2',1],['C3','b0',1],['C3','b1',1]];
  ['a0','a1','a2'].forEach(function(h){b.push(['C1',h,1]);});['c0','c1','c2'].forEach(function(h){b.push(['C4',h,1]);});
['f0','f1','f2'].forEach(function(h){b.push(['Cf',h,1]);});
  return b;}
var ETBR=['Ce','Cf','Br','e1','e2','f0','f1','f2'];
var nap='Na<tspan font-size="70%" dy="-6">+</tspan><tspan dy="6">';

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 13',title:'Williamson ether synthesis',
    equation:'butan-2-ol &nbsp;<span class="cond">—1. NaH &nbsp;2. CH<sub>3</sub>CH<sub>2</sub>Br→</span>&nbsp; 2-ethoxybutane',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 13 Ethers and Epoxides &nbsp;›&nbsp; <b>Williamson ether synthesis mechanism</b>',aria:'Animated mechanism of the Williamson ether synthesis: sodium hydride deprotonates butan-2-ol, then the alkoxide does SN2 on bromoethane'},
  view:{width:800,height:420,S:95,cx:330,cy:250,nameY:404,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({OH:1,HH:0,CeO:0,CeBr:1}),hide:ETBR,lp:{O:2,Hh:1},charges:[['Hh','-']],names:[{text:'butan-2-ol',x:300},{text:nap+' H⁻ (NaH)</tspan>',x:110}]},
    {pos:S1,bonds:bonds({OH:1,HH:0,CeO:0,CeBr:1}),hide:ETBR,lp:{O:2,Hh:1},charges:[['Hh','-']],glow:['Ho'],names:[{text:'butan-2-ol + hydride',x:260}],
     arrows:[{from:'lp:Hh',to:'atom:Ho',bend:1,h:.5,title:'Arrow 1: hydride takes the O–H proton',ok:'Arrow 1 is right: hydride (H⁻) is the base and takes the proton on oxygen.'},
             {from:'bond:Ho-O',to:'atom:O',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, making the alkoxide.'}]},
    {pos:S2,bonds:bonds({OH:0,HH:1,CeO:0,CeBr:1}),hide:ETBR,lp:{O:3},charges:[['O','-']],glow:['O'],names:[{text:'alkoxide ('+nap+' nearby)</tspan>',x:300},{text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3"> gas</tspan>',x:110}]},
    {pos:S3,bonds:bonds({OH:0,HH:1,CeO:0,CeBr:1}),hide:['Ho','Hh'],lp:{O:3,Br:3},charges:[['O','-']],polarity:[['Ce','+'],['Br','-']],glow:['Ce'],names:[{text:'alkoxide + bromoethane',x:360}],
     arrows:[{from:'lp:O',to:'atom:Ce',bend:1,h:.45,title:'Arrow 1: the alkoxide attacks the CH₂ carbon from the back',ok:'Arrow 1 is right: the O⁻ lone pair attacks the carbon bonded to Br, opposite the C–Br bond.'},
             {from:'bond:Br-Ce',to:'atom:Br',bend:1,h:.55,title:'Arrow 2: the C–Br electrons leave with bromide',ok:'Arrow 2 is right: the C–Br electrons leave with bromide in the same step.'}]},
    {pos:S4,bonds:bonds({OH:0,HH:1,CeO:1,CeBr:0}),hide:['Ho','Hh'],lp:{O:2,Br:4},charges:[['Br','-']],glow:['O','Ce'],names:[{text:'2-ethoxybutane',x:330},{text:'Br⁻ ('+nap+'Br)</tspan>',x:660}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butan-2-ol</b> is a weak nucleophile. <b>NaH</b> supplies hydride, H⁻, a very strong base (its conjugate acid, H<sub>2</sub>, has pK<sub>a</sub> about 35).</p>'},
    {t:'Step 1: make the alkoxide',b:'<p><b>Arrow 1:</b> hydride takes the O–H proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Alkoxide + H₂',b:'<p>The <b>alkoxide</b> (RO⁻ Na⁺) is a strong nucleophile. H<sub>2</sub> gas bubbles away, so this step can’t reverse.</p><p>The stereocenter’s C–O bond never broke, so its configuration is <b>kept</b>.</p>'},
    {t:'Step 2: SN2 on the alkyl halide',b:'<p><b>Arrow 1:</b> the O⁻ lone pair attacks the CH<sub>2</sub> carbon from the <b>back</b>, opposite Br. <b>Arrow 2:</b> the C–Br bond breaks in the same step.</p><p>Use a <b>methyl or 1° halide</b>: with a 2° or 3° halide, RO⁻ mostly acts as a base (E2).</p>'},
    {t:'Product',b:'<p><b>2-Ethoxybutane</b> + NaBr. The CH<sub>2</sub> carbon flipped like an umbrella (inversion), but it isn’t a stereocenter.</p><p class="note">For an unsymmetrical ether, put the <b>crowded</b> group on the alkoxide and the <b>less crowded</b> one on the halide.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.3,ts:true},{t:2,E:-.25,label:'RO⁻ + H₂',small:true},{t:3,E:-.25},{t:3.5,E:.55,ts:true,label:'TS ‡'},{t:4,E:-.6,label:'ether',below:true}],
    note:'',foot:'The SN2 step (step 2) is the slow one.'},
  practice:{mistakes:{
    1:{'lp:Hh>atom:O':'Hydride takes the H on oxygen, not the oxygen itself.',
       'bond:Ho-O>atom:Ho':'The O–H electrons stay on oxygen; only the proton moves.',
       'lp:O>*':'First make the alkoxide: hydride takes the O–H proton.',
       'lp:Hh>atom:C2':'Hydride is the base here: it takes the acidic O–H proton.'},
    3:{'lp:O>atom:Br':'The alkoxide attacks the carbon bonded to Br, not the bromine.',
       'lp:O>atom:Cf':'Attack the CH₂ carbon that holds the Br, from the side opposite Br.',
       'bond:Br-Ce>atom:Ce':'The C–Br electrons leave with bromide.',
       'bond:Br-Ce>atom:O':'The C–Br electrons go to bromine, the leaving group.'}}}
};
})();
