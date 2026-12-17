/* Halohydrin formation: 1-methylcyclohexene + Br2, H2O -> trans-2-bromo-1-methylcyclohexan-1-ol (+ enantiomer)
   Added Dec 17 (source check: Ch 8 section 05 teaches it, no player yet). Geometry shared with the oxymercuration page.
   Chemistry notes
   - Step 1: the π bond attacks the near Br, the Br-Br bond breaks (Br- leaves), and a near-Br lone pair bonds to the other
     carbon -> bridged bromonium ion on the front face (three arrows, as on the Br2 addition page).
   - Step 2: water (the solvent, far more plentiful than Br-) attacks C1, the more substituted carbon (more δ+), from the
     back face, anti to Br. The C1-Br bond breaks.
   - Step 3: a second water takes the proton -> OH (dash) on C1, Br (wedge) on C2: anti. Attack on the other face of the
     bromonium ion gives the enantiomer, so the product is racemic.
   Flat ring (never chairs); wedge = toward the viewer. */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82;
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0],C2=C[1];
function outw(c){return G.norm([c[0],c[1],0]);}
var ringH={};
for(var j=1;j<6;j++){var o=outw(C[j]);
  ringH['h'+j+'a']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+j+'b']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}
delete ringH.h1a;                       /* C2's front position is taken by Br */
var h1bAlk=G.add(C2,G.sc(outw(C2),.62)), h1bSp3=ringH.h1b;
var C2front=G.norm(G.add(G.sc(outw(C2),0.58),[0,0,0.81]));
var MeP=G.add(C1,[1,0,0]), MeF=G.add(C1,G.norm([0.55,0.5,0.67])), Ob=G.add(C1,G.norm([0.55,-0.5,-0.67]));
var mid=G.lerp(C1,C2,0.5), out=outw(mid);
/* Br2: far, then lined up over the π bond; the near Br (Hg) bridges C1 and C2 on the front face, then stays on C2 only.
   (ids kept from the oxymercuration page: Hg = near Br, Oa = far Br) */
var HgFar=G.add(G.add(mid,G.sc(out,2.0)),[0,0,0.9]), OaFar=G.add(HgFar,G.sc(out,1.3));
var HgN=G.add(G.add(mid,G.sc(out,1.45)),[0,0,0.8]), OaN=G.add(HgN,G.sc(out,1.3));
var HgM=G.add(G.add(mid,G.sc(out,0.75)),[0,0,0.7]), OaM=[2.75,2.3,0.3];
var Hg2=G.add(C2,G.sc(C2front,1.2)), Oa2=OaM;
var Hn=G.add(C2,G.sc(C2front,.62));
function pickPhase(parent,atom,avoid,pref){var best=0,bs=-1e9;for(var ph=0;ph<6.28;ph+=0.04){var hs=G.tetra(parent,atom,OH,ph),m=1e9;
  hs.slice(0,2).forEach(function(h){m=Math.min(m,d2(h,atom)*1.6);avoid.forEach(function(a){m=Math.min(m,d2(h,a));});});m=Math.min(m,d2(hs[0],hs[1]));
  var sc=m+0.15*((hs[0][0]+hs[1][0])*pref[0]+(hs[0][1]+hs[1][1])*pref[1]);if(sc>bs){bs=sc;best=ph;}}return best;}
