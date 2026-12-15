/* Wittig reaction: cyclohexanone + Ph3P=CH2 -> methylenecyclohexane + Ph3P=O
   Chemistry notes
   - The ylide is drawn as Ph3P+–CH2− (its main resonance form). Step 1: the ylide carbon attacks the carbonyl carbon
     while the C=O π electrons bond O to P: a four-membered ring, the oxaphosphetane (drawn as one concerted [2+2] step;
     some textbooks show a betaine first).
   - Step 2: the ring breaks the other way: C–P electrons make the new C=C, C–O electrons make P=O.
     Forming the very strong P=O bond is the driving force.
   - Flat cyclohexane ring (never a chair); the oxaphosphetane is drawn flat in the page as a diamond.
   - Ph3P is the label PPh3 in skeletal view; the 3D model shows all three phenyl rings. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, PC=1.1, PO=1.05;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[-1,0,0], ring={Cc:[0,0,0]};
for(var k=2;k<=6;k++){var th=(k-1)*Math.PI/3;ring['R'+k]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var nb={R2:['Cc','R3'],R3:['R2','R4'],R4:['R3','R5'],R5:['R4','R6'],R6:['R5','Cc']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
/* three phenyls on P, pointing away from `away` (the direction of P's other bonds), propeller-twisted */
var PH=["a","b","c"], PHS=0.3;
function phenyls(Pp,away,phase){ /* rings fan out behind P (into the page) so they stay compact in the 3D view */
  var aw=n(away),A=n([-aw[0]*0.75,-aw[1]*0.75,-0.66]),e1=n(G.cross(A,[0,1,0])),e2=G.cross(A,e1),o={},hc=36*Math.PI/180;
  PH.forEach(function(j,k){var th=(phase||0)+k*2*Math.PI/3,rad=G.add(G.sc(e1,Math.cos(th)),G.sc(e2,Math.sin(th)));
    var u=n(G.add(G.sc(A,Math.cos(hc)),G.sc(rad,Math.sin(hc)))),I=G.add(Pp,G.sc(u,PC*1.06)),c=G.add(I,G.sc(u,1));
    var tan=n(G.cross(u,rad)),tw=0.5,v=n(G.add(G.sc(tan,Math.cos(tw)),G.sc(n(G.cross(u,tan)),Math.sin(tw))));
    for(var m=0;m<6;m++){var a=m*Math.PI/3,pt=G.add(c,G.add(G.sc(u,-Math.cos(a)),G.sc(v,Math.sin(a))));o['p'+j+m]=pt;
      if(m)o['h'+j+m]=G.add(pt,G.sc(n(G.sub(pt,c)),.62));}});
  return o;}
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* ylide: P with CH2− (Cy); the carbanion's lone pair faces the carbonyl carbon */
function ylide(Pp,Cy){var lp=n(G.sub([0,0,0],Cy)),q=G.sp3Pair(Cy,Pp,G.add(Cy,lp)),r={P:Pp,Cy:Cy,Hy1:G.add(Cy,G.sc(q[0],HL)),Hy2:G.add(Cy,G.sc(q[1],HL))};
  return Object.assign(r,phenyls(Pp,G.sub(Cy,Pp),PHS));}
var Ok={Oc:[1,0,0]};
var P0=[3.3,0.75,0], S0=st(Ok,ylide(P0,P(P0,180,PC)));
var P1=[2.55,0.55,0], S1=st(Ok,ylide(P1,P(P1,160,PC)));
/* oxaphosphetane: Cc, Cy (up right), P, O (down right) */
var Cy2=P([0,0,0],40,1), O2=P([0,0,0],-40,1), P2=[1.62,0,0];
var q2=G.sp3Pair(Cy2,[0,0,0],P2);
var S2=st({Oc:O2,Cy:Cy2,P:P2,Hy1:G.add(Cy2,G.sc(q2[0],HL)),Hy2:G.add(Cy2,G.sc(q2[1],HL))},phenyls(P2,[-1,0,0],PHS));
/* products: methylenecyclohexane and Ph3P=O */
var Cy3=[1,0,0], O3=[2.35,-0.55,0], P3=P(O3,0,PO);
var S3=st({Cy:Cy3,Hy1:P(Cy3,60,HL),Hy2:P(Cy3,300,HL),Oc:O3,P:P3},phenyls(P3,[-1,0,0],PHS));

var atoms={Cc:{el:'C',label:''},Oc:{el:'O'},P:{el:'P',label:'PPh3',rv:'Ph3P'},Cy:{el:'C',label:'CH2',rv:'H2C'},Hy1:{el:'H',skel:false},Hy2:{el:'H',skel:false}};
for(var c=2;c<=6;c++){atoms['R'+c]={el:'C',label:''};atoms['hR'+c+'a']={el:'H',skel:false};atoms['hR'+c+'b']={el:'H',skel:false};}
PH.forEach(function(j){for(var m=0;m<6;m++){atoms['p'+j+m]={el:'C',skel:false};if(m)atoms['h'+j+m]={el:'H',skel:false};}});
function bonds(o){ /* o: {CO, CyP, CC, OP} */
  var b=[['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',1],
    ['Cc','Oc',o.CO],['Cy','P',o.CyP],['Cc','Cy',o.CC],['Oc','P',o.OP],['Cy','Hy1',1],['Cy','Hy2',1]];
  for(var r in nb){b.push([r,'h'+r+'a',1]);b.push([r,'h'+r+'b',1]);}
  PH.forEach(function(j){b.push(['P','p'+j+'0',1]);for(var m=0;m<6;m++){b.push(['p'+j+m,'p'+j+((m+1)%6),m%2?1:2]);if(m)b.push(['p'+j+m,'h'+j+m,1]);}});
  return b;}
