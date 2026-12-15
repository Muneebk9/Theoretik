/* Enamine formation: cyclohexanone + pyrrolidine, acid catalyst (TsOH) <=> 1-(cyclohex-1-en-1-yl)pyrrolidine + H2O
   Chemistry notes (the Ch 19 lesson's own example)
   - Steps 1-5 are the same as imine formation: 1 the amine adds to C=O (zwitterion), 2 O− takes H+, 3 N+–H loses H+
     -> hemiaminal, 4 the OH is protonated, 5 the N lone pair pushes out water -> iminium ion.
   - A 2° amine's iminium N has no H left, so step 6 is different: water removes an α-H (on the ring carbon next to
     C=N+) and the C–H electrons make the C=C while the C=N π electrons go back onto N -> enamine.
   - The α C–H that is lost is drawn on a wedge: it points out of the page, lined up with the iminium's p orbitals.
   - The acid's proton is drawn as H3O+ / H2O; one water carries every proton, so the acid comes back at the end.
   - Flat rings (never chairs). In the tetrahedral intermediates N is on a wedge and O on a dash. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[-1,0,0], ring={Cc:[0,0,0]};
for(var k=2;k<=6;k++){var th=(k-1)*Math.PI/3;ring['R'+k]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var nb={R2:['Cc','R3'],R3:['R2','R4'],R4:['R3','R5'],R5:['R4','R6'],R6:['R5','Cc']};
for(var r in nb){if(r==='R6')continue;var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
/* C6 (the α carbon that loses an H): front H on a wedge, a little longer so it is easy to click; back H skeletal-hidden */
var R6=ring.R6, out6=n(G.sub(R6,RC));
var Ha0=G.add(R6,G.sc(n(G.add(G.sc(out6,0.58),[0,0,0.81])),.95)), Hb0=G.add(R6,G.sc(n(G.add(G.sc(out6,0.58),[0,0,-0.81])),.62));
ring.Ha=Ha0; ring.hR6b=Hb0;
var FR=n([0.5,0.5,0.71]), BK=n([0.55,-0.65,-0.52]);
/* pyrrolidine: regular pentagon with N as one corner; bisector = direction from N to the ring's center */
function pyr(N,bis){var R=1/(2*Math.sin(Math.PI/5)),c=P(N,bis,R),o={},ids=['Pa','Pc','Pd','Pb'];c[2]=N[2];
  for(var i=1;i<=4;i++){var p=P(c,bis+180+72*i,R);p[2]=N[2];o[ids[i-1]]=p;}return o;}
var Pn={Pa:['N','Pc'],Pc:['Pa','Pd'],Pd:['Pc','Pb'],Pb:['Pd','N']};
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  for(var c in Pn){var s=G.sp3Pair(p[c],p[Pn[c][0]],p[Pn[c][1]]);p['h'+c+'1']=G.add(p[c],G.sc(s[0],.62));p['h'+c+'2']=G.add(p[c],G.sc(s[1],.62));}
  return p;}
