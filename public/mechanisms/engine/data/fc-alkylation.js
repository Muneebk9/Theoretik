/* Friedel–Crafts alkylation with a rearrangement: benzene + 1-chloropropane, AlCl3 -> isopropylbenzene (cumene) + HCl
   Added Dec 17 (source check: Ch 18 section 02 shows this example, no player yet).
   Chemistry notes
   - Activation: a Cl lone pair of 1-chloropropane bonds to AlCl3 (Lewis acid-base complex, Cl+ / Al−).
   - A free primary cation is too unstable to form. As the C–Cl bond breaks, an H on the neighboring carbon shifts over
     with its electrons (1,2-hydride shift), giving the secondary isopropyl cation directly. Many books draw the 1° cation
     first and then the shift; the result is the same. The migrating H is drawn on a wedge and the C–Cl on a dash: anti-periplanar.
   - Step 1 (slow): a ring π bond attacks the cation carbon -> arenium ion (isopropyl on a wedge, H on a dash).
   - Step 2 (fast): AlCl4− takes the H; the C–H electrons restore the ring. HCl + AlCl3 come out.
   - Same ring, view and AlCl4− handling as the Friedel–Crafts acylation player. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, CL=1.2, MH=0.62;
function n(v){return G.norm(v);}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(n([C['C'+j][0],C['C'+j][1],0]),.62));
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
var HxP=G.add(C.C1,[HL,0,0]), HxS=G.add(C.C1,G.sc(BK,HL));
function tri(Al,rot){var r={Al:Al};['Cl1','Cl2','Cl3'].forEach(function(id,k){var a=(rot+k*120)*Math.PI/180;r[id]=G.add(Al,[CL*Math.cos(a),CL*Math.sin(a),0]);});return r;}
function tet(Al,firstId,firstPos,others){var hs=null,bs=-1e9;
  for(var ph=0;ph<6.28;ph+=0.03){var q=G.tetra(firstPos,Al,CL,ph),pts=q.concat([firstPos]),m=1e9;
    for(var a=0;a<pts.length;a++)for(var b=a+1;b<pts.length;b++)m=Math.min(m,d2(pts[a],pts[b]));
    m+=0.15*Math.min(q[0][1],q[1][1],q[2][1]);if(m>bs){bs=m;hs=q;}}
  var r={Al:Al};r[firstId]=firstPos;others.forEach(function(id,k){r[id]=hs[k];});return r;}
function hs3(parent,c,ids,ph){var r={};G.tetra(parent,c,MH,ph||0).forEach(function(q,k){r[ids[k]]=q;});return r;}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* 1-chloropropane: Pc–Pb–Pa zigzag nearly in the page (tilted 10° about the chain axis so the wedge/dash read clearly);
   Hm on Pb points up and toward the viewer, Cl on Pa points down and away: anti-periplanar */
function rx(v,deg){var a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return [v[0],v[1]*c-v[2]*s,v[1]*s+v[2]*c];}
var T=-10, Pb0=[3.3,1.45,0];
function L(v,len){return G.add(Pb0,G.sc(rx(v,T),len||1));}
var Pc0=L([-0.817,-0.577,0]), Pa0=L([0.817,-0.577,0]);
var Hm0=L([0,0.577*HL,0.817*HL]), pb10=L([0,0.577*HL,-0.817*HL]);
var Cla0=G.add(Pa0,G.sc(rx([0,-0.577,-0.817],T),CL));
var pa10=G.add(Pa0,G.sc(rx([0.817,0.577,0],T),MH)), pa20=G.add(Pa0,G.sc(rx([0,-0.577,0.817],T),MH));
var PROP=Object.assign({Pb:Pb0,Pc:Pc0,Pa:Pa0,Hm:Hm0,pb1:pb10,Cla:Cla0,pa1:pa10,pa2:pa20},hs3(Pb0,Pc0,['c0','c1','c2'],0.4));
var uA=n([0.85,-0.5,-0.1]);
var S0=st({Hx:HxP},PROP,tri(G.add(Cla0,G.sc(uA,1.9)),90));
var S1=st({Hx:HxP},PROP,tri(G.add(Cla0,G.sc(uA,1.6)),90));
var S2=st({Hx:HxP},PROP,tet(G.add(Cla0,G.sc(uA,CL)),'Cla',Cla0,['Cl1','Cl2','Cl3']));
/* isopropyl cation: flat in the page, + on Pb (empty p orbital toward the viewer); Hm now on Pa */
function cation(Q){var Pc=G.add(Q,[-0.866,-0.5,0]),Pa=G.add(Q,[0.866,-0.5,0]);
  return Object.assign({Pb:Q,Pc:Pc,Pa:Pa,pb1:G.add(Q,[0,HL,0])},hs3(Q,Pc,['c0','c1','c2'],0.4),hs3(Q,Pa,['Hm','pa1','pa2'],0.4));}
