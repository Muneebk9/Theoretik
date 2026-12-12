/* Friedel–Crafts acylation: benzene + CH3COCl, AlCl3 -> acetophenone (+ HCl)
   Chemistry notes
   - Activation: a Cl lone pair of acetyl chloride bonds to the Lewis acid AlCl3.
   - The C–Cl bond breaks (Cl leaves as AlCl4−) while an O lone pair forms a third C–O bond:
     the acylium ion, CH3–C≡O+, linear, resonance-stabilized, so it does NOT rearrange (unlike alkylation).
   - Step 1 (slow): a ring π bond attacks the acylium carbon; one C≡O π bond moves onto O -> arenium ion with a ketone.
   - Step 2 (fast): AlCl4− takes the H; the C–H electrons restore the aromatic ring. HCl + AlCl3.
   - In the lab the ketone product holds on to AlCl3, so a full equivalent is used and water is added at the end (text only).
   - The arenium ion's resonance is animated on the bromination page; here it is described in the text.
   - Flat Kekulé ring in the page (pitch 0), ring double bonds inside; on the sp3 carbon the acyl group is on a wedge
     and the H on a dash. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, CL=1.2;
function n(v){return G.norm(v);}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
function out(c){return n([c[0],c[1],0]);}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(out(C['C'+j]),.62));
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
var HxP=G.add(C.C1,[HL,0,0]), HxS=G.add(C.C1,G.sc(BK,HL));
function tri(Al){return {Al:Al,Cl1:G.add(Al,[CL,0,0]),Cl2:G.add(Al,G.sc([-0.5,0.866,0],CL)),Cl3:G.add(Al,G.sc([-0.5,-0.866,0],CL))};}
function tet(Al,firstId,firstPos,others){var hs=null,bs=-1e9;
  for(var ph=0;ph<6.28;ph+=0.03){var q=G.tetra(firstPos,Al,CL,ph),pts=q.concat([firstPos]),m=1e9;
    for(var a=0;a<pts.length;a++)for(var b=a+1;b<pts.length;b++)m=Math.min(m,d2(pts[a],pts[b]));
    m+=0.15*Math.min(q[0][1],q[1][1],q[2][1]);if(m>bs){bs=m;hs=q;}}
  var r={Al:Al};r[firstId]=firstPos;others.forEach(function(id,k){r[id]=hs[k];});return r;}
function methyl(Ca,Cm){var r={Cm:Cm};G.tetra(Ca,Cm,.62,0.5).forEach(function(q,k){r['m'+k]=q;});return r;}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
/* acetyl chloride: Cl to the right (toward AlCl3), O up-left, CH3 down-left */
var Ca0=[2.9,0.35,0], O0=G.add(Ca0,[-0.5,0.866,0]), Cla0=G.add(Ca0,[CL,0,0]), Cm0=G.add(Ca0,[-0.5,-0.866,0]);
var ACL=Object.assign({Ca:Ca0,O:O0,Cla:Cla0},methyl(Ca0,Cm0));
var uA=n([0.8,0.1,-0.6]);
var S0=st({Hx:HxP},ACL,tri(G.add(Cla0,[1.85,0,0])));
var S1=st({Hx:HxP},ACL,tri(G.add(Cla0,[1.55,0,0])));
var S2=st({Hx:HxP},ACL,tet(G.add(Cla0,G.sc(uA,CL)),'Cla',Cla0,['Cl1','Cl2','Cl3']));
/* acylium ion: linear, vertical (O up); AlCl4- moves off to the right */
function acylium(Ca){return Object.assign({Ca:Ca,O:G.add(Ca,[0,0.95,0])},methyl(Ca,G.add(Ca,[0,-1,0])));}
var Al3=[5.2,0.0,0], S3=st({Hx:HxP},acylium([2.85,0.1,0]),tet(Al3,'Cla',G.add(Al3,G.sc(n([-0.8,0.1,0.6]),CL)),['Cl1','Cl2','Cl3']));
var Ca4=G.add(C.C1,G.sc(FR,2.1)), S4=st({Hx:HxP},acylium(Ca4),tet(Al3,'Cla',G.add(Al3,G.sc(n([-0.8,0.1,0.6]),CL)),['Cl1','Cl2','Cl3']));
/* arenium ion: acyl group on the wedge, H on the dash; AlCl4- lines one Cl up with the H */
var Ca5=G.add(C.C1,G.sc(FR,1.0)), O5=G.add(Ca5,n([0.25,0.95,0.15])), Cm5=G.add(Ca5,n([0.95,-0.25,0.15]));
var dH=n([0.85,-0.25,-0.45]), Cl15=G.add(HxS,G.sc(dH,1.4)), Al5=G.add(Cl15,G.sc(dH,CL));
var S5=st({Hx:HxS,Ca:Ca5,O:O5},methyl(Ca5,Cm5),tet(Al5,'Cl1',Cl15,['Cla','Cl2','Cl3']));
/* product: acetophenone, HCl, AlCl3 */
var Ca6=[2,0,0], O6=G.add(Ca6,[0.5,0.866,0]), Cm6=G.add(Ca6,[0.5,-0.866,0]);
var Hx6=[2.95,-1.7,0], Cl16=G.add(Hx6,[CL,0,0]), Al6=[5.3,0.35,0];
var S6=st({Hx:Hx6,Ca:Ca6,O:O6,Cl1:Cl16},methyl(Ca6,Cm6),(function(){var t=tri(Al6);return {Al:Al6,Cla:t.Cl1,Cl2:t.Cl2,Cl3:t.Cl3};})());

