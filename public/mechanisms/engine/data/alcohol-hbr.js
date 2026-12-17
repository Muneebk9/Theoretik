/* Alcohol + HBr (SN2, 1° alcohol): butan-1-ol + HBr -> 1-bromobutane + H2O
   Added Dec 17 (source check: Ch 12 section 05 teaches it, no player yet). Lesson example: butan-1-ol + HBr (SN2).
   Chemistry notes
   - Step 1: the OH takes a proton from HBr -> oxonium ion (R-OH2+) + Br-. OH- is a bad leaving group; water is a good one.
   - Step 2: Br- attacks C1 from the back, opposite the C-O bond, and water leaves in the same step (SN2; 1° carbon, so
     no carbocation). The CH2's other groups flip like an umbrella (inversion; invisible here because C1 is CH2).
   - 3° (and most 2°) alcohols go SN1 instead: water leaves first to give a carbocation (noted in the text).
   Geometry: O straight up from C1, Br comes in from straight below. The product is the reactant mirrored top-to-bottom. */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82, T=Math.PI/180;
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
var C1=[0,0,0];
/* reactant: O up; C2 and the two H's tilted down (109.5° from O) */
function chain(flip){var s=flip?-1:1,C2=[-0.943,-0.333*s,0],C3=G.add(C2,[-0.76,0.65*s,0]),C4=G.add(C3,[-0.943,-0.333*s,0]);
  return {C2:C2,C3:C3,C4:C4,h1a:[0.31,-0.22*s,0.54],h1b:[0.31,-0.22*s,-0.54]};}
function chainH(p){var o={},q;
  q=G.sp3Pair(p.C2,C1,p.C3);o.h2a=G.add(p.C2,G.sc(q[0],.62));o.h2b=G.add(p.C2,G.sc(q[1],.62));
  q=G.sp3Pair(p.C3,p.C2,p.C4);o.h3a=G.add(p.C3,G.sc(q[0],.62));o.h3b=G.add(p.C3,G.sc(q[1],.62));
  G.tetra(p.C3,p.C4,.62,0.3).forEach(function(h,i){o['h4'+i]=h;});return o;}
var R0=chain(false), P0=chain(true);
/* transition state: C1 flat, C2 and the H's in the horizontal plane */
var TS={C2:[-1,0,0],C3:[-1.75,0.62,0],C4:[-2.7,0.32,0],h1a:[0.31,0,0.54],h1b:[0.31,0,-0.54]};
var Oup=[0,1.0,0], Ho=G.add(Oup,d(140,OH)), HhOx=G.add(Oup,d(40,OH));
var Hfar=[1.55,1.35,0], Brfar=G.add(Hfar,d(-25,1.3));
var Hnear=G.add(Oup,d(25,1.0)), Brnear=G.add(Hnear,d(-40,1.3));
var BrIon=[1.95,-0.75,0], BrAtt=[0.3,-1.8,0], BrTS=[0,-1.5,0], BrP=[0,-1.2,0];
var OTS=[0,1.3,0], Oout=[1.35,1.45,0];
function st(ch,o){var p={C1:C1};for(var k in ch)p[k]=ch[k];var h=chainH(p);for(var k2 in h)p[k2]=h[k2];for(var k3 in o)p[k3]=o[k3];return p;}
var S0=st(R0,{O:Oup,Ho:Ho,Hh:Hfar,Br:Brfar});
var S1=st(R0,{O:Oup,Ho:Ho,Hh:Hnear,Br:Brnear});
var S2=st(R0,{O:Oup,Ho:Ho,Hh:HhOx,Br:BrIon});
var S3=st(R0,{O:Oup,Ho:Ho,Hh:HhOx,Br:BrAtt});
var S4=st(TS,{O:OTS,Ho:G.add(OTS,d(140,OH)),Hh:G.add(OTS,d(40,OH)),Br:BrTS});
var S5=st(P0,{O:Oout,Ho:G.add(Oout,d(150,OH)),Hh:G.add(Oout,d(30,OH)),Br:BrP});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},O:{el:'O'},Ho:{el:'H'},Hh:{el:'H'},Br:{el:'Br'}};
['h1a','h1b','h2a','h2b','h3a','h3b','h40','h41','h42'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){return [['C1','C2',1],['C2','C3',1],['C3','C4',1],['C1','O',o.CO],['O','Ho',1],['Hh','O',o.OH],['Br','Hh',o.HBr],['Br','C1',o.CBr],
  ['C1','h1a',1],['C1','h1b',1],['C2','h2a',1],['C2','h2b',1],['C3','h3a',1],['C3','h3b',1],['C4','h40',1],['C4','h41',1],['C4','h42',1]];}
