/* Acetylide alkylation: propyne + NaNH2, then CH3CH2Br -> pent-2-yne
   Chemistry notes
   - Step 1: amide (NH2-, from NaNH2) removes the terminal alkyne H (pKa ~25; NH3 pKa ~38, so the equilibrium lies far
     to the acetylide side). The C–H electrons stay on carbon as a lone pair in an sp orbital: the acetylide ion.
   - Step 2: the acetylide is a strong nucleophile and does SN2 on a 1° alkyl halide: backside attack, bromide leaves.
     With 2° or 3° halides the acetylide acts as a base instead (E2), so only methyl and 1° halides work.
   - Drawn flat in the page (pitch 0): the alkyne is linear; the ethyl group's CH2 flips like an umbrella in the SN2.
   - Na+ is a spectator and is not drawn. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;   /* N–H and C–H drawn a little long so the H labels stay readable */
var M=[-2,0,0], C2=[-1,0,0], C1=[0,0,0];
function cl(o){var r={};for(var k in o)r[k]=o[k];return r;}
function hs(parent,atom,len,ph){return G.tetra(parent,atom,len,ph||0);}
/* CH3 on the left end of propyne (3D only) */
var mH=hs(C2,M,.62,0.3);
/* amide: N with two H's, bent; one lone-pair side faces the alkyne H */
function amide(N,dirToH){var u=G.norm(dirToH),p=G.norm(G.cross(u,[0,0,1]));
  return [G.add(N,G.sc(G.norm(G.add(G.sc(u,-.34),G.sc(p,.94))),HL)),G.add(N,G.sc(G.norm(G.add(G.sc(u,-.34),G.sc(p,-.94))),HL))];}
var H1a=G.add(C1,[HL,0,0]);
var N0=[2.9,0.5,0], N1=G.add(H1a,[1.05,0,0]);
var a0=amide(N0,G.sub(H1a,N0)), a1=amide(N1,[-1,0,0]);
/* ammonia after the proton transfer: up and to the right */
var N2=[2.4,1.0,0];
function nhd(x,y){return G.add(N2,G.sc(G.norm([x,y,-0.38]),HL));}   /* pyramidal NH3 seen from above: H's tipped back, lone pair toward the viewer */
var H1b=nhd(-0.8,-0.6), a2=[nhd(0.95,-0.32),nhd(0.2,0.98)];
/* bromoethane: Ca (CH2) lined up behind its C–Br bond; the other three groups point back toward the acetylide */
var Ca3=[1.85,0,0], Br3=G.add(Ca3,[1.25,0,0]);
function ethyl(Ca,from,ph){var t=hs(from,Ca,1,ph);var Cb=null;t.sort(function(a,b){return b[1]-a[1];});Cb=t[0];
  var hA=G.add(Ca,G.sc(G.norm(G.sub(t[1],Ca)),.62)),hB=G.add(Ca,G.sc(G.norm(G.sub(t[2],Ca)),.62));
  var cbh=hs(Ca,Cb,.62,0.5);return {Ca:Ca,Cb:Cb,ha1:hA,ha2:hB,hb0:cbh[0],hb1:cbh[1],hb2:cbh[2]};}
/* phase chosen so one group lies in the page, pointing up (that one is Cb) */
function inPlanePhase(from,Ca){var best=0,bs=-9;for(var ph=0;ph<6.28;ph+=0.01){var t=hs(from,Ca,1,ph),m=Math.max.apply(null,t.map(function(q){return q[1]-Math.abs(q[2])*3;}));if(m>bs){bs=m;best=ph;}}return best;}
var E3=ethyl(Ca3,Br3,inPlanePhase(Br3,Ca3));
var Ca4=[1,0,0], E4=ethyl(Ca4,C1,inPlanePhase(C1,Ca4)), Br4=G.add(Ca3,[2.0,-0.35,0]);

