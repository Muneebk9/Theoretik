/* Acetal formation: cyclohexanone + 2 CH3OH, acid catalyst (TsOH) <=> 1,1-dimethoxycyclohexane + H2O
   Chemistry notes
   - Seven steps: 1 protonate the C=O, 2 methanol adds, 3 deprotonate -> hemiacetal, 4 protonate the OH,
     5 the OCH3 lone pair pushes out water -> oxocarbenium ion, 6 a second methanol adds, 7 deprotonate -> acetal.
   - In methanol the acid is CH3OH2+; one "shuttle" methanol carries every proton, so the catalyst comes back.
   - All steps are reversible: remove water to make the acetal; add water (with acid) to undo it.
   - Flat ring (never a chair). Tetrahedral intermediates: one O on a wedge, the other on a dash. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
function flat(v){return [v[0],v[1],0];}
var RC=[-1,0,0], ring={Cc:[0,0,0]};
for(var k=2;k<=6;k++){var th=(k-1)*Math.PI/3;ring['R'+k]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var nb={R2:['Cc','R3'],R3:['R2','R4'],R4:['R3','R5'],R5:['R4','R6'],R6:['R5','Cc']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
var FR=n([0.5,0.5,0.71]), BK=n([0.5,-0.5,-0.71]);
var ME=[['O1','C1m','m1'],['O2','C2m','m2'],['Os','Cs','ms']];
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  ME.forEach(function(t){G.tetra(p[t[0]],p[t[1]],.62,0.4).forEach(function(q,i){p[t[2]+i]=q;});});return p;}
/* an O with its CH3 and (optionally) its H, at given angles, all at the O's depth */
function meo(id,O,cDeg,hDeg){var r={},z=O[2]||0;r['O'+id]=O;r['C'+id+'m']=P(O,cDeg,1);r['C'+id+'m'][2]=z;if(hDeg!==null){r['H'+id]=P(O,hDeg,HL);r['H'+id][2]=z;}return r;}
/* shuttle methanol: CH3 and H placed relative to the direction of the proton it is exchanging */
function sh(Os,toDeg,keep){var f=keep?1:-1;return {Os:Os,Cs:P(Os,toDeg+125*f,1),Hs:P(Os,toDeg-125*f,HL)};}
var Ok={Oc:[1,0,0]};
var O2park=meo('2',[4.4,0.9,0],0,240);
var Os0=P(Ok.Oc,330,2.2), S0=st(Ok,meo('1',[2.6,1.3,0],105,345),O2park,sh(Os0,150),{Hp:P(Os0,150,HL)});
var Hp1=P(Ok.Oc,330,1.05), S1=st(Ok,meo('1',[2.6,1.3,0],105,345),O2park,sh(P(Hp1,330,HL),150),{Hp:Hp1});
var Hp2=P(Ok.Oc,330,HL), S2=st(Ok,meo('1',G.sc(FR,1.9),105,345),O2park,sh(P(Hp2,330,1.5),150),{Hp:Hp2});
/* hemiacetal stage: O1 wedge (upper right), Oc dash (lower right) */
var Ot=BK, HpT=P(Ot,280,HL);HpT[2]=Ot[2];
var m1=meo('1',FR,105,345), Os3=P(flat(m1.H1),345,1.3);
var S3=st({Oc:Ot,Hp:HpT},m1,O2park,sh(Os3,165));
var H1b=P(flat(Ot),345,1.1), S4=st({Oc:Ot,Hp:HpT,H1:H1b},meo('1',FR,105,null),O2park,sh(P(H1b,345,HL),165));
var H1c=P(Ot,345,HL);H1c[2]=Ot[2];
var S5=st({Oc:Ot,Hp:HpT,H1:H1c},meo('1',FR,105,null),O2park,sh([4.0,-1.35,0],180));
/* oxocarbenium: C=O1+ in the page; water leaves up right; the second methanol comes in from behind */
var Ol=[3.3,0.9,0], water={Oc:Ol,Hp:P(Ol,20,HL),H1:P(Ol,135,HL)};
var S6=st({},meo('1',[1,0,0],60,null),water,meo('2',G.sc(BK,1.9),260,345),sh([4.0,-1.35,0],180));
var m2=meo('2',BK,260,345), Os7=P(flat(m2.H2),345,1.3);
var S7=st({},meo('1',FR,105,null),water,m2,sh(Os7,165));
var Os8=[2.6,-1.35,0];
var S8=st({},meo('1',FR,105,null),water,meo('2',BK,260,null),sh(Os8,165),{H2:P(Os8,165,HL)});

