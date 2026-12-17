/* Chromic acid oxidation of a 2° alcohol: cyclopentanol + H2CrO4 (Na2Cr2O7, H2SO4, H2O) -> cyclopentanone
   Added Dec 17 (source check: Ch 12 section 06 uses chromic acid; the mechanism list called for a player).
   Chemistry notes (as in Klein)
   - In H2SO4 one OH of chromic acid is protonated (shown as Cr–OH2+, a water leaving group).
   - 1. The alcohol O attacks Cr and water leaves -> protonated chromate ester.
   - 2. Water removes the O–H proton -> chromate ester, R–O–CrO2(OH).
   - 3. E2-like step: water removes the H on the carbinol carbon, the C–H electrons make the C=O, and the O–Cr bond
        breaks with its electrons going to chromium: Cr(VI) -> Cr(IV). That is the oxidation.
   - Needs an H on the carbinol carbon, which is why 3° alcohols don't react.
   - 1° alcohols: the aldehyde forms its hydrate in water, which is oxidized again to the acid (text only).
   - Carbinol H drawn on a dash and the OH on a wedge; the base takes the H from the back. Flat ring (never chairs). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, OH=0.7, CrO=1.0;
function n(v){return G.norm(v);}
function dir(deg,z){var r=deg*Math.PI/180;return n([Math.cos(r),Math.sin(r),z||0]);}
function at(o,v,len){return G.add(o,G.sc(Array.isArray(v)?n(v):dir(v),len));}
var R=0.85, ring={};for(var i=0;i<5;i++){var th=i*72*Math.PI/180;ring['C'+(i+1)]=[R*Math.cos(th),R*Math.sin(th),0];}
var ringH={};['C2','C3','C4','C5'].forEach(function(id){var o=n([ring[id][0],ring[id][1],0]);
  ringH['h'+id+'a']=G.add(ring[id],G.sc(n(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+id+'b']=G.add(ring[id],G.sc(n(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));});
var C1=ring.C1, OalA=at(C1,[0.7,0.25,0.67],0.9), Hc0=at(C1,[0.55,-0.45,-0.7],HL), HalA=at(OalA,[-0.3,0.95,0.1],OH);
function st(){var p=Object.assign({},ring,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* chromium with O1 (up), O2 (down), O3 (OH, back left) and a fourth group */
function cro3(Cr){return {Cr:Cr,O1:at(Cr,[0.05,1,0.1],CrO),O2:at(Cr,[0.5,-0.85,0.2],CrO),O3:at(Cr,[-0.35,-0.75,-0.55],CrO),Ho3:at(Cr,[-0.35,-0.75,-0.55],CrO+0.6)};}
function water(O,deg,ids){var r={};r[ids[0]]=O;r[ids[1]]=at(O,deg+52,OH);r[ids[2]]=at(O,deg-52,OH);return r;}
function owOn(Cr){var Ow=at(Cr,0,CrO);return Object.assign({Ow:Ow},water(Ow,0,['Ow','Hw1','Hw2']));}
var WbPark=[2.0,-1.55,0];
var ALC={Oal:OalA,Hal:HalA,Hc:Hc0};
var S0=st(ALC,cro3([3.55,0.55,0.6]),owOn([3.55,0.55,0.6]),water(WbPark,-90,['Wb','Hb1','Hb2']));
var S1=st(ALC,cro3([2.7,0.5,0.6]),owOn([2.7,0.5,0.6]),water(WbPark,-90,['Wb','Hb1','Hb2']));
/* protonated chromate ester; the water that left sits off to the right */
var CrE=at(OalA,[0.9,0.2,0.1],1.05);
var S2=st(ALC,cro3(CrE),water([4.15,0.75,0],0,['Ow','Hw1','Hw2']),water(WbPark,-90,['Wb','Hb1','Hb2']));
var Ow3=at(HalA,120,1.15);
var S3=st(ALC,cro3(CrE),water(Ow3,110,['Ow','Hw1','Hw2']),water(WbPark,-90,['Wb','Hb1','Hb2']));
/* chromate ester + H3O+ (the old water now holds Hal) */
var Ow4=[-0.7,1.75,0];
function h3o(O,ids){var r={};r[ids[0]]=O;r[ids[1]]=at(O,90,OH);r[ids[2]]=at(O,210,OH);r[ids[3]]=at(O,330,OH);return r;}
var S4=st({Oal:OalA,Hc:Hc0},cro3(CrE),h3o(Ow4,['Ow','Hw1','Hw2','Hal']),water(WbPark,-90,['Wb','Hb1','Hb2']));
var Wb5=at(Hc0,-55,1.15);
var S5=st({Oal:OalA,Hc:Hc0},cro3(CrE),h3o(Ow4,['Ow','Hw1','Hw2','Hal']),water(Wb5,-70,['Wb','Hb1','Hb2']));
/* cyclopentanone + H3O+ + HCrO3− (Cr(IV)) */
var Wb6=[1.95,-1.75,0];
var S6=st({Oal:at(C1,0,0.8)},cro3([3.55,0.55,0]),h3o(Ow4,['Ow','Hw1','Hw2','Hal']),h3o(Wb6,['Wb','Hb1','Hb2','Hc']));

