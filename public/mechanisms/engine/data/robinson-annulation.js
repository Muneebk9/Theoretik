/* Robinson annulation: cyclohexanone + but-3-en-2-one (methyl vinyl ketone), NaOH (excess), heat -> fused bicyclic enone
   (the Ch 21 lesson's own example; product = 4,4a,5,6,7,8-hexahydronaphthalen-2(3H)-one)
   Chemistry notes
   - Part 1 is a Michael addition, part 2 an intramolecular aldol condensation, all with hydroxide in one pot.
     One hydroxide/water molecule (Ob, with its own H Hb) is the proton shuttle the whole way through:
     it takes Ha (step 1), gives it back to carbon (step 3), takes Hm (step 4), gives it to the alkoxide (step 6),
     takes Hv (step 7); at the end the old ketone O leaves as hydroxide, so the base is regenerated.
   - Step 1: HO− takes an α-H of cyclohexanone (drawn straight to the O-enolate, like the aldol page).
   - Step 2 (Michael): the enolate carbon adds to the β-carbon (CH2=) of the enone, from the front face of the planar enolate.
   - Step 3: water protonates the new enolate on carbon -> the 1,5-diketone (Michael product).
   - Step 4: HO− takes an H from the methyl group of the side-chain ketone. (Taking the CH2 α-H of that ketone would
     close a 4-membered ring, so only the methyl enolate leads on; drawn as the one that reacts.)
   - Step 5 (aldol): the methyl enolate carbon attacks the ring C=O -> new 6-membered ring, alkoxide at the ring fusion.
     The ring C=O is drawn turned up and back (out of the new ring's way) as the enolate comes in from the front; in the adduct the O sits on a hash pointing up
     between the two rings (steroid-style), the only open direction at a fusion carbon.
   - Step 6: water protonates the alkoxide -> β-hydroxy ketone (aldol product).
   - Steps 7-8: E1cB dehydration (heat): HO− makes the enolate, then the enolate pushes out HO− -> C=C conjugated with C=O.
   - Ring drawn flat (never a chair). Flat drawing, pitch 0. Model-only H's are computed per state from each carbon's
     neighbours; visible H's appear in the skeletal view only while they matter (skelHide). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, HM=0.62;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function cp(o){var r={};for(var k in o)r[k]=o[k].slice();return r;}
function sh(o,d){var r={};for(var k in o)r[k]=G.add(o[k],d);return r;}
/* the two out-of-plane directions on an sp3 atom with neighbours a, b: [front, back] */
function pair(at,a,b){var s=G.sp3Pair(at,a,b);return s[0][2]>=s[1][2]?s:[s[1],s[0]];}
/* in-plane sp2 H direction on an atom with neighbours a, b */
function sp2(at,a,b){return n(G.sc(G.add(n(G.sub(a,at)),n(G.sub(b,at))),-1));}
/* ring A (cyclohexanone), fixed: C1 = carbonyl C (becomes the sp2 ring-fusion C), C2 = α-carbon */
var RA={C6:[0,1,0],C1:[0.866,0.5,0],C2:[0.866,-0.5,0],C3:[0,-1,0],C4:[-0.866,-0.5,0],C5:[-0.866,0.5,0]};
var ringH={};
[['C3','C2','C4','h3'],['C4','C3','C5','h4'],['C5','C4','C6','h5'],['C6','C5','C1','h6']].forEach(function(t){
  var s=pair(RA[t[0]],RA[t[1]],RA[t[2]]);ringH[t[3]+'a']=G.add(RA[t[0]],G.sc(s[0],HM));ringH[t[3]+'b']=G.add(RA[t[0]],G.sc(s[1],HM));});
