/* Radical (peroxide) addition of HBr, anti-Markovnikov: 2-methylpropene + HBr, ROOR -> 1-bromo-2-methylpropane
   Chemistry notes
   - Same alkene and same HBr as the Markovnikov HBr page; only the peroxide changes where the Br goes.
   - Initiation: heat or light splits the weak O–O bond of the peroxide (two fishhooks) -> 2 RO•.
     RO• takes the H of H–Br (O–H is much stronger than H–Br), giving ROH + Br•.
   - Propagation 1: Br• adds to the CH2 end of the C=C, so the radical lands on the more substituted carbon (3°).
     One fishhook from Br•, one π electron toward the new C–Br bond, the other π electron stays on the other carbon.
   - Propagation 2: the 3° radical takes H from a new H–Br, giving the product and a new Br• (the chain).
   - Termination (Dec 18, added after a LibreTexts check): this chain's new Br• meets a Br• from another chain (Bc,
     shown only here) and they pair up into Br2. R• + Br• and R• + R• are named in the text.
   - Only HBr works: with HCl and HI one propagation step is too uphill, so the chain doesn't run (MONEY, Dec 11).
   - R in ROOR is drawn as "R" (a CH3 in the 3D model). Alkene flat in the page; view pitch -40 like the HBr page.
     Br• comes in from the front (wedge); the H is delivered from the back (dash). */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3, S3=Math.sqrt(3)/2;
function cl(o){var r={};for(var k in o)r[k]=o[k];return r;}
function far(c,m,avoid){var best=0,bs=-1;for(var ph=0;ph<2.1;ph+=0.05){var hs=G.tetra(c,m,.62,ph),mn=1e9;hs.forEach(function(h){avoid.forEach(function(a){mn=Math.min(mn,G.len(G.sub(h,a)));});});if(mn>bs){bs=mn;best=ph;}}return G.tetra(c,m,.62,best);}
/* alkene, flat in the page: Ca = C2 (two methyls), Cb = CH2 */
var ALK={Ca:[0,0,0],Cb:[0.87,0,0],M1:[-0.5,S3,0],M2:[-0.5,-S3,0]};
ALK.h1=G.add(ALK.Cb,G.sc([0.5,S3,0],.62)); ALK.h2=G.add(ALK.Cb,G.sc([0.5,-S3,0],.62));
/* radical: Ca flat (sp2), Cb sp3 with Br toward the viewer (it came in along the p orbital) */
function cb3(Ca,Cb,score){var best=null,bs=-1e9;for(var ph=0;ph<6.28;ph+=0.02){var hs=G.tetra(Ca,Cb,1,ph);
  hs.forEach(function(h,i){var s=score(G.sub(h,Cb));if(s>bs){bs=s;best={hs:hs,i:i};}});}
  var d=G.sub(best.hs[best.i],Cb),rest=best.hs.filter(function(_,j){return j!==best.i;}).map(function(h){return G.sub(h,Cb);});
  rest.sort(function(a,b){return b[1]-a[1];});
  return {Ba:G.add(Cb,G.sc(d,1.25)),h1:G.add(Cb,G.sc(rest[0],.62)),h2:G.add(Cb,G.sc(rest[1],.62))};}
