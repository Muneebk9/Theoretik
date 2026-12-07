/* SN1 on a ring: 1-bromo-1-methylcyclohexane + H2O (solvolysis) -> 1-methylcyclohexan-1-ol + H3O+ + Br-
   Drawing rule (MONEY): rings are drawn as flat cyclic structures (regular hexagon), never chairs unless the lesson is about chairs.
   Chemistry notes
   - Ring in the plane of the page; at C1, CH3 on a wedge (front face) and Br on a dash (back face).
   - Step 1 (ionization) is rate-determining: rate = k[RBr].
   - 3° carbocation: C1 sp2, trigonal planar (C2, C6, CH3 in the ring plane); empty p orbital perpendicular to the page.
   - Water attacks the p orbital (front face shown), giving an oxonium ion (O: 3 bonds + 1 lone pair = +1); CH3 ends up on a dash.
   - A second water removes the proton (it is the base); products: alcohol + H3O+ + Br-.
   - C1 in the product is NOT a stereocentre (two identical ring branches), so either face gives the same alcohol.
   - E1 competes from the same carbocation (1-methylcyclohexene), noted in the text. */
(function(){
var G=TheoretikMechanism.Geo, VIEW={yaw:0,pitch:0}, OH=0.82;   /* O–H drawn a little long so the H labels stay readable */
function p2(q){var b=VIEW.yaw*Math.PI/180,a=VIEW.pitch*Math.PI/180,x=q[0]*Math.cos(b)+q[2]*Math.sin(b),z=-q[0]*Math.sin(b)+q[2]*Math.cos(b);return [x,q[1]*Math.cos(a)-z*Math.sin(a)];}
function d2(a,b){var A=p2(a),B=p2(b);return Math.hypot(A[0]-B[0],A[1]-B[1]);}
/* flat regular hexagon, side 1, centre at origin; C1 = right-hand vertex, numbering counter-clockwise */
var C=[];for(var i=0;i<6;i++){var th=i*Math.PI/3;C.push([Math.cos(th),Math.sin(th),0]);}
var C1=C[0];
var FRONT=G.norm([0.55,0.5,0.67]), BACK=G.norm([0.55,-0.5,-0.67]);   /* wedge up-right, dash down-right */
var Me=G.add(C1,FRONT), Br0=G.add(C1,G.sc(BACK,1.2));
/* carbocation: C1 is already in the ring plane; CH3 moves into that plane on the bisector; p orbital along z */
var C1p=C1, Mep=G.add(C1,[1,0,0]), nP=[0,0,1];
/* product: OH on the wedge (front face, where water attacked), CH3 pushed to the dash */
var O1bond=G.add(C1,G.sc(FRONT,1.05)), MeProd=G.add(C1,BACK);

/* ring CH2 hydrogens (3D model only): one above, one below the ring plane, pointing outward */
var ringH={};
for(var i2=1;i2<6;i2++){var o=G.norm([C[i2][0],C[i2][1],0]);
  ringH['h'+i2+'a']=G.add(C[i2],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+i2+'b']=G.add(C[i2],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));}

/* choose the rotation of two H's so that, in the default view, they sit clear of each other and of nearby atoms */
function pickPhase(parent,atom,avoid,pref){var best=0,bs=-1e9;for(var ph=0;ph<6.28;ph+=0.04){var hs=G.tetra(parent,atom,OH,ph),m=1e9;
  hs.slice(0,2).forEach(function(h){m=Math.min(m,d2(h,atom)*1.6);avoid.forEach(function(a){m=Math.min(m,d2(h,a));});});m=Math.min(m,d2(hs[0],hs[1]));
  var sc=m+(pref?0.15*(p2(hs[0])[0]+p2(hs[1])[0])*pref[0]+0.15*(p2(hs[0])[1]+p2(hs[1])[1])*pref[1]:0);if(sc>bs){bs=sc;best=ph;}}return best;}
var avoidRing=C.concat([MeProd]);
var phOx=pickPhase(C1,O1bond,avoidRing.concat([C1]),[1,1]);
var oxH=G.tetra(C1,O1bond,OH,phOx);
var Ha4=oxH[0][0]>oxH[1][0]?oxH[0]:oxH[1], Hb4=Ha4===oxH[0]?oxH[1]:oxH[0];   /* Ha faces the second water */
function waterH(O,toward,pref){var ph=pickPhase(toward,O,[toward],pref);var h=G.tetra(toward,O,OH,ph);return [h[0],h[1]];}

/* water 1 (the nucleophile): far away up-right, then in front of C1 over the p orbital */
var O1far=G.add(C1,[1.15,1.55,0.3]), O1near=G.add(C1,[0.75,1.15,1.3]);
/* water 2 (the base) to the right */
var O2far=G.add(C1,[2.7,0.55,0]), O2near=G.add(Ha4,[1.25,-0.2,0]), O2prod=G.add(Ha4,[1.95,-0.35,0]);
var HaProd=G.add(O2prod,G.sc(G.norm(G.sub(Ha4,O2prod)),OH));
var w2far=waterH(O2far,G.add(O2far,[-1,0,0]),[1,0]), w2near=waterH(O2near,Ha4,[1,0]), w2prod=waterH(O2prod,HaProd,[1,0]);

/* bromide leaves from the back face, down and to the right */
var Br2=G.add(C1,[1.3,-1.3,-1.1]), BrIon=G.add(C1,[2.4,-1.35,-0.6]);

function methylH(c,m){var h=G.tetra(c,m,.62,0.4);return {m0:h[0],m1:h[1],m2:h[2]};}
function state(o){var p={};for(var k in ringH)p[k]=ringH[k];for(var j=1;j<6;j++)p['C'+(j+1)]=C[j];for(var k2 in o)p[k2]=o[k2];return p;}
var w1far=waterH(O1far,C1p,[1,1]), w1near=waterH(O1near,C1p,[1,1]);

var P0=state(Object.assign({C1:C1,Me:Me,Br:Br0,O1:O1far,Ha:w1far[0],Hb:w1far[1],O2:O2far,Hc:w2far[0],Hd:w2far[1]},methylH(C1,Me)));
var P2=state(Object.assign({C1:C1p,Me:Mep,Br:Br2,O1:O1far,Ha:w1far[0],Hb:w1far[1],O2:O2far,Hc:w2far[0],Hd:w2far[1]},methylH(C1p,Mep)));
var P3=state(Object.assign({C1:C1p,Me:Mep,Br:BrIon,O1:O1near,Ha:w1near[0],Hb:w1near[1],O2:O2far,Hc:w2far[0],Hd:w2far[1]},methylH(C1p,Mep)));
var P4=state(Object.assign({C1:C1,Me:MeProd,Br:BrIon,O1:O1bond,Ha:Ha4,Hb:Hb4,O2:O2far,Hc:w2far[0],Hd:w2far[1]},methylH(C1,MeProd)));
var P5=state(Object.assign({},P4,{O2:O2near,Hc:w2near[0],Hd:w2near[1]}));
var P6=state(Object.assign({},P4,{O2:O2prod,Hc:w2prod[0],Hd:w2prod[1],Ha:HaProd}));

var atoms={C1:{el:'C',label:''},Me:{el:'C',label:'CH3',rv:'H3C',attach:'C1'},Br:{el:'Br'},
  O1:{el:'O'},Ha:{el:'H'},Hb:{el:'H'},O2:{el:'O'},Hc:{el:'H'},Hd:{el:'H'},m0:{el:'H',skel:false},m1:{el:'H',skel:false},m2:{el:'H',skel:false}};
for(var r=2;r<=6;r++)atoms['C'+r]={el:'C',label:''};
for(var kk in ringH)atoms[kk]={el:'H',skel:false};

function bonds(o){ /* o: {CBr, CO, OHa, O2Ha} */
  var bl=[['C1','C2',1],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],['C1','Me',1,{stereo:1}],
          ['C1','Br',o.CBr,{stereo:1}],['C1','O1',o.CO,{stereo:1}],['O1','Ha',o.OHa],['O2','Ha',o.O2Ha],['O1','Hb',1],['O2','Hc',1],['O2','Hd',1],['Me','m0',1],['Me','m1',1],['Me','m2',1]];
  for(var j=1;j<6;j++){bl.push(['C'+(j+1),'h'+j+'a',1]);bl.push(['C'+(j+1),'h'+j+'b',1]);}
  return bl;
}
var nmSub={text:'1-bromo-1-methylcyclohexane',x:250}, nmW={text:'H<tspan font-size="70%" dy="3">2</tspan><tspan dy="-3">O</tspan> (solvent and nucleophile)',x:560};
var nmCat={text:'3° carbocation',x:250}, nmBr={text:'bromide',x:560};
var nmOx={text:'oxonium ion',x:250};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 7',title:'S<sub>N</sub>1 on a ring: solvolysis of a 3° bromide',
    equation:'1-bromo-1-methylcyclohexane + H<sub>2</sub>O &nbsp;<span class="cond">→</span>&nbsp; 1-methylcyclohexan-1-ol + H<sub>3</sub>O<sup>+</sup> + Br<sup>−</sup>',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 7 Alkyl Halides &nbsp;›&nbsp; <b>S<sub>N</sub>1 mechanism</b>',aria:'Animated SN1 mechanism of water with 1-bromo-1-methylcyclohexane'},
  view:{width:800,height:430,S:96,cx:250,cy:228,nameY:412,yaw:VIEW.yaw,pitch:VIEW.pitch},
  atoms:atoms,
  states:[
    {pos:P0,bonds:bonds({CBr:1,CO:0,OHa:1,O2Ha:0}),lp:{Br:3,O1:2,O2:2},polarity:[['C1','+'],['Br','-']],names:[nmSub,nmW]},
    {pos:P0,bonds:bonds({CBr:1,CO:0,OHa:1,O2Ha:0}),lp:{Br:3,O1:2,O2:2},polarity:[['C1','+'],['Br','-']],glow:['C1'],names:[nmSub,nmW],
     arrows:[{from:'bond:C1-Br',to:'atom:Br',bend:-1,h:.8,title:'The C–Br bond breaks: both electrons go to bromine',ok:'Right: the C–Br bond breaks and both electrons go to bromine. No nucleophile is involved yet.'}]},
    {pos:P2,bonds:bonds({CBr:0,CO:0,OHa:1,O2Ha:0}),lp:{Br:4,O1:2,O2:2},charges:[['C1','+',55],['Br','-']],glow:['C1'],
     orbitals:[{type:'p',at:'C1',axis:nP,label:'empty p orbital',len:64,labelDeg:62,ldx:34,ldy:6}],names:[nmCat,nmBr]},
    {pos:P3,bonds:bonds({CBr:0,CO:0,OHa:1,O2Ha:0}),lp:{Br:4,O1:2,O2:2},charges:[['C1','+',55],['Br','-']],glow:['C1'],
     orbitals:[{type:'p',at:'C1',axis:nP,label:'empty p orbital',len:64,labelDeg:62,ldx:34,ldy:6}],names:[nmCat,nmBr],
     arrows:[{from:'lp:O1',to:'atom:C1',bend:-1,h:.55,title:'A lone pair on water attacks the empty p orbital of the carbocation',ok:'Right: a water lone pair attacks the positively charged carbon through its empty p orbital.'}]},
    {pos:P4,bonds:bonds({CBr:0,CO:1,OHa:1,O2Ha:0}),lp:{Br:4,O1:1,O2:2},charges:[['O1','+',80],['Br','-']],names:[nmOx,nmBr]},
    {pos:P5,bonds:bonds({CBr:0,CO:1,OHa:1,O2Ha:0}),lp:{Br:4,O1:1,O2:2},charges:[['O1','+',80],['Br','-']],glow:['Ha'],names:[nmOx,nmBr],
     arrows:[{from:'lp:O2',to:'atom:Ha',bend:1,h:.5,title:'A second water uses a lone pair to take the proton',ok:'Right: the second water acts as a base and takes the proton.'},
             {from:'bond:O1-Ha',to:'atom:O1',bend:1,h:.9,title:'The O–H bond electrons move back onto oxygen',ok:'Right: the O–H electrons return to oxygen, which cancels its + charge.'}]},
    {pos:P6,bonds:bonds({CBr:0,CO:1,OHa:0,O2Ha:1}),lp:{Br:4,O1:2,O2:1},charges:[['O2','+'],['Br','-']],
     names:[{text:'1-methylcyclohexan-1-ol',x:250},{text:'hydronium',x:680},nmBr]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>1-Bromo-1-methylcyclohexane</b> is a <b>tertiary</b> alkyl bromide sitting in water. Water is a weak nucleophile and a polar protic solvent, and here it is both: this is a <b>solvolysis</b>.</p><p>At C1, CH<sub>3</sub> is on a <b>wedge</b> (toward you) and Br is on a <b>dash</b> (away from you). That carbon is too crowded for backside (S<sub>N</sub>2) attack, but it can form a stable 3° carbocation.</p><p class="note">Turn on “Bond polarity” to see why C1 is the electrophile.</p>'},
    {t:'Ionization',b:'<p>The C–Br bond breaks on its own (<b>heterolysis</b>): both electrons go to bromine, which leaves as bromide. No nucleophile takes part yet.</p><p>This is the <b>slow, rate-determining step</b>, so the rate depends only on the substrate: rate = <i>k</i>[RBr]. That’s the “1” in S<sub>N</sub>1.</p><p class="note">Polar protic solvents speed this step up by stabilizing the ions that form.</p>'},
    {t:'Carbocation',b:'<p>C1 is now a <b>3° carbocation</b>: sp² hybridized and <b>trigonal planar</b>, with an <b>empty p orbital</b> sticking straight out of the page, one lobe in front and one behind. CH<sub>3</sub> now lies flat in the ring’s plane.</p><p>Its three carbon neighbours stabilize the positive charge through hyperconjugation and induction. Unlike an S<sub>N</sub>2 transition state, this is a real <b>intermediate</b>: an energy valley, not a peak.</p><p class="note">Carbocations can also rearrange (hydride or methyl shifts) to become more stable. This one is already tertiary, so it doesn’t.</p>'},
    {t:'Water attacks',b:'<p>A lone pair on a water oxygen attacks the empty p orbital and forms the new C–O bond.</p><p>Because the carbocation is flat, water can attack either lobe: the <b>front or back face</b>. The front face is shown here, so the new OH ends up on a wedge and CH<sub>3</sub> is pushed back onto a dash.</p><p class="note">The arrow starts at the lone pair (the electrons) and ends at the carbon (where they go).</p>'},
    {t:'Oxonium ion',b:'<p>The product of that step is an <b>oxonium ion</b>. Its oxygen has three bonds and one lone pair, so its formal charge is +1.</p><p>An oxonium ion is a strong acid. It won’t stay protonated in water.</p>'},
    {t:'Deprotonation',b:'<p>A <b>second water</b> acts as a base. <b>Arrow 1:</b> its lone pair takes one of the protons on oxygen. <b>Arrow 2:</b> the electrons of that O–H bond move back onto oxygen.</p><p>This is a fast proton transfer that cancels the + charge on the alcohol oxygen.</p>'},
    {t:'Products',b:'<p><b>1-Methylcyclohexan-1-ol</b>, plus H<sub>3</sub>O<sup>+</sup> and Br<sup>−</sup>.</p><p>Attack from the back face gives this <b>same</b> alcohol (just drawn flipped), because C1 isn’t a stereocenter: its two ring branches are identical. When the carbocation carbon <i>would</i> be a stereocenter, the two faces give both configurations, so S<sub>N</sub>1 at a chiral carbon gives a mostly racemic mixture.</p><p class="note">Heads-up: <b>E1</b> competes from the same carbocation (water removes a β-H to give 1-methylcyclohexene), especially with heat.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:1,ts:true,label:'TS₁ ‡'},{t:2,E:.6,label:'C⁺',below:true},{t:3,E:.6},{t:3.5,E:.7,ts:true},{t:4,E:.17,label:'oxonium',below:true,small:true},{t:5,E:.17},{t:5.5,E:.29,ts:true},{t:6,E:-.15,label:'products',below:true}],
    note:'',foot:'Step 1 (ionization) is slowest: it sets the rate.'},
  practice:{mistakes:{
    1:{'lp:O1>atom:C1':'Not yet. In S<sub>N</sub>1 the leaving group leaves first; water attacks only after the carbocation forms.',
       'lp:O2>atom:C1':'Not yet. In S<sub>N</sub>1 the leaving group leaves first; water attacks only after the carbocation forms.',
       'bond:Br-C1>atom:C1':'Both electrons of the C–Br bond go to bromine, the more electronegative atom.',
       'lp:Br>*':'Bromine’s lone pairs don’t move. It’s the C–Br bond that breaks.'},
    3:{'lp:O1>atom:Me':'Aim at the positively charged carbon (C1), where the empty p orbital is.',
       'lp:O2>atom:C1':'That water could attack too, but use the one sitting over the empty p orbital, above the ring.',
       'lp:Br>atom:C1':'Bromide could recombine, but water vastly outnumbers it. Use a water lone pair.'},
    5:{'lp:O2>atom:O1':'Here water acts as a base: it takes the proton (H), not the oxygen.',
       'bond:Ha-O1>atom:O2':'The O–H electrons stay on the oxonium oxygen; that’s what removes its + charge.',
       'lp:O1>*':'The oxonium oxygen’s lone pair doesn’t move. The second water removes a proton.',
       'lp:O2>atom:Hb':'Either proton could go, but grab the one facing the second water.',
       'bond:Hb-O1>atom:O1':'Use the O–H bond to the proton the second water is grabbing.'}}}
};
})();
