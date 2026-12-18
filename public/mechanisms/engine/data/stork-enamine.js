/* Stork enamine alkylation: 1-(cyclohex-1-en-1-yl)pyrrolidine + allyl bromide (3-bromoprop-1-ene), then H2O (H+) -> 2-allylcyclohexanone + pyrrolidine
   Why allyl bromide (Dec 17 source check): enamines attack plain methyl/1° halides at N first, so those give low yields;
   allylic, benzylic and α-halo carbonyl halides are the standard Stork electrophiles (Wikipedia, LibreTexts/Wade). The workbook just says "alkyl-LG".
   Chemistry notes (the Ch 21 lesson's own example; the enamine is made in Ch 19's enamine-formation player)
   - Step 1: the N lone pair pushes into the C=C and the enamine's α-carbon (C6) does SN2 on the CH2 of allyl bromide
     (backside attack, Br− leaves). The product is an iminium ion (bromide salt). No strong base is needed.
   - Steps 2-6 are hydrolysis, enamine formation run backward: water adds to the C=N+ carbon, a water shuttle moves
     the proton from O+ to N, the O lone pair pushes the amine out (protonated C=O), and water removes the last H+.
   - Net: iminium+ Br− + H2O -> ketone + pyrrolidine + H3O+ Br−. (In the acid the freed amine ends up protonated.)
   - The new allyl CH2 comes from the front (wedge) and C6's H goes behind. The product is racemic; one enantiomer is drawn.
   - In the tetrahedral intermediate O is on a wedge, N on a dash (those two bonds drawn a little long so they read in 2D). Flat rings (never chairs). */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var RC=[0,-1,0], ring={};
['C1','C2','C3','C4','C5','C6'].forEach(function(id,i){ring[id]=P(RC,90-60*i,1);});
var nb={C2:['C1','C3'],C3:['C2','C4'],C4:['C3','C5'],C5:['C4','C6']};
for(var r in nb){var q=G.sp3Pair(ring[r],ring[nb[r][0]],ring[nb[r][1]]);ring['h'+r+'a']=G.add(ring[r],G.sc(q[0],.62));ring['h'+r+'b']=G.add(ring[r],G.sc(q[1],.62));}
var out6=n(G.sub(ring.C6,RC)), hC6in=G.add(ring.C6,G.sc(out6,.62)), hC6back=G.add(ring.C6,G.sc(n(G.add(G.sc(out6,0.5),[0,0,-0.87])),.62));
/* pyrrolidine: regular pentagon with N as one corner; bisector = direction from N to the ring's center */
function pyr(N,bis){var R=1/(2*Math.sin(Math.PI/5)),c=P(N,bis,R),o={N:N},ids=['Pa','Pc','Pd','Pb'];c[2]=N[2];
  for(var i=1;i<=4;i++){var p=P(c,bis+180+72*i,R);p[2]=N[2];o[ids[i-1]]=p;}return o;}
var Pn={Pa:['N','Pc'],Pc:['Pa','Pd'],Pd:['Pc','Pb'],Pb:['Pd','N']};
function st(){var p=Object.assign({},ring);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  for(var c in Pn){var s=G.sp3Pair(p[c],p[Pn[c][0]],p[Pn[c][1]]);p['h'+c+'1']=G.add(p[c],G.sc(s[0],.62));p['h'+c+'2']=G.add(p[c],G.sc(s[1],.62));}
  return p;}
function on(o,deg,z){var p=P(o,deg,HL);p[2]=z==null?o[2]:z;return p;}
/* allyl bromide: CH2 (Ce) bonded to Br, CH (Cf) = CH2 (Cg), drawn flat in the page; Cg zigzags away from X (Ce's other heavy neighbor) */
function etbr(Ce,dir,Cf,Br,X){var o={Ce:Ce,Br:Br||G.add(Ce,G.sc(n(dir),1.25)),Cf:Cf};var s=G.sp3Pair(Ce,G.add(Ce,n(dir)),Cf);o.he1=G.add(Ce,G.sc(s[0],.62));o.he2=G.add(Ce,G.sc(s[1],.62));
  var u=n(G.sub(Ce,Cf)),v=n(G.cross(u,[0,0,1]));if(G.dot(v,G.sub(X||o.Br,Ce))>0)v=G.sc(v,-1);
  function tri(a,b,l){return G.add(G.sc(u,-0.5*l),G.sc(v,b*0.866*l));}
  o.Cg=G.add(Cf,tri(0,1,1));o.hf0=G.add(Cf,tri(0,-1,.62));
  var u2=n(G.sub(Cf,o.Cg)),v2=n(G.cross(u2,[0,0,1]));
  o.hg1=G.add(o.Cg,G.add(G.sc(u2,-0.31),G.sc(v2,0.537)));o.hg2=G.add(o.Cg,G.add(G.sc(u2,-0.31),G.sc(v2,-0.537)));return o;}
