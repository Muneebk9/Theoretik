/* Hydride reduction: butan-2-one + NaBH4 (CH3OH) -> butan-2-ol (racemic)
   Chemistry notes
   - Step 1: a B–H bond of borohydride delivers hydride (H with both electrons) to the δ+ carbonyl carbon; the C=O π
     electrons move onto O, giving an alkoxide. BH4- becomes BH3 (it goes on to react with the solvent).
   - Step 2: the alkoxide takes a proton from the solvent, methanol, giving the alcohol and methoxide.
   - Hydride can add to either face of the flat C=O, so a new stereocenter comes out racemic. Here it adds from the
     front: H on a wedge, O pushed to a dash.
   - Geometry: the H and O on the new sp3 carbon are splayed (H up-left, O up-right) so both stay readable in the flat
     drawing, like the SN1 ring page. Na+ is a spectator and is not drawn. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
var Cc=[0,0,0], O0=[0,1,0], Ma=[-0.866,-0.5,0], Ce=[0.866,-0.5,0], Cf=[1.732,0,0];
var FRONT=G.norm([-0.45,0.6,0.66]), BACK=G.norm([0.45,0.6,-0.66]);
var HtP=G.add(Cc,G.sc(FRONT,.75)), OP=G.add(Cc,BACK);
/* borohydride: the H that moves (Ht) points at the carbonyl carbon from the front, B behind it up-left */
var Ht1=G.add(Cc,G.sc(FRONT,1.55)), B1=G.add(Ht1,G.sc(G.norm([-0.55,0.65,0.35]),.95));
var B0=G.add(B1,[-0.75,0.15,0.2]), Ht0=G.add(B0,G.sub(Ht1,B1));
var B2=G.add(B1,[-0.35,0.35,0.2]);
function bhPlanar(B){var r={};[120,240,0].forEach(function(d,i){var a=d*Math.PI/180;r['hb'+(i+1)]=G.add(B,[.62*Math.cos(a),.62*Math.sin(a),0]);});return r;}   /* BH3 is trigonal planar */
function bh(B,Ht){var t=G.tetra(Ht,B,.62,0.3);return {hb1:t[0],hb2:t[1],hb3:t[2]};}
/* methanol: lined up with the alkoxide O (in its plane, z of the product O) */
var u=G.norm([1,0.3,0]);
var Hm3=G.add(OP,G.sc(u,1.05)), Om3=G.add(Hm3,G.sc(u,HL));
var Hm4=G.add(OP,G.sc(u,HL)), Om4=G.add(Om3,[0.55,0.1,0]);
function meth(Om){var Mm=G.add(Om,G.sc(G.norm([0.45,-0.89,0]),1));var t=G.tetra(Om,Mm,.62,0.4);return {Om:Om,Mm:Mm,mm0:t[0],mm1:t[1],mm2:t[2]};}
/* alkyl H's (3D only) */
var maH=G.tetra(Cc,Ma,.62,0.5), cfH=G.tetra(Ce,Cf,.62,0.5), ceP=G.sp3Pair(Ce,Cc,Cf);
var stat={Cc:Cc,Ma:Ma,Ce:Ce,Cf:Cf,ma0:maH[0],ma1:maH[1],ma2:maH[2],hf0:cfH[0],hf1:cfH[1],hf2:cfH[2],
  he1:G.add(Ce,G.sc(ceP[0],.62)),he2:G.add(Ce,G.sc(ceP[1],.62))};
function st(){var p={};for(var k in stat)p[k]=stat[k];for(var i=0;i<arguments.length;i++)for(var k2 in arguments[i])p[k2]=arguments[i][k2];return p;}
var S0=st({O:O0,Ht:Ht0,B:B0},bh(B0,Ht0),{Hm:Hm3},meth(Om3));
var S1=st({O:O0,Ht:Ht1,B:B1},bh(B1,Ht1),{Hm:Hm3},meth(Om3));
var S2=st({O:OP,Ht:HtP,B:B2},bhPlanar(B2),{Hm:Hm3},meth(Om3));
var S3=st({O:OP,Ht:HtP,B:B2},bhPlanar(B2),{Hm:Hm3},meth(Om3));
var S4=st({O:OP,Ht:HtP,B:B2},bhPlanar(B2),{Hm:Hm4},meth(Om4));

