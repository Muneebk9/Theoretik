/* Allylic bromination with NBS: cyclohexene + NBS, hν -> 3-bromocyclohexene
   Chemistry notes
   - NBS keeps the Br2 concentration tiny (it turns each HBr formed into one Br2), so radical substitution at the
     allylic C–H wins over adding Br2 across the C=C. NBS + HBr -> succinimide + Br2 is a polar side reaction, given as an
     equation in the text (as LibreTexts and most textbooks do).
   - Initiation (Dec 18, added after a source check): light splits a trace Br–Br into two Br• (two fishhooks).
   - Propagation 1: Br• takes an ALLYLIC H (the C–H next to the C=C is weak: it gives a resonance-stabilized radical).
   - Resonance (not a step): the unpaired electron is shared by C1 and C3; three fishhooks turn one drawing into the other.
   - Propagation 2: the radical takes Br from Br2 at either end, giving the product and a new Br•. In cyclohexene the two
     ends give the same compound (3-bromocyclohexene), so the animation shows Br adding at the other end on purpose.
   - Ring flat in the page (pitch 0), never a chair. Allyl unit on the right: C1 upper right, C2 right, C3 lower right.
     The abstracted H is on a wedge (front), splayed from the back H like the SN1 ring page; Br adds to C1 from the front. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
var R=[];for(var i=0;i<6;i++){var th=(-60+i*60)*Math.PI/180;R.push([Math.cos(th),Math.sin(th),0]);}
/* R[0] lower right = C3, R[1] right = C2, R[2] upper right = C1, then C6, C5, C4 round the left */
var C3=R[0],C2=R[1],C1=R[2],C6=R[3],C5=R[4],C4=R[5];
function out(c){return n([c[0],c[1],0]);}
function tang(c){var o=out(c);return [-o[1],o[0],0];}
function front(c,s){var o=out(c),t=tang(c);return n(G.add(G.add(G.sc(o,.55),G.sc(t,.5*s)),[0,0,.67]));}
function back(c,s){var o=out(c),t=tang(c);return n(G.add(G.add(G.sc(o,.55),G.sc(t,-.5*s)),[0,0,-.67]));}
var F3=front(C3,1), B3=back(C3,1), F1=front(C1,-1), B1=back(C1,-1);
/* ring CH2 hydrogens (3D only) */
var ringH={};
[['4',C4],['5',C5],['6',C6]].forEach(function(q){var o=out(q[1]);
  ringH['h'+q[0]+'a']=G.add(q[1],G.sc(n(G.add(G.sc(o,.58),[0,0,.81])),.62));
  ringH['h'+q[0]+'b']=G.add(q[1],G.sc(n(G.add(G.sc(o,.58),[0,0,-.81])),.62));});
var inH=function(c){return G.add(c,G.sc(out(c),.62));};
var base=Object.assign({C1:C1,C2:C2,C3:C3,C4:C4,C5:C5,C6:C6,h2:inH(C2)},ringH);
var HfA=G.add(C3,G.sc(F3,HL)), HkA=G.add(C3,G.sc(B3,.62));
/* Br• lines up with the front C3–H; afterwards H–Br drifts off to the lower right */
var Ba0=G.add(HfA,G.sc(F3,1.8)), Ba1=G.add(HfA,G.sc(F3,1.45));
var Hf2=G.add(C3,[1.45,-0.55,0]), Ba2=G.add(Hf2,[1.25,0,0]);
/* Br2 comes to C1 from the front, upper right */
var Bc5=G.add(C1,G.sc(F1,2.0)), Bd5=G.add(Bc5,G.sc(n([1,0.25,0.2]),1.2));
var Bc6=G.add(C1,G.sc(F1,1.55)), Bd6=G.add(Bc6,G.sc(n([1,0.25,0.2]),1.2));
var BcP=G.add(C1,G.sc(F1,1.25)), BdP=G.add(C1,[2.4,0.75,0]);
var Be0=G.add(Ba0,[1.2,0.35,0]), BeP=G.add(Ba0,[2.6,1.4,0]);
var park={Be:BeP,Bc:G.add(Bc5,[0.6,0.3,0]),Bd:G.add(Bd5,[0.6,0.3,0])};
function st(o){var s=Object.assign({},base,{Be:BeP});for(var k in o)s[k]=o[k];return s;}
var allyl={Hk:inH(C3)};
var I0=st(Object.assign({Hf:HfA,Hk:HkA,h1:inH(C1),Ba:G.add(Ba0,[0.2,0.35,0])},park,{Be:G.add(Be0,[0.2,0.35,0])}));
var I1=I0;
var S0=st(Object.assign({Hf:HfA,Hk:HkA,h1:inH(C1),Ba:Ba0},park,{Be:G.add(Be0,[0.6,0.25,0])}));
var S1=st(Object.assign({Hf:HfA,Hk:HkA,h1:inH(C1),Ba:Ba1},park));
var S2=st(Object.assign({Hf:Hf2,Ba:Ba2,h1:inH(C1)},allyl,park));
var S3=S2, S4=S2;
var S5=st(Object.assign({Hf:Hf2,Ba:Ba2,h1:inH(C1),Bc:Bc5,Bd:Bd5},allyl));
var S6=st(Object.assign({Hf:Hf2,Ba:Ba2,h1:inH(C1),Bc:Bc6,Bd:Bd6},allyl));
var S7=st(Object.assign({Hf:Hf2,Ba:Ba2,h1:G.add(C1,G.sc(B1,.62)),Bc:BcP,Bd:BdP},allyl));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},C6:{el:'C',label:''},
  Hf:{el:'H'},Hk:{el:'H',skel:false},h1:{el:'H',skel:false},h2:{el:'H',skel:false},Ba:{el:'Br'},Bc:{el:'Br'},Bd:{el:'Br'},Be:{el:'Br'}};
