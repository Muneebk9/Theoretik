/* Enolate alkylation (kinetic): 2-methylcyclohexanone + LDA (THF, −78 °C), then bromoethane -> 2-ethyl-6-methylcyclohexanone
   Chemistry notes (the Ch 21 lesson's own example)
   - Step 1: LDA (LiN(iPr)2, a strong, bulky base) takes an α-H from the LESS substituted α-carbon (C6), the one it can
     reach fastest: the kinetic enolate. Three arrows: N lone pair -> H, C–H electrons -> C=C, C=O π -> O. Essentially
     complete (diisopropylamine pKa ~36 vs ketone ~20). Li+ pairs with O− (named in captions only).
   - Step 2: the enolate's α-carbon does SN2 on bromoethane (backside attack on CH2, Br− leaves); O− pushes to re-form C=O.
   - The α-H that is removed points out of the page (wedge), lined up with the C=O π system. The new ethyl comes from the
     front (wedge). The starting ketone is racemic and the product forms as cis/trans isomers; one is drawn.
   - Flat ring (never a chair). iPr = isopropyl, condensed in the skeletal view, real in the 3D model. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[0,-1,0], ring={};
['C1','C2','C3','C4','C5','C6'].forEach(function(id,i){ring[id]=P(RC,90-60*i,1);});
var nb={C3:['C2','C4'],C4:['C3','C5'],C5:['C4','C6']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
/* C2: methyl in the page, its H behind */
var out2=n(G.sub(ring.C2,RC)); ring.Me=G.add(ring.C2,G.sc(n(G.add(out2,[0,0,0.25])),1)); ring.hC2=G.add(ring.C2,G.sc(n(G.add(G.sc(out2,0.35),[0,0,-0.94])),.62));
G.tetra(ring.C2,ring.Me,.62,0.4).forEach(function(p,i){ring['hm'+i]=p;});
var out6=n(G.sub(ring.C6,RC));
var Ha0=G.add(ring.C6,G.sc(n(G.add(G.sc(out6,0.58),[0,0,0.81])),.95)), Hb0=G.add(ring.C6,G.sc(n(G.add(G.sc(out6,0.58),[0,0,-0.81])),.62));
/* isopropyl on N: CH with two model-only methyls */
function ipr(N,C,pre,o){o[pre]=C;var ms=G.tetra(N,C,1,0.6);o[pre+'a']=ms[0];o[pre+'b']=ms[1];o['h'+pre]=G.add(C,G.sc(n(G.sub(ms[2],C)),.62));
  [pre+'a',pre+'b'].forEach(function(m){G.tetra(C,o[m],.62,0.3).forEach(function(p,i){o['h'+m+i]=p;});});}
function lda(N,dH,a1,a2){var o={N:N};ipr(N,P(N,a1,1),'P1',o);ipr(N,P(N,a2,1),'P2',o);o.P1[2]=N[2];o.P2[2]=N[2];ipr(N,o.P1,'P1',o);ipr(N,o.P2,'P2',o);return o;}
/* bromoethane: CH2 (Ce) bonded to Br, CH3 (Cf); backside lined up on C6 */
function etbr(Ce,dir,Cf){var o={Ce:Ce,Br:G.add(Ce,G.sc(n(dir),1.25)),Cf:Cf};var s=G.sp3Pair(Ce,o.Br,Cf);o.he1=G.add(Ce,G.sc(s[0],.62));o.he2=G.add(Ce,G.sc(s[1],.62));
  G.tetra(Ce,Cf,.62,0.3).forEach(function(p,i){o['hf'+i]=p;});return o;}
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var dA=[-0.78,0.15,0.6];
var EB0=etbr([-2.0,1.55,0],[-0.95,0.3,0],[-1.6,2.45,0]);
var Npark=P(Ha0,150,2.0); Npark[2]=0;
var S0=st({O:[0,1,0],Ha:Ha0,hC6:Hb0},lda(Npark,0,125,235),EB0);
var Nn=P(Ha0,150,1.25); Nn[2]=Ha0[2];
var S1=st({O:[0,1,0],Ha:Ha0,hC6:Hb0},lda(Nn,0,125,235),EB0);
/* enolate: C6 sp2, its remaining H in the page; the amine (now with the H) drifts down left */
var Hb2=G.add(ring.C6,G.sc(out6,.62)), Nd=[-3.15,-1.6,0];
var am2=lda(Nd,0,90,210); am2.Ha=P(Nd,330,HL);
var S2=st({O:[0,1,0],hC6:Hb2},am2,EB0);
/* bromoethane comes in from the front left, CH2 lined up on C6, Br behind it */
var Ce3=G.add(ring.C6,G.sc(n(dA),1.75)), EB3=etbr(Ce3,dA,G.add(Ce3,[0.15,0.95,0]));
var S3=st({O:[0,1,0],hC6:Hb2},am2,EB3);
/* product: ethyl on a wedge at C6, that H now behind; Br− off to the left */
var Ce4=G.add(ring.C6,G.sc(n([-0.5,0.5,0.71]),1)), C6H=G.add(ring.C6,G.sc(n(G.add(G.sc(out6,0.5),[0,0,-0.87])),.62));
var Cf4=G.add(Ce4,[-0.87,0.5,0]), EB4=etbr(Ce4,[-0.2,-0.6,0.77],Cf4); EB4.Br=[-1.55,1.8,0];
var S4=st({O:[0,1,0],hC6:C6H},am2,EB4);

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},C6:{el:'C',label:''},
  O:{el:'O'},Me:{el:'C',label:''},Ha:{el:'H'},hC6:{el:'H',skel:false},hC2:{el:'H',skel:false},N:{el:'N'},
  P1:{el:'C',label:'iPr',rv:'iPr'},P2:{el:'C',label:'iPr',rv:'iPr'},Ce:{el:'C',label:''},Cf:{el:'C',label:''},Br:{el:'Br'}};
