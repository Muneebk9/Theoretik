/* Epoxidation with a peroxyacid: cyclohexene + mCPBA (ArCO3H, Ar = 3-chlorophenyl) -> cyclohexene oxide + ArCO2H
   Added Dec 17 (source check: Ch 8 section 06 and Ch 13 teach it, no player yet).
   Chemistry notes
   - One concerted step, four arrows (the "butterfly" transition state), as in Klein:
     1. the C=C π electrons bond to the outer peroxy O (O3);  2. the O3-H electrons bond O3 to the other alkene carbon;
     3. the weak O-O bond breaks and its electrons make the new C=O (Cc=O2);  4. the old C=O π electrons grab the H (O1-H).
   - Peroxyacid laid out flat with its internal H-bond (O1...H-O3), all on the front face. O adds to one face, so both new
     C-O bonds are on the same face (syn); groups that were cis on the alkene stay cis.
   - Product drawn as the usual fused triangle; the epoxide O is on the front (wedge side), the C1/C2 H's behind (3D only).
   Flat ring (never chairs). */
(function(){
var G=TheoretikMechanism.Geo;
var C=[];for(var i=0;i<6;i++){var th=(30-60*i)*Math.PI/180;C.push([Math.cos(th),Math.sin(th),0]);}
/* C1 = upper right (30°), C2 = lower right (-30°): the C=C is the right-hand vertical edge */
var ids=['C1','C2','C3','C4','C5','C6'], ring={};ids.forEach(function(id,k){ring[id]=C[k];});
function outw(c){return G.norm([c[0],c[1],0]);}
var ringH={};
['C3','C4','C5','C6'].forEach(function(id){var o=outw(ring[id]);
  ringH['h'+id+'a']=G.add(ring[id],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+id+'b']=G.add(ring[id],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));});
function hAlk(id){return G.add(ring[id],G.sc(outw(ring[id]),.62));}
function hBack(id){return G.add(ring[id],G.sc(G.norm(G.add(G.sc(outw(ring[id]),0.58),[0,0,-0.81])),.62));}
/* peroxyacid as a near-regular pentagon O3-O2-Cc-O1(...H): center c, O3 on the left */
var R=0.81;
function per(c,hOnO1){var p={},v=function(deg){var r=deg*Math.PI/180;return G.add(c,[R*Math.cos(r),R*Math.sin(r),0]);};
  p.O3=v(180);p.O2=v(108);p.Cc=v(36);p.O1=v(-36);p.Hp=hOnO1?G.add(p.O1,G.sc(G.norm(G.sub(v(-108),p.O1)),.85)):v(-108);
  p.Ar=G.add(p.Cc,[Math.cos(0.63),Math.sin(0.63),0]);return p;}
var far=per([3.2,0.25,0.6],false), near=per([2.35,0,0.75],false);
var mid=G.lerp(ring.C1,ring.C2,0.5);
var Oep=G.add(mid,[0.62,0,0.4]);
var ts=per([2.25,0,0.7],false); ts.O3=G.lerp(near.O3,Oep,0.5); ts.Hp=G.lerp(near.Hp,G.add(near.O1,G.sc(G.norm(G.sub(near.Hp,near.O1)),.85)),0.5);
var prodAcid=per([3.0,0.1,0.3],true); delete prodAcid.O3;
function st(o,alk){var p={};for(var k in ring)p[k]=ring[k];for(var k2 in ringH)p[k2]=ringH[k2];
  p.h1=alk?hAlk('C1'):hBack('C1');p.h2=alk?hAlk('C2'):hBack('C2');for(var k3 in o)p[k3]=o[k3];return p;}
var S0=st(far,true), S1=st(near,true), S2=st(ts,true);
['h1','h2'].forEach(function(h,k){S2[h]=G.lerp(hAlk(k?'C2':'C1'),hBack(k?'C2':'C1'),0.5);});
var S3=st(Object.assign({O3:Oep},prodAcid),false);

var atoms={O3:{el:'O'},O2:{el:'O'},O1:{el:'O'},Cc:{el:'C',label:''},Ar:{el:'C',label:'Ar'},Hp:{el:'H'},h1:{el:'H',skel:false},h2:{el:'H',skel:false}};
ids.forEach(function(id){atoms[id]={el:'C',label:''};});
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, C1O, C2O, OO, CcO2, CcO1, O1H, O3H} */
  var b=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
    ['C1','O3',o.C1O],['C2','O3',o.C2O],['O2','O3',o.OO],['Cc','O2',o.CcO2],['Cc','O1',o.CcO1],['Hp','O1',o.O1H],['Hp','O3',o.O3H],['Ar','Cc',1],
    ['C1','h1',1],['C2','h2',1]];
  ['C3','C4','C5','C6'].forEach(function(id){b.push([id,'h'+id+'a',1]);b.push([id,'h'+id+'b',1]);});
  return b;}
