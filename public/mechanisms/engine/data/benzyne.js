/* Elimination–addition (benzyne): 4-chlorotoluene + NaNH2, NH3(l) -> 4-methylaniline (+ 3-methylaniline)
   Added Dec 17 (source check: Ch 18 section 04 teaches it with this example, no player yet).
   Chemistry notes
   - No EWG on the ring, so SNAr can't happen. Amide (a very strong base) removes the H ortho to Cl and Cl leaves:
     benzyne. Drawn in one step with three arrows (E2-like), as most courses do; the H actually comes off first.
   - Benzyne's extra π bond is made from two sp2 orbitals in the plane of the ring: weak, strained, very reactive.
     Drawn as a ring triple bond (third line outside the ring).
   - Addition: a second amide adds to one end of the triple bond (here the carbon that held Cl); the in-plane π electrons
     go to the other carbon -> aryl anion with its lone pair in the ring plane.
   - NH3 (the solvent) protonates the aryl anion and amide comes back.
   - Amide can just as well add to the other end of the triple bond, giving 3-methylaniline: a mixture (text only).
   - Counter-ions (Na+) are left out. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, CCl=1.15, CN=0.92, NH=0.62;
function n(v){return G.norm(v);}
function dir(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r),Math.sin(r),z||0]);}
function at(o,deg,len,z){return G.add(o,G.sc(dir(deg,z),len));}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={h3:at(C.C3,120,.62),h5:at(C.C5,240,.62),h6:at(C.C6,300,.62)};
var Cm=at(C.C4,180,1), ME={Cm:Cm};G.tetra(C.C4,Cm,.62,0.3).forEach(function(q,k){ME['m'+k]=q;});
/* amide / ammonia: N with its H's placed away from `toward` (the atom it reacts with) */
function amide(id,N,towardDeg,hids){var r={};r[id]=N;
  r[hids[0]]=at(N,towardDeg+180+52,NH*1.3,0.35);r[hids[1]]=at(N,towardDeg+180-52,NH*1.3,0.35);return r;}
function ammonia(id,N,towardDeg,hids){var r={};r[id]=N;  /* hids[0] points at `toward` */
  r[hids[0]]=at(N,towardDeg,HL);r[hids[1]]=at(N,towardDeg+180+55,HL,0.45);r[hids[2]]=at(N,towardDeg+180-55,HL,-0.45);return r;}
function st(){var p=Object.assign({},C,ringH,ME);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var Hb0=at(C.C2,60,HL), Cl0=at(C.C1,0,CCl);
/* base amide N1 comes in toward Hb from the upper right */
var N1far=at(Hb0,25,2.0), N1near=at(Hb0,40,1.25);
var ang1=Math.atan2(Hb0[1]-N1near[1],Hb0[0]-N1near[0])*180/Math.PI;
var N2park=[3.4,-1.2,0], N2near=at(C.C1,-25,1.55), N2bond=at(C.C1,0,CN);
var S0=st({Hb:Hb0,Cl:Cl0},amide('N1',N1far,205,['n1a','n1b']),amide('N2',N2park,150,['n2a','n2b']));
var S1=st({Hb:Hb0,Cl:Cl0},amide('N1',N1near,ang1,['n1a','n1b']),amide('N2',N2park,150,['n2a','n2b']));
/* benzyne + NH3 + Cl− */
var N1b=[1.95,2.55,0], ClOut=[3.45,1.0,0];
var NH3b=ammonia('N1',N1b,235,['Hb','n1a','n1b']);
var S2=st({Cl:ClOut},NH3b,amide('N2',N2park,150,['n2a','n2b']));
var S3=st({Cl:ClOut},NH3b,amide('N2',N2near,155,['n2a','n2b']));
/* aryl anion: NH2 on C1, lone pair on C2 (in the ring plane); NH3 turns so n1a points at C2 */
var n1aT=at(C.C2,60,1.3), N1t=at(n1aT,60,HL);
var NH3t=ammonia('N1',N1t,240,['n1a','Hb','n1b']);
var NH2on=amide('N2',N2bond,180,['n2a','n2b']);
var S4=st({Cl:ClOut},NH3t,NH2on);
/* product: 4-methylaniline (n1a now on C2), amide back */
var N1p=[2.45,2.3,0];
var S5=st({Cl:ClOut,n1a:at(C.C2,60,HL)},amide('N1',N1p,215,['Hb','n1b']),NH2on);

var atoms={Hb:{el:'H'},Cl:{el:'Cl'},N1:{el:'N'},n1a:{el:'H'},n1b:{el:'H'},N2:{el:'N'},n2a:{el:'H'},n2b:{el:'H'},
  Cm:{el:'C',label:''},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false},
  h3:{el:'H',skel:false},h5:{el:'H',skel:false},h6:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders [12,23,34,45,56,61]; o: {CH, CCl, NHb, Nn1a, Cn1a, CN2} */
  return [['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C2','Hb',o.CH],['C1','Cl',o.CCl],['N1','Hb',o.NHb],['N1','n1a',o.Nn1a],['C2','n1a',o.Cn1a],['N1','n1b',1],
    ['C1','N2',o.CN2],['N2','n2a',1],['N2','n2b',1],['C4','Cm',1],['Cm','m0',1],['Cm','m1',1],['Cm','m2',1],
    ['C3','h3',1],['C5','h5',1],['C6','h6',1]];}
