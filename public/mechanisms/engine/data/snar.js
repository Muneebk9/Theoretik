/* Nucleophilic aromatic substitution (SNAr): 1-chloro-4-nitrobenzene + NaOCH3 -> 1-methoxy-4-nitrobenzene + NaCl
   Chemistry notes
   - Step 1 (slow): methoxide adds to the carbon holding Cl; a ring π bond moves onto the next carbon.
     The Meisenheimer complex is an anion; C1 is sp3 (OCH3 wedge, Cl dash).
   - Resonance: the − charge sits ortho (C2), para (C4, the carbon holding NO2) and, best of all, on a nitro oxygen.
     This is why the EWG must be ortho or para to the leaving group: meta, the charge never reaches it.
   - Step 2 (fast): the electrons flow back around the ring (drawn from the nitro-O form) and Cl− leaves; aromaticity returns.
   - Na+ is a spectator and is left out. Kekulé ring, flat in the page, inner double bonds. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82, CL=1.15;
function n(v){return G.norm(v);}
function P(o,deg,len){var r=deg*Math.PI/180;return [o[0]+Math.cos(r)*len,o[1]+Math.sin(r)*len,o[2]||0];}
var C={};for(var i=1;i<=6;i++){var th=(i-1)*Math.PI/3;C['C'+i]=[Math.cos(th),Math.sin(th),0];}
var ringH={};[2,3,5,6].forEach(function(j){ringH['h'+j]=G.add(C['C'+j],G.sc(n([C['C'+j][0],C['C'+j][1],0]),.62));});
var N=P(C.C4,180,1), nitro={N:N,Oa:P(N,120,1),Ob:P(N,240,1)};
var FR=n([0.55,0.5,0.67]), BK=n([0.55,-0.5,-0.67]);
function st(){var p=Object.assign({},C,ringH,nitro);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);
  G.tetra(p.Om,p.Cm,.62,0.4).forEach(function(q,k){p['hm'+k]=q;});return p;}
function meo(Om,deg){var Cm=P(Om,deg,1);Cm[2]=Om[2];return {Om:Om,Cm:Cm};}
var ClP=P(C.C1,0,CL);
var S0=st({Cl:ClP},meo([3.5,0.85,0],20));
var S1=st({Cl:ClP},meo(G.add(C.C1,G.sc(FR,1.9)),20));
var mz={Cl:G.add(C.C1,G.sc(BK,CL))}, Om2=G.add(C.C1,G.sc(FR,1.0));
var S2=st(mz,meo(Om2,20));
var S5=st({Cl:[3.3,-1.35,0]},meo(P(C.C1,0,1),60));

var atoms={N:{el:'N'},Oa:{el:'O'},Ob:{el:'O'},Cl:{el:'Cl'},Om:{el:'O'},Cm:{el:'C',label:'CH3',rv:'H3C'}};
for(var c=1;c<=6;c++)atoms['C'+c]={el:'C',label:''};
['h2','h3','h5','h6','hm0','hm1','hm2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
var IN={inner:[0,0,0]};
function bonds(r,o){ /* r: ring orders [12,23,34,45,56,61]; o: {CCl, COm, CN, NOa} */
  var b=[['C1','C2',r[0],IN],['C2','C3',r[1],IN],['C3','C4',r[2],IN],['C4','C5',r[3],IN],['C5','C6',r[4],IN],['C6','C1',r[5],IN],
    ['C1','Cl',o.CCl,{stereo:1}],['C1','Om',o.COm,{stereo:1}],['C4','N',o.CN],['N','Oa',o.NOa],['N','Ob',1],['Cm','Om',1]];
  [2,3,5,6].forEach(function(k){b.push(['C'+k,'h'+k,1]);});
  for(var m=0;m<3;m++)b.push(['Cm','hm'+m,1]);
  return b;}
