/* Grignard + ester: ethyl butanoate + excess CH3MgBr (ether), then H2O workup -> 2-methylpentan-2-ol
   Chemistry notes (the Ch 20 lesson's own example)
   - Step 1: the δ− methyl carbon of CH3MgBr adds to the ester C=O (C–Mg electrons make the new C–C bond, C=O π onto O)
     -> tetrahedral magnesium alkoxide.
   - Step 2: the O− re-forms C=O and ethoxide leaves (as EtO− +MgBr) -> a KETONE, pentan-2-one.
   - Step 3: the ketone is MORE reactive than the ester, so a second CH3MgBr adds right away. That is why the ketone
     can't be stopped at and two equivalents are used: the product gets two identical methyls.
   - Step 4 (separate workup): water protonates the alkoxide -> 3° alcohol. The EtO− by-product becomes ethanol.
   - Flat drawing (pitch 0). Each methyl comes in from the front (wedge) and pushes O to a dash; they are splayed so both
     stay readable. +MgBr pairs with each O− (ionic, no bond drawn). */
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
/* CH3–Mg–Br, linear, pointing away to the right; `pre` '' for the first Grignard, '2' for the second */
var dG=n([1,0.12,0]);
function grig(Cg,pre){var r={},Mg=G.add(Cg,G.sc(dG,1.1));r['Cg'+pre]=Cg;r['Mg'+pre]=Mg;r['Br'+pre]=G.add(Mg,G.sc(dG,1.25));return r;}
function mgbr(Mg,pre,brDir){var r={};r['Mg'+pre]=Mg;r['Br'+pre]=G.add(Mg,G.sc(brDir||[-1,0.05,0],1.25));return r;}
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.Mg,p.Cg,.62,0.5).forEach(function(x,i){p['g'+i]=x;});
  if(p.Cg2){G.tetra(p.Mg2,p.Cg2,.62,0.5).forEach(function(x,i){p['k'+i]=x;});}
  return p;}
