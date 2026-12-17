/* Reductive amination: cyclohexanone + CH3NH2 (H+), then NaBH3CN -> N-methylcyclohexanamine
   Added Dec 17 (source check: Ch 22 section 03 teaches it, no player yet).
   Chemistry notes
   - Stage 1: amine + C=O -> iminium ion (C=N+), losing water. Same steps as imine formation (add, proton transfers,
     water leaves); condensed here to one stop and pointed to the imine player.
   - Stage 2: cyanoborohydride delivers hydride to the iminium carbon; the C=N π electrons go to N, which loses its +.
   - NaBH3CN is too weak to reduce the ketone at this pH but reduces the more electrophilic iminium ion, so everything can
     be mixed in one pot. The new C–H is drawn on a wedge (hydride from the front face); C1 is not a stereocenter here.
   - Na+ left out. Flat ring (never chairs). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, NH=0.7;
function n(v){return G.norm(v);}
function dir(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r),Math.sin(r),z||0]);}
function at(o,v,len){return G.add(o,G.sc(Array.isArray(v)?n(v):dir(v),len));}
var ring={};for(var i=0;i<6;i++){var th=i*60*Math.PI/180;ring['C'+(i+1)]=[Math.cos(th),Math.sin(th),0];}
var ringH={};['C2','C3','C4','C5','C6'].forEach(function(id){var o=n([ring[id][0],ring[id][1],0]);
  ringH['h'+id+'a']=G.add(ring[id],G.sc(n(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+id+'b']=G.add(ring[id],G.sc(n(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));});
var C1=ring.C1;
function meH(p,P,M,ids){G.tetra(P,M,.62,0.4).forEach(function(q,k){p[ids[k]]=q;});}
function st(o){var p=Object.assign({},ring,ringH,o);meH(p,p.N,p.Cm,['m1','m2','m3']);return p;}
/* NaBH3CN: B with the H it gives (Hh), two more H's and C≡N (3D only) */
function bh3cn(B,hDir){var r={B:B,Hh:at(B,hDir,1.0)};var q=G.tetra(r.Hh,B,1.0,0.6);r.Hb1=q[0];r.Hb2=q[1];r.Cn=at(B,[0.95,-0.1,-0.3],1.25);r.Nn=at(r.Cn,[0.95,-0.1,-0.3],0.95);return r;}
/* S0: ketone + methylamine (far right); acid H+ and the B reagent hidden */
var N0=[3.3,0.9,0];
var S0=st(Object.assign({O:at(C1,0,0.85),N:N0,Hn:at(N0,70,NH),Hx:at(N0,190,NH),Cm:at(N0,-30,1),Hp:[3.3,-1.0,0]},bh3cn([2.6,2.6,0.4],[-0.4,-0.9,0.1])));
/* S1: iminium ion + water */
var Ni=at(C1,0,0.85), Ow=[2.9,-1.45,0];
var IM={N:Ni,Hn:at(Ni,-60,NH),Cm:at(Ni,60,1),O:Ow,Hx:at(Ow,150,NH),Hp:at(Ow,30,NH)};
var S1=st(Object.assign({},IM,bh3cn([2.6,2.6,0.4],[-0.4,-0.9,0.1])));
/* S2: cyanoborohydride over the front face of C1 */
var B2=[1.1,2.05,0.85], S2=st(Object.assign({},IM,bh3cn(B2,[-0.05,-0.75,-0.15])));
/* S3: amine; the delivered H on C1 (wedge), N bent slightly back */
var Np=at(C1,[0.92,-0.1,-0.38],0.9);
var S3=st(Object.assign({},IM,{N:Np,Hn:at(Np,[0.3,-0.9,0.1],NH),Cm:at(Np,[0.75,0.6,-0.2],1)},bh3cn([2.55,1.75,0.3],[-0.5,-0.8,0.2]),{Hh:at(C1,[0.12,0.45,0.88],HL)}));

