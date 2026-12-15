/* Baeyer–Villiger oxidation: cyclopentanone + peroxyacetic acid (CH3CO3H) -> δ-valerolactone (oxan-2-one) + acetic acid
   Chemistry notes (the Ch 19 lesson's own example; PAA is one of the two peroxyacids the lesson names)
   - 1 The peroxyacid's O–H protonates the C=O (acid activation). 2 The peroxyacetate's terminal O (the one that had
     the H) adds to the C=O carbon -> the Criegee intermediate (tetrahedral; OH + O–O–C(=O)CH3).
   - 3 The key step, all at once: the OH lone pair re-forms C=O, a ring C–C bond moves from carbon to the nearer
     peroxide O (the alkyl group migrates with its electrons, keeping its configuration), and the weak O–O bond breaks
     so acetate leaves. The migrating bond lines up anti to the O–O bond. Cyclopentanone is symmetric, so either ring
     carbon can migrate; in general the group better at holding + charge moves (H > 3° > 2° > Ph > 1° > CH3).
   - 4 Acetate takes the proton off the protonated lactone -> lactone + acetic acid. The H that started on the
     peroxyacid ends on the acetic acid.
   - The two C–O bonds of the Criegee intermediate are drawn a little long so the wedge and dash read in 2D.
   - The five-membered ring becomes a six-membered lactone (ring expansion by one O). Flat rings (never chairs).
     In the Criegee intermediate the O–O group is on a wedge and the OH on a dash. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
/* cyclopentanone: C=O carbon on top */
var PR=1/(2*Math.sin(Math.PI/5)), PC=[0,-PR,0], pent={};
[['Cc',90],['R2',18],['R3',-54],['R4',-126],['R5',162]].forEach(function(e){pent[e[0]]=P(PC,e[1],PR);});
/* lactone: hexagon Cc, Op, R2, R3, R4, R5 (Cc stays put) */
var HC=[0.5,-0.866,0], hex={};
[['Cc',120],['Op',60],['R2',0],['R3',-60],['R4',-120],['R5',180]].forEach(function(e){hex[e[0]]=P(HC,e[1],1);});
var RN={R3:['R2','R4'],R4:['R3','R5'],R5:['R4','Cc']};
function st(ring,o,r2n){var p=Object.assign({},ring);for(var k in o)p[k]=o[k];var nb=Object.assign({},RN,{R2:[r2n,'R3']});
  for(var c in nb){var s=G.sp3Pair(p[c],p[nb[c][0]],p[nb[c][1]]);p['h'+c+'a']=G.add(p[c],G.sc(s[0],.62));p['h'+c+'b']=G.add(p[c],G.sc(s[1],.62));}
  G.tetra(p.Ca,p.Cm,.62,0.3).forEach(function(q,i){p['hm'+i]=q;});
  return p;}
/* peroxyacetic acid chain from Op: Op->Oq at angle a, Oq->Ca at a+60, Ca=Oa at a+120, Ca–CH3 at a; all at Op's depth */
function chain(Op,a){var z=Op[2],f=function(p,d){var q=P(p,d,1);q[2]=z;return q;},Oq=f(Op,a),Ca=f(Oq,a+60);
  return {Op:Op,Oq:Oq,Ca:Ca,Oa:f(Ca,a+120),Cm:f(Ca,a)};}
/* acetate (or acetic acid) placed from its O (Oq): Oq->Ca at a, Ca=Oa at a+60, Ca–CH3 at a-60 */
function acetate(Oq,a){var Ca=P(Oq,a,1);return {Oq:Oq,Ca:Ca,Oa:P(Ca,a+60,1),Cm:P(Ca,a-60,1)};}
var Ok0=[0,1,0];
var S0=st(pent,Object.assign({Ok:Ok0},chain([2.25,1.3,0],-30),{Hp:P([2.25,1.3,0],180,HL)}),'Cc');
var S1=st(pent,Object.assign({Ok:Ok0},chain([1.75,1.2,0],-30),{Hp:P([1.75,1.2,0],180,HL)}),'Cc');
/* protonated ketone + peroxyacetate, which comes in from the front upper right */
var FR=n([0.6,0.45,0.66]), BK=n([-0.6,0.45,-0.66]);
var S2=st(pent,Object.assign({Ok:Ok0,Hp:P(Ok0,150,HL)},chain(G.add(pent.Cc,G.sc(FR,1.9)),-20)),'Cc');
/* Criegee intermediate: O–O on a wedge, OH on a dash */
var OkT=G.add(pent.Cc,G.sc(BK,1.2)), HpT=P(OkT,150,HL);HpT[2]=OkT[2];
var S3=st(pent,Object.assign({Ok:OkT,Hp:HpT},chain(G.add(pent.Cc,G.sc(FR,1.2)),-20)),'Cc');
/* protonated lactone; acetate drifts over the top, then sits by the O–H */
var OkL=P(hex.Cc,120,1), HpL=P(OkL,180,HL);
var S4=st(hex,Object.assign({Ok:OkL,Hp:HpL},acetate([1.95,1.45,0],0)),'Op');
var Oq5=P(HpL,100,1.2);
var S5=st(hex,Object.assign({Ok:OkL,Hp:HpL},acetate(Oq5,200)),'Op');
var S6=st(hex,Object.assign({Ok:OkL,Hp:P(Oq5,60,HL)},acetate(Oq5,200)),'Op');

