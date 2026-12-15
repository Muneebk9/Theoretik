/* Decarboxylation of a β-keto acid: 3-oxobutanoic acid (acetoacetic acid), H3O+, heat -> propanone + CO2
   Chemistry notes (the last step of the Ch 21 acetoacetic ester synthesis; the malonic ester version works the same way)
   - Step 1 (heat): a cyclic, six-membered transition state. The ketone's C=O π electrons take the acid's O–H proton,
     the O–H electrons make the new C=O of CO2, and the C–C bond to the carboxyl carbon becomes the C=C of an ENOL.
     Three arrows at once, no ions. Only acids with a C=O two carbons away (β) can do this.
   - Steps 2-3: the enol tautomerizes to the ketone under the H3O+ already present (same two steps as the keto–enol page):
     the C=C takes H+ at the CH2 end (O lone pair pushes), then water removes the O–H proton.
   - Flat drawing (pitch 0); the new C–H comes from the front (wedge). Same frame as the keto–enol page. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
function n(v){return G.norm(v);}
function d2(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1]);}
var C2=[0,0,0], Cm=[-0.87,-0.5,0], O=[0,1,0], dirH=n([0.87,0.5,0]), Ho0=G.add(O,G.sc(dirH,HL));
var C1e=[0.78,-0.45,0], C1k=[0.87,-0.5,0];
var dP=n([0.55,-0.2,0.8]);
/* the β-keto acid as a flat six-membered ring O=C2–C1–Cx(–Ox–H···O) */
var Cx0=[1.73,0,0], Ox0=[1.73,1,0], Oa0=[2.6,-0.5,0], HoA=G.add(Ox0,G.sc(n([-0.87,0.5,0]),.82));
function methyl(s){G.tetra(C2,Cm,.62,0.5).forEach(function(q,i){s['m'+i]=q;});return s;}
function water(Ow,parent,s){var best=null,bs=-1e9,others=[s.C1,s.C2,s.Cm,s.O,s.Ho,s.Hp,s.Cx,s.Ox,s.Oa].filter(function(x){return x&&x!==parent;});
  for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),m=Math.min(d2(hs[0],hs[1]),d2(hs[0],parent),d2(hs[1],parent),d2(hs[0],Ow)*1.4,d2(hs[1],Ow)*1.4);
    others.forEach(function(q){m=Math.min(m,d2(hs[0],q),d2(hs[1],q));});
    var top=Math.max(hs[0][1],hs[1][1]),bot=Math.min(hs[0][1],hs[1][1]);if(top>2.3)m-=(top-2.3)*3;if(bot<-1.5)m-=(-1.5-bot)*3;
    if(m>bs){bs=m;best=hs;}}
  s.Ow=Ow;s.Hw1=best[0];s.Hw2=best[1];return s;}
function st(o){var s={C2:C2,Cm:Cm,O:O,Ho:Ho0};for(var k in o)s[k]=o[k];return methyl(s);}
function park(s,d){var Hp=G.add(s.C1,G.sc(dP,d));s.Hp=Hp;return water(G.add(Hp,G.sc(dP,.85)),Hp,s);}
/* S0, S1: the acid; C1 is sp3 with its two H's above and below the ring */
function acid(){var q=G.sp3Pair(C1k,C2,Cx0);return st({C1:C1k,Ho:HoA,Cx:Cx0,Ox:Ox0,Oa:Oa0,h1:G.add(C1k,G.sc(q[0],.62)),h2:G.add(C1k,G.sc(q[1],.62))});}
function parkL(s){var Hp=[-1.55,0.75,0.2];s.Hp=Hp;return water(G.add(Hp,G.sc(n([-0.8,0.45,0.1]),.85)),Hp,s);}
var S0=parkL(acid()), S1=parkL(acid());
/* S2, S3: enol + CO2 drifting away up right; then H3O+ comes in front of the CH2 carbon */
var CxG=[3.0,1.05,0], CO2={Cx:CxG,Ox:G.add(CxG,[-0.87,0.5,0]),Oa:G.add(CxG,[0.87,-0.5,0])};
function enol(){var s=st(Object.assign({C1:C1e},CO2));s.h1=G.add(C1e,[0,-.62,0]);s.h2=G.add(C1e,G.sc(n([0.87,0.5,0]),.62));return s;}
var S2=park(enol(),1.9), S3=park(enol(),1.3);
/* S4..S6: protonated ketone, then water takes the O–H proton */
var Hp4=G.add(C1k,G.sc(dP,.75)), q4=G.sp3Pair(C1k,C2,Hp4);
var ket=Object.assign({C1:C1k,Hp:Hp4,h1:G.add(C1k,G.sc(q4[0],.62)),h2:G.add(C1k,G.sc(q4[1],.62))},CO2);
var S4=water(G.add(Hp4,G.sc(n([0.6,-0.2,0.2]),1.6)),Hp4,st(ket));
var Ow5=G.add(Ho0,G.sc(dirH,1.25)), Ow6=G.add(Ho0,G.sc(dirH,0.95));
/* keep CO2 clear of the water that comes in along the O–H */
var CO2b={Cx:[3.1,0.2,0],Ox:[2.23,0.7,0],Oa:[3.97,-0.3,0]};
var S5=water(Ow5,Ho0,st(Object.assign({},ket,CO2b)));
var Ho6=G.add(Ow6,G.sc(dirH,-HL));
var S6=water(Ow6,Ho6,st(Object.assign({},ket,CO2b,{Ho:Ho6})));

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Cm:{el:'C',label:''},O:{el:'O'},Ho:{el:'H'},Hp:{el:'H'},Cx:{el:'C'},Ox:{el:'O'},Oa:{el:'O'},
  Ow:{el:'O'},Hw1:{el:'H'},Hw2:{el:'H'},h1:{el:'H',skel:false},h2:{el:'H',skel:false},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
