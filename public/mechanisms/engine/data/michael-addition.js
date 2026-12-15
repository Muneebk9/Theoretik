/* Michael addition: diethyl malonate + but-3-en-2-one, NaOEt (EtOH), then H2O/H+ workup -> diethyl 2-(3-oxobutyl)malonate
   Chemistry notes (the Ch 21 lesson's own example)
   - Step 1: ethoxide takes the α-H between the two C=O groups (pKa ~13, below ethanol's ~16, so this is downhill).
     Drawn like the aldol page: three arrows straight to the O-enolate (C–H electrons make C=C, C=O π goes onto O).
   - Step 2 (the Michael step, 1,4-addition): the O− lone pair pushes, the enolate C=C attacks the β-carbon of the enone,
     the enone C=C π moves over to make C=C with the carbonyl carbon, and the C=O π goes onto O -> a new (ketone) enolate.
   - Step 3: the ketone enolate takes a proton on its α-carbon from ethanol; ethoxide is regenerated (catalytic base).
     The H2O/H+ workup just neutralizes the base at the end.
   - Ester OEt groups and ethoxide are condensed labels in the skeletal view; their ethyls are real in the 3D model.
   - Flat drawing (pitch 0). The enone approaches the face of the planar enolate carbon (from the front); in the product
     that carbon is sp3 and its H points straight back. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function z(p,dz){return [p[0],p[1],(p[2]||0)+dz];}
/* malonate frame: C2 up (=O right, OEt left), C1 lower left (=O down, OEt left) */
var C1=P([0,0,0],210,1), C2=[0,1,0];
var mal={C1:C1,O1:P(C1,270,1),X1:P(C1,150,1),C2:C2,O2:P(C2,30,1),X2:P(C2,150,1)};
mal.e1a=P(mal.X1,210,1);mal.e1b=P(mal.e1a,150,1);mal.e2a=P(mal.X2,150,1);mal.e2b=P(mal.e2a,210,1);
/* enone in its product spot: v1 (β, CH2) bonded to Cm at 330 */
var V={v1:P([0,0,0],330,1)};V.v2=P(V.v1,30,1);V.v3=P(V.v2,330,1);V.Ov=P(V.v3,270,1);V.v4=P(V.v3,30,1);
function enone(off){var o={};for(var k in V)o[k]=G.add(V[k],off);
  /* sp2 hydrogens: =CH2 on v1, =CH on v2 */
  o.hv1a=P(o.v1,270,.62);o.hv1b=P(o.v1,150,.62);o.hv2=P(o.v2,90,.62);['hv1a','hv1b','hv2'].forEach(function(h){o[h][2]=off[2];});
  return o;}
/* ethoxide / ethanol O with its (model-only) ethyl */
function etO(O,a1,a2){var c1=P(O,a1,1),c2=P(c1,a2,1);c1[2]=O[2];c2[2]=O[2];return {Ob:O,ob1:c1,ob2:c2};}
function st(){var p=Object.assign({},mal);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  [['e1a','X1','e1b'],['e2a','X2','e2b']].forEach(function(t){var s=G.sp3Pair(p[t[0]],p[t[1]],p[t[2]]);p['h'+t[0]+'1']=G.add(p[t[0]],G.sc(s[0],.62));p['h'+t[0]+'2']=G.add(p[t[0]],G.sc(s[1],.62));
    G.tetra(p[t[0]],p[t[2]],.62,0.3).forEach(function(q,i){p['h'+t[2]+i]=q;});});
  var s=G.sp3Pair(p.ob1,p.Ob,p.ob2);p.hob1a=G.add(p.ob1,G.sc(s[0],.62));p.hob1b=G.add(p.ob1,G.sc(s[1],.62));
  G.tetra(p.ob1,p.ob2,.62,0.3).forEach(function(q,i){p['hob2'+i]=q;});
  G.tetra(p.v3,p.v4,.62,0.5).forEach(function(q,i){p['hv4'+i]=q;});
  return p;}
