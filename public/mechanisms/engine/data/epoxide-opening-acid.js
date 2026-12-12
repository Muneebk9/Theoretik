/* Epoxide opening under acid: 2-ethyl-2-methyloxirane + CH3OH, H2SO4 -> 2-methoxy-2-methylbutan-1-ol
   Chemistry notes
   - Step 1: the acid (in methanol it is CH3OH2+) protonates the epoxide O. Both C–O bonds weaken; the MORE substituted
     carbon carries more of the δ+ (it can hold positive charge, like a 3° carbocation), and that C–O bond is longer.
   - Step 2: a weak nucleophile (methanol) attacks that more substituted carbon from the back, opposite the C–O bond,
     and the ring opens. No free carbocation forms, so the attack is still backside: that carbon is INVERTED.
     (Inversion here: the O moves to the opposite side while the CH3 stays on the wedge and the ethyl on the dash.)
   - Step 3: another methanol removes the extra H from the new O+, regenerating CH3OH2+ (the acid is a catalyst).
   - Flat ring in the page (pitch 0). On the stereocenter the CH3 (wedge) and ethyl (dash) are splayed so both stay
     readable, like the SN1 ring page. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.8;
function n(v){return G.norm(v);}
var C2=[0,0,0], C1=[1,0,0], Oe0=[0.5,-0.87,0], CEN=[0.5,-0.29,0];
/* C2 groups: CH3 on a wedge (left), ethyl on a dash (down-left); after the backside attack the same faces, new O up-left */
var Cm0=G.add(C2,n([-0.72,0.1,0.69])), Ce0=G.add(C2,n([-0.38,-0.6,-0.7]));
var CmP=G.add(C2,n([-0.72,-0.15,0.68])), CeP=G.add(C2,n([-0.15,-0.75,-0.65]));
function ethyl(Ce){var Cf=G.add(Ce,n([-0.87,-0.45,0])),r={Ce:Ce,Cf:Cf},e=G.sp3Pair(Ce,C2,Cf);r.he1=G.add(Ce,G.sc(e[0],.62));r.he2=G.add(Ce,G.sc(e[1],.62));
  G.tetra(Ce,Cf,.62,0.3).forEach(function(q,i){r['hf'+i]=q;});return r;}
function methyl(Cm){var r={Cm:Cm};G.tetra(C2,Cm,.62,0.4).forEach(function(q,i){r['hm'+i]=q;});return r;}
/* C1 hydrogens: out of the ring plane (epoxide), then around C1 once it has C2 and O as neighbours */
function c1H(o){var d=n([C1[0]-CEN[0],C1[1]-CEN[1],0]);return {h1a:G.add(C1,G.sc(n(G.add(G.sc(d,.55),[0,0,.83])),.62)),h1b:G.add(C1,G.sc(n(G.add(G.sc(d,.55),[0,0,-.83])),.62))};}
var OeP=G.add(C1,[0.5,-0.87,0]), q1=G.sp3Pair(C1,C2,OeP), C1P={h1a:G.add(C1,G.sc(q1[0],.62)),h1b:G.add(C1,G.sc(q1[1],.62))};
/* the acid, CH3OH2+, to the right of the epoxide O; its proton Hp moves onto the epoxide O */
var u=n([1,-0.3,0]);
function acid(Hp){var Oa=G.add(Hp,G.sc(u,HL)),Ma=G.add(Oa,n([0.5,0.87,0])),r={Oa:Oa,Ma:Ma,Ha2:G.add(Oa,G.sc(n([0.9,-0.45,0]),HL))};
  G.tetra(Oa,Ma,.62,0.4).forEach(function(q,i){r['ma'+i]=q;});return r;}
