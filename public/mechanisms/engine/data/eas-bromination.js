/* Electrophilic aromatic substitution: bromination of benzene, Br2 + FeBr3 -> bromobenzene + HBr
   Chemistry notes
   - Step 0 (activation): a Br lone pair of Br2 bonds to the Lewis acid FeBr3. The Br–Br bond is polarized:
     the outer Br is now a much stronger electrophile (Br+ equivalent).
   - Step 1 (slow, rate-determining): the ring's π electrons attack that Br; the Br–Br bond breaks and FeBr4− forms.
     The ring loses aromaticity: arenium ion (σ complex) with an sp3 carbon carrying Br and H.
   - Resonance: the + charge is shared by the carbons ortho and para to the sp3 carbon (three forms, shown with arrows).
   - Step 2 (fast): FeBr4− (a Br lone pair) takes the H; the C–H electrons restore the π system. HBr + FeBr3 (catalyst back).
   - Kekulé drawing, flat ring in the page (pitch 0), ring double bonds drawn inside the ring. On the sp3 carbon
     the Br is on a wedge and the H on a dash, splayed like the SN1 ring page. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, BL=1.25;
function n(v){return G.norm(v);}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
function out(c){return n([c[0],c[1],0]);}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(out(C['C'+j]),.62));
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
var HxP=G.add(C.C1,[HL,0,0]), BaS=G.add(C.C1,G.sc(FR,BL)), HxS=G.add(C.C1,G.sc(BK,HL));
/* FeBr3 (trigonal) or FeBr4- (tetrahedral): fe(FePos, list of [atom, position] already placed, ...) */
function tri(Fe){return {Fe:Fe,Bf1:G.add(Fe,[BL,0,0]),Bf2:G.add(Fe,G.sc([-0.5,0.866,0],BL)),Bf3:G.add(Fe,G.sc([-0.5,-0.866,0],BL))};}
function tet(Fe,firstId,firstPos,others){var hs=null,bs=-1e9;
  for(var ph=0;ph<6.28;ph+=0.03){var q=G.tetra(firstPos,Fe,BL,ph),pts=q.concat([firstPos]),m=1e9;
    for(var a=0;a<pts.length;a++)for(var b=a+1;b<pts.length;b++)m=Math.min(m,Math.hypot(pts[a][0]-pts[b][0],pts[a][1]-pts[b][1]));
    m+=0.15*Math.min(q[0][1],q[1][1],q[2][1]); if(m>bs){bs=m;hs=q;}}
  var r={Fe:Fe};r[firstId]=firstPos;others.forEach(function(id,k){r[id]=hs[k];});return r;}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var u=[1,0,0];
/* s0, s1: Br2 to the right of the ring, FeBr3 beyond it */
var Ba0=[2.35,0.95,0], Bb0=G.add(Ba0,G.sc(u,BL));
var S0=st({Hx:HxP,Ba:Ba0,Bb:Bb0},tri(G.add(Bb0,[1.85,0,0])));
var S1=st({Hx:HxP,Ba:Ba0,Bb:Bb0},tri(G.add(Bb0,[1.6,0,0])));
/* s2: Br–Br–FeBr3 complex; s3: it reaches the ring, outer Br in front of C1 */
var uF=n([0.8,0.1,-0.6]), Fe2=G.add(Bb0,G.sc(uF,BL)), S2=st({Hx:HxP,Ba:Ba0,Bb:Bb0},tet(Fe2,'Bb',Bb0,['Bf1','Bf2','Bf3'],0.5));
var Ba3=G.add(C.C1,G.sc(FR,1.95)), Bb3=G.add(Ba3,G.sc(u,BL)), Fe3=G.add(Bb3,G.sc(uF,BL));
var S3=st({Hx:HxP,Ba:Ba3},tet(Fe3,'Bb',Bb3,['Bf1','Bf2','Bf3'],0.5));
/* s4-s6: arenium ion; FeBr4- parked lower right, then one of its Br's lines up with the C–H */
var dH=n([0.95,-0.25,-0.2]);
function fe4(Bf1){var Fe=G.add(Bf1,G.sc(dH,BL));return tet(Fe,'Bf1',Bf1,['Bb','Bf2','Bf3']);}
var park=fe4(G.add(HxS,G.sc(dH,2.2))), near=fe4(G.add(HxS,G.sc(dH,1.45)));
var S4=st({Hx:HxS,Ba:BaS},park), S5=S4, S6=st({Hx:HxS,Ba:BaS},near);
/* s7: bromobenzene; H–Br leaves, FeBr3 is trigonal again */
var Hx7=[2.1,-1.3,0], Bf17=G.add(Hx7,[BL,0,0]), Fe7=[5.0,-0.25,0];
var S7=st({Hx:Hx7,Ba:G.add(C.C1,[BL,0,0]),Bf1:Bf17},(function(){var t=tri(Fe7);return {Fe:Fe7,Bb:t.Bf1,Bf2:t.Bf2,Bf3:t.Bf3};})());

