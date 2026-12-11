/* Electrophilic addition of HBr (Markovnikov): 2-methylpropene + HBr -> 2-bromo-2-methylpropane
   Chemistry notes
   - Step 1 (rate-determining): the π bond takes the proton of H–Br; Br– leaves. H goes to the CH2 end so the
     cation forms on the more substituted carbon: 3° carbocation (the other way would give a 1° cation).
   - Step 2: bromide attacks the flat carbocation. Either face works; here it attacks from the back (dash), opposite the new H.
     tert-Butyl bromide has no stereocenter, so the face doesn't matter here; with a new stereocenter -> racemic.
   - Same carbon skeleton as the E2 page (its product is this page's reactant), drawn the same way: alkene flat in
     the page, view tilted (pitch) so bonds toward the viewer point up the screen. */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, S3=Math.sqrt(3)/2;
function cl(o){var r={};for(var k in o)r[k]=o[k];return r;}
/* reactant alkene, flat in the page: Ca = C2 (two methyls), Cb = CH2 */
var A={Ca:[0,0,0],Cb:[0.87,0,0],M1:[-0.5,S3,0],M2:[-0.5,-S3,0]};
A.h1=G.add(A.Cb,G.sc([0.5,S3,0],.62)); A.h2=G.add(A.Cb,G.sc([0.5,-S3,0],.62));
/* H–Br: far in front of the CH2 carbon, then lined up over it (H toward the π bond) */
A.H=G.add(A.Cb,[0.55,0.1,1.4]); A.Br=G.add(A.H,G.sc(G.norm([0.6,0.1,0.8]),1.25));
var A1=cl(A); A1.H=G.add(A.Cb,[0.05,0.02,1.25]); A1.Br=G.add(A1.H,[0.05,0.02,1.25]);
/* carbocation: Ca flat (sp2, empty p along z); Cb now sp3 with the new H in front */
var C=cl(A); C.Cb=[1,0,0];
/* the CH3 made from CH2: three tetrahedral H's around Cb; the new H is the one pointing most toward the viewer */
function methylH(s){var best=null,bz=-9;for(var ph=0;ph<6.28;ph+=0.02){var hs=G.tetra(s.Ca,s.Cb,.62,ph),z=Math.max.apply(null,hs.map(function(h){return h[2];}));if(z>bz){bz=z;best=hs;}}
  var top=0;best.forEach(function(h,i){if(h[2]>best[top][2])top=i;});var rest=best.filter(function(_,i){return i!==top;});
  s.H=best[top];s.h1=rest[0][1]>rest[1][1]?rest[0]:rest[1];s.h2=rest[0][1]>rest[1][1]?rest[1]:rest[0];}
methylH(C);
C.Br=G.add(C.Ca,[2.6,0.2,0.2]);
var C1=cl(C); C1.Br=G.add(C.Ca,[0.3,-0.05,-1.7]);
/* product: Ca tetrahedral, Br away from the viewer (dash; bromide came in from the back face), the three carbons tilted forward,
   the same drawing as the E2 page's reactant */
var P=cl(C); P.Br=[0,0,-1.25]; P.Cb=[K,0,1/3]; P.M1=[-K/2,K*S3,1/3]; P.M2=[-K/2,-K*S3,1/3];
methylH(P);
function far(c,m,avoid){var best=0,bs=-1;for(var ph=0;ph<2.1;ph+=0.05){var hs=G.tetra(c,m,.62,ph),mn=1e9;hs.forEach(function(h){avoid.forEach(function(a){mn=Math.min(mn,G.len(G.sub(h,a)));});});if(mn>bs){bs=mn;best=ph;}}return G.tetra(c,m,.62,best);}
[A,A1,C,C1,P].forEach(function(s){far(s.Ca,s.M1,[s.Br,s.Cb,s.M2]).forEach(function(p,i){s['a'+i]=p;});far(s.Ca,s.M2,[s.Br,s.Cb,s.M1]).forEach(function(p,i){s['b'+i]=p;});});

var atoms={Ca:{el:'C',label:''},Cb:{el:'C',label:''},M1:{el:'C',label:''},M2:{el:'C',label:''},H:{el:'H'},Br:{el:'Br'},
  h1:{el:'H',skel:false},h2:{el:'H',skel:false}};
['a0','a1','a2','b0','b1','b2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CC, CH, HBr, CBr} */
  var b=[['Ca','Cb',o.CC],['Ca','M1',1,{stereo:1}],['Ca','M2',1,{stereo:1}],['Cb','H',o.CH,{stereo:1}],['H','Br',o.HBr],['Ca','Br',o.CBr,{stereo:1}],
         ['Cb','h1',1],['Cb','h2',1]];
  ['a0','a1','a2'].forEach(function(h){b.push(['M1',h,1]);});['b0','b1','b2'].forEach(function(h){b.push(['M2',h,1]);});
  return b;}