Object.keys(ringH).forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {C12, C23, CH, HBr, BrBr, CBr, BaBe} */
  var IN={inner:[0,0,0]};
  var b=[['C1','C2',o.C12,IN],['C2','C3',o.C23,IN],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
         ['C3','Hf',o.CH,{stereo:1}],['C3','Hk',1],['C1','h1',1],['C2','h2',1],['Ba','Hf',o.HBr],['Bc','Bd',o.BrBr],['C1','Bc',o.CBr,{stereo:1}],['Ba','Be',o.BaBe||0]];
  Object.keys(ringH).forEach(function(h){b.push(['C'+h.charAt(1),h,1]);});
  return b;}
var BR2=['Bc','Bd','Be'], FH=true;
var nCy={text:'cyclohexene',x:300};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 10',title:'Allylic bromination with NBS',
    equation:'cyclohexene &nbsp;<span class="cond">—NBS, hν→</span>&nbsp; 3-bromocyclohexene',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 10 Radical Reactions &nbsp;›&nbsp; <b>NBS allylic bromination mechanism</b>',aria:'Animated radical mechanism of allylic bromination of cyclohexene with NBS, including the resonance of the allylic radical'},
  view:{width:800,height:430,S:95,cx:300,cy:215,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:I0,bonds:bonds({C12:2,C23:1,CH:1,HBr:0,BrBr:1,CBr:0,BaBe:1}),hide:['Bc','Bd'],lp:{Ba:3,Be:3},names:[nCy,{text:'a trace of Br<tspan font-size="70%" dy="3">2</tspan> (from NBS)',x:610}]},
    {pos:I1,bonds:bonds({C12:2,C23:1,CH:1,HBr:0,BrBr:1,CBr:0,BaBe:1}),hide:['Bc','Bd'],lp:{Ba:3,Be:3},glow:['Ba','Be'],names:[{text:'initiation: light splits Br–Br',x:430}],
     arrows:[{from:'bond:Ba-Be',to:'atom:Ba',fish:FH,bend:1,h:.7,title:'Fishhook 1: one Br–Br electron goes to one bromine',ok:'Right: one bonding electron goes to each bromine.'},
             {from:'bond:Ba-Be',to:'atom:Be',fish:FH,bend:-1,h:.7,title:'Fishhook 2: the other electron goes to the other bromine',ok:'Right: the bond splits evenly (homolysis): two Br•.'}]},
    {pos:S0,bonds:bonds({C12:2,C23:1,CH:1,HBr:0,BrBr:1,CBr:0}),hide:['Bc','Bd'],lp:{Ba:3,Be:3},rad:{Ba:1,Be:1},glow:['Ba','Be'],names:[nCy,{text:'2 Br•',x:600}]},
    {pos:S1,bonds:bonds({C12:2,C23:1,CH:1,HBr:0,BrBr:1,CBr:0}),hide:BR2,lp:{Ba:3},rad:{Ba:1},glow:['Hf'],names:[{text:'cyclohexene + Br•',x:330}],
     arrows:[{from:'rad:Ba',to:'atom:Hf',fish:FH,bend:-1,h:.55,title:'Fishhook 1: Br• brings one electron to the allylic H',ok:'Right: Br• supplies one electron to the new H–Br bond.'},
             {from:'bond:C3-Hf',to:'atom:Hf',fish:FH,bend:1,h:.6,title:'Fishhook 2: one C–H electron goes with the H',ok:'Right: one C–H electron completes the H–Br bond.'},
             {from:'bond:C3-Hf',to:'atom:C3',fish:FH,bend:-1,h:.6,title:'Fishhook 3: the other C–H electron stays on carbon',ok:'Right: the other electron stays on C3, next to the C=C: an allylic radical.'}]},
    {pos:S2,bonds:bonds({C12:2,C23:1,CH:0,HBr:1,BrBr:1,CBr:0}),hide:BR2,lp:{Ba:3},rad:{C3:1},glow:['C3'],names:[{text:'allylic radical',x:300},{text:'HBr',x:600}]},
    {pos:S3,bonds:bonds({C12:2,C23:1,CH:0,HBr:1,BrBr:1,CBr:0}),hide:BR2,lp:{Ba:3},rad:{C3:1},glow:['C1','C2','C3'],names:[{text:'allylic radical (resonance)',x:300},{text:'HBr',x:600}],
     arrows:[{from:'rad:C3',to:'bond:C2-C3',fish:FH,bend:1,h:.8,title:'Fishhook 1: the unpaired electron moves toward the C2–C3 bond',ok:'Right: the unpaired electron pairs up with a π electron between C2 and C3.'},
             {from:'bond:C1-C2',to:'bond:C2-C3',fish:FH,bend:1,h:.5,title:'Fishhook 2: one π electron shifts to the C2–C3 bond',ok:'Right: one π electron joins it, making the new π bond C2=C3.'},
             {from:'bond:C1-C2',to:'atom:C1',fish:FH,bend:1,h:.9,title:'Fishhook 3: the other π electron stays on C1',ok:'Right: the other π electron ends up alone on C1.'}]},
    {pos:S4,bonds:bonds({C12:1,C23:2,CH:0,HBr:1,BrBr:1,CBr:0}),hide:BR2,lp:{Ba:3},rad:{C1:1},glow:['C1','C2','C3'],names:[{text:'the other resonance form',x:300},{text:'HBr',x:600}]},
    {pos:S5,bonds:bonds({C12:1,C23:2,CH:0,HBr:1,BrBr:1,CBr:0}),lp:{Ba:3,Bc:3,Bd:3},rad:{C1:1},glow:['C1'],names:[{text:'allylic radical + Br<tspan font-size="70%" dy="3">2</tspan>',x:330},{text:'HBr',x:600}]},
    {pos:S6,bonds:bonds({C12:1,C23:2,CH:0,HBr:1,BrBr:1,CBr:0}),lp:{Ba:3,Bc:3,Bd:3},rad:{C1:1},glow:['Bc'],names:[{text:'allylic radical + Br<tspan font-size="70%" dy="3">2</tspan>',x:300},{text:'HBr',x:600}],
     arrows:[{from:'rad:C1',to:'atom:Bc',fish:FH,bend:-1,h:.55,title:'Fishhook 1: the radical’s electron heads for the near Br',ok:'Right: C1 supplies one electron to the new C–Br bond.'},
             {from:'bond:Bc-Bd',to:'atom:Bc',fish:FH,bend:1,h:.65,title:'Fishhook 2: one Br–Br electron completes the C–Br bond',ok:'Right: one Br–Br electron goes into the new C–Br bond.'},
             {from:'bond:Bc-Bd',to:'atom:Bd',fish:FH,bend:-1,h:.65,title:'Fishhook 3: the other Br–Br electron stays on the far Br',ok:'Right: the far Br keeps one electron: a new Br• for the chain.'}]},
    {pos:S7,bonds:bonds({C12:1,C23:2,CH:0,HBr:1,BrBr:0,CBr:1}),lp:{Ba:3,Bc:3,Bd:3},rad:{Bd:1},glow:['Bd'],names:[{text:'3-bromocyclohexene',x:300},{text:'HBr',x:560},{text:'new Br•',x:700}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexene</b> has two <b>allylic</b> carbons (next to the C=C). Their C–H bonds are weak, because breaking one gives a resonance-stabilized radical.</p><p><b>NBS</b> with light supplies a trace of <b>Br•</b> and keeps Br<sub>2</sub> very dilute: each HBr made reacts with NBS to give one Br<sub>2</sub>. So Br<sub>2</sub> never builds up enough to <b>add</b> across the C=C.</p>'},
    {t:'Initiation: light splits Br₂',b:'<p>Light (hν) breaks the weak Br–Br bond of the trace of Br<sub>2</sub> <b>homolytically</b>: one fishhook to each bromine. (The N–Br bond of NBS can split the same way.)</p>'},
    {t:'Two bromine radicals',b:'<p>Each <b>Br•</b> has one unpaired electron. One of them starts the chain.</p>'},
    {t:'Propagation 1: take the allylic H',b:'<p>Br• pulls off an <b>allylic H</b>. Three fishhooks: one from Br•, two from the C–H bond.</p><p>A vinylic H (on the C=C) or an ordinary CH<sub>2</sub> H would give a much less stable radical.</p>'},
    {t:'Allylic radical',b:'<p>C3 is now flat (sp<sup>2</sup>), and its p orbital lines up with the π bond next to it.</p>'},
    {t:'Resonance, drawn with fishhooks',b:'<p>The unpaired electron is <b>shared by C1 and C3</b>. Three fishhooks turn one drawing into the other: the radical and one π electron make a new π bond (C2=C3), and the other π electron lands on C1.</p><p class="note">This is <b>not a step</b>: nothing moves. The real radical is a blend of both drawings.</p>'},
    {t:'The other resonance form',b:'<p>Now the C=C is C2=C3 and the unpaired electron is drawn on <b>C1</b>. Br can bond at <b>either</b> end of the allyl unit.</p>'},
    {t:'Br₂ comes in',b:'<p>Behind the scenes, NBS turns the HBr just made into Br<sub>2</sub> (a polar reaction, written as an equation in most textbooks):</p><p>NBS + HBr → succinimide + <b>Br<sub>2</sub></b></p><p>A Br<sub>2</sub> molecule reaches C1. Its concentration is tiny, but radicals react fast.</p>'},
    {t:'Propagation 2: take a Br',b:'<p>The radical pulls a Br off Br<sub>2</sub>: one fishhook from carbon, two from the Br–Br bond. C–Br forms and the far Br leaves as a <b>new Br•</b>.</p>'},
    {t:'Product and the chain',b:'<p><b>3-Bromocyclohexene</b>: Br on the carbon next to the C=C. The C=C has shifted over by one, but in cyclohexene both ends of the allyl unit give the <b>same</b> compound.</p><p>The new Br• goes back to propagation 1. The chain stops (termination) when two radicals meet and pair up.</p><p class="note">With an unsymmetrical alkene (but-1-ene), the two ends give <b>two</b> products: 3-bromobut-1-ene and 1-bromobut-2-ene.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.75,label:'Br•',small:true},{t:3,E:.75},{t:3.5,E:1.05,ts:true,label:'TS ‡'},{t:4,E:.75,label:'allylic R•',small:true},{t:7,E:.75},{t:8,E:.75},{t:8.5,E:.87,ts:true},{t:9,E:.3,label:'product',below:true}],
    note:'',foot:'Resonance spreads the radical over two carbons, so the allylic H comes off easily.'},
  practice:{mistakes:{
    1:{'lp:Ba>*':'Light breaks the Br–Br bond. Start at the bond; the lone pairs don’t move.',
       'lp:Be>*':'Light breaks the Br–Br bond. Start at the bond; the lone pairs don’t move.'},
    3:{'rad:Ba>atom:C3':'Br• takes the allylic hydrogen, not the carbon.',
       'lp:Ba>atom:Hf':'Use the unpaired electron on Br•, not a lone pair: radicals react one electron at a time.',
       'rad:Ba>atom:C2':'Not the C=C: Br• takes the weak allylic C–H next to it.','rad:Ba>atom:C1':'Not the C=C: Br• takes the weak allylic C–H next to it.',
       'bond:C1-C2>*':'The π bond stays for now. Start at Br• or the allylic C–H bond.',
       'bond:C3-Hf>atom:Ba':'Aim the fishhook at the H: the H–Br bond forms at the hydrogen.'},
    5:{'rad:C3>atom:C2':'Aim at the C2–C3 bond, where the new π bond forms.',
       'rad:C3>atom:C1':'The electron pairs up next door, in the C2–C3 bond, not on C1.',
       'bond:C2-C3>*':'Start at the unpaired electron or the π bond.',
       'bond:C1-C2>atom:C3':'One π electron goes to the C2–C3 bond; the other stays on C1.'},
    8:{'rad:C1>atom:Bd':'The radical bonds to the near bromine of Br₂.',
       'lp:Bc>*':'Start at the Br–Br bond or the carbon radical; lone pairs don’t move here.',
       'lp:Bd>*':'Start at the Br–Br bond or the carbon radical; lone pairs don’t move here.',
       'lp:Ba>*':'HBr is done; the new bond forms with Br₂.'}}}
};
window.MECHANISM.states.forEach(function(st,i){if(i>=3&&(st.hide||[]).indexOf('Be')<0)st.hide=(st.hide||[]).concat(['Be']);});
})();
