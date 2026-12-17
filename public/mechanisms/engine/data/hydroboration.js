/* Hydroboration–oxidation: 1-methylcyclohexene + BH3 (THF), then H2O2/NaOH -> trans-2-methylcyclohexanol (racemic)
   Drawing rule (MONEY): rings are flat cyclic structures, never chairs unless the lesson is about chairs.
   Chemistry notes
   - Hydroboration is ONE concerted step through a four-centre transition state (C=C, B, H): the π bond bonds to
     boron's empty p orbital while a B–H hydrogen moves to the other alkene carbon. No carbocation, so no rearrangement.
   - Boron goes to the LESS substituted carbon (C2, the CH end): less crowded, and the partial + charge in the TS sits on
     the more substituted carbon (C1, with the CH3), which carries it better. H goes to C1. That is why the OH ends up
     anti-Markovnikov.
   - H and B add to the SAME face (syn). Here both come from the front: H wedge on C1 pushes CH3 to a dash; B wedge on C2.
   - Oxidation (H2O2, NaOH) swaps C–B for C–OH with RETENTION, so OH takes boron's wedge: OH wedge, CH3 dash = trans.
     BH3 can add to either face, so the product is racemic. The oxidation's own steps are summarized, not animated.
   - Geometry: the H on C1 and the CH3 are splayed (H up-right on a wedge, CH3 down-right on a dash) so both stay
     readable in the flat drawing, like the SN1 ring page. Everything else uses real tetrahedral/trigonal directions. */
(function(){
var G=TheoretikMechanism.Geo, BH=0.8;   /* B–H drawn a little long so the H labels stay readable */
/* flat regular hexagon, side 1, centre at origin; C1 = right vertex (has the CH3), C2 = upper right, counter-clockwise */
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0],C2=C[1],Z=[0,0,1];
function outw(c){return G.norm([c[0],c[1],0]);}
/* CH2 hydrogens on C3–C6 (3D only), one in front of the ring plane and one behind */
var ringH={};
for(var j=2;j<6;j++){var o=outw(C[j]);
  ringH['h'+j+'a']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+j+'b']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}
function front(p){return p[0][2]>p[1][2]?p[0]:p[1];} function back(p){return p[0][2]>p[1][2]?p[1]:p[0];}
/* C1: CH3 in the ring plane on the alkene; after the addition H on a wedge (up-right), CH3 on a dash (down-right) */
var FRONT1=G.norm([0.55,0.5,0.67]), BACK1=G.norm([0.55,-0.5,-0.67]);
var MeA=G.add(C1,[1,0,0]), MeP=G.add(C1,BACK1), HxP=G.add(C1,G.sc(FRONT1,.75));
/* C2: alkene H in the plane; after the addition B (later OH) in front, H behind */
var d2=G.sp3Pair(C2,C1,C[2]);
var H2A=G.add(C2,G.sc(outw(C2),.62)), H2P=G.add(C2,G.sc(back(d2),.62)), BP=G.add(C2,G.sc(front(d2),1.05));
/* BH3 coming in from the front: B over C2, the H that moves (Hx) over C1, B–Hx parallel to C2→C1 */
var Bts=G.add(C2,G.sc(G.norm(G.add(G.sc(outw(C2),.55),[0,0,.85])),1.15)), Hts=G.add(C1,G.sc(G.norm([0.5,0.5,0.75]),.95));
var w=G.norm(G.sub(Hts,Bts));
var B1=G.add(Bts,[0.2,0.3,0.55]), Hx1=G.add(B1,G.sc(w,BH));
var B0=G.add(B1,[1.7,-0.5,0.4]), Hx0=G.add(B0,G.sc(w,BH));
/* the other two H's on boron: trigonal around B, spread in the drawing plane */
function trig(B,toward){var u=G.norm(G.sub(toward,B)),p=G.norm(G.cross(u,Z));
  return [G.add(B,G.sc(G.add(G.sc(u,-.5),G.sc(p,.866)),BH)),G.add(B,G.sc(G.add(G.sc(u,-.5),G.sc(p,-.866)),BH))];}