var B0={CO:2,CyP:1,CC:0,OP:0}, B2={CO:1,CyP:1,CC:1,OP:1}, B3={CO:0,CyP:0,CC:2,OP:2};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Wittig reaction',
    equation:'cyclohexanone + Ph<sub>3</sub>P=CH<sub>2</sub> &nbsp;<span class="cond">→</span>&nbsp; methylenecyclohexane + Ph<sub>3</sub>P=O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Wittig reaction mechanism</b>',aria:'Animated mechanism of the Wittig reaction of cyclohexanone with a phosphorus ylide through the four-membered oxaphosphetane'},
  view:{width:800,height:430,S:74,cx:250,cy:218,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,Cy:1},charges:[['P','+',90],['Cy','-',90]],names:[{text:'cyclohexanone',x:180},{text:'phosphorus ylide',x:560}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,Cy:1},charges:[['P','+',90],['Cy','-',90]],polarity:[['Cc','+'],['Oc','-']],glow:['Cy','Cc'],names:[{text:'1. ring formation',x:180}],
     arrows:[{from:'lp:Cy',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: the ylide carbon attacks the carbonyl carbon',ok:'Arrow 1 is right: the C⁻ of the ylide is the nucleophile.'},
             {from:'bond:Cc-Oc',to:'atom:P',bend:-1,h:.5,title:'Arrow 2: the C=O π electrons bond O to P',ok:'Arrow 2 is right: oxygen bonds to phosphorus, closing a four-membered ring.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:2},glow:['Oc','P','Cy'],names:[{text:'oxaphosphetane: 2. ring breaks',x:200}],
     arrows:[{from:'bond:Cy-P',to:'bond:Cc-Cy',bend:1,h:.5,title:'Arrow 1: the C–P electrons make the new C=C',ok:'Arrow 1 is right: the C=C π bond forms where the C–P bond was.'},
             {from:'bond:Cc-Oc',to:'bond:Oc-P',bend:-1,h:.5,title:'Arrow 2: the C–O electrons make the P=O',ok:'Arrow 2 is right: P=O forms, the driving force of the reaction.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2},glow:['Cy'],names:[{text:'methylenecyclohexane',x:180},{text:chem('Ph_3P=O'),x:470}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> and a phosphorus <b>ylide</b>, Ph<sub>3</sub>P<sup>+</sup>–CH<sub>2</sub><sup>−</sup>: a + and a − on neighboring atoms.</p><p>The ylide carbon is a strong nucleophile.</p>'},
    {t:'1. The ring forms',b:'<p><b>Arrow 1:</b> the ylide carbon attacks the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons bond oxygen to phosphorus.</p><p>The product is a four-membered ring: the <b>oxaphosphetane</b>.</p><p class="note">Some textbooks show this as two steps through a <b>betaine</b> (O<sup>−</sup> and P<sup>+</sup>); the ring is the same.</p>'},
    {t:'2. The ring breaks',b:'<p>The ring splits the other way. <b>Arrow 1:</b> the C–P electrons make the new <b>C=C</b>. <b>Arrow 2:</b> the C–O electrons make <b>P=O</b>.</p><p>The very strong P=O bond is the driving force.</p>'},
    {t:'Products',b:'<p><b>Methylenecyclohexane</b>: the O of the C=O has been swapped for the ylide’s CH<sub>2</sub>. The C=C is exactly where the C=O was.</p><p>By-product: <b>triphenylphosphine oxide</b>, Ph<sub>3</sub>P=O.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true,label:'TS ‡'},{t:2,E:.15,label:'oxaphosphetane',small:true},{t:2.5,E:.55,ts:true},{t:3,E:-.6,label:'products',below:true}],
    note:'',foot:'Forming the strong P=O bond makes it downhill.'},
  practice:{mistakes:{
    1:{'lp:Oc>atom:P':'Start at the ylide carbon: its C⁻ attacks the carbonyl carbon.',
       'lp:Cy>atom:Oc':'The ylide carbon attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go to make the new O–P bond.',
       'bond:Cy-P>*':'Not yet: the C–P bond breaks in the second step.'},
    2:{'bond:Cc-Cy>*':'Keep the new C–C bond: it becomes the C=C.',
       'bond:Cy-P>atom:Cy':'Aim the C–P electrons at the C–C bond: they become the π bond.',
       'bond:Oc-P>*':'Keep the O–P bond: it becomes P=O.',
       'bond:Cc-Oc>atom:Oc':'Aim the C–O electrons at the O–P bond: they become the P=O π bond.'}}}
};
})();
