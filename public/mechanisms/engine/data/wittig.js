/* Wittig reaction: cyclohexanone + Ph3P=CH2 -> methylenecyclohexane + Ph3P=O
   Dec 18: the ylide is now made on screen first (the lesson teaches it; OpenStax/LibreTexts show it):
   A) Ph3P + CH3Br, SN2 -> phosphonium salt Ph3P+–CH3 Br-;  B) n-BuLi takes an H next to P -> ylide + butane + LiBr.
   The ketone is hidden during A and B. Butyl = label Bu in skeletal view, full chain in 3D only.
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
function st(){var p=Object.assign({},ring,typeof PARK!=='undefined'?PARK:{});for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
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

/* ---- making the ylide (states 0-4) ---- */
var HID=['Cc','Oc','R2','R3','R4','R5','R6'];for(var r0 in nb)HID.push('h'+r0+'a','h'+r0+'b');
/* butyl: Cb (label Bu) with a model-only zigzag chain away from the base atom `back` */
function butyl(Cb,back){var u=n([-1,0.2,0.15]),pr=n(G.cross(u,[0,0,1])),o={Cb:Cb},pts=[Cb],prev=back;
  ['k2','k3','k4'].forEach(function(id,i){var a=(i%2?-1:1)*0.94,d=n(G.add(G.sc(u,0.58),G.sc(pr,0.82*(i%2?-1:1))));pts.push(o[id]=G.add(pts[i],d));});
  var all=[back].concat(pts),ids=['Cb','k2','k3'],hs=[['hu1','hu2'],['hk21','hk22'],['hk31','hk32']];
  ids.forEach(function(id,i){var q=G.sp3Pair(o[id],all[i],all[i+2]);o[hs[i][0]]=G.add(o[id],G.sc(q[0],HL));o[hs[i][1]]=G.add(o[id],G.sc(q[1],HL));});
  var t=G.tetra(o.k3,o.k4,HL,0.4);o.hk41=t[0];o.hk42=t[1];o.hk43=t[2];return o;}
var PA=[3.65,-0.55,0], CyA=[1.75,-0.55,0], BrA=P(CyA,180,1.25);
function methyl(Cy,from,ph){var t=G.tetra(from,Cy,HL,ph);return {Hy1:t[0],Hy2:t[1],Hy3:t[2]};}
var BrPark=[0.4,-1.9,0], CbPark=[0.9,1.6,0], LiPark=P(CbPark,0,1.35);
function base(Cb,Li){return Object.assign({Li:Li},butyl(Cb,Li));}
var A0=st({P:PA,Cy:CyA,Br:BrA},methyl(CyA,BrA,0.5),phenyls(PA,[-1,0,0],PHS),base(CbPark,LiPark));
var PA1=[3.45,-0.55,0], CyA1=[2.0,-0.55,0];
var A1=st({P:PA1,Cy:CyA1,Br:P(CyA1,180,1.3)},methyl(CyA1,P(CyA1,180,1),0.5),phenyls(PA1,[-1,0,0],PHS),base(CbPark,LiPark));
/* phosphonium salt: CH3 now points left, Hy3 up toward the incoming base */
var PA2=[3.3,-0.55,0], CyA2=P(PA2,180,PC), mA2=methyl(CyA2,PA2,1.57);
var A2=st({P:PA2,Cy:CyA2,Br:BrPark},mA2,phenyls(PA2,[-1,0,0],PHS),base(CbPark,LiPark));
var CbA3=G.add(mA2.Hy3,[-0.55,1.25,0]);CbA3[2]=0;
var A3=st({P:PA2,Cy:CyA2,Br:BrPark},mA2,phenyls(PA2,[-1,0,0],PHS),base(CbA3,P(CbA3,0,1.35)));
/* ylide + butane (Cb–Hy3) + Li+ Br- */
var yl=ylide(PA2,P(PA2,180,PC)), HyB=P(CbA3,-70,HL);
var A4=st({Br:BrPark,Hy3:HyB,Li:[-0.6,-1.9,0]},yl,butyl(CbA3,HyB));
/* from here on the by-products are parked (hidden) where they were */
var PARK={Br:BrPark,Hy3:HyB,Li:[-0.6,-1.9,0]};Object.assign(PARK,butyl(CbA3,HyB));
[S0,S1,S2,S3].forEach(function(S){for(var k in PARK)if(!(k in S))S[k]=PARK[k];});
[A0,A1,A2,A3,A4].forEach(function(S){Object.assign(S,Ok);});
var BASE=['Li','Cb','k2','k3','k4','hu1','hu2','hk21','hk22','hk31','hk32','hk41','hk42','hk43'];
var GONE=['Br','Hy3','Li','Cb','k2','k3','k4','hu1','hu2','hk21','hk22','hk31','hk32','hk41','hk42','hk43'];

