/* Haloform reaction: acetophenone + Br2 (excess), NaOH, then H3O+ -> benzoic acid + bromoform (CHBr3)
   Chemistry notes (the Ch 21 lesson's own example)
   - Base-promoted α-halogenation: 1 HO− takes an α-H of the CH3 (the wedged one, lined up with the C=O π system) ->
     enolate; 2 the enolate C=C attacks Br2, Br− leaves. Each Br makes the next α-H MORE acidic (inductive pull), so
     the CH2Br and CHBr2 go faster and it can't stop until CBr3. Rounds 2 and 3 are the same two steps, not animated.
   - 3 HO− adds to the C=O carbon (tetrahedral alkoxide); 4 the C=O re-forms and CBr3− leaves: three Br's stabilize
     the carbanion enough to make it a leaving group (bromoform pKa ~14, close to water's).
   - 5 CBr3− takes the acid's proton -> carboxylate + CHBr3 (downhill, so the reaction can't reverse).
   - 6 workup: H3O+ protonates the carboxylate -> benzoic acid.
   - The CH3 is drawn with its three H's so each one can be watched being swapped for Br. Na+ is only in captions.
   - Flat rings (never chairs). In the tetrahedral intermediate OH is on a wedge and O− on a dash, splayed. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var Cc=[0,0,0], UP=[0,1,0], Cm0=[0.87,-0.5,0];
/* phenyl: ipso at lower left of the C=O carbon; Kekulé double bonds drawn inside */
var Ci=P(Cc,210,1), PC=P(Ci,210,1), ph={Ci:Ci};
['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(id,i){ph[id]=P(PC,90+60*i,1);});
['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(id){ph['h'+id]=G.add(ph[id],G.sc(n(G.sub(ph[id],PC)),.62));});
/* three groups on an sp3 carbon whose bond partner lies at angle a (degrees): one in the page at a+120,
   front (wedge) and back (dash) splayed around the remaining direction so both stay readable */
function sp3(C,a,lf,lb,li){var b=a-120;
  function fb(deg,z,l){var r=deg*Math.PI/180;return G.add(C,G.sc(n([0.7*Math.cos(r),0.7*Math.sin(r),z]),l));}
  return {f:fb(b-28,0.71,lf),b:fb(b+28,-0.71,lb),i:P([C[0],C[1],C[2]],a+120,li)};}
function st(){var p=Object.assign({Cc:Cc},ph);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* methyl: Ha front (the one HO− takes), Hb back, Hc in the page */
var m0=sp3(Cm0,150,1.0,1.0,HL), M0={Cm:Cm0,Ha:m0.f,Hb:m0.b,Hc:m0.i};
var dApp=n([0.7,0.35,0.62]);
function br2(Br1){return {Br1:Br1,Brx:G.add(Br1,G.sc(dApp,1.3))};}
var Br2park=br2([2.2,1.15,0]);
function hyd(O,deg){return {Oh1:O,Hh1:P(O,deg,HL)};}
var S0=st({Oc:UP},M0,hyd([3.0,-0.35,0],-10),Br2park);
var Oh1b=P(m0.f,-10,1.15);Oh1b[2]=m0.f[2];var Hh1b=P(Oh1b,-10,HL);Hh1b[2]=m0.f[2];
var S1=st({Oc:UP},M0,{Oh1:Oh1b,Hh1:Hh1b},Br2park);
/* enolate: CH2= in the page; the water drifts off; Br2 comes in from the front right */
var Ow2=[2.9,-1.9,0], wat2={Oh1:Ow2,Hh1:P(Ow2,-20,HL),Ha:P(Ow2,200,HL)};
var S2=st({Oc:UP,Cm:Cm0,Hb:P(Cm0,30,HL),Hc:P(Cm0,270,HL)},wat2,br2(G.add(Cm0,G.sc(dApp,2.0))));
/* α-bromo ketone: Br on the wedge where the H was */
var m3=sp3(Cm0,150,1.3,1.0,HL);
var S3=st({Oc:UP,Cm:Cm0,Br1:m3.f,Hb:m3.b,Hc:m3.i,Brx:[3.1,0.9,0]},wat2);
/* after two more rounds: CBr3 (Br3 back, Br4 in the page) + a fresh hydroxide from the front upper left */
var m4=sp3(Cm0,150,1.3,1.3,1.25), CB={Cm:Cm0,Br1:m4.f,Br3:m4.b,Br4:m4.i,Hb:m4.b,Hc:m4.i};
var FRONT=n([-0.5,0.55,0.67]), BACK=n([0.5,0.55,-0.67]);
var Oh2a=G.add(Cc,G.sc(FRONT,2.0));
var S4=st({Oc:UP},CB,{Oh2:Oh2a,Hh2:G.add(Oh2a,G.sc(n([-0.75,0.55,0.35]),HL))},wat2,{Brx:[3.1,0.9,0]});
var Oh2t=G.add(Cc,FRONT);
var S5=st({Oc:G.add(Cc,BACK)},CB,{Oh2:Oh2t,Hh2:G.add(Oh2t,G.sc(n([-0.9,0.35,0.25]),HL))},wat2,{Brx:[3.1,0.9,0]});
/* benzoic acid + CBr3−: the OH takes the lower right spot, its H points at the carbanion */
var OhA=[0.87,-0.5,0], HhA=P(OhA,-20,HL), Cm6=P(HhA,-20,1.35);
function cbr3(C,a){var s=sp3(C,a,1.3,1.3,1.25);return {Cm:C,Br1:s.f,Br3:s.b,Br4:s.i,Hb:s.b,Hc:s.i};}
var CB6=cbr3(Cm6,160);
var S6=st({Oc:UP,Oh2:OhA,Hh2:HhA},CB6,wat2,{Brx:[3.1,0.9,0]});
/* carboxylate + CHBr3; H3O+ comes in from below */
var CHB={Hh2:P(Cm6,160,HL)};
var dW=n([-0.25,-0.97,0]);
function spread(parent,Ow){var best=null,bs=-1e9;for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),d=function(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1]);};
  var m=Math.min(d(hs[0],hs[1]),d(hs[0],parent),d(hs[1],parent),1.5*d(hs[0],Ow),1.5*d(hs[1],Ow))+0.2*Math.min(hs[0][1],hs[1][1]);if(m>bs){bs=m;best=hs;}}return best;}
