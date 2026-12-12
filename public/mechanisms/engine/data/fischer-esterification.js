/* Fischer esterification: benzoic acid + CH3OH, H2SO4 (cat.) <=> methyl benzoate + H2O (the Ch 20 lesson's example)
   Chemistry notes
   - Six proton-transfer / addition / elimination steps (P-A-D-P-E-D). In methanol the acid is CH3OH2+; one "shuttle"
     methanol carries every proton, so the catalyst is visibly regenerated at the end.
     1 Protonate the C=O (more electrophilic). 2 Methanol adds to the C=O carbon. 3 Deprotonate the new O+–H.
     4 Protonate an OH (turn it into water, a good leaving group). 5 The other OH's lone pair pushes water out.
     6 Deprotonate the C=O+–H: ester + CH3OH2+.
   - Every step is reversible; excess methanol or removing water drives it to the ester (Le Chatelier).
   - Flat drawing (pitch 0); Kekulé ring with inner double bonds. In the tetrahedral intermediate the incoming OCH3
     is on a wedge (down) and the old OH on a dash (right), so the shuttle can reach each O from the open side. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var R={},RC=[-2,0,0];for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;R['R'+i]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var ring=Object.assign({},R);for(var j=2;j<=6;j++){ring['r'+j]=G.add(R['R'+j],G.sc(n(G.sub(R['R'+j],RC)),.62));}
var Cc=[0,0,0], UPO=n([0.5,0.866,0]), DNO=n([0.5,-0.866,0]);
/* tetrahedral intermediate: incoming OCH3 on a wedge (down), old OH on a dash (right) */
var FR=n([-0.16,-0.73,0.67]), BK=n([0.71,-0.23,-0.67]);
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function st(){var p=Object.assign({Cc:Cc},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  /* methyl H's (3D model only) */
  G.tetra(p.On,p.Cn,.62,0.4).forEach(function(q,i){p['hn'+i]=q;});G.tetra(p.Os,p.Cs,.62,0.4).forEach(function(q,i){p['hs'+i]=q;});return p;}
/* the shuttle methanol: O with CH3 and H at given angles */
function sh(Os,cDeg,hDeg){return {Os:Os,Cs:P(Os,cDeg,1),Hs:P(Os,hDeg,HL)};}
var Oc=UPO, HpOn=P(Oc,15,HL);
var acid={Oc:Oc,Oh:DNO,Hh:P(DNO,6,HL)};
function nucFree(On){return {On:On,Hn:P(On,108,HL),Cn:P(On,300,1)};}
var Os0=P(Oc,15,2.17), S0=st(acid,{Hp:P(Os0,195,HL)},sh(Os0,320,70),nucFree([4.3,-0.9,0]));
var Os1=P(Oc,15,1.87), S1=st(acid,{Hp:P(Oc,15,1.05)},sh(Os1,320,70),nucFree([3.8,-1.0,0]));
var On2=G.sc(FR,1.75), S2=st(acid,{Hp:HpOn},sh(P(HpOn,15,1.45),320,70),{On:On2,Hn:P(On2,345,HL),Cn:P(On2,230,1)});
var tet={Oc:Oc,Hp:HpOn,Oh:BK,Hh:P(BK,30,HL),On:FR,Cn:P(FR,230,1)};
var Hn3=P(FR,345,HL), S3=st(tet,{Hn:Hn3},sh(P(Hn3,345,1.3),40,290));
var Hn4=P(BK,300,1.15), S4=st(tet,{Hn:Hn4},sh(P(Hn4,300,HL),0,200));
var S5=st(tet,{Hn:P(BK,300,HL)},sh(P(Oc,15,2.4),320,70));
var OnE=DNO, Ow=[2.4,-1.5,0];
var ester={Oc:Oc,On:OnE,Cn:P(OnE,0,1),Oh:Ow,Hh:P(Ow,75,HL),Hn:P(Ow,330,HL)};
var S6=st(ester,{Hp:HpOn},sh(P(HpOn,15,1.3),320,70));
var Os7=P(Oc,15,2.05), S7=st(ester,{Hp:P(Os7,195,HL)},sh(Os7,320,70));

var atoms={Cc:{el:'C',label:''},Oc:{el:'O'},Oh:{el:'O'},Hh:{el:'H'},Hp:{el:'H'},On:{el:'O'},Cn:{el:'C',label:'CH3',rv:'H3C'},Hn:{el:'H'},
  Os:{el:'O'},Cs:{el:'C',label:'CH3',rv:'H3C'},Hs:{el:'H'}};
for(var c=1;c<=6;c++)atoms['R'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['r'+h]={el:'H',skel:false};
['hn0','hn1','hn2','hs0','hs1','hs2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
var IN={inner:RC};
function bonds(o){ /* o: {CO, COh, COn, HpOc, HpOs, HnOn, HnOs, HnOh} */
  var b=[['R1','R2',2,IN],['R2','R3',1,IN],['R3','R4',2,IN],['R4','R5',1,IN],['R5','R6',2,IN],['R6','R1',1,IN],['R1','Cc',1],
    ['Cc','Oc',o.CO],['Cc','Oh',o.COh,{stereo:1}],['Cc','On',o.COn,{stereo:1}],['Hh','Oh',1],['Hp','Oc',o.HpOc],['Hp','Os',o.HpOs],
    ['Cn','On',1],['Hn','On',o.HnOn],['Hn','Os',o.HnOs],['Hn','Oh',o.HnOh],['Cs','Os',1],['Hs','Os',1]];
  for(var k=2;k<=6;k++)b.push(['R'+k,'r'+k,1]);
  for(var m=0;m<3;m++){b.push(['Cn','hn'+m,1]);b.push(['Cs','hs'+m,1]);}
  return b;}
var B0={CO:2,COh:1,COn:0,HpOc:0,HpOs:1,HnOn:1,HnOs:0,HnOh:0}, B2=Object.assign({},B0,{HpOc:1,HpOs:0}), B3=Object.assign({},B2,{CO:1,COn:1}),
    B4=Object.assign({},B3,{HnOn:0,HnOs:1}), B5=Object.assign({},B4,{HnOs:0,HnOh:1}), B6=Object.assign({},B5,{CO:2,COh:0}), B7=Object.assign({},B6,{HpOc:0,HpOs:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Fischer esterification',
    equation:'benzoic acid + CH<sub>3</sub>OH &nbsp;<span class="cond">⇌ H<sub>2</sub>SO<sub>4</sub> (cat.)</span>&nbsp; methyl benzoate + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Fischer esterification mechanism</b>',aria:'Animated mechanism of the acid-catalyzed Fischer esterification of benzoic acid with methanol, step by step through the tetrahedral intermediate'},
  view:{width:800,height:430,S:75,cx:330,cy:212,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,Oh:2,On:2,Os:1},charges:[['Os','+']],names:[{text:'benzoic acid',x:180},{text:chem('CH_3OH_2^+ (acid)'),x:540},{text:'methanol',x:670}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,Oh:2,On:2,Os:1},charges:[['Os','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:180}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton',ok:'Arrow 1 is right: the carbonyl O is the most basic site; protonating it activates the C=O.'},
             {from:'bond:Hp-Os',to:'atom:Os',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on the shuttle’s oxygen',ok:'Arrow 2 is right: CH₃OH₂⁺ becomes neutral methanol.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:1,Oh:2,On:2,Os:2},charges:[['Oc','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'2. methanol adds',x:180}],
     arrows:[{from:'lp:On',to:'atom:Cc',bend:-1,h:.45,title:'Arrow 1: methanol attacks the carbonyl carbon',ok:'Arrow 1 is right: the weak nucleophile can attack now that the C=O is protonated.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:1,h:.6,title:'Arrow 2: the C=O π electrons go to the positive oxygen',ok:'Arrow 2 is right: the π electrons move onto O, which becomes an OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,Oh:2,On:1,Os:2},charges:[['On','+']],glow:['Hn'],names:[{text:'3. deprotonate the new O⁺–H',x:180}],
     arrows:[{from:'lp:Os',to:'atom:Hn',bend:1,h:.5,title:'Arrow 1: the shuttle methanol takes the H on the new O⁺',ok:'Arrow 1 is right: a solvent methanol removes the extra proton.'},
             {from:'bond:Hn-On',to:'atom:On',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the OCH₃ oxygen',ok:'Arrow 2 is right: the oxygen becomes neutral again.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,Oh:2,On:2,Os:1},charges:[['Os','+']],glow:['Oh'],names:[{text:'4. protonate an OH',x:180}],
     arrows:[{from:'lp:Oh',to:'atom:Hn',bend:-1,h:.5,title:'Arrow 1: an OH takes a proton from CH₃OH₂⁺',ok:'Arrow 1 is right: protonating the OH turns it into water, a good leaving group.'},
             {from:'bond:Hn-Os',to:'atom:Os',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on the shuttle’s oxygen',ok:'Arrow 2 is right: the shuttle is neutral methanol again.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:2,Oh:1,On:2,Os:2},charges:[['Oh','+']],glow:['Oh'],names:[{text:'5. lose water',x:180}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:-1,h:.7,title:'Arrow 1: the other OH’s lone pair pushes in',ok:'Arrow 1 is right: the OH lone pair forms a C=O⁺ π bond.'},
             {from:'bond:Cc-Oh',to:'atom:Oh',bend:1,h:.6,title:'Arrow 2: water leaves',ok:'Arrow 2 is right: the C–O electrons leave with the water.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:1,Oh:2,On:2,Os:2},charges:[['Oc','+']],glow:['Hp'],names:[{text:'6. deprotonate the C=O⁺–H',x:180},{text:chem('H_2O'),x:520}],
     arrows:[{from:'lp:Os',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the shuttle methanol takes the last extra H',ok:'Arrow 1 is right: methanol removes the proton from the C=O⁺–H.'},
             {from:'bond:Hp-Oc',to:'atom:Oc',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the carbonyl oxygen',ok:'Arrow 2 is right: the ester’s C=O is neutral, and CH₃OH₂⁺ is back.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Oc:2,Oh:2,On:2,Os:1},charges:[['Os','+']],glow:['On'],names:[{text:'methyl benzoate',x:230},{text:chem('H_2O'),x:520},{text:chem('CH_3OH_2^+ (back)'),x:690}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Benzoic acid</b> and <b>methanol</b> (the solvent, in large excess). A little H<sub>2</sub>SO<sub>4</sub> protonates methanol, so the acid in the flask is CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>.</p><p>One methanol (on the upper right) will carry every proton: watch it shuttle.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes a proton. <b>Arrow 2:</b> the H–O electrons stay on the shuttle.</p><p>The protonated C=O is far more electrophilic: weak nucleophiles can now attack.</p>'},
    {t:'2. Methanol adds',b:'<p><b>Arrow 1:</b> a methanol lone pair attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto the positive oxygen.</p>'},
    {t:'3. Deprotonate',b:'<p>Tetrahedral intermediate with an O<sup>+</sup>–H. <b>Arrow 1:</b> the shuttle methanol takes that H. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'4. Protonate an OH',b:'<p>Now the carbon holds two OH groups and an OCH<sub>3</sub>. <b>Arrow 1:</b> one OH takes the proton back from CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on the shuttle.</p><p>OH<sup>−</sup> is a bad leaving group; <b>water</b> is a good one.</p>'},
    {t:'5. Lose water',b:'<p><b>Arrow 1:</b> the other OH’s lone pair pushes in to make C=O<sup>+</sup>. <b>Arrow 2:</b> the C–O bond breaks and <b>water</b> leaves.</p>'},
    {t:'6. Deprotonate',b:'<p><b>Arrow 1:</b> the shuttle methanol takes the H on the C=O<sup>+</sup>. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Products',b:'<p><b>Methyl benzoate</b> + water, and CH<sub>3</sub>OH<sub>2</sub><sup>+</sup> is back: the acid is a <b>catalyst</b>.</p><p>Every step is reversible. Excess methanol or removing water pushes it toward the ester (Le Chatelier); excess water runs it backward (acid hydrolysis).</p><p class="note">Memory aid for the six steps: <b>P-A-D-P-E-D</b> (protonate, add, deprotonate, protonate, eliminate, deprotonate).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.3},{t:2.5,E:.75,ts:true,label:'TS ‡'},{t:3,E:.45},{t:3.5,E:.52,ts:true},{t:4,E:.35},{t:4.5,E:.45,ts:true},{t:5,E:.45},{t:5.5,E:.78,ts:true},{t:6,E:.3},{t:6.5,E:.38,ts:true},{t:7,E:0,label:'products',below:true}],
    note:'',foot:'Products and reactants are close in energy: it is an equilibrium.'},
  practice:{mistakes:{
    1:{'lp:On>atom:Cc':'Methanol is too weak a nucleophile for a neutral C=O. Protonate the C=O first.',
       'lp:Oh>atom:Hp':'Protonate the C=O oxygen: that is what makes the carbonyl carbon electrophilic.',
       'bond:Hp-Os>atom:Hp':'The H–O electrons stay on the shuttle’s oxygen; only the proton moves.'},
    2:{'lp:On>atom:Oc':'Methanol attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-Oh>*':'Not yet: OH⁻ is a bad leaving group. Add first; the OH leaves later as water.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto the positive oxygen.'},
    3:{'lp:Os>atom:On':'The shuttle takes the H, not the oxygen.',
       'bond:Hn-On>atom:Hn':'The O–H electrons stay on oxygen; only the proton moves.',
       'bond:Cc-On>*':'Keep the new C–OCH₃ bond. First remove the extra H.'},
    4:{'lp:Oc>atom:Hn':'Either OH could take it (they are equivalent); here use the OH next to the shuttle.',
       'lp:On>atom:Hn':'Protonating the OCH₃ would just send methanol back out. Protonate an OH.',
       'bond:Hn-Os>atom:Hn':'The H–O electrons stay on the shuttle’s oxygen.'},
    5:{'lp:On>*':'Push from the OH oxygen; the OCH₃ stays as part of the ester.',
       'bond:Cc-On>*':'Keep the C–OCH₃ bond: water is what leaves.',
       'bond:Cc-Oh>atom:Cc':'The C–O electrons leave with the water.'},
    6:{'lp:Oh>atom:Hp':'Water could take it too; here the methanol shuttle does.',
       'bond:Hp-Oc>atom:Hp':'The O–H electrons stay on the carbonyl oxygen.'}}}
};
})();