var atoms={Cc:{el:'C',label:''},Oc:{el:'O'},Hp:{el:'H'},O1:{el:'O'},C1m:{el:'C',label:'CH3',rv:'H3C'},H1:{el:'H'},
  O2:{el:'O'},C2m:{el:'C',label:'CH3',rv:'H3C'},H2:{el:'H'},Os:{el:'O'},Cs:{el:'C',label:'CH3',rv:'H3C'},Hs:{el:'H'}};
for(var c=2;c<=6;c++){atoms['R'+c]={el:'C',label:''};atoms['hR'+c+'a']={el:'H',skel:false};atoms['hR'+c+'b']={el:'H',skel:false};}
ME.forEach(function(t){for(var i=0;i<3;i++)atoms[t[2]+i]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CO1, CO2, OcHp, OsHp, O1H1, OsH1, OcH1, O2H2, OsH2} */
  var b=[['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',1],
    ['Cc','Oc',o.CO,{stereo:1}],['Cc','O1',o.CO1,{stereo:1}],['Cc','O2',o.CO2,{stereo:1}],['Hp','Oc',o.OcHp],['Hp','Os',o.OsHp],
    ['H1','O1',o.O1H1],['H1','Os',o.OsH1],['H1','Oc',o.OcH1],['H2','O2',o.O2H2],['H2','Os',o.OsH2],
    ['C1m','O1',1],['C2m','O2',1],['Cs','Os',1],['Hs','Os',1]];
  for(var r in nb){b.push([r,'h'+r+'a',1]);b.push([r,'h'+r+'b',1]);}
  ME.forEach(function(t){for(var i=0;i<3;i++)b.push([t[1],t[2]+i,1]);});
  return b;}
