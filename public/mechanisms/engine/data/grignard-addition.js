/* Grignard addition: propanone + CH3MgBr (ether), then H2O workup -> 2-methylpropan-2-ol
   Chemistry notes
   - Step 1: the C–Mg bond is polarized C(δ−)–Mg(δ+), so the methyl carbon acts like a carbanion. Its C–Mg electrons
     form a new C–C bond to the δ+ carbonyl carbon while the C=O π electrons move onto O: a magnesium alkoxide
     (O− ⁺MgBr, ionic). This is the key C–C bond-forming step.
   - Step 2 is a SEPARATE workup: water (or dilute acid) protonates the alkoxide. Water can't be present during step 1:
     it would protonate the Grignard first (CH3MgBr + H2O -> CH4).
   - Propanone + CH3 gives a 3° alcohol with three identical methyls, so there is no stereocenter. The new methyl is
     drawn on a wedge (it came from the front) with O pushed to a dash; the two are splayed so both stay readable. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
var Cc=[0,0,0], O0=[0,1,0], Ma=[-0.866,-0.5,0], Mb=[0.866,-0.5,0];
var FRONT=G.norm([-0.62,0.42,0.66]), BACK=G.norm([0.45,0.6,-0.66]);
var CgP=G.add(Cc,FRONT), OP=G.add(Cc,BACK);
/* CH3–Mg–Br, linear, its carbon pointing at the carbonyl carbon from the front */
var dG=G.norm([-0.92,0.3,0.25]);
var Cg1=G.add(Cc,G.sc(FRONT,1.75)), Mg1=G.add(Cg1,G.sc(dG,1.1)), Br1=G.add(Mg1,G.sc(dG,1.25));
var sh0=[-0.45,0.05,0.1], Cg0=G.add(Cg1,sh0), Mg0=G.add(Mg1,sh0), Br0=G.add(Br1,sh0);
/* after step 1: ⁺MgBr sits beside the alkoxide O (ionic, no bond drawn) */
var Mg2=G.add(OP,[0.55,0.9,0.66]), Br2=G.add(Mg2,[1.2,0.1,0]);
/* water for the workup, lined up with O */
var u=G.norm([1,0.25,0]);
var Hw3=G.add(OP,G.sc(u,1.05)), Ow3=G.add(Hw3,G.sc(u,HL)), Hv3=G.add(Ow3,G.sc(G.norm([0.25,-0.97,0]),HL));
var Hw4=G.add(OP,G.sc(u,HL)), Ow4=G.add(Ow3,[0.55,0.1,0]), Hv4=G.add(Ow4,G.sub(Hv3,Ow3));
function mh(c,parent,pre){var t=G.tetra(parent,c,.62,0.5),r={};t.forEach(function(q,i){r[pre+i]=q;});return r;}
var stat=Object.assign({Cc:Cc,Ma:Ma,Mb:Mb},mh(Ma,Cc,'ma'),mh(Mb,Cc,'mb'));
function st(){var p={};for(var k in stat)p[k]=stat[k];for(var i=0;i<arguments.length;i++)for(var k2 in arguments[i])p[k2]=arguments[i][k2];return p;}
var W3={Hw:Hw3,Ow:Ow3,Hv:Hv3};
var S0=st({O:O0,Cg:Cg0,Mg:Mg0,Br:Br0},mh(Cg0,Mg0,'g'),W3);
var S1=st({O:O0,Cg:Cg1,Mg:Mg1,Br:Br1},mh(Cg1,Mg1,'g'),W3);
var S2=st({O:OP,Cg:CgP,Mg:Mg2,Br:Br2},mh(CgP,Cc,'g'),W3);
var S3=st({O:OP,Cg:CgP,Mg:Mg2,Br:Br2},mh(CgP,Cc,'g'),W3);
var S4=st({O:OP,Cg:CgP,Mg:Mg2,Br:Br2},mh(CgP,Cc,'g'),{Hw:Hw4,Ow:Ow4,Hv:Hv4});

var atoms={Cc:{el:'C',label:''},O:{el:'O'},Ma:{el:'C',label:''},Mb:{el:'C',label:''},Cg:{el:'C',label:'CH3',rv:'H3C'},
  Mg:{el:'Mg'},Br:{el:'Br'},Hw:{el:'H'},Ow:{el:'O'},Hv:{el:'H'}};
['ma0','ma1','ma2','mb0','mb1','mb2','g0','g1','g2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CMg, CC, OH, OwH} */
  var b=[['Cc','O',o.CO,{stereo:1}],['Cc','Ma',1],['Cc','Mb',1],['Cg','Mg',o.CMg],['Cc','Cg',o.CC,{stereo:1}],['Mg','Br',1],
         ['O','Hw',o.OH],['Ow','Hw',o.OwH],['Ow','Hv',1]];
  ['ma0','ma1','ma2'].forEach(function(h){b.push(['Ma',h,1]);});['mb0','mb1','mb2'].forEach(function(h){b.push(['Mb',h,1]);});
  ['g0','g1','g2'].forEach(function(h){b.push(['Cg',h,1]);});
  return b;}
