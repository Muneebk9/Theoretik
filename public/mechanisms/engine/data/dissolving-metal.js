/* Dissolving metal reduction: pent-2-yne + Na, NH3(l) -> (E)-pent-2-ene
   Added Dec 17 (source check: Ch 9 section 03 teaches it, no player yet). Lesson example: pent-2-yne -> (E)-pent-2-ene.
   Chemistry notes
   - Electron, proton, electron, proton. Na gives one electron (fishhook) into the alkyne's π system -> radical anion
     (one carbon has a lone pair and the - charge, the other has the unpaired electron); one π bond is left.
   - The carbanion takes H+ from NH3 -> vinyl radical. A second Na gives a second electron -> vinyl anion.
   - The vinyl radical/anion settles into the less crowded TRANS shape (the two alkyl groups on opposite sides) before the
     second proton arrives, so the product is the E alkene. NH3 (pKa ~38) is acidic enough for a vinyl anion (pKa ~44).
   - Na+ and NH2- are left over. Li works the same way.
   Drawn flat in the page; fishhooks for single electrons, full arrows for the proton transfers. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8, T=Math.PI/180;
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
function at(o,deg,len){return G.add(o,d(deg,len));}
var C2=[-0.5,0,0], C3=[0.5,0,0];
/* alkyne: linear */
var Y={C1:[-1.5,0,0],C2:C2,C3:C3,C4:[1.5,0,0]}; Y.C5=at(Y.C4,60,1);
/* trans-bent (radical anion, vinyl radical, vinyl anion, alkene): C1 up-left of C2, C4 down-right of C3 */
var B={C1:at(C2,150,1),C2:C2,C3:C3,C4:at(C3,-30,1)}; B.C5=at(B.C4,30,1);
/* ammonia: N, the H it gives (pointing at its target), and two more H's tipped back */
function nh(N,dirDeg,Hpos){var o={N:N,H:Hpos||at(N,dirDeg,HL)};
  o.h1=G.add(N,d(dirDeg+115,HL,-.25)); o.h2=G.add(N,d(dirDeg-115,HL,-.25)); return o;}
/* NH3 #1 gives Ha to C2 (from the lower left); NH3 #2 gives Hb to C3 (from the upper right) */
var A1far=nh(at(C2,210,2.75),30), A1near=nh(at(C2,210,2.25),30), A1done=nh(at(C2,210,2.25),30,at(C2,210,HL));
A1done.N=at(C2,210,2.45); A1done.h1=G.add(A1done.N,d(145,HL,-.25)); A1done.h2=G.add(A1done.N,d(-85,HL,-.25));
var A2far=nh(at(C3,30,2.75),210), A2near=nh(at(C3,30,2.25),210), A2done=nh(at(C3,30,2.25),210,at(C3,30,HL));
A2done.N=at(C3,30,2.45); A2done.h1=G.add(A2done.N,d(-35,HL,-.25)); A2done.h2=G.add(A2done.N,d(95,HL,-.25));
function amm(o,p,pre){var r={};r[pre]=o.N;r[pre==='N1'?'Ha':'Hb']=o.H;r[pre==='N1'?'a1':'b1']=o.h1;r[pre==='N1'?'a2':'b2']=o.h2;for(var k in p)r[k]=p[k];return r;}
/* sodium atoms */
var Na1in=[-0.9,1.55,0], Na1out=[-2.15,1.6,0], Na2in=[0.35,1.5,0], Na2far=[0.75,2.25,0], Na2out=[-0.75,2.1,0];
function st(c,a1,a2,na1,na2){var p={};for(var k in c)p[k]=c[k];var x=amm(a1,{},'N1'),y=amm(a2,{},'N2');
  for(var k1 in x)p[k1]=x[k1];for(var k2 in y)p[k2]=y[k2];p.Na1=na1;p.Na2=na2;
  G.tetra(p.C2,p.C1,.62,0.3).forEach(function(h,i){p['h1'+i]=h;});
  var q=G.sp3Pair(p.C4,p.C3,p.C5);p.h4a=G.add(p.C4,G.sc(q[0],.62));p.h4b=G.add(p.C4,G.sc(q[1],.62));
  G.tetra(p.C4,p.C5,.62,0.6).forEach(function(h,i){p['h5'+i]=h;});
  return p;}
var S0=st(Y,A1far,A2far,[-1.1,1.9,0],Na2far);
var S1=st(Y,A1far,A2far,Na1in,Na2far);
var S2=st(B,A1far,A2far,Na1out,Na2far);
var S3=st(B,A1near,A2far,Na1out,Na2far);
var S4=st(B,A1done,A2far,Na1out,Na2far);
var S5=st(B,A1done,A2far,Na1out,Na2in);
var S6=st(B,A1done,A2far,Na1out,Na2out);
var S7=st(B,A1done,A2near,Na1out,Na2out);
var S8=st(B,A1done,A2done,Na1out,Na2out);

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},
  N1:{el:'N'},Ha:{el:'H'},a1:{el:'H'},a2:{el:'H'},N2:{el:'N'},Hb:{el:'H'},b1:{el:'H'},b2:{el:'H'},Na1:{el:'Na'},Na2:{el:'Na'}};