var atoms={Cc:{el:'C',label:''},O:{el:'O'},Ma:{el:'C',label:''},Ce:{el:'C',label:''},Cf:{el:'C',label:''},Ht:{el:'H'},
  B:{el:'B',label:'BH3',rv:'H3B',attach:'Ht'},Hm:{el:'H'},Om:{el:'O'},Mm:{el:'C',label:'CH3',rv:'H3C',attach:'Om'}};
['hb1','hb2','hb3','mm0','mm1','mm2','ma0','ma1','ma2','hf0','hf1','hf2','he1','he2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, BH, CH, OH, OmH} */
  var b=[['Cc','O',o.CO,{stereo:1}],['Cc','Ma',1],['Cc','Ce',1],['Ce','Cf',1],['B','Ht',o.BH],['Cc','Ht',o.CH,{stereo:1}],
         ['B','hb1',1],['B','hb2',1],['B','hb3',1],['O','Hm',o.OH],['Om','Hm',o.OmH],['Om','Mm',1],
         ['Mm','mm0',1],['Mm','mm1',1],['Mm','mm2',1],['Ma','ma0',1],['Ma','ma1',1],['Ma','ma2',1],['Cf','hf0',1],['Cf','hf1',1],['Cf','hf2',1],['Ce','he1',1],['Ce','he2',1]];
  return b;}