var B0={CC:2,C1O:0,C2O:0,OO:1,CcO2:1,CcO1:2,O1H:0,O3H:1}, BT={CC:1.5,C1O:.5,C2O:.5,OO:.5,CcO2:1.5,CcO1:1.5,O1H:.5,O3H:.5},
    B3={CC:1,C1O:1,C2O:1,OO:0,CcO2:2,CcO1:1,O1H:1,O3H:0};
var L=250, R2=640;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Epoxidation with mCPBA',
    equation:'cyclohexene + mCPBA &nbsp;<span class="cond">→</span>&nbsp; cyclohexene oxide + ArCO<sub>2</sub>H',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Epoxidation mechanism</b>',
    aria:'Animated mechanism of alkene epoxidation: in one concerted step, cyclohexene takes the outer oxygen of mCPBA to give cyclohexene oxide and the carboxylic acid'},
  view:{width:800,height:430,S:96,cx:200,cy:215,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O3:2,O2:2,O1:2},names:[{text:'cyclohexene',x:L-60},{text:'mCPBA, ArCO'+'<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">H (Ar = 3-chlorophenyl)</tspan>',x:R2}]},
    {pos:S1,bonds:bonds(B0),lp:{O3:2,O2:2,O1:2},glow:['C1','C2','O3'],names:[{text:'one step, four arrows',x:L}],
     arrows:[{from:'bond:C1-C2',to:'atom:O3',bend:-1,h:.45,title:'Arrow 1: the C=C π electrons bond to the outer O',ok:'Arrow 1 is right: the alkene is the nucleophile; the outer O is the electrophile.'},
             {from:'bond:Hp-O3',to:'atom:C2',bend:-1,h:.5,title:'Arrow 2: the O–H electrons bond that O to the other alkene carbon',ok:'Arrow 2 is right: that makes the second C–O bond of the 3-membered ring.'},
             {from:'bond:O2-O3',to:'bond:Cc-O2',bend:1,h:.45,title:'Arrow 3: the O–O bond breaks and its electrons make a new C=O',ok:'Arrow 3 is right: the weak O–O bond is what makes peroxyacids reactive.'},
             {from:'bond:Cc-O1',to:'atom:Hp',bend:1,h:.5,title:'Arrow 4: the old C=O π electrons take the H',ok:'Arrow 4 is right: the acid’s H ends up on the old carbonyl O.'}]},
    {pos:S2,bonds:bonds(BT),lp:{O3:2,O2:2,O1:2},bracket:true,glow:['O3'],names:[{text:'transition state (the “butterfly”)',x:L}]},
    {pos:S3,bonds:bonds(B3),lp:{O3:2,O2:2,O1:2},glow:['O3'],names:[{text:'cyclohexene oxide (an epoxide)',x:L-40},{text:'carboxylic acid',x:R2}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexene</b> and <b>mCPBA</b> (<i>meta</i>-chloroperoxybenzoic acid), a peroxyacid: R–C(=O)–O–O–H. “Ar” is the 3-chlorophenyl ring.</p><p>The O–O bond is weak, and the H is held near the C=O by an internal hydrogen bond.</p>'},
    {t:'One step, four arrows',b:'<p>Everything happens at once (concerted). <b>Arrow 1:</b> the π bond bonds to the outer O. <b>Arrow 2:</b> the O–H electrons bond that O to the other carbon. <b>Arrow 3:</b> the O–O bond breaks and makes a new C=O. <b>Arrow 4:</b> the old C=O π electrons take the H.</p><p class="note">Check the bookkeeping: four bonds break (C=C π, O–H, O–O, C=O π) and four form (two C–O, new C=O, new O–H).</p>'},
    {t:'Transition state',b:'<p>All four changes are half-done at the same moment: the “butterfly” transition state. There is <b>no carbocation</b>, so nothing rearranges.</p>'},
    {t:'Products',b:'<p><b>Cyclohexene oxide</b>, an <b>epoxide</b>, plus the carboxylic acid (3-chlorobenzoic acid).</p><p>Both new C–O bonds form on the <b>same face</b> (syn), so the alkene’s geometry is kept: a cis alkene gives a cis epoxide, a trans alkene a trans epoxide.</p><p class="note">Next step in many syntheses: open the epoxide with H<sub>3</sub>O<sup>+</sup> to get a <b>trans</b>-1,2-diol (anti dihydroxylation).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.9,ts:true,label:'TS ‡'},{t:3,E:-.4,label:'products',below:true}],
    note:'',foot:'One step: one transition state, no intermediate.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>atom:O1':'Attack the outer O (the one bonded to H), not the C=O oxygen.',
       'bond:C1-C2>atom:O2':'Attack the outer O (the one bonded to H). The inner O stays with the acid.',
       'lp:O3>atom:C1':'The outer O is the electrophile here; it doesn’t attack with a lone pair first. Start from the π bond.',
       'bond:Hp-O3>atom:O1':'The H goes to the C=O oxygen, but it is the old C=O π bond that grabs it. The O–H electrons make a C–O bond.',
       'bond:O2-O3>atom:O3':'The O–O electrons go the other way: they make the new C=O.'}}}
};
})();