['hC3a','hC3b','hC4a','hC4b','hC5a','hC5b','hm0','hm1','hm2','hP1','hP2','he1','he2','hf0','hf1','hf2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
['P1a','P1b','P2a','P2b'].forEach(function(c){atoms[c]={el:'C',label:'',skel:false};for(var i=0;i<3;i++)atoms['h'+c+i]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, C16, NH, C6H, C6Ce, CeBr} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',o.C16,{inner:RC}],['C1','O',o.CO],['C2','Me',1],['C2','hC2',1],
    ['C6','Ha',o.C6H,{stereo:1}],['Ha','N',o.NH],['C6','hC6',1],['N','P1',1],['N','P2',1],['C6','Ce',o.C6Ce,{stereo:1}],['Ce','Br',o.CeBr],['Ce','Cf',1],
    ['Me','hm0',1],['Me','hm1',1],['Me','hm2',1],['Ce','he1',1],['Ce','he2',1],['Cf','hf0',1],['Cf','hf1',1],['Cf','hf2',1]];
  ['C3','C4','C5'].forEach(function(c){b.push([c,'h'+c+'a',1]);b.push([c,'h'+c+'b',1]);});
  ['P1','P2'].forEach(function(p){b.push([p,'h'+p,1]);[p+'a',p+'b'].forEach(function(m){b.push([p,m,1]);for(var i=0;i<3;i++)b.push([m,'h'+m+i,1]);});});
  return b;}
