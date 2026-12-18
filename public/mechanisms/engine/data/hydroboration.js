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
     BH3 can add to either face, so the product is racemic.
   - Oxidation, all arrows (Dec 17, MONEY asked for skipped steps to be filled in): HOO− adds to boron's empty p
     orbital (borate, B−) -> the C–B bond migrates to O as HO− leaves (1,2-shift, retention) -> that HO− adds to B ->
     the alkoxide leaves -> water protonates it. Shown on R–BH2 (the B–H bonds are oxidized the same way; not drawn).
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

/* --- oxidation (H2O2, NaOH) --- */
function at(o,d,len){return G.add(o,G.sc(G.norm(d),len));}
function v(deg,z){var r=deg*Math.PI/180;return [Math.cos(r),Math.sin(r),z||0];}
var O_=0.95, OH_=0.7;
/* S4: HOO− comes in toward boron's empty p orbital */
var O4=at(BP,v(5,-.2),1.6), Oq4=at(O4,v(-45),1.0), Hq4=at(Oq4,v(10),OH_);
/* S5: borate (B− tetrahedral): O on B, O–O pointing down-right */
var Hy5=at(BP,v(130,.3),BH), Hz5=at(BP,v(55,.7),BH), O5=at(BP,v(-5,-.3),1.0), Oq5=at(O5,v(-55),1.0), Hq5=at(Oq5,v(10),OH_);
/* S6: O now sits between C2 and B (where B was: retention); HO− has left */
var B6=at(OP,v(25,.25),1.0), Hy6=at(B6,v(110,.3),BH), Hz6=at(B6,v(45,.6),BH), Oq6=at(B6,v(-40),1.7), Hq6=at(Oq6,v(10),OH_);
/* S7: B− again (HO− on boron) */
var Oq7=at(B6,v(-35,-.3),1.0), Hq7=at(Oq7,v(15),OH_);
/* S8: the borate drifts off; alkoxide on C2; water comes in from the upper left */
var B8=at(OP,v(5,.25),1.95), Hy8=at(B8,v(100,.3),BH), Hz8=at(B8,v(35,.6),BH), Oq8=at(B8,v(-40),1.0), Hq8=at(Oq8,v(10),OH_);
var Ow8=at(OP,v(178),1.75), Ho8=at(Ow8,v(5),OH_*1.15), Hw8=at(Ow8,v(125),OH_);
/* S9: alcohol (H from water) + HO− + H2B–OH */
var Ow9=at(OP,v(185),2.2), Hw9=at(Ow9,v(125),OH_);
function ox(o){return state(Object.assign({Me:MeP,H2:H2P,Hx:HxP},o));}
var BOR={B:BP,Hy:tP[0],Hz:tP[1]}, WPARK={Ow:Ow8,Ho:Ho8,Hw:Hw8};
var S4o=ox(Object.assign({},BOR,{O:O4,Oq:Oq4,Hq:Hq4},WPARK));
var S5o=ox(Object.assign({},WPARK,{B:BP,Hy:Hy5,Hz:Hz5,O:O5,Oq:Oq5,Hq:Hq5}));
var S6o=ox(Object.assign({},WPARK,{B:B6,Hy:Hy6,Hz:Hz6,O:OP,Oq:Oq6,Hq:Hq6}));
var S7o=ox(Object.assign({},WPARK,{B:B6,Hy:Hy6,Hz:Hz6,O:OP,Oq:Oq7,Hq:Hq7}));
var S8o=ox({B:B8,Hy:Hy8,Hz:Hz8,O:OP,Oq:Oq8,Hq:Hq8,Ow:Ow8,Ho:Ho8,Hw:Hw8});
var S9o=ox({B:B8,Hy:Hy8,Hz:Hz8,O:OP,Ho:HoP,Oq:Oq8,Hq:Hq8,Ow:Ow9,Hw:Hw9});
[S0,S1,S2,S3].forEach(function(p){p.O=O4;p.Oq=Oq4;p.Hq=Hq4;Object.assign(p,WPARK);});   /* hidden until step 2 */

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},
  B:{el:'B'},Hx:{el:'H'},Hy:{el:'H'},Hz:{el:'H'},O:{el:'O'},Ho:{el:'H'},Oq:{el:'O'},Hq:{el:'H'},Ow:{el:'O'},Hw:{el:'H'},
  H2:{el:'H',skel:false},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r=3;r<=6;r++)atoms['C'+r]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, CB, BH, CH, CO, OB, OOq, BOq, OHo, OwHo} */
  var bl=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
          ['C1','Me',1,{stereo:1}],['C1','Hx',o.CH,{stereo:1}],['C2','B',o.CB,{stereo:1}],['B','Hx',o.BH],['B','Hy',1],['B','Hz',1],
          ['C2','O',o.CO,{stereo:1}],['Ho','O',o.OHo||0],['B','O',o.OB||0],['O','Oq',o.OOq||0],['B','Oq',o.BOq||0],['Hq','Oq',1],['Ho','Ow',o.OwHo||0],['Hw','Ow',1],['C2','H2',1],['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var j3=2;j3<6;j3++){bl.push(['C'+(j3+1),'h'+j3+'a',1]);bl.push(['C'+(j3+1),'h'+j3+'b',1]);}
  return bl;}