function methylH(p,id,parent,pre){G.tetra(parent,p[id],.62,0.5).forEach(function(x,i){p[pre+i]=x;});}
var G1far=[1.45,1.15,1.2], G1near=[1.1,0.62,0.95];
var G2park=grig(G1far,'2');
var W0={Ow:[-1.2,2.6,0],Hw:[-1.2,1.8,0],Hv:[-0.4,2.7,0]};   /* parked, hidden until the workup */
var S0=st({O:UP},ethyl(LR),grig(G1far,''),G2park,W0);
var S1=st({O:UP},ethyl(LR),grig(G1near,''),G2park,W0);
/* tetrahedral: CH3 wedge (upper right), O− dash (upper left), +MgBr beside the O */
var OT=G.add(Cc,BACK), CgT=G.add(Cc,FRONT);
var S2=st({O:OT,Cg:CgT},ethyl(LR),mgbr(G.add(OT,[-0.15,1.05,0]),''),G2park,W0); methylH(S2,'Cg',Cc,'g');
/* ketone + EtO− +MgBr drifting off lower right; the second Grignard waits upper right */
var OeK=[2.55,-0.75,0], S4=st({O:UP,Cg:LR},ethyl(OeK),mgbr(G.add(OeK,[0.05,-1.05,0]),'',[1,0,0]),G2park,W0); methylH(S4,'Cg',Cc,'g');
var S5=st({O:UP,Cg:LR},ethyl(OeK),mgbr(G.add(OeK,[0.05,-1.05,0]),'',[1,0,0]),grig(G1near,'2'),W0); methylH(S5,'Cg',Cc,'g');
/* second addition: new CH3 wedge, O− dash, its +MgBr beside the O */
var S6=st({O:OT,Cg:LR,Cg2:CgT},ethyl(OeK),mgbr(G.add(OeK,[0.05,-1.05,0]),'',[1,0,0]),mgbr(G.add(OT,[-0.15,1.05,0]),'2'),W0);
methylH(S6,'Cg',Cc,'g');methylH(S6,'Cg2',Cc,'k');
/* workup: water lined up above the O */
var u=n([-1,0.5,0]), Hw7=G.add([OT[0],OT[1],0],G.sc(u,1.05)), Ow7=G.add(Hw7,G.sc(u,HL));
var W7={Hw:Hw7,Ow:Ow7,Hv:G.add(Ow7,G.sc(n([-0.95,0.3,0]),HL))};
var S7=Object.assign({},S6,W7);
var Hw8=G.add(OT,G.sc(n([-0.75,0.6,0.3]),HL)), Ow8=G.add(Ow7,[-0.35,0.3,0]);
var S8=Object.assign({},S6,{Hw:Hw8,Ow:Ow8,Hv:G.add(Ow8,G.sc(n([-0.95,0.3,0]),HL))});

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},O:{el:'O'},Oe:{el:'O'},
  Ce1:{el:'C',label:''},Ce2:{el:'C',label:''},Cg:{el:'C',label:'CH3',rv:'H3C'},Mg:{el:'Mg'},Br:{el:'Br'},
  Cg2:{el:'C',label:'CH3',rv:'H3C'},Mg2:{el:'Mg'},Br2:{el:'Br'},Hw:{el:'H'},Ow:{el:'O'},Hv:{el:'H'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2','he1','he2','hf0','hf1','hf2','g0','g1','g2','k0','k1','k2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CC1, CMg1, COe, CC2, CMg2, OH, OwH} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','O',o.CO,{stereo:1}],['Cc','Oe',o.COe],['Ce1','Oe',1],['Ce1','Ce2',1],
    ['Cc','Cg',o.CC1,{stereo:1}],['Cg','Mg',o.CMg1],['Mg','Br',1],['Cc','Cg2',o.CC2,{stereo:1}],['Cg2','Mg2',o.CMg2],['Mg2','Br2',1],
    ['O','Hw',o.OH],['Ow','Hw',o.OwH],['Ow','Hv',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1],
    ['Ce1','he1',1],['Ce1','he2',1],['Ce2','hf0',1],['Ce2','hf1',1],['Ce2','hf2',1],
    ['Cg','g0',1],['Cg','g1',1],['Cg','g2',1],['Cg2','k0',1],['Cg2','k1',1],['Cg2','k2',1]];}
var B0={CO:2,CC1:0,CMg1:1,COe:1,CC2:0,CMg2:1,OH:0,OwH:1}, B2=Object.assign({},B0,{CO:1,CC1:1,CMg1:0}), B4=Object.assign({},B2,{CO:2,COe:0}),
    B6=Object.assign({},B4,{CO:1,CC2:1,CMg2:0}), B8=Object.assign({},B6,{OH:1,OwH:0});
