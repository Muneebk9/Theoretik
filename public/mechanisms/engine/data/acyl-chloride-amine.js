/* Acyl chloride + amine -> amide: propanoyl chloride + dimethylamine, pyridine -> N,N-dimethylpropanamide + pyridinium chloride
   Chemistry notes (the Ch 20 lesson's own example)
   - Nucleophilic acyl substitution = addition, then elimination. Step 1: the amine N adds to the C=O carbon; the π electrons
     go onto O -> tetrahedral intermediate (N+ and O−).
   - Step 2: the O− lone pair re-forms C=O and chloride (the best leaving group of the acid derivatives) leaves.
   - Step 3: pyridine (the base) removes the H on N+ -> the neutral amide. Pyridine soaks up the HCl as pyridinium
     chloride, so the amine isn't wasted as its HCl salt.
   - Flat drawing (pitch 0). In the tetrahedral intermediate the new C–N is on a wedge and the O− on a dash. Pyridine is a
     flat Kekulé hexagon with inner double bonds. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var Cc=[0,0,0], Ca=[-0.87,-0.5,0], Cb=[-1.74,0,0];
var UP=[0,1,0], FRONT=n([0.5,0.55,0.67]), BACK=n([-0.5,0.55,-0.67]);
var chain={Cc:Cc,Ca:Ca,Cb:Cb};
var q=G.sp3Pair(Ca,Cc,Cb); chain.ha1=G.add(Ca,G.sc(q[0],.62)); chain.ha2=G.add(Ca,G.sc(q[1],.62));
G.tetra(Ca,Cb,.62,0.3).forEach(function(p,i){chain['hb'+i]=p;});
/* pyridine: N corner points at `dir` (degrees) from the ring center */
function pyridine(c,dir){var o={},ids=['Np','P2','P3','P4','P5','P6'];
  for(var i=0;i<6;i++){var p=P(c,dir+60*i,1);p[2]=c[2]||0;o[ids[i]]=p;if(i)o['hp'+(i+1)]=P(c,dir+60*i,1.62);}
  o.PC=c;return o;}
/* dimethylamine / ammonium N with its two methyls and H at the given angles */
function amine(N,m1,m2,h){var z=N[2],r={N:N,M1:P(N,m1,1),M2:P(N,m2,1),Hn:P(N,h,HL)};['M1','M2','Hn'].forEach(function(k){r[k][2]=z;});return r;}
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.N,p.M1,.62,0.2).forEach(function(x,i){p['m1h'+i]=x;});G.tetra(p.N,p.M2,.62,0.2).forEach(function(x,i){p['m2h'+i]=x;});
  return p;}
var Cl0=P(Cc,330,1.15), PY0=pyridine([4.15,-0.95,0],180);
var N0=G.sc(FRONT,2.0);
var S0=st({Oc:UP,Cl:Cl0},amine(N0,55,-10,270),PY0);
var S1=st({Oc:UP,Cl:Cl0},amine(G.sc(FRONT,1.75),75,10,290),PY0);
/* tetrahedral intermediate: N wedge (upper right), O− dash (upper left), Cl lower right */
var Nt=G.add(Cc,FRONT), ClT=P(Cc,300,1.15);
var S2=st({Oc:G.add(Cc,BACK),Cl:ClT},amine(Nt,95,25,330),PY0);
/* protonated amide: N takes the old Cl spot; chloride drifts off below right; pyridine comes in for the N–H */
var Na=[0.87,-0.5,0], ClA=[2.15,-1.85,0];
var S4=st({Oc:UP,Cl:ClA},amine(Na,60,270,0),PY0);
var PY5=pyridine([3.9,-0.5,0],180);
var S5=st({Oc:UP,Cl:ClA},amine(Na,60,270,0),PY5);
/* amide (planar N) + pyridinium chloride */
var PY6=pyridine([4.0,-0.8,0],180), am6=amine(Na,30,270,0);
am6.Hn=P(PY6.Np,180,HL);
var S6=st({Oc:UP,Cl:[2.65,-2.1,0]},am6,PY6);

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Oc:{el:'O'},Cl:{el:'Cl'},N:{el:'N'},Hn:{el:'H'},
  M1:{el:'C',label:''},M2:{el:'C',label:''},Np:{el:'N'}};