['h10','h11','h12','h4a','h4b','h50','h51','h52'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CC, C2H, N1H, C3H, N2H} */
  return [['C1','C2',1],['C2','C3',o.CC],['C3','C4',1],['C4','C5',1],['C2','Ha',o.C2H],['Ha','N1',o.N1H],['C3','Hb',o.C3H],['Hb','N2',o.N2H],
    ['N1','a1',1],['N1','a2',1],['N2','b1',1],['N2','b2',1],
    ['C1','h10',1],['C1','h11',1],['C1','h12',1],['C4','h4a',1],['C4','h4b',1],['C5','h50',1],['C5','h51',1],['C5','h52',1]];}
var B0={CC:3,C2H:0,N1H:1,C3H:0,N2H:1}, B2={CC:2,C2H:0,N1H:1,C3H:0,N2H:1}, B4={CC:2,C2H:1,N1H:0,C3H:0,N2H:1}, B8={CC:2,C2H:1,N1H:0,C3H:1,N2H:0};
var FH=true, L=300, R=610;
function sub(t){return '<tspan font-size="70%" dy="3">'+t+'</tspan><tspan dy="-3"></tspan>';}
var NH3n=[{text:'pent-2-yne',x:L},{text:'Na, NH'+sub('3')+'(l)',x:R}];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 9',title:'Dissolving metal reduction (Na, NH<sub>3</sub>)',
    equation:'pent-2-yne &nbsp;<span class="cond">—Na, NH<sub>3</sub>(l)→</span>&nbsp; (<i>E</i>)-pent-2-ene',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 9 Alkynes &nbsp;›&nbsp; <b>Dissolving metal reduction mechanism</b>',
    aria:'Animated mechanism of the sodium in liquid ammonia reduction of pent-2-yne: sodium gives an electron to make a radical anion, ammonia protonates it, a second sodium gives a second electron to make a trans vinyl anion, and ammonia protonates it to give (E)-pent-2-ene'},
  view:{width:800,height:460,S:88,cx:360,cy:215,nameY:442,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{N1:1,N2:1},rad:{Na1:1,Na2:1},names:NH3n},
    {pos:S1,bonds:bonds(B0),lp:{N1:1,N2:1},rad:{Na1:1,Na2:1},glow:['Na1','C2'],names:[{text:'1. Na gives one electron',x:L}],
     arrows:[{from:'rad:Na1',to:'atom:C2',fish:FH,bend:-1,h:.5,title:'Fishhook 1: sodium gives its one outer electron to C2',ok:'Right: Na gives up one electron easily (it becomes Na⁺).'},
             {from:'bond:C2-C3',to:'atom:C3',fish:FH,bend:1,h:.9,title:'Fishhook 2: one π electron moves onto C3',ok:'Right: C3 keeps one unpaired electron (a radical); the other π electron pairs with sodium’s on C2.'}]},
    {pos:S2,bonds:bonds(B2),lp:{N1:1,N2:1,C2:1},rad:{C3:1,Na2:1},charges:[['C2','-'],['Na1','+']],glow:['C2','C3'],names:[{text:'radical anion (trans)',x:L}]},
    {pos:S3,bonds:bonds(B2),lp:{N1:1,N2:1,C2:1},rad:{C3:1,Na2:1},charges:[['C2','-'],['Na1','+']],glow:['C2','Ha'],names:[{text:'2. NH'+sub('3')+' gives a proton',x:L}],
     arrows:[{from:'lp:C2',to:'atom:Ha',bend:-1,h:.45,title:'Arrow 1: the carbanion lone pair takes a proton from NH₃',ok:'Right: the carbanion is a very strong base.'},
             {from:'bond:Ha-N1',to:'atom:N1',bend:-1,h:.5,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Right: NH₃ becomes NH₂⁻.'}]},
    {pos:S4,bonds:bonds(B4),lp:{N1:2,N2:1},rad:{C3:1,Na2:1},charges:[['N1','-'],['Na1','+']],glow:['C3'],names:[{text:'vinyl radical',x:L}]},
    {pos:S5,bonds:bonds(B4),lp:{N1:2,N2:1},rad:{C3:1,Na2:1},charges:[['N1','-'],['Na1','+']],glow:['Na2','C3'],names:[{text:'3. a second Na gives an electron',x:L}],
     arrows:[{from:'rad:Na2',to:'atom:C3',fish:FH,bend:1,h:.5,title:'Fishhook: the second sodium’s electron pairs with the radical on C3',ok:'Right: C3 now has a lone pair: a vinyl anion.'}]},
    {pos:S6,bonds:bonds(B4),lp:{N1:2,N2:1,C3:1},charges:[['N1','-'],['Na1','+'],['C3','-'],['Na2','+']],glow:['C3'],names:[{text:'vinyl anion (trans)',x:L}]},
    {pos:S7,bonds:bonds(B4),lp:{N1:2,N2:1,C3:1},charges:[['N1','-'],['Na1','+'],['C3','-'],['Na2','+']],glow:['C3','Hb'],names:[{text:'4. NH'+sub('3')+' gives a proton',x:L}],
     arrows:[{from:'lp:C3',to:'atom:Hb',bend:-1,h:.45,title:'Arrow 1: the vinyl anion takes a proton from NH₃',ok:'Right: second proton, on the other carbon.'},
             {from:'bond:Hb-N2',to:'atom:N2',bend:-1,h:.5,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Right: NH₃ becomes NH₂⁻.'}]},
    {pos:S8,bonds:bonds(B8),lp:{N1:2,N2:2},charges:[['N1','-'],['Na1','+'],['N2','-'],['Na2','+']],glow:['C2','C3'],
     names:[{text:'(<tspan font-style="italic">E</tspan>)-pent-2-ene',x:L},{text:'2 Na'+'<tspan font-size="70%" dy="-6">+</tspan><tspan dy="6"> + 2 NH</tspan>'+sub('2')+'<tspan font-size="70%" dy="-6">−</tspan>',x:R+40}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Pent-2-yne</b>, sodium metal, and liquid ammonia (bp −33 °C). Each Na atom has one outer electron it gives up easily.</p><p>The plan: <b>electron, proton, electron, proton</b>. The metal supplies electrons; ammonia supplies protons.</p><p class="note">Single electrons move with fishhook arrows (half-headed). Pairs move with full arrows.</p>'},
    {t:'1. Electron in',b:'<p><b>Fishhook 1:</b> sodium gives one electron to C2. <b>Fishhook 2:</b> one of the two π bonds breaks, and one of its electrons moves onto C3. The other π electron stays on C2 and pairs with sodium’s.</p>'},
    {t:'Radical anion',b:'<p>C2 has a lone pair and a − charge; C3 has one unpaired electron. One π bond is left.</p><p>The two alkyl groups swing to <b>opposite sides</b> (trans), away from each other and away from the electron-rich carbons. This is where the E geometry is decided.</p>'},
    {t:'2. Proton in',b:'<p>The carbanion is a very strong base. <b>Arrow 1:</b> its lone pair takes a proton from NH<sub>3</sub>. <b>Arrow 2:</b> the N–H electrons stay on nitrogen.</p>'},
    {t:'Vinyl radical',b:'<p>C2 now has its H. C3 still has one unpaired electron, and the trans shape holds.</p>'},
    {t:'3. Electron in',b:'<p>A second sodium gives one more electron, which pairs with the radical on C3.</p>'},
    {t:'Vinyl anion',b:'<p>C3 now has a lone pair and a − charge, still trans. Ammonia (p<i>K</i><sub>a</sub> ≈ 38) is acidic enough to protonate it (a vinyl anion’s conjugate acid has p<i>K</i><sub>a</sub> ≈ 44).</p>'},
    {t:'4. Proton in',b:'<p><b>Arrow 1:</b> the lone pair on C3 takes a proton from NH<sub>3</sub>. <b>Arrow 2:</b> the N–H electrons stay on nitrogen.</p>'},
    {t:'Products',b:'<p><b>(<i>E</i>)-Pent-2-ene</b>: the two H’s added to opposite sides (anti addition), so the alkyl groups are trans.</p><p class="note">Compare: H<sub>2</sub> with Lindlar’s catalyst adds both H’s to the same face and gives the <i>Z</i> alkene.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true},{t:2,E:.5,label:'radical anion',small:true},{t:3,E:.5},{t:3.5,E:.62,ts:true},{t:4,E:.2,label:'radical',small:true},{t:5,E:.2},{t:5.5,E:.5,ts:true},{t:6,E:.4,label:'anion',small:true},{t:7,E:.4},{t:7.5,E:.52,ts:true},{t:8,E:-.3,label:'products',below:true}],
    note:'',foot:'Electron, proton, electron, proton.'},
  practice:{mistakes:{
    1:{'rad:Na1>atom:C3':'Either alkyne carbon could take it; here, follow the electron to C2.',
       'bond:C2-C3>atom:Na1':'The electrons flow from sodium into the alkyne, not the other way.',
       'bond:C2-C3>atom:C2':'Close: one π electron does stay on C2, but that needs no arrow. Show the one that moves onto C3.',
       'lp:N1>*':'Ammonia isn’t used yet: the first step is an electron from sodium.'},
    3:{'lp:C2>atom:N1':'The carbanion takes a proton (H), not the nitrogen.',
       'bond:Ha-N1>atom:Ha':'The N–H electrons stay on nitrogen; only the proton moves.',
       'rad:C3>atom:Ha':'The radical isn’t basic. The lone pair on C2 (the carbanion) takes the proton.'},
    5:{'rad:Na2>atom:C2':'C2 already has its H. The unpaired electron is on C3: pair up with it there.'},
    7:{'lp:C3>atom:N2':'The vinyl anion takes a proton (H), not the nitrogen.',
       'bond:Hb-N2>atom:Hb':'The N–H electrons stay on nitrogen; only the proton moves.'}}}
};
})();