function wat(O,id,a1,a2,h1,h2){var o={};o[id]=O;o[h1]=on(O,a1);o[h2]=on(O,a2);return o;}
/* enamine + allyl bromide lined up for backside attack on C6 (from the front left) */
var dA=[-0.78,0.15,0.6], Ce0=G.add(ring.C6,G.sc(n(dA),2.0));
var EB0=etbr(Ce0,dA,G.add(Ce0,[0.15,0.95,0]));
var N0=pyr([0,1,0],90);
var W1park=wat([-1.3,1.9,0],'Ow',95,150,'Hw1','Hw2'), W2park=wat([-2.4,2.2,0],'Ow2',20,150,'Hx1','Hx2');
var S0=st({hC6:hC6in},N0,EB0,W1park,W2park);
/* iminium: allyl CH2 on a wedge at C6, C6-H behind; Br− bottom left; water comes in from the front left */
var Ce2=G.add(ring.C6,G.sc(n([-0.5,0.5,0.71]),1)), EB2=etbr(Ce2,[-0.2,-0.6,0.77],G.add(Ce2,[-1,0,0]),[-2.6,-1.7,0],ring.C6);
var dO=n([-0.6,0.42,0.68]), Ow2pos=G.add(ring.C1,G.sc(dO,1.95));
var S2=st({hC6:hC6back},N0,EB2,wat(Ow2pos,'Ow',95,150,'Hw1','Hw2'),wat([-2.1,2.3,0],'Ow2',20,150,'Hx1','Hx2'));
/* tetrahedral: O wedge (front, up left), N dash (back, up right), pentagon swung to the right */
var Ot=G.add(ring.C1,G.sc(dO,1.15)), Nt=G.sc(n([0.5,0.5,-0.71]),1.15), Pt=pyr(Nt,20);
var S3=st({hC6:hC6back},Pt,EB2,{Ow:Ot,Hw1:on(Ot,95),Hw2:on(Ot,160)},wat([-1.0,2.05,Ot[2]],'Ow2',30,150,'Hx1','Hx2'));
/* H3O+ carries the proton over to N */
var H4=P(Nt,115,1.05);H4[2]=0.2;var O4=P(H4,115,HL);O4[2]=0.2;
var S4=st({hC6:hC6back},Pt,EB2,{Ow:Ot,Hw2:on(Ot,160),Hw1:H4,Ow2:O4,Hx1:on(O4,15),Hx2:on(O4,165)});
var S5=st({hC6:hC6back},Pt,EB2,{Ow:Ot,Hw2:on(Ot,160),Hw1:on(Nt,115),Ow2:O4,Hx1:on(O4,15),Hx2:on(O4,165)});
/* protonated ketone: O back in the page; pyrrolidine (N–H) leaves up right; water comes for the O–H */
var Ok=[0,1,0], Npk=[2.4,1.5,0], Hw2k=on(Ok,150), Ow6=P(Hw2k,150,1.0);
var S6=st({hC6:hC6back},pyr(Npk,0),{Hw1:on(Npk,180)},EB2,{Ow:Ok,Hw2:Hw2k},wat(Ow6,'Ow2',40,250,'Hx1','Hx2'));
var Ow7=[-1.58,1.91,0];
var S7=st({hC6:hC6back},pyr(Npk,0),{Hw1:on(Npk,180)},EB2,{Ow:Ok,Hw2:on(Ow7,330),Ow2:Ow7,Hx1:on(Ow7,90),Hx2:on(Ow7,210)});

var atoms={N:{el:'N'},Ce:{el:'C',label:''},Cf:{el:'C',label:''},Cg:{el:'C',label:''},Br:{el:'Br'},hC6:{el:'H',skel:false},
  Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},Ow2:{el:'O'},Hx1:{el:'H'},Hx2:{el:'H'}};