var base={M:M,C2:C2,C1:C1,m0:mH[0],m1:mH[1],m2:mH[2]};
function st(o){var p=cl(base);for(var k in o)p[k]=o[k];return p;}
var parkE=function(Br){var e=cl(E3);e.Br=Br;return e;};
var S0=st(Object.assign({H1:H1a,N:N0,Hn1:a0[0],Hn2:a0[1]},parkE(Br3)));
var S1=st(Object.assign({H1:H1a,N:N1,Hn1:a1[0],Hn2:a1[1]},parkE(Br3)));
var S2=st(Object.assign({H1:H1b,N:N2,Hn1:a2[0],Hn2:a2[1]},parkE(Br3)));
var S3=st(Object.assign({H1:H1b,N:N2,Hn1:a2[0],Hn2:a2[1]},parkE(Br3)));
var S4=st(Object.assign({H1:H1b,N:N2,Hn1:a2[0],Hn2:a2[1]},E4,{Br:Br4}));

var atoms={M:{el:'C',label:''},C2:{el:'C',label:''},C1:{el:'C',label:''},H1:{el:'H'},N:{el:'N'},Hn1:{el:'H'},Hn2:{el:'H'},
  Ca:{el:'C',label:''},Cb:{el:'C',label:''},Br:{el:'Br'}};
['m0','m1','m2','ha1','ha2','hb0','hb1','hb2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CH, NH, CC, CBr} */
  var b=[['M','C2',1],['C2','C1',3],['C1','H1',o.CH],['N','H1',o.NH],['N','Hn1',1],['N','Hn2',1],
         ['C1','Ca',o.CC],['Ca','Br',o.CBr],['Ca','Cb',1],['Ca','ha1',1],['Ca','ha2',1]];
  ['m0','m1','m2'].forEach(function(h){b.push(['M',h,1]);});['hb0','hb1','hb2'].forEach(function(h){b.push(['Cb',h,1]);});
  return b;}
