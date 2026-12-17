/* Gabriel synthesis: phthalimide + KOH, then 1-bromobutane, then H2NNH2 -> butan-1-amine (+ phthalhydrazide)
   Added Dec 17 (source check: Ch 22 section 03 teaches it with this example, no player yet).
   Chemistry notes
   - 1. Hydroxide removes the N–H (pKa ≈ 8-9: the N− charge is shared with both C=O oxygens by resonance).
   - 2. The phthalimide anion does SN2 on the 1° alkyl bromide (backside attack; the CH2 umbrella flips).
        N-alkylphthalimide has no N–H and its N lone pair is tied up by the two C=O's, so it can't be alkylated again.
   - 3. Hydrazine releases the amine: two nucleophilic acyl substitutions (text only; no arrows), giving the cyclic
        phthalhydrazide and R–NH2. Every atom is tracked: the amine's two H's come from hydrazine.
   - K+ left out. Benzene ring drawn flat as a Kekulé hexagon, same layout as the lesson figure. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, NH=0.7, CO=0.85;
function n(v){return G.norm(v);}
function dir(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r),Math.sin(r),z||0]);}
function at(o,v,len){return G.add(o,G.sc(Array.isArray(v)?n(v):dir(v),len));}
/* benzene (pointy top), fused imide ring on the right */
var B={};for(var i=0;i<6;i++){var th=(90-60*i)*Math.PI/180;B['B'+(i+1)]=[Math.cos(th),Math.sin(th),0];}
var bH={h1:at(B.B1,90,.62),h4:at(B.B4,270,.62),h5:at(B.B5,210,.62),h6:at(B.B6,150,.62)};
var Ca=[1.817,0.809,0], Cb=[1.817,-0.809,0], N0=[2.405,0,0];
var IMIDE={Ca:Ca,Cb:Cb,Oa:at(Ca,72,CO),Ob:at(Cb,288,CO)};
function st(){var p=Object.assign({},B,bH,IMIDE);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
function chainH(p){var r=G.sp3Pair(p.P2,p.P1,p.P3);p.q2a=G.add(p.P2,G.sc(r[0],.62));p.q2b=G.add(p.P2,G.sc(r[1],.62));
  r=G.sp3Pair(p.P3,p.P2,p.P4);p.q3a=G.add(p.P3,G.sc(r[0],.62));p.q3b=G.add(p.P3,G.sc(r[1],.62));
  G.tetra(p.P3,p.P4,.62,0.4).forEach(function(q,k){p['q4'+k]=q;});return p;}
/* 1-bromobutane, Br on the right; umbrella (P2 + two H's) toward the left (toward N) */
function rbr(P1,flip,brLen){var s=flip?1:-1,o={P1:P1,Br:at(P1,0,brLen||1.15)};
  o.P2=at(P1,[0.33*s,0.94,0],1);o.q1a=at(P1,[0.33*s,-0.47,0.82],.62);o.q1b=at(P1,[0.33*s,-0.47,-0.82],.62);
  o.P3=at(o.P2,10,1);o.P4=at(o.P3,70,1);return o;}
var WAT=['Ow','Ho','Hn'];
var HIDE_HZ=['Na','Nb','Ha1','Ha2','Hb1','Hb2'];
var hzPark={Na:[-1.5,2.0,0],Nb:[-0.55,2.3,0]};
function hz(Na,Nb){var o={Na:Na,Nb:Nb},d=G.sub(Nb,Na);var ang=Math.atan2(d[1],d[0])*180/Math.PI;
  o.Ha1=at(Na,ang+180-55,NH);o.Ha2=at(Na,ang+180+55,NH,0.4);o.Hb1=at(Nb,ang+55,NH);o.Hb2=at(Nb,ang-55,NH,0.4);return o;}
var Ow0=[4.25,0.1,0];
function hydroxide(O){return {Ow:O,Ho:at(O,20,NH)};}
var S0=st({N:N0,Hn:at(N0,0,NH)},hydroxide(Ow0),chainH(rbr([5.0,-0.2,0],false)),hz(hzPark.Na,hzPark.Nb));
var S1=st({N:N0,Hn:at(N0,0,NH)},hydroxide([3.95,0.05,0]),chainH(rbr([5.0,-0.2,0],false)),hz(hzPark.Na,hzPark.Nb));
/* anion + water (Ow, Ho, Hn) parked up right; bromobutane comes in from the right */
var Ow2=[3.7,-1.5,0], W2={Ow:Ow2,Ho:at(Ow2,20,NH),Hn:at(Ow2,160,NH)};
var S2=st({N:N0},W2,chainH(rbr([4.55,-0.2,0],false)),hz(hzPark.Na,hzPark.Nb));
var S3=st({N:N0},W2,chainH(rbr([3.9,-0.1,0],false)),hz(hzPark.Na,hzPark.Nb));
/* N-butylphthalimide + Br− (umbrella flipped) */
var P1p=at(N0,0,1.0), S4o=rbr(P1p,true);S4o.Br=[5.4,-1.3,0];
var W4={Ow:[4.9,2.2,0],Ho:at([4.9,2.2,0],20,NH),Hn:at([4.9,2.2,0],160,NH)};
var S4=st({N:N0},W4,chainH(S4o),hz(hzPark.Na,hzPark.Nb));
var HZ5={Na:[-1.5,2.0,0],Nb:[-0.55,2.3,0]};HZ5.Ha1=at(HZ5.Na,142,NH);HZ5.Ha2=at(HZ5.Na,250,NH);HZ5.Hb1=at(HZ5.Nb,90,NH);HZ5.Hb2=at(HZ5.Nb,20,NH);
var S5=st({N:N0},W4,chainH(S4o),HZ5);
/* products: phthalhydrazide (Na–Nb bridge the two C=O carbons) + butan-1-amine */
var Na6=[2.683,0.5,0], Nb6=[2.683,-0.5,0], Ca6=[1.817,1.0,0], Cb6=[1.817,-1.0,0];
var N6=[4.3,-0.75,0], P16=at(N6,0,1.0), S6o=rbr(P16,true);S6o.Br=[6.35,-1.6,0];
var S6=st({Ca:Ca6,Cb:Cb6,Oa:at(Ca6,90,CO),Ob:at(Cb6,270,CO),N:N6,Na:Na6,Nb:Nb6,Ha1:at(Na6,30,NH),Hb1:at(Nb6,-30,NH),Ha2:at(N6,250,NH),Hb2:at(N6,-50,NH)},
  W4,chainH(S6o));

var atoms={N:{el:'N'},Hn:{el:'H'},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Oa:{el:'O'},Ob:{el:'O'},Ow:{el:'O'},Ho:{el:'H'},
  P1:{el:'C',label:''},P2:{el:'C',label:''},P3:{el:'C',label:''},P4:{el:'C',label:''},Br:{el:'Br'},
  Na:{el:'N'},Nb:{el:'N'},Ha1:{el:'H'},Ha2:{el:'H'},Hb1:{el:'H'},Hb2:{el:'H'}};
for(var c=1;c<=6;c++)atoms['B'+c]={el:'C',label:''};
['h1','h4','h5','h6','q1a','q1b','q2a','q2b','q3a','q3b','q40','q41','q42'].forEach(function(h){atoms[h]={el:'H',skel:false};});
var IN={inner:[0.0,0,0]};
function bonds(o){ /* o: {NH, OwHn, NP, PBr, NCa, NCb, NaCa, NbCb, NaNb, NHa2, NHb2, NaHa2, NbHb2} */
  var b=[['B1','B2',2,IN],['B2','B3',1],['B3','B4',2,IN],['B4','B5',1],['B5','B6',2,IN],['B6','B1',1],
    ['B2','Ca',1],['B3','Cb',1],['Ca','Oa',2],['Cb','Ob',2],['Ca','N',o.NCa],['Cb','N',o.NCb],['Hn','N',o.NH],['Hn','Ow',o.OwHn],['Ho','Ow',1],
    ['N','P1',o.NP],['Br','P1',o.PBr],['P1','P2',1],['P2','P3',1],['P3','P4',1],['P1','q1a',1],['P1','q1b',1],
    ['P2','q2a',1],['P2','q2b',1],['P3','q3a',1],['P3','q3b',1],['P4','q40',1],['P4','q41',1],['P4','q42',1],
    ['Ca','Na',o.NaCa],['Cb','Nb',o.NbCb],['Na','Nb',1],['Ha1','Na',1],['Hb1','Nb',1],['Ha2','Na',o.NaHa2],['Hb2','Nb',o.NbHb2],['Ha2','N',o.NHa2],['Hb2','N',o.NHb2],
    ['B1','h1',1],['B4','h4',1],['B5','h5',1],['B6','h6',1]];
  return b;}
var B0={NH:1,OwHn:0,NP:0,PBr:1,NCa:1,NCb:1,NaCa:0,NbCb:0,NHa2:0,NHb2:0,NaHa2:1,NbHb2:1},
    B2=Object.assign({},B0,{NH:0,OwHn:1}), B4=Object.assign({},B2,{NP:1,PBr:0}),
    B6=Object.assign({},B4,{NCa:0,NCb:0,NaCa:1,NbCb:1,NHa2:1,NHb2:1,NaHa2:0,NbHb2:0});
var RBR=['P1','P2','P3','P4','Br','q1a','q1b','q2a','q2b','q3a','q3b','q40','q41','q42'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var LPo={Oa:2,Ob:2};function lp(x){return Object.assign({},LPo,x);}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 22',title:'Gabriel synthesis',
    equation:'phthalimide &nbsp;<span class="cond">—1. KOH &nbsp;2. CH<sub>3</sub>(CH<sub>2</sub>)<sub>3</sub>Br &nbsp;3. H<sub>2</sub>NNH<sub>2</sub>→</span>&nbsp; butan-1-amine',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 22 Amines &nbsp;›&nbsp; <b>Gabriel synthesis mechanism</b>',
    aria:'Animated Gabriel synthesis: hydroxide removes the phthalimide N–H, the anion does SN2 on 1-bromobutane, and hydrazine releases butan-1-amine'},
  view:{width:800,height:440,S:78,cx:200,cy:255,nameY:426,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:lp({N:1,Ow:3}),charges:[['Ow','-']],hide:RBR.concat(HIDE_HZ),names:[{text:'phthalimide',x:230},{text:chem('HO^− (from KOH)'),x:520}]},
    {pos:S1,bonds:bonds(B0),lp:lp({N:1,Ow:3}),charges:[['Ow','-']],hide:RBR.concat(HIDE_HZ),glow:['Hn'],names:[{text:'1. remove the N–H',x:300}],
     arrows:[{from:'lp:Ow',to:'atom:Hn',bend:-1,h:.5,title:'Arrow 1: hydroxide takes the N–H proton',ok:'Arrow 1 is right: this N–H is unusually acidic.'},
             {from:'bond:Hn-N',to:'atom:N',bend:-1,h:.5,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N now carries a − charge.'}]},
    {pos:S2,bonds:bonds(B2),lp:lp({N:2,Ow:2}),charges:[['N','-',30]],hide:HIDE_HZ,glow:['N','Oa','Ob'],names:[{text:'phthalimide anion',x:230},{text:'1-bromobutane',x:560}]},
    {pos:S3,bonds:bonds(B2),lp:lp({N:2,Ow:2}),charges:[['N','-',30]],hide:HIDE_HZ,glow:['N','P1'],names:[{text:'2. SN2 on the 1° carbon',x:300}],
     arrows:[{from:'lp:N',to:'atom:P1',bend:1,h:.45,title:'Arrow 1: the N anion attacks the CH2 holding Br, from the back',ok:'Arrow 1 is right: SN2 on a 1° carbon.'},
             {from:'bond:Br-P1',to:'atom:Br',bend:1,h:.5,title:'Arrow 2: bromide leaves',ok:'Arrow 2 is right: Br leaves from the opposite side.'}]},
    {pos:S4,bonds:bonds(B4),lp:lp({N:1,Ow:2,Br:4}),charges:[['Br','-']],hide:HIDE_HZ.concat(WAT),glow:['N','P1'],names:[{text:'N-butylphthalimide',x:260},{text:chem('Br^−'),x:640}]},
    {pos:S5,bonds:bonds(B4),lp:lp({N:1,Ow:2,Br:4,Na:1,Nb:1}),charges:[['Br','-']],hide:WAT,glow:['Na','Nb'],names:[{text:'3. add hydrazine',x:300},{text:chem('H_2NNH_2'),x:140}]},
    {pos:S6,bonds:bonds(B6),lp:lp({N:1,Ow:2,Br:4,Na:1,Nb:1}),charges:[['Br','-']],hide:WAT,glow:['N','Ha2','Hb2'],names:[{text:'phthalhydrazide',x:230},{text:'butan-1-amine',x:500}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Phthalimide</b>: an N–H between two C=O groups. That N–H is unusually acidic (pK<sub>a</sub> ≈ 9), so KOH’s hydroxide can remove it.</p>'},
    {t:'1. Deprotonate',b:'<p><b>Arrow 1:</b> hydroxide takes the N–H proton. <b>Arrow 2:</b> the N–H electrons stay on N.</p>'},
    {t:'Phthalimide anion',b:'<p>The − charge is spread onto <b>both</b> C=O oxygens by resonance, which is why the N–H was so acidic.</p><p>The anion is still a good nucleophile at N.</p>'},
    {t:'2. S<sub>N</sub>2',b:'<p><b>Arrow 1:</b> the N anion attacks the CH<sub>2</sub>–Br carbon from the back. <b>Arrow 2:</b> bromide leaves.</p><p>⚠ S<sub>N</sub>2 only: methyl or 1° alkyl halides.</p>'},
    {t:'N-Alkylphthalimide',b:'<p><b><i>N</i>-Butylphthalimide</b>. Its N has no H left, and its lone pair is shared with both C=O’s, so it <b>can’t be alkylated a second time</b>. That is the whole point: no over-alkylation.</p>'},
    {t:'3. Hydrazine',b:'<p>Hydrazine, H<sub>2</sub>N–NH<sub>2</sub>, attacks each C=O in turn (two nucleophilic acyl substitutions, like making an amide twice).</p>'},
    {t:'Products',b:'<p><b>Butan-1-amine</b>, a clean 1° amine, and the cyclic by-product <b>phthalhydrazide</b>.</p><p>The amine’s two new H’s came from hydrazine.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.2,ts:true},{t:2,E:-.35,label:'anion',small:true},{t:3,E:-.35},{t:3.5,E:.6,ts:true,label:'TS ‡'},{t:4,E:-.5},{t:5,E:-.5},{t:6,E:-.8,label:'products',below:true}],
    note:'',foot:'The S\u004e2 step has the highest barrier.'},
  practice:{mistakes:{
    1:{'lp:Ow>atom:Ca':'Hydroxide acts as a base here: take the N–H proton.','lp:Ow>atom:N':'Aim at the H on nitrogen, not at N itself.',
       'bond:Hn-N>atom:Hn':'The N–H electrons stay on nitrogen.'},
    3:{'lp:Oa>atom:P1':'The nucleophile is the N, not a carbonyl O.','lp:Ob>atom:P1':'The nucleophile is the N, not a carbonyl O.',
       'lp:N>atom:Br':'Attack the carbon holding Br, from the side opposite Br.',
       'bond:Br-P1>atom:P1':'The C–Br electrons leave with bromine.'}}}
};
})();