var ORB={type:'p',at:'Ca',axis:[0,0,1],label:'empty p orbital',len:60,labelDeg:150,ldx:-30,ldy:0};
var nAlk={text:'2-methylpropene',x:250}, nHBr={text:'H–Br',x:520};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Adding HBr to an alkene (Markovnikov)',
    equation:'2-methylpropene + HBr &nbsp;<span class="cond">→</span>&nbsp; 2-bromo-2-methylpropane',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>HBr addition mechanism</b>',aria:'Animated mechanism of HBr adding to 2-methylpropene through a tertiary carbocation'},
  view:{width:800,height:440,S:100,cx:300,cy:240,nameY:424,yaw:0,pitch:-40},
  atoms:atoms,
  states:[
    {pos:A,bonds:bonds({CC:2,CH:0,HBr:1,CBr:0}),lp:{Br:3},polarity:[['H','+'],['Br','-']],names:[nAlk,nHBr]},
    {pos:A1,bonds:bonds({CC:2,CH:0,HBr:1,CBr:0}),lp:{Br:3},polarity:[['H','+'],['Br','-']],glow:['H'],names:[nAlk,nHBr],
     arrows:[{from:'bond:Ca-Cb',to:'atom:H',bend:1,h:.6,title:'Arrow 1: the π bond takes the proton',ok:'Arrow 1 is right: the π electrons reach out and bond to the H of H–Br.'},
             {from:'bond:H-Br',to:'atom:Br',bend:-1,h:.6,title:'Arrow 2: the H–Br bond electrons leave with bromine',ok:'Arrow 2 is right: both H–Br electrons go to bromine, which leaves as bromide.'}]},
    {pos:C,bonds:bonds({CC:1,CH:1,HBr:0,CBr:0}),lp:{Br:4},charges:[['Ca','+',300],['Br','-']],glow:['Ca'],orbitals:[ORB],
     names:[{text:'3° carbocation',x:250},{text:'bromide',x:560}]},
    {pos:C1,bonds:bonds({CC:1,CH:1,HBr:0,CBr:0}),lp:{Br:4},charges:[['Ca','+',300],['Br','-']],glow:['Ca'],orbitals:[ORB],
     names:[{text:'3° carbocation + bromide',x:300}],
     arrows:[{from:'lp:Br',to:'atom:Ca',bend:1,h:.6,title:'A bromide lone pair bonds to the carbocation',ok:'Right: bromide, the nucleophile, bonds to the positive carbon.'}]},
    {pos:P,bonds:bonds({CC:1,CH:1,HBr:0,CBr:1}),lp:{Br:3},names:[{text:'2-bromo-2-methylpropane',x:300}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylpropene</b> has an electron-rich π bond. In <b>H–Br</b> the H is δ+: it is the electrophile.</p><p>The two alkene carbons are different: the left one carries two methyls, the right one (CH<sub>2</sub>) carries only H’s. Which one gets the H decides the product.</p>'},
    {t:'Protonation',b:'<p>Two arrows, one step:</p><p><b>Arrow 1:</b> the π electrons bond to the H. <b>Arrow 2:</b> the H–Br electrons leave with bromine.</p><p>The H goes to the <b>CH<sub>2</sub> end</b>, so the positive charge lands on the carbon with more alkyl groups: a <b>3° carbocation</b>. Adding H to the other carbon would make a much less stable 1° cation.</p><p class="note">This is the slow, rate-determining step.</p>'},
    {t:'Carbocation',b:'<p>The cationic carbon is <b>flat</b> (sp²) with an <b>empty p orbital</b> pointing in and out of the page.</p><p>Three alkyl groups stabilize it (hyperconjugation). That stability is why the H went to the CH<sub>2</sub> carbon: <b>Markovnikov’s rule</b>.</p><p class="note">Carbocations can rearrange (hydride or methyl shift) if that gives a more stable cation. This one is already 3°, so it doesn’t.</p>'},
    {t:'Bromide attacks',b:'<p>A lone pair on bromide bonds to the empty p orbital.</p><p>Bromide can attack from <b>either face</b> of the flat cation. Here both faces give the same product, but when the carbon becomes a new stereocenter, you get a <b>racemic</b> mixture.</p>'},
    {t:'Product',b:'<p><b>2-Bromo-2-methylpropane</b> (<i>tert</i>-butyl bromide): H on the less substituted carbon, Br on the more substituted carbon.</p><p>That’s the <b>Markovnikov</b> product. With HBr and a peroxide (ROOR) the addition goes through a radical instead and gives the opposite, <b>anti-Markovnikov</b> product.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1,ts:true,label:'TS₁ ‡'},{t:2,E:.55,label:'C⁺',below:true},{t:3,E:.55},{t:3.5,E:.66,ts:true,label:'TS₂'},{t:4,E:-.35,label:'product',below:true}],
    note:'',foot:'Step 1 (protonation) is slowest: it sets the rate.'},
  practice:{mistakes:{
    1:{'lp:Br>atom:Cb':'Bromine isn’t the electrophile here: the π bond attacks first. Start from the C=C.',
       'lp:Br>atom:Ca':'Not yet: there’s no positive carbon until the π bond takes the proton. Start from the C=C.',
       'bond:Ca-Cb>atom:Br':'The π bond attacks the δ+ hydrogen, not the δ− bromine.',
       'bond:Ca-Cb>atom:Cb':'Aim the π electrons at the hydrogen of H–Br.',
       'bond:Br-H>atom:H':'The H–Br electrons go to bromine, the more electronegative atom; H leaves as H⁺.'},
    3:{'lp:Br>atom:Cb':'Bromide bonds to the positive carbon: the one with three carbon groups and the empty p orbital.',
       'lp:Br>atom:M1':'Bromide bonds to the positive (central) carbon.',
       'lp:Br>atom:M2':'Bromide bonds to the positive (central) carbon.'}}}
};
})();
