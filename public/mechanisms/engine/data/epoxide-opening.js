/* Epoxide opening under basic conditions: 2-ethyloxirane + NaOCH3, then H2O -> 1-methoxybutan-2-ol
   Chemistry notes
   - Step 1 is SN2: methoxide attacks the LESS hindered epoxide carbon (the CH2) from the back, opposite the C–O bond,
     and the strained three-membered ring opens. The leaving group is an alkoxide, normally poor, but ring strain
     (about 25 kcal/mol) makes it go.
   - Backside attack inverts the attacked carbon; here it is a CH2, so nothing visible changes. The CH(ethyl) carbon is
     not touched, so its configuration is kept (ethyl stays on the wedge).
   - Step 2: a separate water workup protonates the alkoxide.
   - Under ACID the weak nucleophile goes to the MORE substituted carbon instead (noted in the step text).
   - Flat ring in the page (pitch 0); the ethyl and the CH2 hydrogens stick out of the ring plane. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
var C2=[0,0,0], C1=[1,0,0], Oe0=[0.5,0.87,0], CEN=[0.5,0.29,0];
function outw(c){return G.norm(G.sub([c[0],c[1],0],CEN));}
function pair(c,o){var d=outw(c);return [G.norm(G.add(G.sc(d,.55),[0,0,.83])),G.norm(G.add(G.sc(d,.55),[0,0,-.83]))];}
function front(p){return p[0][2]>p[1][2]?p[0]:p[1];} function back(p){return p[0][2]>p[1][2]?p[1]:p[0];}
/* epoxide: ethyl in front of the ring plane (wedge) on C2, H behind; two H's on C1 */
var p2=pair(C2), p1=pair(C1);
var Ce0=G.add(C2,front(p2)), H2a=G.add(C2,G.sc(back(p2),.62));
var h1a0=G.add(C1,G.sc(p1[0],.62)), h1b0=G.add(C1,G.sc(p1[1],.62));
/* opened: O on C2 in the page (up-left); ethyl and H on C2 keep their faces (retention) */
var OeP=G.add(C2,[-0.5,0.87,0]), q2=G.sp3Pair(C2,C1,OeP);
var CeP=G.add(C2,front(q2)), H2P=G.add(C2,G.sc(back(q2),.62));
/* methoxide comes in along the C1–O axis, from the far side */
var ax=G.norm(G.sub(C1,Oe0));
var Om1=G.add(C1,G.sc(ax,1.65)), Om0=G.add(Om1,[0.55,-0.15,0]), OmP=G.add(C1,ax);
function meo(Om){var Mm=G.add(Om,[1,0,0]),t=G.tetra(Om,Mm,.62,0.4);return {Om:Om,Mm:Mm,mm0:t[0],mm1:t[1],mm2:t[2]};}
var q1=G.sp3Pair(C1,C2,OmP), h1aP=G.add(C1,G.sc(q1[0],.62)), h1bP=G.add(C1,G.sc(q1[1],.62));
/* ethyl's CH3 and hydrogens */
function eth(Ce){var Cf=G.add(Ce,G.sc(G.norm([-0.9,0.42,0.1]),1)),r={Ce:Ce,Cf:Cf};var e=G.sp3Pair(Ce,C2,Cf);r.he1=G.add(Ce,G.sc(e[0],.62));r.he2=G.add(Ce,G.sc(e[1],.62));
  G.tetra(Ce,Cf,.62,0.3).forEach(function(q,i){r['hf'+i]=q;});return r;}
