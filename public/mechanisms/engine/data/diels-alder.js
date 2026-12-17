/* Diels–Alder: buta-1,3-diene (s-cis) + methyl acrylate, heat -> methyl cyclohex-3-ene-1-carboxylate
   Added Dec 17 (source check: Ch 16 section 03 teaches it, no player yet). Lesson example: butadiene + methyl acrylate.
   Chemistry notes
   - One concerted step through a cyclic, six-membered transition state: three arrows in a circle. The dienophile π bond
     bonds to diene C1, the C1=C2 π bond becomes the new C2=C3 π bond, and the C3=C4 π bond bonds C4 to the dienophile.
   - Result: 2 new σ bonds + 1 new π bond (C2=C3). The diene must be s-cis. The ester (EWG) speeds it up.
   - C1 of the product (ester carbon) is a stereocenter, formed as a racemic mixture: drawn plain.
   Drawn flat in the page, like the lesson: the four diene carbons are already four corners of the product hexagon
   (center (0.6, 0)); the dienophile slides in to fill the other two. (In 3D the two partners stack face to face.) */
(function(){
var G=TheoretikMechanism.Geo, T=Math.PI/180;
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
function at(o,deg,len){return G.add(o,d(deg,len));}
var Da=[0.6,1.0,0], Db=[-0.266,0.5,0], Dc=[-0.266,-0.5,0], Dd=[0.6,-1.0,0];
function dienophile(dx){var Ea=[1.466+dx,0.5,0], Eb=[1.466+dx,-0.5,0], Cc=at(Ea,30,1), Oc=at(Cc,90,1), Ox=at(Cc,330,1), Cm=at(Ox,30,1);
  return {Ea:Ea,Eb:Eb,Cc:Cc,Oc:Oc,Ox:Ox,Cm:Cm};}
function st(dx,prod){var p=dienophile(dx);p.Da=Da;p.Db=Db;p.Dc=Dc;p.Dd=Dd;
  p.hb=at(Db,150,.62); p.hc=at(Dc,210,.62);
  if(!prod){p.ha1=at(Da,90,.62);p.ha2=at(Da,-30,.62);p.hd1=at(Dd,270,.62);p.hd2=at(Dd,30,.62);
    p.he=at(p.Ea,150,.62);p.hf1=at(p.Eb,210,.62);p.hf2=at(p.Eb,330,.62);}
  else{var q=G.sp3Pair(Da,Db,p.Ea);p.ha1=G.add(Da,G.sc(q[0],.62));p.ha2=G.add(Da,G.sc(q[1],.62));
    q=G.sp3Pair(Dd,Dc,p.Eb);p.hd1=G.add(Dd,G.sc(q[0],.62));p.hd2=G.add(Dd,G.sc(q[1],.62));
    q=G.sp3Pair(p.Eb,p.Ea,Dd);p.hf1=G.add(p.Eb,G.sc(q[0],.62));p.hf2=G.add(p.Eb,G.sc(q[1],.62));
    p.he=G.add(p.Ea,G.sc(G.norm([-0.25,0.15,-1]),.62));}
  G.tetra(p.Ox,p.Cm,.62,0.4).forEach(function(h,i){p['hm'+i]=h;});
  return p;}
var S0=st(1.3,false), S1=st(0.55,false), S2=st(0.32,false), S3=st(0,true);
/* the TS is between the two: average and keep sp2 H's half way */
(function(){var P=st(0,true);for(var k in S2){if(P[k])S2[k]=G.lerp(S2[k],P[k],0.45);}})();

var atoms={Da:{el:'C',label:''},Db:{el:'C',label:''},Dc:{el:'C',label:''},Dd:{el:'C',label:''},Ea:{el:'C',label:''},Eb:{el:'C',label:''},
  Cc:{el:'C',label:''},Oc:{el:'O'},Ox:{el:'O'},Cm:{el:'C',label:''}};
['ha1','ha2','hb','hc','hd1','hd2','he','hf1','hf2','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {ab, bc, cd, ee, aE, dE} */
  return [['Da','Db',o.ab],['Db','Dc',o.bc],['Dc','Dd',o.cd],['Ea','Eb',o.ee],['Da','Ea',o.aE],['Dd','Eb',o.dE],
    ['Cc','Ea',1],['Cc','Oc',2],['Cc','Ox',1],['Cm','Ox',1],
    ['Da','ha1',1],['Da','ha2',1],['Db','hb',1],['Dc','hc',1],['Dd','hd1',1],['Dd','hd2',1],['Ea','he',1],['Eb','hf1',1],['Eb','hf2',1],
    ['Cm','hm0',1],['Cm','hm1',1],['Cm','hm2',1]];}
var B0={ab:2,bc:1,cd:2,ee:2,aE:0,dE:0}, BT={ab:1.5,bc:1.5,cd:1.5,ee:1.5,aE:.5,dE:.5}, B3={ab:1,bc:2,cd:1,ee:1,aE:1,dE:1};
var LP={Oc:2,Ox:2};
var NUM=[{at:'Da',dx:-4,dy:-24,text:'1'},{at:'Db',dx:-24,dy:-8,text:'2'},{at:'Dc',dx:-24,dy:8,text:'3'},{at:'Dd',dx:-4,dy:24,text:'4'}];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 16',title:'The Diels–Alder reaction',
    equation:'buta-1,3-diene + methyl acrylate &nbsp;<span class="cond">—heat→</span>&nbsp; methyl cyclohex-3-ene-1-carboxylate',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 16 Conjugated Systems &nbsp;›&nbsp; <b>Diels–Alder mechanism</b>',
    aria:'Animated Diels–Alder mechanism: s-cis butadiene and methyl acrylate react in one concerted step, three arrows moving in a circle, to give a cyclohexene ring'},
  view:{width:800,height:420,S:88,cx:300,cy:215,nameY:402,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:LP,tags:NUM,names:[{text:'buta-1,3-diene (s-cis)',x:230},{text:'methyl acrylate (dienophile)',x:520}]},
    {pos:S1,bonds:bonds(B0),lp:LP,tags:NUM,glow:['Da','Dd','Ea','Eb'],names:[{text:'three arrows, one step',x:330}],
     arrows:[{from:'bond:Ea-Eb',to:'atom:Da',bend:1,h:.45,title:'Arrow 1: the dienophile π bond bonds to diene C1',ok:'Right: that makes the first new σ bond.'},
             {from:'bond:Da-Db',to:'bond:Db-Dc',bend:-1,h:.45,title:'Arrow 2: the C1=C2 π electrons move to C2–C3',ok:'Right: that is the new π bond, in the middle of the old diene.'},
             {from:'bond:Dc-Dd',to:'atom:Eb',bend:1,h:.45,title:'Arrow 3: the C3=C4 π electrons bond C4 to the dienophile',ok:'Right: the second new σ bond closes the ring.'}]},
    {pos:S2,bonds:bonds(BT),lp:LP,bracket:true,glow:['Da','Dd','Ea','Eb'],names:[{text:'cyclic transition state (not isolable)',x:330}]},
    {pos:S3,bonds:bonds(B3),lp:LP,glow:['Db','Dc','Da','Dd','Ea','Eb'],names:[{text:'methyl cyclohex-3-ene-1-carboxylate',x:330}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>A conjugated <b>diene</b> in its <b>s-cis</b> shape (both C=C on the same side of the C2–C3 single bond) and a <b>dienophile</b>, an alkene.</p><p>The ester is an electron-withdrawing group: it makes the dienophile more reactive.</p>'},
    {t:'Three arrows',b:'<p>All in one step, in a circle: <b>Arrow 1:</b> the dienophile’s π bond bonds to C1. <b>Arrow 2:</b> the C1=C2 π bond shifts to C2–C3. <b>Arrow 3:</b> the C3=C4 π bond bonds C4 to the dienophile’s other carbon.</p><p class="note">You could run the circle the other way; the result is the same. Electrons just flow around the ring.</p>'},
    {t:'Transition state',b:'<p>All six atoms in one ring at once: a <b>cyclic, concerted</b> transition state, with no intermediate.</p><p class="note">In 3D the dienophile sits on top of the diene, face to face. That is why the dienophile keeps its cis/trans geometry, and why the ester prefers to tuck under the diene (<b>endo</b>).</p>'},
    {t:'Product',b:'<p>A <b>cyclohexene</b>: two new σ bonds (C1 and C4 to the dienophile) and one new π bond (C2=C3).</p><p class="note">The ester carbon is a new stereocenter; both enantiomers form equally (racemic).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.85,ts:true,label:'TS ‡'},{t:3,E:-.45,label:'product',below:true}],note:'one step, no intermediate'},
  practice:{mistakes:{
    1:{'bond:Ea-Eb>atom:Db':'The dienophile bonds to the END of the diene (C1), not C2.',
       'bond:Da-Db>atom:Ea':'Close, but that π bond doesn’t bond to the dienophile: it shifts to C2–C3. Use the dienophile’s π bond for C1.',
       'bond:Db-Dc>*':'C2–C3 is a single bond: no π electrons there to push. It is where the new π bond forms.',
       'lp:Oc>*':'The carbonyl lone pairs aren’t involved: only π bonds move in a Diels–Alder.'}}}
};
})();