var B0={CO:2,C16:1,NH:0,C6H:1,C6Ce:0,CeBr:1}, B1=B0, B2=Object.assign({},B0,{CO:1,C16:2,NH:1,C6H:0}), B4=Object.assign({},B2,{CO:2,C16:1,C6Ce:1,CeBr:0});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var EB=['Ce','Cf','Br','he1','he2','hf0','hf1','hf2'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Enolate alkylation with LDA',
    equation:'2-methylcyclohexanone &nbsp;<span class="cond">—1. LDA, −78 °C &nbsp;2. CH<sub>3</sub>CH<sub>2</sub>Br→</span>&nbsp; 2-ethyl-6-methylcyclohexanone',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>LDA enolate alkylation mechanism</b>',aria:'Animated mechanism of LDA removing the less hindered alpha hydrogen of 2-methylcyclohexanone to give the kinetic enolate, which does SN2 on bromoethane'},
  view:{width:800,height:430,S:78,cx:440,cy:205,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:EB,lp:{O:2,N:2},charges:[['N','-']],names:[{text:'LDA (Li⁺ ⁻N(iPr)₂)',x:150},{text:'2-methylcyclohexanone',x:470}]},
    {pos:S1,bonds:bonds(B1),hide:EB,lp:{O:2,N:2},charges:[['N','-']],glow:['Ha'],names:[{text:'1. LDA takes the α-H on C6',x:430}],
     arrows:[{from:'lp:N',to:'atom:Ha',bend:1,h:.5,title:'Arrow 1: the N⁻ lone pair takes the α-H',ok:'Arrow 1 is right: LDA is a very strong base.'},
             {from:'bond:C6-Ha',to:'bond:C1-C6',bend:1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right: the C–H electrons stay and make the C=C.'},
             {from:'bond:C1-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the enolate.'}]},
    {pos:S2,bonds:bonds(B2),hide:EB,lp:{O:3,N:1},charges:[['O','-']],glow:['C1','C6','O'],names:[{text:'kinetic enolate (Li⁺)',x:430},{text:'iPr₂NH',x:120}]},
    {pos:S3,bonds:bonds(B2),lp:{O:3,N:1,Br:3},charges:[['O','-']],polarity:[['Ce','+'],['Br','-']],glow:['C6','Ce'],names:[{text:'2. SN2 on bromoethane',x:430}],
     arrows:[{from:'lp:O',to:'bond:C1-O',bend:1,h:.6,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes the electrons back toward carbon.'},
             {from:'bond:C1-C6',to:'atom:Ce',bend:1,h:.45,title:'Arrow 2: the enolate C=C attacks the CH₂ of bromoethane',ok:'Arrow 2 is right: the α-carbon is the nucleophile (S<sub>N</sub>2, backside attack).'},
             {from:'bond:Br-Ce',to:'atom:Br',bend:1,h:.55,title:'Arrow 3: bromide leaves',ok:'Arrow 3 is right: the C–Br electrons leave with Br.'}]},
    {pos:S4,bonds:bonds(B4),lp:{O:2,N:1,Br:4},charges:[['Br','-']],glow:['C6','Ce'],names:[{text:'2-ethyl-6-methylcyclohexanone',x:450},{text:chem('Br^−'),x:200}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylcyclohexanone</b> has two different α-carbons: C2 (with the methyl) and <b>C6</b> (two H’s). <b>LDA</b>, lithium diisopropylamide, is a strong, bulky base, used cold (−78 °C).</p>'},
    {t:'Step 1: make the enolate',b:'<p><b>Arrow 1:</b> the N<sup>−</sup> lone pair takes an α-H on <b>C6</b>. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p>Bulky LDA reaches the less crowded C6 H fastest: the <b>kinetic</b> enolate. The wedged C–H is lined up with the C=O π system.</p>'},
    {t:'Kinetic enolate',b:'<p>The C=C is on the <b>less substituted</b> side. Diisopropylamine (pK<sub>a</sub> ~36) is a far weaker acid than the ketone (~20), so the ketone is fully turned into enolate.</p><p class="note">NaH at 25 °C lets the enolates equilibrate to the more substituted, <b>thermodynamic</b> one (C1=C2).</p>'},
    {t:'Step 2: alkylate (S<sub>N</sub>2)',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair pushes in. <b>Arrow 2:</b> the C=C attacks the CH<sub>2</sub> of bromoethane from the back. <b>Arrow 3:</b> Br<sup>−</sup> leaves.</p><p>S<sub>N</sub>2 rules apply: methyl and 1° halides work; 3° halides don’t.</p>'},
    {t:'Product',b:'<p><b>2-Ethyl-6-methylcyclohexanone</b>: the ethyl went on C6, the side LDA deprotonated. Number the ring from the C=O so the substituents get 2 and 6.</p><p class="note">Cis and trans isomers both form; one is drawn.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.45,ts:true},{t:2,E:-.3,label:'enolate',small:true},{t:3,E:-.3},{t:3.5,E:.5,ts:true,label:'TS ‡'},{t:4,E:-.7,label:'product',below:true}],
    note:'',foot:'Step 2 (S<sub>N</sub>2) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:N>atom:C1':'LDA is a base, not a nucleophile here: it’s too bulky to add to the C=O. Take an α-H.',
       'bond:C6-Ha>atom:Ha':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:C1-O>atom:C1':'The π electrons go onto oxygen.'},
    3:{'lp:O>atom:Ce':'O-alkylation is a minor path. Enolates mostly react through carbon: let the C=C attack.',
       'bond:C1-C6>atom:Br':'Attack the carbon, not the bromine; Br is the leaving group.',
       'bond:Br-Ce>atom:Ce':'The C–Br electrons leave with bromine.'}}}
};
})();
