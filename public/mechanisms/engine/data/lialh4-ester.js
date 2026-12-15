/* LiAlH4 reduction of an ester: ethyl butanoate + LiAlH4 (ether), then H2O workup -> butan-1-ol + ethanol
   Chemistry notes (the Ch 20 lesson's own example)
   - Step 1: a hydride (H− with its bonding pair) moves from AlH4− to the ester C=O carbon; the π electrons go onto O
     -> tetrahedral alkoxide. AlH4− becomes AlH3 (it keeps reacting; drawn drifting away, like the NaBH4 page).
   - Step 2: the O− re-forms C=O and ethoxide leaves -> an ALDEHYDE, butanal.
   - Step 3: aldehydes are more reactive than esters, so a second hydride adds at once (it can't be stopped at the
     aldehyde with LiAlH4; DIBAL at −78 °C is the reagent that stops there).
   - Step 4 (separate workup): water protonates the alkoxide -> the 1° alcohol. The EtO− becomes ethanol.
   - Li+ is a spectator, named only in the captions. Flat drawing (pitch 0): each new H comes from the front (wedge),
     O goes to a dash. The two new H's on C1 are drawn explicitly so you can see where they came from. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
var Cc=[0,0,0], Ca=[-0.87,-0.5,0], Cb=[-1.74,0,0], Cd=[-2.61,-0.5,0];
var UP=[0,1,0], FRONT=n([0.5,0.55,0.67]), BACK=n([-0.5,0.55,-0.67]), LR=[0.87,-0.5,0];
var chain={Cc:Cc,Ca:Ca,Cb:Cb,Cd:Cd};
var q=G.sp3Pair(Ca,Cc,Cb); chain.ha1=G.add(Ca,G.sc(q[0],.62)); chain.ha2=G.add(Ca,G.sc(q[1],.62));
q=G.sp3Pair(Cb,Ca,Cd); chain.hb1=G.add(Cb,G.sc(q[0],.62)); chain.hb2=G.add(Cb,G.sc(q[1],.62));
G.tetra(Cb,Cd,.62,0.3).forEach(function(p,i){chain['hd'+i]=p;});
function ethyl(Oe){var C1=G.add(Oe,[0.87,0.5,0]),C2=G.add(C1,[0.87,-0.5,0]),r={Oe:Oe,Ce1:C1,Ce2:C2},s=G.sp3Pair(C1,Oe,C2);
  r.he1=G.add(C1,G.sc(s[0],.62));r.he2=G.add(C1,G.sc(s[1],.62));G.tetra(C1,C2,.62,0.3).forEach(function(p,i){r['hf'+i]=p;});return r;}
/* H–AlH3−: the transferring H, then Al further out to the right; Al's other three H's model-only (tetrahedral) */
var dA=n([1,0.12,0]);
function alh4(H,pre){var r={},Al=G.add(H,G.sc(dA,1.05));r['Ht'+pre]=H;r['Al'+pre]=Al;
  G.tetra(H,Al,.82,0.4).forEach(function(x,i){r['a'+pre+i]=x;});return r;}
