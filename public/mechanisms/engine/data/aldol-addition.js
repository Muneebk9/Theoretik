/* Aldol addition (base): 2 butanal + NaOH, H2O -> 2-ethyl-3-hydroxyhexanal (the Ch 21 lesson's example)
   Chemistry notes
   - Step 1: hydroxide removes an α-H of butanal (pKa ~17); drawn with three arrows straight to the O-enolate form
     (the C–H electrons make C=C, the C=O π electrons go to O). Only a small amount of enolate forms (uphill).
   - Step 2: the enolate's α-carbon attacks the C=O carbon of a second butanal (O− lone pair pushes, C=C attacks,
     C=O π goes to O): new C–C bond between C2 of one molecule and C1 of the other -> alkoxide.
   - Step 3: the alkoxide takes a proton from water -> β-hydroxy aldehyde, HO− regenerated (catalytic base).
   - Every step is reversible (retro-aldol). The product has two new stereocenters; formed as a mixture, drawn plain.
   - Flat drawing (pitch 0). The α-H taken in step 1 is on a wedge, splayed so it stays readable. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var Ca2=[0,0,0], Ca1=[-0.87,0.5,0], Oa=G.add(Ca1,[0,1,0]), Ca3=[0,-1,0], Ca4=G.add(Ca3,[-0.87,-0.5,0]);
var A={Ca1:Ca1,Ca2:Ca2,Ca3:Ca3,Ca4:Ca4,Oa:Oa,ha1:G.add(Ca1,G.sc([-0.87,-0.5,0],.62))};
var q=G.sp3Pair(Ca3,Ca2,Ca4); A.h31=G.add(Ca3,G.sc(q[0],.62)); A.h32=G.add(Ca3,G.sc(q[1],.62));
G.tetra(Ca3,Ca4,.62,0.3).forEach(function(p,i){A['h4'+i]=p;});
var dX=n([0.55,0.25,0.8]), HxA=G.add(Ca2,G.sc(dX,HL)), Hy0=G.add(Ca2,G.sc(n([0.7,0.2,-0.68]),.62));
var HyE=G.add(Ca2,G.sc([0.87,0.5,0],.62));
/* product: Ca2 sp3 with Cb1 to the right (slightly forward), Hy to the back */
var dB=n([0.8,0.45,0.4]), Cb1P=G.add(Ca2,dB);
var HyP=G.add(Ca2,G.sc(n(G.sc(G.add(G.add(n(Ca1),n(Ca3)),dB),-1)),.62));
/* second butanal: C=O up, chain to the right; its aldehyde H to the back */
function B(Cb1,sp3){var r={Cb1:Cb1,Ob:G.add(Cb1,[0,1,0]),Cb2:G.add(Cb1,[0.87,-0.5,0])};r.Cb3=G.add(r.Cb2,[0.87,0.5,0]);r.Cb4=G.add(r.Cb3,[0.87,-0.5,0]);
  r.hb1=G.add(Cb1,G.sc(n(sp3?[-0.2,0.1,-1]:[-0.5,-0.35,-0.8]),.62));
  var s=G.sp3Pair(r.Cb2,Cb1,r.Cb3);r.h21=G.add(r.Cb2,G.sc(s[0],.62));r.h22=G.add(r.Cb2,G.sc(s[1],.62));
  s=G.sp3Pair(r.Cb3,r.Cb2,r.Cb4);r.h31b=G.add(r.Cb3,G.sc(s[0],.62));r.h32b=G.add(r.Cb3,G.sc(s[1],.62));
  G.tetra(r.Cb3,r.Cb4,.62,0.3).forEach(function(p,i){r['h4b'+i]=p;});return r;}
