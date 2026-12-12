/* Electrophilic aromatic substitution: nitration of benzene, HNO3 + H2SO4 -> nitrobenzene + H2O
   Chemistry notes
   - Making the electrophile: H2SO4 (the stronger acid) protonates the OH of nitric acid. The O− lone pair then
     pushes out water, giving the linear nitronium ion O=N+=O.
   - Step 1 (slow): a ring π bond attacks N; one N=O π bond moves onto O. Arenium ion (σ complex) with + on the ring.
     (Its resonance forms are the same as in the bromination player.)
   - Step 2 (fast): HSO4− takes the H on the sp3 carbon; the C–H electrons restore the ring. H2SO4 is regenerated.
   - Nitro group drawn as N+(=O)O−. Kekulé ring, flat in the page, inner double bonds. On the sp3 carbon the NO2
     is on a wedge and the H on a dash. Sulfuric acid is the label SO3H in skeletal view and complete in 3D. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, NO=1.0, SO=1.1;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={};for(var j=2;j<=6;j++)ringH['h'+j]=G.add(C['C'+j],G.sc(n([C['C'+j][0],C['C'+j][1],0]),.62));
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
/* sulfuric acid / hydrogen sulfate: Os (the O that gives/takes the proton) + S, with the other O's and H (3D only) */
function sulf(Os,sDeg){return {Os:Os,S:P(Os,sDeg,SO)};}
function st(){var p=Object.assign({},C,ringH);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  /* place the 3D-only sulfate O's where they clash least with everything else and stay on screen */
  var others=Object.keys(p).filter(function(k){return !/^(S|Os|So\d|Hso)$/.test(k);}),best=null,bs=-1e9;
  for(var ph=0;ph<6.28;ph+=0.05){var q=G.tetra(p.Os,p.S,SO,ph),m=1e9;
    q.forEach(function(o){others.forEach(function(k){m=Math.min(m,Math.hypot(o[0]-p[k][0],o[1]-p[k][1]));});if(o[1]<-2.25||o[1]>2.3)m-=1;});
    if(m>bs){bs=m;best=q;}}
  best.forEach(function(q,k){p['So'+(k+1)]=q;});p.Hso=G.tetra(p.S,p.So3,HL,0.3)[0];return p;}
var HxP=P(C.C1,0,HL);
/* nitric acid, upright: N with =O (Oa, upper right), O− (Ob, upper left), OH (Oc, down) */
var N0=[5.3,1.0,0], HNO3={N:N0,Oa:P(N0,30,NO),Ob:P(N0,150,NO),Oc:P(N0,270,NO)};HNO3.Hc=P(HNO3.Oc,330,HL);
var Hp0=P(HNO3.Oc,210,1.35), Os0=P(Hp0,210,HL);
var S0=st({Hx:HxP},HNO3,{Hp:Hp0},sulf(Os0,200));
var Hp1=P(HNO3.Oc,210,1.05), Os1=P(Hp1,210,HL);
var S1=st({Hx:HxP},HNO3,{Hp:Hp1},sulf(Os1,200));
var Hp2=P(HNO3.Oc,210,HL), S2=st({Hx:HxP},HNO3,{Hp:Hp2},sulf(P(Hp2,210,1.45),200));
/* nitronium lined up in front of C1; water and HSO4− parked */
var N3=G.add(C.C1,G.sc(FR,1.95)), ax=n([0.67,-0.74,0]);
var Ow=[5.6,-0.7,0], water={Oc:Ow,Hc:P(Ow,20,HL),Hp:P(Ow,125,HL)};
var OsPark=[2.9,-1.45,0];
var S3=st({Hx:HxP,N:N3,Oa:G.add(N3,G.sc(ax,NO)),Ob:G.sub(N3,G.sc(ax,NO))},water,sulf(OsPark,0));
/* arenium: NO2 on the wedge, H on the dash; HSO4− lines up with the C–H */
var N4=G.add(C.C1,G.sc(FR,1.0)), HxS=G.add(C.C1,G.sc(BK,HL));
var nitro4={N:N4,Oa:P(N4,342,NO),Ob:P(N4,102,NO)};nitro4.Oa[2]=N4[2];nitro4.Ob[2]=N4[2];
var Os4=P(HxS,320,1.3);Os4[2]=0;
var S4=st({Hx:HxS},nitro4,water,sulf(Os4,0));
/* nitrobenzene + H2SO4 + H2O */
var N5=P(C.C1,0,1.0), Os5=[2.6,-1.45,0];
var S5=st({N:N5,Oa:P(N5,330,NO),Ob:P(N5,30,NO),Hx:P(Os5,150,HL)},water,sulf(Os5,0));