var atoms={Hx:{el:'H'},Ca:{el:'C',label:''},O:{el:'O'},Cm:{el:'C',label:''},Cla:{el:'Cl'},Al:{el:'Al'},Cl1:{el:'Cl'},Cl2:{el:'Cl'},Cl3:{el:'Cl'},
  m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders [12,23,34,45,56,61]; o: {CaCl, CaO, ClAl, C1Ca, CH, HCl, Cl1Al} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
         ['C1','Hx',o.CH,{stereo:1}],['C1','Ca',o.C1Ca,{stereo:1}],['Ca','O',o.CaO],['Ca','Cm',1],['Ca','Cla',o.CaCl],['Al','Cla',o.ClAl],
         ['Al','Cl1',o.Cl1Al],['Al','Cl2',1],['Al','Cl3',1],['Cl1','Hx',o.HCl],['Cm','m0',1],['Cm','m1',1],['Cm','m2',1]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K1=[2,1,2,1,2,1], A1=[1,1,2,1,2,1];
var B0={CaCl:1,CaO:2,ClAl:0,C1Ca:0,CH:1,HCl:0,Cl1Al:1}, B2=Object.assign({},B0,{ClAl:1}), B3=Object.assign({},B2,{CaCl:0,CaO:3}),
    B5=Object.assign({},B3,{CaO:2,C1Ca:1}), B6=Object.assign({},B5,{CH:0,HCl:1,Cl1Al:0});
var LP0={O:2,Cla:3,Cl1:3,Cl2:3,Cl3:3}, LP2={O:2,Cla:2,Cl1:3,Cl2:3,Cl3:3}, LP3={O:1,Cla:3,Cl1:3,Cl2:3,Cl3:3};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var nBz={text:'benzene',x:130};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Friedel–Crafts acylation',
    equation:'benzene + CH<sub>3</sub>COCl &nbsp;<span class="cond">—AlCl<sub>3</sub>→</span>&nbsp; acetophenone + HCl',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>Friedel–Crafts acylation mechanism</b>',aria:'Animated mechanism of Friedel-Crafts acylation of benzene with acetyl chloride and aluminum chloride through the acylium ion'},
  view:{width:800,height:430,S:80,cx:130,cy:205,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K1,B0),lp:LP0,names:[nBz,{text:'acetyl chloride',x:360},{text:chem('AlCl_3'),x:620}]},
    {pos:S1,bonds:bonds(K1,B0),lp:LP0,glow:['Cla','Al'],names:[nBz,{text:chem('acetyl chloride + AlCl_3'),x:470}],
     arrows:[{from:'lp:Cla',to:'atom:Al',bend:1,h:.5,title:'A Cl lone pair bonds to the aluminum of AlCl₃',ok:'Right: the acyl chloride’s Cl is the Lewis base, AlCl₃ the Lewis acid.'}]},
    {pos:S2,bonds:bonds(K1,B2),lp:LP2,charges:[['Cla','+'],['Al','-']],glow:['Ca'],names:[nBz,{text:'complex',x:470}],
     arrows:[{from:'bond:Ca-Cla',to:'atom:Cla',bend:-1,h:.55,title:'Arrow 1: the C–Cl bond breaks; Cl leaves on the aluminum',ok:'Arrow 1 is right: the C–Cl electrons go to Cl, which leaves as AlCl₄⁻.'},
             {from:'lp:O',to:'bond:Ca-O',bend:1,h:.7,title:'Arrow 2: an O lone pair makes a third C–O bond',ok:'Arrow 2 is right: the O lone pair moves in, giving C≡O⁺.'}]},
    {pos:S3,bonds:bonds(K1,B3),lp:LP3,charges:[['O','+'],['Al','-']],glow:['Ca','O'],names:[nBz,{text:'acylium ion',x:360},{text:chem('AlCl_4^−'),x:630}]},
    {pos:S4,bonds:bonds(K1,B3),lp:LP3,charges:[['O','+'],['Al','-']],glow:['Ca'],names:[{text:'benzene + acylium ion',x:230},{text:chem('AlCl_4^−'),x:630}],
     arrows:[{from:'bond:C1-C2',to:'atom:Ca',bend:1,h:.5,title:'Arrow 1: a ring π bond attacks the acylium carbon',ok:'Arrow 1 is right: the π electrons bond to the electron-poor acylium carbon.'},
             {from:'bond:Ca-O',to:'atom:O',bend:-1,h:.6,title:'Arrow 2: one C≡O π bond moves onto oxygen',ok:'Arrow 2 is right: one π bond goes back to O, which becomes neutral.'}]},
    {pos:S5,bonds:bonds(A1,B5),lp:LP0,charges:[['C2','+',120],['Al','-']],glow:['Hx'],names:[{text:'arenium ion',x:130},{text:chem('AlCl_4^−'),x:560}],
     arrows:[{from:'lp:Cl1',to:'atom:Hx',bend:-1,h:.5,title:'Arrow 1: AlCl₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: a Cl lone pair of AlCl₄⁻ takes the proton.'},
             {from:'bond:C1-Hx',to:'bond:C1-C2',bend:1,h:.6,title:'Arrow 2: the C–H electrons re-form the π bond',ok:'Arrow 2 is right: the C–H electrons make the C1=C2 π bond and the ring is aromatic again.'}]},
    {pos:S6,bonds:bonds(K1,B6),lp:LP0,glow:['Ca','O'],names:[{text:'acetophenone',x:160},{text:'HCl',x:400},{text:chem('AlCl_3'),x:620}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Benzene</b>, <b>acetyl chloride</b> (an acid chloride) and <b>AlCl<sub>3</sub></b>, a Lewis acid.</p><p>The goal is a strong electrophile: the <b>acylium ion</b>.</p>'},
    {t:'Activate the acid chloride',b:'<p>A Cl lone pair bonds to aluminum. Now Cl is attached to AlCl<sub>3</sub> and is a much better leaving group.</p>'},
    {t:'Make the acylium ion',b:'<p><b>Arrow 1:</b> the C–Cl bond breaks and Cl leaves as AlCl<sub>4</sub><sup>−</sup>. <b>Arrow 2:</b> an O lone pair moves in and makes a third C–O bond.</p>'},
    {t:'Acylium ion',b:'<p><b>CH<sub>3</sub>–C≡O<sup>+</sup></b>: linear, with every atom keeping an octet. Its other resonance form puts the + on carbon, which is where the ring attacks.</p><p>Because it is so well stabilized, the acylium ion <b>doesn’t rearrange</b> (alkylation’s carbocations can).</p>'},
    {t:'Step 1: the ring attacks (slow)',b:'<p><b>Arrow 1:</b> a ring π bond attacks the acylium carbon. <b>Arrow 2:</b> one C≡O π bond moves onto oxygen.</p><p>The ring loses its aromaticity: this is the <b>slow</b> step, just like in bromination.</p>'},
    {t:'Step 2: lose H⁺ (fast)',b:'<p>The arenium ion’s + is shared by the carbons <b>ortho and para</b> to the new group (see the bromination player for the three forms).</p><p><b>Arrow 1:</b> AlCl<sub>4</sub><sup>−</sup> takes the H. <b>Arrow 2:</b> the C–H electrons re-form the π bond and the ring is aromatic again.</p>'},
    {t:'Product',b:'<p><b>Acetophenone</b>, an aryl ketone, plus HCl. AlCl<sub>3</sub> comes back.</p><p>The C=O makes the ring <b>less</b> reactive, so a second acylation doesn’t happen (alkylation can over-alkylate).</p><p class="note">In practice the ketone holds on to AlCl<sub>3</sub>, so a full equivalent is used and water is added at the end. To get an alkyl chain without rearrangement: acylate, then reduce the C=O (Clemmensen).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:-.1},{t:2.5,E:.35,ts:true},{t:3,E:.25,label:'acylium',small:true},{t:4,E:.25},{t:4.5,E:1.0,ts:true,label:'TS ‡'},{t:5,E:.6,label:'arenium',small:true},{t:5.5,E:.7,ts:true},{t:6,E:-.3,label:'product',below:true}],
    note:'',foot:'The ring attacking (step 1) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:O>atom:Al':'Here the Cl bonds to aluminum, so that Cl can leave.',
       'bond:C1-C2>*':'First make the electrophile: an acid chloride alone is too weak for benzene.',
       'lp:Cl1>*':'AlCl₃ is the electron acceptor here, not the donor.','lp:Cl2>*':'AlCl₃ is the electron acceptor here, not the donor.','lp:Cl3>*':'AlCl₃ is the electron acceptor here, not the donor.'},
    2:{'bond:Ca-Cla>atom:Ca':'The C–Cl electrons leave with chlorine.',
       'lp:O>atom:Ca':'Aim at the C–O bond: the lone pair becomes a third C–O bond.',
       'bond:Ca-O>*':'The C=O stays and gets stronger: push the O lone pair in.'},
    4:{'bond:C1-C2>atom:O':'The ring bonds to the acylium carbon, not to oxygen.',
       'lp:O>atom:Ca':'The ring is the nucleophile: start at a π bond.',
       'bond:Ca-O>atom:Ca':'One C≡O π bond moves onto oxygen.'},
    5:{'lp:O>atom:Hx':'A base from outside (AlCl₄⁻) takes the H, not the ketone oxygen.',
       'lp:Cl1>atom:C1':'AlCl₄⁻ takes the H, not the carbon.',
       'bond:C1-Ca>*':'Keep the new C–C bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Cl1':'The C–H electrons stay in the ring and make the C1=C2 π bond.'}}}
};
})();