var t0=trig(B0,Hx0), t1=trig(B1,Hx1), tTS=trig(Bts,Hts), tP=trig(BP,C2);
/* oxidation: OH takes boron's place (retention) */
var OP=G.add(C2,G.sc(front(d2),.95));
function farH(c,a,avoid){var best=null,bs=-1;for(var ph=0;ph<6.28;ph+=0.05){var h=G.tetra(c,a,.62,ph)[0],mn=1e9;avoid.forEach(function(q){mn=Math.min(mn,G.len(G.sub(h,q)));});if(mn>bs){bs=mn;best=h;}}return best;}
var HoP=farH(C2,OP,[C1,C[2],HxP,H2P]);
function methylH(c,m){var h=G.tetra(c,m,.62,0.4);return {m0:h[0],m1:h[1],m2:h[2]};}

function state(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var j2=2;j2<6;j2++)p['C'+(j2+1)]=C[j2];p.C1=C1;p.C2=C2;p.O=OP;p.Ho=HoP;
  for(var k2 in o)p[k2]=o[k2];var mh=methylH(p.C1,p.Me);for(var k3 in mh)p[k3]=mh[k3];return p;}
var S0=state({Me:MeA,H2:H2A,B:B0,Hx:Hx0,Hy:t0[0],Hz:t0[1]});
var S1=state({Me:MeA,H2:H2A,B:B1,Hx:Hx1,Hy:t1[0],Hz:t1[1]});
var S2=state({Me:G.lerp(MeA,MeP,.35),H2:G.lerp(H2A,H2P,.35),B:Bts,Hx:Hts,Hy:tTS[0],Hz:tTS[1]});
var S3=state({Me:MeP,H2:H2P,B:BP,Hx:HxP,Hy:tP[0],Hz:tP[1]});
var S4=state({Me:MeP,H2:H2P,B:BP,Hx:HxP,Hy:tP[0],Hz:tP[1]});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},
  B:{el:'B'},Hx:{el:'H'},Hy:{el:'H'},Hz:{el:'H'},O:{el:'O',label:'OH',rv:'HO',attach:'C2'},Ho:{el:'H',skel:false},
  H2:{el:'H',skel:false},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r=3;r<=6;r++)atoms['C'+r]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, CB, BH, CH, CO} */
  var bl=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
          ['C1','Me',1,{stereo:1}],['C1','Hx',o.CH,{stereo:1}],['C2','B',o.CB,{stereo:1}],['B','Hx',o.BH],['B','Hy',1],['B','Hz',1],
          ['C2','O',o.CO,{stereo:1}],['O','Ho',1],['C2','H2',1],['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var j3=2;j3<6;j3++){bl.push(['C'+(j3+1),'h'+j3+'a',1]);bl.push(['C'+(j3+1),'h'+j3+'b',1]);}
  return bl;}