var Hp1=G.add(Oe0,G.sc(u,1.05)), A0=acid(G.add(Hp1,G.sc(u,0.5))), A1=acid(Hp1);
var Hp2=G.add(Oe0,G.sc(u,HL)), A2=acid(G.add(Hp2,G.sc(u,0.6))); A2.Hp=Hp2; A0.Hp=G.add(Hp1,G.sc(u,0.5)); A1.Hp=Hp1;
var HpP=G.add(OeP,[HL,0,0]);
/* the nucleophile, CH3OH, from the upper left, lined up opposite the C2–O bond */
var dN=n([-0.5,0.87,0]);
function nuc(Ob){var Mb=G.add(Ob,n([0.95,0.3,0])),r={Ob:Ob,Mb:Mb,Hb:G.add(Ob,G.sc(n([-0.9,0.35,0]),HL))};G.tetra(Ob,Mb,.62,0.4).forEach(function(q,i){r['mb'+i]=q;});return r;}
var N0=nuc(G.add(C2,G.sc(dN,2.05))), N3=nuc(G.add(C2,G.sc(dN,1.75))), NP=nuc(G.add(C2,dN));
/* the base, another CH3OH, comes from the left to take Hb */
var dB=n([-1,0.25,0]);
function base(Oc){var Mc=G.add(Oc,n([-0.6,-0.8,0])),r={Oc:Oc,Mc:Mc,Hc:G.add(Oc,G.sc(n([-0.35,0.94,0]),HL))};G.tetra(Oc,Mc,.62,0.4).forEach(function(q,i){r['mc'+i]=q;});return r;}
var B4=base(G.add(NP.Hb,G.sc(dB,1.6))), B5=base(G.add(NP.Hb,G.sc(dB,1.05))), B6=base(G.add(NP.Hb,G.sc(dB,1.35)));
var Hb6=G.add(B6.Oc,G.sc(dB,-HL));
function st(){var p={C1:C1,C2:C2};for(var i=0;i<arguments.length;i++)for(var k in arguments[i])p[k]=arguments[i][k];return p;}
var ring0=Object.assign({Oe:Oe0},methyl(Cm0),ethyl(Ce0),c1H());
var open=Object.assign({Oe:OeP},methyl(CmP),ethyl(CeP),C1P);
var S0=st(ring0,A0,N0,B4);
var S1=st(ring0,A1,N0,B4);
var S2=st(ring0,A2,N0,B4);
var S3=st(ring0,A2,N3,B4);
var S4=st(open,A2,{Hp:HpP},NP,B4);
var S5=st(open,A2,{Hp:HpP},NP,B5);
var S6=st(open,A2,{Hp:HpP},NP,B6,{Hb:Hb6});

var atoms={C1:{el:'C',label:''},C2:{el:'C',label:''},Oe:{el:'O'},Cm:{el:'C',label:''},Ce:{el:'C',label:''},Cf:{el:'C',label:''},
  Hp:{el:'H'},Oa:{el:'O'},Ma:{el:'C',label:'CH3',rv:'H3C'},Ha2:{el:'H'},
  Ob:{el:'O'},Mb:{el:'C',label:'CH3',rv:'H3C'},Hb:{el:'H'},Oc:{el:'O'},Mc:{el:'C',label:'CH3',rv:'H3C'},Hc:{el:'H'}};
['hm0','hm1','hm2','he1','he2','hf0','hf1','hf2','h1a','h1b','ma0','ma1','ma2','mb0','mb1','mb2','mc0','mc1','mc2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {OeH, OaH, C2Oe, C2Ob, ObH, OcH} */
  var b=[['C1','C2',1],['C1','Oe',1,{stereo:1}],['C2','Oe',o.C2Oe,{stereo:1}],['C2','Cm',1,{stereo:1}],['C2','Ce',1,{stereo:1}],['Ce','Cf',1],
         ['Oe','Hp',o.OeH],['Oa','Hp',o.OaH],['Oa','Ma',1],['Oa','Ha2',1],['C2','Ob',o.C2Ob,{stereo:1}],['Ob','Mb',1],['Ob','Hb',o.ObH],['Oc','Hb',o.OcH],['Oc','Mc',1],['Oc','Hc',1],
         ['C1','h1a',1],['C1','h1b',1],['Ce','he1',1],['Ce','he2',1]];
  ['hm0','hm1','hm2'].forEach(function(h){b.push(['Cm',h,1]);});['hf0','hf1','hf2'].forEach(function(h){b.push(['Cf',h,1]);});
  ['ma0','ma1','ma2'].forEach(function(h){b.push(['Ma',h,1]);});['mb0','mb1','mb2'].forEach(function(h){b.push(['Mb',h,1]);});['mc0','mc1','mc2'].forEach(function(h){b.push(['Mc',h,1]);});
  return b;}
