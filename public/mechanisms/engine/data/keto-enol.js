/* Keto–enol tautomerization under acid: prop-1-en-2-ol (the enol from hydrating propyne) -> propanone (acetone)
   Chemistry notes
   - Step 1: the C=C π bond takes a proton from H3O+ at the CH2 end, helped by a lone pair on the OH oxygen
     (three arrows: O lone pair -> new C=O π, C=C π -> H, H–O -> O of water). The cation is really a protonated
     ketone (oxocarbenium): every atom has an octet, which is why the H goes to the CH2 end.
   - Step 2: water removes the H from the positive O, giving the ketone and H3O+ back (acid is a catalyst).
   - Net: one H moved from O to C and the double bond moved from C=C to C=O. Keto form is far more stable.
   - Flat drawing in the page (pitch 0); the new C–H comes from the front (wedge). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
function n(v){return G.norm(v);}
var C2=[0,0,0], Cm=[-0.87,-0.5,0], O=[0,1,0], dirH=n([0.87,0.5,0]), Ho0=G.add(O,G.sc(dirH,HL));
var C1e=[0.78,-0.45,0], C1k=[0.87,-0.5,0];
var dP=n([0.55,-0.2,0.8]);
function methyl(s){G.tetra(C2,Cm,.62,0.5).forEach(function(q,i){s['m'+i]=q;});return s;}
/* water / hydronium H's: pick the rotation that keeps the H labels apart and clear of the other atoms (2D, pitch 0) */
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
function water(Ow,parent,s,ph){var best=null,bs=-1e9,others=[s.C1,s.C2,s.Cm,s.O,s.Ho,s.Hp].filter(function(x){return x&&x!==parent;});
  for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),m=Math.min(d2(hs[0],hs[1]),d2(hs[0],parent),d2(hs[1],parent),d2(hs[0],Ow)*1.4,d2(hs[1],Ow)*1.4);
    others.forEach(function(q){m=Math.min(m,d2(hs[0],q),d2(hs[1],q));});
    var top=Math.max(hs[0][1],hs[1][1]),bot=Math.min(hs[0][1],hs[1][1]);if(top>2.3)m-=(top-2.3)*3;if(bot<-1.3)m-=(-1.3-bot)*3;
    if(m>bs){bs=m;best=hs;}}
  s.Ow=Ow;s.Hw1=best[0];s.Hw2=best[1];return s;}
function enolH(s){s.h1=G.add(s.C1,[0,-.62,0]);s.h2=G.add(s.C1,G.sc(n([0.87,0.5,0]),.62));return s;}
function st(o){var s={C2:C2,Cm:Cm,O:O,Ho:Ho0};for(var k in o)s[k]=o[k];return methyl(s);}
/* s0, s1: enol + H3O+ in front of the CH2 carbon */
function s01(d){var Hp=G.add(C1e,G.sc(dP,d)),s=enolH(st({C1:C1e,Hp:Hp}));return water(G.add(Hp,G.sc(dP,.85)),Hp,s,0.9);}
var S0=s01(1.8), S1=s01(1.3);
/* s2: protonated ketone; C1 now sp3 with the new H on the wedge */
var Hp2=G.add(C1k,G.sc(dP,.75)), q=G.sp3Pair(C1k,C2,Hp2);
var ket={C1:C1k,Hp:Hp2,h1:G.add(C1k,G.sc(q[0],.62)),h2:G.add(C1k,G.sc(q[1],.62))};
var Ow2=G.add(Hp2,G.sc(n([0.6,-0.2,0.2]),1.6));
var S2=water(Ow2,Hp2,st(ket),0.9);
/* s3: that water moves up to the O–H; s4: it has taken the H */
var Ow3=G.add(Ho0,G.sc(dirH,1.25)), Ow4=G.add(Ho0,G.sc(dirH,0.95));
var S3=water(Ow3,Ho0,st(ket),0.4);
var Ho4=G.add(Ow4,G.sc(dirH,-HL));
var S4=water(Ow4,Ho4,st(Object.assign({},ket,{Ho:Ho4})),0.4);

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Cm:{el:'C',label:''},O:{el:'O'},Ho:{el:'H'},Hp:{el:'H'},
  Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},h1:{el:'H',skel:false},h2:{el:'H',skel:false},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
function bonds(o){ /* o: {CC, CO, OHo, OwHo, CHp, OwHp} */
  return [['C1','C2',o.CC],['C2','Cm',1],['C2','O',o.CO],['Ho','O',o.OHo],['Ho','Ow',o.OwHo],['C1','Hp',o.CHp,{stereo:1}],['Hp','Ow',o.OwHp],
    ['Hw1','Ow',1],['Hw2','Ow',1],['C1','h1',1],['C1','h2',1],['Cm','m0',1],['Cm','m1',1],['Cm','m2',1]];}
