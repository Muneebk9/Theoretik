/* DCC coupling: R–CO2H + R′–NH2 + DCC (Cy–N=C=N–Cy) -> R–CO–NH–R′ (amide) + DCU (dicyclohexylurea)
   Added Dec 17 (source check: Ch 26 section 04 uses DCC to join amino acids, no player yet).
   Chemistry notes
   - 1. DCC's N takes the acid's H (carboxylate + protonated DCC).
   - 2. The carboxylate O attacks DCC's central carbon -> O-acylisourea, an activated acid with a great leaving group.
   - 3. The amine adds to the C=O -> tetrahedral intermediate.
   - 4. The C=O re-forms and the isourea leaves.
   - 5. The isourea's N takes the H off the N+; the zwitterion it gives is a resonance form of the neutral urea (DCU).
   - R and R′ stand for the rest of the two amino acids (protected); Cy = cyclohexyl. Condensed labels; in the 3D model each is one ball carrying its name (atoms[].ball).
   - Tetrahedral carbon: O− toward the viewer (wedge), N away (dash). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function dir(deg,z){var r=deg*Math.PI/180;return G.norm([Math.cos(r),Math.sin(r),z||0]);}
function at(o,deg,len,z){return G.add(o,G.sc(dir(deg,z),len));}
function along(o,v,len){return G.add(o,G.sc(G.norm(v),len));}
var Cc=[0,0,0], ACID={Cc:Cc,R:at(Cc,210,1),Oc:at(Cc,90,1),Ox:at(Cc,330,1)};
/* DCC with its N lone pair aimed at the acid H; dx shifts it right */
function dcc(dx){var Na=[2.5+dx,0.35,0],Cd=at(Na,300,1),Nb=at(Cd,300,1);
  return {Na:Na,Cd:Cd,Nb:Nb,Cy1:at(Na,60,1),Cy2:at(Nb,0,1)};}