['C1','C2','C3','C4','C5','C6','Pa','Pb','Pc','Pd'].forEach(function(c){atoms[c]={el:'C',label:''};});
['hC2a','hC2b','hC3a','hC3b','hC4a','hC4b','hC5a','hC5b','he1','he2','hf0','hg1','hg2','hPa1','hPa2','hPb1','hPb2','hPc1','hPc2','hPd1','hPd2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {C16, C1N, C6Ce, CeBr, C1O, OH1, O2H1, NH1, OH2, O2H2} */
  var b=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',o.C16,{inner:RC}],
    ['C1','N',o.C1N,{stereo:1}],['C1','Ow',o.C1O,{stereo:1}],['C6','Ce',o.C6Ce,{stereo:1}],['Ce','Br',o.CeBr],['Ce','Cf',1],['Cf','Cg',2],['C6','hC6',1],
    ['Hw1','Ow',o.OH1],['Hw1','Ow2',o.O2H1],['Hw1','N',o.NH1],['Hw2','Ow',o.OH2],['Hw2','Ow2',o.O2H2],['Hx1','Ow2',1],['Hx2','Ow2',1],
    ['N','Pa',1],['Pa','Pc',1],['Pc','Pd',1],['Pd','Pb',1],['Pb','N',1],
    ['Ce','he1',1],['Ce','he2',1],['Cf','hf0',1],['Cg','hg1',1],['Cg','hg2',1]];
  ['C2','C3','C4','C5'].forEach(function(c){b.push([c,'h'+c+'a',1]);b.push([c,'h'+c+'b',1]);});
  ['Pa','Pb','Pc','Pd'].forEach(function(c){b.push([c,'h'+c+'1',1]);b.push([c,'h'+c+'2',1]);});
  return b;}
