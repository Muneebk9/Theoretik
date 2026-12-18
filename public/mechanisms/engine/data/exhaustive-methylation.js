/* Exhaustive methylation (step 1 of the Hofmann elimination): pentan-2-amine + excess CH3I, K2CO3
   -> (pentan-2-yl)trimethylammonium iodide; then Ag2O, H2O swaps I- for HO-.
   Added Dec 18 after a source check (Master Organic Chemistry, Hofmann elimination): the Hofmann player starts from
   the quaternary ammonium ion, so the methylations get their own player, embedded just before it in Ch 22.
   Chemistry notes
   - Three SN2 reactions on CH3I (N lone pair attacks the CH3 from the back, I- leaves). After the first two, a base
     removes the N–H proton so N has a lone pair again. The third gives a quaternary ammonium ion: no H left, so it stops.
   - Base: carbonate (drawn as KO2C–O-, the K+ omitted); it becomes HCO3-. Spent bases and iodides fade out; the last
     iodide stays as the counterion.
   - Ag2O, H2O: Ag+ pulls out I- as solid AgI and leaves HO- as the counterion (an ion swap, no bonds to the organic
     ion change, so no arrows). Heat then runs the E2 in the Hofmann elimination player.
   - Drawn flat (pitch 0). N sits above C2; its three free slots point up-left (150°), up (90°) and up-right (30°).
     Each CH3I comes in along the slot that holds the lone pair, so the attack is backside. CH3 is a label; its H's
     are 3D only and flip like an umbrella in the SN2. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, NC=1.0, CI=1.3;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function U(deg){var r=deg*Math.PI/180;return [Math.cos(r),Math.sin(r),0];}
/* pentan-2-amine: C2 at the origin, N straight up */
var C2=[0,0,0], C1=P(C2,210,1), C3=P(C2,330,1), C4=P(C3,30,1), C5=P(C4,330,1), N=[0,1,0];
var chain={C1:C1,C2:C2,C3:C3,C4:C4,C5:C5,N:N,h2:[0,-0.25,-0.58]};
G.tetra(C2,C1,.62,0.3).forEach(function(q,i){chain['h1'+i]=q;});
[['C3',C2,C4],['C4',C3,C5]].forEach(function(t){var c=chain[t[0]],q=G.sp3Pair(c,t[1],t[2]);chain['h'+t[0].charAt(1)+'a']=G.add(c,G.sc(q[0],.62));chain['h'+t[0].charAt(1)+'b']=G.add(c,G.sc(q[1],.62));});
G.tetra(C4,C5,.62,0.3).forEach(function(q,i){chain['h5'+i]=q;});
var SL={1:90,2:150,3:30};          /* slot angle for methyl k */
/* methyl k: carbon Mk, iodine Ik, model H's mk0-2 (away from whatever the carbon is bonded to) */
function mi(k,dC,dI,o){var d=U(SL[k]),M=G.add(N,G.sc(d,dC)),I=G.add(N,G.sc(d,dI));o['M'+k]=M;o['I'+k]=I;
  G.tetra(I,M,.62,0.2).forEach(function(q,i){o['m'+k+i]=q;});return o;}
function mn(k,o,Ipos){var M=G.add(N,G.sc(U(SL[k]),NC));o['M'+k]=M;o['I'+k]=Ipos;G.tetra(N,M,.62,0.2).forEach(function(q,i){o['m'+k+i]=q;});return o;}
/* base j: O- (Ob), carbon Cb (label CO2K), model-only O's; comes in along the slot of the H it will take */
function bs(j,Ob,deg,o){var d=U(deg),Cb=G.add(Ob,G.sc(d,1.0));o['Ob'+j]=Ob;o['Cb'+j]=Cb;
  var q=G.tetra(Ob,Cb,1.0,0.4);o['Oq'+j]=q[0];o['Or'+j]=q[1];return o;}
function hN(id,deg,o){o[id]=G.add(N,G.sc(U(deg),HL));return o;}
var FAR={};        /* parking spots for things not on stage yet / any more */
mi(1,1.9,1.9+CI,FAR);mi(2,2.2,2.2+CI,FAR);mi(3,2.2,2.2+CI,FAR);
bs(1,G.add(N,G.sc(U(150),2.4)),150,FAR);bs(2,G.add(N,G.sc(U(30),2.4)),30,FAR);
function st(){var s=Object.assign({},chain,FAR);for(var a=0;a<arguments.length;a++)Object.assign(s,arguments[a]);
  if(!s.Hx)s.Hx=P(s.Ox,60,HL);return s;}