var O1k=P(RA.C1,30,1);                        /* ring ketone O, in the page */
var sC2=pair(RA.C2,RA.C1,RA.C3);
var Ha0=G.add(RA.C2,G.sc(sC2[0],1.0)), h2b0=G.add(RA.C2,G.sc(sC2[1],HM));
/* side chain: open-chain zigzag (Michael product) and the closed ring B (product) */
var OC={V1:[1.732,-1,0],V2:[2.598,-0.5,0],V3:[3.464,-1,0],Ov:[3.464,-2,0],V4:[4.330,-0.5,0]};
var RB={V1:[1.732,-1,0],V2:[2.598,-0.5,0],V3:[2.598,0.5,0],Ov:[3.464,1,0],V4:[1.732,1,0]};
/* methyl H's on V4 for a chain in the OC orientation: Hm in the page (up), Hv front, Hx back */
function methyl(c){var d=n(G.sub(c.V4,c.V3)),w=[-d[1],d[0],0],K=Math.sqrt(8)/3,o={};
  o.Hm=G.add(c.V4,G.sc(n(G.add(G.sc(d,1/3),G.sc(w,K))),1.0));
  o.Hv=G.add(c.V4,G.sc(n(G.add(G.sc(d,1/3),G.add(G.sc(w,-K/2),[0,0,K*0.866]))),HM));
  o.Hx=G.add(c.V4,G.sc(n(G.add(G.sc(d,1/3),G.add(G.sc(w,-K/2),[0,0,-K*0.866]))),HM));return o;}
/* sp2 =CH2 (V1) and =CH (V2) H's of the enone in its own plane */
function enoneH(c){var o={};o.hv1a=P(c.V1,150,HM);o.hv1b=P(c.V1,270,HM);o.hv2=P(c.V2,90,HM);
  ['hv1a','hv1b','hv2'].forEach(function(h){o[h][2]=c.V1[2];});return o;}