/* AlH3 after giving up its hydride: trigonal planar, drifting away */
function alh3(Al,pre){var r={};r['Al'+pre]=Al;[90,210,330].forEach(function(d,i){var a=d*Math.PI/180;r['a'+pre+i]=G.add(Al,[.82*Math.cos(a),.82*Math.sin(a),0]);});return r;}
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var Hfar=[1.45,1.15,1.2], Hnear=[1.0,0.62,0.95];
var W0={Ow:[-1.2,2.6,0],Hw:[-1.2,1.8,0],Hv:[-0.4,2.7,0]};
var A2park=alh4(Hfar,'2');
var S0=st({O:UP},ethyl(LR),alh4(Hfar,''),A2park,W0);
var S1=st({O:UP},ethyl(LR),alh4(Hnear,''),A2park,W0);
var OT=G.add(Cc,BACK), HT=G.add(Cc,G.sc(FRONT,HL+0.15));
var AlGone=[2.45,1.55,0];
var S2=st({O:OT,Ht:HT},ethyl(LR),alh3(AlGone,''),A2park,W0);
/* aldehyde + ethoxide (lower right); the first H now in the page; a second AlH4− comes in */
var OeK=[2.55,-0.75,0], HK=G.sc(LR,HL+0.15);
var S4=st({O:UP,Ht:HK},ethyl(OeK),alh3(AlGone,''),A2park,W0);
var S5=st({O:UP,Ht:HK},ethyl(OeK),alh3(AlGone,''),alh4(Hnear,'2'),W0);
var S6=st({O:OT,Ht:HK,Ht2:HT},ethyl(OeK),alh3(AlGone,''),alh3([2.55,1.0,0],'2'),W0);
var u=n([-1,0.5,0]), Hw7=G.add([OT[0],OT[1],0],G.sc(u,1.05)), Ow7=G.add(Hw7,G.sc(u,HL));
var S7=Object.assign({},S6,{Hw:Hw7,Ow:Ow7,Hv:G.add(Ow7,G.sc(n([-0.95,0.3,0]),HL))});
var Hw8=G.add(OT,G.sc(n([-0.75,0.6,0.3]),HL)), Ow8=G.add(Ow7,[-0.35,0.3,0]);
var S8=Object.assign({},S6,{Hw:Hw8,Ow:Ow8,Hv:G.add(Ow8,G.sc(n([-0.95,0.3,0]),HL))});

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},O:{el:'O'},Oe:{el:'O'},
  Ce1:{el:'C',label:''},Ce2:{el:'C',label:''},Ht:{el:'H'},Al:{el:'Al',label:'AlH3',rv:'H3Al',attach:'Ht'},
  Ht2:{el:'H'},Al2:{el:'Al',label:'AlH3',rv:'H3Al',attach:'Ht2'},Hw:{el:'H'},Ow:{el:'O'},Hv:{el:'H'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2','he1','he2','hf0','hf1','hf2','a0','a1','a2','a20','a21','a22'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CH1, AlH1, COe, CH2, AlH2, OH, OwH} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','O',o.CO,{stereo:1}],['Cc','Oe',o.COe],['Ce1','Oe',1],['Ce1','Ce2',1],
    ['Cc','Ht',o.CH1,{stereo:1}],['Al','Ht',o.AlH1],['Cc','Ht2',o.CH2,{stereo:1}],['Al2','Ht2',o.AlH2],
    ['O','Hw',o.OH],['Ow','Hw',o.OwH],['Ow','Hv',1],
    ['Al','a0',1],['Al','a1',1],['Al','a2',1],['Al2','a20',1],['Al2','a21',1],['Al2','a22',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1],
    ['Ce1','he1',1],['Ce1','he2',1],['Ce2','hf0',1],['Ce2','hf1',1],['Ce2','hf2',1]];}
var B0={CO:2,CH1:0,AlH1:1,COe:1,CH2:0,AlH2:1,OH:0,OwH:1}, B2=Object.assign({},B0,{CO:1,CH1:1,AlH1:0}), B4=Object.assign({},B2,{CO:2,COe:0}),
    B6=Object.assign({},B4,{CO:1,CH2:1,AlH2:0}), B8=Object.assign({},B6,{OH:1,OwH:0});
