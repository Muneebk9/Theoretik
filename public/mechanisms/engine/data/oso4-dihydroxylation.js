/* Syn dihydroxylation with OsO4: cyclohexene -> osmate ester -> cis-cyclohexane-1,2-diol
   Added Dec 17 (source check: Ch 8 section 06 teaches it, no player yet).
   Chemistry notes
   - One concerted step ([3+2] cycloaddition), three arrows as most courses draw it:
     1. the C=C π electrons bond to one O;  2. that O=Os π bond moves onto osmium (Os(VIII) -> Os(VI));
     3. the other O=Os π electrons bond that O to the second alkene carbon.
   - Both O's come from the same OsO4 on the same face, so both new C–O bonds are on the front (wedges): syn.
   - The cyclic osmate ester is then cleaved by water; NaHSO3 reduces the osmium so it can be removed (text only).
     Both C–O bonds stay, so the two OH's are cis. KMnO4 (cold, basic) works the same way through a manganate ester.
   Same ring and view as the epoxidation player. Flat ring (never chairs). */
(function(){
var G=TheoretikMechanism.Geo, OO=1.2;
function n(v){return G.norm(v);}
var C=[];for(var i=0;i<6;i++){var th=(30-60*i)*Math.PI/180;C.push([Math.cos(th),Math.sin(th),0]);}
/* C1 = upper right (30°), C2 = lower right (-30°): the C=C is the right-hand vertical edge */
var ids=['C1','C2','C3','C4','C5','C6'], ring={};ids.forEach(function(id,k){ring[id]=C[k];});
function outw(c){return G.norm([c[0],c[1],0]);}
var ringH={};
['C3','C4','C5','C6'].forEach(function(id){var o=outw(ring[id]);
  ringH['h'+id+'a']=G.add(ring[id],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,0.81])),.62));
  ringH['h'+id+'b']=G.add(ring[id],G.sc(G.norm(G.add(G.sc(o,0.58),[0,0,-0.81])),.62));});
function hAlk(id){return G.add(ring[id],G.sc(outw(ring[id]),.62));}
function hBack(id){return G.add(ring[id],G.sc(G.norm(G.add(G.sc(outw(ring[id]),0.58),[0,0,-0.81])),.62));}
/* OsO4: Oa (upper) and Ob (lower) face the alkene; Oc, Od point away to the right */
function oso4(Os,spread){return {Os:Os,Oa:G.add(Os,G.sc(n([-0.75,spread,0.1]),OO)),Ob:G.add(Os,G.sc(n([-0.75,-spread,0.1]),OO)),
  Oc:G.add(Os,G.sc(n([0.6,0.7,-0.35]),OO)),Od:G.add(Os,G.sc(n([0.6,-0.7,-0.35]),OO))};}
/* osmate ester: Oa on C1, Ob on C2, both toward the viewer (wedges) */
var dA=n([0.6,0.25,0.76]), dB=n([0.6,-0.25,0.76]);
var OaE=G.add(ring.C1,G.sc(dA,0.92)), ObE=G.add(ring.C2,G.sc(dB,0.92));
var OsE=G.add(G.lerp(OaE,ObE,0.5),[0.95,0,0.05]);
var EST={Os:OsE,Oa:OaE,Ob:ObE,Oc:G.add(OsE,G.sc(n([0.55,0.75,-0.35]),OO)),Od:G.add(OsE,G.sc(n([0.55,-0.75,-0.35]),OO))};
/* diol: OH's where the ester O's were; H's point right */
var Ha=G.add(OaE,G.sc(n([0.8,0.55,0.2]),.7)), Hb=G.add(ObE,G.sc(n([0.8,-0.55,0.2]),.7));
function st(o,alk){var p={};for(var k in ring)p[k]=ring[k];for(var k2 in ringH)p[k2]=ringH[k2];
  p.h1=alk?hAlk('C1'):hBack('C1');p.h2=alk?hAlk('C2'):hBack('C2');p.Ha=Ha;p.Hb=Hb;for(var k3 in o)p[k3]=o[k3];return p;}
var S0=st(oso4([3.4,0,0.4],0.62),true);
var S1=st(oso4([2.75,0,0.55],0.55),true);
var S2=st(EST,false);
var S3=st(Object.assign({},EST,{Os:[4.0,-1.1,0],Oc:G.add([4.0,-1.1,0],[0.6,0.9,0]),Od:G.add([4.0,-1.1,0],[0.6,-0.9,0])}),false);

var atoms={Os:{el:'Os'},Oa:{el:'O'},Ob:{el:'O'},Oc:{el:'O'},Od:{el:'O'},Ha:{el:'H'},Hb:{el:'H'},h1:{el:'H',skel:false},h2:{el:'H',skel:false}};
ids.forEach(function(id){atoms[id]={el:'C',label:''};});
for(var kk in ringH)atoms[kk]={el:'H',skel:false};
function bonds(o){ /* o: {CC, C1O, C2O, OaOs, ObOs, OH} */
  var b=[['C1','C2',o.CC,{inner:[0,0,0]}],['C2','C3',1],['C3','C4',1],['C4','C5',1],['C5','C6',1],['C6','C1',1],
    ['C1','Oa',o.C1O,{stereo:1}],['C2','Ob',o.C2O,{stereo:1}],['Oa','Os',o.OaOs],['Ob','Os',o.ObOs],['Oc','Os',2],['Od','Os',2],
    ['Ha','Oa',o.OH],['Hb','Ob',o.OH],['C1','h1',1],['C2','h2',1]];
  ['C3','C4','C5','C6'].forEach(function(id){b.push([id,'h'+id+'a',1]);b.push([id,'h'+id+'b',1]);});
  return b;}