var atoms={O:{el:'O'},N:{el:'N'},Hn:{el:'H'},Hx:{el:'H'},Hp:{el:'H'},Cm:{el:'C',label:''},m1:{el:'H',skel:false},m2:{el:'H',skel:false},m3:{el:'H',skel:false},
  B:{el:'B',label:'BH2CN',rv:'NCH2B',attach:'Hh'},Hh:{el:'H'},Hb1:{el:'H',skel:false},Hb2:{el:'H',skel:false},Cn:{el:'C',skel:false},Nn:{el:'N',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var k in ringH)atoms[k]={el:'H',skel:false};
function bonds(o){ /* o: {CO, CN, NHx, OHx, OHp, BH, CH} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
    ['C1','O',o.CO],['C1','N',o.CN],['Hn','N',1],['Cm','N',1],['Hx','N',o.NHx],['Hx','O',o.OHx],['Hp','O',o.OHp],
    ['B','Hh',o.BH],['C1','Hh',o.CH,{stereo:1}],['B','Hb1',1],['B','Hb2',1],['B','Cn',1],['Cn','Nn',3],['Cm','m1',1],['Cm','m2',1],['Cm','m3',1]];
  ['C2','C3','C4','C5','C6'].forEach(function(id){b.push([id,'h'+id+'a',1]);b.push([id,'h'+id+'b',1]);});
  return b;}
var B0={CO:2,CN:0,NHx:1,OHx:0,OHp:0,BH:1,CH:0}, B1={CO:0,CN:2,NHx:0,OHx:1,OHp:1,BH:1,CH:0}, B3=Object.assign({},B1,{CN:1,BH:0,CH:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var BG=['B','Hh','Hb1','Hb2','Cn','Nn'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 22',title:'Reductive amination',
    equation:'cyclohexanone + CH<sub>3</sub>NH<sub>2</sub> &nbsp;<span class="cond">—H<sup>+</sup>; NaBH<sub>3</sub>CN→</span>&nbsp; <i>N</i>-methylcyclohexanamine',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 22 Amines &nbsp;›&nbsp; <b>Reductive amination mechanism</b>',
    aria:'Animated mechanism of reductive amination: cyclohexanone and methylamine form an iminium ion, then sodium cyanoborohydride delivers a hydride to the iminium carbon, giving N-methylcyclohexanamine'},
  view:{width:800,height:440,S:88,cx:260,cy:245,nameY:426,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2,N:1},hide:BG.concat(['Hp']),names:[{text:'cyclohexanone',x:260},{text:chem('CH_3NH_2 (H^+ cat.)'),x:560}]},
    {pos:S1,bonds:bonds(B1),lp:{O:2},charges:[['N','+',90]],hide:BG,glow:['C1','N'],names:[{text:'iminium ion',x:300},{text:chem('H_2O'),x:540}]},
    {pos:S2,bonds:bonds(B1),lp:{O:2},charges:[['N','+',90],['B','-',180]],glow:['Hh','C1'],names:[{text:'hydride adds to the C=N⁺ carbon',x:330}],
     arrows:[{from:'bond:B-Hh',to:'atom:C1',bend:1,h:.5,title:'Arrow 1: the B–H electrons go to the iminium carbon as a hydride',ok:'Arrow 1 is right: hydride adds to the electron-poor carbon of C=N⁺.'},
             {from:'bond:C1-N',to:'atom:N',bend:1,h:.55,title:'Arrow 2: the C=N π electrons move onto nitrogen',ok:'Arrow 2 is right: N loses its + charge.'}]},
    {pos:S3,bonds:bonds(B3),lp:{O:2,N:1},glow:['C1','Hh','N'],names:[{text:'N-methylcyclohexanamine (2° amine)',x:280},{text:chem('BH_2CN'),x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> and <b>methylamine</b>, with a little acid. NaBH<sub>3</sub>CN is in the same flask.</p>'},
    {t:'Iminium ion',b:'<p>The amine and the C=O form an <b>iminium ion</b> (C=N<sup>+</sup>) and lose water. These are the same steps as imine formation: watch them in the <b>Imine formation</b> player.</p><p>At this pH the N stays protonated, so the C=N<sup>+</sup> carbon is very electron-poor.</p>'},
    {t:'Hydride adds',b:'<p><b>Arrow 1:</b> cyanoborohydride gives a hydride (H<sup>−</sup>) to the iminium carbon. <b>Arrow 2:</b> the C=N π electrons move onto N.</p><p class="note">NaBH<sub>3</sub>CN is a weak hydride donor (the CN pulls electron density from B). It reduces the iminium ion but leaves the ketone alone, so everything can go in one pot.</p>'},
    {t:'Product',b:'<p><b><i>N</i>-Methylcyclohexanamine</b>, a 2° amine. The C=O became C–N, and the new C–H came from NaBH<sub>3</sub>CN.</p><p>Choose the amine for the product you want: NH<sub>3</sub> → 1°, RNH<sub>2</sub> → 2°, R<sub>2</sub>NH → 3°.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:.25,label:'iminium',small:true},{t:2,E:.25},{t:2.5,E:.7,ts:true,label:'TS ‡'},{t:3,E:-.6,label:'amine',below:true}],
    note:'',foot:'Iminium formation is reversible; the hydride step pulls it to the amine.'},
  practice:{mistakes:{
    2:{'bond:B-Hh>atom:N':'Hydride adds to the carbon of C=N⁺, not to nitrogen.',
       'bond:C1-N>atom:C1':'The π electrons move onto N, cancelling its + charge.',
       'lp:N>*':'The iminium N has no lone pair: it has four bonds and a +.'}}}
};
})();