function hydronium(Hw,parent){var Ow=G.add(Hw,G.sc(dW,HL)),hs=spread(Hw,Ow);return {Hw:Hw,Ow:Ow,Hw1:hs[0],Hw2:hs[1]};}
var Hw7=G.add(OhA,G.sc(dW,1.35)), park=hydronium(G.add(OhA,G.sc(dW,2.3)),OhA);
var S7=st({Oc:UP,Oh2:OhA},CB6,CHB,hydronium(Hw7,OhA),wat2,{Brx:[3.1,0.9,0]});
var HwF=P(OhA,-100,HL), OwF=[1.3,-1.95,0];
var S8=st({Oc:UP,Oh2:OhA},CB6,CHB,{Hw:HwF,Ow:OwF,Hw1:P(OwF,290,HL),Hw2:P(OwF,190,HL)},wat2,{Brx:[3.1,0.9,0]});
[S0,S1,S2,S3,S4,S5,S6].forEach(function(s){Object.assign(s,Object.assign({},park,s));});
[S0,S1,S2,S3].forEach(function(s){s.Oh2=G.add(Oh2a,[-0.6,0.3,0]);s.Hh2=G.add(s.Oh2,G.sc(n([-0.75,0.55,0.35]),HL));});
[S0,S1,S2,S3].forEach(function(s){s.Br3=s.Hb;s.Br4=s.Hc;});
S0.Brx=S1.Brx=Br2park.Brx;

var atoms={Cc:{el:'C',label:''},Ci:{el:'C',label:''},Co1:{el:'C',label:''},Cm1:{el:'C',label:''},Cp:{el:'C',label:''},Cm2:{el:'C',label:''},Co2:{el:'C',label:''},
  Oc:{el:'O'},Cm:{el:'C',label:'C'},Ha:{el:'H'},Hb:{el:'H'},Hc:{el:'H'},Br1:{el:'Br'},Brx:{el:'Br'},Br3:{el:'Br'},Br4:{el:'Br'},
  Oh1:{el:'O'},Hh1:{el:'H'},Oh2:{el:'O'},Hh2:{el:'H'},Ow:{el:'O'},Hw:{el:'H'},Hw1:{el:'H'},Hw2:{el:'H'}};
