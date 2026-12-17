/* Ozonolysis (reductive workup): 2-methylbut-2-ene + 1. O3, 2. (CH3)2S -> acetone + acetaldehyde (+ DMSO)
   Added Dec 17 (source check: Ch 8 section 06 names molozonide -> ozonide, no player yet).
   Chemistry notes (Criegee mechanism)
   - 1. O3 adds across the C=C in one concerted step (1,3-dipolar cycloaddition) -> molozonide (1,2,3-trioxolane).
   - 2. The molozonide splits (retro cycloaddition): the C–C bond and one weak O–O bond break -> a carbonyl compound
        (acetaldehyde) + a carbonyl oxide (C=O+–O−, from the acetone side).
   - 3. The two pieces add back together the other way round -> ozonide (1,2,4-trioxolane: C–O–O–C plus a C–O–C bridge).
   - 4. Workup: dimethyl sulfide reduces the ozonide's O–O bond; the products are the two carbonyls and DMSO (no arrows,
        text only). With H2O2 instead, the aldehyde is oxidized on to a carboxylic acid.
   - Ozone approaches the π face, so the alkene is drawn edge-on: on each alkene carbon one group is on a wedge and one
     on a dash. Every atom is tracked: the acetone O comes from the end of ozone that bonded to that carbon.
   - Arrow style for the cycloadditions matches the OsO4 player (a π bond pointed at the atom it ends up bonded to). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, OO=0.83, CO=0.8;
function n(v){return G.norm(v);}
function dir(deg){var r=deg*Math.PI/180;return [Math.cos(r),Math.sin(r),0];}
function at(o,v,len){return G.add(o,G.sc(Array.isArray(v)?n(v):dir(v),len));}
function meH(p,ids,P,M,ph){G.tetra(P,M,.62,ph||0.4).forEach(function(q,k){p[ids[k]]=q;});}
/* builds one state: c = {C1,C2,M1,M2,M3,Hc,Oa,Ob,Oc,S,Q1,Q2} */
function S(c){var p=Object.assign({},c);meH(p,['m1a','m1b','m1c'],c.C1,c.M1);meH(p,['m2a','m2b','m2c'],c.C1,c.M2);meH(p,['m3a','m3b','m3c'],c.C2,c.M3);
  meH(p,['q1a','q1b','q1c'],c.S,c.Q1);meH(p,['q2a','q2b','q2c'],c.S,c.Q2);return p;}
function dms(Sp){return {S:Sp,Q1:at(Sp,[-0.85,-0.55,0.2],1.1),Q2:at(Sp,[0.85,-0.55,0.2],1.1)};}
var DMSpark=[3.1,-1.3,0];
/* alkene edge-on: C1 (two methyls) left, C2 (methyl + H) right */
var C1=[-0.5,0,0], C2=[0.5,0,0];
var ALK={C1:C1,C2:C2,M1:at(C1,[-0.5,-0.45,0.74],1),M2:at(C1,[-0.5,0.45,-0.74],1),M3:at(C2,[0.5,-0.45,0.74],1),Hc:at(C2,[0.5,0.45,-0.74],HL)};
function ozone(Ob){return {Ob:Ob,Oa:at(Ob,[-0.52,-0.85,0],OO),Oc:at(Ob,[0.52,-0.85,0],OO)};}
var S0=S(Object.assign({},ALK,ozone([0,2.35,0.5]),dms(DMSpark)));
var S1=S(Object.assign({},ALK,ozone([0,1.8,0.5]),dms(DMSpark)));
/* molozonide: C1–Oa–Ob–Oc–C2 ring above the C–C bond */
var MOL={C1:C1,C2:C2,Oa:[-0.8,0.92,0.25],Ob:[0,1.5,0.4],Oc:[0.8,0.92,0.25],
  M1:at(C1,[-0.45,-0.6,0.66],1),M2:at(C1,[-0.62,-0.1,-0.78],1),M3:at(C2,[0.45,-0.6,0.66],1),Hc:at(C2,[0.62,-0.1,-0.78],HL)};