function water(O,degA,degB){return {Ob:O,Hb:P(O,degA,HL)};}
function st(){var p=Object.assign({},RA,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}

/* S0 reactants, S1 HO− at the α-H */
var M0=sh(OC,[1.5,0.75,0]);
var S0=st({O1:O1k,Ha:Ha0,h2b:h2b0},M0,methyl(M0),enoneH(M0),water([2.55,-1.95,0],300));
var Ob1=[2.2,-1.35,0.55];
var S1=st({O1:O1k,Ha:Ha0,h2b:h2b0},M0,methyl(M0),enoneH(M0),water(Ob1,300));
/* S2 enolate + water (parked above); the enone comes in over the front face of C2 */
var M2=sh(OC,[0.15,-0.05,0.95]), Ob2=[3.35,1.55,0];
var S2=st({O1:O1k,Ha:P(Ob2,250,HL),h2b:P(RA.C2,330,HM)},M2,methyl(M2),enoneH(M2),water(Ob2,20));
/* S3 Michael adduct enolate (V2=V3, Ov−); water above V2, Ha on its way down */
var h2bB=G.add(RA.C2,[0,0,-HM]);
var sV1=pair(OC.V1,RA.C2,OC.V2), V1H={hv1a:G.add(OC.V1,G.sc(sV1[0],HM)),hv1b:G.add(OC.V1,G.sc(sV1[1],HM))};
var sV2o=pair(OC.V2,OC.V1,OC.V3), HaV2o=G.add(OC.V2,G.sc(sV2o[0],1.0));
var Ob3=[2.85,1.75,0.5];
var S3=st({O1:O1k,Ha:G.add(Ob3,G.sc(n(G.sub(HaV2o,Ob3)),HL)),h2b:h2bB,hv2:P(OC.V2,90,HM)},OC,methyl(OC),V1H,water(Ob3,40));
/* S4 1,5-diketone; HO− above the methyl, at Hm */
var MeO=methyl(OC), Ob4=G.add(MeO.Hm,G.sc(n(G.sub(MeO.Hm,OC.V4)),1.05));
var S4=st({O1:O1k,Ha:HaV2o,h2b:h2bB,hv2:G.add(OC.V2,G.sc(sV2o[1],HM))},OC,MeO,V1H,water(Ob4,60));
/* S5 the chain has turned: methyl enolate (V3=V4, Ov−) over the front of C1; the ring C=O tilts back */
var C5={V1:OC.V1,V2:OC.V2,V3:[2.85,0.4,0.35],V4:[2.15,1.2,0.6]};
C5.Ov=G.add(C5.V3,sp2(C5.V3,C5.V2,C5.V4));
var nrm=n(G.cross(G.sub(C5.V2,C5.V3),G.sub(C5.Ov,C5.V3))), d34=n(G.sub(C5.V3,C5.V4)), q=n(G.cross(nrm,d34));
var e1=G.add(G.sc(d34,-0.5),G.sc(q,0.866)), e2=G.add(G.sc(d34,-0.5),G.sc(q,-0.866));
var Hv5=G.add(C5.V4,G.sc(e1[1]>e2[1]?e1:e2,HM)), Hx5=G.add(C5.V4,G.sc(e1[1]>e2[1]?e2:e1,HM));
var sV2c=pair(C5.V2,C5.V1,C5.V3), Ob5=[3.85,2.05,0];
var S5=st({O1:G.add(RA.C1,G.sc(n([0.3,0.8,-0.5]),1.2)),Ha:G.add(C5.V2,G.sc(sV2c[0],1.0)),h2b:h2bB,hv2:G.add(C5.V2,G.sc(sV2c[1],HM)),
  Hv:Hv5,Hx:Hx5,Hm:P(Ob5,215,HL)},C5,V1H,water(Ob5,320));
/* S6 aldol alkoxide: ring B closed, O on a hash at the fusion carbon; water above it */
var O1h=G.add(RA.C1,G.sc(n([0,0.7,-0.71]),1.2));
var sV2r=pair(RB.V2,RB.V1,RB.V3), sV4=pair(RB.V4,RB.C1||RA.C1,RB.V3);
var ringB={Ha:G.add(RB.V2,G.sc(sV2r[0],1.0)),hv2:G.add(RB.V2,G.sc(sV2r[1],HM)),h2b:h2bB};
var Hv6=G.add(RB.V4,G.sc(sV4[0],1.0)), Hx6=G.add(RB.V4,G.sc(sV4[1],HM));
var Ob6=[1.2,2.6,0];
var S6=st({O1:O1h,Hv:Hv6,Hx:Hx6,Hm:G.add(Ob6,G.sc(n(G.sub(O1h,Ob6)),HL))},RB,ringB,V1H,water(Ob6,20));
/* S7 β-hydroxy ketone; HO− above Hv */
var Hm7=G.add(O1h,G.sc(n([-0.62,0.72,-0.3]),HL)), Ob7=G.add(Hv6,G.sc(n([0.3,1,0.15]),1.05));
var S7=st({O1:O1h,Hv:Hv6,Hx:Hx6,Hm:Hm7},RB,ringB,V1H,water(Ob7,10));
/* S8 enolate (V3=V4, Ov−), V4 now sp2; water with Hv moves off */
var Ob8=[2.75,2.6,0], Hx8=P(RB.V4,90,HM);
var S8=st({O1:O1h,Hv:P(Ob8,235,HL),Hx:Hx8,Hm:Hm7},RB,ringB,V1H,water(Ob8,330));
/* S9 product enone + HO− (old ketone O) + water */
var O19=[0.2,2.5,0];
var S9=st({O1:O19,Hv:P(Ob8,235,HL),Hx:Hx8,Hm:P(O19,150,HL)},RB,ringB,V1H,water(Ob8,330));
/* V1 sp2 H's before the Michael step come from enoneH; after it V1H; ring B states reuse V1H (V1 does not move) */

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},C6:{el:'C',label:''},
  O1:{el:'O'},V1:{el:'C',label:''},V2:{el:'C',label:''},V3:{el:'C',label:''},V4:{el:'C',label:''},Ov:{el:'O'},
  Ob:{el:'O'},Hb:{el:'H'},Ha:{el:'H'},Hm:{el:'H'},Hv:{el:'H'},Hx:{el:'H',skel:false},h2b:{el:'H',skel:false},hv2:{el:'H',skel:false},
  hv1a:{el:'H',skel:false},hv1b:{el:'H',skel:false}};
