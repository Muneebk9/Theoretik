/* Acid-catalyzed hydration: 1-methylcyclohexene + H2O, H2SO4 (cat.) -> 1-methylcyclohexan-1-ol
   Added Dec 17 (source check: Ch 8 section 04 teaches it, no player yet). Ring geometry is shared with the E1 and SN1 pages:
   this is E1 dehydration run backward, then the last two SN1 steps.
   Chemistry notes
   - The acid is drawn as H3O+ (H2SO4 in water protonates water).
   - Step 1 (slow): the π bond takes a proton from H3O+. The H goes to C2 (the less substituted alkene carbon), so the
     + lands on C1, a 3° carbocation (Markovnikov). The new C2-H is on a wedge (front face), lined up with C1's empty p.
   - Step 2: water attacks the flat carbocation (front face shown) -> oxonium ion; OH on a wedge, CH3 pushed to a dash.
     C1 is not a stereocenter in the product, so either face gives the same alcohol.
   - Step 3: the water left over from step 1 takes the proton back -> alcohol + H3O+: the acid is a catalyst.
   - Carbocation intermediate -> rearrangements are possible with other alkenes (noted in the text). */
(function(){
var G=TheoretikMechanism.Geo, OH=0.82;
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
/* flat regular hexagon, side 1, centre at origin; C1 = right-hand vertex, C2 = upper right, numbering counter-clockwise */
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0],C2=C[1];
var FRONT=G.norm([0.55,0.5,0.67]), BACK=G.norm([0.55,-0.5,-0.67]), MeP=G.add(C1,[1,0,0]);
function outw(c){return G.norm([c[0],c[1],0]);}
var ringH={};
for(var j=1;j<6;j++){var o=outw(C[j]);
  ringH['h'+j+'a']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+j+'b']=G.add(C[j],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}
/* C2: the new H (Hb) arrives on the front face (wedge); its other H (h1b) is in the ring plane while C2 is sp2 */
var HbC2=G.add(C2,G.sc(G.norm(G.add(G.sc(outw(C2),0.58),[0,0,0.81])),.95));
delete ringH.h1a;
var h1bAlk=G.add(C2,G.sc(outw(C2),.62)), h1bSp3=ringH.h1b;
function pickPhase(parent,atom,avoid,pref){var best=0,bs=-1e9;for(var ph=0;ph<6.28;ph+=0.04){var hs=G.tetra(parent,atom,OH,ph),m=1e9;
  hs.slice(0,2).forEach(function(h){m=Math.min(m,d2(h,atom)*1.6);avoid.forEach(function(a){m=Math.min(m,d2(h,a));});});m=Math.min(m,d2(hs[0],hs[1]));
  var sc=m+0.15*((hs[0][0]+hs[1][0])*pref[0]+(hs[0][1]+hs[1][1])*pref[1]);if(sc>bs){bs=sc;best=ph;}}return best;}
function waterH(O,toward,avoid,pref){var h=G.tetra(toward,O,OH,pickPhase(toward,O,[toward].concat(avoid||[]),pref||[1,1]));return [h[0],h[1]];}
var ring=C.slice();

/* H3O+ (O, Hb, Ha, Hc): first lined up over the π bond (front, upper right), later the leftover water moves down right */
var Hb0=G.add(HbC2,[0.55,0.25,0.6]), Oh=G.add(Hb0,G.sc(G.norm([0.8,0.1,0.3]),OH));
var w3=waterH(Oh,Hb0,ring,[1,1]);
var Oleft=G.add(HbC2,G.sc(G.norm(G.sub(Oh,Hb0)),1.05)), wLeft=waterH(Oleft,HbC2,ring,[1,1]);
/* nucleophile water (O2, Hd, He): parked at the right, then over the front lobe of C1's p orbital */
var O2far=G.add(C1,[2.0,-0.55,0]), O2near=G.add(C1,[1.05,1.0,1.3]);
var w2far=waterH(O2far,G.add(O2far,[-1,0,0]),[],[1,0]), w2near=waterH(O2near,C1,ring,[1,1]);
/* oxonium: OH on the wedge, CH3 on the dash (as on the SN1 page) */
var Obond=G.add(C1,G.sc(FRONT,1.05)), MeProd=G.add(C1,BACK);
var ox=G.tetra(C1,Obond,OH,pickPhase(C1,Obond,ring.concat([MeProd,C1]),[1,1]));
var HdOx=ox[0][0]>ox[1][0]?ox[0]:ox[1], HeOx=HdOx===ox[0]?ox[1]:ox[0];   /* Hd faces the base */
/* the leftover water comes back as the base, to the right of Hd */
var Obase=G.add(HdOx,[1.2,-0.25,0]), wBase=waterH(Obase,HdOx,[Obond],[1,0]);
var Oend=G.add(HdOx,[1.9,-0.4,0]), HdEnd=G.add(Oend,G.sc(G.norm(G.sub(HdOx,Oend)),OH)), wEnd=waterH(Oend,HdEnd,[Obond],[1,0]);
var Opark=G.add(C1,[2.4,-0.85,0]), wPark=waterH(Opark,G.add(Opark,[-1,0.3,0]),[],[1,1]);

function methylH(c,m){var h=G.tetra(c,m,.62,0.4);return {m0:h[0],m1:h[1],m2:h[2]};}
function st(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var r=1;r<6;r++)p['C'+(r+1)]=C[r];p.C1=C1;for(var k2 in o)p[k2]=o[k2];return p;}
var S0=st(Object.assign({Me:MeP,h1b:h1bAlk,Hb:Hb0,O:Oh,Ha:w3[0],Hc:w3[1],O2:O2far,Hd:w2far[0],He:w2far[1]},methylH(C1,MeP)));
var S2=st(Object.assign({Me:MeP,h1b:h1bSp3,Hb:HbC2,O:Oleft,Ha:wLeft[0],Hc:wLeft[1],O2:O2far,Hd:w2far[0],He:w2far[1]},methylH(C1,MeP)));
var S3=st(Object.assign({Me:MeP,h1b:h1bSp3,Hb:HbC2,O:Opark,Ha:wPark[0],Hc:wPark[1],O2:O2near,Hd:w2near[0],He:w2near[1]},methylH(C1,MeP)));
/* keep each water H on the side it already faces, so nothing swaps across the oxygen */
if(d2(w2near[0],HdOx)>d2(w2near[1],HdOx)){S3.Hd=w2near[1];S3.He=w2near[0];}
var S4=st(Object.assign({Me:MeProd,h1b:h1bSp3,Hb:HbC2,O:Opark,Ha:wPark[0],Hc:wPark[1],O2:Obond,Hd:HdOx,He:HeOx},methylH(C1,MeProd)));
var S5=st(Object.assign({},S4,{O:Obase,Ha:wBase[0],Hc:wBase[1]}));
var S6=st(Object.assign({},S4,{O:Oend,Ha:wEnd[0],Hc:wEnd[1],Hd:HdEnd}));

