/* Acidic ether cleavage (SN1 side): tert-butyl ethyl ether + HBr -> 2-bromo-2-methylpropane + ethanol
   Added Dec 17 (source check: Ch 13 section 01 teaches it, no player yet). Lesson example: tert-butyl ethyl ether + HBr.
   Chemistry notes
   - Step 1: the ether O takes a proton from HBr -> oxonium ion + Br-. The leaving group is now a neutral alcohol (EtOH).
   - Step 2 (slow): the C-O bond to the 3° carbon breaks -> flat tert-butyl cation + ethanol (SN1 side). The ethyl side
     never breaks here: a 1° cation is far too unstable, and SN2 at the crowded 3° carbon can't happen.
   - Step 3: Br- adds to the empty p orbital (either face; no stereocenter here).
   - Methyl/1° ethers go SN2 instead (X- attacks the less hindered carbon); excess HX turns the alcohol into R-X too.
   Drawing: the tert-butyl's two upper methyls are splayed wedge/dash (dehydration.js style); the cation is flat in the page
   with its empty p orbital toward the viewer; Br- adds from the front (lower right), so in the product Br is the wedge. */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82, T=Math.PI/180;
function n(v){return G.norm(v);}
function d(deg,len,z){return [Math.cos(deg*T)*len,Math.sin(deg*T)*len,z||0];}
function on(o,deg,len,z){return [o[0]+Math.cos(deg*T)*len,o[1]+Math.sin(deg*T)*len,z==null?o[2]:z];}
var Ct=[0,0,0];
/* ether: O lower right in the page, one methyl lower left, two up (front/back, splayed) */
var O0=d(330,1), Ce10=on(O0,30,1), Ce20=on(Ce10,330,1);
var MaE=d(210,1), MbE=n([0.45,0.55,0.7]), McE=n([-0.45,0.55,-0.7]);
/* cation: flat in the page, methyls at 30/150/270 */
var MaC=d(270,1), MbC=d(30,1), McC=d(150,1);
/* product: Br toward the viewer (lower right); methyls bend back, away from it (tetrahedral) */
var NB=n([0.45,-0.5,0.75]);
function bentBack(u){var p=n(G.sub(u,G.sc(NB,G.dot(u,NB))));return G.add(G.sc(p,0.943),G.sc(NB,-1/3));}
var MaP=bentBack(MaC), MbP=bentBack(MbC), McP=bentBack(McC), BrP=G.sc(NB,1.25);
/* HBr comes up from below the O; ethanol drifts off to the right */
var HaFar=on(O0,-30,2.0), BrFar=on(HaFar,-30,1.3);
var HaNear=on(O0,-60,1.05), BrNear=on(HaNear,-60,1.3);
var HaOx=on(O0,-90,OH), BrIon=[-1.35,-2.15,0];
var SH=[1.55,-0.35,0];   /* ethanol shift once it has left */
var BrAtt=[0.85,-1.2,1.5];
function st(o){var p={Ct:Ct};for(var k in o)p[k]=o[k];
  ['Ma','Mb','Mc'].forEach(function(m,j){G.tetra(Ct,p[m],.62,0.3+j).forEach(function(h,i){p['h'+m+i]=h;});});
  var q=G.sp3Pair(p.Ce1,p.O,p.Ce2);p.he1a=G.add(p.Ce1,G.sc(q[0],.62));p.he1b=G.add(p.Ce1,G.sc(q[1],.62));
  G.tetra(p.Ce1,p.Ce2,.62,0.4).forEach(function(h,i){p['he2'+i]=h;});
  return p;}
function grp(shift,Ha){return {O:G.add(O0,shift),Ce1:G.add(Ce10,shift),Ce2:G.add(Ce20,shift),Ha:G.add(Ha,shift)};}
function mix(a,b){var o={};for(var k in a)o[k]=a[k];for(var k2 in b)o[k2]=b[k2];return o;}
var Z=[0,0,0];
var ME={Ma:MaE,Mb:MbE,Mc:McE}, MC={Ma:MaC,Mb:MbC,Mc:McC}, MP={Ma:MaP,Mb:MbP,Mc:McP};
var S0=st(mix(ME,mix(grp(Z,HaFar),{Br:BrFar})));
var S1=st(mix(ME,mix(grp(Z,HaNear),{Br:BrNear})));
var S2=st(mix(ME,mix(grp(Z,HaOx),{Br:BrIon})));
var S4=st(mix(MC,mix(grp(SH,HaOx),{Br:BrIon})));
var S5=st(mix(MC,mix(grp(SH,HaOx),{Br:BrAtt})));
var S6=st(mix(MP,mix(grp(SH,HaOx),{Br:BrP})));