var ETH=['Ca','Cb','Br','ha1','ha2','hb0','hb1','hb2'], NH3=['N','H1','Hn1','Hn2'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 9',title:'Acetylide alkylation: deprotonate, then S<sub>N</sub>2',
    equation:'propyne &nbsp;<span class="cond">—1. NaNH<sub>2</sub> &nbsp;2. CH<sub>3</sub>CH<sub>2</sub>Br→</span>&nbsp; pent-2-yne',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 9 Alkynes &nbsp;›&nbsp; <b>Acetylide alkylation mechanism</b>',aria:'Animated mechanism of propyne deprotonated by amide, then alkylated by bromoethane'},
  view:{width:800,height:400,S:100,cx:330,cy:205,nameY:384,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CH:1,NH:0,CC:0,CBr:1}),hide:ETH,lp:{N:2},charges:[['N','-']],names:[{text:'propyne',x:280},{text:'amide (NaNH<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">)</tspan>',x:620}]},
    {pos:S1,bonds:bonds({CH:1,NH:0,CC:0,CBr:1}),hide:ETH,lp:{N:2},charges:[['N','-']],glow:['H1'],names:[{text:'propyne',x:280},{text:'amide',x:620}],
     arrows:[{from:'lp:N',to:'atom:H1',bend:1,h:.5,title:'Arrow 1: the amide lone pair takes the alkyne hydrogen',ok:'Arrow 1 is right: amide, a very strong base, takes the terminal H.'},
             {from:'bond:C1-H1',to:'atom:C1',bend:1,h:.55,title:'Arrow 2: the C–H electrons stay on carbon',ok:'Arrow 2 is right: the C–H electrons stay on carbon as a lone pair.'}]},
    {pos:S2,bonds:bonds({CH:0,NH:1,CC:0,CBr:1}),hide:ETH,lp:{N:1,C1:1},charges:[['C1','-']],glow:['C1'],names:[{text:'acetylide ion',x:250},{text:'NH<tspan font-size="70%" dy="3">3</tspan>',x:560}]},
    {pos:S3,bonds:bonds({CH:0,NH:1,CC:0,CBr:1}),hide:NH3,lp:{C1:1,Br:3},charges:[['C1','-']],polarity:[['Ca','+'],['Br','-']],glow:['Ca'],names:[{text:'acetylide ion',x:250},{text:'bromoethane',x:560}],
     arrows:[{from:'lp:C1',to:'atom:Ca',bend:1,h:.5,title:'Arrow 1: the acetylide lone pair attacks the CH₂ carbon from the back',ok:'Arrow 1 is right: the acetylide attacks the δ+ carbon from the side opposite bromine.'},
             {from:'bond:Ca-Br',to:'atom:Br',bend:1,h:.55,title:'Arrow 2: the C–Br electrons leave with bromide',ok:'Arrow 2 is right: bromide leaves with both C–Br electrons.'}]},
    {pos:S4,bonds:bonds({CH:0,NH:1,CC:1,CBr:0}),hide:NH3,lp:{Br:4},charges:[['Br','-']],names:[{text:'pent-2-yne',x:300},{text:'bromide',x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Propyne</b> is a terminal alkyne: its C–H is unusually acidic (pK<sub>a</sub> about 25) because the carbon is sp, with 50% s character.</p><p><b>Amide</b>, NH<sub>2</sub><sup>−</sup> from NaNH<sub>2</sub>, is a much stronger base: its conjugate acid NH<sub>3</sub> has pK<sub>a</sub> about 38.</p>'},
    {t:'Deprotonate',b:'<p><b>Arrow 1:</b> a lone pair on N takes the terminal H. <b>Arrow 2:</b> the C–H electrons stay behind on carbon.</p><p>The acid–base equilibrium lies far to the right: the stronger acid (alkyne, 25) gives the weaker acid (NH<sub>3</sub>, 38).</p>'},
    {t:'Acetylide ion',b:'<p>The <b>acetylide ion</b> has a lone pair and a − charge on the sp carbon. It is a strong base <b>and</b> a good nucleophile.</p><p class="note">NaOH or NaOEt are too weak to do this step. Use NaNH<sub>2</sub> (or NaH).</p>'},
    {t:'S<sub>N</sub>2 on a 1° halide',b:'<p>Add <b>bromoethane</b>. <b>Arrow 1:</b> the acetylide lone pair attacks the δ+ CH<sub>2</sub> carbon from the <b>back</b>. <b>Arrow 2:</b> bromide leaves.</p><p class="note">Only methyl and <b>1°</b> halides work. With 2° and 3° halides the acetylide acts as a base and you get <b>E2</b> instead.</p>'},
    {t:'Product',b:'<p><b>Pent-2-yne</b>: a new C–C bond joins the alkyne to the ethyl group. The CH<sub>2</sub> carbon flipped like an umbrella, as in every S<sub>N</sub>2.</p><p>This is how you make a <b>longer alkyne</b> from a shorter one. Ethyne can be alkylated twice, one side at a time.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.45,ts:true,label:'TS₁'},{t:2,E:-.35,label:'acetylide',below:true},{t:3,E:-.35},{t:3.5,E:.75,ts:true,label:'TS₂ ‡'},{t:4,E:-1,label:'product',below:true}],
    note:'',foot:'Two steps: acid–base, then substitution.'},
  practice:{mistakes:{
    1:{'lp:N>atom:C1':'Amide is a base here: it takes the H, not the carbon.',
       'bond:C1-H1>atom:H1':'The C–H electrons stay on carbon; only the proton (H⁺) moves to N.',
       'bond:C1-H1>atom:N':'The C–H electrons stay on carbon. Start the base’s arrow at N’s lone pair.',
       'bond:C1-C2>*':'The triple bond doesn’t react here. The acidic C–H does.'},
    3:{'lp:C1>atom:Br':'Attack the carbon, not bromine: the nucleophile bonds to the δ+ CH₂.',
       'lp:C1>atom:Cb':'Attack the carbon bonded to bromine (the CH₂), from the side opposite Br.',
       'bond:Br-Ca>atom:Ca':'The C–Br electrons leave with bromine, the leaving group.',
       'bond:C1-C2>*':'The triple bond stays. The acetylide’s lone pair does the attacking.'}}}
};
})();
