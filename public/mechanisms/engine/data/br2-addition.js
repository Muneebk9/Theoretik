/* Br2 addition through a bromonium ion: cyclohexene + Br2 (CH2Cl2) -> trans-1,2-dibromocyclohexane (racemic)
   Drawing rule (MONEY): rings are flat cyclic structures, never chairs unless the lesson is about chairs.
   Chemistry notes
   - Step 1: the π bond attacks the near Br of Br2 while the Br–Br bond breaks and a lone pair on that Br closes onto
     the other alkene carbon: a three-membered bromonium ion (Br+) on ONE face of the ring (here the back).
   - No carbocation is formed, so no rearrangement.
   - Step 2: bromide attacks a ring carbon from the opposite (front) face, backside to the C–Br+ bond (like SN2),
     opening the ring. The two Br end up anti: one wedge, one dash = trans. Attack at the other carbon gives the
     enantiomer, so the product is racemic. */
(function(){
var G=TheoretikMechanism.Geo, VIEW={yaw:0,pitch:0};
/* flat regular hexagon, side 1, centre at origin; C1 = right vertex, C2 = upper right, numbering counter-clockwise */
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0],C2=C[1],MID=G.lerp(C1,C2,.5),OUT=G.norm([MID[0],MID[1],0]);
function outw(c){return G.norm([c[0],c[1],0]);}
/* CH2 hydrogens on C3–C6 (3D only), one in front of the ring plane and one behind */
var ringH={};
for(var j=2;j<6;j++){var o=outw(C[j]);
  ringH['h'+j+'a']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+j+'b']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}
/* alkene H's: in the ring plane; product H's: the sp3 position not taken by Br */
var H1a=G.add(C1,G.sc(outw(C1),.62)), H2a=G.add(C2,G.sc(outw(C2),.62));
var d1=G.sp3Pair(C1,C2,C[5]), d2=G.sp3Pair(C2,C1,C[2]);
function front(p){return p[0][2]>p[1][2]?p[0]:p[1];} function back(p){return p[0][2]>p[1][2]?p[1]:p[0];}
var Br1P=G.add(C1,G.sc(front(d1),1.2)), H1P=G.add(C1,G.sc(back(d1),.62));   /* C1: Br in front (wedge), H behind */
var Br2P=G.add(C2,G.sc(back(d2),1.2)),  H2P=G.add(C2,G.sc(front(d2),.62));   /* C2: Br behind (dash), H in front */
/* Br2 approaching the back face of the C=C; then the bromonium ion; then bromide in front */
var BraFar=G.add(MID,G.add(G.sc(OUT,1.3),[0,0,-1.5])), BrbFar=G.add(BraFar,G.sc(G.norm(G.add(G.sc(OUT,1),[0,0,-0.35])),1.3));
var BraNear=G.add(MID,G.add(G.sc(OUT,0.95),[0,0,-1.15])), BrbNear=G.add(BraNear,G.sc(G.norm(G.add(G.sc(OUT,1),[0,0,-0.35])),1.3));
var BraOn=G.add(MID,G.add(G.sc(OUT,0.9),[0,0,-0.95]));
var BrbIon=G.add(C1,[1.7,-0.9,0.9]), BrbNear2=G.add(C1,G.sc(G.norm([0.75,-0.45,1.0]),1.75));

