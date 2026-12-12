/* Saponification (basic ester hydrolysis): ethyl butanoate + NaOH, then H3O+ -> butanoic acid + ethanol
   Chemistry notes (the Ch 20 lesson's own example)
   - Nucleophilic acyl substitution = addition, then elimination. Step 1: HO− adds to the C=O carbon; the π electrons
     go onto O -> tetrahedral intermediate (alkoxide).
   - Step 2: the O− lone pair re-forms C=O and ethoxide (the leaving group) is pushed out.
   - Step 3: ethoxide (pKa of ethanol ~16) takes the carboxylic acid's proton (pKa ~5): a huge downhill step, which is
     why saponification is irreversible and uses a full equivalent of base. Product of step 3: carboxylate + ethanol.
   - Step 4 (separate workup, H3O+): protonate the carboxylate to get the neutral acid (the lesson's common mistake #7).
   - Flat drawing (pitch 0). In the tetrahedral intermediate the new OH is on a wedge and the O− on a dash, splayed so
     both stay readable (like the SN1 ring page). Na+ is a spectator, named only in the captions. */
(function(){
var G=TheoretikMechanism.Geo, HL=0.82;
function n(v){return G.norm(v);}
var Cc=[0,0,0], Ca=[-0.87,-0.5,0], Cb=[-1.74,0,0], Cd=[-2.61,-0.5,0];
var UP=[0,1,0], FRONT=n([0.5,0.55,0.67]), BACK=n([-0.5,0.55,-0.67]);
var chain={Cc:Cc,Ca:Ca,Cb:Cb,Cd:Cd};
var q=G.sp3Pair(Ca,Cc,Cb); chain.ha1=G.add(Ca,G.sc(q[0],.62)); chain.ha2=G.add(Ca,G.sc(q[1],.62));
q=G.sp3Pair(Cb,Ca,Cd); chain.hb1=G.add(Cb,G.sc(q[0],.62)); chain.hb2=G.add(Cb,G.sc(q[1],.62));
G.tetra(Cb,Cd,.62,0.3).forEach(function(p,i){chain['hd'+i]=p;});
/* ethyl group on Oe: O–CH2–CH3 zigzag to the right */
function ethyl(Oe){var C1=G.add(Oe,[0.87,0.5,0]),C2=G.add(C1,[0.87,-0.5,0]),r={Oe:Oe,Ce1:C1,Ce2:C2},s=G.sp3Pair(C1,Oe,C2);
  r.he1=G.add(C1,G.sc(s[0],.62));r.he2=G.add(C1,G.sc(s[1],.62));G.tetra(C1,C2,.62,0.3).forEach(function(p,i){r['hf'+i]=p;});return r;}
function st(){var p=Object.assign({},chain);for(var a=0;a<arguments.length;a++)Object.assign(p,arguments[a]);return p;}
var Oe0=[0.87,-0.5,0];
/* hydroxide in front, upper right; its H points away */
function hydroxide(Oh){return {Oh:Oh,Hh:G.add(Oh,G.sc(n([0.75,0.55,0.35]),HL))};}
var S0=st({Oc:UP},ethyl(Oe0),hydroxide(G.add(Cc,G.sc(FRONT,2.2))));
var S1=st({Oc:UP},ethyl(Oe0),hydroxide(G.add(Cc,G.sc(FRONT,1.7))));
/* tetrahedral intermediate */
var OhT=G.add(Cc,FRONT), S2=st({Oc:G.add(Cc,BACK)},ethyl(Oe0),{Oh:OhT,Hh:G.add(OhT,G.sc(n([0.9,0.35,0.25]),HL))}), S3=S2;
/* acid + ethoxide: OH takes the lower-right spot, its H points right at the ethoxide */
var OhA=[0.87,-0.5,0], HhA=G.add(OhA,G.sc(n([0.94,-0.34,0]),HL));
var S4=st({Oc:UP,Oh:OhA,Hh:HhA},ethyl([2.75,-1.35,0]));
var Oe5=G.add(HhA,G.sc(n([0.95,-0.3,0]),1.3)), S5=st({Oc:UP,Oh:OhA,Hh:HhA},ethyl(Oe5));
var S6=st({Oc:UP,Oh:OhA},ethyl(Oe5),{Hh:G.add(Oe5,G.sc(n([-0.6,-0.8,0]),HL))});
/* workup: H3O+ comes in from below right */
var dW=n([0.35,-0.94,0]);
function spread(parent,Ow){var best=null,bs=-1e9;for(var a=0;a<6.28;a+=0.03){var hs=G.tetra(parent,Ow,HL,a),d=function(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1]);};
  var m=Math.min(d(hs[0],hs[1]),d(hs[0],parent),d(hs[1],parent),1.5*d(hs[0],Ow),1.5*d(hs[1],Ow))+0.2*Math.min(hs[0][1],hs[1][1]);if(m>bs){bs=m;best=hs;}}return best;}