var BASE=['Oc','Mc','Hc','mc0','mc1','mc2'], ACID=['Oa','Ma','Ha2','ma0','ma1','ma2'];
var nEp={text:'2-ethyl-2-methyloxirane',x:330};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 13',title:'Opening an epoxide under acid',
    equation:'2-ethyl-2-methyloxirane &nbsp;<span class="cond">—CH<sub>3</sub>OH, H<sub>2</sub>SO<sub>4</sub>→</span>&nbsp; 2-methoxy-2-methylbutan-1-ol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 13 Ethers and Epoxides &nbsp;›&nbsp; <b>Acid epoxide opening mechanism</b>',aria:'Animated mechanism of acid-catalyzed epoxide opening by methanol at the more substituted carbon'},
  view:{width:800,height:430,S:85,cx:400,cy:225,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds({OeH:0,OaH:1,C2Oe:1,C2Ob:0,ObH:1,OcH:0}),hide:BASE,lp:{Oe:2,Oa:1,Ob:2},charges:[['Oa','+']],names:[nEp,{text:'acid (CH<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">OH</tspan><tspan font-size="70%" dy="3">2</tspan><tspan font-size="70%" dy="-8">+</tspan><tspan dy="5">)</tspan>',x:640}]},
    {pos:S1,bonds:bonds({OeH:0,OaH:1,C2Oe:1,C2Ob:0,ObH:1,OcH:0}),hide:BASE,lp:{Oe:2,Oa:1,Ob:2},charges:[['Oa','+']],glow:['Hp'],names:[nEp],
     arrows:[{from:'lp:Oe',to:'atom:Hp',bend:1,h:.5,title:'Arrow 1: the epoxide O takes a proton from the acid',ok:'Arrow 1 is right: the epoxide O is the base and takes the acid’s proton.'},
             {from:'bond:Hp-Oa',to:'atom:Oa',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the acid’s oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, leaving neutral methanol.'}]},
    {pos:S2,bonds:bonds({OeH:1,OaH:0,C2Oe:1,C2Ob:0,ObH:1,OcH:0}),hide:BASE,lp:{Oe:1,Oa:2,Ob:2},charges:[['Oe','+']],deltas:[['C2','+']],glow:['C2'],names:[{text:'protonated epoxide',x:330}]},
    {pos:S3,bonds:bonds({OeH:1,OaH:0,C2Oe:1,C2Ob:0,ObH:1,OcH:0}),hide:BASE,lp:{Oe:1,Oa:2,Ob:2},charges:[['Oe','+']],deltas:[['C2','+']],glow:['C2'],names:[{text:'protonated epoxide + CH<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">OH</tspan>',x:330}],
     arrows:[{from:'lp:Ob',to:'atom:C2',bend:1,h:.5,title:'Arrow 1: methanol attacks the more substituted carbon from the back',ok:'Arrow 1 is right: the weak nucleophile goes to the carbon with more δ+, opposite the C–O bond.'},
             {from:'bond:C2-Oe',to:'atom:Oe',bend:1,h:.55,title:'Arrow 2: that C–O bond breaks and the ring opens',ok:'Arrow 2 is right: the C–O electrons go back to the positive O and the ring opens.'}]},
    {pos:S4,bonds:bonds({OeH:1,OaH:0,C2Oe:0,C2Ob:1,ObH:1,OcH:0}),hide:ACID,lp:{Oe:2,Ob:1,Oc:2},charges:[['Ob','+']],glow:['Ob'],names:[{text:'oxonium ion',x:400}]},
    {pos:S5,bonds:bonds({OeH:1,OaH:0,C2Oe:0,C2Ob:1,ObH:1,OcH:0}),hide:ACID,lp:{Oe:2,Ob:1,Oc:2},charges:[['Ob','+']],glow:['Hb'],names:[{text:'oxonium ion + CH<tspan font-size="70%" dy="3">3</tspan><tspan dy="-3">OH</tspan>',x:400}],
     arrows:[{from:'lp:Oc',to:'atom:Hb',bend:-1,h:.5,title:'Arrow 1: another methanol takes the extra H',ok:'Arrow 1 is right: a solvent methanol takes the proton off the positive O.'},
             {from:'bond:Hb-Ob',to:'atom:Ob',bend:-1,h:.55,title:'Arrow 2: the O–H electrons stay on the ether oxygen',ok:'Arrow 2 is right: the O–H electrons go back to the oxygen, which becomes neutral.'}]},
    {pos:S6,bonds:bonds({OeH:1,OaH:0,C2Oe:0,C2Ob:1,ObH:0,OcH:1}),hide:ACID,lp:{Oe:2,Ob:2,Oc:1},charges:[['Oc','+']],names:[{text:'2-methoxy-2-methylbutan-1-ol',x:420},{text:'acid back',x:110}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>2-Ethyl-2-methyloxirane</b>: one epoxide carbon is <b>more substituted</b> (it carries CH<sub>3</sub> and ethyl), the other is a CH<sub>2</sub>.</p><p>In methanol with H<sub>2</sub>SO<sub>4</sub>, the acid is CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>. Methanol itself is only a <b>weak</b> nucleophile.</p>'},
    {t:'Protonate the O',b:'<p><b>Arrow 1:</b> a lone pair on the epoxide O takes the acid’s proton. <b>Arrow 2:</b> the O–H electrons stay on the acid’s oxygen.</p><p>The epoxide O becomes positive: now it is a much better leaving group.</p>'},
    {t:'Protonated epoxide',b:'<p>Both C–O bonds weaken. The <b>more substituted</b> carbon carries more of the δ+, because it can hold positive charge best (like a 3° carbocation). Its C–O bond is the longer, weaker one.</p>'},
    {t:'Attack at the more substituted C',b:'<p><b>Arrow 1:</b> methanol attacks the <b>more substituted</b> carbon from the <b>back</b>, opposite the C–O bond. <b>Arrow 2:</b> that C–O bond breaks and the ring opens.</p><p>No free carbocation forms, so it is still a backside attack: that carbon is <b>inverted</b>.</p>'},
    {t:'Oxonium ion',b:'<p>The new C–O bond sits on the opposite side from where the ring O was, while the CH<sub>3</sub> stays on the wedge and the ethyl on the dash: <b>inversion</b>.</p><p>The old epoxide O is now an OH on the CH<sub>2</sub>.</p>'},
    {t:'Deprotonate',b:'<p><b>Arrow 1:</b> another methanol takes the extra H. <b>Arrow 2:</b> the O–H electrons stay on the ether oxygen.</p><p>This gives back CH<sub>3</sub>OH<sub>2</sub><sup>+</sup>: the acid is a <b>catalyst</b>.</p>'},
    {t:'Product',b:'<p><b>2-Methoxy-2-methylbutan-1-ol</b>: OCH<sub>3</sub> on the <b>more substituted</b> carbon, OH on the CH<sub>2</sub>.</p><p class="note">Compare basic conditions (NaOCH<sub>3</sub>): the strong nucleophile goes to the <b>less hindered</b> CH<sub>2</sub> instead, giving 1-methoxy-2-methylbutan-2-ol. Both routes attack from the back (anti).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.3,ts:true},{t:2,E:.15,label:'H⁺ on O',small:true},{t:3,E:.15},{t:3.5,E:.85,ts:true,label:'TS ‡'},{t:4,E:.25,label:'oxonium',small:true},{t:5,E:.25},{t:5.5,E:.35,ts:true},{t:6,E:-.35,label:'product',below:true}],
    note:'',foot:'Ring opening (step 2) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Ob>*':'First the epoxide O picks up a proton. Methanol attacks after that.',
       'lp:Oe>atom:Oa':'The epoxide O takes the acid’s H, not its oxygen.',
       'bond:Hp-Oa>atom:Hp':'The O–H electrons stay on the acid’s oxygen; only the proton moves.',
       'bond:C2-Oe>*':'Not yet: the ring opens after the O is protonated.','bond:C1-Oe>*':'Not yet: the ring opens after the O is protonated.'},
    3:{'lp:Ob>atom:C1':'Under acid the weak nucleophile goes to the more substituted carbon, the one with more δ+, not the CH₂.',
       'lp:Ob>atom:Oe':'Methanol bonds to a ring carbon, not to the ring oxygen.',
       'bond:C1-Oe>atom:Oe':'Break the C–O bond at the carbon methanol attacks: the more substituted one.',
       'bond:C2-Oe>atom:C2':'The C–O electrons go back to the positive oxygen.',
       'lp:Oe>*':'The ring O doesn’t push electrons here; it is the leaving group.'},
    5:{'lp:Oc>atom:Ob':'Methanol takes the H, not the oxygen.',
       'bond:Hb-Ob>atom:Hb':'The O–H electrons stay on the ether oxygen; only the proton moves.',
       'lp:Oe>atom:Hb':'Use a solvent methanol as the base, the one next to the H.'}}}
};
})();