function state(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var j2=2;j2<6;j2++)p['C'+(j2+1)]=C[j2];p.C1=C1;p.C2=C2;for(var k2 in o)p[k2]=o[k2];return p;}
var S0=state({Bra:BraFar,Brb:BrbFar,H1:H1a,H2:H2a});
var S1=state({Bra:BraNear,Brb:BrbNear,H1:H1a,H2:H2a});
var S2=state({Bra:BraOn,Brb:BrbIon,H1:G.lerp(H1a,H1P,.35),H2:G.lerp(H2a,H2P,.35)});
var S3=state({Bra:BraOn,Brb:BrbNear2,H1:G.lerp(H1a,H1P,.35),H2:G.lerp(H2a,H2P,.35)});
var S4=state({Bra:Br2P,Brb:Br1P,H1:H1P,H2:H2P});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Bra:{el:'Br'},Brb:{el:'Br'},H1:{el:'H',skel:false},H2:{el:'H',skel:false}};
for(var r=3;r<=6;r++)atoms['C'+r]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, BrBr, C1Bra, C2Bra, C1Brb} */
  var IN={inner:[0,0,0]};
  var bl=[['C1','C2',o.CC,IN],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
          ['Bra','Brb',o.BrBr],['C1','Bra',o.C1Bra,{stereo:1}],['C2','Bra',o.C2Bra,{stereo:1}],['C1','Brb',o.C1Brb,{stereo:1}],
          ['C1','H1',1],['C2','H2',1]];
  for(var j3=2;j3<6;j3++){bl.push(['C'+(j3+1),'h'+j3+'a',1]);bl.push(['C'+(j3+1),'h'+j3+'b',1]);}
  return bl;}