var BH3=['B','hb1','hb2','hb3'], MEOH=['Hm','Om','Mm','mm0','mm1','mm2'];
var nK={text:'butan-2-one',x:380}, nB={text:'borohydride (NaBH<tspan font-size="70%" dy="3">4</tspan><tspan dy="-3">)</tspan>',x:150};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Reducing a ketone with NaBH<sub>4</sub>',
    equation:'butan-2-one &nbsp;<span class="cond">—NaBH<sub>4</sub>, CH<sub>3</sub>OH→</span>&nbsp; butan-2-ol (racemic)',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols &nbsp;›&nbsp; <b>NaBH<sub>4</sub> reduction mechanism</b>',aria:'Animated mechanism of sodium borohydride reducing butan-2-one to butan-2-ol'},
  view:{width:800,height:420,S:100,cx:390,cy:255,nameY:404,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CO:2,BH:1,CH:0,OH:0,OmH:1}),hide:MEOH,lp:{O:2},charges:[['B','-']],names:[nB,nK]},
    {pos:S1,bonds:bonds({CO:2,BH:1,CH:0,OH:0,OmH:1}),hide:MEOH,lp:{O:2},charges:[['B','-']],polarity:[['Cc','+'],['O','-']],glow:['Cc'],names:[nB,nK],
     arrows:[{from:'bond:B-Ht',to:'atom:Cc',bend:1,h:.5,title:'Arrow 1: a B–H bond delivers hydride to the carbonyl carbon',ok:'Arrow 1 is right: hydride (H with both B–H electrons) adds to the δ+ carbon.'},
             {from:'bond:Cc-O',to:'atom:O',bend:1,h:.5,title:'Arrow 2: the C=O π electrons move onto oxygen',ok:'Arrow 2 is right: the π electrons move onto the electronegative O.'}]},
    {pos:S2,bonds:bonds({CO:1,BH:0,CH:1,OH:0,OmH:1}),hide:MEOH,lp:{O:3},charges:[['O','-']],glow:['O'],names:[{text:'alkoxide',x:420},{text:'BH<tspan font-size="70%" dy="3">3</tspan>',x:150}]},
    {pos:S3,bonds:bonds({CO:1,BH:0,CH:1,OH:0,OmH:1}),hide:BH3,lp:{O:3,Om:2},charges:[['O','-']],glow:['Hm'],names:[{text:'alkoxide',x:400},{text:'methanol',x:640}],
     arrows:[{from:'lp:O',to:'atom:Hm',bend:1,h:.5,title:'Arrow 1: the alkoxide takes the O–H proton of methanol',ok:'Arrow 1 is right: the alkoxide is a base and takes methanol’s proton.'},
             {from:'bond:Hm-Om',to:'atom:Om',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on methanol’s oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, giving methoxide.'}]},
    {pos:S4,bonds:bonds({CO:1,BH:0,CH:1,OH:1,OmH:0}),hide:BH3,lp:{O:2,Om:3},charges:[['Om','-']],names:[{text:'butan-2-ol',x:400},{text:'methoxide',x:660}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Butan-2-one</b>: the C=O carbon is δ+ (O pulls the electrons). <b>Borohydride</b>, BH<sub>4</sub><sup>−</sup> from NaBH<sub>4</sub>, carries four B–H bonds whose electrons it can hand over as <b>hydride</b>, H<sup>−</sup>.</p><p>The solvent, methanol, will supply a proton at the end.</p>'},
    {t:'Hydride adds',b:'<p><b>Arrow 1:</b> a B–H bond delivers hydride to the <b>carbonyl carbon</b>. <b>Arrow 2:</b> the C=O π electrons move onto <b>oxygen</b>.</p><p>Here hydride comes in from the <b>front</b>, so the new H ends up on a wedge.</p>'},
    {t:'Alkoxide',b:'<p>The carbon is now sp<sup>3</sup>: H on a <b>wedge</b>, O<sup>−</sup> pushed back to a <b>dash</b>. The negative charge sits on oxygen: an <b>alkoxide</b>.</p><p class="note">The leftover BH<sub>3</sub> keeps reacting (with the solvent or more ketone), so one NaBH<sub>4</sub> can reduce several ketones.</p>'},
    {t:'Protonate',b:'<p><b>Arrow 1:</b> the alkoxide takes the O–H proton of <b>methanol</b>. <b>Arrow 2:</b> the O–H electrons stay on methanol’s oxygen.</p><p class="note">With LiAlH<sub>4</sub> this proton comes from a separate water workup, because LiAlH<sub>4</sub> reacts violently with water and alcohols.</p>'},
    {t:'Product',b:'<p><b>Butan-2-ol</b>, a 2° alcohol: ketones give <b>2°</b> alcohols, aldehydes give <b>1°</b>.</p><p>Hydride could just as well add from the back of the flat C=O. That gives the mirror image, so the new stereocenter comes out <b>racemic</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.8,ts:true,label:'TS₁ ‡'},{t:2,E:-.3,label:'alkoxide',below:true},{t:3,E:-.3},{t:3.5,E:.05,ts:true,label:'TS₂'},{t:4,E:-.6,label:'alcohol',below:true}],
    note:'',foot:'Hydride addition (step 1) is the slow step.'},
  practice:{mistakes:{
    1:{'bond:B-Ht>atom:O':'Hydride adds to the δ+ carbon, not to oxygen.',
       'bond:B-Ht>atom:B':'The B–H electrons leave boron with the hydrogen; they go to the carbonyl carbon.',
       'bond:Cc-O>atom:Cc':'The π electrons move away from carbon, onto the more electronegative O.',
       'bond:Cc-O>atom:Ht':'The C=O π electrons go to oxygen. Hydride comes from the B–H bond.',
       'lp:O>*':'Oxygen’s lone pairs don’t move in this step; the B–H bond and the C=O π bond do.'},
    3:{'lp:O>atom:Om':'The alkoxide takes methanol’s H, not its oxygen.',
       'bond:Hm-Om>atom:Hm':'The O–H electrons stay on methanol’s oxygen; only the proton moves.',
       'bond:Hm-Om>atom:O':'Start the first arrow at the alkoxide’s lone pair. The O–H electrons stay on methanol’s O.'}}}
};
})();