var atoms={Cc:{el:'C',label:''},R2:{el:'C',label:''},R3:{el:'C',label:''},R4:{el:'C',label:''},R5:{el:'C',label:''},
  Ok:{el:'O'},Op:{el:'O'},Oq:{el:'O'},Oa:{el:'O'},Ca:{el:'C',label:''},Cm:{el:'C',label:''},Hp:{el:'H'}};
['hR2a','hR2b','hR3a','hR3b','hR4a','hR4b','hR5a','hR5b','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, OkH, OpH, CcOp, CcR2, OpR2, OO, OqH} */
  var b=[['Cc','Ok',o.CO,{stereo:1}],['Hp','Ok',o.OkH],['Hp','Op',o.OpH],['Cc','Op',o.CcOp,{stereo:1}],['Cc','R2',o.CcR2],['Op','R2',o.OpR2],
    ['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','Cc',1],['Op','Oq',o.OO],['Ca','Oq',1],['Ca','Oa',2],['Ca','Cm',1],['Hp','Oq',o.OqH],
    ['Cm','hm0',1],['Cm','hm1',1],['Cm','hm2',1]];
  ['R2','R3','R4','R5'].forEach(function(c){b.push([c,'h'+c+'a',1]);b.push([c,'h'+c+'b',1]);});
  return b;}