var Ox0=[2.6,2.6,0];FAR.Ox=Ox0;
/* 0-1: amine + first CH3I straight above N */
var S0=st(hN('Ha',150,{}),hN('Hb',30,{}),mi(1,1.7,1.7+CI,{}));
var S1=st(hN('Ha',150,{}),hN('Hb',30,{}),mi(1,1.5,1.5+CI,{}));
/* 2: N+–CH3; I- drifts up right; base 1 lines up with Ha */
var I1off=[1.6,3.3,0];
var S2=st(hN('Ha',150,{}),hN('Hb',30,{}),mn(1,{},I1off),bs(1,G.add(N,G.sc(U(150),1.95)),150,{}));
/* 3: Ha now on base 1 (HCO3-, fading); second CH3I comes in along 150 */
var HaB=G.add(N,G.sc(U(150),2.6));
var spent1=bs(1,G.add(N,G.sc(U(178),3.0)),178,{});spent1.Ha=G.add(spent1.Ob1,G.sc(U(-2),HL));
var S3=st(spent1,hN('Hb',30,{}),mn(1,{},I1off),mi(2,1.6,1.6+CI,{}));
/* 4: N+(CH3)2H; base 2 lines up with Hb */
var I2off=[-2.6,1.2,0];
var S4=st({Ha:spent1.Ha},hN('Hb',30,{}),mn(1,{},I1off),mn(2,{},I2off),bs(2,G.add(N,G.sc(U(30),1.95)),30,{}));
var spent2=bs(2,G.add(N,G.sc(U(-5),4.2)),0,{});spent2.Hb=G.add(spent2.Ob2,G.sc(U(180),HL));
var S5=st({Ha:spent1.Ha},spent2,mn(1,{},I1off),mn(2,{},I2off),mi(3,1.6,1.6+CI,{}));
/* 6: quaternary ammonium iodide; 7: the iodide is swapped for hydroxide */
var I3off=[1.9,2.2,0];
var S6=st({Ha:spent1.Ha,Hb:spent2.Hb},mn(1,{},I1off),mn(2,{},I2off),mn(3,{},I3off));
var S7=st({Ha:spent1.Ha,Hb:spent2.Hb},mn(1,{},I1off),mn(2,{},I2off),mn(3,{},[3.0,2.9,0]),{Ox:[1.9,2.2,0]});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},C5:{el:'C',label:''},N:{el:'N'},
  Ha:{el:'H'},Hb:{el:'H'},h2:{el:'H',skel:false},Ox:{el:'O'},Hx:{el:'H'}};