var RAD={Ca:[0,0,0],Cb:[1,0,0],M1:[-0.5,S3,0],M2:[-0.5,-S3,0]};
Object.assign(RAD,cb3(RAD.Ca,RAD.Cb,function(d){return d[2];}));
/* product: Ca tetrahedral, new H on the dash (back face); CH2Br turned so Br sits in the page (zigzag) */
var PRD={Ca:[0,0,0],Cb:[K,0,1/3],M1:[-K/2,K*S3,1/3],M2:[-K/2,-K*S3,1/3]};
Object.assign(PRD,cb3(PRD.Ca,PRD.Cb,function(d){return d[1]-3*Math.abs(d[2]);}));
/* initiation pieces (z = 0); the alkene is hidden while these are on stage */
var O1=[-0.5,0,0],O2=[0.5,0,0],R1=[-1.0,0.87,0],R2=[1.0,-0.87,0];
var O1b=[-1.4,0,0],R1b=[-1.9,0.87,0],O2b=[1.15,0.3,0],R2b=[0.65,-0.57,0];
var Ha0=[2.4,0.3,0],Ba0=[3.65,0.3,0],Ha3=[2.0,0.3,0],Ba3=[3.6,0.6,0];
function rH(R,O,tag,s){G.tetra(O,R,.62,0.5).forEach(function(q,i){s[tag+i]=q;});}
function init(s,o){for(var k in o)s[k]=o[k];rH(s.R1,s.O1,'r1',s);rH(s.R2,s.O2,'r2',s);return s;}
/* second H–Br: parked behind, then lined up under Ca (H toward the radical) */
var Hb5=[0.35,0,-1.8],Bb5=G.add(Hb5,[1.0,0,-0.7]),Hb6=[0.3,0,-1.45],Bb6=G.add(Hb6,[1.0,0,-0.7]);
var park={Hb:G.add(Hb5,[0.7,0,0.05]),Bb:G.add(Bb5,[0.7,0,0.05])};
var INI0={O1:O1,O2:O2,R1:R1,R2:R2};
function st(sk,extra){var s=cl(sk);for(var k in extra)s[k]=extra[k];
  if(s.Ba===undefined)s.Ba=Ba0;
  if(s.Bc===undefined)s.Bc=[3.55,0.3,-2.15];
  var others=[s.Cb,s.Ba,s.Hb];
  far(s.Ca,s.M1,others.concat([s.M2])).forEach(function(p,j){s['a'+j]=p;});
  far(s.Ca,s.M2,others.concat([s.M1])).forEach(function(p,j){s['b'+j]=p;});
  return init(s,{O1:s.O1||O1,O2:s.O2||O2,R1:s.R1||R1,R2:s.R2||R2});}
var S0=st(ALK,Object.assign({Ha:Ha0,Ba:Ba0},park,INI0));
var S1=st(ALK,Object.assign({Ha:Ha0,Ba:Ba0},park,INI0));
var S2=st(ALK,Object.assign({Ha:Ha0,Ba:Ba0,O1:O1b,R1:R1b,O2:O2b,R2:R2b},park));
var S3=st(ALK,Object.assign({Ha:Ha3,Ba:Ba3,O1:O1b,R1:R1b,O2:O2b,R2:R2b},park));
var S4=st(ALK,Object.assign({Ha:Ha3,Ba:G.add(ALK.Cb,[0.55,0.2,1.7]),O1:O1b,R1:R1b,O2:O2b,R2:R2b},park));
var S5=st(RAD,{Ha:Ha3,O1:O1b,R1:R1b,O2:O2b,R2:R2b,Hb:Hb5,Bb:Bb5});
var S6=st(RAD,{Ha:Ha3,O1:O1b,R1:R1b,O2:O2b,R2:R2b,Hb:Hb6,Bb:Bb6});
var S7=st(PRD,{Ha:Ha3,O1:O1b,R1:R1b,O2:O2b,R2:R2b,Hb:[0,0,-1.45],Bb:[2.0,0.2,-2.7]});
var S8=st(PRD,{Ha:Ha3,O1:O1b,R1:R1b,O2:O2b,R2:R2b,Hb:[0,0,-1.45],Bb:[2.05,0.3,-2.15],Bc:[3.5,0.3,-2.15]});
var S9=st(PRD,{Ha:Ha3,O1:O1b,R1:R1b,O2:O2b,R2:R2b,Hb:[0,0,-1.45],Bb:[2.1,0.3,-2.15],Bc:[3.4,0.3,-2.15]});
S5.Ba=RAD.Ba; S6.Ba=RAD.Ba; S7.Ba=PRD.Ba; S8.Ba=PRD.Ba; S9.Ba=PRD.Ba;

var atoms={Ca:{el:'C',label:''},Cb:{el:'C',label:''},M1:{el:'C',label:''},M2:{el:'C',label:''},
  h1:{el:'H',skel:false},h2:{el:'H',skel:false},Ha:{el:'H'},Ba:{el:'Br'},Hb:{el:'H'},Bb:{el:'Br'},Bc:{el:'Br'},
  O1:{el:'O'},O2:{el:'O'},R1:{el:'C',label:'R'},R2:{el:'C',label:'R'}};