/* water for the workup, lined up with the alkoxide O */
var u=G.norm([-1,0.15,0]);
var Hw3=G.add(OeP,G.sc(u,1.05)), Ow3=G.add(Hw3,G.sc(u,HL)), Hv3=G.add(Ow3,G.sc(G.norm([-0.3,0.95,0]),HL));
var Hw4=G.add(OeP,G.sc(u,HL)), Ow4=G.add(Ow3,[-0.5,-0.05,0]), Hv4=G.add(Ow4,G.sub(Hv3,Ow3));
function st(){var p={C1:C1,C2:C2};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])p[k]=arguments[i][k];return p;}
var W3={Hw:Hw3,Ow:Ow3,Hv:Hv3};
var ring={Oe:Oe0,H2:H2a,h1a:h1a0,h1b:h1b0}, open={Oe:OeP,H2:H2P,h1a:h1aP,h1b:h1bP};
var S0=st(ring,eth(Ce0),meo(Om0),W3);
var S1=st(ring,eth(Ce0),meo(Om1),W3);
var S2=st(open,eth(CeP),meo(OmP),W3);
var S3=st(open,eth(CeP),meo(OmP),W3);
var S4=st(open,eth(CeP),meo(OmP),{Hw:Hw4,Ow:Ow4,Hv:Hv4});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Oe:{el:'O'},Ce:{el:'C',label:''},Cf:{el:'C',label:''},
  Om:{el:'O'},Mm:{el:'C',label:'CH3',rv:'H3C'},Hw:{el:'H'},Ow:{el:'O'},Hv:{el:'H'}};
['H2','h1a','h1b','he1','he2','hf0','hf1','hf2','mm0','mm1','mm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CN, OH, OwH} */
  var b=[['C1','C2',1],['C2','Oe',1,{stereo:1}],['C1','Oe',o.CO,{stereo:1}],['C1','Om',o.CN,{stereo:1}],['Om','Mm',1],
         ['C2','Ce',1,{stereo:1}],['Ce','Cf',1],['C2','H2',1],['C1','h1a',1],['C1','h1b',1],['Ce','he1',1],['Ce','he2',1],
         ['Cf','hf0',1],['Cf','hf1',1],['Cf','hf2',1],['Mm','mm0',1],['Mm','mm1',1],['Mm','mm2',1],
         ['Oe','Hw',o.OH],['Ow','Hw',o.OwH],['Ow','Hv',1]];
  return b;}