var S2=S(Object.assign({},MOL,dms(DMSpark))), S3=S2;
/* carbonyl oxide (left) + acetaldehyde (right), flat in the page */
function pieces(c1,c2){var Oa=at(c1,60,CO),Ob=at(Oa,8,OO);
  return {C1:c1,Oa:Oa,Ob:Ob,M1:at(c1,180,1),M2:at(c1,300,1),C2:c2,Oc:at(c2,235,CO),M3:at(c2,0,1),Hc:at(c2,115,HL)};}
var S4=S(Object.assign({},pieces([-1.45,-0.15,0],[1.35,0.35,0]),dms(DMSpark)));
var S5=S(Object.assign({},pieces([-1.0,-0.15,0],[1.0,0.25,0]),dms(DMSpark)));
/* ozonide: C1–Oa–Ob–C2 on top, Oc bridging below */
var c1o=[-0.75,-0.1,0], c2o=[0.75,-0.1,0];
var OZ={C1:c1o,C2:c2o,Oa:[-0.47,0.8,0],Ob:[0.47,0.8,0],Oc:[0,-0.66,0.1],
  M1:at(c1o,[-0.5,-0.3,0.8],1),M2:at(c1o,[-0.6,0.35,-0.72],1),M3:at(c2o,[0.5,-0.3,0.8],1),Hc:at(c2o,[0.6,0.35,-0.72],HL)};
var S6=S(Object.assign({},OZ,dms([2.75,-0.65,0])));
/* products: acetone, acetaldehyde, DMSO */
var cA=[-2.5,-0.1,0], cB=[0.05,-0.1,0], sP=[2.85,-0.25,0];
var S7=S(Object.assign({C1:cA,Oa:at(cA,90,CO),M1:at(cA,210,1),M2:at(cA,330,1),C2:cB,Oc:at(cB,90,CO),M3:at(cB,330,1),Hc:at(cB,210,HL),
  Ob:at(sP,90,0.9)},dms(sP)));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},M1:{el:'C',label:''},M2:{el:'C',label:''},M3:{el:'C',label:''},Hc:{el:'H'},
  Oa:{el:'O'},Ob:{el:'O'},Oc:{el:'O'},S:{el:'S'},Q1:{el:'C',label:''},Q2:{el:'C',label:''}};
['m1','m2','m3','q1','q2'].forEach(function(m){['a','b','c'].forEach(function(x){atoms[m+x]={el:'H',skel:false};});});
var ST={stereo:1};
function bonds(o){ /* o: {CC, C1Oa, C2Oc, OaOb, ObOc, C2Ob, C1Oc, SOb} */
  var b=[['C1','C2',o.CC],['C1','Oa',o.C1Oa],['C2','Oc',o.C2Oc],['Oa','Ob',o.OaOb],['Ob','Oc',o.ObOc],['C2','Ob',o.C2Ob],['C1','Oc',o.C1Oc],['S','Ob',o.SOb],
    ['C1','M1',1,ST],['C1','M2',1,ST],['C2','M3',1,ST],['C2','Hc',1,ST],['S','Q1',1],['S','Q2',1]];
  ['m1','m2','m3','q1','q2'].forEach(function(m){var par={m1:'M1',m2:'M2',m3:'M3',q1:'Q1',q2:'Q2'}[m];['a','b','c'].forEach(function(x){b.push([par,m+x,1]);});});
  return b;}
var B0={CC:2,C1Oa:0,C2Oc:0,OaOb:2,ObOc:1,C2Ob:0,C1Oc:0,SOb:0}, B2={CC:1,C1Oa:1,C2Oc:1,OaOb:1,ObOc:1,C2Ob:0,C1Oc:0,SOb:0},
    B4={CC:0,C1Oa:2,C2Oc:2,OaOb:1,ObOc:0,C2Ob:0,C1Oc:0,SOb:0}, B6={CC:0,C1Oa:1,C2Oc:1,OaOb:1,ObOc:0,C2Ob:1,C1Oc:1,SOb:0},
    B7={CC:0,C1Oa:2,C2Oc:2,OaOb:0,ObOc:0,C2Ob:0,C1Oc:0,SOb:2};