var A2=['Ht2','Al2','a20','a21','a22'], WAT=['Hw','Ow','Hv'], ETO=['Oe','Ce1','Ce2','he1','he2','hf0','hf1','hf2'], AL=['Al','a0','a1','a2'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=200;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'LiAlH<sub>4</sub> reduction of an ester',
    equation:'ethyl butanoate &nbsp;<span class="cond">—1. LiAlH<sub>4</sub>, ether &nbsp;2. H<sub>2</sub>O→</span>&nbsp; butan-1-ol + ethanol',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>LiAlH₄ ester reduction mechanism</b>',aria:'Animated mechanism of lithium aluminum hydride reducing ethyl butanoate: hydride addition, loss of ethoxide to an aldehyde, a second hydride addition, then water workup to butan-1-ol'},
  view:{width:800,height:430,S:80,cx:330,cy:220,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:A2.concat(WAT),lp:{O:2,Oe:2},charges:[['Al','-',-115]],names:[{text:'ethyl butanoate',x:L},{text:chem('AlH_4^− (LiAlH_4)'),x:560}]},
    {pos:S1,bonds:bonds(B0),hide:A2.concat(WAT),lp:{O:2,Oe:2},charges:[['Al','-',-115]],polarity:[['Cc','+'],['O','-']],glow:['Cc'],names:[{text:'1. first hydride adds',x:L}],
     arrows:[{from:'bond:Al-Ht',to:'atom:Cc',bend:1,h:.3,title:'Arrow 1: the Al–H electrons carry H⁻ to the carbonyl carbon',ok:'Arrow 1 is right: the H moves with its bonding pair, as a hydride.'},
             {from:'bond:Cc-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O becomes O⁻.'}]},
    {pos:S2,bonds:bonds(B2),hide:A2.concat(WAT),lp:{O:3,Oe:2},charges:[['O','-']],glow:['Cc'],names:[{text:'tetrahedral intermediate',x:L},{text:chem('AlH_3'),x:560}]},
    {pos:S2,bonds:bonds(B2),hide:A2.concat(WAT),lp:{O:3,Oe:2},charges:[['O','-']],glow:['Oe'],names:[{text:'2. ethoxide leaves',x:L}],
     arrows:[{from:'lp:O',to:'bond:Cc-O',bend:1,h:.7,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: the C=O comes back.'},
             {from:'bond:Cc-Oe',to:'atom:Oe',bend:1,h:.6,title:'Arrow 2: ethoxide is pushed out',ok:'Arrow 2 is right: the C–O electrons leave with the ethoxide oxygen.'}]},
    {pos:S4,bonds:bonds(B4),hide:WAT.concat(AL),lp:{O:2,Oe:3},charges:[['Oe','-'],['Al2','-',-115]],glow:['O'],names:[{text:'an aldehyde (butanal)',x:L},{text:chem('EtO^−'),x:560}]},
    {pos:S5,bonds:bonds(B4),hide:WAT.concat(AL),lp:{O:2,Oe:3},charges:[['Oe','-'],['Al2','-',-115]],polarity:[['Cc','+'],['O','-']],glow:['Cc'],names:[{text:'3. second hydride adds',x:L}],
     arrows:[{from:'bond:Al2-Ht2',to:'atom:Cc',bend:1,h:.3,title:'Arrow 1: a second hydride adds to the aldehyde',ok:'Arrow 1 is right: the aldehyde is more reactive than the ester was.'},
             {from:'bond:Cc-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right.'}]},
    {pos:S6,bonds:bonds(B6),hide:WAT.concat(AL),lp:{O:3,Oe:3},charges:[['O','-'],['Oe','-']],glow:['Ht2'],names:[{text:'alkoxide',x:L},{text:chem('AlH_3'),x:520}]},
    {pos:S7,bonds:bonds(B6),hide:ETO.concat(AL,['Al2','a20','a21','a22']),lp:{O:3,Ow:2},charges:[['O','-']],glow:['Hw'],names:[{text:'4. workup: protonate',x:330},{text:'water',x:90}],
     arrows:[{from:'lp:O',to:'atom:Hw',bend:1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on water’s oxygen',ok:'Arrow 2 is right: water becomes hydroxide.'}]},
    {pos:S8,bonds:bonds(B8),hide:ETO.concat(AL,['Al2','a20','a21','a22']),lp:{O:2,Ow:3},charges:[['Ow','-']],glow:['O'],names:[{text:'butan-1-ol',x:330},{text:'hydroxide',x:90}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Ethyl butanoate</b> and <b>LiAlH<sub>4</sub></b> in dry ether (Li<sup>+</sup> just watches). Each Al–H bond can deliver a <b>hydride</b>, H<sup>−</sup>.</p><p>NaBH<sub>4</sub> is too weak to reduce esters; LiAlH<sub>4</sub> is much stronger.</p>'},
    {t:'Step 1: first hydride adds',b:'<p><b>Arrow 1:</b> the Al–H electrons carry H<sup>−</sup> to the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'Tetrahedral intermediate',b:'<p>The new H is on a <b>wedge</b> (it came from the front) and the O<sup>−</sup> on a dash. The OEt is still there: a <b>leaving group</b>.</p>'},
    {t:'Step 2: ethoxide leaves',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the C–OEt bond breaks and <b>ethoxide</b> leaves.</p>'},
    {t:'An aldehyde',b:'<p>The product so far is <b>butanal</b>, an aldehyde. Aldehydes are <b>more reactive</b> than esters, so with LiAlH<sub>4</sub> it reacts again right away.</p><p class="note">To stop at the aldehyde, use <b>DIBAL</b> at −78 °C instead.</p>'},
    {t:'Step 3: second hydride adds',b:'<p><b>Arrow 1:</b> a second Al–H delivers H<sup>−</sup> to the aldehyde carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'Alkoxide',b:'<p>C1 now has two H’s (both from LiAlH<sub>4</sub>), the chain and O<sup>−</sup>. No leaving group is left, so the reaction stops until the workup.</p>'},
    {t:'Step 4: workup',b:'<p>Only now add <b>water</b> (or dilute acid). <b>Arrow 1:</b> the alkoxide takes a proton. <b>Arrow 2:</b> the O–H electrons stay on water.</p><p>The EtO<sup>−</sup> is protonated too and becomes <b>ethanol</b>.</p>'},
    {t:'Products',b:'<p><b>Butan-1-ol</b>, a <b>1° alcohol</b>, plus ethanol from the OEt part.</p><p class="note">Ester + LiAlH<sub>4</sub> → two alcohols: a 1° alcohol from the acyl side (C=O becomes CH<sub>2</sub>OH) and R′OH from the OR′ side.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true,label:'TS ‡'},{t:2,E:-.2,label:'tetrahedral',small:true},{t:3,E:-.2},{t:3.5,E:0,ts:true},{t:4,E:-.35,label:'aldehyde',small:true},{t:5,E:-.35},{t:5.5,E:.1,ts:true},{t:6,E:-.95,label:'alkoxide',small:true},{t:7,E:-.95},{t:7.5,E:-.75,ts:true},{t:8,E:-1.15,label:'alcohol',below:true}],
    note:'',foot:'The aldehyde reacts faster than the ester, so it never piles up.'},
  practice:{mistakes:{
    1:{'bond:Al-Ht>atom:O':'The hydride goes to the δ+ carbonyl carbon, not to oxygen.',
       'bond:Al-Ht>atom:Ht':'The Al–H electrons go with the H to make the new C–H bond.',
       'bond:Al-Ht>atom:Al':'Those electrons leave aluminum: they carry the H to the carbonyl carbon.',
       'bond:Cc-Oe>*':'Not yet: add first, then the leaving group leaves (addition, then elimination).',
       'bond:Cc-O>atom:Cc':'The π electrons go onto oxygen.'},
    3:{'bond:Cc-Ht>*':'The new C–H bond stays. Ethoxide is the leaving group.',
       'lp:O>atom:Cc':'Aim at the C–O bond: the lone pair re-forms the C=O π bond.',
       'bond:Cc-Oe>atom:Cc':'The C–O electrons leave with the ethoxide oxygen.'},
    5:{'bond:Al2-Ht2>atom:O':'The hydride goes to the δ+ carbonyl carbon, not to oxygen.',
       'bond:Al2-Ht2>atom:Ht2':'The Al–H electrons go with the H to make the new C–H bond.',
       'bond:Cc-O>atom:Cc':'The π electrons go onto oxygen.'},
    7:{'lp:O>atom:Ow':'The alkoxide takes water’s H, not its oxygen.',
       'bond:Hw-Ow>atom:Hw':'The O–H electrons stay on water’s oxygen; only the proton moves.'}}}
};
})();