var atoms={Cc:{el:'C',label:''},Oc:{el:'O'},P:{el:'P',label:'PPh3',rv:'Ph3P'},Cy:{el:'C',label:'CH2',rv:'H2C'},Hy1:{el:'H',skel:false},Hy2:{el:'H',skel:false},
  Hy3:{el:'H'},Br:{el:'Br'},Li:{el:'Li'},Cb:{el:'C',label:'Bu'},k2:{el:'C',skel:false},k3:{el:'C',skel:false},k4:{el:'C',skel:false}};
['hu1','hu2','hk21','hk22','hk31','hk32','hk41','hk42','hk43'].forEach(function(h){atoms[h]={el:'H',skel:false};});
for(var c=2;c<=6;c++){atoms['R'+c]={el:'C',label:''};atoms['hR'+c+'a']={el:'H',skel:false};atoms['hR'+c+'b']={el:'H',skel:false};}
PH.forEach(function(j){for(var m=0;m<6;m++){atoms['p'+j+m]={el:'C',skel:false};if(m)atoms['h'+j+m]={el:'H',skel:false};}});
function bonds(o){ /* o: {CO, CyP, CC, OP, CyBr, CyH3, CbH3, CbLi} */
  var b=[['Br','Cy',o.CyBr||0],['Cy','Hy3',o.CyH3||0],['Cb','Hy3',o.CbH3===undefined?1:o.CbH3],['Cb','Li',o.CbLi||0],
    ['Cb','k2',1],['k2','k3',1],['k3','k4',1],['Cb','hu1',1],['Cb','hu2',1],['hk21','k2',1],['hk22','k2',1],['hk31','k3',1],['hk32','k3',1],['hk41','k4',1],['hk42','k4',1],['hk43','k4',1],['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',1],
    ['Cc','Oc',o.CO],['Cy','P',o.CyP],['Cc','Cy',o.CC],['Oc','P',o.OP],['Cy','Hy1',1],['Cy','Hy2',1]];
  for(var r in nb){b.push([r,'h'+r+'a',1]);b.push([r,'h'+r+'b',1]);}
  PH.forEach(function(j){b.push(['P','p'+j+'0',1]);for(var m=0;m<6;m++){b.push(['p'+j+m,'p'+j+((m+1)%6),m%2?1:2]);if(m)b.push(['p'+j+m,'h'+j+m,1]);}});
  return b;}