['h10','h11','h12','h3a','h3b','h4a','h4b','h50','h51','h52'].forEach(function(h){atoms[h]={el:'H',skel:false};});
[1,2,3].forEach(function(k){atoms['M'+k]={el:'C',label:'CH3',rv:'H3C'};atoms['I'+k]={el:'I'};for(var i=0;i<3;i++)atoms['m'+k+i]={el:'H',skel:false};});
[1,2].forEach(function(j){atoms['Ob'+j]={el:'O'};atoms['Cb'+j]={el:'C',label:'CO2K',rv:'KO2C'};atoms['Oq'+j]={el:'O',skel:false};atoms['Or'+j]={el:'O',skel:false};});
function bonds(o){ /* o: {NM1,NM2,NM3, MI1,MI2,MI3, NHa,NHb, ObHa,ObHb} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C2','N',1],['C2','h2',1],
    ['N','Ha',o.NHa],['N','Hb',o.NHb],['Ha','Ob1',o.ObHa||0],['Hb','Ob2',o.ObHb||0],['Hx','Ox',1]];
  ['h10','h11','h12'].forEach(function(h){b.push(['C1',h,1]);});['h50','h51','h52'].forEach(function(h){b.push(['C5',h,1]);});
  b.push(['C3','h3a',1],['C3','h3b',1],['C4','h4a',1],['C4','h4b',1]);
  [1,2,3].forEach(function(k){b.push(['M'+k,'N',o['NM'+k]],['I'+k,'M'+k,o['MI'+k]===undefined?1:o['MI'+k]]);for(var i=0;i<3;i++)b.push(['M'+k,'m'+k+i,1]);});
  [1,2].forEach(function(j){b.push(['Cb'+j,'Ob'+j,1],['Cb'+j,'Oq'+j,2],['Cb'+j,'Or'+j,1]);});
  return b;}
var B0={NM1:0,NM2:0,NM3:0,NHa:1,NHb:1}, B2=Object.assign({},B0,{NM1:1,MI1:0}), B3=Object.assign({},B2,{NHa:0,ObHa:1}),
    B4=Object.assign({},B3,{NM2:1,MI2:0}), B5=Object.assign({},B4,{NHb:0,ObHb:1}), B6=Object.assign({},B5,{NM3:1,MI3:0});
var MET=function(k){return ['M'+k,'I'+k,'m'+k+'0','m'+k+'1','m'+k+'2'];};
var BASE=function(j){return ['Ob'+j,'Cb'+j,'Oq'+j,'Or'+j];};
var OH=['Ox','Hx'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=270;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 22',title:'Exhaustive methylation (Hofmann step 1)',
    equation:'pentan-2-amine &nbsp;<span class="cond">—CH<sub>3</sub>I (excess), K<sub>2</sub>CO<sub>3</sub>→</span>&nbsp; trimethylammonium iodide &nbsp;<span class="cond">—Ag<sub>2</sub>O, H<sub>2</sub>O→</span>&nbsp; trimethylammonium hydroxide',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 22 Amines &nbsp;›&nbsp; <b>Exhaustive methylation mechanism</b>',
    aria:'Animated exhaustive methylation of pentan-2-amine: three SN2 reactions with methyl iodide, with carbonate removing the N–H protons in between, give a quaternary ammonium ion; silver oxide then swaps iodide for hydroxide'},
  view:{width:800,height:440,S:66,cx:330,cy:300,nameY:424,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:MET(2).concat(MET(3),BASE(1),BASE(2),OH),lp:{N:1,I1:3},names:[{text:'pentan-2-amine',x:L},{text:chem('CH_3I'),x:420}]},
    {pos:S1,bonds:bonds(B0),hide:MET(2).concat(MET(3),BASE(1),BASE(2),OH),lp:{N:1,I1:3},polarity:[['M1','+'],['I1','-']],glow:['M1'],names:[{text:'1. SN2: N attacks the CH₃',x:L}],
     arrows:[{from:'lp:N',to:'atom:M1',bend:1,h:.4,title:'Arrow 1: the N lone pair attacks the CH₃ carbon',ok:'Arrow 1 is right: the amine is the nucleophile.'},
             {from:'bond:I1-M1',to:'atom:I1',bend:1,h:.45,title:'Arrow 2: iodide leaves',ok:'Arrow 2 is right: I⁻ is an excellent leaving group.'}]},
    {pos:S2,bonds:bonds(B2),hide:MET(2).concat(MET(3),BASE(2),OH),lp:{I1:4,Ob1:3},charges:[['N','+',60],['I1','-'],['Ob1','-']],glow:['Ha'],names:[{text:'2. a base removes the N–H',x:L},{text:'carbonate (base)',x:120}],
     arrows:[{from:'lp:Ob1',to:'atom:Ha',bend:1,h:.45,title:'Arrow 1: carbonate takes the proton on N',ok:'Arrow 1 is right: the base takes the N–H proton.'},
             {from:'bond:Ha-N',to:'atom:N',bend:1,h:.5,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N gets its lone pair back.'}]},
    {pos:S3,bonds:bonds(B3),hide:MET(3).concat(BASE(2),OH,['I1']),lp:{N:1,I2:3,Ob1:2},glow:['M2'],names:[{text:'3. SN2 again',x:L},{text:chem('HCO_3^−'),x:90}],
     arrows:[{from:'lp:N',to:'atom:M2',bend:-1,h:.4,title:'Arrow 1: the N lone pair attacks a second CH₃I',ok:'Arrow 1 is right: N is still a nucleophile.'},
             {from:'bond:I2-M2',to:'atom:I2',bend:-1,h:.45,title:'Arrow 2: iodide leaves',ok:'Arrow 2 is right.'}]},
    {pos:S4,bonds:bonds(B4),hide:MET(3).concat(BASE(1),OH,['I1','Ha']),lp:{I2:4,Ob2:3},charges:[['N','+',90],['I2','-'],['Ob2','-']],glow:['Hb'],names:[{text:'4. remove the last N–H',x:L},{text:'carbonate',x:560}],
     arrows:[{from:'lp:Ob2',to:'atom:Hb',bend:-1,h:.45,title:'Arrow 1: carbonate takes the last N–H proton',ok:'Arrow 1 is right.'},
             {from:'bond:Hb-N',to:'atom:N',bend:-1,h:.5,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N has a lone pair for one more SN2.'}]},
    {pos:S5,bonds:bonds(B5),hide:BASE(1).concat(OH,['I1','I2','Ha']),lp:{N:1,I3:3,Ob2:2},glow:['M3'],names:[{text:'5. SN2 a third time',x:L},{text:chem('HCO_3^−'),x:600}],
     arrows:[{from:'lp:N',to:'atom:M3',bend:1,h:.4,title:'Arrow 1: the N lone pair attacks a third CH₃I',ok:'Arrow 1 is right.'},
             {from:'bond:I3-M3',to:'atom:I3',bend:1,h:.45,title:'Arrow 2: iodide leaves',ok:'Arrow 2 is right: now N has four carbons and no H.'}]},
    {pos:S6,bonds:bonds(B6),hide:BASE(1).concat(BASE(2),OH,['I1','I2','Ha','Hb']),lp:{I3:4},charges:[['N','+',-30],['I3','-']],glow:['N'],names:[{text:'(pentan-2-yl)trimethylammonium iodide',x:L+30}]},
    {pos:S7,bonds:bonds(B6),hide:BASE(1).concat(BASE(2),['I1','I2','I3','Ha','Hb']),lp:{Ox:3},charges:[['N','+',-30],['Ox','-']],glow:['Ox'],names:[{text:'trimethylammonium hydroxide',x:L},{text:'AgI(s) removed',x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Step 1 of the <b>Hofmann elimination</b>. <b>Pentan-2-amine</b> has a nucleophilic lone pair on N. <b>Excess CH<sub>3</sub>I</b> is a perfect S<sub>N</sub>2 substrate: a methyl carbon with an excellent leaving group.</p><p>A mild base (K<sub>2</sub>CO<sub>3</sub>) mops up the protons.</p>'},
    {t:'1. SN2: N attacks the CH₃',b:'<p><b>Arrow 1:</b> the N lone pair attacks the CH<sub>3</sub> carbon from the back. <b>Arrow 2:</b> iodide leaves.</p>'},
    {t:'2. A base removes the N–H',b:'<p>N now has four bonds and a + charge. <b>Arrow 1:</b> carbonate takes a proton off N. <b>Arrow 2:</b> the N–H electrons become a lone pair again.</p><p>The 2° amine (N-methyl) is even more nucleophilic, so it keeps reacting.</p>'},
    {t:'3. SN2 again',b:'<p>Same S<sub>N</sub>2 with a second CH<sub>3</sub>I. <b>Arrow 1:</b> N attacks the CH<sub>3</sub>. <b>Arrow 2:</b> iodide leaves.</p>'},
    {t:'4. Remove the last N–H',b:'<p><b>Arrow 1:</b> carbonate takes the last N–H proton. <b>Arrow 2:</b> the electrons stay on N. Now it is a 3° amine with two methyls.</p>'},
    {t:'5. SN2 a third time',b:'<p><b>Arrow 1:</b> N attacks a third CH<sub>3</sub>I. <b>Arrow 2:</b> iodide leaves.</p><p>N ends with four carbons and <b>no H</b>, so it cannot be deprotonated: the methylation stops here. That is why it is called <b>exhaustive</b>.</p>'},
    {t:'Quaternary ammonium iodide',b:'<p>–N(CH<sub>3</sub>)<sub>3</sub><sup>+</sup> is now a decent leaving group: it can leave as neutral <b>trimethylamine</b>.</p>'},
    {t:'Ag₂O, H₂O: swap the anion',b:'<p>Silver oxide in water pulls the iodide out as solid <b>AgI</b> and leaves <b>HO<sup>−</sup></b> as the counterion. No bond to the organic ion changes, so no arrows.</p><p class="note">Next: heat. Hydroxide does an E2 and takes a β-H from the CH<sub>3</sub> end. Watch it in the Hofmann elimination player.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'amine',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true,label:'TS ‡'},{t:2,E:.1},{t:2.5,E:.3,ts:true},{t:3,E:-.05},{t:3.5,E:.55,ts:true},{t:4,E:.05},{t:4.5,E:.25,ts:true},{t:5,E:-.1},{t:5.5,E:.5,ts:true},{t:6,E:-.25,label:'salt',small:true},{t:7,E:-.3,label:'R–NMe₃⁺ HO⁻',below:true}],
    note:'',foot:'Three SN2s; the N–H protons go to the base in between.'},
  practice:{mistakes:{
    1:{'lp:N>atom:I1':'N attacks the carbon, not the iodine. The C–I electrons then leave with iodide.',
       'lp:I1>*':'Iodine is the leaving group; the nucleophile is the N lone pair.',
       'bond:I1-M1>atom:M1':'The C–I electrons leave with iodide.'},
    2:{'lp:Ob1>atom:N':'The base takes the proton on N, not the nitrogen.',
       'bond:Ha-N>atom:Ha':'The N–H electrons stay on nitrogen; only the proton moves.',
       'lp:I1>*':'Iodide is a spectator now. The carbonate O⁻ is the base.'},
    3:{'lp:N>atom:I2':'N attacks the carbon, not the iodine.','bond:I2-M2>atom:M2':'The C–I electrons leave with iodide.'},
    4:{'lp:Ob2>atom:N':'The base takes the proton on N, not the nitrogen.','bond:Hb-N>atom:Hb':'The N–H electrons stay on nitrogen.'},
    5:{'lp:N>atom:I3':'N attacks the carbon, not the iodine.','bond:I3-M3>atom:M3':'The C–I electrons leave with iodide.'}}}
};
})();