var atoms={C1:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},Hb:{el:'H'},
  O:{el:'O'},Ha:{el:'H'},Hc:{el:'H'},O2:{el:'O'},Hd:{el:'H'},He:{el:'H'},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r2=2;r2<=6;r2++)atoms['C'+r2]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, CHb, OHb, CO, O2Hd, OHd} */
  var bl=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],['C1','Me',1,{stereo:1}],
    ['C2','Hb',o.CHb,{stereo:1}],['O','Hb',o.OHb],['O','Ha',1],['O','Hc',1],['C1','O2',o.CO,{stereo:1}],['O2','Hd',o.O2Hd],['O','Hd',o.OHd],['O2','He',1],
    ['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var q=1;q<6;q++){if(ringH['h'+q+'a'])bl.push(['C'+(q+1),'h'+q+'a',1]);bl.push(['C'+(q+1),'h'+q+'b',1]);}
  return bl;}
var B0={CC:2,CHb:0,OHb:1,CO:0,O2Hd:1,OHd:0}, B2=Object.assign({},B0,{CC:1,CHb:1,OHb:0}), B4=Object.assign({},B2,{CO:1}), B6=Object.assign({},B4,{O2Hd:0,OHd:1});
var PORB={type:'p',at:'C1',axis:[0,0,1],label:'empty p orbital',len:64,labelDeg:62,ldx:30,ldy:4};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=250, R=600;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Acid-catalyzed hydration',
    equation:'1-methylcyclohexene &nbsp;<span class="cond">—H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub> (cat.)→</span>&nbsp; 1-methylcyclohexan-1-ol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>Acid-catalyzed hydration mechanism</b>',
    aria:'Animated mechanism of acid-catalyzed hydration: 1-methylcyclohexene takes a proton to form a tertiary carbocation, water adds, and a proton is lost to give 1-methylcyclohexan-1-ol'},
  view:{width:800,height:430,S:92,cx:250,cy:262,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:1,O2:2},charges:[['O','+']],names:[{text:'1-methylcyclohexene',x:L},{text:chem('H_3O^+')+' (from H'+chem('_2SO_4')+' in water)',x:R}]},
    {pos:S0,bonds:bonds(B0),lp:{O:1,O2:2},charges:[['O','+']],glow:['C1','C2'],names:[{text:'1. protonate the C=C (slow)',x:L}],
     arrows:[{from:'bond:C1-C2',to:'atom:Hb',bend:-1,h:.5,title:'Arrow 1: the π electrons take a proton, bonding it to C2',ok:'Arrow 1 is right: the π bond is the nucleophile. The H goes to C2, the carbon with more H’s.'},
             {from:'bond:Hb-O',to:'atom:O',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on oxygen',ok:'Arrow 2 is right: H3O+ becomes water.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:2,O2:2},charges:[['C1','+',300]],glow:['C1'],orbitals:[PORB],names:[{text:'3° carbocation',x:L}]},
    {pos:S3,bonds:bonds(B2),lp:{O:2,O2:2},charges:[['C1','+',300]],glow:['C1'],orbitals:[PORB],names:[{text:'2. water attacks',x:L}],
     arrows:[{from:'lp:O2',to:'atom:C1',bend:-1,h:.55,title:'A water lone pair attacks the carbocation',ok:'Right: water attacks the + carbon through its empty p orbital.'}]},
    {pos:S4,bonds:bonds(B4),lp:{O:2,O2:1},charges:[['O2','+',80]],names:[{text:'oxonium ion',x:L}]},
    {pos:S5,bonds:bonds(B4),lp:{O:2,O2:1},charges:[['O2','+',80]],glow:['Hd'],names:[{text:'3. deprotonate',x:L}],
     arrows:[{from:'lp:O',to:'atom:Hd',bend:1,h:.5,title:'Arrow 1: a water takes the proton',ok:'Arrow 1 is right: water is the base.'},
             {from:'bond:Hd-O2',to:'atom:O2',bend:1,h:.9,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the alcohol oxygen is neutral again.'}]},
    {pos:S6,bonds:bonds(B6),lp:{O:1,O2:2},charges:[['O','+']],glow:['O2'],names:[{text:'1-methylcyclohexan-1-ol',x:L},{text:chem('H_3O^+')+' is back',x:680}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>1-Methylcyclohexene</b> in water with a little H<sub>2</sub>SO<sub>4</sub>. In water the acid is really <b>H<sub>3</sub>O<sup>+</sup></b>, so that is what is drawn.</p><p>The π bond is the nucleophile. Water alone is too weak an acid to react with it.</p>'},
    {t:'1. Protonate the alkene',b:'<p><b>Arrow 1:</b> the π electrons grab a proton from H<sub>3</sub>O<sup>+</sup>, and the H bonds to <b>C2</b>. <b>Arrow 2:</b> the H–O electrons stay on oxygen.</p><p>Why C2? Putting the H there leaves the + on <b>C1</b>, a 3° carbon. Putting it on C1 would leave a 2° cation. This is the <b>Markovnikov</b> rule, and it is the slow step.</p>'},
    {t:'Carbocation',b:'<p>C1 is a flat <b>3° carbocation</b> with an empty p orbital. The new H on C2 came in from the front (wedge).</p><p class="note">Because there is a carbocation, it can <b>rearrange</b> (hydride or methyl shift) if that makes a more stable one. Here it is already 3°, so it doesn’t.</p>'},
    {t:'2. Water attacks',b:'<p>A water lone pair attacks the empty p orbital. It can come from either face; the front is shown, so OH ends up on a wedge and CH<sub>3</sub> on a dash.</p><p class="note">C1 isn’t a stereocenter here (its two ring branches match), so both faces give the same alcohol. When it is one, you get a racemic mixture.</p>'},
    {t:'Oxonium ion',b:'<p>The oxygen has three bonds and one lone pair: +1. It is a strong acid and won’t stay protonated.</p>'},
    {t:'3. Deprotonate',b:'<p><b>Arrow 1:</b> the water left over from step 1 takes the proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Product',b:'<p><b>1-Methylcyclohexan-1-ol</b>: H and OH added across the C=C, with the OH on the more substituted carbon (Markovnikov).</p><p>H<sub>3</sub>O<sup>+</sup> is back, so the acid is a <b>catalyst</b>. Every step is reversible: with heat and little water the same steps run backward (E1 dehydration).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.95,ts:true,label:'TS₁ ‡'},{t:2,E:.6,label:'C⁺',below:true},{t:3,E:.6},{t:3.5,E:.7,ts:true},{t:4,E:.2,label:'oxonium',below:true,small:true},{t:5,E:.2},{t:5.5,E:.32,ts:true},{t:6,E:-.12,label:'products',below:true}],
    note:'',foot:'Step 1, making the carbocation, is the slow step.'},
  practice:{mistakes:{
    1:{'lp:O2>atom:C1':'Not yet: there is no + carbon. First the π bond takes a proton.',
       'lp:O2>atom:C2':'Not yet: there is no + carbon. First the π bond takes a proton.',
       'bond:C1-C2>atom:O':'The π electrons go to the H, not the oxygen.',
       'bond:Hb-O>atom:Hb':'The H–O electrons stay on oxygen; only the proton moves.',
       'lp:O>atom:C1':'H3O+ gives a proton; its oxygen doesn’t attack.'},
    3:{'lp:O2>atom:C2':'Aim at the + carbon, C1 (the one with the empty p orbital).',
       'lp:O>atom:C1':'That water could attack too, but use the one over the empty p orbital.'},
    5:{'lp:O>atom:O2':'The water takes the proton (H), not the oxygen.',
       'bond:Hd-O2>atom:O':'The O–H electrons stay on the alcohol oxygen.',
       'lp:O2>*':'The oxonium oxygen’s lone pair doesn’t move. The other water removes a proton.',
       'lp:O>atom:He':'Either proton could go, but take the one facing the water.'}}}
};
})();