var B0={C16:2,C1N:1,C6Ce:0,CeBr:1,C1O:0,OH1:1,O2H1:0,NH1:0,OH2:1,O2H2:0},
    B2=Object.assign({},B0,{C16:1,C1N:2,C6Ce:1,CeBr:0}), B3=Object.assign({},B2,{C1N:1,C1O:1}),
    B4=Object.assign({},B3,{OH1:0,O2H1:1}), B5=Object.assign({},B4,{O2H1:0,NH1:1}), B6=Object.assign({},B5,{C1N:0,C1O:2}),
    B7=Object.assign({},B6,{OH2:0,O2H2:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var WAT=['Ow','Hw1','Hw2','Ow2','Hx1','Hx2'], L=430;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Stork enamine alkylation',
    equation:'enamine &nbsp;<span class="cond">—1. CH<sub>2</sub>=CHCH<sub>2</sub>Br &nbsp;2. H<sub>2</sub>O, H<sup>+</sup>→</span>&nbsp; 2-allylcyclohexanone + pyrrolidine',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Stork enamine alkylation mechanism</b>',aria:'Animated mechanism of the Stork enamine synthesis: the enamine of cyclohexanone and pyrrolidine does SN2 on allyl bromide to give an iminium ion, which water hydrolyzes to 2-allylcyclohexanone'},
  view:{width:800,height:430,S:72,cx:380,cy:225,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),hide:WAT,lp:{N:1,Br:3},names:[{text:'allyl bromide',x:150},{text:'enamine (from cyclohexanone + pyrrolidine)',x:L}]},
    {pos:S0,bonds:bonds(B0),hide:WAT,lp:{N:1,Br:3},polarity:[['Ce','+'],['Br','-']],glow:['C6','Ce'],names:[{text:'1. the enamine attacks (SN2)',x:L}],
     arrows:[{from:'lp:N',to:'bond:C1-N',bend:-1,h:.55,title:'Arrow 1: the N lone pair pushes in to make C=N',ok:'Arrow 1 is right: nitrogen pushes electrons into the C=C.'},
             {from:'bond:C1-C6',to:'atom:Ce',bend:-1,h:.45,title:'Arrow 2: the C=C attacks the CH₂ of allyl bromide',ok:'Arrow 2 is right: the α-carbon is the nucleophile (S<sub>N</sub>2, backside attack).'},
             {from:'bond:Br-Ce',to:'atom:Br',bend:1,h:.55,title:'Arrow 3: bromide leaves',ok:'Arrow 3 is right: the C–Br electrons leave with Br.'}]},
    {pos:S2,bonds:bonds(B2),lp:{Br:4,Ow:2,Ow2:2},charges:[['N','+'],['Br','-']],glow:['C1','N'],names:[{text:'iminium ion: 2. water adds',x:L},{text:chem('Br^−'),x:150}],
     arrows:[{from:'lp:Ow',to:'atom:C1',bend:1,h:.45,title:'Arrow 1: water attacks the C=N⁺ carbon',ok:'Arrow 1 is right: the iminium carbon is a strong electrophile.'},
             {from:'bond:C1-N',to:'atom:N',bend:1,h:.6,title:'Arrow 2: the C=N π electrons go onto N',ok:'Arrow 2 is right: N is neutral again.'}]},
    {pos:S3,bonds:bonds(B3),lp:{Br:4,Ow:1,Ow2:2,N:1},charges:[['Ow','+'],['Br','-']],glow:['Hw1'],names:[{text:'3. take the H off O⁺',x:L}],
     arrows:[{from:'lp:Ow2',to:'atom:Hw1',bend:-1,h:.5,title:'Arrow 1: a second water takes a proton off O⁺',ok:'Arrow 1 is right: O⁺–H is very acidic.'},
             {from:'bond:Hw1-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: the OH is neutral.'}]},
    {pos:S4,bonds:bonds(B4),lp:{Br:4,Ow:2,Ow2:1,N:1},charges:[['Ow2','+'],['Br','-']],glow:['N'],names:[{text:'4. protonate the N',x:L}],
     arrows:[{from:'lp:N',to:'atom:Hw1',bend:1,h:.5,title:'Arrow 1: the N lone pair takes a proton from H₃O⁺',ok:'Arrow 1 is right: an N⁺–H amine is a good leaving group; a bare N⁻ is not.'},
             {from:'bond:Hw1-Ow2',to:'atom:Ow2',bend:1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: H₃O⁺ becomes H₂O.'}]},
    {pos:S5,bonds:bonds(B5),lp:{Br:4,Ow:2,Ow2:2},charges:[['N','+'],['Br','-']],glow:['Ow'],names:[{text:'5. the amine leaves',x:L}],
     arrows:[{from:'lp:Ow',to:'bond:C1-Ow',bend:-1,h:.8,title:'Arrow 1: the O lone pair pushes in to make C=O',ok:'Arrow 1 is right: oxygen pushes the amine out.'},
             {from:'bond:C1-N',to:'atom:N',bend:-1,h:.6,title:'Arrow 2: the C–N electrons leave with the amine',ok:'Arrow 2 is right: pyrrolidine leaves as a neutral amine.'}]},
    {pos:S6,bonds:bonds(B6),lp:{Br:4,Ow:1,Ow2:2,N:1},charges:[['Ow','+'],['Br','-']],glow:['Hw2'],names:[{text:'6. take the H off O⁺',x:L},{text:'pyrrolidine',x:640}],
     arrows:[{from:'lp:Ow2',to:'atom:Hw2',bend:1,h:.5,title:'Arrow 1: water takes the proton off the C=O⁺–H',ok:'Arrow 1 is right.'},
             {from:'bond:Hw2-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on oxygen',ok:'Arrow 2 is right: that leaves the neutral ketone.'}]},
    {pos:S7,bonds:bonds(B7),lp:{Br:4,Ow:2,Ow2:1,N:1},charges:[['Ow2','+'],['Br','-']],glow:['C6','Ce'],names:[{text:'2-allylcyclohexanone',x:L},{text:'pyrrolidine',x:640},{text:chem('H_3O^+ Br^−'),x:150}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>The <b>enamine</b> of cyclohexanone and pyrrolidine and <b>allyl bromide</b> (3-bromopropene).</p><p class="note">The enamine was made first (Stork step 1): pyrrolidine adds to the C=O, water leaves, and an α-H is lost. That mechanism has its own player, “Enamine formation” (Ch 19).</p><p>Nitrogen pushes electrons into the C=C, so the enamine’s α-carbon is a nucleophile, like an enolate but <b>neutral</b>. No strong base is needed.</p>'},
    {t:'1. Alkylate (S<sub>N</sub>2)',b:'<p><b>Arrow 1:</b> the N lone pair pushes in to make C=N. <b>Arrow 2:</b> the C=C attacks the CH<sub>2</sub>–Br carbon from the back. <b>Arrow 3:</b> Br<sup>−</sup> leaves.</p><p>Allylic and benzylic halides (and α-halo carbonyls) work best. With plain 1° halides like bromoethane, nitrogen often attacks first, so yields are low.</p>'},
    {t:'2. Water adds',b:'<p>The product is an <b>iminium ion</b>. Now add <b>H<sub>2</sub>O, H<sup>+</sup></b>: steps 2–6 are enamine formation run backward.</p><p><b>Arrow 1:</b> water attacks the C=N<sup>+</sup> carbon. <b>Arrow 2:</b> the π electrons go onto N.</p>'},
    {t:'3. Deprotonate O⁺',b:'<p><b>Arrow 1:</b> a second water takes a proton off O<sup>+</sup>. <b>Arrow 2:</b> the O–H electrons stay on O.</p>'},
    {t:'4. Protonate N',b:'<p><b>Arrow 1:</b> the N lone pair takes the proton back from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p>Water carried the proton from O over to N. A neutral amine (R<sub>2</sub>NH) is a fine leaving group; R<sub>2</sub>N<sup>−</sup> is not.</p>'},
    {t:'5. The amine leaves',b:'<p><b>Arrow 1:</b> the O lone pair pushes in to make C=O. <b>Arrow 2:</b> the C–N bond breaks and <b>pyrrolidine</b> leaves.</p>'},
    {t:'6. Deprotonate',b:'<p><b>Arrow 1:</b> water takes the H off the protonated C=O. <b>Arrow 2:</b> the O–H electrons stay on O.</p>'},
    {t:'Product',b:'<p><b>2-Allylcyclohexanone</b>: the allyl group is on the α-carbon. Pyrrolidine comes back (in the acid it is protonated), and the HBr ends up as H<sub>3</sub>O<sup>+</sup> Br<sup>−</sup>.</p><p class="note">Same result as an enolate alkylation, but under mild conditions, with no strong base and no polyalkylation. A Michael acceptor works in step 1 too.</p><p class="note">C2 is a new stereocenter; both enantiomers form. One is drawn.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.7,ts:true,label:'TS ‡'},{t:2,E:.05,label:'iminium',small:true},{t:2.5,E:.35,ts:true},{t:3,E:.15},{t:3.5,E:.25,ts:true},{t:4,E:-.05},{t:4.5,E:.08,ts:true},{t:5,E:0},{t:5.5,E:.4,ts:true},{t:6,E:-.1},{t:6.5,E:0,ts:true},{t:7,E:-.35,label:'products',below:true}],
    note:'',foot:'Step 1 (S<sub>N</sub>2) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:N>atom:Ce':'Nitrogen doesn’t attack the allyl bromide directly here. It pushes into the C=C, and the α-carbon attacks.',
       'bond:C1-C6>atom:Br':'Attack the carbon, not the bromine; Br is the leaving group.',
       'bond:Br-Ce>atom:Ce':'The C–Br electrons leave with bromine.'},
    2:{'lp:Ow>atom:N':'Water attacks the iminium carbon, not N⁺ (N has no room for another bond).',
       'bond:C1-N>atom:C1':'The C=N π electrons go onto nitrogen.'},
    3:{'lp:Ow2>atom:Ow':'The water takes a proton, not the oxygen.',
       'bond:Hw1-Ow>atom:Hw1':'The O–H electrons stay on oxygen; only the proton moves.'},
    4:{'lp:Ow>atom:Hw1':'Protonating the OH again would make water leave and undo step 2. Protonate N so the amine can leave.',
       'bond:Hw1-Ow2>atom:Hw1':'The H–O electrons stay on water.'},
    5:{'lp:N>*':'N⁺ has no lone pair. Push from the oxygen lone pair; the amine is what leaves.',
       'bond:C1-Ow>*':'Keep the C–O bond: the amine is what leaves.',
       'bond:C1-N>atom:C1':'The C–N electrons leave with nitrogen.'},
    6:{'lp:Ow2>atom:C1':'Water adding to the C=O⁺ carbon makes a hydrate. To finish, take the proton off O.',
       'bond:Hw2-Ow>atom:Hw2':'The O–H electrons stay on oxygen.'}}}
};
})();