function waterH(O,toward,avoid,pref){var h=G.tetra(toward,O,OH,pickPhase(toward,O,[toward].concat(avoid||[]),pref||[1,-1]));return [h[0],h[1]];}
var ring=C.slice();
/* nucleophile water (O, Ha, Hb): parked low right, then behind C1 */
var Ofar=G.add(C1,[2.35,-0.55,-0.3]), Onear=G.add(C1,[1.3,-0.95,-1.05]);
var wFar=waterH(Ofar,G.add(Ofar,[-1,0.4,0]),[],[1,1]), wNear=waterH(Onear,C1,ring.concat([MeP]),[1,0.3]);
var ox=G.tetra(C1,Ob,OH,pickPhase(C1,Ob,ring.concat([MeF,C1]),[1,-1]));
var HaOx=ox[0][0]>ox[1][0]?ox[0]:ox[1], HbOx=HaOx===ox[0]?ox[1]:ox[0];   /* Ha faces the base */
if(d2(wNear[0],HaOx)>d2(wNear[1],HaOx))wNear=[wNear[1],wNear[0]];
/* base water (O2, Hc, Hd): parked right, then next to Ha */
var O2far=G.add(C1,[3.0,0.05,0]), w2far=waterH(O2far,G.add(O2far,[-1,0,0]),[],[1,1]);
var O2near=G.add(HaOx,[1.15,-0.15,0]), w2near=waterH(O2near,HaOx,[Ob],[1,0]);
var O2end=G.add(HaOx,[1.9,-0.3,0]), HaEnd=G.add(O2end,G.sc(G.norm(G.sub(HaOx,O2end)),OH)), w2end=waterH(O2end,HaEnd,[Ob],[1,0]);

function methylH(c,m){var h=G.tetra(c,m,.62,0.4);return {m0:h[0],m1:h[1],m2:h[2]};}
function st(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var r=1;r<6;r++)p['C'+(r+1)]=C[r];p.C1=C1;p.Hn=Hn;for(var k2 in o)p[k2]=o[k2];return p;}
var base={Ha:wFar[0],Hb:wFar[1],O:Ofar,O2:O2far,Hc:w2far[0],Hd:w2far[1]};
var S0=st(Object.assign({},base,{Me:MeP,h1b:h1bAlk,Hg:HgFar,Oa:OaFar},methylH(C1,MeP)));
var S1=st(Object.assign({},base,{Me:MeP,h1b:h1bAlk,Hg:HgN,Oa:OaN},methylH(C1,MeP)));
var S2=st(Object.assign({},base,{Me:MeP,h1b:h1bSp3,Hg:HgM,Oa:OaM},methylH(C1,MeP)));
var S3=st(Object.assign({},S2,{O:Onear,Ha:wNear[0],Hb:wNear[1]}));
var S4=st(Object.assign({},base,{Me:MeF,h1b:h1bSp3,Hg:Hg2,Oa:Oa2,O:Ob,Ha:HaOx,Hb:HbOx},methylH(C1,MeF)));
var S5=st(Object.assign({},S4,{O2:O2near,Hc:w2near[0],Hd:w2near[1]}));
var S6=st(Object.assign({},S4,{O2:O2end,Hc:w2end[0],Hd:w2end[1],Ha:HaEnd}));

var atoms={C1:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},Hg:{el:'Br'},Oa:{el:'Br'},Hn:{el:'H',skel:false},
  O:{el:'O'},Ha:{el:'H'},Hb:{el:'H'},O2:{el:'O'},Hc:{el:'H'},Hd:{el:'H'},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r2=2;r2<=6;r2++)atoms['C'+r2]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, C1Hg, C2Hg, CO, OHa, O2Ha, C2Hn} */
  var bl=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],['C1','Me',1,{stereo:1}],
    ['C1','Hg',o.C1Hg,{stereo:1}],['C2','Hg',o.C2Hg,{stereo:1}],['Hg','Oa',o.BrBr],['C2','Hn',o.C2Hn,{stereo:1}],
    ['C1','O',o.CO,{stereo:1}],['O','Ha',o.OHa],['O2','Ha',o.O2Ha],['O','Hb',1],['O2','Hc',1],['O2','Hd',1],
    ['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var q=1;q<6;q++){if(ringH['h'+q+'a'])bl.push(['C'+(q+1),'h'+q+'a',1]);bl.push(['C'+(q+1),'h'+q+'b',1]);}
  return bl;}