/* hydroxide / water: Ow with Hw (and Hx once it has taken it) */
function water(Ow,Hx){var r={Ow:Ow,Hw:G.add(Ow,G.sc(n([0.75,0.45,0]),HL))};if(Hx)r.Hx=Hx;return r;}
function st(){var p=Object.assign({},A);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var Bfar=B([4.6,0.4,0]), dW=n([0.6,0.45,0.35]);
var S0=st({Hx:HxA,Hy:Hy0},water(G.add(HxA,G.sc(dW,1.7))),Bfar);
var S1=st({Hx:HxA,Hy:Hy0},water(G.add(HxA,G.sc(dW,1.25))),Bfar);
var Ow2=[1.75,1.55,0], S2=st({Hy:HyE},water(Ow2,G.add(Ow2,G.sc(n([-0.8,-0.6,0]),HL))),Bfar);
var Ow3=[4.9,1.45,0], wPark=water(Ow3,G.add(Ow3,G.sc(n([-0.8,-0.6,0]),HL)));
var S3=st({Hy:HyE},wPark,B([2.1,0.45,0.45]));
var BP=B(Cb1P,true), S4=st({Hy:HyP},wPark,BP);
var Ow5=G.add(BP.Ob,[2.0,0.25,0]), S5=st({Hy:HyP},water(Ow5,G.add(Ow5,[-HL,-0.1,0])),BP);
var Ow6=G.add(BP.Ob,[2.5,0.35,0]), S6=st({Hy:HyP,Hx:G.add(BP.Ob,G.sc(n([0.94,0.34,0]),HL))},water(Ow6),BP);

var atoms={Ca1:{el:'C',label:''},Ca2:{el:'C',label:''},Ca3:{el:'C',label:''},Ca4:{el:'C',label:''},Oa:{el:'O'},
  Cb1:{el:'C',label:''},Cb2:{el:'C',label:''},Cb3:{el:'C',label:''},Cb4:{el:'C',label:''},Ob:{el:'O'},
  Hx:{el:'H'},Ow:{el:'O'},Hw:{el:'H'},Hy:{el:'H',skel:false}};
['ha1','h31','h32','h40','h41','h42','hb1','h21','h22','h31b','h32b','h4b0','h4b1','h4b2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CH, HO, CC, CO, CCb, CbO, ObH} */
  return [['Ca1','Ca2',o.CC],['Ca1','Oa',o.CO],['Ca2','Ca3',1],['Ca3','Ca4',1],['Ca1','ha1',1],['Ca2','Hx',o.CH,{stereo:1}],['Ca2','Hy',1],
    ['Hx','Ow',o.HO],['Hw','Ow',1],['Ca2','Cb1',o.CCb],['Cb1','Ob',o.CbO],['Cb1','Cb2',1],['Cb2','Cb3',1],['Cb3','Cb4',1],['Cb1','hb1',1],['Hx','Ob',o.ObH],
    ['Ca3','h31',1],['Ca3','h32',1],['Ca4','h40',1],['Ca4','h41',1],['Ca4','h42',1],['Cb2','h21',1],['Cb2','h22',1],['Cb3','h31b',1],['Cb3','h32b',1],
    ['Cb4','h4b0',1],['Cb4','h4b1',1],['Cb4','h4b2',1]];}
var BUT=['Cb1','Cb2','Cb3','Cb4','Ob','hb1','h21','h22','h31b','h32b','h4b0','h4b1','h4b2'];
var B0={CH:1,HO:0,CC:1,CO:2,CCb:0,CbO:2,ObH:0}, B2=Object.assign({},B0,{CH:0,HO:1,CC:2,CO:1}), B4=Object.assign({},B2,{CC:1,CO:2,CCb:1,CbO:1}), B6=Object.assign({},B4,{HO:0,ObH:1});

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Aldol addition (base)',
    equation:'2 butanal &nbsp;<span class="cond">—NaOH, H<sub>2</sub>O→</span>&nbsp; 2-ethyl-3-hydroxyhexanal',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Aldol addition mechanism</b>',aria:'Animated mechanism of the base-catalyzed aldol addition of two butanal molecules through an enolate'},
  view:{width:800,height:430,S:85,cx:300,cy:196,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:BUT,lp:{Oa:2,Ow:3},charges:[['Ow','-']],names:[{text:'butanal',x:280},{text:'HO⁻',x:500}]},
    {pos:S1,bonds:bonds(B0),hide:BUT,lp:{Oa:2,Ow:3},charges:[['Ow','-']],glow:['Hx'],names:[{text:'butanal + HO⁻',x:330}],
     arrows:[{from:'lp:Ow',to:'atom:Hx',bend:-1,h:.5,title:'Arrow 1: hydroxide takes an α-H',ok:'Arrow 1 is right: HO⁻ removes the acidic H on the α-carbon (next to C=O).'},
             {from:'bond:Ca2-Hx',to:'bond:Ca1-Ca2',bend:1,h:.7,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right: the C–H electrons move in between the α-carbon and the C=O carbon.'},
             {from:'bond:Ca1-Oa',to:'atom:Oa',bend:1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: the C=O π bond moves onto O, giving the enolate.'}]},
    {pos:S2,bonds:bonds(B2),hide:BUT,lp:{Oa:3,Ow:2},charges:[['Oa','-']],glow:['Ca1','Ca2','Oa'],names:[{text:'enolate',x:260},{text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O</tspan>',x:470}]},
    {pos:S3,bonds:bonds(B2),lp:{Oa:3,Ow:2,Ob:2},charges:[['Oa','-']],polarity:[['Cb1','+'],['Ob','-']],glow:['Ca2','Cb1'],names:[{text:'enolate + a second butanal',x:380}],
     arrows:[{from:'lp:Oa',to:'bond:Ca1-Oa',bend:-1,h:.7,title:'Arrow 1: the O⁻ lone pair moves back to make C=O',ok:'Arrow 1 is right: the oxygen pushes its lone pair back toward carbon.'},
             {from:'bond:Ca1-Ca2',to:'atom:Cb1',bend:-1,h:.45,title:'Arrow 2: the C=C attacks the other C=O carbon',ok:'Arrow 2 is right: the α-carbon bonds to the second molecule’s carbonyl carbon.'},
             {from:'bond:Cb1-Ob',to:'atom:Ob',bend:-1,h:.6,title:'Arrow 3: that C=O π bond moves onto its oxygen',ok:'Arrow 3 is right: the π electrons go to O, making an alkoxide.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oa:2,Ow:2,Ob:3},charges:[['Ob','-']],glow:['Ca2','Cb1'],names:[{text:'alkoxide (new C–C bond)',x:300},{text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O</tspan>',x:715}]},
    {pos:S5,bonds:bonds(B4),lp:{Oa:2,Ow:2,Ob:3},charges:[['Ob','-']],glow:['Hx'],names:[{text:'alkoxide + water',x:340}],
     arrows:[{from:'lp:Ob',to:'atom:Hx',bend:1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the O⁻ is a strong base and takes H from water.'},
             {from:'bond:Hx-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water’s oxygen',ok:'Arrow 2 is right: the H–O electrons stay on oxygen, giving back HO⁻.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oa:2,Ow:3,Ob:2},charges:[['Ow','-']],glow:['Ob'],names:[{text:'2-ethyl-3-hydroxyhexanal',x:300},{text:'HO⁻',x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butanal</b> and hydroxide. The H’s on the <b>α-carbon</b> (next to C=O) are acidic (pK<sub>a</sub> about 17) because the anion left behind is stabilized by the C=O.</p><p>Two butanal molecules are needed: one becomes the nucleophile, one stays the electrophile.</p>'},
    {t:'Step 1: make the enolate',b:'<p><b>Arrow 1:</b> HO⁻ takes an α-H. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'Enolate',b:'<p>The <b>enolate</b>: its negative charge is shared by O and the α-carbon (resonance). It reacts through <b>carbon</b>.</p><p>Hydroxide is too weak to make much of it, so only a little enolate is present next to lots of butanal.</p>'},
    {t:'Step 2: C–C bond forms',b:'<p><b>Arrow 1:</b> the O⁻ lone pair moves back toward C=O. <b>Arrow 2:</b> the C=C attacks the carbonyl carbon of a <b>second</b> butanal. <b>Arrow 3:</b> that C=O π bond moves onto its oxygen.</p>'},
    {t:'Alkoxide',b:'<p>A new C–C bond joins the <b>α-carbon</b> of one molecule to the <b>C=O carbon</b> of the other. The first molecule’s aldehyde is back.</p>'},
    {t:'Step 3: protonate',b:'<p><b>Arrow 1:</b> the alkoxide takes a proton from water. <b>Arrow 2:</b> the H–O electrons stay on oxygen, so HO⁻ comes back (it is a catalyst).</p>'},
    {t:'Aldol product',b:'<p><b>2-Ethyl-3-hydroxyhexanal</b>: a <b>β-hydroxy aldehyde</b> (the OH is on the carbon β to the CHO). All three steps are reversible (<b>retro-aldol</b>).</p><p class="note">With heat, HO⁻ then removes another α-H and kicks out OH⁻ (E1cB): the <b>aldol condensation</b> gives the α,β-unsaturated aldehyde, 2-ethylhex-2-enal.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true},{t:2,E:.4,label:'enolate',small:true},{t:3,E:.4},{t:3.5,E:.75,ts:true,label:'TS ‡'},{t:4,E:.2,label:'alkoxide',small:true},{t:5,E:.2},{t:5.5,E:.3,ts:true},{t:6,E:-.15,label:'aldol',below:true}],
    note:'',foot:'Every step can run backward: retro-aldol.'},
  practice:{mistakes:{
    1:{'lp:Ow>atom:Ca1':'Here hydroxide is a base: it takes an α-H, not the C=O carbon.',
       'lp:Ow>atom:Oa':'Hydroxide takes the α-H, not the oxygen.',
       'bond:Ca2-Hx>atom:Ow':'The C–H electrons stay on the molecule and move between the α-carbon and C=O carbon.',
       'bond:Ca2-Hx>atom:Ca2':'Send the C–H electrons on toward the C=O carbon: they become the C=C.'},
    3:{'bond:Ca1-Ca2>atom:Ob':'The α-carbon bonds to the second molecule’s C=O carbon, not its oxygen.',
       'lp:Oa>atom:Cb1':'Enolates react through carbon: push the O⁻ lone pair in toward C=O and let the C=C attack.',
       'bond:Cb1-Ob>atom:Cb1':'The C=O π electrons go onto oxygen.',
       'lp:Ow>*':'Water isn’t involved yet; the enolate attacks the second butanal.'},
    5:{'lp:Ob>atom:Ow':'The alkoxide takes water’s H, not its oxygen.',
       'bond:Hx-Ow>atom:Hx':'The H–O electrons stay on water’s oxygen; only the proton moves.',
       'lp:Oa>atom:Hx':'Protonate the alkoxide (the O⁻), not the aldehyde oxygen.'}}}
};
})();