var atoms={Hx:{el:'H'},N:{el:'N'},Oa:{el:'O'},Ob:{el:'O'},Oc:{el:'O'},Hc:{el:'H'},Hp:{el:'H'},Os:{el:'O'},S:{el:'S',label:'SO3H',rv:'HO3S'},
  So1:{el:'O',skel:false},So2:{el:'O',skel:false},So3:{el:'O',skel:false},Hso:{el:'H',skel:false}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
for(var h=2;h<=6;h++)atoms['h'+h]={el:'H',skel:false};
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders [12,23,34,45,56,61]; o: {CN, NOa, NOb, NOc, OcHp, HpOs, CH, HxOs} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C1','N',o.CN,{stereo:1}],['C1','Hx',o.CH,{stereo:1}],['N','Oa',o.NOa],['N','Ob',o.NOb],['N','Oc',o.NOc],['Hc','Oc',1],['Hp','Oc',o.OcHp],
    ['Hp','Os',o.HpOs],['Hx','Os',o.HxOs],['Os','S',1],['S','So1',2],['S','So2',2],['S','So3',1],['Hso','So3',1]];
  for(var k=2;k<=6;k++)b.push(['C'+k,'h'+k,1]);
  return b;}
var K=[2,1,2,1,2,1], A=[1,1,2,1,2,1];
var B0={CN:0,NOa:2,NOb:1,NOc:1,OcHp:0,HpOs:1,CH:1,HxOs:0}, B2=Object.assign({},B0,{OcHp:1,HpOs:0}), B3=Object.assign({},B2,{NOb:2,NOc:0}),
    B4=Object.assign({},B3,{CN:1,NOa:1}), B5=Object.assign({},B4,{CH:0,HxOs:1});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var nBz={text:'benzene',x:160};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Electrophilic aromatic substitution: nitration',
    equation:'benzene + HNO<sub>3</sub> &nbsp;<span class="cond">—H<sub>2</sub>SO<sub>4</sub>→</span>&nbsp; nitrobenzene + H<sub>2</sub>O',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>EAS nitration mechanism</b>',aria:'Animated mechanism of the nitration of benzene: sulfuric acid turns nitric acid into the nitronium ion, which the ring attacks'},
  view:{width:800,height:430,S:80,cx:160,cy:205,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K,B0),lp:{Oa:2,Ob:3,Oc:2,Os:2},charges:[['N','+'],['Ob','-']],names:[nBz,{text:chem('H_2SO_4'),x:410},{text:chem("HNO_3"),x:590}]},
    {pos:S1,bonds:bonds(K,B0),lp:{Oa:2,Ob:3,Oc:2,Os:2},charges:[['N','+'],['Ob','-']],glow:['Hp'],names:[nBz,{text:'1. protonate the OH',x:480}],
     arrows:[{from:'lp:Oc',to:'atom:Hp',bend:-1,h:.5,title:'Arrow 1: the OH of nitric acid takes a proton from H₂SO₄',ok:'Arrow 1 is right: H₂SO₄ is the stronger acid, so it protonates HNO₃.'},
             {from:'bond:Hp-Os',to:'atom:Os',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on sulfate',ok:'Arrow 2 is right: H₂SO₄ becomes HSO₄⁻.'}]},
    {pos:S2,bonds:bonds(K,B2),lp:{Oa:2,Ob:3,Oc:1,Os:3},charges:[['N','+'],['Ob','-'],['Oc','+'],['Os','-']],glow:['Oc'],names:[nBz,{text:'2. lose water',x:480}],
     arrows:[{from:'lp:Ob',to:'bond:N-Ob',bend:1,h:.5,title:'Arrow 1: the O⁻ lone pair makes a second N=O',ok:'Arrow 1 is right: the O⁻ pushes in to form N=O.'},
             {from:'bond:N-Oc',to:'atom:Oc',bend:1,h:.55,title:'Arrow 2: water leaves',ok:'Arrow 2 is right: the N–O electrons leave with water, a good leaving group.'}]},
    {pos:S3,bonds:bonds(K,B3),lp:{Oa:2,Ob:2,Oc:2,Os:3},charges:[['N','+'],['Os','-']],polarity:[['N','+']],glow:['N'],names:[{text:'benzene + nitronium ion',x:250},{text:chem('H_2O'),x:640},{text:chem('HSO_4^−'),x:420}],
     arrows:[{from:'bond:C1-C2',to:'atom:N',bend:1,h:.55,title:'Arrow 1: a ring π bond attacks the nitrogen',ok:'Arrow 1 is right: the ring’s π electrons bond to the N of ⁺NO₂.'},
             {from:'bond:N-Oa',to:'atom:Oa',bend:1,h:.6,title:'Arrow 2: one N=O π bond moves onto oxygen',ok:'Arrow 2 is right: N keeps four bonds, and that O becomes O⁻.'}]},
    {pos:S4,bonds:bonds(A,B4),lp:{Oa:3,Ob:2,Oc:2,Os:3},charges:[['C2','+',120],['N','+'],['Oa','-'],['Os','-']],glow:['Hx'],names:[{text:'arenium ion (σ complex)',x:160},{text:chem('HSO_4^−'),x:420},{text:chem('H_2O'),x:640}],
     arrows:[{from:'lp:Os',to:'atom:Hx',bend:1,h:.5,title:'Arrow 1: HSO₄⁻ takes the H off the sp³ carbon',ok:'Arrow 1 is right: hydrogen sulfate is the base.'},
             {from:'bond:C1-Hx',to:'bond:C1-C2',bend:1,h:.6,title:'Arrow 2: the C–H electrons rebuild the π bond',ok:'Arrow 2 is right: the C–H electrons make the C1=C2 π bond, and the ring is aromatic again.'}]},
    {pos:S5,bonds:bonds(K,B5),lp:{Oa:3,Ob:2,Oc:2,Os:2},charges:[['N','+'],['Oa','-']],glow:['N'],names:[{text:'nitrobenzene',x:160},{text:chem('H_2SO_4 (back)'),x:400},{text:chem('H_2O'),x:640}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Benzene</b> is a weak nucleophile. Nitric acid alone is not electrophilic enough, so sulfuric acid turns it into one.</p><p>In HNO<sub>3</sub>, N carries a + and one O a −: that is the nitro group’s usual drawing.</p>'},
    {t:'1. Protonate the OH',b:'<p><b>Arrow 1:</b> the OH of nitric acid takes a proton from H<sub>2</sub>SO<sub>4</sub> (the stronger acid). <b>Arrow 2:</b> the H–O electrons stay on sulfate.</p><p>The OH becomes OH<sub>2</sub><sup>+</sup>: water, a good leaving group.</p>'},
    {t:'2. Lose water',b:'<p><b>Arrow 1:</b> the O<sup>−</sup> lone pair forms a second N=O. <b>Arrow 2:</b> water leaves.</p><p>The result is the <b>nitronium ion</b>, O=N<sup>+</sup>=O: linear and strongly electrophilic.</p>'},
    {t:'3. The ring attacks (slow)',b:'<p><b>Arrow 1:</b> a ring π bond attacks the nitrogen. <b>Arrow 2:</b> one N=O π bond moves onto oxygen.</p><p>This is the <b>slow</b> step: the ring gives up its aromaticity.</p>'},
    {t:'4. Lose H⁺ (fast)',b:'<p>The <b>arenium ion</b>: C1 is sp<sup>3</sup> and the ring holds a + (spread ortho and para by resonance, as in the bromination player).</p><p><b>Arrow 1:</b> HSO<sub>4</sub><sup>−</sup> takes the H on C1. <b>Arrow 2:</b> the C–H electrons rebuild the π bond. Aromaticity is back.</p>'},
    {t:'Products',b:'<p><b>Nitrobenzene</b> + water, and H<sub>2</sub>SO<sub>4</sub> is regenerated (a catalyst).</p><p class="note">NO<sub>2</sub> is a strong deactivator and a <b>meta</b> director. Reduce it (Fe or Zn, HCl) to get aniline.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.22,ts:true},{t:2,E:.12},{t:2.5,E:.42,ts:true},{t:3,E:.32},{t:3.5,E:1.0,ts:true,label:'TS ‡'},{t:4,E:.62,label:'arenium',small:true},{t:4.5,E:.72,ts:true},{t:5,E:-.3,label:'product',below:true}],
    note:'',foot:'Attacking the nitronium ion (losing aromaticity) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Ob>atom:Hp':'Protonate the OH: that turns it into water, which can leave.',
       'lp:Oa>atom:Hp':'Protonate the OH: that turns it into water, which can leave.',
       'bond:C1-C2>*':'First make the electrophile: nitric acid alone is too weak for benzene.',
       'bond:Hp-Os>atom:Hp':'The H–O electrons stay on sulfate; only the proton moves.'},
    2:{'bond:N-Oc>atom:N':'The N–O electrons leave with the water.',
       'lp:Oa>bond:N-Oa':'N=Oa is already a double bond. Push from the O⁻.',
       'bond:C1-C2>*':'Not yet: first lose water to make ⁺NO₂.'},
    3:{'bond:C1-C2>atom:Oa':'Attack the nitrogen, the electron-poor center of ⁺NO₂.',
       'bond:C1-C2>atom:Ob':'Attack the nitrogen, the electron-poor center of ⁺NO₂.',
       'lp:Oa>atom:C1':'The ring is the nucleophile: start at a π bond.',
       'bond:C1-Hx>*':'Not yet: the H comes off in the last step.'},
    4:{'lp:Oa>atom:Hx':'The nitro O stays put. A base from outside (HSO₄⁻) takes the H.',
       'lp:Os>atom:C1':'HSO₄⁻ takes the H, not the carbon.',
       'bond:C1-N>*':'Keep the new C–N bond. Remove the H on C1.',
       'bond:C1-Hx>atom:Os':'The C–H electrons stay in the ring and rebuild the π bond.'}}}
};
})();