/* reactant malonate CH2: both H's out of the page, pointing to 330; Hm1 (front, wedge) is the one removed */
var o330=[Math.cos(-Math.PI/6),Math.sin(-Math.PI/6),0];
var Hm1r=G.sc(n(G.add(G.sc(o330,0.58),[0,0,0.81])),.95), Hm2r=G.sc(n(G.add(G.sc(o330,0.58),[0,0,-0.81])),.62);
var Hm2e=P([0,0,0],330,.62); /* enolate: sp2, in the page */
var EN0=enone([2.15,-0.3,0]), EN3=enone([0.75,-0.3,0.85]);
var Ob0=[1.75,-1.25,0], Ob1=G.add(Hm1r,G.sc(o330,1.2));Ob1[2]=Hm1r[2];
var S0=st({Cm:[0,0,0],Hm1:Hm1r,Hm2:Hm2r},EN0,etO(Ob0,300,0));
var S1=st({Cm:[0,0,0],Hm1:Hm1r,Hm2:Hm2r},EN0,etO(Ob1,300,0));
var S2=st({Cm:[0,0,0],Hm1:P(Ob1,150,HL),Hm2:Hm2e},EN0,etO(Ob1,300,0));
S2.Hm1[2]=Ob1[2];
/* ethanol parks above where v2 will be, ready for step 3 */
var Obp=[2.25,1.45,0], HmP=P(Obp,235,HL);
var S3=st({Cm:[0,0,0],Hm1:HmP,Hm2:Hm2e},EN3,etO(Obp,0,30));
/* after the Michael step: Cm sp3 (pushed back a little, its H straight back); v1 sp3; new enolate C=C v2=v3 */
var EN4=enone([0,0,0]), Cm4=[0,0,-0.33];
var s1=G.sp3Pair(EN4.v1,Cm4,EN4.v2); EN4.hv1a=G.add(EN4.v1,G.sc(s1[0],.62)); EN4.hv1b=G.add(EN4.v1,G.sc(s1[1],.62));
var S4=st({Cm:Cm4,Hm1:HmP,Hm2:[0,0,-0.95]},EN4,etO(Obp,0,30));
/* product: v2 sp3; the new H (Hm1) on a wedge, its old H on a dash */
var EN6=Object.assign({},EN4), up=n(G.sub(EN4.v2,G.sc(G.add(EN4.v1,EN4.v3),0.5)));
EN6.hv2=G.add(EN4.v2,G.sc(n(G.add(G.sc(up,0.58),[0,0,-0.81])),.62));
var Hm6=G.add(EN4.v2,G.sc(n(G.add(G.sc(up,0.75),[0,0,0.66])),1.0));
var S6=st({Cm:Cm4,Hm1:Hm6,Hm2:[0,0,-0.95]},EN6,etO([2.45,1.6,0],0,30));

var atoms={Cm:{el:'C',label:''},C1:{el:'C',label:''},C2:{el:'C',label:''},O1:{el:'O'},O2:{el:'O'},
  X1:{el:'O',label:'OEt',rv:'EtO'},X2:{el:'O',label:'OEt',rv:'EtO'},Hm1:{el:'H'},Hm2:{el:'H',skel:false},
  v1:{el:'C',label:''},v2:{el:'C',label:''},v3:{el:'C',label:''},v4:{el:'C',label:''},Ov:{el:'O'},
  Ob:{el:'O',label:'OEt',rv:'EtO'}};
['e1a','e1b','e2a','e2b','ob1','ob2'].forEach(function(c){atoms[c]={el:'C',label:'',skel:false};});
['he1a1','he1a2','he1b0','he1b1','he1b2','he2a1','he2a2','he2b0','he2b1','he2b2','hob1a','hob1b','hob20','hob21','hob22',
 'hv1a','hv1b','hv2','hv40','hv41','hv42'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CmH, ObH, CmC1, C1O1, CmV, v12, v23, v3O, v2H} */
  return [['Cm','C1',o.CmC1],['C1','O1',o.C1O1],['C1','X1',1],['Cm','C2',1],['C2','O2',2],['C2','X2',1],
    ['Cm','Hm1',o.CmH,{stereo:1}],['Hm1','Ob',o.ObH],['v2','Hm1',o.v2H,{stereo:1}],['Cm','Hm2',1],
    ['Cm','v1',o.CmV],['v1','v2',o.v12],['v2','v3',o.v23],['Ov','v3',o.v3O],['v3','v4',1],
    ['X1','e1a',1],['e1a','e1b',1],['X2','e2a',1],['e2a','e2b',1],['Ob','ob1',1],['ob1','ob2',1],
    ['e1a','he1a1',1],['e1a','he1a2',1],['e1b','he1b0',1],['e1b','he1b1',1],['e1b','he1b2',1],
    ['e2a','he2a1',1],['e2a','he2a2',1],['e2b','he2b0',1],['e2b','he2b1',1],['e2b','he2b2',1],
    ['ob1','hob1a',1],['ob1','hob1b',1],['ob2','hob20',1],['ob2','hob21',1],['ob2','hob22',1],
    ['v1','hv1a',1],['v1','hv1b',1],['v2','hv2',1],['v4','hv40',1],['v4','hv41',1],['v4','hv42',1]];}