var G2=['Cg2','Mg2','Br2','k0','k1','k2'], WAT=['Hw','Ow','Hv'], ETO=['Oe','Ce1','Ce2','he1','he2','hf0','hf1','hf2','Mg','Br'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=200;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Grignard + ester → 3° alcohol',
    equation:'ethyl butanoate &nbsp;<span class="cond">—1. excess CH<sub>3</sub>MgBr, ether &nbsp;2. H<sub>2</sub>O→</span>&nbsp; 2-methylpentan-2-ol',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Grignard + ester mechanism</b>',aria:'Animated mechanism of two methylmagnesium bromides adding to ethyl butanoate: addition, loss of ethoxide to a ketone, a second addition, then water workup to a tertiary alcohol'},
  view:{width:800,height:430,S:80,cx:330,cy:220,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:G2.concat(WAT),lp:{O:2,Oe:2,Br:3},names:[{text:'ethyl butanoate',x:L},{text:chem('CH_3MgBr'),x:560}]},
    {pos:S1,bonds:bonds(B0),hide:G2.concat(WAT),lp:{O:2,Oe:2,Br:3},polarity:[['Cg','-'],['Mg','+'],['Cc','+']],glow:['Cc'],names:[{text:'1. first CH₃ adds',x:L}],
     arrows:[{from:'bond:Cg-Mg',to:'atom:Cc',bend:1,h:.3,title:'Arrow 1: the C–Mg electrons make a C–C bond to the carbonyl carbon',ok:'Arrow 1 is right: the δ− methyl carbon bonds to the δ+ carbonyl carbon.'},
             {from:'bond:Cc-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O becomes O⁻.'}]},
    {pos:S2,bonds:bonds(B2),hide:G2.concat(WAT),lp:{O:3,Oe:2,Br:3},charges:[['O','-'],['Mg','+']],glow:['Cc'],names:[{text:'tetrahedral intermediate',x:L}]},
    {pos:S2,bonds:bonds(B2),hide:G2.concat(WAT),lp:{O:3,Oe:2,Br:3},charges:[['O','-'],['Mg','+']],glow:['Oe'],names:[{text:'2. ethoxide leaves',x:L}],
     arrows:[{from:'lp:O',to:'bond:Cc-O',bend:1,h:.7,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: the C=O comes back.'},
             {from:'bond:Cc-Oe',to:'atom:Oe',bend:1,h:.6,title:'Arrow 2: ethoxide is pushed out',ok:'Arrow 2 is right: the C–O electrons leave with the ethoxide oxygen.'}]},
    {pos:S4,bonds:bonds(B4),hide:WAT,lp:{O:2,Oe:3,Br:3,Br2:3},charges:[['Oe','-'],['Mg','+']],glow:['O'],names:[{text:'a ketone (pentan-2-one)',x:L},{text:chem('EtO^− ^+MgBr'),x:560}]},
    {pos:S5,bonds:bonds(B4),hide:WAT,lp:{O:2,Oe:3,Br:3,Br2:3},charges:[['Oe','-'],['Mg','+']],polarity:[['Cg2','-'],['Mg2','+'],['Cc','+']],glow:['Cc'],names:[{text:'3. second CH₃ adds',x:L}],
     arrows:[{from:'bond:Cg2-Mg2',to:'atom:Cc',bend:1,h:.3,title:'Arrow 1: a second CH₃MgBr adds to the ketone',ok:'Arrow 1 is right: the ketone is even more reactive than the ester was.'},
             {from:'bond:Cc-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right.'}]},
    {pos:S6,bonds:bonds(B6),hide:WAT,lp:{O:3,Oe:3,Br:3,Br2:3},charges:[['O','-'],['Mg2','+'],['Oe','-'],['Mg','+']],glow:['Cg2'],names:[{text:'magnesium alkoxide',x:L}]},
    {pos:S7,bonds:bonds(B6),hide:ETO.concat(['Mg2','Br2']),lp:{O:3,Ow:2},charges:[['O','-']],glow:['Hw'],names:[{text:'4. workup: protonate',x:330},{text:'water',x:90}],
     arrows:[{from:'lp:O',to:'atom:Hw',bend:1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on water’s oxygen',ok:'Arrow 2 is right: water becomes hydroxide.'}]},
    {pos:S8,bonds:bonds(B8),hide:ETO.concat(['Mg2','Br2']),lp:{O:2,Ow:3},charges:[['Ow','-']],glow:['O'],names:[{text:'2-methylpentan-2-ol',x:330},{text:'hydroxide',x:90}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Ethyl butanoate</b> and <b>CH<sub>3</sub>MgBr</b> in dry ether. The C–Mg bond is polarized toward carbon, so the methyl carbon is <b>δ−</b>: a strong nucleophile.</p><p>The Grignard is used in <b>excess</b> (at least 2 equivalents). Watch why.</p>'},
    {t:'Step 1: first CH₃ adds',b:'<p><b>Arrow 1:</b> the C–Mg electrons make a new C–C bond to the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'Tetrahedral intermediate',b:'<p>The carbonyl carbon is sp<sup>3</sup>: chain, new CH<sub>3</sub> (wedge), O<sup>−</sup> (dash, paired with <sup>+</sup>MgBr) and OEt.</p><p>Unlike a ketone’s alkoxide, this one still has a <b>leaving group</b>.</p>'},
    {t:'Step 2: ethoxide leaves',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the C–OEt bond breaks and <b>ethoxide</b> leaves.</p>'},
    {t:'A ketone',b:'<p>The product so far is <b>pentan-2-one</b>, a ketone. Ketones are <b>more reactive</b> than esters (no OR lone pair feeding the C=O).</p><p>So it can’t be stopped here: the next CH<sub>3</sub>MgBr reacts with the ketone faster than with the ester.</p>'},
    {t:'Step 3: second CH₃ adds',b:'<p><b>Arrow 1:</b> a second CH<sub>3</sub>MgBr adds its methyl to the ketone carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'Magnesium alkoxide',b:'<p>Now the carbon has three carbon groups and an O<sup>−</sup>, and there is <b>no leaving group</b>: the reaction stops here until the workup.</p>'},
    {t:'Step 4: workup',b:'<p>Only now add <b>water</b> (or dilute acid). <b>Arrow 1:</b> the alkoxide takes a proton. <b>Arrow 2:</b> the O–H electrons stay on water.</p><p>The EtO<sup>−</sup> by-product is protonated too and becomes ethanol; the Mg ends up as salts.</p>'},
    {t:'Product',b:'<p><b>2-Methylpentan-2-ol</b>, a <b>3°</b> alcohol with <b>two identical methyls</b>, both from the Grignard.</p><p class="note">Ester + 2 RMgX → 3° alcohol with two identical R groups. Working backward: a 3° alcohol with two identical groups can come from an ester.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true,label:'TS ‡'},{t:2,E:-.15,label:'tetrahedral',small:true},{t:3,E:-.15},{t:3.5,E:.05,ts:true},{t:4,E:-.3,label:'ketone',small:true},{t:5,E:-.3},{t:5.5,E:.2,ts:true},{t:6,E:-.9,label:'alkoxide',small:true},{t:7,E:-.9},{t:7.5,E:-.7,ts:true},{t:8,E:-1.1,label:'alcohol',below:true}],
    note:'',foot:'The ketone reacts faster than the ester, so it never piles up.'},
  practice:{mistakes:{
    1:{'bond:Cg-Mg>atom:O':'The methyl carbon bonds to the δ+ carbonyl carbon, not to oxygen.',
       'bond:Cg-Mg>atom:Mg':'The C–Mg electrons go with carbon to make the new C–C bond.',
       'bond:Cg-Mg>atom:Cg':'Those electrons don’t stay on the methyl: they make the new bond to the carbonyl carbon.',
       'bond:Cc-Oe>*':'Not yet: add first, then the leaving group leaves (addition, then elimination).',
       'bond:Cc-O>atom:Cc':'The π electrons go onto oxygen.'},
    3:{'bond:Cc-Cg>*':'The new C–C bond stays. Ethoxide is the leaving group.',
       'lp:O>atom:Cc':'Aim at the C–O bond: the lone pair re-forms the C=O π bond.',
       'bond:Cc-Oe>atom:Cc':'The C–O electrons leave with the ethoxide oxygen.'},
    5:{'bond:Cg2-Mg2>atom:O':'The methyl carbon bonds to the δ+ carbonyl carbon, not to oxygen.',
       'bond:Cg2-Mg2>atom:Mg2':'The C–Mg electrons go with carbon to make the new C–C bond.',
       'bond:Cc-O>atom:Cc':'The π electrons go onto oxygen.'},
    7:{'lp:O>atom:Ow':'The alkoxide takes water’s H, not its oxygen.',
       'bond:Hw-Ow>atom:Hw':'The O–H electrons stay on water’s oxygen; only the proton moves.'}}}
};
})();