function hydronium(Hw,parent){var Ow=G.add(Hw,G.sc(dW,HL)),hs=spread(Hw,Ow);return {Hw:Hw,Ow:Ow,Hw1:hs[0],Hw2:hs[1]};}
var OeF=[3.2,-0.9,0], HhF=G.add(OeF,G.sc(n([-0.6,-0.8,0]),HL));
var Hw0=G.add(OhA,G.sc(dW,2.3)), Hw7=G.add(OhA,G.sc(dW,1.35));
var park=hydronium(G.add(Hw0,[0.5,-0.5,0]),G.add(Hw0,[0.5,0.3,0]));
var S0p=Object.assign(S0,park),S1p=Object.assign(S1,park),S2p=Object.assign(S2,park),S4p=Object.assign(S4,park),S5p=Object.assign(S5,park),S6p=Object.assign(S6,park);
var S7=st({Oc:UP,Oh:OhA,Hh:HhF},ethyl(OeF),hydronium(Hw7,OhA));
var HwF=G.add(OhA,G.sc(n([-0.1,-1,0]),HL)), S8=st({Oc:UP,Oh:OhA,Hh:HhF},ethyl(OeF),(function(){var Ow=[1.45,-2.15,0],hs=[G.add(Ow,G.sc(n([0.75,-0.65,0]),HL)),G.add(Ow,G.sc(n([-0.95,-0.3,0]),HL))];return {Hw:HwF,Ow:Ow,Hw1:hs[0],Hw2:hs[1]};})());

var atoms={Cc:{el:'C',label:''},Ca:{el:'C',label:''},Cb:{el:'C',label:''},Cd:{el:'C',label:''},Oc:{el:'O'},Oe:{el:'O'},Oh:{el:'O'},Hh:{el:'H'},
  Ce1:{el:'C',label:''},Ce2:{el:'C',label:''},Ow:{el:'O'},Hw:{el:'H'},Hw1:{el:'H'},Hw2:{el:'H'}};
['ha1','ha2','hb1','hb2','hd0','hd1','hd2','he1','he2','hf0','hf1','hf2'].forEach(function(h){atoms[h]={el:'H',skel:false};});
function bonds(o){ /* o: {CO, CcOh, CcOe, OhHh, OeHh, OhHw, OwHw} */
  return [['Cc','Ca',1],['Ca','Cb',1],['Cb','Cd',1],['Cc','Oc',o.CO,{stereo:1}],['Cc','Oh',o.CcOh,{stereo:1}],['Cc','Oe',o.CcOe],['Hh','Oh',o.OhHh],['Hh','Oe',o.OeHh],
    ['Ce1','Oe',1],['Ce1','Ce2',1],['Hw','Oh',o.OhHw],['Hw','Ow',o.OwHw],['Hw1','Ow',1],['Hw2','Ow',1],
    ['Ca','ha1',1],['Ca','ha2',1],['Cb','hb1',1],['Cb','hb2',1],['Cd','hd0',1],['Cd','hd1',1],['Cd','hd2',1],
    ['Ce1','he1',1],['Ce1','he2',1],['Ce2','hf0',1],['Ce2','hf1',1],['Ce2','hf2',1]];}
