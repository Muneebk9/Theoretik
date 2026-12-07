/* SN2: (R)-2-bromobutane + NaCN (DMSO) -> (S)-2-methylbutanenitrile + NaBr
   Chemistry notes: CN- chosen over HO- because HO- on a 2° bromide gives substantial E2.
   Stereocentre substituents (R): CH3 in plane (up), CH2CH3 toward viewer, H away. */
(function(){
var G=TheoretikMechanism.Geo, K=Math.sqrt(8)/3;
function sub(sx,phi,len){var p=phi*Math.PI/180;return [sx*len,K*Math.sin(p)*len,K*Math.cos(p)*len];}
function tbp(phi,len){var p=phi*Math.PI/180;return [0,Math.sin(p)*len,Math.cos(p)*len];}
var KF=[
  {N:[-3.3,0,0],Cn:[-2.45,0,0],C:[0,0,0],Br:[1.25,0,0],Me:sub(-1/3,90,1),Et:sub(-1/3,330,1),H:sub(-1/3,210,1)},
  {N:[-2.95,0,0],Cn:[-2.1,0,0],C:[0,0,0],Br:[1.25,0,0],Me:sub(-1/3,90,1),Et:sub(-1/3,330,1),H:sub(-1/3,210,1)},
  {N:[-2.35,0,0],Cn:[-1.5,0,0],C:[0,0,0],Br:[1.6,0,0],Me:tbp(90,1),Et:tbp(330,1),H:tbp(210,1)},
  {N:[-1.9,0,0],Cn:[-1.05,0,0],C:[0,0,0],Br:[2.6,0,0],Me:sub(1/3,90,1),Et:sub(1/3,330,1),H:sub(1/3,210,1)}
];
/* explicit hydrogens for the 3D model; the ethyl CH3 points away from the reaction axis */
var k0=G.tetra(KF[0].C,KF[0].Et,1,0.3),ETI=0,best=-1;
k0.forEach(function(p,i){var d=p[1]*p[1]+p[2]*p[2];if(d>best){best=d;ETI=i;}});
KF.forEach(function(s){
  G.tetra(s.C,s.Me,.62,0.5).forEach(function(p,i){s['m'+i]=p;});
  var et=G.tetra(s.C,s.Et,1,0.3); s.Et2=et[ETI];
  var rest=et.filter(function(_,i){return i!==ETI;});
  rest.forEach(function(p,i){s['e'+i]=G.add(s.Et,G.sc(G.norm(G.sub(p,s.Et)),.62));});
  G.tetra(s.Et,s.Et2,.62,0.9).forEach(function(p,i){s['f'+i]=p;});
});
function bonds(oCC,oCBr){
  var b=[['Cn','N',3],['C','Cn',oCC],['C','Br',oCBr],['C','Me',1,{stereo:1}],['C','Et',1,{stereo:1}],['C','H',1,{stereo:1}],['Et','Et2',1]];
  ['m0','m1','m2'].forEach(function(h){b.push(['Me',h,1]);});['e0','e1'].forEach(function(h){b.push(['Et',h,1]);});['f0','f1','f2'].forEach(function(h){b.push(['Et2',h,1]);});
  return b;
}
var atoms={N:{el:'N'},Cn:{el:'C',label:'C'},C:{el:'C',label:'C'},Br:{el:'Br'},
  Me:{el:'C',label:'CH3',rv:'H3C',attach:'C'},Et:{el:'C',label:'CH2CH3',rv:'H3CH2C',attach:'C'},H:{el:'H'},Et2:{el:'C',skel:false}};
['m0','m1','m2','e0','e1','f0','f1','f2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
var R=[{at:'C',dx:40,dy:-44,text:'R'}];

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 7',title:'S<sub>N</sub>2: bimolecular nucleophilic substitution',
    equation:'(<i>R</i>)-2-bromobutane + NaCN &nbsp;<span class="cond">—DMSO→</span>&nbsp; (<i>S</i>)-2-methylbutanenitrile + NaBr',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 7 Alkyl Halides &nbsp;›&nbsp; <b>S<sub>N</sub>2 mechanism</b>',aria:'Animated SN2 mechanism of cyanide with (R)-2-bromobutane'},
  view:{width:800,height:372,S:112,cx:440,cy:180,nameY:352,yaw:-25,pitch:0},
  atoms:atoms,
  states:[
    {pos:KF[0],bonds:bonds(0,1),lp:{Cn:1,N:1,Br:3},charges:[['Cn','-']],polarity:[['C','+'],['Br','-']],tags:R,
     names:[{text:'cyanide',at:'Cn',dx:-38},{text:'(<tspan font-style="italic">R</tspan>)-2-bromobutane',at:'C',dx:10}]},
    {pos:KF[1],bonds:bonds(0,1),lp:{Cn:1,N:1,Br:3},charges:[['Cn','-']],polarity:[['C','+'],['Br','-']],tags:R,glow:['C'],
     orbitals:[{type:'back',at:'C',away:'Br',label:'empty σ* (C–Br)'}],
     names:[{text:'cyanide',at:'Cn',dx:-38},{text:'(<tspan font-style="italic">R</tspan>)-2-bromobutane',at:'C',dx:10}],
     arrows:[{from:'lp:Cn',to:'atom:C',bend:-1,title:'Arrow 1: the lone pair on cyanide carbon attacks the back side of the C–Br carbon',ok:'Arrow 1 is right: the carbon lone pair attacks the back side of the electrophilic carbon.'},
             {from:'bond:C-Br',to:'atom:Br',bend:1,h:0.75,title:'Arrow 2: the C–Br bond electrons leave with bromine',ok:'Arrow 2 is right: the C–Br bond electrons leave with bromine.'}]},
    {pos:KF[2],bonds:bonds(.5,.5),lp:{N:1,Br:3},deltas:[['Cn','-'],['Br','-']],bracket:true,glow:['C'],names:[{text:'transition state (not isolable)',at:'C',dx:0}]},
    {pos:KF[3],labelDir:{Et:'left'},bonds:bonds(1,0),lp:{N:1,Br:4},charges:[['Br','-']],tags:[{at:'C',dx:-44,dy:-40,text:'S'}],
     names:[{text:'(<tspan font-style="italic">S</tspan>)-2-methylbutanenitrile',at:'C',dx:-40},{text:'bromide',at:'Br'}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Sodium cyanide supplies <b>cyanide</b>, a strong nucleophile that is only a moderate base (p<i>K</i><sub>a</sub> of HCN ≈ 9.2). With a secondary alkyl bromide in a <b>polar aprotic solvent</b> (DMSO), it gives substitution.</p><p>Bromine is more electronegative than carbon, so the C–Br carbon is electron-poor (δ+). That carbon is the <b>electrophile</b>; bromide will be the <b>leaving group</b>.</p><p class="note">Turn on “Bond polarity” to see the partial charges.</p>'},
    {t:'Push the arrows',b:'<p><b>Arrow 1:</b> the lone pair on cyanide’s <b>carbon</b> (which carries the negative formal charge) attacks the electrophilic carbon from the <b>back side</b>, 180° from bromine, where the empty C–Br σ* orbital is.</p><p><b>Arrow 2:</b> at the same time, the two electrons of the C–Br bond move onto bromine.</p><p class="note">Every arrow starts at electrons (a lone pair or a bond) and points to where they go.</p>'},
    {t:'Transition state',b:'<p>Bond making and bond breaking happen <b>together</b> (concerted). For an instant the carbon has five partial or full bonds: the three groups that don’t react lie flat in one plane, with NC··· and ···Br on opposite sides (<b>trigonal bipyramidal</b>).</p><p>The negative charge is shared, so both ends carry δ−. This is the top of the energy hill, a transition state, not an intermediate.</p><p class="note">Bulky groups crowd this geometry, so S<sub>N</sub>2 rates fall: methyl &gt; 1° &gt; 2° ≫ 3° (no reaction).</p>'},
    {t:'Products: inversion',b:'<p>The three groups flip to the other side like an umbrella in the wind. This is <b>Walden inversion</b>: (<i>R</i>)-2-bromobutane gives (<i>S</i>)-2-methylbutanenitrile, plus bromide.</p><p>Here the letter changes because –CN takes bromine’s place as the top CIP priority. Geometry always inverts in S<sub>N</sub>2; the R/S letter only flips when priorities line up like this.</p><p class="note">Rate = <i>k</i>[RBr][CN<sup>−</sup>]: both partners are in the one step, so the reaction is bimolecular (the “2” in S<sub>N</sub>2).</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:2,E:1,ts:true,label:'TS ‡'},{t:3,E:-.35,label:'products',below:true}],note:'one step, no intermediate'},
  practice:{mistakes:{1:{
    'lp:Cn>atom:Br':'The nucleophile attacks carbon, not bromine. Look for the δ+ atom.',
    'lp:Cn>bond:Br-C':'Close, but aim at the carbon itself: the new bond forms to carbon, from the side opposite bromine.',
    'lp:N>*':'Nitrogen’s lone pair isn’t the one that reacts here. The negative formal charge, and the reactive lone pair, are on cyanide’s carbon.',
    'bond:Br-C>atom:C':'The C–Br electrons go to the more electronegative atom, bromine, not toward carbon.',
    'lp:Br>*':'Bromine is the leaving group: its lone pairs stay put in this step.',
    'bond:Cn-N>*':'The C≡N bonds stay intact; cyanide reacts through its carbon lone pair.'}}}
};
})();