var atoms={Oal:{el:'O'},Hal:{el:'H'},Hc:{el:'H'},Cr:{el:'Cr'},O1:{el:'O'},O2:{el:'O'},O3:{el:'O',label:'OH',rv:'HO'},Ho3:{el:'H',skel:false},
  Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Wb:{el:'O'},Hb1:{el:'H'},Hb2:{el:'H'}};
for(var c=1;c<=5;c++)atoms['C'+c]={el:'C',label:''};
for(var k in ringH)atoms[k]={el:'H',skel:false};
var ST={stereo:1};
function bonds(o){ /* o: {CO, CH, OH, OCr, CrW, WH, BH} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C1',1],
    ['C1','Oal',o.CO,ST],['C1','Hc',o.CH,ST],['Hal','Oal',o.OH],['Cr','Oal',o.OCr],['Cr','Ow',o.CrW],['Cr','O1',2],['Cr','O2',2],['Cr','O3',1],['Ho3','O3',1],
    ['Hw1','Ow',1],['Hw2','Ow',1],['Hal','Ow',o.WH],['Hb1','Wb',1],['Hb2','Wb',1],['Hc','Wb',o.BH]];
  ['C2','C3','C4','C5'].forEach(function(id){b.push([id,'h'+id+'a',1]);b.push([id,'h'+id+'b',1]);});
  return b;}
var B0={CO:1,CH:1,OH:1,OCr:0,CrW:1,WH:0,BH:0}, B2=Object.assign({},B0,{OCr:1,CrW:0}), B4=Object.assign({},B2,{OH:0,WH:1}),
    B6=Object.assign({},B4,{CO:2,CH:0,OCr:0,BH:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var LPo={O1:2,O2:2,O3:2};
function lp(x){return Object.assign({},LPo,x);}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 12',title:'Chromic acid oxidation of an alcohol',
    equation:'cyclopentanol &nbsp;<span class="cond">—Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O→</span>&nbsp; cyclopentanone',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 12 Alcohols &nbsp;›&nbsp; <b>Chromic acid oxidation mechanism</b>',
    aria:'Animated mechanism of chromic acid oxidation: the alcohol forms a chromate ester, then water removes the hydrogen on the alcohol carbon as the oxygen-chromium bond breaks, giving the ketone and chromium(IV)'},
  view:{width:800,height:450,S:80,cx:190,cy:235,nameY:436,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:lp({Oal:2,Ow:1,Wb:2}),charges:[['Ow','+']],names:[{text:'cyclopentanol',x:170},{text:chem('chromic acid (one OH protonated)'),x:500}]},
    {pos:S1,bonds:bonds(B0),lp:lp({Oal:2,Ow:1,Wb:2}),charges:[['Ow','+']],glow:['Oal','Cr'],names:[{text:'1. the OH attacks Cr, water leaves',x:330}],
     arrows:[{from:'lp:Oal',to:'atom:Cr',bend:1,h:.5,title:'Arrow 1: the alcohol O attacks chromium',ok:'Arrow 1 is right: Cr(VI) bonded to four O’s is very electron-poor.'},
             {from:'bond:Cr-Ow',to:'atom:Ow',bend:-1,h:.5,title:'Arrow 2: water leaves from chromium',ok:'Arrow 2 is right: the protonated OH leaves as water.'}]},
    {pos:S2,bonds:bonds(B2),lp:lp({Oal:1,Ow:2,Wb:2}),charges:[['Oal','+',-60]],glow:['Oal'],names:[{text:'protonated chromate ester',x:300},{text:chem('H_2O'),x:560}]},
    {pos:S3,bonds:bonds(B2),lp:lp({Oal:1,Ow:2,Wb:2}),charges:[['Oal','+',-60]],glow:['Hal'],names:[{text:'2. water takes the O–H proton',x:330}],
     arrows:[{from:'lp:Ow',to:'atom:Hal',bend:1,h:.5,title:'Arrow 1: water takes the proton on oxygen',ok:'Arrow 1 is right: a simple proton transfer.'},
             {from:'bond:Hal-Oal',to:'atom:Oal',bend:1,h:.5,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the ester O is neutral again.'}]},
    {pos:S4,bonds:bonds(B4),lp:lp({Oal:2,Ow:1,Wb:2}),charges:[['Ow','+']],glow:['Hc'],names:[{text:'chromate ester',x:300}]},
    {pos:S5,bonds:bonds(B4),lp:lp({Oal:2,Ow:1,Wb:2}),charges:[['Ow','+']],glow:['Hc','Cr'],names:[{text:'3. lose H, make C=O, Cr is reduced',x:330}],
     arrows:[{from:'lp:Wb',to:'atom:Hc',bend:-1,h:.5,title:'Arrow 1: water takes the H on the carbinol carbon',ok:'Arrow 1 is right: this is the H a 3° alcohol doesn’t have.'},
             {from:'bond:C1-Hc',to:'bond:C1-Oal',bend:1,h:.6,title:'Arrow 2: the C–H electrons make the C=O',ok:'Arrow 2 is right: the new π bond forms.'},
             {from:'bond:Cr-Oal',to:'atom:Cr',bend:-1,h:.55,title:'Arrow 3: the O–Cr bond breaks and its electrons go to chromium',ok:'Arrow 3 is right: chromium gains two electrons, Cr(VI) → Cr(IV).'}]},
    {pos:S6,bonds:bonds(B6),lp:lp({Oal:2,Ow:1,Wb:1,Cr:1}),charges:[['Ow','+'],['Wb','+'],['Cr','-',150]],glow:['C1','Oal'],names:[{text:'cyclopentanone',x:190},{text:chem('HCrO_3^− (Cr(IV))'),x:470}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclopentanol</b>, a 2° alcohol. Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> in H<sub>2</sub>SO<sub>4</sub> and water makes <b>chromic acid</b>, H<sub>2</sub>CrO<sub>4</sub>, with chromium at +6.</p><p>In this much acid one Cr–OH is protonated, so it can leave as water.</p>'},
    {t:'1. Make the ester',b:'<p><b>Arrow 1:</b> the alcohol O attacks chromium. <b>Arrow 2:</b> water leaves.</p>'},
    {t:'Protonated ester',b:'<p>The alcohol O is now bonded to Cr and still holds its H, so it carries a +.</p>'},
    {t:'2. Proton transfer',b:'<p>Water takes the proton off that O.</p>'},
    {t:'Chromate ester',b:'<p>The <b>chromate ester</b>, R–O–CrO<sub>2</sub>(OH). Now look at the H on the carbinol carbon (the carbon holding the O).</p>'},
    {t:'3. Oxidation step',b:'<p>Like an E2: <b>Arrow 1:</b> water takes the carbinol H. <b>Arrow 2:</b> the C–H electrons make the C=O. <b>Arrow 3:</b> the O–Cr bond breaks and its electrons go to chromium.</p><p>Chromium gains two electrons (reduced, +6 → +4); the alcohol carbon loses them (oxidized).</p>'},
    {t:'Products',b:'<p><b>Cyclopentanone</b>. A 2° alcohol stops at the ketone.</p><p class="note">A <b>3° alcohol</b> has no H on the carbinol carbon, so step 3 can’t happen: no reaction. A <b>1° alcohol</b> gives the aldehyde, which adds water (a hydrate) and is oxidized again to the carboxylic acid. PCC, with no water, stops at the aldehyde.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.45,ts:true},{t:2,E:.2},{t:3,E:.2},{t:3.5,E:.3,ts:true},{t:4,E:.05,label:'chromate ester',small:true},{t:5,E:.05},{t:5.5,E:.85,ts:true,label:'TS ‡'},{t:6,E:-.6,label:'products',below:true}],
    note:'',foot:'Breaking the C–H bond (step 3) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Oal>atom:Ow':'The alcohol O attacks chromium, the electrophile.',
       'bond:Cr-Ow>atom:Cr':'The Cr–O electrons leave with the water.',
       'lp:Wb>atom:Hc':'Not yet: first the alcohol has to bond to chromium.'},
    3:{'lp:Ow>atom:Hc':'First take the proton on oxygen (the acidic one), not the C–H.',
       'bond:Hal-Oal>atom:Hal':'The O–H electrons stay on oxygen.'},
    5:{'lp:Wb>atom:C1':'Water takes the H, not the carbon.',
       'bond:Cr-Oal>atom:Oal':'The O–Cr electrons go to chromium: that is how Cr is reduced.',
       'bond:C1-Hc>atom:Hc':'The C–H electrons stay and make the C=O π bond.',
       'lp:Oal>bond:C1-Oal':'The C=O π electrons come from the C–H bond, not an O lone pair.'}}}
};
})();