var atoms={Ct:{el:'C',label:''},Ma:{el:'C',label:''},Mb:{el:'C',label:''},Mc:{el:'C',label:''},O:{el:'O'},
  Ce1:{el:'C',label:''},Ce2:{el:'C',label:''},Ha:{el:'H'},Br:{el:'Br'}};
['Ma','Mb','Mc'].forEach(function(m){for(var i=0;i<3;i++)atoms['h'+m+i]={el:'H',skel:false};});
['he1a','he1b','he20','he21','he22'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){
  var b=[['Ct','Ma',1,{stereo:1}],['Ct','Mb',1,{stereo:1}],['Ct','Mc',1,{stereo:1}],['Ct','O',o.CO],['Ce1','O',1],['Ce1','Ce2',1],
    ['Ha','O',o.OH],['Br','Ha',o.HBr],['Ct','Br',o.CBr,{stereo:1}],
    ['Ce1','he1a',1],['Ce1','he1b',1],['Ce2','he20',1],['Ce2','he21',1],['Ce2','he22',1]];
  ['Ma','Mb','Mc'].forEach(function(m){for(var i=0;i<3;i++)b.push([m,'h'+m+i,1]);});
  return b;}
var B0={CO:1,OH:0,HBr:1,CBr:0}, B2={CO:1,OH:1,HBr:0,CBr:0}, B4={CO:0,OH:1,HBr:0,CBr:0}, B6={CO:0,OH:1,HBr:0,CBr:1};
var PORB={type:'p',at:'Ct',axis:[0,0,1],label:'empty p orbital',len:58,labelDeg:150,ldx:-50,ldy:24};
var L=300, R=600;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 13',title:'Cleaving an ether with HBr (S<sub>N</sub>1)',
    equation:'<i>tert</i>-butyl ethyl ether + HBr &nbsp;<span class="cond">→</span>&nbsp; 2-bromo-2-methylpropane + ethanol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 13 Ethers and Epoxides &nbsp;›&nbsp; <b>Ether cleavage mechanism</b>',
    aria:'Animated SN1 mechanism of ether cleavage: HBr protonates the oxygen of tert-butyl ethyl ether, the bond to the tertiary carbon breaks to give a tert-butyl cation and ethanol, and bromide adds to the cation'},
  view:{width:800,height:440,S:92,cx:320,cy:140,nameY:420,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2,Br:3},polarity:[['Ha','+'],['Br','-']],names:[{text:'<tspan font-style="italic">tert</tspan>-butyl ethyl ether',x:L},{text:'HBr',x:R}]},
    {pos:S1,bonds:bonds(B0),lp:{O:2,Br:3},polarity:[['Ha','+'],['Br','-']],glow:['O','Ha'],names:[{text:'1. protonate the ether O',x:L}],
     arrows:[{from:'lp:O',to:'atom:Ha',bend:1,h:.5,title:'Arrow 1: an O lone pair takes the proton from HBr',ok:'Arrow 1 is right: HBr is a strong acid, and ethers are weak bases.'},
             {from:'bond:Br-Ha',to:'atom:Br',bend:1,h:.5,title:'Arrow 2: the H–Br electrons go to Br',ok:'Arrow 2 is right: bromide is left behind, ready to be the nucleophile.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:1,Br:4},charges:[['O','+',30],['Br','-']],names:[{text:'oxonium ion',x:L},{text:'bromide',x:196}]},
    {pos:S2,bonds:bonds(B2),lp:{O:1,Br:4},charges:[['O','+',30],['Br','-']],glow:['Ct'],names:[{text:'2. the 3° side breaks (slow)',x:L}],
     arrows:[{from:'bond:Ct-O',to:'atom:O',bend:1,h:.5,title:'The C–O bond to the 3° carbon breaks; ethanol leaves with both electrons',ok:'Right: the bond to the 3° carbon breaks, because that gives a stable 3° carbocation.'}]},
    {pos:S4,bonds:bonds(B4),lp:{O:2,Br:4},charges:[['Ct','+',270],['Br','-']],glow:['Ct'],orbitals:[PORB],names:[{text:'<tspan font-style="italic">tert</tspan>-butyl cation (3°)',x:L},{text:'ethanol',x:R+40}]},
    {pos:S5,bonds:bonds(B4),lp:{O:2,Br:4},charges:[['Ct','+',270],['Br','-']],glow:['Ct','Br'],orbitals:[PORB],names:[{text:'3. bromide adds',x:L}],
     arrows:[{from:'lp:Br',to:'atom:Ct',bend:1,h:.4,title:'Bromide’s lone pair attacks the empty p orbital',ok:'Right: the nucleophile fills the empty p orbital of the carbocation.'}]},
    {pos:S6,bonds:bonds(B6),lp:{O:2,Br:3},glow:['Ct','Br'],names:[{text:'2-bromo-2-methylpropane',x:L},{text:'ethanol',x:R+40}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b><i>tert</i>-Butyl ethyl ether</b> and <b>HBr</b>. Ethers are unreactive: RO<sup>−</sup> is a strong base and a terrible leaving group.</p><p>Cleaving one takes a <b>strong acid with a good nucleophile</b>: HBr or HI. (HCl is too weak a nucleophile to do it well.)</p>'},
    {t:'1. Protonate the O',b:'<p><b>Arrow 1:</b> an oxygen lone pair takes the proton. <b>Arrow 2:</b> the H–Br electrons stay on bromine.</p>'},
    {t:'Oxonium ion',b:'<p>The oxygen now has three bonds and a + charge. Either C–O bond could break, and the leaving group would be a neutral <b>alcohol</b>, a good leaving group.</p><p>Which side breaks? The one that gives the more stable carbocation, or the one bromide can reach.</p>'},
    {t:'2. The 3° side breaks',b:'<p>The C–O bond to the <b>3° carbon</b> breaks, and ethanol leaves with both electrons. This is the <b>slow step</b> (S<sub>N</sub>1).</p><p class="note">The ethyl side doesn’t break: a 1° carbocation is far too unstable, and bromide can’t do S<sub>N</sub>2 on the crowded 3° carbon.</p>'},
    {t:'Carbocation',b:'<p>A flat <b>3° carbocation</b> with an empty p orbital, and a molecule of ethanol.</p>'},
    {t:'3. Bromide adds',b:'<p>Bromide’s lone pair fills the empty p orbital. It can add to either face; here both give the same product.</p>'},
    {t:'Products',b:'<p><b>2-Bromo-2-methylpropane</b> + <b>ethanol</b>.</p><p class="note">With excess HBr, the ethanol reacts too (protonate, then S<sub>N</sub>2) to give bromoethane. Methyl or 1° ethers split by S<sub>N</sub>2 instead: Br<sup>−</sup> attacks the less hindered carbon right after step 1.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.22,ts:true},{t:2,E:.12,label:'oxonium',small:true},{t:3,E:.12},{t:3.5,E:.95,ts:true,label:'TS ‡'},{t:4,E:.6,label:'C⁺',below:true},{t:5,E:.6},{t:5.5,E:.68,ts:true},{t:6,E:-.1,label:'products',below:true}],
    note:'',foot:'Step 2, breaking the C–O bond to make the carbocation, is the slow step.'},
  practice:{mistakes:{
    1:{'bond:Ct-O>atom:O':'Not yet: the leaving group would be an alkoxide (RO⁻), a strong base. Protonate the O first.',
       'lp:Br>atom:Ct':'Not yet: bromide can’t push out RO⁻. The acid has to protonate the O first.',
       'bond:Br-Ha>atom:Ha':'The H–Br electrons go to bromine; only the proton moves.',
       'lp:Br>atom:Ha':'Bromine’s lone pairs don’t take the proton: it is already bonded to it. Start from the ether O.'},
    3:{'bond:Ce1-O>atom:O':'That would make a 1° carbocation, which is far too unstable. Break the bond to the 3° carbon.',
       'lp:Br>atom:Ct':'Not here: the 3° carbon is too crowded for SN2. Let the C–O bond break first (SN1).',
       'lp:Br>atom:Ce1':'SN2 on the ethyl carbon is a fair guess, but here the tert-butyl side breaks first: it gives a stable 3° carbocation.',
       'bond:Ct-O>atom:Ct':'The C–O electrons go with oxygen: ethanol leaves as a neutral molecule.'},
    5:{'lp:Br>atom:Ma':'Bromide attacks the + carbon (the central one), not a methyl carbon.',
       'lp:O>atom:Ct':'Ethanol could add back (that just reverses step 2). Use bromide, the nucleophile that makes the product.'}}}
};
})();