['a0','a1','a2','b0','b1','b2','r10','r11','r12','r20','r21','r22'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {OO, HaBa, OHa, CC, CBr, HbBb, CHb, BbBc} */
  var b=[['O1','O2',o.OO],['O1','R1',1],['O2','R2',1],['Ba','Ha',o.HaBa],['Ha','O2',o.OHa],
         ['Ca','Cb',o.CC],['Ca','M1',1,{stereo:1}],['Ca','M2',1,{stereo:1}],['Cb','h1',1],['Cb','h2',1],['Cb','Ba',o.CBr,{stereo:1}],
         ['Bb','Hb',o.HbBb],['Ca','Hb',o.CHb,{stereo:1}],['Bb','Bc',o.BbBc||0]];
  ['a0','a1','a2'].forEach(function(h){b.push(['M1',h,1]);});['b0','b1','b2'].forEach(function(h){b.push(['M2',h,1]);});
  ['r10','r11','r12'].forEach(function(h){b.push(['R1',h,1]);});['r20','r21','r22'].forEach(function(h){b.push(['R2',h,1]);});
  return b;}
var ALKX=['Ca','Cb','M1','M2','h1','h2','a0','a1','a2','b0','b1','b2'], RO1=['O1','R1','r10','r11','r12'], RO2=['O2','R2','r20','r21','r22'], HB2=['Hb','Bb'];
var nAlk={text:'2-methylpropene',x:290}, sub2='<tspan font-size="70%" dy="3">2</tspan>';
var FH=true;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Adding HBr with a peroxide (anti-Markovnikov)',
    equation:'2-methylpropene + HBr &nbsp;<span class="cond">—ROOR, hν or heat→</span>&nbsp; 1-bromo-2-methylpropane',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Radical HBr addition mechanism</b>',aria:'Animated radical chain mechanism for anti-Markovnikov addition of HBr to 2-methylpropene with a peroxide, using fishhook arrows'},
  view:{width:800,height:440,S:100,cx:300,cy:220,nameY:424,yaw:0,pitch:-40},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({OO:1,HaBa:1,OHa:0,CC:2,CBr:0,HbBb:1,CHb:0}),hide:RO1.concat(RO2,HB2),lp:{Ba:3},names:[nAlk,{text:'H–Br',x:600}]},
    {pos:S1,bonds:bonds({OO:1,HaBa:1,OHa:0,CC:2,CBr:0,HbBb:1,CHb:0}),hide:ALKX.concat(HB2),lp:{Ba:3,O1:2,O2:2},glow:['O1','O2'],
     names:[{text:'ROOR (peroxide) + heat or hν',x:300},{text:'H–Br',x:600}],
     arrows:[{from:'bond:O1-O2',to:'atom:O1',fish:FH,bend:1,h:.7,title:'Fishhook 1: one O–O electron goes to the left oxygen',ok:'Right: one of the two O–O electrons goes to each oxygen.'},
             {from:'bond:O1-O2',to:'atom:O2',fish:FH,bend:-1,h:.7,title:'Fishhook 2: the other O–O electron goes to the right oxygen',ok:'Right: the weak O–O bond splits evenly (homolysis).'}]},
    {pos:S2,bonds:bonds({OO:0,HaBa:1,OHa:0,CC:2,CBr:0,HbBb:1,CHb:0}),hide:ALKX.concat(HB2),lp:{Ba:3,O1:2,O2:2},rad:{O1:1,O2:1},glow:['Ha'],
     names:[{text:'RO•',x:150},{text:'RO• + H–Br',x:480}],
     arrows:[{from:'rad:O2',to:'atom:Ha',fish:FH,bend:1,h:.55,title:'Fishhook 1: the unpaired electron on RO• heads for the H',ok:'Right: RO• supplies one electron to the new O–H bond.'},
             {from:'bond:Ba-Ha',to:'atom:Ha',fish:FH,bend:-1,h:.6,title:'Fishhook 2: one H–Br electron goes with the H',ok:'Right: one H–Br electron completes the O–H bond.'},
             {from:'bond:Ba-Ha',to:'atom:Ba',fish:FH,bend:1,h:.6,title:'Fishhook 3: the other H–Br electron stays on bromine',ok:'Right: bromine keeps one electron and becomes Br•.'}]},
    {pos:S3,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:2,CBr:0,HbBb:1,CHb:0}),hide:ALKX.concat(HB2,RO1),lp:{Ba:3,O2:2},rad:{Ba:1},glow:['Ba'],
     names:[{text:'ROH',x:420},{text:'Br•',x:660}]},
    {pos:S4,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:2,CBr:0,HbBb:1,CHb:0}),hide:HB2.concat(RO1,RO2,['Ha']),lp:{Ba:3},rad:{Ba:1},glow:['Cb'],
     names:[{text:'2-methylpropene + Br•',x:300}],
     arrows:[{from:'rad:Ba',to:'atom:Cb',fish:FH,bend:1,h:.55,title:'Fishhook 1: Br• brings one electron to the CH₂ end',ok:'Right: Br• adds to the CH₂ end, the less substituted carbon.'},
             {from:'bond:Ca-Cb',to:'atom:Cb',fish:FH,bend:-1,h:.6,title:'Fishhook 2: one π electron completes the new C–Br bond',ok:'Right: one π electron pairs with bromine’s electron in the new C–Br bond.'},
             {from:'bond:Ca-Cb',to:'atom:Ca',fish:FH,bend:1,h:.6,title:'Fishhook 3: the other π electron stays on the more substituted carbon',ok:'Right: the other π electron stays behind on the 3° carbon: a 3° radical.'}]},
    {pos:S5,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:1,CBr:1,HbBb:1,CHb:0}),hide:RO1.concat(RO2,['Ha']),lp:{Ba:3,Bb:3},rad:{Ca:1},glow:['Ca'],
     names:[{text:'3° radical',x:250},{text:'H–Br',x:470}]},
    {pos:S6,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:1,CBr:1,HbBb:1,CHb:0}),hide:RO1.concat(RO2,['Ha']),lp:{Ba:3,Bb:3},rad:{Ca:1},glow:['Hb'],
     names:[{text:'3° radical + H–Br',x:300}],
     arrows:[{from:'rad:Ca',to:'atom:Hb',fish:FH,bend:1,h:.55,title:'Fishhook 1: the carbon radical’s electron heads for the H of H–Br',ok:'Right: the carbon supplies one electron to the new C–H bond.'},
             {from:'bond:Bb-Hb',to:'atom:Hb',fish:FH,bend:-1,h:.6,title:'Fishhook 2: one H–Br electron completes the C–H bond',ok:'Right: one H–Br electron goes into the new C–H bond.'},
             {from:'bond:Bb-Hb',to:'atom:Bb',fish:FH,bend:1,h:.6,title:'Fishhook 3: the other H–Br electron stays on bromine',ok:'Right: bromine keeps one electron: a new Br• for the chain.'}]},
    {pos:S7,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:1,CBr:1,HbBb:0,CHb:1}),hide:RO1.concat(RO2,['Ha']),lp:{Ba:3,Bb:3},rad:{Bb:1},glow:['Bb'],
     names:[{text:'1-bromo-2-methylpropane',x:290},{text:'new Br•',x:560}]},
    {pos:S8,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:1,CBr:1,HbBb:0,CHb:1}),hide:RO1.concat(RO2,['Ha']),lp:{Ba:3,Bb:3,Bc:3},rad:{Bb:1,Bc:1},glow:['Bb','Bc'],
     names:[{text:'termination: two radicals meet',x:420}],
     arrows:[{from:'rad:Bb',to:'atom:Bc',fish:FH,bend:1,h:.6,title:'Fishhook 1: one unpaired electron heads toward the other bromine',ok:'Right: each radical gives one electron to the new bond.'},
             {from:'rad:Bc',to:'atom:Bb',fish:FH,bend:-1,h:.6,title:'Fishhook 2: the other unpaired electron heads back to meet it',ok:'Right: two radicals pair up and the chain stops.'}]},
    {pos:S9,bonds:bonds({OO:0,HaBa:0,OHa:1,CC:1,CBr:1,HbBb:0,CHb:1,BbBc:1}),hide:RO1.concat(RO2,['Ha']),lp:{Ba:3,Bb:3,Bc:3},glow:['Bb','Bc'],
     names:[{text:'1-bromo-2-methylpropane',x:290},{text:'Br'+sub2+' (chain ends)',x:580}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>The same <b>2-methylpropene</b> and <b>HBr</b> as the Markovnikov page, but now with a <b>peroxide</b> (ROOR) and heat or light.</p><p>Radical arrows are <b>fishhooks</b>: each one moves <b>one electron</b>.</p>'},
    {t:'Initiation 1: split the peroxide',b:'<p>The O–O bond is weak. Heat or light breaks it <b>homolytically</b>: one fishhook to each oxygen gives <b>2 RO•</b>.</p>'},
    {t:'Initiation 2: make Br•',b:'<p>RO• takes the <b>H</b> of H–Br (the new O–H bond is much stronger than H–Br). Three fishhooks: one from RO•, two from the H–Br bond.</p>'},
    {t:'ROH and Br•',b:'<p>Now there is a <b>bromine radical</b>, Br•. It starts the chain.</p><p>Only a little peroxide is needed: each Br• runs many cycles.</p>'},
    {t:'Propagation 1: Br• adds',b:'<p>Br• adds to the <b>CH<sub>2</sub> end</b> of the C=C. One π electron joins Br’s electron in the new C–Br bond; the other stays on the other carbon.</p><p>That leaves the radical on the <b>more substituted</b> carbon: <b>3°</b>, the most stable radical. Adding to the other end would give a 1° radical.</p>'},
    {t:'3° radical',b:'<p>The radical carbon is flat (sp<sup>2</sup>) with its unpaired electron in a p orbital. Bromine is already on the <b>less substituted</b> carbon.</p><p>A new H–Br comes in.</p>'},
    {t:'Propagation 2: take an H',b:'<p>The carbon radical takes the <b>H</b> of H–Br: one fishhook from carbon, two from the H–Br bond. C–H forms and a <b>new Br•</b> is released.</p><p>The H can come from either face of the flat radical, so a new stereocenter would come out <b>racemic</b>.</p>'},
    {t:'Product and the chain',b:'<p><b>1-Bromo-2-methylpropane</b>: Br on the <b>less substituted</b> carbon (anti-Markovnikov). Without the peroxide the same reactants give 2-bromo-2-methylpropane.</p><p>The new <b>Br•</b> goes back to propagation 1.</p><p class="note"><b>Only HBr</b> does this. With HCl or HI one of the propagation steps is too uphill, so the chain doesn’t keep going and those additions stay Markovnikov.</p>'},
    {t:'Termination',b:'<p>Sometimes two radicals meet, here this chain’s Br• and one from another chain. Each gives <b>one electron</b> (two fishhooks) and they pair up, so the chain stops.</p><p>Other terminations: R• + Br• and R• + R•. They are rare because radicals are so dilute.</p>'},
    {t:'Chain over',b:'<p>Br<sub>2</sub> forms and this chain is done. A little peroxide keeps starting new chains, so the reaction keeps going.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:.9,label:'RO•',small:true},{t:2.5,E:1.0,ts:true},{t:3,E:.7,label:'Br•',small:true},{t:4,E:.7},{t:4.5,E:.85,ts:true,label:'TS ‡'},{t:5,E:.4,label:'R•',small:true},{t:6,E:.4},{t:6.5,E:.55,ts:true},{t:7,E:.1,label:'product',small:true},{t:8,E:.1},{t:9,E:-.4,label:'chain ends',below:true}],
    note:'',foot:'Initiation costs energy once; both chain steps run downhill.'},
  practice:{mistakes:{
    1:{'bond:O1-R1>*':'Break the weak O–O bond, not a C–O bond.','bond:O2-R2>*':'Break the weak O–O bond, not a C–O bond.',
       'lp:O1>*':'Start at the O–O bond; the lone pairs don’t move.','lp:O2>*':'Start at the O–O bond; the lone pairs don’t move.',
       'bond:Ba-Ha>*':'First the peroxide splits. H–Br reacts with the RO• it makes.'},
    2:{'rad:O2>atom:Ba':'RO• takes the hydrogen of H–Br, not the bromine.',
       'lp:O2>atom:Ha':'Use the unpaired electron on RO•, not a lone pair: radicals react one electron at a time.',
       'rad:O1>*':'Use the RO• next to the H–Br.',
       'bond:Ba-Ha>atom:O2':'Aim the fishhook at the H: the O–H bond forms at the hydrogen.'},
    4:{'rad:Ba>atom:Ca':'Br• adds to the CH₂ end. Then the radical sits on the more substituted carbon (3°), the more stable one.',
       'lp:Ba>atom:Cb':'Use the unpaired electron on Br•, not a lone pair.','lp:Ba>atom:Ca':'Use the unpaired electron on Br•, not a lone pair.',
       'bond:Ca-Cb>atom:Ba':'Aim at the carbon that bonds to bromine (the CH₂ end).'},
    6:{'rad:Ca>atom:Bb':'The carbon radical takes the H of H–Br, not the bromine.',
       'lp:Ba>*':'The bromine already on the chain doesn’t react again.',
       'bond:Bb-Hb>atom:Ca':'Aim the fishhook at the H: the new C–H bond forms at the hydrogen.'},
    8:{'lp:Bb>*':'Use the unpaired electrons: each radical gives one electron to the new bond.',
       'lp:Bc>*':'Use the unpaired electrons: each radical gives one electron to the new bond.'}}}
};
window.MECHANISM.states.forEach(function(st,i){if(i<8)st.hide=(st.hide||[]).concat(['Bc']);});
})();