Object.keys(ringH).forEach(function(h){atoms[h]={el:'H',skel:false};});
/* bond orders by state, S0..S9 */
var T={C1C2:[1,1,2,1,1,1,1,1,1,1],C1O1:[2,2,1,2,2,2,1,1,1,0],C2Ha:[1,1,0,0,0,0,0,0,0,0],HaOb:[0,0,1,1,0,0,0,0,0,0],
  V2Ha:[0,0,0,0,1,1,1,1,1,1],C2V1:[0,0,0,1,1,1,1,1,1,1],V1V2:[2,2,2,1,1,1,1,1,1,1],V2V3:[1,1,1,2,1,1,1,1,1,1],
  V3Ov:[2,2,2,1,2,1,2,2,1,2],V3V4:[1,1,1,1,1,2,1,1,2,1],V4Hm:[1,1,1,1,1,0,0,0,0,0],HmOb:[0,0,0,0,0,1,1,0,0,0],
  O1Hm:[0,0,0,0,0,0,0,1,1,1],C1V4:[0,0,0,0,0,0,1,1,1,2],V4Hv:[1,1,1,1,1,1,1,1,0,0],HvOb:[0,0,0,0,0,0,0,0,1,1]};
function bonds(i){
  return [['C1','C2',T.C1C2[i]],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
    ['C1','O1',T.C1O1[i],{stereo:1}],['C2','Ha',T.C2Ha[i],{stereo:1}],['Ha','Ob',T.HaOb[i]],['V2','Ha',T.V2Ha[i],{stereo:1}],
    ['C2','V1',T.C2V1[i]],['V1','V2',T.V1V2[i]],['V2','V3',T.V2V3[i]],['V3','Ov',T.V3Ov[i]],['V3','V4',T.V3V4[i]],
    ['V4','Hm',T.V4Hm[i],{stereo:1}],['Hm','Ob',T.HmOb[i]],['O1','Hm',T.O1Hm[i]],['C1','V4',T.C1V4[i]],
    ['V4','Hv',T.V4Hv[i],{stereo:1}],['Hv','Ob',T.HvOb[i]],['Ob','Hb',1],['V4','Hx',1],['C2','h2b',1],['V2','hv2',1],
    ['V1','hv1a',1],['V1','hv1b',1],
    ['C3','h3a',1],['C3','h3b',1],['C4','h4a',1],['C4','h4b',1],['C5','h5a',1],['C5','h5b',1],['C6','h6a',1],['C6','h6b',1]];}
var LP=[{O1:2,Ov:2,Ob:3},{O1:2,Ov:2,Ob:3},{O1:3,Ov:2,Ob:2},{O1:2,Ov:3,Ob:2},{O1:2,Ov:2,Ob:3},
        {O1:2,Ov:3,Ob:2},{O1:3,Ov:2,Ob:2},{O1:2,Ov:2,Ob:3},{O1:2,Ov:3,Ob:2},{O1:3,Ov:2,Ob:2}];
