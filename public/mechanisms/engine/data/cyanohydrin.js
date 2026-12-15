/* Cyanohydrin formation: cyclohexanone + NaCN, HCl (HCN) <=> 1-hydroxycyclohexane-1-carbonitrile
   Chemistry notes (the Ch 19 lesson's own example)
   - NaCN + HCl gives HCN plus some CN−. Cyanide is the nucleophile: HCN itself is too weak a nucleophile to add.
   - Step 1: the cyanide CARBON lone pair (the − charge sits on C) attacks the C=O carbon; the π electrons go onto O.
   - Step 2: the alkoxide takes H+ from HCN, which gives back CN−: cyanide is regenerated (base-catalyzed addition).
   - Reversible; the equilibrium favors the cyanohydrin for aldehydes and unhindered ketones like cyclohexanone.
   - Flat ring (never a chair). In the product CN is on a wedge (it came from the front) and OH on a dash. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[-1,0,0], ring={Cc:[0,0,0]};
for(var k=2;k<=6;k++){var th=(k-1)*Math.PI/3;ring['R'+k]=[RC[0]+Math.cos(th),Math.sin(th),0];}
var nb={R2:['Cc','R3'],R3:['R2','R4'],R4:['R3','R5'],R5:['R4','R6'],R6:['R5','Cc']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
var FR=n([0.55,0.5,0.67]), BK=n([0.5,-0.55,-0.67]);
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* cyanide: C (with the − charge and lone pair) then N, linear */
function cyanide(C,dir){return {Cn:C,Nn:G.add(C,G.sc(n(dir),1.0))};}
/* H–C≡N, linear, along `dir` starting at the H */
function hcn(H,dir){var d=n(dir),C=G.add(H,G.sc(d,1.0));return {Hh:H,Ch:C,Nh:G.add(C,G.sc(d,1.0))};}
var dH=[0.96,-0.28,0];
var S0=st({O:[1,0,0]},cyanide(G.add(G.sc(FR,2.2),[0.25,-0.1,0]),[0.87,0.5,0]),hcn([2.55,-1.25,0],dH));
var S1=st({O:[1,0,0]},cyanide(G.sc(FR,1.75),[0.87,0.5,0]),hcn([2.55,-1.25,0],dH));
/* alkoxide: CN wedge (upper right, continuing straight out from Cc), O− dash (lower right); HCN lined up on the O */
var CnT=G.sc(FR,1.0), Ot=G.sc(BK,1.0);
var Hh2=G.add([Ot[0],Ot[1],0],G.sc(n(dH),1.1));
var S2=st({O:Ot},{Cn:CnT,Nn:G.add(CnT,FR)},hcn(Hh2,dH));
var HhO=G.add(Ot,G.sc(n([0.96,-0.28,0.1]),HL));
var C3=G.add(Hh2,[0.75,-0.2,0]);
var S3=st({O:Ot},{Cn:CnT,Nn:G.add(CnT,FR)},{Hh:HhO,Ch:C3,Nh:G.add(C3,G.sc(n(dH),1.0))});

var atoms={Cc:{el:'C',label:''},O:{el:'O'},Cn:{el:'C'},Nn:{el:'N'},Hh:{el:'H'},Ch:{el:'C'},Nh:{el:'N'}};
for(var c=2;c<=6;c++){atoms['R'+c]={el:'C',label:''};atoms['hR'+c+'a']={el:'H',skel:false};atoms['hR'+c+'b']={el:'H',skel:false};}
function bonds(o){ /* o: {CO, CC, OH, HC} */
  var b=[['Cc','R2',1],['R2','R3',1],['R3','R4',1],['R4','R5',1],['R5','R6',1],['R6','Cc',1],
    ['Cc','O',o.CO,{stereo:1}],['Cc','Cn',o.CC,{stereo:1}],['Cn','Nn',3],['Hh','O',o.OH],['Hh','Ch',o.HC],['Ch','Nh',3]];
  for(var r2 in nb){b.push([r2,'h'+r2+'a',1]);b.push([r2,'h'+r2+'b',1]);}
  return b;}