var H3O=['Ow','Hw','Hw1','Hw2'];
var B0={CO:2,CcOh:0,CcOe:1,OhHh:1,OeHh:0,OhHw:0,OwHw:1}, B2=Object.assign({},B0,{CO:1,CcOh:1}), B4=Object.assign({},B0,{CcOh:1,CcOe:0}),
    B6=Object.assign({},B4,{OhHh:0,OeHh:1}), B8=Object.assign({},B6,{OhHw:1,OwHw:0});
function chem(s){var o='',sh=0;s.replace(/([^_^]+)|_(\d+)|\^([+−-])/g,function(m,t,sb,sp){if(t!==undefined){o+='<tspan dy="'+(-sh)+'">'+t+'</tspan>';sh=0;}else if(sb){o+='<tspan font-size="70%" dy="'+(3-sh)+'">'+sb+'</tspan>';sh=3;}else{o+='<tspan font-size="70%" dy="'+(-6-sh)+'">'+sp+'</tspan>';sh=-6;}return '';});return o;}
var nEs={text:'ethyl butanoate',x:250};

window.MECHANISM={
  meta:{kicker:'Mechanism · Ch 20',title:'Saponification: basic ester hydrolysis',
    equation:'ethyl butanoate &nbsp;<span class="cond">—1. NaOH, H<sub>2</sub>O &nbsp;2. H<sub>3</sub>O<sup>+</sup>→</span>&nbsp; butanoic acid + ethanol',
    crumbs:'Organic Chemistry II &nbsp;›&nbsp; Ch 20 Carboxylic Acids and Derivatives &nbsp;›&nbsp; <b>Saponification mechanism</b>',aria:'Animated mechanism of saponification of ethyl butanoate with hydroxide through a tetrahedral intermediate, followed by acid workup'},
  view:{width:800,height:430,S:80,cx:345,cy:175,nameY:414,yaw:0,pitch:0},
  atoms:atoms,
  states:[
    {pos:S0p,bonds:bonds(B0),hide:H3O,lp:{Oc:2,Oe:2,Oh:3},charges:[['Oh','-']],names:[nEs,{text:chem('HO^− (Na^+)'),x:560}]},
    {pos:S1p,bonds:bonds(B0),hide:H3O,lp:{Oc:2,Oe:2,Oh:3},charges:[['Oh','-']],polarity:[['Cc','+'],['Oc','-']],glow:['Cc'],names:[{text:'ester + hydroxide',x:400}],
     arrows:[{from:'lp:Oh',to:'atom:Cc',bend:-1,h:.5,title:'Arrow 1: hydroxide adds to the C=O carbon',ok:'Arrow 1 is right: the O⁻ lone pair attacks the δ+ carbonyl carbon.'},
             {from:'bond:Cc-Oc',to:'atom:Oc',bend:-1,h:.6,title:'Arrow 2: the C=O π electrons move onto oxygen',ok:'Arrow 2 is right: the π bond breaks and its electrons go to O.'}]},
    {pos:S2p,bonds:bonds(B2),hide:H3O,lp:{Oc:3,Oe:2,Oh:2},charges:[['Oc','-']],glow:['Cc'],names:[{text:'tetrahedral intermediate',x:400}]},
    {pos:S2p,bonds:bonds(B2),hide:H3O,lp:{Oc:3,Oe:2,Oh:2},charges:[['Oc','-']],glow:['Oe'],names:[{text:'tetrahedral intermediate',x:400}],
     arrows:[{from:'lp:Oc',to:'bond:Cc-Oc',bend:1,h:.7,title:'Arrow 1: the O⁻ lone pair re-forms the C=O',ok:'Arrow 1 is right: the lone pair comes back down and makes C=O again.'},
             {from:'bond:Cc-Oe',to:'atom:Oe',bend:1,h:.6,title:'Arrow 2: ethoxide is pushed out',ok:'Arrow 2 is right: the C–O electrons leave with the ethoxide oxygen.'}]},
    {pos:S4p,bonds:bonds(B4),hide:H3O,lp:{Oc:2,Oe:3,Oh:2},charges:[['Oe','-']],glow:['Oe'],names:[{text:'butanoic acid',x:300},{text:'ethoxide',x:640}]},
    {pos:S5p,bonds:bonds(B4),hide:H3O,lp:{Oc:2,Oe:3,Oh:2},charges:[['Oe','-']],glow:['Hh'],names:[{text:'acid + ethoxide',x:400}],
     arrows:[{from:'lp:Oe',to:'atom:Hh',bend:1,h:.5,title:'Arrow 1: ethoxide takes the acid’s proton',ok:'Arrow 1 is right: ethoxide is a strong base and the acid is acidic.'},
             {from:'bond:Hh-Oh',to:'atom:Oh',bend:1,h:.55,title:'Arrow 2: the O–H electrons stay on the acid oxygen',ok:'Arrow 2 is right: the O–H electrons stay on oxygen, giving the carboxylate.'}]},
    {pos:S6p,bonds:bonds(B6),hide:H3O,lp:{Oc:2,Oe:2,Oh:3},charges:[['Oh','-']],glow:['Oh'],names:[{text:chem('butanoate (Na^+)'),x:300},{text:'ethanol',x:650}]},
    {pos:S7,bonds:bonds(B6),lp:{Oc:2,Oe:2,Oh:3,Ow:1},charges:[['Oh','-'],['Ow','+']],glow:['Hw'],names:[{text:chem('butanoate + H_3O^+ (workup)'),x:380},{text:'ethanol',x:680}],
     arrows:[{from:'lp:Oh',to:'atom:Hw',bend:-1,h:.5,title:'Arrow 1: the carboxylate takes a proton from H₃O⁺',ok:'Arrow 1 is right: in the acid workup the carboxylate is the base.'},
             {from:'bond:Hw-Ow',to:'atom:Ow',bend:-1,h:.55,title:'Arrow 2: the H–O electrons stay on water',ok:'Arrow 2 is right: the H–O electrons go back to oxygen, leaving water.'}]},
    {pos:S8,bonds:bonds(B8),lp:{Oc:2,Oe:2,Oh:2,Ow:2},glow:['Oh'],names:[{text:'butanoic acid',x:300},{text:chem('H_2O'),x:500},{text:'ethanol',x:680}]}
  ],
  steps:[
    {t:'Reactants',b:'<p><b>Ethyl butanoate</b>, an ester, and <b>hydroxide</b> from NaOH (Na<sup>+</sup> just watches).</p><p>Acid derivatives react by <b>nucleophilic acyl substitution</b>: add to the C=O, then kick out the leaving group.</p>'},
    {t:'Step 1: add (attack the C=O)',b:'<p><b>Arrow 1:</b> HO⁻ attacks the δ+ carbonyl carbon. <b>Arrow 2:</b> the C=O π electrons move onto oxygen.</p>'},
    {t:'Tetrahedral intermediate',b:'<p>The carbonyl carbon is now sp<sup>3</sup>, with four groups: the chain, O⁻, the new OH and the OEt.</p>'},
    {t:'Step 2: eliminate (kick out EtO⁻)',b:'<p><b>Arrow 1:</b> the O⁻ lone pair comes back down to re-form C=O. <b>Arrow 2:</b> the C–OEt bond breaks and <b>ethoxide</b> leaves.</p><p>Addition, then elimination: the C=O is back, with OH in place of OEt.</p>'},
    {t:'Acid + ethoxide',b:'<p>A carboxylic acid (pK<sub>a</sub> about 5) sits next to ethoxide, a strong base (ethanol’s pK<sub>a</sub> is about 16).</p>'},
    {t:'Step 3: proton transfer',b:'<p><b>Arrow 1:</b> ethoxide takes the acid’s O–H proton. <b>Arrow 2:</b> the O–H electrons stay on oxygen.</p><p>This step is hugely downhill, so saponification <b>can’t reverse</b>. It also uses up the base: a full equivalent of NaOH is needed.</p>'},
    {t:'Carboxylate salt',b:'<p>After step 3 the flask holds <b>sodium butanoate</b> (a carboxylate salt) and <b>ethanol</b>. The acid isn’t there yet.</p><p class="note">Common mistake: stopping here. The answer needs a second step, H<sub>3</sub>O<sup>+</sup>.</p>'},
    {t:'Step 4: acid workup',b:'<p><b>Arrow 1:</b> the carboxylate O⁻ takes a proton from H<sub>3</sub>O<sup>+</sup>. <b>Arrow 2:</b> the H–O electrons stay on water.</p><p>Either O of the carboxylate could take it: by resonance they are the same.</p>'},
    {t:'Products',b:'<p><b>Butanoic acid</b> + <b>ethanol</b>. Overall: the ester’s OEt was swapped for OH.</p><p class="note">Under acid (H<sub>2</sub>O, H<sup>+</sup>) the same hydrolysis is reversible, the reverse of Fischer esterification.</p>'}
  ],
  energy:{points:[{t:0,E:0,label:'reactants',below:true},{t:1,E:0},{t:1.5,E:.8,ts:true,label:'TS ‡'},{t:2,E:.5,label:'tetrahedral',small:true},{t:3,E:.5},{t:3.5,E:.65,ts:true},{t:4,E:.3},{t:5,E:.3},{t:5.5,E:.38,ts:true},{t:6,E:-.6,label:'carboxylate',small:true},{t:7,E:-.6},{t:7.5,E:-.45,ts:true},{t:8,E:-.7,label:'acid',below:true}],
    note:'',foot:'Losing the acid proton (step 3) is steeply downhill: no way back.'},
  practice:{mistakes:{
    1:{'lp:Oh>atom:Oc':'Hydroxide attacks the carbonyl carbon, not the oxygen.',
       'lp:Oh>atom:Ce1':'This isn’t S<sub>N</sub>2 on the ethyl group: hydroxide adds to the C=O carbon.',
       'bond:Cc-Oe>*':'Not yet: first add to the C=O, then the leaving group leaves (addition, then elimination).',
       'bond:Cc-Oc>atom:Cc':'The π electrons move onto the oxygen.'},
    3:{'bond:Cc-Oh>*':'Kicking out OH⁻ just goes back to the ester. Here ethoxide leaves.',
       'lp:Oc>atom:Cc':'Aim at the C–O bond: the lone pair re-forms the C=O π bond.',
       'bond:Cc-Oe>atom:Cc':'The C–O electrons leave with the ethoxide oxygen.',
       'lp:Oh>*':'The OH doesn’t push here; the O⁻ lone pair re-forms the C=O.'},
    5:{'lp:Oe>atom:Cc':'Ethoxide is a strong base: it takes the acid’s O–H proton, which is much faster.',
       'lp:Oe>atom:Oh':'Ethoxide takes the H, not the oxygen.',
       'bond:Hh-Oh>atom:Hh':'The O–H electrons stay on oxygen; only the proton moves.'},
    7:{'lp:Oc>atom:Hw':'Either O works in real life (resonance makes them the same); here use the O⁻ next to H₃O⁺.',
       'lp:Oh>atom:Ow':'Take the H of H₃O⁺, not its oxygen.',
       'bond:Hw-Ow>atom:Hw':'The H–O electrons stay on water’s oxygen; only the proton moves.'}}}
};
})();