var Al3=[5.5,-1.0,0], AL4=tet(Al3,'Cla',G.add(Al3,G.sc(n([-0.8,0.1,0.6]),CL)),['Cl1','Cl2','Cl3']);
var S3=st({Hx:HxP},cation(Pb0),AL4);
var S4=st({Hx:HxP},cation(G.add(C.C1,G.sc(FR,2.1))),AL4);
/* arenium ion: isopropyl on the wedge, H on the dash; AlCl4− lines one Cl up with the H */
var Pb5=G.add(C.C1,G.sc(FR,1.0)), Pa5=G.add(Pb5,n([0.25,0.95,0.15])), Pc5=G.add(Pb5,n([0.95,-0.25,0.15]));
var pb15=G.add(Pb5,G.sc(n(G.sub(G.sub(FR,n([0.25,0.95,0.15])),n([0.95,-0.25,0.15]))),HL));
var dH=n([0.85,-0.25,-0.45]), Cl15=G.add(HxS,G.sc(dH,1.4)), Al5=G.add(Cl15,G.sc(dH,CL));
var S5=st({Hx:HxS,Pb:Pb5,Pa:Pa5,Pc:Pc5,pb1:pb15},hs3(Pb5,Pa5,['Hm','pa1','pa2'],0.4),hs3(Pb5,Pc5,['c0','c1','c2'],0.4),
  tet(Al5,'Cl1',Cl15,['Cla','Cl2','Cl3']));
/* product: isopropylbenzene, HCl, AlCl3 */
var Pb6=[2,0,0], Pa6=G.add(Pb6,n([0.45,0.8,-0.3])), Pc6=G.add(Pb6,n([0.45,-0.8,-0.3])), pb16=G.add(Pb6,G.sc(n([0.25,0,0.97]),HL));
var Hx6=[2.95,-1.85,0], Cl16=G.add(Hx6,[CL,0,0]), Al6=[5.4,0.35,0];
var S6=st({Hx:Hx6,Pb:Pb6,Pa:Pa6,Pc:Pc6,pb1:pb16,Cl1:Cl16},hs3(Pb6,Pa6,['Hm','pa1','pa2'],0.4),hs3(Pb6,Pc6,['c0','c1','c2'],0.4),
  (function(){var t=tri(Al6,0);return {Al:Al6,Cla:t.Cl1,Cl2:t.Cl2,Cl3:t.Cl3};})());

var atoms={Hx:{el:'H'},Pa:{el:'C',label:''},Pb:{el:'C',label:''},Pc:{el:'C',label:''},Hm:{el:'H'},Cla:{el:'Cl'},Al:{el:'Al'},Cl1:{el:'Cl'},Cl2:{el:'Cl'},Cl3:{el:'Cl'},
  pb1:{el:'H',skel:false},pa1:{el:'H',skel:false},pa2:{el:'H',skel:false},c0:{el:'H',skel:false},c1:{el:'H',skel:false},c2:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]}, ST={stereo:1};