/* amine, parked up left, aimed at the back face of the carbonyl carbon */
var U=G.norm([-0.62,0.38,-0.75]);
function amine(Nn){return {Nn:Nn,Rn:at(Nn,140,1),Hn1:along(Nn,[-0.9,-0.1,-0.4],HL),Hn2:along(Nn,[0.05,0.9,-0.45],HL)};}
var AM=amine(along(Cc,U,1.9));
function st(){var p={};for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var S0=st(ACID,{Hx:at(ACID.Ox,30,HL)},dcc(0.6),AM);
var S1=st(ACID,{Hx:at(ACID.Ox,30,HL)},dcc(0),AM);
var D2=dcc(0.3);D2.Hx=at(D2.Na,195,HL);
var S2=st(ACID,D2,AM);
/* O-acylisourea */
var Cd3=at(ACID.Ox,30,1), Na3=at(Cd3,90,1), Nb3=at(Cd3,330,1);
var ISO={Cd:Cd3,Na:Na3,Hx:at(Na3,150,HL),Cy1:at(Na3,30,1),Nb:Nb3,Cy2:at(Nb3,30,1)};
var S3=st(ACID,ISO,AM);
/* tetrahedral intermediate: O− wedge, N+ dash */
var Nn4=along(Cc,U,1.0), S4=st(ACID,{Oc:along(Cc,[0.2,0.62,0.76],1.0)},ISO,amine(Nn4));
/* amide (N+ still has two H's) + isourea anion moving off to the right */
var Nn5=at(Cc,330,1), AMD={Nn:Nn5,Rn:at(Nn5,30,1),Hn1:along(Nn5,[0.3,-0.75,0.6],HL),Hn2:along(Nn5,[-0.25,-0.75,-0.6],HL)};
function urea(Cd,dxH){var Na=at(Cd,330,1),Nb=at(Cd,210,1);
  return {Cd:Cd,Ox:at(Cd,90,1),Na:Na,Hx:at(Na,270,HL),Cy1:at(Na,30,1),Nb:Nb,Cy2:at(Nb,270,1)};}
var S5=st(ACID,{Oc:at(Cc,90,1)},urea([3.2,-0.6,0]),AMD);
var U6=urea([4.4,-0.6,0]);U6.Hn1=at(U6.Nb,150,HL);
var S6=st(ACID,{Oc:at(Cc,90,1)},U6,{Nn:Nn5,Rn:at(Nn5,30,1),Hn2:at(Nn5,270,HL)});

var atoms={R:{el:'C',label:'R',ball:'R'},Cc:{el:'C',label:''},Oc:{el:'O'},Ox:{el:'O'},Hx:{el:'H'},
  Na:{el:'N'},Cd:{el:'C',label:''},Nb:{el:'N'},Cy1:{el:'C',label:'Cy',ball:'Cy'},Cy2:{el:'C',label:'Cy',ball:'Cy'},
  Nn:{el:'N'},Rn:{el:'C',label:'R′',ball:'R′'},Hn1:{el:'H'},Hn2:{el:'H'}};
function bonds(o){ /* o: {CO, CcOx, OxHx, NaHx, OxCd, CdNa, CdNb, CcNn, NnHn1, NbHn1} */
  return [['Cc','R',1],['Cc','Oc',o.CO,{stereo:1}],['Cc','Ox',o.CcOx],['Hx','Ox',o.OxHx],['Hx','Na',o.NaHx],['Cd','Ox',o.OxCd],
    ['Cd','Na',o.CdNa],['Cd','Nb',o.CdNb],['Cy1','Na',1],['Cy2','Nb',1],['Cc','Nn',o.CcNn,{stereo:1}],
    ['Nn','Rn',1],['Hn2','Nn',1],['Hn1','Nn',o.NnHn1],['Hn1','Nb',o.NbHn1]];}
var B0={CO:2,CcOx:1,OxHx:1,NaHx:0,OxCd:0,CdNa:2,CdNb:2,CcNn:0,NnHn1:1,NbHn1:0},
    B2=Object.assign({},B0,{OxHx:0,NaHx:1}), B3=Object.assign({},B2,{OxCd:1,CdNa:1}),
    B4=Object.assign({},B3,{CO:1,CcNn:1}), B5=Object.assign({},B4,{CO:2,CcOx:0}),
    B6=Object.assign({},B5,{NnHn1:0,NbHn1:1,OxCd:2,CdNb:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=170;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 26',title:'DCC coupling (amide bond)',
    equation:'R–CO<sub>2</sub>H + R′–NH<sub>2</sub> &nbsp;<span class="cond">—DCC→</span>&nbsp; R–CO–NH–R′ + DCU',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 26 Amino Acids, Peptides and Proteins &nbsp;›&nbsp; <b>DCC coupling mechanism</b>',
    aria:'Animated DCC coupling: the carboxylic acid is activated by DCC as an O-acylisourea, the amine adds to the C=O, and dicyclohexylurea leaves, giving the amide bond'},
  view:{width:800,height:430,S:80,cx:235,cy:190,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,labels:{Cd:'C'},bonds:bonds(B0),lp:{Oc:2,Ox:2,Na:1,Nb:1,Nn:1},names:[{text:'R′–NH₂',x:95},{text:'R–CO₂H (N-protected)',x:265},{text:'DCC',x:520}]},
    {pos:S1,labels:{Cd:'C'},bonds:bonds(B0),lp:{Oc:2,Ox:2,Na:1,Nb:1,Nn:1},glow:['Hx'],names:[{text:'1. DCC takes the acid H',x:L+40}],
     arrows:[{from:'lp:Na',to:'atom:Hx',bend:1,h:.5,title:'Arrow 1: a DCC nitrogen takes the acid’s proton',ok:'Arrow 1 is right: DCC is basic enough to take the CO₂H proton.'},
             {from:'bond:Hx-Ox',to:'atom:Ox',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: a carboxylate forms.'}]},
    {pos:S2,labels:{Cd:'C'},bonds:bonds(B2),lp:{Oc:2,Ox:3,Nb:1,Nn:1},charges:[['Ox','-',300],['Na','+',60]],polarity:[['Cd','+']],glow:['Ox','Cd'],names:[{text:'2. the carboxylate attacks DCC',x:L+40}],
     arrows:[{from:'lp:Ox',to:'atom:Cd',bend:-1,h:.45,title:'Arrow 1: the carboxylate O attacks DCC’s central carbon',ok:'Arrow 1 is right: that carbon is between two N’s and now carries the + charge.'},
             {from:'bond:Cd-Na',to:'atom:Na',bend:-1,h:.55,title:'Arrow 2: the C=N π electrons go onto the protonated N',ok:'Arrow 2 is right: that N becomes a neutral N–H.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,Ox:2,Na:1,Nb:1,Nn:1},glow:['Cc','Nn'],names:[{text:'O-acylisourea: 3. the amine adds',x:L+60}],
     arrows:[{from:'lp:Nn',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: the amine N attacks the C=O carbon',ok:'Arrow 1 is right: the activated acid is now a good electrophile.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:1,h:.55,title:'Arrow 2: the π electrons go onto the carbonyl O',ok:'Arrow 2 is right: a tetrahedral intermediate forms.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:3,Ox:2,Na:1,Nb:1},charges:[['Oc','-',0],['Nn','+',180]],glow:['Ox'],names:[{text:'4. C=O re-forms, the urea part leaves',x:L+60}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:1,h:.4,title:'Arrow 1: an O− lone pair re-forms the C=O',ok:'Arrow 1 is right.'},
             {from:'bond:Cc-Ox',to:'atom:Ox',bend:-1,h:.55,title:'Arrow 2: the C–O bond breaks; the isourea leaves',ok:'Arrow 2 is right: the isourea anion is a stabilized leaving group.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:2,Ox:3,Na:1,Nb:1},charges:[['Ox','-',30],['Nn','+',150]],glow:['Hn1'],names:[{text:'5. proton transfer',x:L}],
     arrows:[{from:'lp:Nb',to:'atom:Hn1',bend:1,h:.5,title:'Arrow 1: the isourea N takes the H on N⁺',ok:'Arrow 1 is right.'},
             {from:'bond:Hn1-Nn',to:'atom:Nn',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on the amide N',ok:'Arrow 2 is right: the amide N is neutral now.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:2,Ox:2,Na:1,Nb:1,Nn:1},glow:['Cc','Nn'],names:[{text:'amide (new peptide bond)',x:L},{text:'DCU (dicyclohexylurea)',x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>An <b>N-protected amino acid</b> (R–CO<sub>2</sub>H), a <b>C-protected amino acid</b> (R′–NH<sub>2</sub>), and <b>DCC</b>, Cy–N=C=N–Cy (Cy = cyclohexyl).</p><p>Mixing an acid and an amine alone only gives a salt. DCC turns the OH into a good leaving group.</p>'},
    {t:'1. Deprotonate the acid',b:'<p><b>Arrow 1:</b> a DCC nitrogen takes the CO<sub>2</sub>H proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'2. Activate',b:'<p><b>Arrow 1:</b> the carboxylate O attacks DCC’s central carbon. <b>Arrow 2:</b> the C=N π electrons go onto the protonated N.</p><p>This gives the <b>O-acylisourea</b>: the acid’s OH has been swapped for a much better leaving group.</p>'},
    {t:'3. The amine adds',b:'<p><b>Arrow 1:</b> the amine N attacks the C=O carbon. <b>Arrow 2:</b> the π electrons go onto the oxygen.</p>'},
    {t:'4. Re-form the C=O',b:'<p>The tetrahedral intermediate collapses. <b>Arrow 1:</b> O<sup>−</sup> re-forms the C=O. <b>Arrow 2:</b> the isourea leaves, taking the C–O electrons.</p>'},
    {t:'5. Proton transfer',b:'<p><b>Arrow 1:</b> the isourea N takes the H on N<sup>+</sup>. <b>Arrow 2:</b> the N–H electrons stay on the amide N.</p>'},
    {t:'Products',b:'<p>The <b>amide</b> (the new peptide bond) and <b>DCU</b>, drawn as its neutral resonance form, O=C(NHCy)<sub>2</sub>.</p><p>DCU is insoluble and filters off, which helps drive the reaction.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.15,ts:true},{t:2,E:.1},{t:2.5,E:.45,ts:true},{t:3,E:-.1,label:'O-acylisourea',small:true},{t:3.5,E:.55,ts:true,label:'TS ‡'},{t:4,E:.25},{t:4.5,E:.4,ts:true},{t:5,E:-.3},{t:5.5,E:-.2,ts:true},{t:6,E:-.75,label:'products',below:true}],
    note:'',foot:'Forming the very stable urea (DCU) pays for the amide bond.'},
  practice:{mistakes:{
    1:{'lp:Nn>atom:Cc':'The acid’s OH is a poor leaving group. Activate the acid with DCC first.',
       'lp:Na>atom:Ox':'Take the H, not the oxygen.',
       'bond:Hx-Ox>atom:Hx':'The O–H electrons stay on oxygen; only the proton moves.'},
    2:{'lp:Ox>atom:Na':'Attack the central carbon, the electrophilic one between the two N’s.',
       'lp:Oc>atom:Cd':'Either carboxylate O can attack; here use the one nearer DCC (the O−).',
       'bond:Cd-Nb>atom:Nb':'Push the π electrons toward the protonated N, the one with the + charge.'},
    3:{'lp:Nn>atom:Cd':'Attack the acyl carbon (C=O), the one that will keep the R group.',
       'lp:Nb>atom:Cc':'The amine is the nucleophile here.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto the oxygen.'},
    4:{'bond:Cc-Nn>atom:Nn':'Kick out the isourea, not the amine you just added: it is the better leaving group.',
       'bond:Cc-Ox>atom:Cc':'The C–O electrons leave with the isourea oxygen.'},
    5:{'lp:Ox>atom:Hn1':'Use the isourea’s N: protonating it gives the stable urea.',
       'bond:Hn1-Nn>atom:Hn1':'The N–H electrons stay on the amide N.'}}}
};
})();