var B0={CC:2,C1Hg:0,C2Hg:0,CO:0,OHa:1,O2Ha:0,C2Hn:0,BrBr:1}, B2=Object.assign({},B0,{CC:1,C1Hg:1,C2Hg:1,BrBr:0}), B4=Object.assign({},B2,{C1Hg:0,CO:1}),
    B6=Object.assign({},B4,{OHa:0,O2Ha:1}), B8=Object.assign({},B6,{C2Hg:0,C2Hn:1});
var HIDE_N=['Hn'], HIDE_W=['O2','Hc','Hd'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=250, R=620;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Halohydrin formation',
    equation:'1-methylcyclohexene &nbsp;<span class="cond">—Br<sub>2</sub>, H<sub>2</sub>O→</span>&nbsp; trans-2-bromo-1-methylcyclohexan-1-ol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Halohydrin formation mechanism</b>',
    aria:'Animated mechanism of halohydrin formation: 1-methylcyclohexene and bromine form a bridged bromonium ion, water opens it at the more substituted carbon from the opposite face, and a proton is lost to give trans-2-bromo-1-methylcyclohexan-1-ol'},
  view:{width:800,height:430,S:92,cx:250,cy:250,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:HIDE_N.concat(HIDE_W),lp:{O:2,Hg:3,Oa:3},names:[{text:'1-methylcyclohexene',x:L},{text:'Br'+chem('_2')+' in water',x:R}]},
    {pos:S1,bonds:bonds(B0),hide:HIDE_N.concat(HIDE_W),lp:{O:2,Hg:3,Oa:3},polarity:[['Hg','+'],['Oa','-']],glow:['C1','C2','Hg'],names:[{text:'1. make the bromonium ion',x:L}],
     arrows:[{from:'bond:C1-C2',to:'atom:Hg',bend:1,h:.45,title:'Arrow 1: the π electrons attack the near Br',ok:'Arrow 1 is right: the C=C is the nucleophile.'},
             {from:'bond:Hg-Oa',to:'atom:Oa',bend:-1,h:.5,title:'Arrow 2: the Br–Br bond breaks and bromide leaves',ok:'Arrow 2 is right: the far Br leaves as Br⁻.'},
             {from:'lp:Hg',to:'atom:C2',bend:1,h:.45,title:'Arrow 3: a lone pair on the near Br bonds to the other carbon',ok:'Arrow 3 is right: that closes the 3-membered ring.'}]},
    {pos:S2,bonds:bonds(B2),hide:HIDE_N.concat(HIDE_W),lp:{O:2,Hg:2,Oa:4},charges:[['Hg','+'],['Oa','-']],polarity:[['C1','+']],names:[{text:'bromonium ion (bridged)',x:L},{text:'bromide',x:R}]},
    {pos:S3,bonds:bonds(B2),hide:HIDE_N.concat(HIDE_W),lp:{O:2,Hg:2,Oa:4},charges:[['Hg','+'],['Oa','-']],polarity:[['C1','+']],glow:['C1'],names:[{text:'2. water opens the ring',x:L},{text:'bromide',x:R}],
     arrows:[{from:'lp:O',to:'atom:C1',bend:1,h:.5,title:'Arrow 1: water attacks the more substituted carbon from the back',ok:'Arrow 1 is right: water goes to C1, which holds more of the + charge, opposite the Br.'},
             {from:'bond:C1-Hg',to:'atom:Hg',bend:1,h:.55,title:'Arrow 2: the C1–Br bond breaks; its electrons go to Br',ok:'Arrow 2 is right: Br keeps its bond to C2 and becomes neutral.'}]},
    {pos:S4,bonds:bonds(B4),hide:HIDE_N.concat(HIDE_W),lp:{O:1,Hg:3,Oa:4},charges:[['O','+',250],['Oa','-']],names:[{text:'oxonium ion',x:L},{text:'bromide',x:R}]},
    {pos:S5,bonds:bonds(B4),hide:HIDE_N,lp:{O:1,O2:2,Hg:3,Oa:4},charges:[['O','+',250],['Oa','-']],glow:['Ha'],names:[{text:'3. deprotonate',x:L}],
     arrows:[{from:'lp:O2',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 1: a second water takes the proton',ok:'Arrow 1 is right: water is the base.'},
             {from:'bond:Ha-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the OH is neutral.'}]},
    {pos:S6,bonds:bonds(B6),hide:HIDE_N,lp:{O:2,O2:1,Hg:3,Oa:4},charges:[['O2','+'],['Oa','-']],glow:['O','Hg'],names:[{text:'trans-2-bromo-1-methylcyclohexan-1-ol',x:L},{text:chem('H_3O^+')+' Br'+chem('^−'),x:690}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>1-Methylcyclohexene</b> and Br<sub>2</sub>, with <b>water as the solvent</b>. As Br<sub>2</sub> nears the π bond, the near Br becomes δ+ and the far Br δ−.</p>'},
    {t:'1. Bromonium ion',b:'<p>Three arrows, one step, exactly as in Br<sub>2</sub> addition. <b>Arrow 1:</b> the π bond attacks the near Br. <b>Arrow 2:</b> the Br–Br bond breaks and bromide leaves. <b>Arrow 3:</b> a lone pair on the near Br bonds to the other carbon.</p>'},
    {t:'Bromonium ion',b:'<p>A bridged 3-membered ring with Br<sup>+</sup> on the front face. No free carbocation forms, so nothing rearranges.</p><p>The two C–Br bonds aren’t equal: <b>C1</b>, the more substituted carbon, holds more of the + charge.</p>'},
    {t:'2. Water opens the ring',b:'<p>Water is the solvent, so it vastly outnumbers bromide and wins this step. <b>Arrow 1:</b> water attacks <b>C1</b> from the <b>back</b>, opposite the Br. <b>Arrow 2:</b> the C1–Br bond breaks.</p><p>More substituted carbon → OH goes there (Markovnikov-like). Back-side attack → OH and Br end up <b>anti</b>.</p>'},
    {t:'Oxonium ion',b:'<p>The new O has three bonds and one lone pair, so it carries +1.</p>'},
    {t:'3. Deprotonate',b:'<p><b>Arrow 1:</b> a second water takes the proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Product',b:'<p><b>trans-2-Bromo-1-methylcyclohexan-1-ol</b>, a <b>halohydrin</b>: OH on C1 (dash), Br on C2 (wedge), on opposite faces.</p><p class="note">Br<sub>2</sub> can just as well add from the back face first, which gives the mirror image, so the product is racemic. With an alcohol as the solvent instead of water, you get OR in place of OH.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.85,ts:true,label:'TS ‡'},{t:2,E:.5,label:'bromonium',small:true},{t:3,E:.5},{t:3.5,E:.65,ts:true},{t:4,E:.15,label:'oxonium',below:true,small:true},{t:5,E:.15},{t:5.5,E:.25,ts:true},{t:6,E:-.25,label:'products',below:true}],
    note:'',foot:'Forming the bromonium ion is the slow step.'},
  practice:{mistakes:{
    1:{'lp:O>atom:C1':'Not yet: water needs an electrophile to attack. First the alkene reacts with Br₂.',
       'bond:C1-C2>atom:Oa':'Attack the near Br; the far one leaves.',
       'bond:Hg-Oa>atom:Hg':'The Br–Br electrons go to the far Br, which leaves as bromide.'},
    3:{'lp:O>atom:C2':'Water attacks the more substituted carbon (C1), which carries more of the + charge.',
       'lp:Oa>atom:C1':'Bromide could attack, but water is the solvent and vastly outnumbers it.',
       'lp:O>atom:Hg':'Water attacks a carbon of the ring, not the Br.',
       'bond:C2-Hg>atom:Hg':'Break the bond to the carbon water attacks (C1). Br stays on C2.'},
    5:{'lp:O2>atom:O':'The water takes the proton (H), not the oxygen.',
       'bond:Ha-O>atom:O2':'The O–H electrons stay on the alcohol oxygen.',
       'lp:O2>atom:Hb':'Either proton could go, but take the one facing the water.'}}}
};
})();