function amine(N,bis,hDeg,noH){var r=Object.assign({N:N},pyr(N,bis));if(!noH){r.Hn=P(N,hDeg,HL);r.Hn[2]=N[2];}return r;}
function wat(Ow,a1,a2){return {Ow:Ow,Hw1:P(Ow,a1==null?45:a1,HL),Hw2:P(Ow,a2==null?285:a2,HL)};}
var Ok={Oc:[1,0,0]}, Ow0=[3.3,-1.35,0];
var S0=st(Ok,amine([3.3,0.4,0],60,300),wat(Ow0),{Hp:P(Ow0,165,HL)});
var S1=st(Ok,amine([1.4,1.05,0.9],40,300),wat(Ow0),{Hp:P(Ow0,165,HL)});
/* tetrahedral: N wedge (upper right), O dash (below right) */
var Nt=G.sc(FR,1.0), Ot=G.sc(BK,1.0);
var Hp2=P(Ot,350,1.05);Hp2[2]=0;var Ow2=P(Hp2,350,HL);
var S2=st({Oc:Ot},amine(Nt,45,315),wat(Ow2),{Hp:Hp2});
var HpO=P(Ot,270,HL);HpO[2]=Ot[2];
var am=amine(Nt,45,315), Ow3=P([am.Hn[0],am.Hn[1],0],330,1.3);
var S3=st({Oc:Ot,Hp:HpO},am,wat(Ow3,30,280));
var Hnb=P(Ot,345,1.1);Hnb[2]=0;var Ow4=P(Hnb,345,HL);
var S4=st({Oc:Ot,Hp:HpO},amine(Nt,45,0,true),wat(Ow4,40,290),{Hn:Hnb});
var Hnc=P(Ot,330,HL);Hnc[2]=Ot[2];
var S5=st({Oc:Ot,Hp:HpO,Hn:Hnc},amine(Nt,45,0,true),wat([2.8,-1.5,0],40,290));
/* iminium: C=N+ in the page; water leaves up and right; the base water comes in under the wedged α-H */
var Ni=[1,0,0], imin=amine(Ni,0,0,true);
var Ol=[3.45,1.35,0], gone={Oc:Ol,Hp:P(Ol,20,HL),Hn:P(Ol,140,HL)};
var Ow6=G.add(Ha0,[0.95,-0.55,0.3]);
var S6=st(imin,gone,{Ow:Ow6,Hw1:P(Ow6,345,HL),Hw2:P(Ow6,75,HL)});
S6.Ow[2]=Ow6[2];S6.Hw1[2]=Ow6[2];S6.Hw2[2]=Ow6[2];
/* enamine: C6 is now sp2, its remaining H in the page; H3O+ is back */
var Ow7=[1.2,-1.6,0], Hb7=G.add(R6,G.sc(out6,.62));
var S7=st(imin,gone,{hR6b:Hb7,Ow:Ow7,Ha:P(Ow7,160,HL),Hw1:P(Ow7,0,HL),Hw2:P(Ow7,290,HL)});

var atoms={Cc:{el:'C',label:''},Oc:{el:'O'},N:{el:'N'},Hn:{el:'H'},Hp:{el:'H'},Ha:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},
  Pa:{el:'C',label:''},Pb:{el:'C',label:''},Pc:{el:'C',label:''},Pd:{el:'C',label:''},hR6b:{el:'H',skel:false}};
