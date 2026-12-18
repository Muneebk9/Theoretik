/* Reductive amination: cyclohexanone + CH3NH2 (H+), then NaBH3CN -> N-methylcyclohexanamine
   Added Dec 17; rebuilt Dec 17 with every arrow (MONEY asked for skipped steps to be filled in).
   Chemistry notes
   - Stage 1 = imine formation's first five steps (same atoms and geometry as imine-formation.js): the amine adds,
     O− is protonated, N+ loses H, the OH is protonated, the N lone pair pushes out water -> iminium ion (C=N+).
     At this pH (about 6) the iminium N stays protonated, and that is what gets reduced.
   - Stage 2: cyanoborohydride delivers hydride to the iminium carbon (front face, drawn on a wedge); the C=N π electrons
     go to N, which loses its +. NaBH3CN is too weak to reduce the ketone, so everything goes in one pot.
   - One water carries the protons (H3O+ drawn for the acid). Na+ left out. Flat ring (never a chair). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[-1,0,0], ring={Cc:[0,0,0]};
for(var k=2;k<=6;k++){var th=(k-1)*Math.PI/3;ring['R'+k]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var nb={R2:['Cc','R3'],R3:['R2','R4'],R4:['R3','R5'],R5:['R4','R6'],R6:['R5','Cc']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
var FR=n([0.5,0.5,0.71]), BK=n([0.5,-0.5,-0.71]);
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.N,p.Cn,.62,0.4).forEach(function(q,i){p['hm'+i]=q;});return p;}
/* amine: N with Hn1 (345°), Hn2 (45°), CH3 (105°); its lone pair points back toward the carbonyl carbon (225°) */
function amine(N,noH1,noH2){var z=N[2],r={N:N,Cn:P(N,105,1)};if(!noH1)r.Hn1=P(N,345,HL);if(!noH2)r.Hn2=P(N,45,HL);
  ['Cn','Hn1','Hn2'].forEach(function(id){if(r[id])r[id][2]=z;});return r;}
/* the proton-carrying water: Ow with Hw1, Hw2 (+ the H it is carrying, placed by the caller) */
function wat(Ow){return {Ow:Ow,Hw1:P(Ow,45,HL),Hw2:P(Ow,285,HL)};}
var Ok={Oc:[1,0,0]}, Ow0=[3.2,-1.1,0];
var S0=st(Ok,amine([3.2,0.75,0]),wat(Ow0),{Hp:P(Ow0,165,HL)});
var S1=st(Ok,amine(G.sc(FR,1.9)),wat(Ow0),{Hp:P(Ow0,165,HL)});
/* tetrahedral: N wedge (upper right), O dash (lower right) */
var Nt=G.sc(FR,1.0), Ot=G.sc(BK,1.0);
var Hp2=P(Ot,345,1.05);Hp2[2]=0;var Ow2=P(Hp2,345,HL);
var S2=st({Oc:Ot},amine(Nt),wat(Ow2),{Hp:Hp2});
var HpO=P(Ot,280,HL);HpO[2]=Ot[2];
var am=amine(Nt), Ow3=P([am.Hn1[0],am.Hn1[1],0],345,1.3);
var S3=st({Oc:Ot,Hp:HpO},am,wat(Ow3));
var Hn1b=P(Ot,345,1.1);Hn1b[2]=0;var Ow4=P(Hn1b,345,HL);
var S4=st({Oc:Ot,Hp:HpO},amine(Nt,true),wat(Ow4),{Hn1:Hn1b});
var Hn1c=P(Ot,345,HL);Hn1c[2]=Ot[2];
var S5=st({Oc:Ot,Hp:HpO,Hn1:Hn1c},amine(Nt,true),wat([2.7,-1.55,0]));
/* iminium: C=N in the page; water leaves up right; the carrier lines up under the N–H */
var Ni=[1,0,0], imin={N:Ni,Cn:P(Ni,60,1),Hn2:P(Ni,300,HL)};
var Ol=[3.3,0.9,0], gone={Oc:Ol,Hp:P(Ol,20,HL),Hn1:P(Ol,135,HL)};
var Ow6=P(imin.Hn2,300,1.3);
var S6=st(imin,gone,{Ow:Ow6,Hw1:P(Ow6,30,HL),Hw2:P(Ow6,190,HL)});
var Ow7=[2.2,-1.75,0];
var S7=st({N:Ni,Cn:imin.Cn,Hn2:P(Ow7,135,HL)},gone,{Ow:Ow7,Hw1:P(Ow7,30,HL),Hw2:P(Ow7,200,HL)});