var K=[2,1,2,1,2,1], R2=[1,1,2,1,2,1], R4=[1,2,1,1,2,1];
var B0={CCl:1,COm:0,CN:1,NOa:2}, BM={CCl:1,COm:1,CN:1,NOa:2}, BN={CCl:1,COm:1,CN:2,NOa:1}, BP={CCl:0,COm:1,CN:1,NOa:2};
var LP={Oa:2,Ob:3,Cl:3,Om:3}, LPM={Oa:2,Ob:3,Cl:3,Om:2};
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 18',title:'Nucleophilic aromatic substitution (SNAr)',
    equation:'1-chloro-4-nitrobenzene + NaOCH<sub>3</sub> &nbsp;<span class="cond">→</span>&nbsp; 1-methoxy-4-nitrobenzene + NaCl',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 18 Aromatic Substitution &nbsp;›&nbsp; <b>SNAr mechanism</b>',aria:'Animated mechanism of nucleophilic aromatic substitution: methoxide adds to 1-chloro-4-nitrobenzene to give the Meisenheimer complex, whose negative charge is shared with the nitro group, then chloride leaves'},
  view:{width:800,height:430,S:85,cx:330,cy:205,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0,bonds:bonds(K,B0),lp:LP,charges:[['N','+'],['Ob','-'],['Om','-']],names:[{text:'1-chloro-4-nitrobenzene',x:250},{text:chem('CH_3O^−'),x:640}]},
    {pos:S1,bonds:bonds(K,B0),lp:LP,charges:[['N','+'],['Ob','-'],['Om','-']],polarity:[['C1','+']],glow:['C1'],names:[{text:'1. methoxide adds (slow)',x:250}],
     arrows:[{from:'lp:Om',to:'atom:C1',bend:-1,h:.5,title:'Arrow 1: methoxide attacks the carbon holding Cl',ok:'Arrow 1 is right: the ring carbon bonded to Cl is electron-poor (δ+), and NO₂ pulls even more.'},
             {from:'bond:C1-C2',to:'atom:C2',bend:1,h:.6,title:'Arrow 2: a ring π bond moves onto the next carbon',ok:'Arrow 2 is right: the π electrons become a lone pair on C2, so C1 keeps four bonds.'}]},
    {pos:S2,bonds:bonds(R2,BM),lp:Object.assign({C2:1},LPM),charges:[['N','+'],['Ob','-'],['C2','-',100]],glow:['C2'],names:[{text:'Meisenheimer complex: − ortho',x:250}],
     arrows:[{from:'lp:C2',to:'bond:C2-C3',bend:1,h:.55,title:'Resonance: the C2 lone pair makes a C2=C3 π bond',ok:'Right: the lone pair on C2 moves into the C2–C3 bond.'},
             {from:'bond:C3-C4',to:'atom:C4',bend:1,h:.55,title:'Resonance: the C3=C4 π electrons move onto C4',ok:'Right: now the − sits on C4, the carbon holding NO₂.'}]},
    {pos:S2,bonds:bonds(R4,BM),lp:Object.assign({C4:1},LPM),charges:[['N','+'],['Ob','-'],['C4','-',300]],glow:['C4'],names:[{text:'− para, next to NO₂',x:250}],
     arrows:[{from:'lp:C4',to:'bond:C4-N',bend:-1,h:.55,title:'Resonance: the C4 lone pair makes a C=N bond',ok:'Right: the lone pair next to NO₂ can spread into the nitro group.'},
             {from:'bond:N-Oa',to:'atom:Oa',bend:-1,h:.6,title:'Resonance: the N=O π electrons move onto oxygen',ok:'Right: now the − sits on an electronegative oxygen. This is why NO₂ must be ortho or para.'}]},
    {pos:S2,bonds:bonds(R4,BN),lp:Object.assign({},LPM,{Oa:3}),charges:[['N','+'],['Ob','-'],['Oa','-']],glow:['Oa','Cl'],names:[{text:'− on a nitro oxygen (best form)',x:250}],
     arrows:[{from:'lp:Oa',to:'bond:N-Oa',bend:1,h:.55,title:'Arrow 1: the O⁻ lone pair re-forms N=O',ok:'Arrow 1 is right: the electrons start flowing back.'},
             {from:'bond:C4-N',to:'bond:C3-C4',bend:1,h:.55,title:'Arrow 2: the C=N π electrons move into C3–C4',ok:'Arrow 2 is right.'},
             {from:'bond:C2-C3',to:'bond:C1-C2',bend:1,h:.55,title:'Arrow 3: the C2=C3 π electrons move into C1–C2',ok:'Arrow 3 is right: the ring is almost aromatic again.'},
             {from:'bond:C1-Cl',to:'atom:Cl',bend:-1,h:.6,title:'Arrow 4: chloride leaves',ok:'Arrow 4 is right: Cl⁻ leaves and the ring is aromatic.'}]},
    {pos:S5,bonds:bonds(K,BP),lp:Object.assign({},LPM,{Cl:4}),charges:[['N','+'],['Ob','-'],['Cl','-']],glow:['Om'],names:[{text:'1-methoxy-4-nitrobenzene',x:250},{text:chem('Cl^−'),x:620}]}
  ],
  steps:[
    {t:'Reactants',b:'<p>Here the <b>ring is the electrophile</b>. Cl is the leaving group, and NO<sub>2</sub> (a strong EWG) sits <b>para</b> to it.</p><p>Methoxide (from NaOCH<sub>3</sub>; Na<sup>+</sup> is a spectator) is the nucleophile.</p>'},
    {t:'1. Addition (slow)',b:'<p><b>Arrow 1:</b> methoxide attacks the carbon holding Cl. <b>Arrow 2:</b> a ring π bond moves onto C2.</p><p>The ring loses aromaticity: this is the slow step.</p>'},
    {t:'Meisenheimer complex',b:'<p>The anion is the <b>Meisenheimer complex</b>. C1 is sp<sup>3</sup>, holding OCH<sub>3</sub> and Cl.</p><p>The − is spread by resonance. Moving it once puts it on C4, the carbon holding NO<sub>2</sub>.</p>'},
    {t:'Resonance into NO₂',b:'<p>Because the − is right next to the nitro group, it can move onto a nitro <b>oxygen</b>.</p><p class="note">With NO<sub>2</sub> <b>meta</b> to Cl, the − only reaches C2, C4 and C6, never the carbon holding NO<sub>2</sub>. That is why meta doesn’t work.</p>'},
    {t:'2. Elimination (fast)',b:'<p>The electrons flow back around the ring. <b>Arrow 1:</b> the O<sup>−</sup> re-forms N=O. <b>Arrows 2 and 3:</b> the π bonds shift toward C1. <b>Arrow 4:</b> Cl<sup>−</sup> leaves.</p><p>(Any resonance form works; this one shows the whole path.)</p>'},
    {t:'Products',b:'<p><b>1-Methoxy-4-nitrobenzene</b>: OCH<sub>3</sub> sits exactly where Cl was. The ring is aromatic again.</p><p>Add first, then eliminate. Compare benzyne, which eliminates first and can put the Nu one carbon over.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.95,ts:true,label:'TS ‡'},{t:2,E:.5,label:'Meisenheimer',small:true},{t:4,E:.5},{t:4.5,E:.68,ts:true},{t:5,E:-.35,label:'products',below:true}],
    note:'',foot:'Addition (losing aromaticity) is the slow step.'},
  practice:{mistakes:{
    1:{'lp:Om>atom:C4':'Attack the carbon holding the leaving group (Cl).',
       'lp:Om>atom:Cl':'Attack the ring carbon, not the chlorine.',
       'bond:C1-Cl>atom:Cl':'Not yet: in SNAr the nucleophile adds first and Cl leaves later. (One-step SN2 can’t happen on a ring carbon.)',
       'bond:C1-C2>atom:C1':'Move the π electrons away from C1, onto C2.'},
    2:{'lp:C2>atom:C1':'Push the lone pair into the C2–C3 bond.',
       'bond:C5-C6>*':'Use the π bond next to the − carbon: C3=C4.'},
    3:{'lp:C4>bond:C3-C4':'Push the lone pair toward the nitro group: into the C4–N bond.',
       'bond:N-Ob>atom:Ob':'Ob already carries a −. Move the N=O π electrons onto the other oxygen.'},
    4:{'bond:C1-Om>atom:Om':'Methoxide stays. Chloride is the leaving group.',
       'lp:Om>*':'Start the flow at the nitro O⁻.',
       'bond:C1-Cl>atom:C1':'The C–Cl electrons leave with chloride.'}}}
};
})();