for(var c2=2;c2<=5;c2++){atoms['R'+c2]={el:'C',label:''};atoms['hR'+c2+'a']={el:'H',skel:false};atoms['hR'+c2+'b']={el:'H',skel:false};}
atoms.R6={el:'C',label:''};
['Pa','Pb','Pc','Pd'].forEach(function(c){atoms['h'+c+'1']={el:'H',skel:false};atoms['h'+c+'2']={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CN, CR, OHp, OwHp, NHn, OwHn, OHn, RHa, OwHa} */
  var b=[['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',o.CR,{inner:RC}],
    ['Cc','Oc',o.CO,{stereo:1}],['Cc','N',o.CN,{stereo:1}],['Hp','Oc',o.OHp],['Hp','Ow',o.OwHp],['Hn','N',o.NHn],['Hn','Ow',o.OwHn],['Hn','Oc',o.OHn],
    ['R6','Ha',o.RHa,{stereo:1}],['Ha','Ow',o.OwHa],['N','Pa',1],['Pa','Pc',1],['Pc','Pd',1],['Pd','Pb',1],['Pb','N',1],['Hw1','Ow',1],['Hw2','Ow',1],['R6','hR6b',1]];
  for(var r2 in nb){if(r2!=='R6'){b.push([r2,'h'+r2+'a',1]);b.push([r2,'h'+r2+'b',1]);}}
  ['Pa','Pb','Pc','Pd'].forEach(function(c){b.push([c,'h'+c+'1',1]);b.push([c,'h'+c+'2',1]);});
  return b;}
var B0={CO:2,CN:0,CR:1,OHp:0,OwHp:1,NHn:1,OwHn:0,OHn:0,RHa:1,OwHa:0}, B2=Object.assign({},B0,{CO:1,CN:1}), B3=Object.assign({},B2,{OHp:1,OwHp:0}),
    B4=Object.assign({},B3,{NHn:0,OwHn:1}), B5=Object.assign({},B4,{OwHn:0,OHn:1}), B6=Object.assign({},B5,{CO:0,CN:2}), B7=Object.assign({},B6,{CN:1,CR:2,RHa:0,OwHa:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=150;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Enamine formation',
    equation:'cyclohexanone + pyrrolidine &nbsp;<span class="cond">⇌ TsOH (cat.)</span>&nbsp; enamine + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Enamine formation mechanism</b>',aria:'Animated mechanism of acid-catalyzed enamine formation from cyclohexanone and pyrrolidine through the hemiaminal and the iminium ion, ending with loss of an alpha hydrogen'},
  view:{width:800,height:430,S:80,cx:300,cy:212,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],names:[{text:'cyclohexanone',x:L},{text:'pyrrolidine',x:620},{text:chem('H_3O^+ (acid)'),x:450}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:'1. the amine adds',x:L}],
     arrows:[{from:'lp:N',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: the N lone pair attacks the carbonyl carbon',ok:'Arrow 1 is right: the amine adds to the C=O carbon.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O becomes O⁻ and N becomes N⁺.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:3,Ow:1},charges:[['Oc','-'],['N','+'],['Ow','+']],glow:['Hp'],names:[{text:'2. protonate the O⁻',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the O⁻ takes a proton from H₃O⁺',ok:'Arrow 1 is right: the alkoxide is a strong base.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,Ow:2},charges:[['N','+']],glow:['Hn'],names:[{text:'3. deprotonate the N⁺',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hn',bend:1,h:.5,title:'Arrow 1: water takes the proton off N⁺',ok:'Arrow 1 is right: N⁺–H is acidic.'},
             {from:'bond:Hn-N',to:'atom:N',bend:1,h:.55,title:'Arrow 2: the N–H electrons stay on nitrogen',ok:'Arrow 2 is right: N is neutral again, and that was its only H.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],glow:['Oc'],names:[{text:'hemiaminal: 4. protonate the OH',x:200}],
     arrows:[{from:'lp:Oc',to:'atom:Hn',bend:-1,h:.5,title:'Arrow 1: the OH takes a proton from H₃O⁺',ok:'Arrow 1 is right: OH₂⁺ is water, a good leaving group.'},
             {from:'bond:Hn-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Oc:1,N:1,Ow:2},charges:[['Oc','+']],glow:['Oc'],names:[{text:'5. lose water',x:L}],
     arrows:[{from:'lp:N',to:'bond:Cc-N',bend:-1,h:.55,title:'Arrow 1: the N lone pair pushes in to make C=N',ok:'Arrow 1 is right: nitrogen pushes the water out.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:1,h:.6,title:'Arrow 2: water leaves',ok:'Arrow 2 is right: the C–O electrons leave with the water.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Oc:2,Ow:2},charges:[['N','+']],glow:['Ha'],names:[{text:'iminium ion: 6. lose an α-H',x:200},{text:chem('H_2O'),x:610}],
     arrows:[{from:'lp:Ow',to:'atom:Ha',bend:-1,h:.5,title:'Arrow 1: water takes the α-H',ok:'Arrow 1 is right: N⁺ has no H, so water takes an α-H instead.'},
             {from:'bond:Ha-R6',to:'bond:Cc-R6',bend:1,h:.55,title:'Arrow 2: the C–H electrons make the C=C',ok:'Arrow 2 is right: the C–H electrons become the C=C π bond.'},
             {from:'bond:Cc-N',to:'atom:N',bend:-1,h:.6,title:'Arrow 3: the C=N π electrons go back onto N',ok:'Arrow 3 is right: N gets its lone pair back and is neutral.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Oc:2,N:1,Ow:1},charges:[['Ow','+']],glow:['N','Cc','R6'],names:[{text:'enamine',x:L},{text:chem('H_3O^+ (back)'),x:520},{text:chem('H_2O'),x:650}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> and <b>pyrrolidine</b>, a cyclic 2° amine (one N–H), with a little acid (TsOH). The acid’s proton is drawn as H<sub>3</sub>O<sup>+</sup>.</p><p>Steps 1–5 are the same as imine formation. Watch step 6.</p>'},
    {t:'1. The amine adds',b:'<p><b>Arrow 1:</b> the N lone pair attacks the carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p>'},
    {t:'2. Protonate O⁻',b:'<p>The intermediate has O<sup>−</sup> and N<sup>+</sup>. <b>Arrow 1:</b> O<sup>−</sup> takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p>'},
    {t:'3. Deprotonate N⁺',b:'<p><b>Arrow 1:</b> water takes the H off N<sup>+</sup>. <b>Arrow 2:</b> the N–H electrons stay on N.</p><p>The result is the <b>hemiaminal</b>. Pyrrolidine’s only N–H is now gone.</p>'},
    {t:'4. Protonate the OH',b:'<p><b>Arrow 1:</b> the OH takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p>OH<sup>−</sup> is a bad leaving group; <b>water</b> is a good one.</p>'},
    {t:'5. Lose water',b:'<p><b>Arrow 1:</b> the N lone pair pushes in to make C=N. <b>Arrow 2:</b> the C–O bond breaks and water leaves.</p><p>The <b>iminium ion</b> forms. Its N<sup>+</sup> has three carbons and <b>no H</b>.</p>'},
    {t:'6. Lose an α-H',b:'<p>No N–H to lose, so water takes an <b>α-H</b> (on the carbon next to C=N<sup>+</sup>) instead.</p><p><b>Arrow 1:</b> water takes the α-H. <b>Arrow 2:</b> the C–H electrons make the C=C. <b>Arrow 3:</b> the C=N π electrons go back onto N.</p><p class="note">The wedged C–H points out of the page, lined up with the C=N π bond’s p orbitals. That overlap is what lets it leave.</p>'},
    {t:'Products',b:'<p>The <b>enamine</b> (N on a C=C) + water, and H<sub>3</sub>O<sup>+</sup> is back: the acid is a <b>catalyst</b>.</p><p>Every step is reversible: removing water drives it forward; aqueous acid turns the enamine back into the ketone.</p><p class="note">The enamine’s α-carbon is now a nucleophile (N pushes electrons into the C=C). That is the Stork enamine synthesis in Ch 21.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.55,ts:true},{t:2,E:.35},{t:2.5,E:.42,ts:true},{t:3,E:.2},{t:3.5,E:.28,ts:true},{t:4,E:.05,label:'hemiaminal',small:true},{t:4.5,E:.2,ts:true},{t:5,E:.15},{t:5.5,E:.72,ts:true,label:'TS ‡'},{t:6,E:.42},{t:6.5,E:.55,ts:true},{t:7,E:.08,label:'products',below:true}],
    note:'',foot:'All steps are reversible; removing water pulls it to the enamine.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Oc':'The amine attacks the carbonyl carbon, not the oxygen.',
       'bond:Cc-Oc>atom:Cc':'The π electrons go onto oxygen.'},
    2:{'lp:Oc>atom:Hn':'Take the proton from H₃O⁺. (An intramolecular jump to O is drawn as two steps.)',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water; only the proton moves.'},
    3:{'lp:Ow>atom:N':'Water takes the H, not the nitrogen.',
       'bond:Hn-N>atom:Hn':'The N–H electrons stay on nitrogen.'},
    4:{'lp:N>atom:Hn':'Protonating N would just undo step 3. Protonate the OH so water can leave.',
       'bond:Hn-Ow>atom:Hn':'The H–O electrons stay on water.'},
    5:{'lp:Oc>*':'Push from the nitrogen lone pair; the O is what leaves.',
       'bond:Cc-N>*':'Keep the C–N bond: water is what leaves.',
       'bond:Cc-Oc>atom:Cc':'The C–O electrons leave with the water.'},
    6:{'lp:Ow>atom:Cc':'Water adding to the C=N⁺ carbon runs step 5 backward. To make the enamine, take the α-H.',
       'lp:Ow>atom:N':'N⁺ has no lone pair or H to give; take the α-H on the next carbon.',
       'bond:Ha-R6>atom:Ha':'The C–H electrons stay behind and make the C=C; only the proton moves.',
       'bond:Cc-N>atom:Cc':'The C=N π electrons go onto nitrogen, giving it its lone pair back.'}}}
};
})();