var MGBR=['Mg','Br'], WATER=['Hw','Ow','Hv'];
var nK={text:'propanone',x:440}, nG={text:'CH<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">MgBr</tspan>',x:170};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Grignard addition to a ketone',
    equation:'propanone &nbsp;<span class="cond">—1. CH<sub>3</sub>MgBr, ether &nbsp;2. H<sub>2</sub>O→</span>&nbsp; 2-methylpropan-2-ol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols &nbsp;›&nbsp; <b>Grignard addition mechanism</b>',aria:'Animated mechanism of methylmagnesium bromide adding to propanone, then water workup'},
  view:{width:800,height:420,S:100,cx:440,cy:250,nameY:404,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CO:2,CMg:1,CC:0,OH:0,OwH:1}),hide:WATER,lp:{O:2,Br:3},names:[nG,nK]},
    {pos:S1,bonds:bonds({CO:2,CMg:1,CC:0,OH:0,OwH:1}),hide:WATER,lp:{O:2,Br:3},polarity:[['Cg','-'],['Mg','+'],['Cc','+']],glow:['Cc'],names:[nG,nK],
     arrows:[{from:'bond:Cg-Mg',to:'atom:Cc',bend:1,h:.5,title:'Arrow 1: the C–Mg electrons form a new C–C bond to the carbonyl carbon',ok:'Arrow 1 is right: the δ− methyl carbon bonds to the δ+ carbonyl carbon, using the C–Mg electrons.'},
             {from:'bond:Cc-O',to:'atom:O',bend:1,h:.5,title:'Arrow 2: the C=O π electrons move onto oxygen',ok:'Arrow 2 is right: the π electrons move onto O.'}]},
    {pos:S2,bonds:bonds({CO:1,CMg:0,CC:1,OH:0,OwH:1}),hide:WATER,lp:{O:3,Br:3},charges:[['O','-'],['Mg','+']],glow:['Cg'],names:[{text:'magnesium alkoxide',x:460}]},
    {pos:S3,bonds:bonds({CO:1,CMg:0,CC:1,OH:0,OwH:1}),hide:MGBR,lp:{O:3,Ow:2},charges:[['O','-']],glow:['Hw'],names:[{text:'alkoxide',x:440},{text:'water (workup)',x:690}],
     arrows:[{from:'lp:O',to:'atom:Hw',bend:1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the alkoxide is a strong base and takes water’s proton.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on water’s oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, leaving hydroxide.'}]},
    {pos:S4,bonds:bonds({CO:1,CMg:0,CC:1,OH:1,OwH:0}),hide:MGBR,lp:{O:2,Ow:3},charges:[['Ow','-']],names:[{text:'2-methylpropan-2-ol',x:440},{text:'hydroxide',x:710}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>In <b>CH<sub>3</sub>MgBr</b> the C–Mg bond is polarized toward carbon (C is much more electronegative than Mg), so the methyl carbon is <b>δ−</b> and acts like a carbanion: a strong nucleophile and a strong base.</p><p><b>Propanone</b>’s C=O carbon is δ+. The reaction runs in dry ether.</p>'},
    {t:'C–C bond forms',b:'<p><b>Arrow 1:</b> the C–Mg electrons form a new <b>C–C bond</b> to the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons move onto oxygen.</p><p>This is why Grignards matter: they make <b>new carbon–carbon bonds</b>.</p>'},
    {t:'Magnesium alkoxide',b:'<p>Oxygen now carries a − charge, paired with <sup>+</sup>MgBr (an ionic pair, no covalent bond). The new methyl sits on a <b>wedge</b> because it came in from the front.</p><p class="note">No water yet: water would destroy the Grignard first (CH<sub>3</sub>MgBr + H<sub>2</sub>O → CH<sub>4</sub>).</p>'},
    {t:'Workup: protonate',b:'<p>Only after the addition is complete, add <b>water</b> (or dilute acid). <b>Arrow 1:</b> the alkoxide takes a proton from water. <b>Arrow 2:</b> the O–H electrons stay on water’s oxygen.</p><p>The magnesium ends up as a Mg salt, which is washed away.</p>'},
    {t:'Product',b:'<p><b>2-Methylpropan-2-ol</b>, a <b>3°</b> alcohol: a ketone plus a Grignard gives a 3° alcohol. An aldehyde gives a 2° alcohol, and formaldehyde a 1° alcohol.</p><p>Count the R groups on the new carbinol carbon: two came from the ketone and one from the Grignard.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.75,ts:true,label:'TS₁ ‡'},{t:2,E:-.5,label:'alkoxide',below:true},{t:3,E:-.5},{t:3.5,E:-.25,ts:true,label:'TS₂'},{t:4,E:-.8,label:'alcohol',below:true}],
    note:'',foot:'Step 1 (C–C bond) is slowest; step 2 is a separate workup.'},
  practice:{mistakes:{
    1:{'bond:Cg-Mg>atom:O':'The methyl carbon bonds to the δ+ carbon, not to oxygen.',
       'bond:Cg-Mg>atom:Mg':'The C–Mg electrons leave magnesium and go with carbon to form the new C–C bond.',
       'bond:Cg-Mg>atom:Cg':'Those electrons don’t stay on the methyl: they form the new bond to the carbonyl carbon.',
       'bond:Cc-O>atom:Cc':'The π electrons move away from carbon, onto the more electronegative O.',
       'bond:Br-Mg>*':'The Mg–Br bond doesn’t change. Use the C–Mg bond: that carbon is the nucleophile.',
       'lp:O>*':'Oxygen’s lone pairs don’t move in this step.'},
    3:{'lp:O>atom:Ow':'The alkoxide takes water’s H, not its oxygen.',
       'bond:Hw-Ow>atom:Hw':'The O–H electrons stay on water’s oxygen; only the proton moves.',
       'bond:Hw-Ow>atom:O':'Start the first arrow at the alkoxide’s lone pair. The O–H electrons stay on water’s O.'}}}
};
})();