var B0={CC:2,C1O:0,C2O:0,OaOs:2,ObOs:2,OH:0}, B2={CC:1,C1O:1,C2O:1,OaOs:1,ObOs:1,OH:0}, B3={CC:1,C1O:1,C2O:1,OaOs:0,ObOs:0,OH:1};
var LP={Oa:2,Ob:2,Oc:2,Od:2}, HID=['Ha','Hb'], OSG=['Os','Oc','Od'];
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 8',title:'Syn dihydroxylation with OsO₄',
    equation:'cyclohexene &nbsp;<span class="cond">—1. OsO<sub>4</sub> &nbsp;2. NaHSO<sub>3</sub>, H<sub>2</sub>O→</span>&nbsp; <i>cis</i>-cyclohexane-1,2-diol',
    crumbs:'Organic Chemistry I &nbsp;›&nbsp; Ch 8 Alkenes &nbsp;›&nbsp; <b>OsO₄ dihydroxylation mechanism</b>',
    aria:'Animated mechanism of syn dihydroxylation: osmium tetroxide adds two oxygens to the same face of cyclohexene in one concerted step, giving a cyclic osmate ester that water cleaves to the cis diol'},
  view:{width:800,height:430,S:96,cx:220,cy:215,nameY:412,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(B0),lp:LP,hide:HID,names:[{text:'cyclohexene',x:220},{text:chem('OsO_4 (osmium tetroxide)'),x:560}]},
    {pos:S1,bonds:bonds(B0),lp:LP,hide:HID,glow:['C1','C2','Oa','Ob'],names:[{text:'one step, three arrows',x:300}],
     arrows:[{from:'bond:C1-C2',to:'atom:Oa',bend:-1,h:.45,title:'Arrow 1: the C=C π electrons bond to an oxygen',ok:'Arrow 1 is right: the alkene is the nucleophile.'},
             {from:'bond:Oa-Os',to:'atom:Os',bend:-1,h:.5,title:'Arrow 2: that Os=O π bond moves onto osmium',ok:'Arrow 2 is right: osmium gains a pair of electrons (Os(VIII) → Os(VI)).'},
             {from:'bond:Ob-Os',to:'atom:C2',bend:-1,h:.5,title:'Arrow 3: the other Os=O π electrons bond that O to the second carbon',ok:'Arrow 3 is right: both C–O bonds form at once, on the same face.'}]},
    {pos:S2,bonds:bonds(B2),lp:LP,hide:HID,glow:['Oa','Ob'],names:[{text:'cyclic osmate ester',x:300}]},
    {pos:S3,bonds:bonds(B3),lp:LP,hide:OSG,glow:['Oa','Ob'],names:[{text:'cis-cyclohexane-1,2-diol',x:220},{text:'(Os removed in the workup)',x:560}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Cyclohexene</b> and <b>osmium tetroxide</b>, OsO<sub>4</sub>: osmium in its highest oxidation state (+8), double-bonded to four O’s.</p>'},
    {t:'One step, three arrows',b:'<p>A concerted cycloaddition. <b>Arrow 1:</b> the π bond bonds to one O. <b>Arrow 2:</b> that O=Os π bond moves onto Os. <b>Arrow 3:</b> the other O=Os π electrons bond that O to the second carbon.</p><p>Both O’s come from the same OsO<sub>4</sub>, so they add to the <b>same face</b>.</p>'},
    {t:'Osmate ester',b:'<p>A five-membered ring: C–O–Os–O–C. Both C–O bonds are on wedges. Osmium is now +6.</p>'},
    {t:'Workup: the cis diol',b:'<p>Water (with NaHSO<sub>3</sub>) cleaves the O–Os bonds and the osmium is removed. The <b>C–O bonds never break</b>, so both OH’s stay on the same face: <b><i>cis</i>-cyclohexane-1,2-diol</b> (a meso compound).</p><p class="note">Cold, basic KMnO<sub>4</sub> works the same way through a manganate ester. For a <b>trans</b> diol, make the epoxide and open it with H<sub>3</sub>O<sup>+</sup>.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.8,ts:true,label:'TS ‡'},{t:2,E:-.3,label:'osmate ester',small:true},{t:3,E:-.5,label:'diol',below:true}],
    note:'',foot:'The cycloaddition is one step with no intermediate.'},
  practice:{mistakes:{
    1:{'bond:C1-C2>atom:Os':'The alkene bonds to two oxygens, not to osmium.',
       'bond:C1-C2>atom:Oc':'Use the O’s that face the alkene.','bond:C1-C2>atom:Od':'Use the O’s that face the alkene.',
       'bond:Oa-Os>atom:Oa':'The Os=O π electrons go onto osmium: it is reduced from +8 to +6.',
       'lp:Oa>atom:C1':'Start from the alkene π bond: the alkene is the nucleophile.'}}}
};
})();
