/* Radical bromination: 2-methylpropane + Br2, hν -> 2-bromo-2-methylpropane (+ HBr)
   Chemistry notes
   - Fishhook (one-electron) arrows throughout: radicals make and break bonds one electron from each partner.
   - Initiation: light splits Br–Br homolytically (weakest bond, ~46 kcal/mol) into two Br•.
   - Propagation 1 (rate-determining, endothermic for Br): Br• abstracts the 3° H, giving the most stable radical,
     tert-butyl (3°). Late, radical-like transition state (Hammond) -> bromination is very selective for 3° C–H.
   - Propagation 2: the tert-butyl radical takes Br from a new Br2, giving the product and a new Br• (the chain).
   - Termination (Dec 18, added after a LibreTexts check): the new Br• meets the other Br• from initiation and they pair
     up into Br2 (two fishhooks to the new bond). R• + Br• and R• + R• are named in the text.
   - Same carbon skeleton and view as the E2/HBr pages: the three methyls tilt toward the viewer, the C–H (later C–Br)
     points away (dash). The radical is flat (sp2, unpaired electron in the p orbital). */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, S3=Math.sqrt(3)/2;
function cl(o){var r={};for(var k in o)r[k]=o[k];return r;}
var TET={Cq:[0,0,0],M1:[K,0,1/3],M2:[-K/2,K*S3,1/3],M3:[-K/2,-K*S3,1/3]};
var FLAT={Cq:[0,0,0],M1:[1,0,0],M2:[-0.5,S3,0],M3:[-0.5,-S3,0]};
function far(c,m,avoid){var best=0,bs=-1;for(var ph=0;ph<2.1;ph+=0.05){var hs=G.tetra(c,m,.62,ph),mn=1e9;hs.forEach(function(h){avoid.forEach(function(a){mn=Math.min(mn,G.len(G.sub(h,a)));});});if(mn>bs){bs=mn;best=ph;}}return G.tetra(c,m,.62,best);}
function withH(sk,extra){var s=cl(sk);for(var k in extra)s[k]=extra[k];
  ['M1','M2','M3'].forEach(function(m,i){var others=['M1','M2','M3'].filter(function(x){return x!==m;}).map(function(x){return s[x];});
    far(s.Cq,s[m],others.concat([s.Ht])).forEach(function(p,j){s['h'+(i+1)+j]=p;});});
  return s;}
var HtA=[0,0,-1.2];
/* initiation Br2 to the right; second Br2 (for propagation 2) comes in later from below */
var Ba0=[2.5,0.3,0], Bb0=[3.8,0.3,0], Ba2=[2.25,0.1,-0.55], Bb2=[4.25,0.5,0.35];
var Ba3=[0.3,0,-2.6];
var Ht4=[2.0,1.0,0.3], Ba4=[3.05,1.0,0.3];
var Bc5=[0.3,0,-2.2], Bd5=G.add(Bc5,[1.0,0,-0.75]), Bc4=G.add(Bc5,[0.7,0,0.05]), Bd4=G.add(Bd5,[0.7,0,0.05]);
var Bd6=[1.9,0,-2.9];
var park={Bc:Bc4,Bd:Bd4};
var S0=withH(TET,Object.assign({Ht:HtA,Ba:Ba0,Bb:Bb0},park));
var S1=S0;
var S2=withH(TET,Object.assign({Ht:HtA,Ba:Ba2,Bb:Bb2},park));
var S3=withH(TET,Object.assign({Ht:HtA,Ba:Ba3,Bb:Bb2},park));
var S4=withH(FLAT,{Ht:Ht4,Ba:Ba4,Bb:Bb2,Bc:Bc4,Bd:Bd4});
var S5=withH(FLAT,{Ht:Ht4,Ba:Ba4,Bb:Bb2,Bc:Bc5,Bd:Bd5});
var S6=withH(TET,{Ht:Ht4,Ba:Ba4,Bb:Bb2,Bc:[0,0,-1.55],Bd:Bd6});
/* termination: the other Br• from initiation drifts back in and pairs with the new one */
var S7=withH(TET,{Ht:Ht4,Ba:Ba4,Bb:[3.75,0,-2.6],Bc:[0,0,-1.55],Bd:[2.25,0,-2.6]});
var S8=withH(TET,{Ht:Ht4,Ba:Ba4,Bb:[3.5,0,-2.6],Bc:[0,0,-1.55],Bd:[2.2,0,-2.6]});