['hCo1','hCm1','hCp','hCm2','hCo2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CC, CmHa, HaO1, CmHb, CmHc, CmBr1, Br1Brx, CmBr3, CmBr4, CcOh2, Oh2H, CmH2, Oh2Hw, OwHw} */
  var b=[['Cc','Ci',1],['Ci','Co1',2,{inner:PC}],['Co1','Cm1',1],['Cm1','Cp',2,{inner:PC}],['Cp','Cm2',1],['Cm2','Co2',2,{inner:PC}],['Co2','Ci',1],
    ['Cc','Oc',o.CO,{stereo:1}],['Cc','Cm',o.CC],['Cm','Ha',o.CmHa,{stereo:1}],['Ha','Oh1',o.HaO1],['Hh1','Oh1',1],['Cm','Hb',o.CmHb,{stereo:1}],['Cm','Hc',o.CmHc],
    ['Cm','Br1',o.CmBr1,{stereo:1}],['Br1','Brx',o.Br1Brx],['Cm','Br3',o.CmBr3,{stereo:1}],['Cm','Br4',o.CmBr4],
    ['Cc','Oh2',o.CcOh2,{stereo:1}],['Hh2','Oh2',o.Oh2H],['Cm','Hh2',o.CmH2],['Hw','Oh2',o.Oh2Hw],['Hw','Ow',o.OwHw],['Hw1','Ow',1],['Hw2','Ow',1]];
  ['Co1','Cm1','Cp','Cm2','Co2'].forEach(function(c){b.push([c,'h'+c,1]);});
  return b;}
var B0={CO:2,CC:1,CmHa:1,HaO1:0,CmHb:1,CmHc:1,CmBr1:0,Br1Brx:1,CmBr3:0,CmBr4:0,CcOh2:0,Oh2H:1,CmH2:0,Oh2Hw:0,OwHw:1},
    B2=Object.assign({},B0,{CO:1,CC:2,CmHa:0,HaO1:1}), B3=Object.assign({},B2,{CO:2,CC:1,CmBr1:1,Br1Brx:0}),
    B4=Object.assign({},B3,{CmHb:0,CmHc:0,CmBr3:1,CmBr4:1}), B5=Object.assign({},B4,{CO:1,CcOh2:1}), B6=Object.assign({},B5,{CO:2,CC:0}),
    B7=Object.assign({},B6,{Oh2H:0,CmH2:1}), B8=Object.assign({},B7,{Oh2Hw:1,OwHw:0});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var H3O=['Ow','Hw','Hw1','Hw2'], OH2=['Oh2','Hh2'], BR34=['Br3','Br4'], WAT=['Oh1','Hh1','Ha'], L=300;