var K=[2,1,2,1,2,1], Y=[3,1,2,1,2,1];
var B0={CH:1,CCl:1,NHb:0,Nn1a:1,Cn1a:0,CN2:0}, B2=Object.assign({},B0,{CH:0,CCl:0,NHb:1}),
    B4=Object.assign({},B2,{CN2:1}), B5=Object.assign({},B4,{Nn1a:0,Cn1a:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var H2=['N2','n2a','n2b'];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Elimination–addition through benzyne',
    equation:'4-chlorotoluene &nbsp;<span class="cond">—NaNH<sub>2</sub>, NH<sub>3</sub>(l)→</span>&nbsp; 4-methylaniline (+ 3-methylaniline)',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>Benzyne mechanism</b>',
    aria:'Animated mechanism of the benzyne reaction: amide removes the hydrogen next to chlorine as chloride leaves, giving benzyne; a second amide adds to the triple bond and ammonia protonates the aryl anion'},
  view:{width:800,height:470,S:72,cx:300,cy:290,nameY:456,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K,B0),lp:{Cl:3,N1:2},charges:[['N1','-']],hide:H2,names:[{text:'4-chlorotoluene',x:300},{text:chem('NH_2^− (from NaNH_2)'),x:560}]},
    {pos:S1,bonds:bonds(K,B0),lp:{Cl:3,N1:2},charges:[['N1','-']],hide:H2,glow:['Hb','Cl'],names:[{text:'1. elimination: H and Cl come off',x:300}],
     arrows:[{from:'lp:N1',to:'atom:Hb',bend:-1,h:.5,title:'Arrow 1: amide takes the H next to Cl',ok:'Arrow 1 is right: NH₂⁻ is a very strong base.'},
             {from:'bond:C2-Hb',to:'bond:C1-C2',bend:-1,h:.6,title:'Arrow 2: the C–H electrons make a new π bond between C1 and C2',ok:'Arrow 2 is right: a second π bond forms, in the plane of the ring.'},
             {from:'bond:C1-Cl',to:'atom:Cl',bend:1,h:.6,title:'Arrow 3: Cl leaves with the C–Cl electrons',ok:'Arrow 3 is right: chloride leaves.'}]},
    {pos:S2,bonds:bonds(Y,B2),lp:{Cl:4,N1:1},charges:[['Cl','-']],hide:H2,glow:['C1','C2'],names:[{text:'benzyne',x:300},{text:chem('NH_3'),x:470},{text:chem('Cl^−'),x:600}]},
    {pos:S3,bonds:bonds(Y,B2),lp:{Cl:4,N1:1,N2:2},charges:[['Cl','-'],['N2','-']],glow:['C1'],names:[{text:'2. addition: amide adds to the triple bond',x:300}],
     arrows:[{from:'lp:N2',to:'atom:C1',bend:-1,h:.5,title:'Arrow 1: a second amide adds to one end of the triple bond',ok:'Arrow 1 is right: amide adds to the carbon that held Cl (it could add to C2 too).'},
             {from:'bond:C1-C2',to:'atom:C2',bend:-1,h:.6,title:'Arrow 2: the in-plane π electrons go to the other carbon',ok:'Arrow 2 is right: C2 now holds a lone pair: an aryl anion.'}]},
    {pos:S4,bonds:bonds(K,B4),lp:{Cl:4,N1:1,N2:1,C2:1},charges:[['Cl','-'],['C2','-',-130]],glow:['n1a'],lpAway:{C2:'C4'},names:[{text:'3. NH₃ protonates the aryl anion',x:300}],
     arrows:[{from:'lp:C2',to:'atom:n1a',bend:1,h:.5,title:'Arrow 1: the aryl anion takes H⁺ from NH₃',ok:'Arrow 1 is right: the C2 lone pair takes a proton from ammonia.'},
             {from:'bond:N1-n1a',to:'atom:N1',bend:1,h:.6,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: amide comes back.'}]},
    {pos:S5,bonds:bonds(K,B5),lp:{Cl:4,N1:2,N2:1},charges:[['Cl','-'],['N1','-']],glow:['N2','n1a'],names:[{text:'4-methylaniline',x:300},{text:chem('NH_2^−'),x:520},{text:chem('Cl^−'),x:620}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>4-Chlorotoluene</b> has no electron-withdrawing group, so S<sub>N</sub>Ar can’t happen. <b>NaNH<sub>2</sub></b> in liquid NH<sub>3</sub> is a very strong base.</p>'},
    {t:'1. Elimination',b:'<p><b>Arrow 1:</b> amide takes the H <b>next to</b> Cl. <b>Arrow 2:</b> the C–H electrons make a second π bond to C1. <b>Arrow 3:</b> Cl leaves.</p><p class="note">Drawn in one step here, as most courses do. The H actually comes off first, then Cl leaves.</p>'},
    {t:'Benzyne',b:'<p><b>Benzyne</b>: a ring with a “triple bond”. The new π bond is made from two sp<sup>2</sup> orbitals <b>in the plane of the ring</b>, so it overlaps poorly: weak, strained and very reactive.</p>'},
    {t:'2. Addition',b:'<p><b>Arrow 1:</b> a second amide adds to one end of the triple bond. <b>Arrow 2:</b> the in-plane π electrons go to the other carbon.</p><p>Amide can add to <b>either</b> end. Here it adds to C1, where Cl was.</p>'},
    {t:'3. Protonation',b:'<p>The <b>aryl anion</b> has its lone pair in the ring plane, so it doesn’t disturb the aromatic π system. <b>Arrow 1:</b> it takes H<sup>+</sup> from NH<sub>3</sub>. <b>Arrow 2:</b> the N–H electrons stay on N, so amide comes back.</p>'},
    {t:'Products',b:'<p><b>4-Methylaniline</b>: NH<sub>2</sub> where Cl was.</p><p class="note">If amide adds to C2 instead, NH<sub>2</sub> ends up one carbon over: <b>3-methylaniline</b>. Benzyne reactions usually give a <b>mixture</b>, which is how you can tell them apart from S<sub>N</sub>Ar.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1.0,ts:true,label:'TS ‡'},{t:2,E:.75,label:'benzyne',small:true},{t:3,E:.75},{t:3.5,E:.85,ts:true},{t:4,E:.2,label:'aryl anion',small:true},{t:4.5,E:.3,ts:true},{t:5,E:-.2,label:'products',below:true}],
    note:'',foot:'Making benzyne is the hard (slow) step.'},
  practice:{mistakes:{
    1:{'lp:N1>atom:C1':'Without an EWG, amide can’t add to the ring. It acts as a base first.',
       'bond:C2-Hb>atom:Hb':'The C–H electrons stay with the ring and make a new π bond.',
       'bond:C1-Cl>atom:C1':'Cl leaves with the C–Cl electrons.'},
    3:{'lp:N2>atom:C3':'Amide adds to one end of the triple bond: C1 or C2.',
       'bond:C1-C2>atom:N2':'The π electrons move onto the other carbon, C2.'},
    4:{'lp:C2>atom:N1':'The aryl anion takes the proton (H), not the nitrogen.',
       'bond:N1-n1a>atom:n1a':'The N–H electrons stay on nitrogen.'}}}
};
})();