var B0={CO:2,CC:0,OH:0,HC:1}, B2=Object.assign({},B0,{CO:1,CC:1}), B3=Object.assign({},B2,{OH:1,HC:0});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=170;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 19',title:'Cyanohydrin formation',
    equation:'cyclohexanone &nbsp;<span class="cond">⇌ NaCN, HCl</span>&nbsp; cyanohydrin',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 19 Aldehydes and Ketones &nbsp;›&nbsp; <b>Cyanohydrin mechanism</b>',aria:'Animated mechanism of cyanide adding to cyclohexanone, then the alkoxide taking a proton from HCN to give the cyanohydrin and regenerate cyanide'},
  view:{width:800,height:430,S:85,cx:330,cy:215,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2,Cn:1,Nn:1,Nh:1},charges:[['Cn','-']],names:[{text:'cyclohexanone',x:L},{text:chem('^−CN (from NaCN)'),x:450},{text:'HCN',x:640}]},
    {pos:S1,bonds:bonds(B0),lp:{O:2,Cn:1,Nn:1,Nh:1},charges:[['Cn','-']],polarity:[['Cc','+'],['O','-']],glow:['Cc'],names:[{text:'1. cyanide adds',x:L}],
     arrows:[{from:'lp:Cn',to:'atom:Cc',bend:1,h:.45,title:'Arrow 1: the cyanide carbon’s lone pair attacks the C=O carbon',ok:'Arrow 1 is right: cyanide attacks through carbon, where its − charge is.'},
             {from:'bond:Cc-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons go onto oxygen',ok:'Arrow 2 is right: O becomes O⁻.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:3,Nn:1,Nh:1},charges:[['O','-']],glow:['Hh'],names:[{text:'2. protonate the O⁻',x:L},{text:'HCN',x:600}],
     arrows:[{from:'lp:O',to:'atom:Hh',bend:-1,h:.5,title:'Arrow 1: the alkoxide takes the H of HCN',ok:'Arrow 1 is right: the alkoxide is a strong base; HCN is a weak acid.'},
             {from:'bond:Ch-Hh',to:'atom:Ch',bend:-1,h:.55,title:'Arrow 2: the H–C electrons stay on carbon',ok:'Arrow 2 is right: that makes a new cyanide ion.'}]},
    {pos:S3,bonds:bonds(B3),lp:{O:2,Nn:1,Nh:1,Ch:1},charges:[['Ch','-']],glow:['O','Cn'],names:[{text:'cyanohydrin',x:L},{text:chem('^−CN (back)'),x:600}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexanone</b> with <b>NaCN</b> and <b>HCl</b>. The acid turns most of the cyanide into HCN but leaves some <b>⁻CN</b>, the nucleophile.</p><p>In ⁻C≡N the − charge and the reactive lone pair are on <b>carbon</b>.</p>'},
    {t:'Step 1: cyanide adds',b:'<p><b>Arrow 1:</b> the carbon lone pair of cyanide attacks the δ+ carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons go onto oxygen.</p><p>The new bond is C–C: cyanide adds a carbon to the chain.</p>'},
    {t:'Step 2: protonate',b:'<p>The alkoxide (O<sup>−</sup>) is a strong base. <b>Arrow 1:</b> it takes the H of HCN. <b>Arrow 2:</b> the H–C electrons stay on carbon.</p><p>That makes a new <b>⁻CN</b>, ready to add to the next ketone.</p>'},
    {t:'Product',b:'<p>The <b>cyanohydrin</b>: <b>OH and CN on the same carbon</b>. Cyanide is given back, so it acts as a catalyst.</p><p>Every step is reversible; aldehydes and unhindered ketones favor the cyanohydrin.</p><p class="note">The CN is useful: LiAlH<sub>4</sub> turns it into CH<sub>2</sub>NH<sub>2</sub>, and H<sub>3</sub>O<sup>+</sup> with heat turns it into CO<sub>2</sub>H.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.6,ts:true,label:'TS ‡'},{t:2,E:.25,label:'alkoxide',small:true},{t:2.5,E:.35,ts:true},{t:3,E:-.2,label:'cyanohydrin',below:true}],
    note:'',foot:'Both steps are reversible.'},
  practice:{mistakes:{
    1:{'lp:Nn>atom:Cc':'Cyanide attacks through carbon, where the − charge and lone pair are, not through N.',
       'lp:Cn>atom:O':'Attack the δ+ carbonyl carbon, not the oxygen.',
       'bond:Cc-O>atom:Cc':'The π electrons go onto oxygen.',
       'lp:O>atom:Hh':'Not yet: in base the cyanide adds first, then the O⁻ is protonated.'},
    2:{'lp:O>atom:Ch':'Take the H of HCN, not its carbon.',
       'lp:Nn>atom:Hh':'The O⁻ is the base here: start at the oxygen lone pair.',
       'bond:Ch-Hh>atom:Hh':'The H–C electrons stay on carbon; only the proton moves.'}}}
};
})();