var B0={CO:1,OH:0,HBr:1,CBr:0}, B2={CO:1,OH:1,HBr:0,CBr:0}, BT={CO:.5,OH:1,HBr:0,CBr:.5}, B5={CO:0,OH:1,HBr:0,CBr:1};
var L=300, R=600;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Alcohol + HBr (S<sub>N</sub>2)',
    equation:'butan-1-ol + HBr &nbsp;<span class="cond">→</span>&nbsp; 1-bromobutane + H<sub>2</sub>O',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols and Phenols &nbsp;›&nbsp; <b>Alcohol + HBr mechanism</b>',
    aria:'Animated mechanism of butan-1-ol with HBr: the OH is protonated to make water a leaving group, then bromide attacks from the back in an SN2 step to give 1-bromobutane'},
  view:{width:800,height:430,S:92,cx:420,cy:205,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2,Br:3},polarity:[['Hh','+'],['Br','-']],names:[{text:'butan-1-ol',x:L},{text:'HBr',x:R}]},
    {pos:S1,bonds:bonds(B0),lp:{O:2,Br:3},polarity:[['Hh','+'],['Br','-']],glow:['O','Hh'],names:[{text:'1. protonate the OH',x:L}],
     arrows:[{from:'lp:O',to:'atom:Hh',bend:1,h:.5,title:'Arrow 1: an O lone pair takes the proton from HBr',ok:'Arrow 1 is right: HBr is a strong acid.'},
             {from:'bond:Br-Hh',to:'atom:Br',bend:1,h:.5,title:'Arrow 2: the H–Br electrons go to Br',ok:'Arrow 2 is right: bromide is left behind.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:1,Br:4},charges:[['O','+',180],['Br','-']],polarity:[['C1','+']],names:[{text:'oxonium ion: water is now the leaving group',x:L},{text:'bromide',x:R+80}]},
    {pos:S3,bonds:bonds(B2),lp:{O:1,Br:4},charges:[['O','+',180],['Br','-']],polarity:[['C1','+']],glow:['C1'],names:[{text:'2. S<tspan font-size="70%" dy="3">N</tspan><tspan dy="-3">2: bromide attacks from the back</tspan>',x:L}],
     arrows:[{from:'lp:Br',to:'atom:C1',bend:-1,h:.45,title:'Arrow 1: bromide attacks C1 from the back',ok:'Arrow 1 is right: backside attack, opposite the C–O bond.'},
             {from:'bond:C1-O',to:'atom:O',bend:-1,h:.5,title:'Arrow 2: the C–O bond breaks and water leaves',ok:'Arrow 2 is right: water takes the C–O electrons and leaves as neutral H₂O.'}]},
    {pos:S4,bonds:bonds(BT),lp:{O:2,Br:3},deltas:[['Br','-'],['O','+']],bracket:true,glow:['C1'],names:[{text:'transition state (not isolable)',x:L}]},
    {pos:S5,bonds:bonds(B5),lp:{O:2,Br:3},glow:['C1','Br'],names:[{text:'1-bromobutane',x:L},{text:'water',x:R+80}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butan-1-ol</b>, a 1° alcohol, and <b>HBr</b>, a strong acid.</p><p>Br<sup>−</sup> can’t just push out OH<sup>−</sup>: hydroxide is a strong base and a terrible leaving group. So the acid works on the OH first.</p>'},
    {t:'1. Protonate the OH',b:'<p><b>Arrow 1:</b> an O lone pair takes the proton. <b>Arrow 2:</b> the H–Br electrons stay on bromine.</p>'},
    {t:'Oxonium ion',b:'<p>Now the leaving group would be <b>water</b>, a weak base and a good leaving group. And the acid has handed us a nucleophile: Br<sup>−</sup>.</p>'},
    {t:'2. S<sub>N</sub>2',b:'<p>C1 is a 1° carbon, so no carbocation forms. <b>Arrow 1:</b> bromide attacks C1 from the back. <b>Arrow 2:</b> the C–O bond breaks and water leaves, in the same step.</p>'},
    {t:'Transition state',b:'<p>C–Br half-made, C–O half-broken, and C1’s other three groups flat. They flip through like an umbrella (inversion; you can’t see it here because C1 is a CH<sub>2</sub>).</p>'},
    {t:'Products',b:'<p><b>1-Bromobutane</b> + water. OH was swapped for Br.</p><p class="note">3° alcohols (and most 2°) go S<sub>N</sub>1 instead: after step 1, water leaves on its own to give a carbocation, then Br<sup>−</sup> adds. Watch for rearrangements there. Stronger acid = faster: HCl &lt; HBr &lt; HI.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.15,label:'oxonium',small:true},{t:3,E:.15},{t:4,E:.85,ts:true,label:'TS ‡'},{t:5,E:-.3,label:'products',below:true}],
    note:'',foot:'Step 2, the S<sub>N</sub>2 step, is the slow one.'},
  practice:{mistakes:{
    1:{'lp:Br>atom:C1':'Not yet: OH⁻ is a terrible leaving group. Protonate the OH first.',
       'bond:Br-Hh>atom:Hh':'The H–Br electrons go to bromine; only the proton moves.',
       'bond:C1-O>atom:O':'Not yet: the C–O bond can’t break while the leaving group would be OH⁻.'},
    3:{'lp:Br>atom:O':'Bromide attacks carbon, not oxygen.',
       'lp:Br>atom:Hh':'Taking the proton back just undoes step 1. Attack C1.',
       'bond:C1-O>atom:C1':'The C–O electrons go with oxygen: water leaves.'}}}
};
})();