var pB=G.norm(G.cross(G.sub(Hx0,B0),G.sub(t0[0],B0)));
var orbB={type:'p',at:'B',axis:pB,label:'empty p orbital',len:52,labelDeg:0,ldx:44,ldy:4}, orbB1={type:'p',at:'B',axis:pB,label:'',len:52};
var nAlk={text:'1-methylcyclohexene',x:240}, nBH3={text:'BH<tspan font-size="70%" dy="3">3</tspan>',x:560};
var HIDE_O=['O','Ho','Oq','Hq','Ow','Hw'], HIDE_W=['Ow','Ho','Hw'];
var BA={CC:1,CB:1,BH:0,CH:1,CO:0};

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
    {pos:S4o,bonds:bonds(BA),hide:HIDE_W,lp:{O:3,Oq:2},charges:[['O','-']],orbitals:[orbB1],glow:['B','O'],names:[{text:'2. HOO<tspan font-size="70%" dy="-6">−</tspan><tspan dy="6"> adds to boron</tspan>',x:250}],
     arrows:[{from:'lp:O',to:'atom:B',bend:1,h:.5,title:'Arrow 1: the HOO⁻ oxygen attacks boron’s empty orbital',ok:'Arrow 1 is right: boron has an empty p orbital, and HOO⁻ fills it.'}]},
    {pos:S5o,bonds:bonds(Object.assign({},BA,{OB:1,OOq:1})),hide:HIDE_W,lp:{O:2,Oq:2},charges:[['B','-']],glow:['C2','O'],names:[{text:'3. the carbon moves from B to O',x:250}],
     arrows:[{from:'bond:B-C2',to:'atom:O',bend:1,h:.5,title:'Arrow 1: the C–B bond moves over to O',ok:'Arrow 1 is right: the carbon shifts from boron to the oxygen, keeping its wedge (retention).'},
             {from:'bond:O-Oq',to:'atom:Oq',bend:1,h:.5,title:'Arrow 2: the weak O–O bond breaks and HO⁻ leaves',ok:'Arrow 2 is right: hydroxide leaves, so the O on carbon stays neutral.'}]},
    {pos:S6o,bonds:bonds(Object.assign({},BA,{CB:0,CO:1,OB:1})),hide:HIDE_W,lp:{O:2,Oq:3},charges:[['Oq','-']],glow:['O','Oq'],names:[{text:'4. hydroxide adds to boron',x:250}],
     arrows:[{from:'lp:Oq',to:'atom:B',bend:-1,h:.5,title:'Arrow 1: hydroxide attacks boron',ok:'Arrow 1 is right: boron is still electron-poor (six electrons) and takes the hydroxide.'}]},
    {pos:S7o,bonds:bonds(Object.assign({},BA,{CB:0,CO:1,OB:1,BOq:1})),hide:HIDE_W,lp:{O:2,Oq:2},charges:[['B','-']],glow:['O','B'],names:[{text:'5. the alkoxide leaves',x:250}],
     arrows:[{from:'bond:B-O',to:'atom:O',bend:-1,h:.5,title:'Arrow 1: the B–O bond breaks; the electrons stay on the carbon’s O',ok:'Arrow 1 is right: the alkoxide leaves boron.'}]},
    {pos:S8o,bonds:bonds(Object.assign({},BA,{CB:0,CO:1,BOq:1,OwHo:1})),lp:{O:3,Oq:2,Ow:2},charges:[['O','-']],glow:['O','Ho'],names:[{text:'6. water protonates the O',x:250}],
     arrows:[{from:'lp:O',to:'atom:Ho',bend:-1,h:.5,title:'Arrow 1: the O⁻ takes an H from water',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Ho-Ow',to:'atom:Ow',bend:-1,h:.5,title:'Arrow 2: the O–H electrons stay on water’s O',ok:'Arrow 2 is right: that gives back hydroxide.'}]},
    {pos:S9o,bonds:bonds(Object.assign({},BA,{CB:0,CO:1,BOq:1,OHo:1})),lp:{O:2,Oq:2,Ow:3},charges:[['Ow','-']],glow:['O','Ho','Hx'],
     names:[{text:'<tspan font-style="italic">trans</tspan>-2-methylcyclohexanol',x:250}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>BH<sub>3</sub></b> (used as BH<sub>3</sub>·THF) has only six electrons around boron and an <b>empty p orbital</b>, so it is an electrophile. The π bond of <b>1-methylcyclohexene</b> is the nucleophile.</p><p>Boron approaches one face of the C=C. Here it comes from the <b>front</b>.</p>'},
    {t:'Push the arrows',b:'<p>Two arrows, <b>one step</b>:</p><p><b>Arrow 1:</b> the π bond attacks <b>boron</b>, at the <b>less substituted</b> carbon. <b>Arrow 2:</b> at the same time a B–H <b>hydrogen</b> moves to the <b>more substituted</b> carbon, the one with the CH<sub>3</sub>.</p>'},
    {t:'Four-center transition state',b:'<p>C, C, B and H form a four-membered ring in the transition state. Bonds break and form together, so there is <b>no carbocation</b> and <b>no rearrangement</b>.</p><p>The partial + charge sits on the <b>more substituted</b> carbon, which carries it best. Boron also prefers the less crowded carbon. Both point boron to the CH end.</p>'},
    {t:'Alkylborane',b:'<p>H and B added to the <b>same face</b> (both wedges): <b>syn addition</b>. The new H on a wedge pushes the CH<sub>3</sub> to a dash.</p><p class="note">The R–BH<sub>2</sub> still has two B–H bonds, so it can react with more alkenes: up to three per BH<sub>3</sub> for simple alkenes. A crowded alkene like this one usually stops at R<sub>2</sub>BH. Either way, every C–B becomes C–OH in step 2.</p>'},
    {t:'2. HOO⁻ adds to boron',b:'<p>Step 2 of the recipe: <b>H<sub>2</sub>O<sub>2</sub>, NaOH</b>. Hydroxide removes an H from H<sub>2</sub>O<sub>2</sub>, giving <b>HOO<sup>−</sup></b>.</p><p><b>Arrow 1:</b> its O<sup>−</sup> attacks boron, which still has an <b>empty p orbital</b>.</p>'},
    {t:'3. Alkyl shift',b:'<p>Boron now has four bonds and a − charge. <b>Arrow 1:</b> the C–B bond moves over to the oxygen. <b>Arrow 2:</b> the weak O–O bond breaks and HO<sup>−</sup> leaves.</p><p>The carbon keeps its wedge as it moves: <b>retention</b>. That is why OH ends up exactly where boron was.</p>'},
    {t:'4. Hydroxide adds to boron',b:'<p>Now O sits between C and B (a borate ester). <b>Arrow 1:</b> the HO<sup>−</sup> that just left attacks boron again.</p>'},
    {t:'5. The alkoxide leaves',b:'<p><b>Arrow 1:</b> the B–O bond breaks, and the electrons stay on the oxygen attached to the ring. Out comes an alkoxide, RO<sup>−</sup>.</p>'},
    {t:'6. Protonate',b:'<p><b>Arrow 1:</b> the alkoxide takes an H from water. <b>Arrow 2:</b> the O–H electrons stay on water’s O, giving back HO<sup>−</sup>.</p>'},
    {t:'Products',b:'<p><b><i>trans</i>-2-Methylcyclohexanol</b>: OH on the <b>less substituted</b> carbon (<b>anti-Markovnikov</b>), H and OH <b>syn</b>, so OH (wedge) is <i>trans</i> to CH<sub>3</sub> (dash). Boron could add to the back face just as well, so the product is <b>racemic</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:1,ts:true,label:'TS ‡'},{t:3,E:-.35,label:'alkylborane',below:true},{t:4,E:-.35},{t:4.5,E:-.15,ts:true},{t:5,E:-.5},{t:5.5,E:.05,ts:true},{t:6,E:-.95},{t:6.5,E:-.8,ts:true},{t:7,E:-.9},{t:7.5,E:-.7,ts:true},{t:8,E:-.85},{t:8.5,E:-.75,ts:true},{t:9,E:-1.1,label:'alcohol',below:true}],
    note:'',foot:'Hydroboration is one step; the oxidation (step 2) is downhill all the way.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>atom:Hx':'The π bond attacks boron, the atom with the empty orbital, not the hydrogen.',
       'bond:C1-C2>atom:Hy':'The π bond attacks boron, the atom with the empty orbital, not a hydrogen.',
       'bond:C1-C2>atom:Hz':'The π bond attacks boron, the atom with the empty orbital, not a hydrogen.',
       'bond:B-Hx>atom:C2':'The H goes to the more substituted carbon (the one with CH₃). Boron takes the less substituted one.',
       'bond:B-Hx>atom:B':'The B–H electrons move with the hydrogen to carbon; they don’t stay on boron.',
       'bond:B-Hy>*':'Use the B–H bond that points at the alkene carbon.',
       'bond:B-Hz>*':'Use the B–H bond that points at the alkene carbon.'},
    4:{'lp:O>atom:C2':'Boron is the electrophile here: attack its empty orbital.','lp:Oq>atom:B':'Use the negative O at the end of HOO⁻.'},
    5:{'bond:B-C2>atom:Oq':'The carbon moves to the O bonded to boron.','bond:O-Oq>atom:O':'HO⁻ leaves with the O–O electrons.'},
    7:{'bond:B-Oq>atom:Oq':'The ring’s O leaves, not the OH just added.','bond:C2-O>atom:O':'The C–O bond stays. The B–O bond breaks.'}}}
};
})();