function bonds(o){ /* o: {CC, CO, OHo, OxHo, OwHo, CCx, CxOx, CHp, OwHp} */
  return [['C1','C2',o.CC],['C2','Cm',1],['C2','O',o.CO],['Ho','O',o.OHo],['Ho','Ox',o.OxHo],['Ho','Ow',o.OwHo],['C1','Cx',o.CCx],['Cx','Ox',o.CxOx],['Cx','Oa',2],
    ['C1','Hp',o.CHp,{stereo:1}],['Hp','Ow',o.OwHp],['Hw1','Ow',1],['Hw2','Ow',1],['C1','h1',1],['C1','h2',1],['Cm','m0',1],['Cm','m1',1],['Cm','m2',1]];}
var B0={CC:1,CO:2,OHo:0,OxHo:1,OwHo:0,CCx:1,CxOx:1,CHp:0,OwHp:1}, B2=Object.assign({},B0,{CC:2,CO:1,OHo:1,OxHo:0,CCx:0,CxOx:2}),
    B4=Object.assign({},B2,{CC:1,CO:2,CHp:1,OwHp:0}), B6=Object.assign({},B4,{OHo:0,OwHo:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var L=260;

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 21',title:'Decarboxylation of a β-keto acid',
    equation:'3-oxobutanoic acid &nbsp;<span class="cond">—H<sub>3</sub>O<sup>+</sup>, heat→</span>&nbsp; propanone + CO<sub>2</sub>',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 21 Alpha-Carbon Chemistry &nbsp;›&nbsp; <b>Decarboxylation mechanism</b>',aria:'Animated mechanism of the decarboxylation of 3-oxobutanoic acid through a six-membered cyclic transition state to an enol and carbon dioxide, then acid-catalyzed tautomerization to propanone'},
  view:{width:800,height:430,S:88,cx:300,cy:235,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:{O:2,Ox:2,Oa:2,Ow:1},charges:[['Ow','+']],names:[{text:'a β-keto acid',x:L},{text:chem('H_3O^+'),x:85}]},
    {pos:S1,bonds:bonds(B0),lp:{O:2,Ox:2,Oa:2,Ow:1},charges:[['Ow','+']],glow:['Ho','C1'],names:[{text:'1. lose CO₂ (heat)',x:L}],
     arrows:[{from:'bond:C2-O',to:'atom:Ho',bend:-1,h:.5,title:'Arrow 1: the ketone C=O π electrons take the acid’s H',ok:'Arrow 1 is right: the ketone oxygen grabs the O–H proton across the ring.'},
             {from:'bond:Ho-Ox',to:'bond:Cx-Ox',bend:-1,h:.5,title:'Arrow 2: the O–H electrons make the new C=O of CO₂',ok:'Arrow 2 is right: that oxygen becomes a C=O of carbon dioxide.'},
             {from:'bond:C1-Cx',to:'bond:C1-C2',bend:-1,h:.55,title:'Arrow 3: the C–C bond to the CO₂H carbon becomes the C=C',ok:'Arrow 3 is right: CO₂ leaves and its old bond becomes the enol C=C.'}]},
    {pos:S2,bonds:bonds(B2),lp:{O:2,Ox:2,Oa:2,Ow:1},charges:[['Ow','+']],glow:['C1','C2'],names:[{text:'enol',x:L},{text:chem('CO_2'),x:560}]},
    {pos:S3,bonds:bonds(B2),lp:{O:2,Ox:2,Oa:2,Ow:1},charges:[['Ow','+']],glow:['Hp'],names:[{text:'2. protonate the CH₂ carbon',x:L}],
     arrows:[{from:'lp:O',to:'bond:C2-O',bend:-1,h:.8,title:'Arrow 1: an O lone pair moves in to make C=O',ok:'Arrow 1 is right: the OH lone pair pushes in.'},
             {from:'bond:C1-C2',to:'atom:Hp',bend:1,h:.5,title:'Arrow 2: the C=C π bond takes the proton at the CH₂ end',ok:'Arrow 2 is right: the π electrons bond to the H at the CH₂ carbon.'},
             {from:'bond:Hp-Ow',to:'atom:Ow',bend:1,h:.55,title:'Arrow 3: the H–O electrons stay on water’s oxygen',ok:'Arrow 3 is right.'}]},
    {pos:S4,bonds:bonds(B4),lp:{O:1,Ox:2,Oa:2,Ow:2},charges:[['O','+']],glow:['O','C2'],names:[{text:'protonated ketone',x:L},{text:chem('H_2O'),x:560}]},
    {pos:S5,bonds:bonds(B4),lp:{O:1,Ox:2,Oa:2,Ow:2},charges:[['O','+']],glow:['Ho'],names:[{text:'3. remove the O–H proton',x:L}],
     arrows:[{from:'lp:Ow',to:'atom:Ho',bend:-1,h:.5,title:'Arrow 1: water takes the H off the positive oxygen',ok:'Arrow 1 is right: water is the base here.'},
             {from:'bond:Ho-O',to:'atom:O',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the carbonyl oxygen',ok:'Arrow 2 is right: the oxygen is neutral again.'}]},
    {pos:S6,bonds:bonds(B6),lp:{O:2,Ox:2,Oa:2,Ow:1},charges:[['Ow','+']],glow:['O'],names:[{text:'propanone',x:L},{text:chem('H_3O^+ (back)'),x:470},{text:chem('CO_2'),x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>3-Oxobutanoic acid</b>, a <b>β-keto acid</b>: its ketone C=O is two carbons from the CO<sub>2</sub>H. This is what the acetoacetic ester synthesis makes after H<sub>3</sub>O<sup>+</sup> hydrolyzes the ester.</p><p>The acid’s O–H already sits next to the ketone oxygen, closing a <b>six-membered ring</b>.</p>'},
    {t:'Step 1: lose CO₂',b:'<p>Three arrows at once, around the ring (heat drives it):</p><p><b>Arrow 1:</b> the ketone C=O π electrons take the acid’s H. <b>Arrow 2:</b> the O–H electrons make a new C=O. <b>Arrow 3:</b> the C–C bond to the CO<sub>2</sub>H carbon becomes a C=C.</p><p class="note">Only <b>β</b>-keto acids (and malonic acids) lose CO<sub>2</sub> this easily: the ring needs a C=O two carbons away.</p>'},
    {t:'Enol + CO₂',b:'<p>Carbon dioxide leaves as a gas, which makes the step irreversible. What’s left is an <b>enol</b>.</p>'},
    {t:'Step 2: protonate C',b:'<p>The acid tautomerizes the enol. <b>Arrow 1:</b> an O lone pair pushes in. <b>Arrow 2:</b> the C=C π bond takes H<sup>+</sup> at the CH<sub>2</sub> end. <b>Arrow 3:</b> the H–O electrons stay on water.</p>'},
    {t:'Protonated ketone',b:'<p>The new C–H (wedge) is in place. Only the extra H on oxygen is left.</p>'},
    {t:'Step 3: remove the O–H proton',b:'<p><b>Arrow 1:</b> water takes the H off the positive oxygen. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p>'},
    {t:'Products',b:'<p><b>Propanone</b> + <b>CO<sub>2</sub></b>, and H<sub>3</sub>O<sup>+</sup> is back.</p><p>Overall, the CO<sub>2</sub>H was replaced by an H. That is why the acetoacetic ester synthesis gives a <b>methyl ketone</b>, and the malonic ester synthesis a <b>carboxylic acid</b>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'β-keto acid',below:true},{t:1,E:0},{t:1.5,E:.85,ts:true,label:'TS ‡'},{t:2,E:.05,label:'enol',small:true},{t:3,E:.05},{t:3.5,E:.6,ts:true},{t:4,E:.3},{t:5,E:.3},{t:5.5,E:.42,ts:true},{t:6,E:-.55,label:'ketone',below:true}],
    note:'',foot:'The cyclic step needs heat; losing CO₂ gas makes it irreversible.'},
  practice:{mistakes:{
    1:{'lp:O>atom:Ho':'Close: in this drawing start from the C=O π bond, so the C=O becomes the enol C=C side.',
       'bond:C1-Cx>atom:Cx':'The C–C electrons stay on the chain and make the C=C; CO₂ leaves without them.',
       'bond:C1-Cx>atom:C1':'Aim at the C1–C2 bond: those electrons become the enol C=C.',
       'bond:Ho-Ox>atom:Ho':'The O–H electrons stay with oxygen and make the new C=O of CO₂.',
       'bond:Cx-Oa>*':'The C=O that’s already there stays. Use the O–H bond.'},
    3:{'lp:O>atom:Hp':'Protonating the O only gives an oxonium ion. The C=C π bond takes the proton, at the CH₂ carbon.',
       'bond:C1-C2>atom:Ow':'The π bond takes the H of H₃O⁺, not its oxygen.',
       'bond:Hp-Ow>atom:Hp':'The H–O electrons stay on water’s oxygen; only the proton moves.'},
    5:{'lp:Ow>atom:O':'Water takes the H, not the oxygen.',
       'bond:Ho-O>atom:Ho':'The O–H electrons stay on the carbonyl oxygen; only the proton moves.',
       'bond:C1-Hp>*':'Keep the new C–H. Remove the H on oxygen.'}}}
};
})();
