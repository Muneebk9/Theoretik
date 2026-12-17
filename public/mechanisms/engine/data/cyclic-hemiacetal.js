/* Cyclic hemiacetal (how sugars close into rings): 4-hydroxybutanal <=> tetrahydrofuran-2-ol, acid catalyst (H3O+)
   Added Dec 17 (source check: Ch 24 section 02 shows this ring closing with this example, no player yet).
   Chemistry notes
   - Three steps: 1 protonate the C=O, 2 the chain's own OH attacks the carbonyl carbon (the ring closes),
     3 water removes the H from the positive ring oxygen. H3O+ comes back: a catalyst.
   - The chain is drawn already curled, so the OH sits under the C=O, the way it must be to react.
   - The old C=O carbon (C1) becomes a new stereocenter, the hemiacetal (anomeric) carbon. Attack on the
     front face puts the OH on a wedge (shown); attack on the back face gives the OH on a dash. For a sugar
     those two are the α and β anomers. Here (no other stereocenter) they are a racemic pair.
   - Ring drawn flat (never an envelope or chair). Aldehyde/ring H's only in the 3D model. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, CH=0.62;
function dir(deg,z){var r=deg*Math.PI/180;return G.norm([Math.cos(r),Math.sin(r),z||0]);}
function at(o,deg,len,z){return G.add(o,G.sc(dir(deg,z),len));}
/* regular pentagon, bond 1: C1 top, ring O upper right */
var R=0.8507, V={};[['C1',90],['Or',18],['C4',-54],['C3',-126],['C2',162]].forEach(function(a){var t=a[1]*Math.PI/180;V[a[0]]=[R*Math.cos(t),R*Math.sin(t),0];});
function ringH(p){[['C2','C1','C3'],['C3','C2','C4'],['C4','C3','Or']].forEach(function(t){var r=G.sp3Pair(p[t[0]],p[t[1]],p[t[2]]),k=t[0].slice(1);
  p['h'+k+'a']=G.add(p[t[0]],G.sc(r[0],CH));p['h'+k+'b']=G.add(p[t[0]],G.sc(r[1],CH));});return p;}
function st(){var p={C1:V.C1,C2:V.C2,C3:V.C3,C4:V.C4};for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return ringH(p);}
/* open chain: aldehyde C=O up, the OH under it (not yet bonded to C1) */
var Oc0=at(V.C1,96,1.0,0.25), Ha0=at(V.C1,336,0.62,-0.55);
var OrOpen=at(V.C4,20,1.0), OPEN={Or:OrOpen,Hh:at(OrOpen,305,HL)};
/* closed ring: C1 is sp3; OH (Oc) toward the viewer, H away */
var sp=G.sp3Pair(V.C1,V.C2,V.Or), fr=sp[0][2]>0?sp[0]:sp[1], bk=sp[0][2]>0?sp[1]:sp[0];
var OcR=G.add(V.C1,G.sc(fr,1.0)), HaR=G.add(V.C1,G.sc(bk,0.62));
function h3o(Ow,hDeg){return {Ow:Ow,Hp:at(Ow,hDeg,HL),Hw1:at(Ow,hDeg-120,HL),Hw2:at(Ow,hDeg+120,HL)};}
function wat(Ow,a,b){return {Ow:Ow,Hw1:at(Ow,a,HL),Hw2:at(Ow,b,HL)};}
var Ow0=[2.05,2.05,0], aim0=Math.atan2(Oc0[1]-Ow0[1],Oc0[0]-Ow0[0])*180/Math.PI;
var S0=st({Oc:Oc0,Ha:Ha0},OPEN,h3o(Ow0,aim0));
var Ow1=[1.75,2.0,0], aim1=Math.atan2(Oc0[1]-Ow1[1],Oc0[0]-Ow1[0])*180/Math.PI;
var S1=st({Oc:Oc0,Ha:Ha0},OPEN,h3o(Ow1,aim1));
/* protonated C=O; the water drifts off to the right */
var S2=st({Oc:Oc0,Ha:Ha0,Hp:at(Oc0,36,HL)},OPEN,wat([2.55,1.15,0],60,-55));
/* oxonium: ring closed, H still on the ring O; water comes in to take it */
var HhR=at(V.Or,10,HL), Ow3=at(HhR,5,1.35);
var S3=st({Oc:OcR,Ha:HaR,Or:V.Or,Hh:HhR,Hp:at(OcR,40,HL,0.3)},wat(Ow3,60,-55));
var Ow4=[3.0,0.45,0];
var S4=st({Oc:OcR,Ha:HaR,Or:V.Or,Hp:at(OcR,40,HL,0.3)},{Ow:Ow4,Hh:at(Ow4,180,HL),Hw1:at(Ow4,60,HL),Hw2:at(Ow4,-60,HL)});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},C3:{el:'C',label:''},C4:{el:'C',label:''},Or:{el:'O'},Hh:{el:'H'},
  Oc:{el:'O'},Ha:{el:'H',skel:false},Hp:{el:'H'},Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'}};
['h2a','h2b','h3a','h3b','h4a','h4b'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, C1Or, OrHh, OwHh, OcHp, OwHp} */
  return [['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','Or',1],['C1','Or',o.C1Or],
    ['C1','Oc',o.CO,{stereo:1}],['C1','Ha',1,{stereo:1}],['Hh','Or',o.OrHh],['Hh','Ow',o.OwHh],['Hp','Oc',o.OcHp],['Hp','Ow',o.OwHp],
    ['Hw1','Ow',1],['Hw2','Ow',1],['C2','h2a',1],['C2','h2b',1],['C3','h3a',1],['C3','h3b',1],['C4','h4a',1],['C4','h4b',1]];}