var B0={CO:2,CO1:0,CO2:0,OcHp:0,OsHp:1,O1H1:1,OsH1:0,OcH1:0,O2H2:1,OsH2:0},
    B2=Object.assign({},B0,{OcHp:1,OsHp:0}), B3=Object.assign({},B2,{CO:1,CO1:1}), B4=Object.assign({},B3,{O1H1:0,OsH1:1}),
    B5=Object.assign({},B4,{OsH1:0,OcH1:1}), B6=Object.assign({},B5,{CO:0,CO1:2}), B7=Object.assign({},B6,{CO1:1,CO2:1}), B8=Object.assign({},B7,{O2H2:0,OsH2:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=150;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Acetal formation',
    equation:'cyclohexanone + 2 CH<sub>3</sub>OH &nbsp;<span class="cond">⇌ TsOH (cat.)</span>&nbsp; acetal + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Acetal formation mechanism</b>',aria:'Animated mechanism of acid-catalyzed acetal formation from cyclohexanone and methanol through the hemiacetal and the oxocarbenium ion'},
  view:{width:800,height:430,S:80,cx:310,cy:218,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,O1:2,O2:2,Os:1},charges:[['Os','+']],names:[{text:'cyclohexanone',x:L},{text:chem('CH_3OH_2^+ (acid)'),x:440},{text:chem('2 CH_3OH'),x:640}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,O1:2,O2:2,Os:1},charges:[['Os','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton',ok:'Arrow 1 is right: protonating the C=O makes the carbon much more electrophilic.'},
             {from:'bond:Hp-Os',to:'atom:Os',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on the shuttle’s oxygen',ok:'Arrow 2 is right: CH₃OH₂⁺ becomes CH₃OH.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:1,O1:2,O2:2,Os:2},charges:[['Oc','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'2. methanol adds',x:L}],
     arrows:[{from:'lp:O1',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: methanol attacks the carbonyl carbon',ok:'Arrow 1 is right: a weak nucleophile can add now that the C=O is protonated.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the π electrons go to the positive oxygen',ok:'Arrow 2 is right: that O becomes an OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,O1:1,O2:2,Os:2},charges:[['O1','+']],glow:['H1'],names:[{text:'3. deprotonate',x:L}],
     arrows:[{from:'lp:Os',to:'atom:H1',bend:1,h:.5,title:'Arrow 1: the shuttle methanol takes the H on O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:H1-O1',to:'atom:O1',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the OCH₃ oxygen',ok:'Arrow 2 is right: this gives the hemiacetal.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,O1:2,O2:2,Os:1},charges:[['Os','+']],glow:['Oc'],names:[{text:'hemiacetal: 4. protonate the OH',x:200}],
     arrows:[{from:'lp:Oc',to:'atom:H1',bend:-1,h:.5,title:'Arrow 1: the OH takes the proton back',ok:'Arrow 1 is right: OH₂⁺ is water, a good leaving group.'},
             {from:'bond:H1-Os',to:'atom:Os',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on the shuttle',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:1,O1:2,O2:2,Os:2},charges:[['Oc','+']],glow:['Oc'],names:[{text:'5. lose water',x:L}],
     arrows:[{from:'lp:O1',to:'bond:Cc-O1',bend:-1,h:.55,title:'Arrow 1: the OCH₃ lone pair pushes in',ok:'Arrow 1 is right: it makes a C=O⁺ π bond.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:1,h:.6,title:'Arrow 2: water leaves',ok:'Arrow 2 is right: the C–O electrons leave with the water.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:2,O1:1,O2:2,Os:2},charges:[['O1','+']],polarity:[['Cc','+']],glow:['Cc'],names:[{text:'oxocarbenium ion: 6. methanol adds',x:230},{text:chem('H_2O'),x:575}],
     arrows:[{from:'lp:O2',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: a second methanol attacks the carbon',ok:'Arrow 1 is right: the C=O⁺ carbon is very electrophilic.'},
             {from:'bond:Cc-O1',to:'atom:O1',bend:1,h:.6,title:'Arrow 2: the π electrons go back to the OCH₃ oxygen',ok:'Arrow 2 is right: that oxygen is neutral again.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Oc:2,O1:2,O2:1,Os:2},charges:[['O2','+']],glow:['H2'],names:[{text:'7. deprotonate',x:L},{text:chem('H_2O'),x:575}],
     arrows:[{from:'lp:Os',to:'atom:H2',bend:1,h:.5,title:'Arrow 1: the shuttle takes the H on O⁺',ok:'Arrow 1 is right.'},
             {from:'bond:H2-O2',to:'atom:O2',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the acetal is neutral, and CH₃OH₂⁺ is back.'}]},
    {pos:S8,bonds:bonds(B8),lp:{Oc:2,O1:2,O2:2,Os:1},charges:[['Os','+']],glow:['Cc'],names:[{text:'acetal',x:L},{text:chem('CH_3OH_2^+ (back)'),x:400},{text:chem('H_2O'),x:575}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> and <b>two</b> methanols, with a little acid (TsOH). In methanol the acid is CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>.</p><p>One methanol (lower right) carries every proton: watch it shuttle.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes a proton. <b>Arrow 2:</b> the H–O electrons stay on the shuttle.</p><p>Methanol is a weak nucleophile, so the C=O has to be activated first.</p>'},
    {t:'2. Methanol adds',b:'<p><b>Arrow 1:</b> a methanol lone pair attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto the positive oxygen.</p>'},
    {t:'3. Deprotonate',b:'<p><b>Arrow 1:</b> the shuttle takes the H on the new O<sup>+</sup>. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p><p>The result is the <b>hemiacetal</b>: OH and OCH<sub>3</sub> on one carbon.</p>'},
    {t:'4. Protonate the OH',b:'<p><b>Arrow 1:</b> the OH takes the proton back. <b>Arrow 2:</b> the H–O electrons stay on the shuttle.</p><p>OH<sup>−</sup> is a bad leaving group; <b>water</b> is a good one.</p>'},
    {t:'5. Lose water',b:'<p><b>Arrow 1:</b> the OCH<sub>3</sub> lone pair pushes in. <b>Arrow 2:</b> water leaves.</p><p>The <b>oxocarbenium ion</b> (C=O<sup>+</sup>–CH<sub>3</sub>) is like a protonated C=O, ready for a second nucleophile.</p>'},
    {t:'6. Second methanol adds',b:'<p><b>Arrow 1:</b> a second methanol attacks the carbon. <b>Arrow 2:</b> the π electrons go back onto the OCH<sub>3</sub> oxygen.</p>'},
    {t:'7. Deprotonate',b:'<p><b>Arrow 1:</b> the shuttle takes the H on O<sup>+</sup>. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Products',b:'<p>The <b>acetal</b>: two OCH<sub>3</sub> groups on the old carbonyl carbon, plus water. CH<sub>3</sub>OH<sub>2</sub><sup>+</sup> is back: a <b>catalyst</b>.</p><p>Every step is reversible. Removing water drives it to the acetal; water and acid take it back to the ketone (that is how an acetal protecting group comes off).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.25,ts:true},{t:2,E:.3},{t:2.5,E:.62,ts:true},{t:3,E:.42},{t:3.5,E:.5,ts:true},{t:4,E:.15,label:'hemiacetal',small:true},{t:4.5,E:.28,ts:true},{t:5,E:.3},{t:5.5,E:.78,ts:true,label:'TS ‡'},{t:6,E:.5},{t:6.5,E:.62,ts:true},{t:7,E:.38},{t:7.5,E:.46,ts:true},{t:8,E:.05,label:'products',below:true}],
    note:'',foot:'All steps are reversible; removing water pulls it to the acetal.'},
  practice:{mistakes:{
    1:{'lp:O1>atom:Cc':'Methanol is too weak a nucleophile for a neutral C=O. Protonate the C=O first.',
       'bond:Hp-Os>atom:Hp':'The H–O electrons stay on the shuttle’s oxygen; only the proton moves.'},
    2:{'lp:O1>atom:Oc':'Methanol attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto the positive oxygen.'},
    3:{'lp:Os>atom:O1':'The shuttle takes the H, not the oxygen.',
       'bond:H1-O1>atom:H1':'The O–H electrons stay on oxygen; only the proton moves.'},
    4:{'lp:O1>atom:H1':'Protonating the OCH₃ would just send methanol back out. Protonate the OH.',
       'bond:H1-Os>atom:H1':'The H–O electrons stay on the shuttle.'},
    5:{'lp:Oc>*':'Push from the OCH₃ oxygen; the protonated OH is what leaves.',
       'bond:Cc-O1>*':'Keep the C–OCH₃ bond: water is what leaves.',
       'bond:Cc-Oc>atom:Cc':'The C–O electrons leave with the water.'},
    6:{'lp:O2>atom:O1':'Attack the carbon, the electrophilic end of C=O⁺.',
       'bond:Cc-O1>atom:Cc':'The π electrons go back onto the oxygen.'},
    7:{'lp:Os>atom:O2':'The shuttle takes the H, not the oxygen.',
       'bond:H2-O2>atom:H2':'The O–H electrons stay on oxygen.'}}}
};
})();