var nRing={text:'cyclohexene',x:250}, nBr2={text:'Br<tspan font-size="70%" dy="3">2</tspan>',x:560};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Adding Br<sub>2</sub> to an alkene: the bromonium ion',
    equation:'cyclohexene + Br<sub>2</sub> &nbsp;<span class="cond">—CH<sub>2</sub>Cl<sub>2</sub>→</span>&nbsp; <i>trans</i>-1,2-dibromocyclohexane (racemic)',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Br<sub>2</sub> addition mechanism</b>',aria:'Animated mechanism of bromine adding to cyclohexene through a bromonium ion'},
  view:{width:800,height:430,S:96,cx:260,cy:225,nameY:414,yaw:VIEW.yaw,pitch:VIEW.pitch},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CC:2,BrBr:1,C1Bra:0,C2Bra:0,C1Brb:0}),lp:{Bra:3,Brb:3},names:[nRing,nBr2]},
    {pos:S1,bonds:bonds({CC:2,BrBr:1,C1Bra:0,C2Bra:0,C1Brb:0}),lp:{Bra:3,Brb:3},polarity:[['Bra','+'],['Brb','-']],glow:['Bra'],names:[nRing,nBr2],
     arrows:[{from:'bond:C1-C2',to:'atom:Bra',bend:1,h:.6,title:'Arrow 1: the π bond attacks the near bromine',ok:'Arrow 1 is right: the π electrons bond to the near Br, which the approaching π bond has made δ+.'},
             {from:'bond:Bra-Brb',to:'atom:Brb',bend:-1,h:.6,title:'Arrow 2: the Br–Br bond electrons leave with the far bromine',ok:'Arrow 2 is right: the far Br leaves as bromide, taking both Br–Br electrons.'},
             {from:'lp:Bra',to:'atom:C2',bend:-1,h:.5,title:'Arrow 3: a lone pair on the near bromine bonds to the other alkene carbon',ok:'Arrow 3 is right: a Br lone pair closes the three-membered ring.'}]},
    {pos:S2,bonds:bonds({CC:1,BrBr:0,C1Bra:1,C2Bra:1,C1Brb:0}),lp:{Bra:2,Brb:4},charges:[['Bra','+'],['Brb','-']],glow:['Bra'],
     names:[{text:'bromonium ion',x:250},{text:'bromide',x:600}]},
    {pos:S3,bonds:bonds({CC:1,BrBr:0,C1Bra:1,C2Bra:1,C1Brb:0}),lp:{Bra:2,Brb:4},charges:[['Bra','+'],['Brb','-']],glow:['C1'],
     names:[{text:'bromonium ion + bromide',x:260}],
     arrows:[{from:'lp:Brb',to:'atom:C1',bend:1,h:.55,title:'Arrow 1: bromide attacks a ring carbon from the front face',ok:'Arrow 1 is right: bromide comes in from the face opposite the bromonium bridge.'},
             {from:'bond:C1-Bra',to:'atom:Bra',bend:-1,h:.6,title:'Arrow 2: the C–Br⁺ bond breaks and the ring opens',ok:'Arrow 2 is right: the C–Br⁺ electrons go back to bromine and the three-membered ring opens.'}]},
    {pos:S4,bonds:bonds({CC:1,BrBr:0,C1Bra:0,C2Bra:1,C1Brb:1}),lp:{Bra:3,Brb:3},names:[{text:'<tspan font-style="italic">trans</tspan>-1,2-dibromocyclohexane',x:260}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexene</b> has an electron-rich π bond. <b>Br<sub>2</sub></b> has no permanent dipole, but as it nears the π cloud the near Br becomes δ+ and the far Br δ−.</p><p>Br<sub>2</sub> approaches one face of the C=C. Here it comes from the <b>back</b>.</p>'},
    {t:'Make the bromonium ion',b:'<p>Three arrows, one step:</p><p><b>Arrow 1:</b> the π bond attacks the near Br. <b>Arrow 2:</b> the Br–Br bond breaks and the far Br leaves as bromide. <b>Arrow 3:</b> a lone pair on the near Br bonds to the other alkene carbon.</p>'},
    {t:'Bromonium ion',b:'<p>A three-membered ring with a positive bromine: the <b>bromonium ion</b>. Both C–Br bonds are on the <b>back face</b>, so the back face is now blocked.</p><p>There is <b>no open carbocation</b>, so no rearrangement can happen.</p>'},
    {t:'Bromide opens the ring',b:'<p>Bromide attacks one ring carbon from the <b>front</b>, exactly opposite the C–Br<sup>+</sup> bond, like an S<sub>N</sub>2 backside attack. That C–Br<sup>+</sup> bond breaks and the ring opens.</p><p class="note">In water instead of CH<sub>2</sub>Cl<sub>2</sub>, H<sub>2</sub>O wins this step and attacks the <b>more substituted</b> carbon: that gives a <b>halohydrin</b>.</p>'},
    {t:'Product',b:'<p><b><i>trans</i>-1,2-Dibromocyclohexane</b>: one Br on a <b>wedge</b>, the other on a <b>dash</b>. The two Br’s added to opposite faces: <b>anti addition</b>.</p><p>Bromide could just as well attack the other carbon of the bromonium ion. That gives the mirror image, so the product is <b>racemic</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1,ts:true,label:'TS₁ ‡'},{t:2,E:.5,label:'Br⁺ ring',below:true},{t:3,E:.5},{t:3.5,E:.7,ts:true,label:'TS₂'},{t:4,E:-.45,label:'product',below:true}],
    note:'',foot:'Step 1 (forming the bromonium ion) is slowest.'},
  practice:{mistakes:{
    1:{'lp:Bra>atom:C1':'Start with the π bond: it attacks bromine first. The lone pair closes the ring after that.',
       'bond:C1-C2>atom:Brb':'The π bond attacks the near bromine, the one closest to the C=C.',
       'bond:Bra-Brb>atom:Bra':'The Br–Br electrons go to the far bromine, which leaves as bromide.',
       'lp:Brb>*':'The far bromine’s lone pairs don’t move here; it is the leaving group.'},
    3:{'lp:Brb>atom:Bra':'Bromide bonds to a ring carbon, not to the bromonium bromine.',
       'lp:Brb>atom:C2':'Either carbon works in real life (that’s why the product is racemic), but here aim at the carbon bromide is lined up with: C1.',
       'bond:Bra-C1>atom:C1':'The C–Br⁺ electrons go back to the positive bromine, which becomes neutral again.',
       'bond:Bra-C2>atom:Bra':'Break the C–Br⁺ bond at the carbon that bromide attacks (C1), not the other one.'}}}
};
})();