var atoms={Cq:{el:'C',label:''},M1:{el:'C',label:''},M2:{el:'C',label:''},M3:{el:'C',label:''},Ht:{el:'H'},
  Ba:{el:'Br'},Bb:{el:'Br'},Bc:{el:'Br'},Bd:{el:'Br'}};
for(var i=1;i<=3;i++)for(var j=0;j<3;j++)atoms['h'+i+j]={el:'H',skel:false};
function bonds(o){ /* o: {BaBb, CH, HBr, BcBd, CBr, BbBd} */
  var b=[['Cq','M1',1,{stereo:1}],['Cq','M2',1,{stereo:1}],['Cq','M3',1,{stereo:1}],['Cq','Ht',o.CH,{stereo:1}],
         ['Ba','Bb',o.BaBb],['Ht','Ba',o.HBr],['Bc','Bd',o.BcBd],['Cq','Bc',o.CBr,{stereo:1}],['Bb','Bd',o.BbBd||0]];
  for(var i2=1;i2<=3;i2++)for(var j2=0;j2<3;j2++)b.push(['M'+i2,'h'+i2+j2,1]);
  return b;}
var BR2B=['Bc','Bd'];
var nAlk={text:'2-methylpropane',x:270};
var FH=true;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 10',title:'Radical bromination: a chain reaction',
    equation:'2-methylpropane + Br<sub>2</sub> &nbsp;<span class="cond">—hν→</span>&nbsp; 2-bromo-2-methylpropane + HBr',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 10 Radical Reactions &nbsp;›&nbsp; <b>Radical bromination mechanism</b>',aria:'Animated radical chain mechanism for brominating 2-methylpropane with fishhook arrows'},
  view:{width:800,height:440,S:100,cx:290,cy:172,nameY:424,yaw:0,pitch:-40},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({BaBb:1,CH:1,HBr:0,BcBd:1,CBr:0}),hide:BR2B,lp:{Ba:3,Bb:3},names:[nAlk,{text:'Br<tspan font-size="70%" dy="3">2</tspan>',x:610}]},
    {pos:S1,bonds:bonds({BaBb:1,CH:1,HBr:0,BcBd:1,CBr:0}),hide:BR2B,lp:{Ba:3,Bb:3},glow:['Ba','Bb'],names:[nAlk,{text:'Br<tspan font-size="70%" dy="3">2</tspan> + light (hν)',x:610}],
     arrows:[{from:'bond:Ba-Bb',to:'atom:Ba',fish:FH,bend:1,h:.7,title:'Fishhook 1: one Br–Br electron goes to the left bromine',ok:'Right: one of the two bonding electrons goes to each bromine.'},
             {from:'bond:Ba-Bb',to:'atom:Bb',fish:FH,bend:-1,h:.7,title:'Fishhook 2: the other Br–Br electron goes to the right bromine',ok:'Right: the bond splits evenly, one electron each (homolysis).'}]},
    {pos:S2,bonds:bonds({BaBb:0,CH:1,HBr:0,BcBd:1,CBr:0}),hide:BR2B,lp:{Ba:3,Bb:3},rad:{Ba:1,Bb:1},glow:['Ba','Bb'],names:[nAlk,{text:'2 Br• (initiation)',x:610}]},
    {pos:S3,bonds:bonds({BaBb:0,CH:1,HBr:0,BcBd:1,CBr:0}),hide:BR2B.concat(['Bb']),lp:{Ba:3},rad:{Ba:1},glow:['Ht'],names:[{text:'2-methylpropane + Br•',x:290}],
     arrows:[{from:'rad:Ba',to:'atom:Ht',fish:FH,bend:1,h:.55,title:'Fishhook 1: the unpaired electron on Br• pairs up toward the H',ok:'Right: Br• supplies one electron to the new H–Br bond.'},
             {from:'bond:Cq-Ht',to:'atom:Ht',fish:FH,bend:-1,h:.6,title:'Fishhook 2: one C–H electron goes to the H, completing H–Br',ok:'Right: one C–H electron goes with the H into the new H–Br bond.'},
             {from:'bond:Cq-Ht',to:'atom:Cq',fish:FH,bend:1,h:.6,title:'Fishhook 3: the other C–H electron stays on carbon',ok:'Right: the other electron stays on carbon, making the radical.'}]},
    {pos:S4,bonds:bonds({BaBb:0,CH:0,HBr:1,BcBd:1,CBr:0}),hide:['Bb'],lp:{Ba:3,Bc:3,Bd:3},rad:{Cq:1},glow:['Cq'],
     names:[{text:'3° radical + Br<tspan font-size="70%" dy="3">2</tspan>',x:300},{text:'HBr',x:640}]},
    {pos:S5,bonds:bonds({BaBb:0,CH:0,HBr:1,BcBd:1,CBr:0}),hide:['Bb'],lp:{Ba:3,Bc:3,Bd:3},rad:{Cq:1},glow:['Bc'],
     names:[{text:'3° radical + Br<tspan font-size="70%" dy="3">2</tspan>',x:300},{text:'HBr',x:640}],
     arrows:[{from:'rad:Cq',to:'atom:Bc',fish:FH,bend:1,h:.55,title:'Fishhook 1: the carbon radical’s electron heads for the near Br',ok:'Right: the carbon supplies one electron to the new C–Br bond.'},
             {from:'bond:Bc-Bd',to:'atom:Bc',fish:FH,bend:-1,h:.65,title:'Fishhook 2: one Br–Br electron completes the C–Br bond',ok:'Right: one Br–Br electron goes into the new C–Br bond.'},
             {from:'bond:Bc-Bd',to:'atom:Bd',fish:FH,bend:1,h:.65,title:'Fishhook 3: the other Br–Br electron stays on the far Br',ok:'Right: the far Br keeps one electron and becomes a new Br•.'}]},
    {pos:S6,bonds:bonds({BaBb:0,CH:0,HBr:1,BcBd:0,CBr:1}),hide:['Bb'],lp:{Ba:3,Bc:3,Bd:3},rad:{Bd:1},glow:['Bd'],
     names:[{text:'2-bromo-2-methylpropane',x:270},{text:'new Br•',x:500},{text:'HBr',x:640}]},
    {pos:S7,bonds:bonds({BaBb:0,CH:0,HBr:1,BcBd:0,CBr:1}),lp:{Ba:3,Bb:3,Bc:3,Bd:3},rad:{Bb:1,Bd:1},glow:['Bb','Bd'],
     names:[{text:'termination: two radicals meet',x:420}],
     arrows:[{from:'rad:Bd',to:'atom:Bb',fish:FH,bend:1,h:.6,title:'Fishhook 1: one unpaired electron heads toward the other bromine',ok:'Right: each radical gives one electron to the new bond.'},
             {from:'rad:Bb',to:'atom:Bd',fish:FH,bend:-1,h:.6,title:'Fishhook 2: the other unpaired electron heads back to meet it',ok:'Right: two radicals pair up and the chain stops.'}]},
    {pos:S8,bonds:bonds({BaBb:0,CH:0,HBr:1,BcBd:0,CBr:1,BbBd:1}),lp:{Ba:3,Bb:3,Bc:3,Bd:3},glow:['Bb','Bd'],
     names:[{text:'2-bromo-2-methylpropane',x:270},{text:'Br<tspan font-size="70%" dy="3">2</tspan> (chain ends)',x:470},{text:'HBr',x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylpropane</b> has nine 1° C–H’s and one 3° C–H. <b>Br<sub>2</sub></b> has a weak Br–Br bond (about 46 kcal/mol).</p><p>Radical arrows are <b>fishhooks</b> (one barb): each one moves <b>one electron</b>.</p>'},
    {t:'Initiation: light splits Br₂',b:'<p>Light (hν) breaks Br–Br <b>homolytically</b>: one electron goes to each Br. <b>Two fishhooks</b>, one from the bond to each bromine.</p>'},
    {t:'Two bromine radicals',b:'<p>Each <b>Br•</b> has 7 valence electrons: three lone pairs and one <b>unpaired electron</b>. It badly wants one more.</p><p>Initiation happens only rarely: each Br• starts a long chain.</p>'},
    {t:'Propagation 1: take an H',b:'<p>Br• pulls off the <b>3° H</b>. Three fishhooks: one from Br•, two from the C–H bond. H–Br forms and the carbon keeps one electron.</p><p>This step is <b>uphill</b> for bromine and slowest, so its transition state looks like the radical (Hammond). The more stable radical wins: <b>3° &gt; 2° &gt; 1°</b>.</p>'},
    {t:'tert-Butyl radical',b:'<p>The 3° radical is flat (sp<sup>2</sup>), with the unpaired electron in a p orbital. Three alkyl groups stabilize it by hyperconjugation.</p><p>A new Br<sub>2</sub> molecule comes in.</p>'},
    {t:'Propagation 2: take a Br',b:'<p>The carbon radical pulls a Br off Br<sub>2</sub>: one fishhook from carbon, two from the Br–Br bond. C–Br forms and the far Br leaves as a <b>new Br•</b>.</p><p>Bromine adds from one face of the flat radical, so a new stereocenter would come out <b>racemic</b>.</p>'},
    {t:'Product and the chain',b:'<p><b>2-Bromo-2-methylpropane</b>, almost the only product. The new <b>Br•</b> goes back to propagation 1: thousands of cycles per initiation.</p>'},
    {t:'Termination',b:'<p>Radicals are rare, but sometimes two meet. Each gives <b>one electron</b> (two fishhooks) and they pair up into a bond, so the chain stops.</p><p>Here Br• + Br• gives Br<sub>2</sub>. The other terminations: R• + Br• → R–Br, and R• + R• → R–R (a small side product).</p>'},
    {t:'Chain over',b:'<p>No radicals left, so this chain is done. Light keeps making a few new Br• to start new chains.</p><p class="note">Overall: initiation once, propagation thousands of times, termination once.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.85,label:'Br•',small:true},{t:3,E:.85},{t:3.5,E:1.25,ts:true,label:'TS ‡'},{t:4,E:1.05,label:'R•',small:true},{t:5,E:1.05},{t:5.5,E:1.15,ts:true},{t:6,E:.55,label:'product',small:true},{t:7,E:.55},{t:8,E:-.1,label:'chain ends',below:true}],
    note:'',foot:'Taking the H (propagation 1) is uphill and slowest.'},
  practice:{mistakes:{
    1:{'lp:Ba>*':'Light breaks the Br–Br bond. Start at the bond; the lone pairs don’t move.',
       'lp:Bb>*':'Light breaks the Br–Br bond. Start at the bond; the lone pairs don’t move.'},
    3:{'rad:Ba>atom:Cq':'Bromine takes the hydrogen, not the carbon: this is H abstraction.',
       'lp:Ba>atom:Ht':'Use the unpaired electron on Br•, not a lone pair: radicals react one electron at a time.',
       'bond:Cq-M1>*':'Break the C–H bond that points at bromine.','bond:Cq-M2>*':'Break the C–H bond that points at bromine.','bond:Cq-M3>*':'Break the C–H bond that points at bromine.',
       'bond:Cq-Ht>atom:Ba':'Aim the fishhook at the H: the H–Br bond forms at the hydrogen.'},
    5:{'rad:Cq>atom:Bd':'The radical bonds to the near bromine of Br₂.',
       'lp:Bc>*':'Start at the Br–Br bond or the carbon radical; lone pairs don’t move here.',
       'lp:Bd>*':'Start at the Br–Br bond or the carbon radical; lone pairs don’t move here.'},
    7:{'lp:Bb>*':'Use the unpaired electrons: each radical gives one electron to the new bond.',
       'lp:Bd>*':'Use the unpaired electrons: each radical gives one electron to the new bond.'}}}
};
})();