var h3o='H<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">O</tspan><tspan font-size="70%" dy="-6">+</tspan>';
var h2o='H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O</tspan>';

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 9',title:'Keto–enol tautomerization (acid)',
    equation:'prop-1-en-2-ol (enol) &nbsp;<span class="cond">—H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; propanone (acetone)',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 9 Alkynes &nbsp;›&nbsp; <b>Keto–enol tautomerization mechanism</b>',aria:'Animated mechanism of acid-catalyzed keto-enol tautomerization of prop-1-en-2-ol to acetone'},
  view:{width:800,height:420,S:90,cx:330,cy:235,nameY:404,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CC:2,CO:1,OHo:1,OwHo:0,CHp:0,OwHp:1}),lp:{O:2,Ow:1},charges:[['Ow','+']],names:[{text:'enol',x:300},{text:h3o,x:560}]},
    {pos:S1,bonds:bonds({CC:2,CO:1,OHo:1,OwHo:0,CHp:0,OwHp:1}),lp:{O:2,Ow:1},charges:[['Ow','+']],glow:['Hp'],names:[{text:'enol + '+h3o,x:360}],
     arrows:[{from:'lp:O',to:'bond:C2-O',bend:-1,h:.8,title:'Arrow 1: an O lone pair moves in to make C=O',ok:'Arrow 1 is right: the OH lone pair pushes in and becomes the new C=O π bond.'},
             {from:'bond:C1-C2',to:'atom:Hp',bend:1,h:.5,title:'Arrow 2: the C=C π bond takes the proton at the CH₂ end',ok:'Arrow 2 is right: the π electrons bond to the H at the CH₂ carbon.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 3: the H–O electrons stay on water’s oxygen',ok:'Arrow 3 is right: the H–O electrons go back to oxygen, leaving water.'}]},
    {pos:S2,bonds:bonds({CC:1,CO:2,OHo:1,OwHo:0,CHp:1,OwHp:0}),lp:{O:1,Ow:2},charges:[['O','+']],glow:['O','C2'],names:[{text:'protonated ketone',x:300},{text:h2o,x:560}]},
    {pos:S3,bonds:bonds({CC:1,CO:2,OHo:1,OwHo:0,CHp:1,OwHp:0}),lp:{O:1,Ow:2},charges:[['O','+']],glow:['Ho'],names:[{text:'protonated ketone + '+h2o,x:360}],
     arrows:[{from:'lp:Ow',to:'atom:Ho',bend:-1,h:.5,title:'Arrow 1: water takes the H off the positive oxygen',ok:'Arrow 1 is right: water is the base and takes the O–H proton.'},
             {from:'bond:Ho-O',to:'atom:O',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the carbonyl oxygen',ok:'Arrow 2 is right: the O–H electrons go back to oxygen, which becomes neutral.'}]},
    {pos:S4,bonds:bonds({CC:1,CO:2,OHo:0,OwHo:1,CHp:1,OwHp:0}),lp:{O:2,Ow:1},charges:[['Ow','+']],glow:['O'],names:[{text:'propanone (keto form)',x:300},{text:h3o+'<tspan dy="6"> back</tspan>',x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Hydrating propyne (H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O, HgSO<sub>4</sub>) gives this <b>enol</b>: an OH on a C=C carbon.</p><p>Enols don’t last. The acid turns it into the <b>keto</b> form by moving one H and one double bond.</p>'},
    {t:'Protonate the CH₂ carbon',b:'<p><b>Arrow 1:</b> an O lone pair moves in toward C=O. <b>Arrow 2:</b> the C=C π bond takes the proton at the <b>CH<sub>2</sub> end</b>. <b>Arrow 3:</b> the H–O electrons stay on water.</p><p>The H goes to the CH<sub>2</sub> end so the positive charge lands next to the O, where its lone pair can share it.</p>'},
    {t:'Protonated ketone',b:'<p>The cation is really a <b>protonated ketone</b>: C=O<sup>+</sup>–H, with every atom keeping an octet.</p><p>The new C–H is in place. Only the extra H on oxygen is left to remove.</p>'},
    {t:'Remove the O–H proton',b:'<p><b>Arrow 1:</b> water takes the H off the positive oxygen. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Keto form',b:'<p><b>Propanone (acetone)</b>. Overall, one H moved from O to C and the double bond moved from C=C to C=O: the two are <b>tautomers</b>.</p><p>H<sub>3</sub>O<sup>+</sup> is made again: acid is a <b>catalyst</b>. The keto form is much more stable, so the equilibrium lies far on its side.</p><p class="note">Hydroboration of a terminal alkyne makes the other enol (OH on the CH end), which tautomerizes the same way to an <b>aldehyde</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'enol',below:true},{t:1,E:0},{t:1.5,E:.85,ts:true,label:'TS ‡'},{t:2,E:.45,label:'C=O⁺H',small:true},{t:3,E:.45},{t:3.5,E:.6,ts:true},{t:4,E:-.4,label:'ketone',below:true}],
    note:'',foot:'Protonating the C=C (step 1) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:O>atom:Hp':'Protonating the O only gives an oxonium ion. The C=C π bond takes the proton, at the CH₂ carbon.',
       'lp:O>atom:C2':'Aim at the C–O bond: the lone pair becomes the new C=O π bond.',
       'bond:C1-C2>atom:Ow':'The π bond takes the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water’s oxygen; only the proton moves.',
       'bond:Ho-O>*':'Not yet: the O–H proton comes off in the second step.'},
    3:{'lp:Ow>atom:O':'Water takes the H, not the oxygen.',
       'bond:Ho-O>atom:Ho':'The O–H electrons stay on the carbonyl oxygen; only the proton moves.',
       'bond:C1-Hp>*':'Keep the new C–H. Remove the H on oxygen.',
       'lp:O>*':'The positive oxygen doesn’t push electrons here; it gets them back from the O–H bond.'}}}
};
})();