var CH=[[['Ob','-',-60]],[['Ob','-',-60]],[['O1','-']],[['Ov','-']],[['Ob','-']],[['Ov','-']],[['O1','-',180]],[['Ob','-']],[['Ov','-']],[['O1','-']]];
/* skeletal view: show an H only while it matters */
var SH=[['Hm','Hv'],['Hm','Hv'],['Hm','Hv'],['Hm','Hv'],['Hv'],['Hv','Ha'],['Hv','Ha'],['Ha'],['Ha'],['Ha']];
var POS=[S0,S1,S2,S3,S4,S5,S6,S7,S8,S9];
function S(i,o){var s={pos:POS[i],bonds:bonds(i),lp:LP[i],charges:CH[i],skelHide:SH[i]};for(var k in o)s[k]=o[k];return s;}
var L=150;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Robinson annulation',
    equation:'cyclohexanone + but-3-en-2-one &nbsp;<span class="cond">—NaOH (excess), heat→</span>&nbsp; fused bicyclic enone + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Robinson annulation mechanism</b>',
    aria:'Animated mechanism of the Robinson annulation: hydroxide makes the cyclohexanone enolate, which adds to the beta carbon of but-3-en-2-one (Michael addition); after proton transfers, the methyl ketone enolate attacks the ring carbonyl (intramolecular aldol) and E1cB dehydration gives the fused bicyclic enone'},
  view:{width:800,height:430,S:66,cx:285,cy:228,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    S(0,{names:[{text:'cyclohexanone',x:L},{text:'HO⁻ (base)',x:380},{text:'but-3-en-2-one',x:590}]}),
    S(1,{glow:['Ha'],names:[{text:'1. make the enolate',x:L}],
     arrows:[{from:'lp:Ob',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 1: hydroxide takes an α-H',ok:'Arrow 1 is right: the H next to the C=O is the acidic one.'},
             {from:'bond:C2-Ha',to:'bond:C1-C2',bend:1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right: the C–H electrons stay behind and make the C=C.'},
             {from:'bond:C1-O1',to:'atom:O1',bend:1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the enolate.'}]}),
    S(2,{polarity:[['V1','+']],glow:['C2','V1'],names:[{text:'2. Michael addition',x:L},{text:'H₂O',x:470}],
     arrows:[{from:'lp:O1',to:'bond:C1-O1',bend:1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes electrons toward carbon.'},
             {from:'bond:C1-C2',to:'atom:V1',bend:-1,h:.5,title:'Arrow 2: the enolate C=C attacks the β-carbon',ok:'Arrow 2 is right: the enolate adds to the β-carbon (1,4-addition).'},
             {from:'bond:V1-V2',to:'bond:V2-V3',bend:-1,h:.55,title:'Arrow 3: the enone C=C π moves over',ok:'Arrow 3 is right: it makes a new C=C to the carbonyl carbon.'},
             {from:'bond:Ov-V3',to:'atom:Ov',bend:1,h:.6,title:'Arrow 4: the C=O π electrons go onto oxygen',ok:'Arrow 4 is right: the − charge moves onto the side chain’s oxygen.'}]}),
    S(3,{glow:['Ha','V2'],names:[{text:'3. protonate the α-carbon',x:L+10}],
     arrows:[{from:'lp:Ov',to:'bond:Ov-V3',bend:-1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:V2-V3',to:'atom:Ha',bend:1,h:.5,title:'Arrow 2: the C=C electrons take a proton from water',ok:'Arrow 2 is right: the α-carbon is the base here.'},
             {from:'bond:Ha-Ob',to:'atom:Ob',bend:1,h:.55,title:'Arrow 3: the H–O electrons stay on oxygen',ok:'Arrow 3 is right: hydroxide is made again.'}]}),
    S(4,{glow:['Hm'],names:[{text:'Michael product (1,5-diketone)',x:L+30},{text:'4. a new enolate',x:600}],
     arrows:[{from:'lp:Ob',to:'atom:Hm',bend:1,h:.5,title:'Arrow 1: hydroxide takes a methyl H',ok:'Arrow 1 is right: this enolate can reach the ring C=O and close a six-membered ring.'},
             {from:'bond:Hm-V4',to:'bond:V3-V4',bend:-1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right.'},
             {from:'bond:Ov-V3',to:'atom:Ov',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the methyl enolate.'}]}),
    S(5,{polarity:[['C1','+']],glow:['V4','C1'],names:[{text:'5. intramolecular aldol',x:L+10}],
     arrows:[{from:'lp:Ov',to:'bond:Ov-V3',bend:-1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:V3-V4',to:'atom:C1',bend:-1,h:.4,title:'Arrow 2: the enolate C=C attacks the ring C=O carbon',ok:'Arrow 2 is right: the new C–C bond closes a six-membered ring.'},
             {from:'bond:C1-O1',to:'atom:O1',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: an alkoxide forms at the ring fusion.'}]}),
    S(6,{glow:['Hm','O1'],names:[{text:'new ring (alkoxide)',x:L},{text:'6. protonate the O⁻',x:600}],
     arrows:[{from:'lp:O1',to:'atom:Hm',bend:-1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Hm-Ob',to:'atom:Ob',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on oxygen',ok:'Arrow 2 is right: hydroxide is made again.'}]}),
    S(7,{glow:['Hv'],names:[{text:'aldol product (β-hydroxy ketone)',x:L+40},{text:'7. enolate again',x:620}],
     arrows:[{from:'lp:Ob',to:'atom:Hv',bend:1,h:.5,title:'Arrow 1: hydroxide takes the α-H between C=O and C–OH',ok:'Arrow 1 is right: heat drives the dehydration from here.'},
             {from:'bond:Hv-V4',to:'bond:V3-V4',bend:1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right.'},
             {from:'bond:Ov-V3',to:'atom:Ov',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the enolate.'}]}),
    S(8,{glow:['O1','C1'],names:[{text:'8. lose HO⁻ (E1cB)',x:L},{text:'H₂O',x:560}],
     arrows:[{from:'lp:Ov',to:'bond:Ov-V3',bend:-1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:V3-V4',to:'bond:C1-V4',bend:1,h:.5,title:'Arrow 2: the enolate C=C moves over to make the new C=C',ok:'Arrow 2 is right: the new C=C is conjugated with the C=O.'},
             {from:'bond:C1-O1',to:'atom:O1',bend:-1,h:.6,title:'Arrow 3: hydroxide leaves',ok:'Arrow 3 is right: HO⁻ is a poor leaving group, but it can leave from an enolate (E1cB).'}]}),
    S(9,{glow:['C1','V4'],names:[{text:'HO⁻ (back)',x:L-30},{text:'fused bicyclic enone',x:400},{text:'H₂O',x:560}]})
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b>, <b>but-3-en-2-one</b> (methyl vinyl ketone, the Michael acceptor) and <b>hydroxide</b>, the base, used in excess with heat.</p><p>Two reactions run in one pot: a <b>Michael addition</b>, then an <b>aldol condensation</b> that closes a new ring.</p>'},
    {t:'1. Make the enolate',b:'<p><b>Arrow 1:</b> hydroxide takes an α-H of cyclohexanone. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p>Only a little enolate forms at a time (water, pK<sub>a</sub> 15.7, is a stronger acid than the ketone, pK<sub>a</sub> about 19-20), but that is enough to keep the reaction going.</p>'},
    {t:'2. Michael addition',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the enolate C=C attacks the <b>β-carbon</b> of the enone. <b>Arrow 3:</b> the enone C=C π moves over. <b>Arrow 4:</b> the C=O π electrons go onto oxygen.</p><p>The β-carbon is δ+ because the C=O pulls electrons through the C=C.</p>'},
    {t:'3. Protonate',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the C=C electrons take a proton from water. <b>Arrow 3:</b> the H–O electrons stay on oxygen.</p><p>This finishes the Michael addition and gives back hydroxide.</p>'},
    {t:'4. A new enolate',b:'<p>The <b>Michael product</b> is a 1,5-diketone. <b>Arrow 1:</b> hydroxide takes an H from the <b>methyl</b> group. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p class="note">Every enolate forms reversibly. This one wins because its carbon can reach the ring C=O and close a <b>six-membered</b> ring; the other side would make a strained four-membered ring.</p>'},
    {t:'5. Intramolecular aldol',b:'<p>The chain turns so the enolate carbon sits over the ring C=O. <b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the enolate C=C attacks the ring carbonyl carbon. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p>The new C–C bond closes the <b>new six-membered ring</b>.</p>'},
    {t:'6. Protonate the alkoxide',b:'<p><b>Arrow 1:</b> the alkoxide takes a proton from water. <b>Arrow 2:</b> the H–O electrons stay on oxygen.</p><p>The O sits on the ring-fusion carbon, drawn on a hash pointing between the two rings.</p>'},
    {t:'7. Enolate again',b:'<p>The <b>aldol product</b> is a β-hydroxy ketone. <b>Arrow 1:</b> hydroxide takes the α-H between the C=O and the C–OH. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'8. Lose hydroxide (E1cB)',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the enolate C=C moves over to make the new C=C. <b>Arrow 3:</b> the C–O electrons leave with hydroxide.</p><p>Steps 7 and 8 are the <b>E1cB</b> dehydration that heat drives. HO<sup>−</sup> is a poor leaving group, but here an enolate pushes it out.</p>'},
    {t:'Product',b:'<p>The <b>fused bicyclic enone</b>: a new six-membered ring sharing an edge with the old one, with a C=C conjugated to its C=O (an α,β-unsaturated ketone).</p><p>Hydroxide comes back, so the base is not used up; one water is made.</p><p class="note">Robinson annulation = Michael addition + intramolecular aldol condensation. The new ring is built from the ketone’s α-carbon, its C=O carbon and all four carbons of the enone.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.3,ts:true},{t:2,E:.12},{t:2.5,E:.45,ts:true},{t:3,E:.05},
    {t:3.5,E:.22,ts:true},{t:4,E:-.15},{t:4.5,E:.15,ts:true},{t:5,E:.02},{t:5.5,E:.38,ts:true},{t:6,E:-.05},{t:6.5,E:.1,ts:true},{t:7,E:-.25},
    {t:7.5,E:.08,ts:true},{t:8,E:-.08},{t:8.5,E:.32,ts:true},{t:9,E:-.5,label:'product',below:true}],
    note:'',foot:'Ten states, eight steps. Every step is reversible except the last: losing water (E1cB) gives the conjugated enone and pulls the whole sequence forward.'},
  practice:{mistakes:{
    1:{'lp:Ob>atom:C1':'Hydroxide acts as a base here: take an α-H next to the C=O.',
       'lp:Ob>atom:V1':'Not yet: first make the enolate. Hydroxide takes cyclohexanone’s α-H.',
       'lp:Ob>atom:V3':'Not yet: first make the enolate. Hydroxide takes cyclohexanone’s α-H.',
       'bond:C2-Ha>atom:Ha':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:C1-O1>atom:C1':'The π electrons go onto oxygen.'},
    2:{'lp:O1>atom:V1':'Enolates react through carbon. Push from O to re-form C=O, and let the C=C attack.',
       'bond:C1-C2>atom:V3':'That is 1,2-addition to the C=O. A Michael addition goes to the β-carbon (1,4-addition).',
       'bond:C1-C2>atom:V2':'The α-carbon isn’t the electrophile. Attack the β-carbon, the far end of the C=C.',
       'bond:V1-V2>atom:V1':'The C=C π electrons move toward the carbonyl carbon, making a new C=C.',
       'bond:Ov-V3>atom:V3':'The C=O π electrons go onto oxygen.'},
    3:{'lp:Ov>atom:Ha':'Protonating O gives the enol, which tautomerizes to the same ketone. Here the α-carbon takes the proton directly.',
       'bond:V2-V3>atom:Ob':'The C=C takes the H, not the oxygen.',
       'bond:Ha-Ob>atom:Ha':'The H–O electrons stay on oxygen.'},
    4:{'lp:Ob>atom:C1':'Hydroxide is a base here: take an H from the methyl group.',
       'lp:Ob>atom:V3':'Hydroxide is a base here: take an H from the methyl group.',
       'bond:Hm-V4>atom:Hm':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:Ov-V3>atom:V3':'The C=O π electrons go onto oxygen.'},
    5:{'lp:Ov>atom:C1':'Enolates react through carbon. Push from O to re-form C=O, and let the C=C attack.',
       'bond:V3-V4>atom:O1':'The enolate carbon attacks the carbonyl carbon, not its oxygen.',
       'bond:C1-O1>atom:C1':'The C=O π electrons go onto oxygen.'},
    6:{'lp:O1>atom:Ob':'The alkoxide takes the H, not the oxygen.',
       'bond:Hm-Ob>atom:Hm':'The H–O electrons stay on oxygen.'},
    7:{'lp:Ob>atom:O1':'Taking the OH proton gets you nowhere. Take the α-H between the C=O and the C–OH.',
       'lp:Ob>atom:Hm':'Taking the OH proton gets you nowhere. Take the α-H between the C=O and the C–OH.',
       'bond:Hv-V4>atom:Hv':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:Ov-V3>atom:V3':'The C=O π electrons go onto oxygen.'},
    8:{'bond:V3-V4>atom:C1':'The C=C electrons don’t attack C1 again; they move over to make the new C=C (C1=C).',
       'bond:C1-O1>atom:C1':'The C–O electrons leave with oxygen as hydroxide.',
       'lp:O1>bond:C1-O1':'Hydroxide leaves here; it doesn’t push in. Start from the enolate O⁻.'}}}
};
})();