function bonds(r,o){ /* r: ring orders; o: {PaCl, ClAl, PbH, PaH, C1Pb, CH, HCl, Cl1Al} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C1','Hx',o.CH,ST],['C1','Pb',o.C1Pb,ST],['Pb','Pa',1],['Pb','Pc',1],['Pb','pb1',1],['Pb','Hm',o.PbH,ST],['Pa','Hm',o.PaH],
    ['Pa','Cla',o.PaCl,ST],['Pa','pa1',1],['Pa','pa2',1],['Pc','c0',1],['Pc','c1',1],['Pc','c2',1],
    ['Al','Cla',o.ClAl],['Al','Cl1',o.Cl1Al],['Al','Cl2',1],['Al','Cl3',1],['Cl1','Hx',o.HCl]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K1=[2,1,2,1,2,1], A1=[1,1,2,1,2,1];
var B0={PaCl:1,ClAl:0,PbH:1,PaH:0,C1Pb:0,CH:1,HCl:0,Cl1Al:1}, B2=Object.assign({},B0,{ClAl:1}),
    B3=Object.assign({},B2,{PaCl:0,PbH:0,PaH:1}), B5=Object.assign({},B3,{C1Pb:1}), B6=Object.assign({},B5,{CH:0,HCl:1,Cl1Al:0});
var LP0={Cla:3,Cl1:3,Cl2:3,Cl3:3}, LP2={Cla:2,Cl1:3,Cl2:3,Cl3:3};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var nBz={text:'benzene',x:130}, HIDE=['Hm'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Friedel–Crafts alkylation with a hydride shift',
    equation:'benzene + CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>Cl &nbsp;<span class="cond">—AlCl<sub>3</sub>→</span>&nbsp; isopropylbenzene + HCl',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>Friedel–Crafts alkylation mechanism</b>',
    aria:'Animated mechanism of Friedel-Crafts alkylation of benzene with 1-chloropropane and aluminum chloride: a hydride shift gives the isopropyl cation, so the product is isopropylbenzene'},
  view:{width:800,height:430,S:80,cx:130,cy:210,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K1,B0),lp:LP0,names:[nBz,{text:'1-chloropropane',x:395},{text:chem('AlCl_3'),x:640}]},
    {pos:S1,bonds:bonds(K1,B0),lp:LP0,glow:['Cla','Al'],names:[nBz,{text:chem('1-chloropropane + AlCl_3'),x:470}],
     arrows:[{from:'lp:Cla',to:'atom:Al',bend:1,h:.5,title:'A Cl lone pair bonds to the aluminum of AlCl₃',ok:'Right: the alkyl chloride’s Cl is the Lewis base, AlCl₃ the Lewis acid.'}]},
    {pos:S2,bonds:bonds(K1,B2),lp:LP2,charges:[['Cla','+'],['Al','-']],glow:['Hm','Pa'],names:[nBz,{text:'complex: H shifts as Cl leaves',x:470}],
     arrows:[{from:'bond:Cla-Pa',to:'atom:Cla',bend:-1,h:.9,title:'Arrow 1: the C–Cl bond breaks; Cl leaves on the aluminum',ok:'Arrow 1 is right: the C–Cl electrons go to Cl, which leaves as AlCl₄⁻.'},
             {from:'bond:Hm-Pb',to:'atom:Pa',bend:1,h:.6,title:'Arrow 2: the neighboring H shifts over with its electrons (hydride shift)',ok:'Arrow 2 is right: a 1,2-hydride shift, so the + ends up on the middle (2°) carbon.'}]},
    {pos:S3,bonds:bonds(K1,B3),lp:LP0,charges:[['Pb','+',-90],['Al','-']],glow:['Pb'],skelHide:HIDE,names:[nBz,{text:'2° (isopropyl) cation',x:385},{text:chem('AlCl_4^−'),x:640}]},
    {pos:S4,bonds:bonds(K1,B3),lp:LP0,charges:[['Pb','+',-90],['Al','-']],glow:['Pb'],skelHide:HIDE,names:[{text:'benzene + 2° cation',x:200},{text:chem('AlCl_4^−'),x:640}],
     arrows:[{from:'bond:C1-C2',to:'atom:Pb',bend:1,h:.5,title:'A ring π bond attacks the cation carbon',ok:'Right: the ring’s π electrons bond to the carbon with the empty p orbital.'}]},
    {pos:S5,bonds:bonds(A1,B5),lp:LP0,charges:[['C2','+',120],['Al','-']],glow:['Hx'],skelHide:HIDE,names:[{text:'arenium ion',x:130},{text:chem('AlCl_4^−'),x:560}],
     arrows:[{from:'lp:Cl1',to:'atom:Hx',bend:-1,h:.5,title:'Arrow 1: AlCl₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: a Cl lone pair of AlCl₄⁻ takes the proton.'},
             {from:'bond:C1-Hx',to:'bond:C1-C2',bend:1,h:.6,title:'Arrow 2: the C–H electrons re-form the π bond',ok:'Arrow 2 is right: the ring is aromatic again.'}]},
    {pos:S6,bonds:bonds(K1,B6),lp:LP0,glow:['Pb'],skelHide:HIDE,names:[{text:'isopropylbenzene',x:160},{text:'HCl',x:400},{text:chem('AlCl_3'),x:630}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Benzene</b>, <b>1-chloropropane</b> (a 1° alkyl chloride) and <b>AlCl<sub>3</sub></b>, a Lewis acid.</p><p>The aim looks like propylbenzene. Watch where the chain actually attaches.</p>'},
    {t:'Activate the alkyl chloride',b:'<p>A Cl lone pair bonds to aluminum. Cl now carries a + and is a much better leaving group.</p>'},
    {t:'Hydride shift as Cl leaves',b:'<p><b>Arrow 1:</b> the C–Cl bond breaks and Cl leaves as AlCl<sub>4</sub><sup>−</sup>. <b>Arrow 2:</b> at the same time, an H on the next carbon shifts over <b>with its two electrons</b> (a 1,2-hydride shift, Ch 7).</p><p>The H (wedge) and the Cl (dash) are anti, lined up for the shift.</p><p class="note">A 1° cation is too unstable to really form, so the shift happens as Cl leaves. Many books draw the 1° cation first and then the shift: same result.</p>'},
    {t:'2° cation',b:'<p>The <b>isopropyl cation</b>: the + is on the middle carbon, which is flat with an empty p orbital. A 2° cation is much more stable than a 1° one.</p>'},
    {t:'Step 1: the ring attacks (slow)',b:'<p>A ring π bond attacks the cation carbon. The ring loses its aromaticity, so this is the <b>slow</b> step.</p><p>The chain is now attached through its <b>middle</b> carbon.</p>'},
    {t:'Step 2: lose H⁺ (fast)',b:'<p><b>Arrow 1:</b> AlCl<sub>4</sub><sup>−</sup> takes the H. <b>Arrow 2:</b> the C–H electrons re-form the π bond and the ring is aromatic again.</p>'},
    {t:'Product',b:'<p><b>Isopropylbenzene</b> (cumene), not propylbenzene. HCl forms and AlCl<sub>3</sub> comes back.</p><p>The alkyl group activates the ring, so the product can react again (<b>polyalkylation</b>).</p><p class="note">To make propylbenzene: Friedel–Crafts <b>acylation</b> with propanoyl chloride (the acylium ion doesn’t rearrange), then reduce the C=O.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:-.1},{t:2.5,E:.5,ts:true},{t:3,E:.3,label:'2° cation',small:true},{t:4,E:.3},{t:4.5,E:1.0,ts:true,label:'TS ‡'},{t:5,E:.6,label:'arenium',small:true},{t:5.5,E:.7,ts:true},{t:6,E:-.3,label:'product',below:true}],
    note:'',foot:'The ring attacking the cation (step 1) is the slow step.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>*':'First make the electrophile: an alkyl chloride alone is too weak for benzene.',
       'lp:Cl1>*':'AlCl₃ is the electron acceptor here, not the donor.','lp:Cl2>*':'AlCl₃ is the electron acceptor here, not the donor.','lp:Cl3>*':'AlCl₃ is the electron acceptor here, not the donor.'},
    2:{'bond:Cla-Pa>atom:Pa':'The C–Cl electrons leave with chlorine.',
       'bond:Hm-Pb>atom:Pc':'The H moves toward the carbon that is losing Cl.',
       'bond:Hm-Pb>atom:Hm':'The H moves WITH its electrons (a hydride), so the arrow goes to the next carbon.',
       'bond:C1-C2>*':'Not yet: first the 2° cation forms.'},
    4:{'bond:C1-C2>atom:Pa':'The ring bonds to the carbon with the +: the middle carbon.',
       'bond:C1-C2>atom:Pc':'The ring bonds to the carbon with the +: the middle carbon.'},
    5:{'lp:Cl1>atom:C1':'AlCl₄⁻ takes the H, not the carbon.',
       'bond:C1-Pb>*':'Keep the new C–C bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Cl1':'The C–H electrons stay in the ring and make the C1=C2 π bond.'}}}
};
})();