var B0={CO:2,C1Or:0,OrHh:1,OwHh:0,OcHp:0,OwHp:1},
    B2=Object.assign({},B0,{OcHp:1,OwHp:0}), B3=Object.assign({},B2,{CO:1,C1Or:1}), B4=Object.assign({},B3,{OrHh:0,OwHh:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=200;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 24',title:'Cyclic hemiacetal formation',
    equation:'4-hydroxybutanal &nbsp;<span class="cond">⇌ H<sub>3</sub>O<sup>+</sup> (cat.)</span>&nbsp; cyclic hemiacetal',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 24 Carbohydrates &nbsp;›&nbsp; <b>Cyclic hemiacetal mechanism</b>',
    aria:'Animated mechanism of acid-catalyzed ring closing: 4-hydroxybutanal becomes a five-membered cyclic hemiacetal, the way sugars form rings'},
  view:{width:800,height:430,S:84,cx:330,cy:284,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{Oc:2,Or:2,Ow:1},charges:[['Ow','+']],names:[{text:'4-hydroxybutanal (curled)',x:L},{text:chem('H_3O^+ (acid)'),x:560}]},
    {pos:S1,bonds:bonds(B0),lp:{Oc:2,Or:2,Ow:1},charges:[['Ow','+']],glow:['Hp'],names:[{text:'1. protonate the C=O',x:L}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the C=O oxygen takes a proton',ok:'Arrow 1 is right: a protonated C=O is a much better electrophile.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on the water oxygen',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Oc:1,Or:2,Ow:2},charges:[['Oc','+']],polarity:[['C1','+']],glow:['C1','Or'],names:[{text:'2. the OH attacks: the ring closes',x:L}],
     arrows:[{from:'lp:Or',to:'atom:C1',bend:1,h:.45,title:'Arrow 1: the chain’s own OH attacks the carbonyl carbon',ok:'Arrow 1 is right: an OH on the same chain is the nucleophile, so a ring forms.'},
             {from:'bond:C1-Oc',to:'atom:Oc',bend:-1,h:.55,title:'Arrow 2: the π electrons go to the positive oxygen',ok:'Arrow 2 is right: that O becomes an OH.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Oc:2,Or:1,Ow:2},charges:[['Or','+',90]],glow:['Hh'],names:[{text:'3. deprotonate the ring O',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Hh',bend:1,h:.5,title:'Arrow 1: water takes the H on the positive ring oxygen',ok:'Arrow 1 is right.'},
             {from:'bond:Hh-Or',to:'atom:Or',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the ring oxygen',ok:'Arrow 2 is right: the ring O is neutral again.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Oc:2,Or:2,Ow:1},charges:[['Ow','+']],glow:['C1'],names:[{text:'cyclic hemiacetal (new stereocenter at C1)',x:L+20},{text:chem('H_3O^+ (back)'),x:590}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>4-Hydroxybutanal</b> has an aldehyde and an OH on the same chain. Drawn curled, the OH sits right under the C=O, four carbons away.</p><p>A sugar does exactly this: its C5 OH reaches back to the C1 aldehyde.</p>'},
    {t:'1. Protonate the C=O',b:'<p><b>Arrow 1:</b> the C=O oxygen takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on the water.</p>'},
    {t:'2. The ring closes',b:'<p><b>Arrow 1:</b> the chain’s own OH attacks the carbonyl carbon. <b>Arrow 2:</b> the π electrons go onto the positive oxygen.</p><p>Five- and six-membered rings close easily, so the OH on the same molecule wins over any outside nucleophile.</p>'},
    {t:'3. Deprotonate',b:'<p><b>Arrow 1:</b> water takes the H on the positive ring oxygen. <b>Arrow 2:</b> the O–H electrons stay on that oxygen.</p>'},
    {t:'Cyclic hemiacetal',b:'<p>The old C=O carbon now holds <b>an OH and a ring O</b>: a <b>hemiacetal</b>. H<sub>3</sub>O<sup>+</sup> is back, so the acid is a catalyst. The equilibrium favors the ring.</p><p>C1 is a <b>new stereocenter</b>. The OH attacked from the front here, so the C1–OH is on a wedge. Attack from the back puts it on a dash. In a sugar those two are the <b>α and β anomers</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'open chain',below:true},{t:1,E:0},{t:1.5,E:.22,ts:true},{t:2,E:.3},{t:2.5,E:.6,ts:true,label:'TS ‡'},{t:3,E:.2},{t:3.5,E:.32,ts:true},{t:4,E:-.15,label:'ring',below:true}],
    note:'',foot:'Every step is reversible; the ring is slightly lower in energy.'},
  practice:{mistakes:{
    1:{'lp:Or>atom:C1':'The OH can’t add to a neutral C=O fast enough. Protonate the C=O first.',
       'lp:Or>atom:Hp':'Protonate the C=O oxygen, the one that makes the carbon electrophilic.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on the water oxygen; only the proton moves.'},
    2:{'lp:Or>atom:Oc':'Attack the carbon, the electrophilic end of the C=O⁺.',
       'lp:Ow>atom:C1':'The OH on the same chain is the nucleophile here: that is what closes the ring.',
       'bond:C1-Oc>atom:C1':'The π electrons go onto the positive oxygen.'},
    3:{'lp:Ow>atom:Hp':'Take the H on the positive ring oxygen, not the new OH.',
       'lp:Ow>atom:Or':'Water takes the H, not the oxygen.',
       'bond:Hh-Or>atom:Hh':'The O–H electrons stay on the ring oxygen.'}}}
};
})();