['ha1','ha2','hb0','hb1','hb2','m1h0','m1h1','m1h2','m2h0','m2h1','m2h2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
for(var k=2;k<=6;k++){atoms['P'+k]={el:'C',label:''};atoms['hp'+k]={el:'H',skel:false};}
var PCa=function(pos){return pos.PC;};
function bonds(o,pos){ /* o: {CO, CN, CCl, NH, NpH} */
  var IN={inner:pos.PC};
  return [['Cc','Ca',1],['Ca','Cb',1],['Cc','Oc',o.CO,{stereo:1}],['Cc','N',o.CN,{stereo:1}],['Cc','Cl',o.CCl],['N','M1',1],['N','M2',1],['Hn','N',o.NH],['Hn','Np',o.NpH],
    ['Np','P2',2,IN],['P2','P3',1],['P3','P4',2,IN],['P4','P5',1],['P5','P6',2,IN],['P6','Np',1],
    ['P2','hp2',1],['P3','hp3',1],['P4','hp4',1],['P5','hp5',1],['P6','hp6',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb0',1],['Cb','hb1',1],['Cb','hb2',1],
    ['M1','m1h0',1],['M1','m1h1',1],['M1','m1h2',1],['M2','m2h0',1],['M2','m2h1',1],['M2','m2h2',1]];}
var B0={CO:2,CN:0,CCl:1,NH:1,NpH:0}, B2=Object.assign({},B0,{CO:1,CN:1}), B4=Object.assign({},B2,{CO:2,CCl:0}), B6=Object.assign({},B4,{NH:0,NpH:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Acyl chloride + amine → amide',
    equation:'propanoyl chloride + (CH<sub>3</sub>)<sub>2</sub>NH &nbsp;<span class="cond">—pyridine→</span>&nbsp; <i>N,N</i>-dimethylpropanamide + pyridinium chloride',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Acyl chloride + amine mechanism</b>',aria:'Animated mechanism of propanoyl chloride reacting with dimethylamine through a tetrahedral intermediate, loss of chloride, then deprotonation by pyridine to give an amide'},
  view:{width:800,height:430,S:80,cx:310,cy:208,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0,S0),lp:{Oc:2,Cl:3,N:1,Np:1},names:[{text:'propanoyl chloride',x:200},{text:'dimethylamine',x:470},{text:'pyridine (base)',x:680}]},
    {pos:S1,bonds:bonds(B0,S1),lp:{Oc:2,Cl:3,N:1,Np:1},polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:'1. the amine adds',x:200}],
     arrows:[{from:'lp:N',to:'atom:Cc',bend:-1,h:.5,title:'Arrow 1: the N lone pair attacks the C=O carbon',ok:'Arrow 1 is right: the amine adds to the δ+ carbonyl carbon.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons move onto oxygen',ok:'Arrow 2 is right: the π bond breaks and its electrons go to O.'}]},
    {pos:S2,bonds:bonds(B2,S2),lp:{Oc:3,Cl:3,Np:1},charges:[['Oc','-'],['N','+']],glow:['Cc'],names:[{text:'tetrahedral intermediate',x:200}]},
    {pos:S2,bonds:bonds(B2,S2),lp:{Oc:3,Cl:3,Np:1},charges:[['Oc','-'],['N','+']],glow:['Cl'],names:[{text:'2. chloride leaves',x:200}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:1,h:.7,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: the lone pair comes back down and makes C=O again.'},
             {from:'bond:Cc-Cl',to:'atom:Cl',bend:1,h:.6,title:'Arrow 2: chloride is pushed out',ok:'Arrow 2 is right: Cl⁻ is the best leaving group of the acid derivatives.'}]},
    {pos:S4,bonds:bonds(B4,S4),lp:{Oc:2,Cl:4,Np:1},charges:[['N','+'],['Cl','-']],glow:['Hn'],names:[{text:'protonated amide',x:200},{text:chem('Cl^−'),x:520}]},
    {pos:S5,bonds:bonds(B4,S5),lp:{Oc:2,Cl:4,Np:1},charges:[['N','+'],['Cl','-']],glow:['Hn'],names:[{text:'3. pyridine takes the H',x:200}],
     arrows:[{from:'lp:Np',to:'atom:Hn',bend:1,h:.5,title:'Arrow 1: pyridine takes the H on N⁺',ok:'Arrow 1 is right: pyridine is the base.'},
             {from:'bond:Hn-N',to:'atom:N',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: the amide N is neutral, with its lone pair back.'}]},
    {pos:S6,bonds:bonds(B6,S6),lp:{Oc:2,Cl:4,N:1},charges:[['Np','+',120],['Cl','-']],glow:['N'],names:[{text:'amide',x:200},{text:'pyridinium chloride',x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Propanoyl chloride</b>, <b>dimethylamine</b> (a 2° amine, one N–H) and <b>pyridine</b>, a weak base.</p><p>Acid derivatives react by <b>nucleophilic acyl substitution</b>: add to the C=O, then kick out the leaving group.</p>'},
    {t:'Step 1: add (attack the C=O)',b:'<p><b>Arrow 1:</b> the N lone pair attacks the δ+ carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons move onto oxygen.</p>'},
    {t:'Tetrahedral intermediate',b:'<p>The carbonyl carbon is now sp<sup>3</sup>, with four groups: the chain, O<sup>−</sup>, Cl and the new N<sup>+</sup>.</p>'},
    {t:'Step 2: eliminate (kick out Cl⁻)',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair comes back down to re-form C=O. <b>Arrow 2:</b> the C–Cl bond breaks and <b>chloride</b> leaves.</p><p>Cl<sup>−</sup> is a very weak base, so it leaves far more easily than the amine would. That is why acyl chlorides are the most reactive acid derivatives.</p>'},
    {t:'Protonated amide',b:'<p>The C=O is back, with N in place of Cl. The N still carries an <b>H</b> and a <b>+ charge</b>.</p>'},
    {t:'Step 3: deprotonate',b:'<p><b>Arrow 1:</b> pyridine takes the H on N<sup>+</sup>. <b>Arrow 2:</b> the N–H electrons stay on nitrogen.</p><p class="note">Why pyridine? Without it, a second amine would take this H (and the HCl), so half the amine would be wasted as its salt.</p>'},
    {t:'Products',b:'<p><b><i>N,N</i>-Dimethylpropanamide</b> (a 3° amide: a 2° amine gives a 3° amide) + <b>pyridinium chloride</b>, which is HCl soaked up by pyridine.</p><p>The amide N lone pair is shared with the C=O by resonance, so amides are the <b>least reactive</b> acid derivatives: this step runs downhill.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true,label:'TS ‡'},{t:2,E:.4,label:'tetrahedral',small:true},{t:3,E:.4},{t:3.5,E:.5,ts:true},{t:4,E:-.2},{t:5,E:-.2},{t:5.5,E:-.08,ts:true},{t:6,E:-.6,label:'amide',below:true}],
    note:'',foot:'Losing Cl⁻ and making the stable amide makes it run all the way forward.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Oc':'The amine attacks the carbonyl carbon, not the oxygen.',
       'lp:N>atom:Cl':'The amine attacks the carbonyl carbon, not chlorine.',
       'bond:Cc-Cl>*':'Not yet: acyl substitution is addition, then elimination. Add to the C=O first.',
       'bond:Cc-Oc>atom:Cc':'The π electrons move onto the oxygen.',
       'lp:Np>atom:Cc':'Here the amine is the nucleophile; pyridine is the base that soaks up the H⁺.'},
    3:{'bond:Cc-N>*':'Losing the amine just runs step 1 backward. Cl⁻ is the much better leaving group.',
       'lp:Oc>atom:Cc':'Aim at the C–O bond: the lone pair re-forms the C=O π bond.',
       'bond:Cc-Cl>atom:Cc':'The C–Cl electrons leave with chlorine.'},
    5:{'lp:Np>atom:N':'Pyridine takes the H, not the nitrogen.',
       'lp:Cl>atom:Hn':'Chloride is far too weak a base. Pyridine takes the proton.',
       'lp:Np>atom:Cc':'The C=O is back already; now remove the H on N⁺.',
       'bond:Hn-N>atom:Hn':'The N–H electrons stay on nitrogen and become its lone pair.'}}}
};
})();