/* NaBH3CN: B with the H it gives (Hh), two more H's and C≡N (3D only); parked top right until the iminium forms */
function at(o,v,len){return G.add(o,G.sc(n(v),len));}
function bh3cn(B,hDir){var r={B:B,Hh:at(B,hDir,1.0)};var q=G.tetra(r.Hh,B,1.0,0.6);r.Hb1=q[0];r.Hb2=q[1];r.Cy=at(B,[0.95,-0.1,-0.3],1.25);r.Ny=at(r.Cy,[0.95,-0.1,-0.3],0.95);return r;}
var BPARK=bh3cn([3.9,1.9,0.4],[-0.4,-0.9,0.1]);
[S0,S1,S2,S3,S4,S5].forEach(function(p){Object.assign(p,BPARK);});
/* S6 iminium: the hydride donor sits over the front face of the C=N carbon; the carrier water moves out of the way */
var Ow6r=[2.6,-1.6,0];
var S6r=st(imin,gone,{Ow:Ow6r,Hw1:P(Ow6r,30,HL),Hw2:P(Ow6r,190,HL)},bh3cn([0.35,1.75,0.85],[-0.15,-0.75,-0.25]));
/* S7 amine: the new C–H on a wedge, N bent slightly back */
var Np=at([0,0,0],[0.92,-0.12,-0.38],1.0);
var Ol7=[3.6,0.35,0], gone7={Oc:Ol7,Hp:P(Ol7,20,HL),Hn1:P(Ol7,135,HL)};
var S7r=st({N:Np,Cn:at(Np,[0.5,0.85,-0.15],1),Hn2:at(Np,[0.35,-0.9,0.1],HL)},gone7,{Ow:Ow6r,Hw1:P(Ow6r,30,HL),Hw2:P(Ow6r,190,HL)},
  bh3cn([0.25,1.75,0.1],[-0.5,-0.8,0.2]),{Hh:at([0,0,0],[0.15,0.5,0.85],HL)});