var BA0={CO:2,CyP:0,CC:0,OP:0,CyBr:1,CyH3:1,CbH3:0,CbLi:1}, BA2={CO:2,CyP:1,CC:0,OP:0,CyH3:1,CbH3:0,CbLi:1}, BA4={CO:2,CyP:1,CC:0,OP:0};
var B0={CO:2,CyP:1,CC:0,OP:0}, B2={CO:1,CyP:1,CC:1,OP:1}, B3={CO:0,CyP:0,CC:2,OP:2};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Wittig reaction',
    equation:'cyclohexanone + Ph<sub>3</sub>P=CH<sub>2</sub> &nbsp;<span class="cond">→</span>&nbsp; methylenecyclohexane + Ph<sub>3</sub>P=O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Wittig reaction mechanism</b>',aria:'Animated mechanism of the Wittig reaction: triphenylphosphine and bromomethane make a phosphonium salt, butyllithium makes the ylide, and the ylide converts cyclohexanone to methylenecyclohexane through the four-membered oxaphosphetane'},
  view:{width:800,height:430,S:74,cx:250,cy:218,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:A0,hide:HID.concat(BASE),bonds:bonds(BA0),lp:{P:1,Br:3},labels:{Cy:'CH3'},rvLabels:{Cy:'H3C'},skelHide:['Hy3'],names:[{text:'bromomethane',x:270},{text:'triphenylphosphine',x:520}]},
    {pos:A1,hide:HID.concat(BASE),bonds:bonds(BA0),lp:{P:1,Br:3},labels:{Cy:'CH3'},rvLabels:{Cy:'H3C'},skelHide:['Hy3'],polarity:[['Cy','+'],['Br','-']],glow:['P','Cy'],names:[{text:'1. SN2: P attacks the CH₃',x:330}],
     arrows:[{from:'lp:P',to:'atom:Cy',bend:1,h:.4,title:'Arrow 1: the phosphorus lone pair attacks the CH₃ carbon',ok:'Arrow 1 is right: Ph₃P is a good nucleophile.'},
             {from:'bond:Br-Cy',to:'atom:Br',bend:1,h:.45,title:'Arrow 2: bromide leaves',ok:'Arrow 2 is right: Br⁻ leaves from the back side.'}]},
    {pos:A2,hide:HID,bonds:bonds(BA2),lp:{Br:4},charges:[['P','+',90],['Br','-']],glow:['P'],names:[{text:'n-BuLi',x:130},{text:'Br⁻',x:270},{text:'phosphonium salt',x:470}]},
    {pos:A3,hide:HID,bonds:bonds(BA2),lp:{Br:4},charges:[['P','+',90],['Br','-']],polarity:[['Cb','-'],['Li','+']],glow:['Hy3'],names:[{text:'2. n-BuLi takes an H next to P',x:330}],
     arrows:[{from:'bond:Cb-Li',to:'atom:Hy3',bend:1,h:.45,title:'Arrow 1: the C–Li electrons (a carbanion) take the H',ok:'Arrow 1 is right: butyllithium is a very strong base.'},
             {from:'bond:Cy-Hy3',to:'atom:Cy',bend:1,h:.5,title:'Arrow 2: the C–H electrons stay on the carbon',ok:'Arrow 2 is right: that lone pair makes the ylide carbon C⁻.'}]},
    {pos:A4,hide:HID,bonds:bonds(BA4),lp:{Br:4,Cy:1},charges:[['P','+',90],['Cy','-',90],['Li','+'],['Br','-']],glow:['Cy'],names:[{text:'butane',x:130},{text:'Li⁺ Br⁻',x:250},{text:'ylide',x:470}]},
    {pos:S0,hide:GONE,bonds:bonds(B0),lp:{Oc:2,Cy:1},charges:[['P','+',90],['Cy','-',90]],names:[{text:'cyclohexanone',x:180},{text:'phosphorus ylide',x:560}]},
    {pos:S1,hide:GONE,bonds:bonds(B0),lp:{Oc:2,Cy:1},charges:[['P','+',90],['Cy','-',90]],polarity:[['Cc','+'],['Oc','-']],glow:['Cy','Cc'],names:[{text:'3. ring formation',x:180}],
     arrows:[{from:'lp:Cy',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: the ylide carbon attacks the carbonyl carbon',ok:'Arrow 1 is right: the C⁻ of the ylide is the nucleophile.'},
             {from:'bond:Cc-Oc',to:'atom:P',bend:-1,h:.5,title:'Arrow 2: the C=O π electrons bond O to P',ok:'Arrow 2 is right: oxygen bonds to phosphorus, closing a four-membered ring.'}]},
    {pos:S2,hide:GONE,bonds:bonds(B2),lp:{Oc:2},glow:['Oc','P','Cy'],names:[{text:'oxaphosphetane: 4. ring breaks',x:200}],
     arrows:[{from:'bond:Cy-P',to:'bond:Cc-Cy',bend:1,h:.5,title:'Arrow 1: the C–P electrons make the new C=C',ok:'Arrow 1 is right: the C=C π bond forms where the C–P bond was.'},
             {from:'bond:Cc-Oc',to:'bond:Oc-P',bend:-1,h:.5,title:'Arrow 2: the C–O electrons make the P=O',ok:'Arrow 2 is right: P=O forms, the driving force of the reaction.'}]},
    {pos:S3,hide:GONE,bonds:bonds(B3),lp:{Oc:2},glow:['Cy'],names:[{text:'methylenecyclohexane',x:180},{text:chem('Ph_3P=O'),x:470}]}
  ],
  steps:[
    {t:'Make the ylide first',b:'<p>The Wittig reagent is made before the ketone is added, in two steps.</p><p><b>Triphenylphosphine</b> (Ph<sub>3</sub>P) has a lone pair on P. <b>Bromomethane</b> is an unhindered alkyl halide, perfect for SN2.</p>'},
    {t:'1. SN2: make the phosphonium salt',b:'<p><b>Arrow 1:</b> the P lone pair attacks the CH<sub>3</sub> carbon. <b>Arrow 2:</b> bromide leaves.</p><p>This is an ordinary SN2, so it works best on methyl and 1° halides.</p>'},
    {t:'Phosphonium salt',b:'<p>Ph<sub>3</sub>P<sup>+</sup>–CH<sub>3</sub> Br<sup>−</sup>. The + on P makes the H’s on the carbon next to it unusually acidic.</p><p>Now a strong base, <b>n-butyllithium</b>, is added.</p>'},
    {t:'2. Deprotonate: make the ylide',b:'<p><b>Arrow 1:</b> the C–Li bond of butyllithium acts as a carbanion and takes an H next to P. <b>Arrow 2:</b> the C–H electrons stay on that carbon.</p>'},
    {t:'The ylide',b:'<p>Ph<sub>3</sub>P<sup>+</sup>–CH<sub>2</sub><sup>−</sup>: the <b>ylide</b>. By-products: butane and LiBr.</p><p>Next, the ketone is added.</p>'},
    {t:'Add the ketone',b:'<p><b>Cyclohexanone</b> and the phosphorus <b>ylide</b>, Ph<sub>3</sub>P<sup>+</sup>–CH<sub>2</sub><sup>−</sup>: a + and a − on neighboring atoms.</p><p>The ylide carbon is a strong nucleophile.</p>'},
    {t:'3. The ring forms',b:'<p><b>Arrow 1:</b> the ylide carbon attacks the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons bond oxygen to phosphorus.</p><p>The product is a four-membered ring: the <b>oxaphosphetane</b>.</p><p class="note">Some textbooks show this as two steps through a <b>betaine</b> (O<sup>−</sup> and P<sup>+</sup>); the ring is the same.</p>'},
    {t:'4. The ring breaks',b:'<p>The ring splits the other way. <b>Arrow 1:</b> the C–P electrons make the new <b>C=C</b>. <b>Arrow 2:</b> the C–O electrons make <b>P=O</b>.</p><p>The very strong P=O bond is the driving force.</p>'},
    {t:'Products',b:'<p><b>Methylenecyclohexane</b>: the O of the C=O has been swapped for the ylide’s CH<sub>2</sub>. The C=C is exactly where the C=O was.</p><p>By-product: <b>triphenylphosphine oxide</b>, Ph<sub>3</sub>P=O.</p>'}
  ],
  energy:{points:[{t:0,E:.2,label:'Ph₃P + CH₃Br',below:true},{t:1,E:.2},{t:1.5,E:.75,ts:true},{t:2,E:.05,label:'salt',small:true},{t:3,E:.05},{t:3.5,E:.4,ts:true},{t:4,E:0,label:'ylide',small:true},{t:5,E:0},{t:6,E:0},{t:6.5,E:.6,ts:true,label:'TS ‡'},{t:7,E:.15,label:'oxaphosphetane',small:true},{t:7.5,E:.55,ts:true},{t:8,E:-.6,label:'products',below:true}],
    note:'',foot:'Forming the strong P=O bond makes it downhill.'},
  practice:{mistakes:{
    1:{'lp:Br>*':'Bromide is the leaving group here. The phosphorus lone pair is the nucleophile.',
       'lp:P>atom:Br':'P attacks the carbon, not the bromine. The C–Br electrons then leave with Br.',
       'bond:Br-Cy>atom:Cy':'The C–Br electrons leave with bromine.'},
    3:{'lp:Br>*':'Bromide is only a spectator now. Butyllithium is the base.',
       'bond:Cb-Li>atom:Cy':'The base takes a proton (the H), not the carbon.',
       'bond:Cy-P>*':'Keep the new C–P bond. Remove an H from the carbon next to P.',
       'bond:Cy-Hy3>atom:Cb':'The C–H electrons stay on the ylide carbon; only the proton moves.'},
    6:{'lp:Oc>atom:P':'Start at the ylide carbon: its C⁻ attacks the carbonyl carbon.',
       'lp:Cy>atom:Oc':'The ylide carbon attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go to make the new O–P bond.',
       'bond:Cy-P>*':'Not yet: the C–P bond breaks in the next step.'},
    7:{'bond:Cc-Cy>*':'Keep the new C–C bond: it becomes the C=C.',
       'bond:Cy-P>atom:Cy':'Aim the C–P electrons at the C–C bond: they become the π bond.',
       'bond:Oc-P>*':'Keep the O–P bond: it becomes P=O.',
       'bond:Cc-Oc>atom:Oc':'Aim the C–O electrons at the O–P bond: they become the P=O π bond.'}}}
};
})();