var DMS=['S','Q1','Q2','q1a','q1b','q1c','q2a','q2b','q2c'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L0={Oa:2,Ob:1,Oc:3}, L2={Oa:2,Ob:2,Oc:2}, L4={Oa:1,Ob:3,Oc:2}, L6={Oa:2,Ob:2,Oc:2,S:2}, L7={Oa:2,Ob:2,Oc:2,S:1};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Ozonolysis',
    equation:'2-methylbut-2-ene &nbsp;<span class="cond">—1. O<sub>3</sub> &nbsp;2. (CH<sub>3</sub>)<sub>2</sub>S→</span>&nbsp; acetone + acetaldehyde',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Ozonolysis mechanism</b>',
    aria:'Animated mechanism of ozonolysis: ozone adds across the double bond to give a molozonide, which splits into a carbonyl compound and a carbonyl oxide, which recombine into an ozonide; dimethyl sulfide then gives acetone and acetaldehyde'},
  view:{width:800,height:450,S:88,cx:400,cy:262,nameY:438,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:L0,charges:[['Ob','+'],['Oc','-']],hide:DMS,names:[{text:'2-methylbut-2-ene',x:400},{text:chem('O_3 (ozone)'),x:560}]},
    {pos:S1,bonds:bonds(B0),lp:L0,charges:[['Ob','+'],['Oc','-']],hide:DMS,glow:['C1','C2','Oa','Oc'],names:[{text:'1. ozone adds: one step, three arrows',x:400}],
     arrows:[{from:'lp:Oc',to:'atom:C2',bend:1,h:.45,title:'Arrow 1: the O⁻ end of ozone bonds to one alkene carbon',ok:'Arrow 1 is right: that end of ozone carries the − charge.'},
             {from:'bond:C1-C2',to:'atom:Oa',bend:1,h:.45,title:'Arrow 2: the C=C π electrons bond to the other end O',ok:'Arrow 2 is right: both C–O bonds form at the same time.'},
             {from:'bond:Oa-Ob',to:'atom:Ob',bend:1,h:.5,title:'Arrow 3: the O=O π electrons move onto the middle O',ok:'Arrow 3 is right: the middle O loses its + charge.'}]},
    {pos:S2,bonds:bonds(B2),lp:L2,hide:DMS,glow:['Oa','Ob','Oc'],names:[{text:'molozonide (three O’s in a row)',x:400}]},
    {pos:S3,bonds:bonds(B2),lp:L2,hide:DMS,glow:['C1','C2'],names:[{text:'2. the molozonide splits',x:400}],
     arrows:[{from:'lp:Oa',to:'bond:C1-Oa',bend:1,h:.5,title:'Arrow 1: an O lone pair makes a C=O',ok:'Arrow 1 is right: that O will carry a +.'},
             {from:'bond:C1-C2',to:'bond:C2-Oc',bend:-1,h:.5,title:'Arrow 2: the C–C bond breaks and its electrons make the other C=O',ok:'Arrow 2 is right: this is where the alkene is cut in two.'},
             {from:'bond:Ob-Oc',to:'atom:Ob',bend:-1,h:.5,title:'Arrow 3: the weak O–O bond breaks onto the middle O',ok:'Arrow 3 is right: the middle O takes a − charge.'}]},
    {pos:S4,bonds:bonds(B4),lp:L4,charges:[['Oa','+',-120],['Ob','-']],hide:DMS,names:[{text:'carbonyl oxide',x:300},{text:'acetaldehyde',x:560}]},
    {pos:S5,bonds:bonds(B4),lp:L4,charges:[['Oa','+',-120],['Ob','-']],hide:DMS,glow:['Ob','Oc'],names:[{text:'3. the pieces add back the other way',x:400}],
     arrows:[{from:'lp:Ob',to:'atom:C2',bend:-1,h:.45,title:'Arrow 1: the O⁻ end of the carbonyl oxide bonds to the aldehyde carbon',ok:'Arrow 1 is right: an O⁻ adds to a C=O carbon.'},
             {from:'bond:C2-Oc',to:'atom:C1',bend:-1,h:.45,title:'Arrow 2: the C=O π electrons bond that O to the other carbon',ok:'Arrow 2 is right: the aldehyde O now bridges the two carbons.'},
             {from:'bond:C1-Oa',to:'atom:Oa',bend:1,h:.45,title:'Arrow 3: the C=O⁺ π electrons move onto that O',ok:'Arrow 3 is right: every O is neutral again.'}]},
    {pos:S6,bonds:bonds(B6),lp:L6,glow:['Oa','Ob'],names:[{text:'ozonide',x:400},{text:chem('2. (CH_3)_2S'),x:650}]},
    {pos:S7,bonds:bonds(B7),lp:L7,glow:['Oa','Oc'],names:[{text:'acetone',x:180},{text:'acetaldehyde',x:410},{text:'DMSO',x:650}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Methylbut-2-ene</b> and <b>ozone</b>, O<sub>3</sub>. Ozone is bent, with a + on the middle O and a − on one end O.</p><p>The alkene is drawn edge-on so you can see ozone come down onto the π bond.</p>'},
    {t:'1. Ozone adds',b:'<p>One concerted step. <b>Arrow 1:</b> the O<sup>−</sup> end bonds to one carbon. <b>Arrow 2:</b> the π bond bonds to the other end O. <b>Arrow 3:</b> the O=O π electrons move onto the middle O.</p>'},
    {t:'Molozonide',b:'<p>A five-membered ring with <b>three O’s in a row</b>. Two O–O bonds this weak make it fall apart at once.</p>'},
    {t:'2. It splits',b:'<p><b>Arrow 1:</b> an O lone pair makes a C=O. <b>Arrow 2:</b> the <b>C–C bond breaks</b>, and its electrons make the other C=O. <b>Arrow 3:</b> an O–O bond breaks.</p><p>This is the moment the old C=C is cut completely.</p>'},
    {t:'Two pieces',b:'<p>Acetaldehyde, and a <b>carbonyl oxide</b> (C=O<sup>+</sup>–O<sup>−</sup>) from the other half.</p>'},
    {t:'3. Recombine',b:'<p>The pieces add back together the other way round. <b>Arrow 1:</b> the O<sup>−</sup> bonds to the aldehyde carbon. <b>Arrow 2:</b> the aldehyde O bonds to the other carbon. <b>Arrow 3:</b> the C=O<sup>+</sup> π electrons go back to that O.</p>'},
    {t:'Ozonide',b:'<p>The <b>ozonide</b>: one O–O bond and one C–O–C bridge. The two carbons are no longer bonded to each other.</p><p>Workup: dimethyl sulfide, (CH<sub>3</sub>)<sub>2</sub>S, reduces the O–O bond.</p>'},
    {t:'Products',b:'<p><b>Acetone</b> (the carbon with two R groups becomes a ketone) and <b>acetaldehyde</b> (the carbon with an H becomes an aldehyde). DMS becomes DMSO.</p><p class="note">With H<sub>2</sub>O<sub>2</sub> instead of DMS (oxidative workup), the aldehyde goes on to a carboxylic acid: acetic acid here.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true,label:'TS ‡'},{t:2,E:-.6,label:'molozonide',small:true},{t:3,E:-.6},{t:3.5,E:-.1,ts:true},{t:4,E:-.35},{t:5,E:-.35},{t:5.5,E:-.15,ts:true},{t:6,E:-1.0,label:'ozonide',small:true},{t:7,E:-1.5,label:'products',below:true}],
    note:'',foot:'Each ring is less stable than the next: molozonide → ozonide → carbonyls.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>atom:Ob':'Bond to an end O of ozone, not the middle one.',
       'lp:Oa>atom:C1':'Start the O⁻ end (the one with the − charge) on the other carbon.',
       'bond:Oa-Ob>atom:Oa':'The O=O π electrons go to the middle O, which had the +.'},
    3:{'bond:Oa-Ob>atom:Ob':'The O–O bond that breaks is the one next to the C–O you keep as a C=O: Ob–Oc.',
       'bond:C1-C2>atom:C1':'The C–C electrons move toward oxygen to make the new C=O.',
       'bond:C1-C2>atom:C2':'The C–C electrons move toward oxygen to make the new C=O.'},
    5:{'lp:Oa>atom:C2':'The O⁻ end (Ob) attacks, not the O⁺.',
       'lp:Ob>atom:C1':'The O⁻ end adds to the aldehyde carbon, the other piece.',
       'bond:C1-Oa>atom:C1':'The C=O⁺ π electrons go to oxygen, making it neutral.'}}}
};
})();