var atoms={Hx:{el:'H'},Ba:{el:'Br'},Bb:{el:'Br'},Fe:{el:'Fe'},Bf1:{el:'Br'},Bf2:{el:'Br'},Bf3:{el:'Br'}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders [12,23,34,45,56,61]; o: {CBr, BrBr, BbFe, Bf1Fe, CH, HBr} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
         ['C1','Hx',o.CH,{stereo:1}],['C1','Ba',o.CBr,{stereo:1}],['Ba','Bb',o.BrBr],['Bb','Fe',o.BbFe],['Bf1','Fe',o.Bf1Fe],['Bf2','Fe',1],['Bf3','Fe',1],['Bf1','Hx',o.HBr]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K1=[2,1,2,1,2,1], A1=[1,1,2,1,2,1], A2=[1,2,1,1,2,1], A3=[1,2,1,2,1,1], K2=[1,2,1,2,1,2];
var ST0={CBr:0,BrBr:1,BbFe:0,Bf1Fe:1,CH:1,HBr:0}, ST2={CBr:0,BrBr:1,BbFe:1,Bf1Fe:1,CH:1,HBr:0}, ST4={CBr:1,BrBr:0,BbFe:1,Bf1Fe:1,CH:1,HBr:0}, ST7={CBr:1,BrBr:0,BbFe:1,Bf1Fe:0,CH:0,HBr:1};
var LP0={Ba:3,Bb:3,Bf1:3,Bf2:3,Bf3:3}, LP2={Ba:3,Bb:2,Bf1:3,Bf2:3,Bf3:3};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var nBz={text:'benzene',x:150};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Electrophilic aromatic substitution: bromination',
    equation:'benzene + Br<sub>2</sub> &nbsp;<span class="cond">—FeBr<sub>3</sub>→</span>&nbsp; bromobenzene + HBr',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>EAS bromination mechanism</b>',aria:'Animated mechanism of electrophilic aromatic bromination of benzene with bromine and iron tribromide through the arenium ion'},
  view:{width:800,height:430,S:85,cx:160,cy:210,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K1,ST0),lp:LP0,names:[nBz,{text:chem('Br_2'),x:400},{text:chem('FeBr_3'),x:600}]},
    {pos:S1,bonds:bonds(K1,ST0),lp:LP0,glow:['Bb','Fe'],names:[nBz,{text:chem('Br_2 + FeBr_3'),x:480}],
     arrows:[{from:'lp:Bb',to:'atom:Fe',bend:1,h:.5,title:'A Br lone pair bonds to the iron of FeBr₃',ok:'Right: Br₂ is the Lewis base and FeBr₃ the Lewis acid.'}]},
    {pos:S2,bonds:bonds(K1,ST2),lp:LP2,charges:[['Bb','+'],['Fe','-']],polarity:[['Ba','+']],glow:['Ba'],names:[nBz,{text:'activated bromine',x:480}]},
    {pos:S3,bonds:bonds(K1,ST2),lp:LP2,charges:[['Bb','+'],['Fe','-']],polarity:[['Ba','+']],glow:['Ba'],names:[{text:chem('benzene + activated Br_2'),x:300}],
     arrows:[{from:'bond:C1-C2',to:'atom:Ba',bend:1,h:.55,title:'Arrow 1: a ring π bond attacks the outer bromine',ok:'Arrow 1 is right: the π electrons bond to the outer, electron-poor Br.'},
             {from:'bond:Ba-Bb',to:'atom:Bb',bend:1,h:.6,title:'Arrow 2: the Br–Br electrons go to the bromine on iron',ok:'Arrow 2 is right: the Br–Br bond breaks and FeBr₄⁻ forms.'}]},
    {pos:S4,bonds:bonds(A1,ST4),lp:LP0,charges:[['C2','+',120],['Fe','-']],glow:['C2'],names:[{text:'arenium ion (σ complex)',x:160},{text:chem('FeBr_4^−'),x:520}],
     arrows:[{from:'bond:C3-C4',to:'bond:C2-C3',bend:1,h:.6,title:'Resonance: the next π bond shifts toward the positive carbon',ok:'Right: the C3=C4 π electrons move over to C2–C3, and the + moves to C4.'}]},
    {pos:S5,bonds:bonds(A2,ST4),lp:LP0,charges:[['C4','+',180],['Fe','-']],glow:['C4'],names:[{text:'arenium ion: + para',x:160},{text:chem('FeBr_4^−'),x:520}],
     arrows:[{from:'bond:C5-C6',to:'bond:C4-C5',bend:1,h:.6,title:'Resonance: the last π bond shifts toward the positive carbon',ok:'Right: the C5=C6 π electrons move to C4–C5, and the + moves to C6.'}]},
    {pos:S6,bonds:bonds(A3,ST4),lp:LP0,charges:[['C6','+',240],['Fe','-']],glow:['Hx'],names:[{text:'arenium ion: + ortho',x:160},{text:chem('FeBr_4^−'),x:520}],
     arrows:[{from:'lp:Bf1',to:'atom:Hx',bend:-1,h:.5,title:'Arrow 1: FeBr₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: a Br lone pair of FeBr₄⁻ takes the proton.'},
             {from:'bond:C1-Hx',to:'bond:C1-C6',bend:-1,h:.6,title:'Arrow 2: the C–H electrons form the last π bond',ok:'Arrow 2 is right: the C–H electrons make the C1=C6 π bond and the ring is aromatic again.'}]},
    {pos:S7,bonds:bonds(K2,ST7),lp:LP0,glow:['Ba'],names:[{text:'bromobenzene',x:160},{text:chem('HBr + FeBr_3'),x:520}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Benzene</b> is aromatic and only a weak nucleophile. Br<sub>2</sub> alone is not electrophilic enough to react with it.</p><p><b>FeBr<sub>3</sub></b> is a Lewis acid catalyst (AlBr<sub>3</sub> works too).</p>'},
    {t:'Activate Br₂',b:'<p>A Br lone pair bonds to the iron. The Lewis acid pulls electron density out of the Br–Br bond.</p>'},
    {t:'Activated bromine',b:'<p>Now the <b>outer</b> bromine is very electron-poor (δ+): it behaves like Br<sup>+</sup>, a strong electrophile.</p>'},
    {t:'Step 1: the ring attacks (slow)',b:'<p><b>Arrow 1:</b> a ring π bond attacks the outer Br. <b>Arrow 2:</b> the Br–Br bond breaks and FeBr<sub>4</sub><sup>−</sup> forms.</p><p>This is the <b>slow</b> step: the ring gives up its aromaticity.</p>'},
    {t:'Arenium ion',b:'<p>The <b>arenium ion</b> (σ complex): C1 is sp<sup>3</sup>, holding Br and H, and the ring carries a + charge.</p><p>The + is spread by <b>resonance</b>. Moving the next π bond puts it on the carbon <b>para</b> to C1.</p>'},
    {t:'Resonance: + para',b:'<p>Second drawing: + on C4 (para). Moving the last π bond puts it on C6 (<b>ortho</b>).</p><p class="note">The + is only ever <b>ortho or para</b> to the new group, never meta. That is the key to directing effects.</p>'},
    {t:'Step 2: lose H⁺ (fast)',b:'<p>Third drawing: + on C6. <b>Arrow 1:</b> FeBr<sub>4</sub><sup>−</sup> takes the H on C1. <b>Arrow 2:</b> the C–H electrons form the C1=C6 π bond.</p><p>This step is <b>fast</b>: it gives back the aromatic ring.</p>'},
    {t:'Product',b:'<p><b>Bromobenzene</b>: Br has <b>replaced</b> an H, and the ring is aromatic again. That is substitution, not addition.</p><p>FeBr<sub>3</sub> is regenerated (a catalyst), and HBr is the by-product.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:-.1},{t:3,E:-.1},{t:3.5,E:1.0,ts:true,label:'TS ‡'},{t:4,E:.62,label:'arenium',small:true},{t:6,E:.62},{t:6.5,E:.72,ts:true},{t:7,E:-.3,label:'product',below:true}],
    note:'',foot:'Losing aromaticity (step 1) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Ba>atom:Fe':'Either Br can bond to iron; here use the Br next to FeBr₃.',
       'bond:C1-C2>*':'First activate Br₂: alone it is too weak an electrophile for benzene.',
       'lp:Bf1>*':'FeBr₃ is the electron acceptor here, not the donor.','lp:Bf2>*':'FeBr₃ is the electron acceptor here, not the donor.','lp:Bf3>*':'FeBr₃ is the electron acceptor here, not the donor.'},
    3:{'bond:C1-C2>atom:Bb':'Attack the outer Br, the one that isn’t bonded to iron.',
       'lp:Ba>atom:C1':'The ring is the nucleophile: start at a π bond, not at bromine.',
       'bond:Ba-Bb>atom:Ba':'The Br–Br electrons go to the Br on iron, the one with the + charge.',
       'bond:C1-Hx>*':'Not yet: the H comes off in the last step.'},
    4:{'bond:C5-C6>bond:C1-C6':'Use the π bond next to the positive carbon (C3=C4), and move it toward C2.',
       'bond:C3-C4>atom:C2':'Aim at the C2–C3 bond: that is where the new π bond forms.'},
    5:{'bond:C2-C3>*':'Use the π bond next to the positive carbon (C5=C6).',
       'bond:C5-C6>atom:C4':'Aim at the C4–C5 bond: that is where the new π bond forms.'},
    6:{'lp:Ba>atom:Hx':'The Br on the ring stays. A base from outside (FeBr₄⁻) takes the H.',
       'lp:Bf1>atom:C1':'FeBr₄⁻ takes the H, not the carbon.',
       'bond:Ba-C1>*':'Keep the new C–Br bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Bf1':'The C–H electrons stay in the ring and make the C1=C6 π bond.'}}}
};
})();