var B0={CO:2,OkH:0,OpH:1,CcOp:0,CcR2:1,OpR2:0,OO:1,OqH:0}, B2=Object.assign({},B0,{OkH:1,OpH:0}), B3=Object.assign({},B2,{CO:1,CcOp:1}),
    B4=Object.assign({},B3,{CO:2,CcR2:0,OpR2:1,OO:0}), B6=Object.assign({},B4,{OkH:0,OqH:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=330;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Baeyer–Villiger oxidation',
    equation:'cyclopentanone &nbsp;<span class="cond">—CH<sub>3</sub>CO<sub>3</sub>H→</span>&nbsp; δ-valerolactone + CH<sub>3</sub>CO<sub>2</sub>H',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Baeyer–Villiger oxidation mechanism</b>',aria:'Animated mechanism of the Baeyer–Villiger oxidation of cyclopentanone with peroxyacetic acid: the peroxyacid adds to the carbonyl, then a ring carbon migrates to oxygen as acetate leaves, giving a six-membered lactone'},
  view:{width:800,height:430,S:72,cx:370,cy:232,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Ok:2,Op:2,Oq:2,Oa:2},names:[{text:'cyclopentanone',x:L},{text:'peroxyacetic acid',x:620}]},
    {pos:S1,bonds:bonds(B0),lp:{Ok:2,Op:2,Oq:2,Oa:2},glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:Ok',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C=O oxygen takes the peroxyacid’s proton',ok:'Arrow 1 is right: protonating the C=O makes its carbon a much better electrophile.'},
             {from:'bond:Hp-Op',to:'atom:Op',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the peroxy O',ok:'Arrow 2 is right: that gives the peroxyacetate anion.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Ok:1,Op:3,Oq:2,Oa:2},charges:[['Ok','+'],['Op','-']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'2. the peroxy O adds',x:L}],
     arrows:[{from:'lp:Op',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: the peroxy O⁻ attacks the carbonyl carbon',ok:'Arrow 1 is right: it adds like any nucleophile to a C=O.'},
             {from:'bond:Cc-Ok',to:'atom:Ok',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O⁺ becomes a neutral OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Ok:2,Op:2,Oq:2,Oa:2},glow:['R2','Op'],names:[{text:'Criegee intermediate: 3. migrate',x:L}],
     arrows:[{from:'lp:Ok',to:'bond:Cc-Ok',bend:-1,h:.6,title:'Arrow 1: the OH lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes in.'},
             {from:'bond:Cc-R2',to:'atom:Op',bend:1,h:.45,title:'Arrow 2: the ring C–C bond moves over to the O',ok:'Arrow 2 is right: the ring carbon migrates to oxygen with its bonding electrons.'},
             {from:'bond:Op-Oq',to:'atom:Oq',bend:1,h:.55,title:'Arrow 3: the O–O bond breaks and acetate leaves',ok:'Arrow 3 is right: the weak O–O bond breaks; acetate is a good leaving group.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Ok:1,Op:2,Oq:3,Oa:2},charges:[['Ok','+'],['Oq','-']],glow:['Op'],names:[{text:'protonated lactone',x:L},{text:'acetate',x:520}]},
    {pos:S5,bonds:bonds(B4),lp:{Ok:1,Op:2,Oq:3,Oa:2},charges:[['Ok','+'],['Oq','-']],glow:['Hp'],names:[{text:'4. deprotonate',x:L}],
     arrows:[{from:'lp:Oq',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: acetate takes the proton',ok:'Arrow 1 is right.'},
             {from:'bond:Hp-Ok',to:'atom:Ok',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the C=O oxygen',ok:'Arrow 2 is right: that leaves the neutral lactone.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Ok:2,Op:2,Oq:2,Oa:2},glow:['Op'],names:[{text:'δ-valerolactone',x:L+60},{text:'acetic acid',x:190}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclopentanone</b> and <b>peroxyacetic acid</b> (PAA), CH<sub>3</sub>CO<sub>3</sub>H. A peroxyacid has an extra O: C(=O)–O–O–H. m-CPBA works the same way.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes the peroxyacid’s proton. <b>Arrow 2:</b> the O–H electrons stay on the peroxy O.</p><p>The protonated C=O is a strong electrophile.</p>'},
    {t:'2. Add the peroxy O',b:'<p><b>Arrow 1:</b> the peroxy O<sup>−</sup> attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto O<sup>+</sup>, making it an OH.</p><p>The result is the tetrahedral <b>Criegee intermediate</b>.</p>'},
    {t:'3. Migrate (the key step)',b:'<p>All at once: <b>Arrow 1:</b> the OH lone pair re-forms C=O. <b>Arrow 2:</b> a ring C–C bond moves to the nearer O. <b>Arrow 3:</b> the O–O bond breaks and <b>acetate</b> leaves.</p><p class="note">The group that moves keeps its 3D shape (configuration is retained). Which group moves: H > 3° > 2° > phenyl > 1° > methyl. Here both ring carbons are the same.</p>'},
    {t:'Protonated lactone',b:'<p>An <b>O was inserted</b> between the C=O carbon and the ring carbon: the 5-membered ring is now a 6-membered <b>lactone</b> (cyclic ester), still protonated on its C=O.</p>'},
    {t:'4. Deprotonate',b:'<p><b>Arrow 1:</b> acetate takes the proton. <b>Arrow 2:</b> the O–H electrons stay on the C=O oxygen.</p>'},
    {t:'Products',b:'<p><b>δ-Valerolactone</b> (oxan-2-one) + <b>acetic acid</b>. The H that started on the peroxyacid ended up on the acetic acid.</p><p class="note">The ketone was oxidized: a C–C bond became a C–O bond.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.3,ts:true},{t:2,E:.2},{t:2.5,E:.4,ts:true},{t:3,E:.05,label:'Criegee',small:true},{t:3.5,E:.75,ts:true,label:'TS ‡'},{t:4,E:-.45},{t:5,E:-.45},{t:5.5,E:-.35,ts:true},{t:6,E:-.6,label:'products',below:true}],
    note:'',foot:'Migration (step 3) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Ok>atom:Op':'Take the H, not the oxygen.',
       'bond:Hp-Op>atom:Hp':'The O–H electrons stay on the peroxy oxygen; only the proton moves.'},
    2:{'lp:Oq>atom:Cc':'Attack with the end O, the one that lost the H. That O is the one that ends up in the ring.',
       'lp:Oa>atom:Cc':'The acyl C=O oxygen isn’t the nucleophile here; use the peroxy O⁻.',
       'bond:Cc-Ok>atom:Cc':'The π electrons go onto the oxygen.'},
    3:{'bond:Cc-R2>atom:Oq':'The ring carbon moves to the NEAR peroxide O, the one bonded to the C=O carbon.',
       'bond:Op-Oq>atom:Op':'The O–O electrons leave with acetate (the far O).',
       'bond:Cc-Op>*':'Keep the C–O bond: the C–C bond is what moves.',
       'lp:Ok>atom:Hp':'The OH doesn’t lose its H here; its lone pair re-forms the C=O.'},
    5:{'lp:Oq>atom:Ok':'Acetate takes the H, not the oxygen.',
       'bond:Hp-Ok>atom:Hp':'The O–H electrons stay on the C=O oxygen.'}}}
};
})();