var atoms={B:{el:'B',label:'BH2CN',rv:'NCH2B',attach:'Hh'},Hh:{el:'H'},Hb1:{el:'H',skel:false},Hb2:{el:'H',skel:false},Cy:{el:'C',skel:false},Ny:{el:'N',skel:false},
  Cc:{el:'C',label:''},Oc:{el:'O'},N:{el:'N'},Cn:{el:'C',label:'CH3',rv:'H3C'},Hn1:{el:'H'},Hn2:{el:'H'},Hp:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'}};
for(var c=2;c<=6;c++){atoms['R'+c]={el:'C',label:''};atoms['hR'+c+'a']={el:'H',skel:false};atoms['hR'+c+'b']={el:'H',skel:false};}
['hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CN, OHp, OwHp, NHn1, OwHn1, OHn1, NHn2, OwHn2, BH, CH} */
  var b=[['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',1],
    ['Cc','Oc',o.CO,{stereo:1}],['Cc','N',o.CN,{stereo:1}],['Hp','Oc',o.OHp],['Hp','Ow',o.OwHp],['Hn1','N',o.NHn1],['Hn1','Ow',o.OwHn1],['Hn1','Oc',o.OHn1],
    ['Hn2','N',o.NHn2],['Hn2','Ow',o.OwHn2],['Cn','N',1],['Hw1','Ow',1],['Hw2','Ow',1],
    ['B','Hh',o.BH===undefined?1:o.BH],['Cc','Hh',o.CH||0,{stereo:1}],['B','Hb1',1],['B','Hb2',1],['B','Cy',1],['Cy','Ny',3]];
  for(var r in nb){b.push([r,'h'+r+'a',1]);b.push([r,'h'+r+'b',1]);}
  for(var m=0;m<3;m++)b.push(['Cn','hm'+m,1]);
  return b;}
var B0={CO:2,CN:0,OHp:0,OwHp:1,NHn1:1,OwHn1:0,OHn1:0,NHn2:1,OwHn2:0}, B2=Object.assign({},B0,{CO:1,CN:1}), B3=Object.assign({},B2,{OHp:1,OwHp:0}),
    B4=Object.assign({},B3,{NHn1:0,OwHn1:1}), B5=Object.assign({},B4,{OwHn1:0,OHn1:1}), B6=Object.assign({},B5,{CO:0,CN:2}), B7r=Object.assign({},B6,{CN:1,BH:0,CH:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=150, BG=['B','Hh','Hb1','Hb2','Cy','Ny'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 22',title:'Reductive amination',
    equation:'cyclohexanone + CH<sub>3</sub>NH<sub>2</sub> &nbsp;<span class="cond">—H<sup>+</sup>; NaBH<sub>3</sub>CN→</span>&nbsp; <i>N</i>-methylcyclohexanamine',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 22 Amines &nbsp;›&nbsp; <b>Reductive amination mechanism</b>',
    aria:'Animated mechanism of reductive amination: cyclohexanone and methylamine form the hemiaminal and then an iminium ion, and sodium cyanoborohydride delivers a hydride to the iminium carbon, giving N-methylcyclohexanamine'},
  view:{width:800,height:430,S:80,cx:310,cy:228,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,hide:BG,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],names:[{text:'cyclohexanone',x:L},{text:'methylamine',x:600},{text:chem('H_3O^+ (acid)'),x:450}]},
    {pos:S1,hide:BG,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:'1. the amine adds',x:L}],
     arrows:[{from:'lp:N',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: the N lone pair attacks the carbonyl carbon',ok:'Arrow 1 is right: the amine is a good nucleophile, even without protonating the C=O.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O becomes O⁻ and N becomes N⁺.'}]},
    {pos:S2,hide:BG,bonds:bonds(B2),lp:{Oc:3,Ow:1},charges:[['Oc','-'],['N','+'],['Ow','+']],glow:['Hp'],names:[{text:'2. protonate the O⁻',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the O⁻ takes a proton from H₃O⁺',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S3,hide:BG,bonds:bonds(B3),lp:{Oc:2,Ow:2},charges:[['N','+']],glow:['Hn1'],names:[{text:'3. deprotonate the N⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hn1',bend:1,h:.5,title:'Arrow 1: water takes a proton off N⁺',ok:'Arrow 1 is right: N⁺–H is acidic.'},
             {from:'bond:Hn1-N',to:'atom:N',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N is neutral again, with its lone pair back.'}]},
    {pos:S4,hide:BG,bonds:bonds(B4),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],glow:['Oc'],names:[{text:'hemiaminal: 4. protonate the OH',x:200}],
     arrows:[{from:'lp:Oc',to:'atom:Hn1',bend:-1,h:.5,title:'Arrow 1: the OH takes a proton from H₃O⁺',ok:'Arrow 1 is right: OH₂⁺ is water, a good leaving group.'},
             {from:'bond:Hn1-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S5,hide:BG,bonds:bonds(B5),lp:{Oc:1,N:1,Ow:2},charges:[['Oc','+']],glow:['Oc'],names:[{text:'5. lose water',x:L}],
     arrows:[{from:'lp:N',to:'bond:Cc-N',bend:-1,h:.55,title:'Arrow 1: the N lone pair pushes in to make C=N',ok:'Arrow 1 is right: nitrogen pushes the water out.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:1,h:.6,title:'Arrow 2: water leaves',ok:'Arrow 2 is right: the C–O electrons leave with the water.'}]},
    {pos:S6r,bonds:bonds(B6),lp:{Oc:2,Ow:2},charges:[['N','+'],['B','-',180]],glow:['Hh','Cc'],names:[{text:'iminium ion: 6. hydride adds',x:200},{text:chem('H_2O'),x:590}],
     arrows:[{from:'bond:B-Hh',to:'atom:Cc',bend:1,h:.5,title:'Arrow 1: the B–H electrons go to the iminium carbon as a hydride',ok:'Arrow 1 is right: hydride adds to the electron-poor carbon of C=N⁺.'},
             {from:'bond:Cc-N',to:'atom:N',bend:1,h:.55,title:'Arrow 2: the C=N π electrons move onto nitrogen',ok:'Arrow 2 is right: N loses its + charge.'}]},
    {pos:S7r,bonds:bonds(B7r),lp:{Oc:2,N:1,Ow:2},glow:['Cc','Hh','N'],names:[{text:'N-methylcyclohexanamine (2° amine)',x:200},{text:chem('BH_2CN'),x:400},{text:chem('H_2O'),x:590}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> and <b>methylamine</b>, with a little acid (drawn as H<sub>3</sub>O<sup>+</sup>). <b>NaBH<sub>3</sub>CN</b> is in the same flask, but it is too weak to reduce the ketone, so it waits for the iminium ion.</p><p>Steps 1–5 are the same as imine formation. One water molecule carries every proton.</p>'},
    {t:'1. The amine adds',b:'<p><b>Arrow 1:</b> the N lone pair attacks the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p><p>Neutral amines are good enough nucleophiles to add to a neutral C=O.</p>'},
    {t:'2. Protonate O⁻',b:'<p>The intermediate has O<sup>−</sup> and N<sup>+</sup>. <b>Arrow 1:</b> O<sup>−</sup> takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p>'},
    {t:'3. Deprotonate N⁺',b:'<p><b>Arrow 1:</b> water takes an H off N<sup>+</sup>. <b>Arrow 2:</b> the N–H electrons stay on N.</p><p>The result is the <b>hemiaminal</b> (carbinolamine): OH and NHCH<sub>3</sub> on one carbon.</p>'},
    {t:'4. Protonate the OH',b:'<p><b>Arrow 1:</b> the OH takes the proton back from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p>OH<sup>−</sup> is a bad leaving group; <b>water</b> is a good one.</p>'},
    {t:'5. Lose water',b:'<p><b>Arrow 1:</b> the N lone pair pushes in to make C=N. <b>Arrow 2:</b> the C–O bond breaks and water leaves.</p><p>The <b>iminium ion</b> (C=N<sup>+</sup>) forms.</p>'},
    {t:'6. Hydride adds',b:'<p>At this pH (about 6) the <b>iminium ion</b> keeps its N–H, so the C=N<sup>+</sup> carbon is very electron-poor.</p><p><b>Arrow 1:</b> cyanoborohydride gives a hydride (H<sup>−</sup>) to that carbon. <b>Arrow 2:</b> the C=N π electrons move onto N.</p><p class="note">NaBH<sub>3</sub>CN is a weak hydride donor (the CN pulls electron density from B). It reduces the iminium ion but leaves the ketone alone, so everything can go in one pot.</p>'},
    {t:'Product',b:'<p><b><i>N</i>-Methylcyclohexanamine</b>, a 2° amine. The C=O became C–N, and the new C–H came from NaBH<sub>3</sub>CN.</p><p>Choose the amine for the product you want: NH<sub>3</sub> → 1°, RNH<sub>2</sub> → 2°, R<sub>2</sub>NH → 3°.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true},{t:2,E:.35},{t:2.5,E:.42,ts:true},{t:3,E:.2},{t:3.5,E:.28,ts:true},{t:4,E:.05,label:'hemiaminal',small:true},{t:4.5,E:.2,ts:true},{t:5,E:.15},{t:5.5,E:.72,ts:true,label:'TS ‡'},{t:6,E:.4,label:'iminium',small:true},{t:6.5,E:.62,ts:true},{t:7,E:-.6,label:'amine',below:true}],
    note:'',foot:'Steps 1–5 are reversible; the hydride step pulls it all to the amine.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Oc':'The amine attacks the carbonyl carbon, not the oxygen.',
       'lp:Oc>atom:Hp':'That also works in acid, but here the amine adds first; the O⁻ is protonated next.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto oxygen.'},
    2:{'lp:Oc>atom:Hn1':'Take the proton from H₃O⁺. (An intramolecular jump to O is drawn as two steps.)',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    3:{'lp:Ow>atom:N':'Water takes the H, not the nitrogen.',
       'lp:Ow>atom:Hn2':'Either N–H works; here take the one next to the water.',
       'bond:Hn1-N>atom:Hn1':'The N–H electrons stay on nitrogen.'},
    4:{'lp:N>atom:Hn1':'Protonating N would just undo step 3. Protonate the OH so water can leave.',
       'bond:Hn1-Ow>atom:Hn1':'The H–O electrons stay on water.'},
    5:{'lp:Oc>*':'Push from the nitrogen lone pair; the O is what leaves.',
       'bond:Cc-N>*':'Keep the C–N bond: water is what leaves.',
       'bond:Cc-Oc>atom:Cc':'The C–O electrons leave with the water.'},
    6:{'bond:B-Hh>atom:N':'Hydride adds to the carbon of C=N⁺, not to nitrogen.',
       'bond:Cc-N>atom:Cc':'The π electrons move onto N, cancelling its + charge.',
       'lp:Ow>atom:Hn2':'At this pH the iminium keeps its N–H: reduce it instead.'}}}
};
})();