var pB=G.norm(G.cross(G.sub(Hx0,B0),G.sub(t0[0],B0)));
var orbB={type:'p',at:'B',axis:pB,label:'empty p orbital',len:52,labelDeg:0,ldx:44,ldy:4}, orbB1={type:'p',at:'B',axis:pB,label:'',len:52};
var nAlk={text:'1-methylcyclohexene',x:240}, nBH3={text:'BH<tspan font-size="70%" dy="3">3</tspan>',x:560};
var HIDE_O=['O','Ho'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Hydroboration–oxidation: H and B add together',
    equation:'1-methylcyclohexene &nbsp;<span class="cond">—1. BH<sub>3</sub>·THF &nbsp;2. H<sub>2</sub>O<sub>2</sub>, NaOH→</span>&nbsp; <i>trans</i>-2-methylcyclohexanol (racemic)',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Hydroboration mechanism</b>',aria:'Animated mechanism of hydroboration–oxidation of 1-methylcyclohexene'},
  view:{width:800,height:430,S:96,cx:250,cy:250,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CC:2,CB:0,BH:1,CH:0,CO:0}),hide:HIDE_O,orbitals:[orbB],names:[nAlk,nBH3]},
    {pos:S1,bonds:bonds({CC:2,CB:0,BH:1,CH:0,CO:0}),hide:HIDE_O,orbitals:[orbB1],glow:['B'],names:[nAlk,nBH3],
     arrows:[{from:'bond:C1-C2',to:'atom:B',bend:-1,h:.55,title:'Arrow 1: the π bond attacks boron’s empty orbital',ok:'Arrow 1 is right: the π electrons bond to boron, which has an empty p orbital.'},
             {from:'bond:B-Hx',to:'atom:C1',bend:-1,h:.55,title:'Arrow 2: a B–H hydrogen moves, with its electrons, to the other alkene carbon',ok:'Arrow 2 is right: the H moves to the more substituted carbon (the one with CH₃), taking the B–H electrons.'}]},
    {pos:S2,bonds:bonds({CC:1.5,CB:.5,BH:.5,CH:.5,CO:0}),hide:HIDE_O,deltas:[['C1','+'],['B','-']],bracket:true,glow:['C1','C2'],
     names:[{text:'four-center transition state',x:250}]},
    {pos:S3,bonds:bonds({CC:1,CB:1,BH:0,CH:1,CO:0}),hide:HIDE_O,glow:['B','Hx'],names:[{text:'alkylborane',x:250}]},
    {pos:S4,bonds:bonds({CC:1,CB:1,BH:0,CH:1,CO:1}),hide:['B','Hy','Hz'],glow:['O','Hx'],
     names:[{text:'<tspan font-style="italic">trans</tspan>-2-methylcyclohexanol',x:250}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>BH<sub>3</sub></b> (used as BH<sub>3</sub>·THF) has only six electrons around boron and an <b>empty p orbital</b>, so it is an electrophile. The π bond of <b>1-methylcyclohexene</b> is the nucleophile.</p><p>Boron approaches one face of the C=C. Here it comes from the <b>front</b>.</p>'},
    {t:'Push the arrows',b:'<p>Two arrows, <b>one step</b>:</p><p><b>Arrow 1:</b> the π bond attacks <b>boron</b>, at the <b>less substituted</b> carbon. <b>Arrow 2:</b> at the same time a B–H <b>hydrogen</b> moves to the <b>more substituted</b> carbon, the one with the CH<sub>3</sub>.</p>'},
    {t:'Four-center transition state',b:'<p>C, C, B and H form a four-membered ring in the transition state. Bonds break and form together, so there is <b>no carbocation</b> and <b>no rearrangement</b>.</p><p>The partial + charge sits on the <b>more substituted</b> carbon, which carries it best. Boron also prefers the less crowded carbon. Both point boron to the CH end.</p>'},
    {t:'Alkylborane',b:'<p>H and B added to the <b>same face</b> (both wedges): <b>syn addition</b>. The new H on a wedge pushes the CH<sub>3</sub> to a dash.</p><p class="note">The R–BH<sub>2</sub> still has two B–H bonds, so it can react with more alkenes: up to three per BH<sub>3</sub> for simple alkenes. A crowded alkene like this one usually stops at R<sub>2</sub>BH. Either way, every C–B becomes C–OH in step 2.</p>'},
    {t:'Oxidation: B becomes OH',b:'<p><b>H<sub>2</sub>O<sub>2</sub>, NaOH</b> swaps each C–B bond for a C–OH bond with <b>retention</b>: OH lands exactly where boron was (shown here as one step).</p><p><b><i>trans</i>-2-Methylcyclohexanol</b>: OH on the <b>less substituted</b> carbon (<b>anti-Markovnikov</b>), H and OH <b>syn</b>, so OH (wedge) is <i>trans</i> to CH<sub>3</sub> (dash). Boron could add to the back face just as well, so the product is <b>racemic</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:1,ts:true,label:'TS ‡'},{t:3,E:-.35,label:'alkylborane',below:true},{t:4,E:-1,label:'alcohol',below:true}],
    note:'',foot:'Hydroboration is one step; oxidation is separate.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>atom:Hx':'The π bond attacks boron, the atom with the empty orbital, not the hydrogen.',
       'bond:C1-C2>atom:Hy':'The π bond attacks boron, the atom with the empty orbital, not a hydrogen.',
       'bond:C1-C2>atom:Hz':'The π bond attacks boron, the atom with the empty orbital, not a hydrogen.',
       'bond:B-Hx>atom:C2':'The H goes to the more substituted carbon (the one with CH₃). Boron takes the less substituted one.',
       'bond:B-Hx>atom:B':'The B–H electrons move with the hydrogen to carbon; they don’t stay on boron.',
       'bond:B-Hy>*':'Use the B–H bond that points at the alkene carbon.',
       'bond:B-Hz>*':'Use the B–H bond that points at the alkene carbon.'}}}
};
})();