function hide(){var o=[];for(var i=0;i<arguments.length;i++)o=o.concat(arguments[i]);return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Haloform reaction',
    equation:'acetophenone &nbsp;<span class="cond">—1. Br<sub>2</sub> (excess), NaOH &nbsp;2. H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; benzoic acid + CHBr<sub>3</sub>',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Haloform reaction mechanism</b>',aria:'Animated mechanism of the haloform reaction: hydroxide and bromine replace the three hydrogens of acetophenone’s methyl group with bromines, then hydroxide adds to the carbonyl, CBr3 minus leaves and takes the acid proton to give bromoform, and acid workup gives benzoic acid'},
  view:{width:800,height:430,S:80,cx:360,cy:175,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:hide(H3O,OH2,BR34),lp:{Oc:2,Oh1:3,Br1:3,Brx:3},charges:[['Oh1','-']],names:[{text:'acetophenone',x:L},{text:chem('Br_2'),x:560},{text:chem('HO^−'),x:680}]},
    {pos:S1,bonds:bonds(B0),hide:hide(H3O,OH2,BR34),lp:{Oc:2,Oh1:3,Br1:3,Brx:3},charges:[['Oh1','-']],glow:['Ha'],names:[{text:'1. HO⁻ takes an α-H',x:L}],
     arrows:[{from:'lp:Oh1',to:'atom:Ha',bend:1,h:.5,title:'Arrow 1: hydroxide takes an α-H',ok:'Arrow 1 is right: the α-H next to C=O is acidic (pKa ~19).'},
             {from:'bond:Cm-Ha',to:'bond:Cc-Cm',bend:1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right: the C–H electrons stay and make the C=C.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the enolate.'}]},
    {pos:S2,bonds:bonds(B2),hide:hide(H3O,OH2,BR34),lp:{Oc:3,Oh1:2,Br1:3,Brx:3},charges:[['Oc','-']],glow:['Cm'],names:[{text:'enolate: 2. attack Br₂',x:L},{text:chem('H_2O'),x:620}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:1,h:.6,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes the electrons back toward carbon.'},
             {from:'bond:Cc-Cm',to:'atom:Br1',bend:-1,h:.45,title:'Arrow 2: the C=C attacks the near Br',ok:'Arrow 2 is right: the α-carbon is the nucleophile.'},
             {from:'bond:Br1-Brx',to:'atom:Brx',bend:-1,h:.5,title:'Arrow 3: the Br–Br electrons leave as Br⁻',ok:'Arrow 3 is right: bromide is the leaving group.'}]},
    {pos:S3,bonds:bonds(B3),hide:hide(H3O,OH2,BR34),lp:{Oc:2,Oh1:2,Br1:3,Brx:4},charges:[['Brx','-']],glow:['Br1'],names:[{text:'one Br on: repeat twice more',x:L},{text:chem('Br^−'),x:640}]},
    {pos:S4,bonds:bonds(B4),hide:hide(H3O,WAT,['Hb','Hc']),lp:{Oc:2,Oh2:3,Br1:3,Br3:3,Br4:3,Brx:4},charges:[['Oh2','-'],['Brx','-']],polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:chem('CBr_3 ketone: 3. HO^− adds'),x:L}],
     arrows:[{from:'lp:Oh2',to:'atom:Cc',bend:-1,h:.5,title:'Arrow 1: hydroxide adds to the C=O carbon',ok:'Arrow 1 is right: the carbonyl carbon is δ+.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),hide:hide(H3O,WAT,['Hb','Hc']),lp:{Oc:3,Oh2:2,Br1:3,Br3:3,Br4:3,Brx:4},charges:[['Oc','-'],['Brx','-']],glow:['Cm'],names:[{text:chem('4. CBr_3^− leaves'),x:L}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:1,h:.7,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-Cm',to:'atom:Cm',bend:-1,h:.55,title:'Arrow 2: the C–C electrons leave with CBr₃',ok:'Arrow 2 is right: three Br’s pull enough to make CBr₃⁻ a leaving group.'}]},
    {pos:S6,bonds:bonds(B6),hide:hide(H3O,WAT,['Hb','Hc']),lp:{Oc:2,Oh2:2,Cm:1,Br1:3,Br3:3,Br4:3,Brx:4},charges:[['Cm','-',200],['Brx','-']],glow:['Hh2'],names:[{text:'5. proton transfer',x:L}],
     arrows:[{from:'lp:Cm',to:'atom:Hh2',bend:1,h:.5,title:'Arrow 1: CBr₃⁻ takes the acid’s proton',ok:'Arrow 1 is right: the carbanion is a stronger base than the carboxylate.'},
             {from:'bond:Hh2-Oh2',to:'atom:Oh2',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: that gives the carboxylate.'}]},
    {pos:S7,bonds:bonds(B7),hide:hide(WAT,['Hb','Hc']),lp:{Oc:2,Oh2:3,Ow:1,Br1:3,Br3:3,Br4:3,Brx:4},charges:[['Oh2','-'],['Ow','+'],['Brx','-']],glow:['Hw'],names:[{text:'6. acid workup',x:L},{text:'bromoform',x:640}],
     arrows:[{from:'lp:Oh2',to:'atom:Hw',bend:1,h:.5,title:'Arrow 1: the carboxylate takes a proton from H₃O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S8,bonds:bonds(B8),hide:hide(WAT,['Hb','Hc']),lp:{Oc:2,Oh2:2,Ow:2,Br1:3,Br3:3,Br4:3,Brx:4},charges:[['Brx','-']],glow:['Oh2','Cm'],names:[{text:'benzoic acid',x:L},{text:chem('CHBr_3 (bromoform)'),x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Acetophenone</b>, a <b>methyl ketone</b>, with <b>excess Br<sub>2</sub></b> and <b>NaOH</b> (HO<sup>−</sup>). The CH<sub>3</sub> is drawn with its three H’s: watch each one become Br.</p>'},
    {t:'1. Make the enolate',b:'<p><b>Arrow 1:</b> HO<sup>−</sup> takes an α-H. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p class="note">The wedged C–H points out of the page, lined up with the C=O π bond.</p>'},
    {t:'2. Brominate',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair pushes back in. <b>Arrow 2:</b> the C=C attacks Br<sub>2</sub>. <b>Arrow 3:</b> Br<sup>−</sup> leaves.</p><p>The new Br sits where the H was.</p>'},
    {t:'Repeat twice more',b:'<p>The Br pulls electron density away, so the next α-H on that carbon is <b>more acidic</b>. Each round is faster than the one before, so it doesn’t stop until all three H’s are Br.</p><p>That’s why base gives <b>polyhalogenation</b>, while acid stops after one Br. Steps 1–2 run twice more (not shown).</p>'},
    {t:'3. Hydroxide adds',b:'<p>Now there is a <b>CBr<sub>3</sub></b> group. <b>Arrow 1:</b> HO<sup>−</sup> adds to the C=O carbon. <b>Arrow 2:</b> the π electrons go onto oxygen.</p>'},
    {t:'4. CBr₃⁻ leaves',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms the C=O. <b>Arrow 2:</b> the C–C bond breaks and <b>CBr<sub>3</sub><sup>−</sup></b> leaves.</p><p class="note">A carbanion is normally a terrible leaving group. Three Br’s spread out its charge (CHBr<sub>3</sub> pK<sub>a</sub> ~14, about water’s).</p>'},
    {t:'5. Proton transfer',b:'<p><b>Arrow 1:</b> CBr<sub>3</sub><sup>−</sup> takes the carboxylic acid’s proton. <b>Arrow 2:</b> the O–H electrons stay on O.</p><p>Carboxylate + <b>bromoform</b>: this step is downhill, so the reaction doesn’t reverse.</p>'},
    {t:'6. Acid workup',b:'<p>Step 2 of the recipe, H<sub>3</sub>O<sup>+</sup>. <b>Arrow 1:</b> the carboxylate takes a proton. <b>Arrow 2:</b> the H–O electrons stay on water.</p>'},
    {t:'Products',b:'<p><b>Benzoic acid</b> + <b>bromoform (CHBr<sub>3</sub>)</b>. The methyl ketone lost its CH<sub>3</sub> carbon as HCBr<sub>3</sub>.</p><p class="note">With I<sub>2</sub> the product is iodoform (CHI<sub>3</sub>), a yellow solid: the old iodoform test for methyl ketones.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true},{t:2,E:.3,label:'enolate',small:true},{t:2.5,E:.5,ts:true},{t:3,E:-.1},{t:4,E:-.35,label:'CBr₃ ketone',small:true},{t:4.5,E:.2,ts:true},{t:5,E:0},{t:5.5,E:.35,ts:true,label:'TS ‡'},{t:6,E:-.2},{t:6.5,E:-.1,ts:true},{t:7,E:-.75},{t:7.5,E:-.6,ts:true},{t:8,E:-.8,label:'products',below:true}],
    note:'',foot:'Each bromination makes the next one faster.'},
  practice:{mistakes:{
    1:{'lp:Oh1>atom:Cc':'Hydroxide could add to the C=O, but here it takes an α-H first to start the bromination.',
       'lp:Oh1>atom:Br1':'Br₂ isn’t attacked by hydroxide here. Make the enolate: take an α-H.',
       'bond:Cm-Ha>atom:Ha':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto oxygen.'},
    2:{'lp:Oc>atom:Br1':'O-bromination isn’t what happens: the O⁻ pushes back in and the carbon attacks Br.',
       'bond:Cc-Cm>atom:Brx':'Attack the near Br; the far one leaves as Br⁻.',
       'bond:Br1-Brx>atom:Br1':'The Br–Br electrons go to the far Br, which leaves as Br⁻.'},
    4:{'lp:Oh2>atom:Oc':'Hydroxide attacks the carbonyl carbon, not the oxygen.',
       'lp:Oh2>atom:Cm':'Not S<sub>N</sub>2 on the CBr₃ carbon: hydroxide adds to the C=O carbon.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto oxygen.'},
    5:{'bond:Cc-Oh2>*':'Kicking out HO⁻ just undoes step 3. Here CBr₃⁻ leaves.',
       'bond:Cc-Ci>*':'The phenyl stays: a phenyl anion is far too unstable. CBr₃⁻ leaves.',
       'bond:Cc-Cm>atom:Cc':'The C–C electrons leave with the CBr₃ carbon.'},
    6:{'lp:Cm>atom:Oh2':'The carbanion takes the H, not the oxygen.',
       'bond:Hh2-Oh2>atom:Hh2':'The O–H electrons stay on oxygen; only the proton moves.'},
    7:{'lp:Oc>atom:Hw':'Either O works in real life (resonance makes them the same); here use the O⁻ next to H₃O⁺.',
       'bond:Hw-Ow>atom:Hw':'The H–O electrons stay on water; only the proton moves.'}}}
};
})();