var B0={CmH:1,ObH:0,CmC1:1,C1O1:2,CmV:0,v12:2,v23:1,v3O:2,v2H:0}, B2=Object.assign({},B0,{CmH:0,ObH:1,CmC1:2,C1O1:1}),
    B4=Object.assign({},B2,{CmC1:1,C1O1:2,CmV:1,v12:1,v23:2,v3O:1}), B6=Object.assign({},B4,{ObH:0,v2H:1,v23:1,v3O:2});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=170, LD={Ob:'right'};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Michael addition',
    equation:'diethyl malonate + but-3-en-2-one &nbsp;<span class="cond">—1. NaOEt &nbsp;2. H<sub>2</sub>O, H<sup>+</sup>→</span>&nbsp; diethyl 2-(3-oxobutyl)malonate',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Michael addition mechanism</b>',aria:'Animated mechanism of the Michael addition: ethoxide makes the malonate enolate, which adds to the beta carbon of but-3-en-2-one, and the new enolate is protonated by ethanol'},
  view:{width:800,height:430,S:72,cx:300,cy:200,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {labelDir:LD,pos:S0,bonds:bonds(B0),lp:{O1:2,O2:2,Ov:2,Ob:3},charges:[['Ob','-',-110]],names:[{text:'diethyl malonate',x:L},{text:chem('EtO^− (base)'),x:440},{text:'but-3-en-2-one',x:640}]},
    {labelDir:LD,pos:S1,bonds:bonds(B0),lp:{O1:2,O2:2,Ov:2,Ob:3},charges:[['Ob','-',-110]],glow:['Hm1'],names:[{text:'1. make the enolate',x:L}],
     arrows:[{from:'lp:Ob',to:'atom:Hm1',bend:1,h:.5,title:'Arrow 1: ethoxide takes the α-H',ok:'Arrow 1 is right: the H between two C=O groups is the most acidic one.'},
             {from:'bond:Cm-Hm1',to:'bond:C1-Cm',bend:1,h:.55,title:'Arrow 2: the C–H electrons make a C=C',ok:'Arrow 2 is right: the C–H electrons stay behind and make the C=C.'},
             {from:'bond:C1-O1',to:'atom:O1',bend:-1,h:.6,title:'Arrow 3: the C=O π electrons go onto oxygen',ok:'Arrow 3 is right: that gives the enolate.'}]},
    {labelDir:LD,pos:S2,bonds:bonds(B2),lp:{O1:3,O2:2,Ov:2,Ob:2},charges:[['O1','-']],glow:['Cm','C1','O1'],names:[{text:'enolate (Michael donor)',x:L},{text:'EtOH',x:470}]},
    {labelDir:LD,pos:S3,bonds:bonds(B2),lp:{O1:3,O2:2,Ov:2,Ob:2},charges:[['O1','-']],polarity:[['v1','+']],glow:['Cm','v1'],names:[{text:'2. add to the β-carbon',x:L}],
     arrows:[{from:'lp:O1',to:'bond:C1-O1',bend:1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: oxygen pushes electrons toward carbon.'},
             {from:'bond:C1-Cm',to:'atom:v1',bend:-1,h:.5,title:'Arrow 2: the enolate C=C attacks the β-carbon',ok:'Arrow 2 is right: the donor adds to the β-carbon (1,4-addition).'},
             {from:'bond:v1-v2',to:'bond:v2-v3',bend:-1,h:.55,title:'Arrow 3: the enone C=C π moves over',ok:'Arrow 3 is right: it makes a new C=C to the carbonyl carbon.'},
             {from:'bond:Ov-v3',to:'atom:Ov',bend:1,h:.6,title:'Arrow 4: the C=O π electrons go onto oxygen',ok:'Arrow 4 is right: the − charge ends up on the acceptor’s oxygen.'}]},
    {labelDir:LD,pos:S4,bonds:bonds(B4),lp:{O1:2,O2:2,Ov:3,Ob:2},charges:[['Ov','-']],glow:['Cm','v1'],names:[{text:'new enolate (new C–C bond)',x:L+30},{text:'EtOH',x:520}]},
    {labelDir:LD,pos:S4,bonds:bonds(B4),lp:{O1:2,O2:2,Ov:3,Ob:2},charges:[['Ov','-']],glow:['Hm1'],names:[{text:'3. protonate the α-carbon',x:L+20}],
     arrows:[{from:'lp:Ov',to:'bond:Ov-v3',bend:-1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:v2-v3',to:'atom:Hm1',bend:1,h:.5,title:'Arrow 2: the C=C electrons take the proton from ethanol',ok:'Arrow 2 is right: the α-carbon is the base here.'},
             {from:'bond:Hm1-Ob',to:'atom:Ob',bend:1,h:.55,title:'Arrow 3: the H–O electrons stay on oxygen',ok:'Arrow 3 is right: ethoxide is made again.'}]},
    {labelDir:LD,pos:S6,bonds:bonds(B6),lp:{O1:2,O2:2,Ov:2,Ob:3},charges:[['Ob','-',-110]],glow:['Cm','v1'],names:[{text:'Michael product',x:L},{text:chem('EtO^− (back)'),x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Diethyl malonate</b> (the Michael donor), <b>but-3-en-2-one</b> (the Michael acceptor) and <b>ethoxide</b>, the base. OEt is shorthand for OCH<sub>2</sub>CH<sub>3</sub>.</p><p>The CH<sub>2</sub> between the two C=O groups is unusually acidic: pK<sub>a</sub> about 13.</p>'},
    {t:'Step 1: make the enolate',b:'<p><b>Arrow 1:</b> ethoxide takes the α-H between the two C=O groups. <b>Arrow 2:</b> the C–H electrons make a C=C. <b>Arrow 3:</b> the C=O π electrons go onto oxygen.</p><p>Ethanol’s pK<sub>a</sub> is about 16, so this step runs downhill.</p>'},
    {t:'Enolate',b:'<p>The <b>enolate</b>: its − charge is shared by both O’s and the central carbon (resonance), which is why it is so stable.</p><p>It reacts through <b>carbon</b>.</p>'},
    {t:'Step 2: 1,4-addition',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the enolate C=C attacks the <b>β-carbon</b>. <b>Arrow 3:</b> the enone C=C π moves over. <b>Arrow 4:</b> the C=O π electrons go onto oxygen.</p><p>The β-carbon is δ+ because the C=O pulls electrons through the C=C.</p>'},
    {t:'New enolate',b:'<p>The new C–C bond is made. The − charge now sits on the <b>acceptor’s</b> enolate.</p>'},
    {t:'Step 3: protonate',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair re-forms C=O. <b>Arrow 2:</b> the C=C electrons take a proton from ethanol. <b>Arrow 3:</b> the H–O electrons stay on oxygen.</p><p>Ethoxide comes back: the base is a <b>catalyst</b>.</p>'},
    {t:'Product',b:'<p><b>Diethyl 2-(3-oxobutyl)malonate</b>: the donor’s carbon is bonded to the acceptor’s old β-carbon.</p><p>The H<sub>2</sub>O, H<sup>+</sup> workup just neutralizes the base.</p><p class="note">A Michael addition is a 1,4-addition. Soft, stabilized enolates like this one add to the β-carbon, not to the C=O.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.35,ts:true},{t:2,E:-.15,label:'enolate',small:true},{t:3,E:-.15},{t:3.5,E:.5,ts:true,label:'TS ‡'},{t:4,E:.1},{t:5,E:.1},{t:5.5,E:.22,ts:true},{t:6,E:-.4,label:'product',below:true}],
    note:'',foot:'Step 2, the new C–C bond, is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Ob>atom:C1':'Ethoxide acts as a base here: take the α-H between the two C=O groups.',
       'lp:Ob>atom:v1':'Not yet: first make the enolate. Ethoxide takes the malonate’s α-H.',
       'lp:Ob>atom:v3':'Not yet: first make the enolate. Ethoxide takes the malonate’s α-H.',
       'bond:Cm-Hm1>atom:Hm1':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:C1-O1>atom:C1':'The π electrons go onto oxygen.'},
    3:{'lp:O1>atom:v1':'Enolates react through carbon. Push from O to re-form C=O, and let the C=C attack.',
       'bond:C1-Cm>atom:v3':'That is 1,2-addition to the C=O. A Michael donor adds to the β-carbon (1,4-addition).',
       'bond:C1-Cm>atom:v2':'The α-carbon isn’t the electrophile. Attack the β-carbon, the far end of the C=C.',
       'bond:v1-v2>atom:v1':'The C=C π electrons move toward the carbonyl carbon, making a new C=C.',
       'bond:Ov-v3>atom:v3':'The C=O π electrons go onto oxygen.'},
    5:{'lp:Ov>atom:Hm1':'Protonating O gives the enol, which tautomerizes to the same ketone. Here the α-carbon takes the proton directly.',
       'bond:v2-v3>atom:Ob':'The C=C takes the H, not the oxygen.',
       'bond:Hm1-Ob>atom:Hm1':'The H–O electrons stay on oxygen.'}}}
};
})();