var WATER=['Hw','Ow','Hv'];
var nE={text:'2-ethyloxirane',x:360}, nM={text:'methoxide (NaOCH<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">)</tspan>',x:620};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 13',title:'Opening an epoxide with a strong nucleophile',
    equation:'2-ethyloxirane &nbsp;<span class="cond">—1. NaOCH<sub>3</sub> &nbsp;2. H<sub>2</sub>O→</span>&nbsp; 1-methoxybutan-2-ol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 13 Ethers and Epoxides &nbsp;›&nbsp; <b>Epoxide opening mechanism</b>',aria:'Animated mechanism of methoxide opening 2-ethyloxirane at the less hindered carbon'},
  view:{width:800,height:420,S:95,cx:390,cy:190,nameY:404,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({CO:1,CN:0,OH:0,OwH:1}),hide:WATER,lp:{Oe:2,Om:3},charges:[['Om','-']],names:[nE,nM]},
    {pos:S1,bonds:bonds({CO:1,CN:0,OH:0,OwH:1}),hide:WATER,lp:{Oe:2,Om:3},charges:[['Om','-']],polarity:[['C1','+']],glow:['C1'],names:[nE,nM],
     arrows:[{from:'lp:Om',to:'atom:C1',bend:-1,h:.5,title:'Arrow 1: methoxide attacks the CH₂ carbon from the back',ok:'Arrow 1 is right: the strong nucleophile attacks the less hindered carbon, opposite the C–O bond.'},
             {from:'bond:C1-Oe',to:'atom:Oe',bend:-1,h:.5,title:'Arrow 2: the C–O bond breaks and the ring opens',ok:'Arrow 2 is right: the C–O electrons go to oxygen and the strained ring opens.'}]},
    {pos:S2,bonds:bonds({CO:0,CN:1,OH:0,OwH:1}),hide:WATER,lp:{Oe:3,Om:2},charges:[['Oe','-']],glow:['Oe'],names:[{text:'alkoxide',x:400}]},
    {pos:S3,bonds:bonds({CO:0,CN:1,OH:0,OwH:1}),lp:{Oe:3,Om:2,Ow:2},charges:[['Oe','-']],glow:['Hw'],names:[{text:'alkoxide + water (workup)',x:360}],
     arrows:[{from:'lp:Oe',to:'atom:Hw',bend:1,h:.5,title:'Arrow 1: the alkoxide takes a proton from water',ok:'Arrow 1 is right: the alkoxide is a strong base and takes water’s proton.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on water’s oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, leaving hydroxide.'}]},
    {pos:S4,bonds:bonds({CO:0,CN:1,OH:1,OwH:0}),lp:{Oe:2,Om:2,Ow:3},charges:[['Ow','-']],names:[{text:'1-methoxybutan-2-ol',x:430},{text:'hydroxide',x:130}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Ethyloxirane</b> is an epoxide: a three-membered ring with about 25 kcal/mol of ring strain. Its two carbons differ: a <b>CH<sub>2</sub></b> and a <b>CH</b> carrying the ethyl group.</p><p><b>Methoxide</b> (from NaOCH<sub>3</sub>) is a strong, negatively charged nucleophile.</p>'},
    {t:'S<sub>N</sub>2 at the less hindered carbon',b:'<p><b>Arrow 1:</b> methoxide attacks the <b>CH<sub>2</sub></b> from the back, opposite the C–O bond. <b>Arrow 2:</b> that C–O bond breaks and the ring opens.</p><p>Strong nucleophiles always pick the <b>less hindered</b> carbon: this is plain S<sub>N</sub>2, and S<sub>N</sub>2 hates crowding.</p>'},
    {t:'Alkoxide',b:'<p>The ring is open. Oxygen, still on the CH carbon, now carries a − charge: an <b>alkoxide</b>.</p><p>The attacked CH<sub>2</sub> was inverted, but with two H’s you can’t see it. The CH carbon was never touched, so the ethyl stays on its <b>wedge</b>: configuration kept.</p>'},
    {t:'Workup: protonate',b:'<p>Add <b>water</b> in a separate step. <b>Arrow 1:</b> the alkoxide takes a proton. <b>Arrow 2:</b> the O–H electrons stay on water’s oxygen.</p>'},
    {t:'Product',b:'<p><b>1-Methoxybutan-2-ol</b>: OCH<sub>3</sub> on the end carbon (C1), OH on C2.</p><p class="note">Under <b>acid</b> (H<sub>2</sub>SO<sub>4</sub>, CH<sub>3</sub>OH) the epoxide O is protonated first and the weak nucleophile adds to the <b>more substituted</b> carbon instead, giving 2-methoxybutan-1-ol. Both routes attack from the back (anti).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.8,ts:true,label:'TS₁ ‡'},{t:2,E:-.45,label:'alkoxide',below:true},{t:3,E:-.45},{t:3.5,E:-.2,ts:true,label:'TS₂'},{t:4,E:-.7,label:'alcohol',below:true}],
    note:'',foot:'Ring strain drives step 1 downhill.'},
  practice:{mistakes:{
    1:{'lp:Om>atom:C2':'With a strong nucleophile, attack the less hindered carbon: the CH₂, not the CH with the ethyl group.',
       'lp:Om>atom:Oe':'The nucleophile bonds to a ring carbon, not to the epoxide oxygen.',
       'bond:C2-Oe>atom:Oe':'Break the C–O bond at the carbon that is attacked (the CH₂).',
       'bond:C1-Oe>atom:C1':'The C–O electrons go to oxygen, which leaves as the alkoxide.',
       'lp:Oe>*':'The epoxide oxygen’s lone pairs don’t move here. It is the leaving group.'},
    3:{'lp:Oe>atom:Ow':'The alkoxide takes water’s H, not its oxygen.',
       'bond:Hw-Ow>atom:Hw':'The O–H electrons stay on water’s oxygen; only the proton moves.',
       'lp:Om>*':'The ether oxygen (OCH₃) is not basic enough. The negatively charged alkoxide takes the proton.'}}}
};
})();
