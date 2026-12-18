/* Reaction schemes for the mechanism cards (fix list #19): reactant → product with the reagents over the arrow,
   in the ```mol language of src/lib/mol.js (drawing rules: flat rings, wedge = toward you, hash = away).
   Meaning colors as in lessons: red = leaving group and the bond that breaks, blue = incoming nucleophile and the
   bond it forms, violet = new π bond. Keep each scheme the same reaction (and stereochemistry) as its animation.
   Kept out of mechanisms.js so the homepage data stays small. */
export const SCHEMES = {
  sn2: `alt: (R)-2-Bromobutane, with Br on a wedge, reacts with NaCN in DMSO to give (S)-2-methylbutanenitrile, with CN on a dash: the stereocenter is inverted.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from br a2 90 "Br"
bond a2>br
color br red
tint red a2-br
text 1.3 -0.85 "(R)" cap
arrow 3.05 0.35 4.75 0.35
text 3.9 0.8 "NaCN" num blue
text 3.9 -0.1 "DMSO" num
origin 5.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from cn b2 90 "CN"
bond b2:cn
color cn blue
tint blue b2-cn
text 1.3 -0.85 "(S)" cap`,

  'sn1-ring': `alt: 1-Bromo-1-methylcyclohexane reacts with water to give 1-methylcyclohexan-1-ol: OH replaces Br on the same ring carbon.
ring a 0 0 6 90
from am a1 150
from abr a1 30 "Br"
color abr red
tint red a1-abr
arrow 1.85 0.35 3.55 0.35
text 2.7 0.8 "H_{2}O" num blue
origin 5.4 0
ring b 0 0 6 90
from bm b1 150
from boh b1 30 "OH"
color boh blue
tint blue b1-boh`,

  'sn1-rearrangement': `alt: 2-Bromo-3-methylbutane reacts with water to give 2-methylbutan-2-ol: the OH ends up one carbon over from where Br was, because the carbocation rearranges.
at a 0 0
from b a 30
from c b 330
from d c 30
from m c 270
from br b 90 "Br"
color br red
tint red b-br
arrow 3.0 0.2 4.7 0.2
text 3.85 0.65 "H_{2}O" num blue
origin 5.6 0
at a2 0 0
from b2 a2 30
from c2 b2 330
from d2 c2 30
from m2 c2 240
from oh c2 300 "OH"
color oh blue
tint blue c2-oh`,

  e2: `alt: 2-Bromo-2-methylpropane (tert-butyl bromide) reacts with sodium ethoxide in ethanol to give 2-methylpropene: Br and a neighboring H are removed and a C=C double bond forms.
at c 0 0
from br c 90 "Br"
from m1 c 180
from m2 c 0
from m3 c 270
color br red
tint red c-br
arrow 1.55 0.35 3.45 0.35
text 2.5 0.8 "NaOEt" num
text 2.5 -0.1 "EtOH" num
origin 4.9 -0.2
at d 0 0
from d1 d 210
from d2 d 330
from dc d 90
bond d=dc
tint violet d-dc`,

  e1: `alt: 1-Bromo-1-methylcyclohexane heated in water gives 1-methylcyclohexene: Br and a hydrogen on the next ring carbon are lost and a ring C=C double bond forms.
ring a 0 0 6 90
from am a1 150
from abr a1 30 "Br"
color abr red
tint red a1-abr
arrow 1.85 0.35 3.55 0.35
text 2.7 0.8 "H_{2}O" num
text 2.7 -0.1 "heat" num
origin 5.4 0
ring b 0 0 6 90
from bm b1 90
bond b1=b2
tint violet b1-b2`,
  'acid-hydration': `alt: 1-Methylcyclohexene with water and catalytic sulfuric acid gives 1-methylcyclohexan-1-ol: the OH goes on the carbon that holds the methyl (Markovnikov).
ring a 0 0 6 90
bond a1=a2
from am a1 90
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "H_{2}O" num blue
text 2.85 -0.1 "H_{2}SO_{4} (cat.)" num
origin 5.7 0
ring b 0 0 6 90
from bm b1 150
from boh b1 30 "OH"
color boh blue
tint blue b1-boh`,

  oxymercuration: `alt: 1-Methylcyclohexene with mercuric acetate in water, then sodium borohydride, gives 1-methylcyclohexan-1-ol: the OH goes on the carbon that holds the methyl (Markovnikov), with no rearrangement.
ring a 0 0 6 90
bond a1=a2
from am a1 90
arrow 1.85 0.35 4.35 0.35
text 3.1 0.8 "1. Hg(OAc)_{2}, H_{2}O" num blue
text 3.1 -0.1 "2. NaBH_{4}" num
origin 6.2 0
ring b 0 0 6 90
from bm b1 150
from boh b1 30 "OH"
color boh blue
tint blue b1-boh`,

  halohydrin: `alt: 1-Methylcyclohexene with bromine in water gives trans-2-bromo-1-methylcyclohexan-1-ol: OH on the carbon with the methyl, Br on the next carbon, on opposite faces.
ring a 0 0 6 90
bond a1=a2
from am a1 90
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "Br_{2}" num blue
text 2.85 -0.1 "H_{2}O" num
origin 5.7 0
ring b 0 0 6 90
from bm b1 60
bond b1:bm
from boh b1 120 "OH"
bond b1>boh
from bbr b2 330 "Br"
bond b2:bbr
color boh blue
tint blue b1-boh
color bbr red
tint red b2-bbr`,

  epoxidation: `alt: Cyclohexene with mCPBA gives cyclohexene oxide: one oxygen bridges the two former alkene carbons as a three-membered ring.
ring a 0 0 6 90
bond a2=a3
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "mCPBA" num blue
origin 5.7 0
ring b 0 0 6 90
at bo 1.55 0 "O"
bond b2-bo
bond b3-bo
color bo blue
tint blue b2-bo b3-bo`,

  'oso4-dihydroxylation': `alt: Cyclohexene with osmium tetroxide, then sodium bisulfite and water, gives cis-cyclohexane-1,2-diol: both OH groups on wedges, on the same face.
ring a 0 0 6 90
bond a2=a3
arrow 1.85 0.35 4.45 0.35
text 3.15 0.8 "1. OsO_{4}" num blue
text 3.15 -0.1 "2. NaHSO_{3}, H_{2}O" num
origin 6.3 0
ring b 0 0 6 90
from bo1 b2 30 0.85 "OH"
bond b2>bo1
from bo2 b3 330 0.85 "OH"
bond b3>bo2
color bo1 blue
color bo2 blue
text 0 -1.9 "cis" cap`,

  ozonolysis: `alt: 2-Methylbut-2-ene with ozone then dimethyl sulfide is cut at the double bond into acetone and acetaldehyde: each alkene carbon becomes a C=O.
at a2 0 0
from a1 a2 210
from a3 a2 90
from a4 a2 330
bond a2=a4
from a5 a4 30
arrow 1.9 0.1 4.1 0.1
text 3.0 0.55 "1. O_{3}" num blue
text 3.0 -0.35 "2. (CH_{3})_{2}S" num
origin 5.4 0
at b2 0 -0.3
from b1 b2 210
from b3 b2 330
from bo b2 90 "O"
bond b2=bo
color bo blue
text 1.4 0 "+" num
origin 7.6 0
at c2 0 -0.3
from c1 c2 330
from co c2 90 "O"
bond c2=co
color co blue`,

  'chromic-acid': `alt: Cyclopentanol with sodium dichromate, sulfuric acid and water gives cyclopentanone: the C–OH becomes C=O.
ring a 0 0 5 90
from ao a2 0 0.85 "OH"
color ao red
tint red a2-ao
arrow 2.4 0.1 5.2 0.1
text 3.8 0.55 "Na_{2}Cr_{2}O_{7}" num blue
text 3.8 -0.35 "H_{2}SO_{4}, H_{2}O" num
origin 6.5 0
ring b 0 0 5 90
from bo b2 0 0.85 "O"
bond b2=bo
color bo blue
tint blue b2-bo`,

  'reductive-amination': `alt: Cyclohexanone with methylamine and acid, then sodium cyanoborohydride, gives N-methylcyclohexanamine: the C=O becomes C–NH–CH3.
ring a 0 0 6 90
from ao a1 90 0.85 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 1.9 0.35 4.5 0.35
text 3.2 0.8 "CH_{3}NH_{2}, H^{+}" num blue
text 3.2 -0.1 "NaBH_{3}CN" num
origin 6.3 0
ring b 0 0 6 90
from bn b1 90 0.85 "NH"
from bm bn 30 0.85
color bn blue
tint blue b1-bn`,

  'exhaustive-methylation': `alt: Pentan-2-amine with excess methyl iodide and potassium carbonate gives the trimethylammonium iodide: three methyl groups end up on the nitrogen.
at a1 0 0
from a2 a1 30
from an a2 90 "NH2"
from a3 a2 330
from a4 a3 30
from a5 a4 330
color an blue
arrow 4.3 0.1 7.3 0.1
text 5.8 0.55 "CH_{3}I (excess)" num red
text 5.8 -0.35 "K_{2}CO_{3}" num
origin 7.9 0
at b1 0 0
from b2 b1 30
from bn b2 90 "N(CH3)3"
charge bn + 0
from b3 b2 330
from b4 b3 30
from b5 b4 330
color bn blue
tint red b2-bn`,

  'hofmann-elimination': `alt: Pentan-2-amine with excess methyl iodide, then silver oxide, water and heat, gives pent-1-ene: the double bond forms toward the CH3 end, the less substituted side.
at a1 0 0
from a2 a1 30
from an a2 90 "NH2"
from a3 a2 330
from a4 a3 30
from a5 a4 330
color an red
tint red a2-an
arrow 4.3 0.1 7.3 0.1
text 5.8 0.55 "1. CH_{3}I (excess)" num blue
text 5.8 -0.35 "2. Ag_{2}O, H_{2}O, heat" num
origin 7.9 0
at b1 0 0
from b2 b1 30
bond b1=b2
from b3 b2 330
from b4 b3 30
from b5 b4 330
tint blue b1-b2`,

  'gabriel': `alt: Phthalimide with KOH, then 1-bromobutane, then hydrazine gives butan-1-amine: the butyl group ends up on a clean NH2 with no overalkylation.
origin 0.866 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
at ap2 2.683 0.809
at an 3.271 0 "NH"
at ap4 2.683 -0.809
bond a2-ap2
bond ap2-an
bond an-ap4
bond ap4-a3
from ao1 ap2 72 0.85 "O"
bond ap2=ao1
from ao2 ap4 288 0.85 "O"
bond ap4=ao2
color an blue
arrow 4.4 0 7.6 0
text 6.0 1.2 "1. KOH" num
text 6.0 0.4 "2. CH_{3}(CH_{2})_{3}Br" num blue
text 6.0 -0.55 "3. H_{2}NNH_{2}" num
origin 8.1 -0.25
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from ch c4 330 "NH2"
color ch blue
tint blue c4-ch`,

  'cyclic-hemiacetal': `alt: 4-Hydroxybutanal with a trace of acid closes into a five-membered ring: the OH adds to the C=O, giving a cyclic hemiacetal with an OH on the carbon next to the ring oxygen.
at a1 0 0
from ao a1 90 "O"
bond a1=ao
from a2 a1 330
from a3 a2 30
from a4 a3 330
from ah a4 30 "OH"
color ao ah red
tint red a1-ao
arrow 4.4 0.2 6.4 0.2 eq
text 5.4 0.65 "H_{3}O^{+} (cat.)" num
at r1 7.9 0.851
at r2 8.709 0.263 "O"
at r3 8.4 -0.688
at r4 7.4 -0.688
at r5 7.091 0.263
bond r1-r2
bond r2-r3
bond r3-r4
bond r4-r5
bond r5-r1
from rh r1 90 0.8 "OH"
color r2 rh red
tint red r1-r2`,

  'dcc-coupling': `alt: A carboxylic acid R–CO2H and an amine H2N–R′ with DCC give the amide R–CO–NH–R′: the acid's OH is replaced by the amine's N.
at r 0 0 "R"
from c r 30
from o c 90 "O"
bond c=o
from x c 330 "OH"
color x red
tint red c-x
text 2.9 0 "+" bold
at n 3.85 0 "H2N"
from n2 n 0 "R′"
color n blue
arrow 5.65 0 7.35 0
text 6.5 0.4 "DCC" num
origin 7.95 0
at s 0 0 "R"
from sc s 30
from so sc 90 "O"
bond sc=so
from sn sc 330 "NH"
from sr sn 30 "R′"
color sn blue
tint blue sc-sn`,

  'hbr-addition': `alt: 2-Methylpropene reacts with HBr to give 2-bromo-2-methylpropane: H adds to the CH2 end and Br to the carbon with two methyls (Markovnikov).
at d 0 -0.2
from d1 d 210
from d2 d 330
from dc d 90
bond d=dc
tint violet d-dc
arrow 1.55 0.35 3.45 0.35
text 2.5 0.8 "HBr" num blue
origin 4.9 0
at c 0 0
from br c 90 "Br"
from m1 c 180
from m2 c 0
from m3 c 270
color br blue
tint blue c-br`,
  'br2-addition': `alt: Cyclohexene reacts with Br2 in CH2Cl2 to give trans-1,2-dibromocyclohexane: one Br on a wedge and the neighboring Br on a dash (anti addition).
ring a 0 0 6 90
bond a1=a2
tint violet a1-a2
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "Br_{2}" num blue
text 2.85 -0.1 "CH_{2}Cl_{2}" num
origin 5.7 0
ring b 0 0 6 90
from x1 b1 90 "Br"
bond b1>x1
from x2 b2 30 "Br"
bond b2:x2
color x1 x2 blue
text 0 -1.6 "trans (racemic)" cap`,
  hydroboration: `alt: 1-Methylcyclohexene reacts with BH3 then H2O2 and NaOH to give trans-2-methylcyclohexanol: OH on a wedge on the carbon next to the one with the methyl, which is on a dash (anti-Markovnikov, syn addition).
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
tint violet a1-a2
arrow 1.85 0.35 4.35 0.35
text 3.1 0.8 "1. BH_{3}·THF" num blue
text 3.1 -0.1 "2. H_{2}O_{2}, NaOH" num
origin 6.2 0
ring b 0 0 6 90
from bs0 b1 90 0.85
bond b1:bs0
from bs1 b2 30 0.85 "OH"
bond b2>bs1
color bs1 blue
text 0 -1.6 "trans (racemic)" cap`,
  'peroxide-hbr': `alt: 2-Methylpropene reacts with HBr and a peroxide (ROOR) under light to give 1-bromo-2-methylpropane: Br adds to the CH2 end, the less substituted carbon (anti-Markovnikov).
at d 0 -0.2
from d1 d 210
from d2 d 330
from dc d 90
bond d=dc
tint violet d-dc
arrow 1.55 0.35 3.45 0.35
text 2.5 0.8 "HBr" num blue
text 2.5 -0.1 "ROOR, hν" num
origin 4.9 0
at c 0 -0.3
from m1 c 210
from m2 c 330
from ch c 90
from br ch 30 "Br"
color br blue
tint blue ch-br`,
  'double-elimination': `alt: 2,3-Dibromopentane reacts with two equivalents of sodium amide to give pent-2-yne: both bromines and two hydrogens are removed.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from bx a2 90 0.8 "Br"
from by a3 270 0.8 "Br"
color bx red
color by red
arrow 4.0 0.2 5.8 0.2
text 4.9 0.65 "2 NaNH_{2}" num blue
origin 6.4 0
at p1 0 0
from p2 p1 0
from p3 p2 0
bond p2#p3
from p4 p3 0
from p5 p4 30
tint blue p2#p3`,

  'acetylide-alkylation': `alt: Propyne reacts with NaNH2 and then bromoethane to give pent-2-yne; the new carbon-carbon bond joins the alkyne to the ethyl group.
at a1 0 0
from a2 a1 0
from a3 a2 0
bond a2#a3
from ah a3 0 0.85 "H"
color ah orange
arrow 3.3 0 5.6 0
text 4.45 0.45 "1. NaNH_{2}" num orange
text 4.45 -0.4 "2. CH_{3}CH_{2}Br" num blue
origin 6.2 0
at b1 0 0
from b2 b1 0
from b3 b2 0
bond b2#b3
from b4 b3 0
from b5 b4 60
tint blue b3-b4 b4-b5`,
  'dissolving-metal': `alt: Pent-2-yne with sodium in liquid ammonia gives (E)-pent-2-ene, the trans alkene.
at s1 0 0
from s2 s1 0
from s3 s2 0
bond s2#s3
from s4 s3 0
from s5 s4 30
arrow 4.5 0.2 6.3 0.2
text 5.4 0.65 "Na, NH_{3}(l)" num blue
origin 6.9 0
at w1 0 0
from w2 w1 30
from w3 w2 330
bond w2=w3
from w4 w3 30
from w5 w4 330
tint blue w2=w3`,

  'keto-enol': `alt: The enol prop-1-en-2-ol, with OH on the carbon of a C=C, rearranges with acid to propanone (acetone), a ketone.
at e 0 0
from em e 210
from ec e 330
bond e=ec
from eo e 90 "OH"
tint violet e-ec
arrow 1.4 0.3 3.2 0.3
text 2.3 0.75 "H_{3}O^{+}" num blue
origin 4.6 0
at k 0 0
from km k 210
from kc k 330
from ko k 90 "O"
bond k=ko
tint violet k-ko`,
  'alcohol-hbr': `alt: Butan-1-ol reacts with HBr to give 1-bromobutane: Br replaces the OH.
at a 0 0
from b a 30
from c b 330
from d c 30
from oh d 330 "OH"
color oh red
tint red d-oh
arrow 4.0 0.2 5.6 0.2
text 4.8 0.65 "HBr" num blue
origin 6.4 0
at a2 0 0
from b2 a2 30
from c2 b2 330
from d2 c2 30
from br d2 330 "Br"
color br blue
tint blue d2-br`,

  pbr3: `alt: (R)-Pentan-2-ol reacts with PBr3 to give (S)-2-bromopentane: Br replaces the OH with inversion, so the wedged OH becomes a dashed Br.
at a 0 0
from b a 30
from c b 330
from d c 30
from e d 330
from oh b 90 "OH"
bond b>oh
color oh red
tint red b-oh
arrow 3.9 0.2 5.5 0.2
text 4.7 0.65 "PBr_{3}" num blue
origin 6.1 0
at a2 0 0
from b2 a2 30
from c2 b2 330
from d2 c2 30
from e2 d2 330
from br b2 90 "Br"
bond b2:br
color br blue
tint blue b2-br`,

  dehydration: `alt: 2-Methylbutan-2-ol with sulfuric acid and heat gives 2-methylbut-2-ene: the OH and an H on the neighboring carbon leave as water and a C=C forms.
at a 0 0
from b a 30
from c b 330
from d c 30
from m b 90
from oh b 150 "OH"
color oh red
tint red b-oh
arrow 3.0 0.2 4.9 0.2
text 3.95 0.65 "H_{2}SO_{4}" num blue
text 3.95 -0.25 "heat" num
origin 5.6 0
at a2 0 0
from b2 a2 30
from c2 b2 330
bond b2=c2
from d2 c2 30
from m2 b2 90
tint blue b2=c2`,

  'nabh4-reduction': `alt: Butan-2-one reacts with NaBH4 in methanol to give butan-2-ol as a racemic mixture; the new H is on the former carbonyl carbon.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a2 90 "O"
bond a2=ao
arrow 3.0 0.3 5.0 0.3
text 4.0 0.75 "NaBH_{4}" num blue
text 4.0 -0.15 "CH_{3}OH" num
origin 5.6 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b2 90 "OH"
from bh b2 150 0.85 "H"
color bh blue
text 1.3 -1.1 "racemic" cap`,
  'grignard-addition': `alt: Propanone reacts with methylmagnesium bromide and then water to give 2-methylpropan-2-ol; the new methyl group sits on the former carbonyl carbon.
at a1 0 0
from a2 a1 30
from a3 a2 330
from ao a2 90 "O"
bond a2=ao
arrow 2.3 0.3 4.6 0.3
text 3.45 0.75 "1. CH_{3}MgBr" num blue
text 3.45 -0.15 "2. H_{2}O" num
origin 5.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b2 90 "OH"
from b4 b2 30
tint blue b2-b4`,
  williamson: `alt: Butan-2-ol reacts with NaH and then bromoethane to give 2-ethoxybutane: the alcohol oxygen ends up bonded to the ethyl group.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a2 90 "OH"
arrow 2.9 0.3 5.5 0.3
text 4.2 0.75 "1. NaH" num
text 4.2 -0.1 "2. CH_{3}CH_{2}Br" num blue
origin 6.0 0
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30
from po p2 90 "O"
from pe1 po 30
from pe2 pe1 330
color pe1 blue
tint blue po-pe1`,
  'ether-cleavage': `alt: tert-Butyl ethyl ether reacts with HBr to give 2-bromo-2-methylpropane and ethanol: the bond to the tertiary carbon breaks.
at t1 0 0
from t2 t1 30
from t3 t2 90
from t4 t2 270
from o t2 330 "O"
color o red
from e1 o 30
from e2 e1 330
tint red t2-o
arrow 3.9 0.2 5.5 0.2
text 4.7 0.65 "HBr" num blue
origin 6.1 0
at u1 0 0
from u2 u1 30
from u3 u2 90
from u4 u2 270
from br u2 330 "Br"
color br blue
tint blue u2-br
origin 0 0
text 9.0 0.1 "+" bold
origin 9.5 0
at h1 0 0
from h2 h1 30
from ho h2 330 "OH"
color ho red`,

  'epoxide-opening': `alt: 2-Ethyloxirane reacts with sodium methoxide and then water to give 1-methoxybutan-2-ol; the methoxy group adds to the less hindered CH2 carbon.
at e2 0 0
at e3 1 0
at eo 0.5 0.87 "O"
bond e2-e3
bond e2-eo
bond e3-eo
from e1 e2 210
from e0 e1 150
arrow 1.9 0.3 4.1 0.3
text 3.0 0.75 "1. NaOCH_{3}" num blue
text 3.0 -0.15 "2. H_{2}O" num
origin 5.6 0
at f2 0 0
from f3 f2 330
from fo f3 30 "O"
from fm fo 330
from f1 f2 210
from f0 f1 150
from fh f2 90 0.85 "OH"
color fo blue
tint blue f3-fo fo-fm`,
  'radical-bromination': `alt: 2-Methylpropane reacts with bromine and light to give 2-bromo-2-methylpropane; Br replaces the single tertiary hydrogen.
at m 0 0
from m1 m 90 0.9
from m2 m 210 0.9
from m3 m 330 0.9
arrow 1.4 0 3.4 0
text 2.4 0.45 "Br_{2}" num blue
text 2.4 -0.4 "hν" num
origin 4.8 0
at n 0 0
from n1 n 90 0.9
from n2 n 210 0.9
from n3 n 330 0.9
from nb n 270 0.9 "Br"
color nb blue`,
  'nbs-allylic': `alt: Cyclohexene reacts with NBS and light to give 3-bromocyclohexene: Br replaces an H on the carbon next to the double bond.
ring a 0 0 6 90
bond a1=a2
tint violet a1-a2
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "NBS" num blue
text 2.85 -0.1 "hν" num
origin 5.7 0
ring b 0 0 6 90
bond b1=b2
from bb b3 330 "Br"
color bb blue
tint blue b3-bb`,
  'epoxide-opening-acid': `alt: 2-Ethyl-2-methyloxirane reacts with methanol and sulfuric acid to give 2-methoxy-2-methylbutan-1-ol; the methoxy group adds to the more substituted carbon.
at e2 0 0
at e3 1 0
at eo 0.5 0.87 "O"
bond e2-e3
bond e2-eo
bond e3-eo
from em e2 270 0.9
from e1 e2 180
from e0 e1 240
arrow 1.9 0.3 4.3 0.3
text 3.1 0.75 "CH_{3}OH" num blue
text 3.1 -0.15 "H_{2}SO_{4}" num
origin 6.0 0
at f2 0 0
from f3 f2 0
from fo f3 60 0.85 "OH"
from fx f2 90 0.85 "O"
from fm fx 30
from fq f2 270 0.9
from f1 f2 180
from f0 f1 240
color fx blue
tint blue f2-fx fx-fm`,
  'diene-hbr': `alt: Isoprene reacts with HBr to give the 1,4-product, 1-bromo-3-methylbut-2-ene, in which H and Br have added to the two ends and the C=C has moved to the middle.
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
bond a3=a4
from am a2 90
arrow 3.0 0.2 4.6 0.2
text 3.8 0.65 "HBr" num blue
origin 5.2 0
at p1 0 0
from p2 p1 30
from p3 p2 330
bond p2=p3
from p4 p3 30
from pm p2 90
from pb p4 330 "Br"
color pb blue
tint blue p4-pb`,

  'diels-alder': `alt: Buta-1,3-diene in the s-cis shape and methyl acrylate react with heat to give methyl cyclohex-3-ene-1-carboxylate; the two new sigma bonds close a six-membered ring.
at d1 0.6 1.0
at d6 -0.266 0.5
at d5 -0.266 -0.5
at d4 0.6 -1.0
bond d1=d6
bond d6-d5
bond d5=d4
text 1.6 0 "+" bold
at e2 2.366 0.5
at e3 2.366 -0.5
bond e2=e3
from ex2 e2 30
from eo ex2 90 "O"
bond ex2=eo
from ex ex2 330 "O"
from em ex 30
color eo red
color ex red
arrow 5.0 0.2 6.6 0.2
text 5.8 0.65 "heat" num
origin 8.0 0
ring r 0 0 6 90
bond r5=r6
from rc r2 30
from ro rc 90 "O"
bond rc=ro
from rx rc 330 "O"
from rm rx 30
color ro red
color rx red
tint blue r1-r2 r3-r4`,

  'eas-bromination': `alt: Benzene reacts with bromine and iron tribromide to give bromobenzene: Br replaces one H on the ring.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
arrow 1.85 0.35 3.85 0.35
text 2.85 0.8 "Br_{2}" num blue
text 2.85 -0.1 "FeBr_{3}" num
origin 5.7 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bb b2 30 "Br"
color bb blue
tint blue b2-bb`,
  benzyne: `alt: 4-Chlorotoluene reacts with sodium amide in liquid ammonia through benzyne to give 4-methylaniline (plus 3-methylaniline).
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from acl a1 90 "Cl"
from am a4 270
color acl red
tint red a1-acl
arrow 1.85 0.35 4.15 0.35
text 3.0 0.8 "NaNH_{2}" num blue
text 3.0 -0.1 "NH_{3}(l)" num
origin 6.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bn b1 90 "NH2"
from bm b4 270
color bn blue
tint blue b1-bn`,
  'fc-alkylation': `alt: Benzene reacts with 1-chloropropane and aluminum chloride to give isopropylbenzene: the chain attaches through its middle carbon because the cation rearranges.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
arrow 1.85 0.35 4.75 0.35
text 3.3 0.8 "CH_{3}CH_{2}CH_{2}Cl" num blue
text 3.3 -0.1 "AlCl_{3}" num
origin 6.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bc b2 30
from bm1 bc 90
from bm2 bc 330
color bc blue
tint blue b2-bc`,
  'fc-acylation': `alt: Benzene reacts with acetyl chloride and aluminum chloride to give acetophenone: an acetyl group (C=O with a methyl) replaces one H on the ring.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
arrow 1.85 0.35 4.15 0.35
text 3.0 0.8 "CH_{3}COCl" num blue
text 3.0 -0.1 "AlCl_{3}" num
origin 6.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bc b2 30
from bo bc 90 "O"
bond bc=bo
from bm bc 330
color bo blue
tint blue b2-bc`,
  nitration: `alt: Benzene reacts with nitric acid and sulfuric acid to give nitrobenzene: a nitro group replaces one H on the ring.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
arrow 1.85 0.35 4.15 0.35
text 3.0 0.8 "HNO_{3}" num blue
text 3.0 -0.1 "H_{2}SO_{4}" num
origin 6.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bn b2 30 "NO2"
color bn blue
tint blue b2-bn`,
  sulfonation: `alt: Benzene reacts with fuming sulfuric acid (SO3 in H2SO4) to give benzenesulfonic acid: SO3H replaces one H on the ring.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
arrow 1.85 0.35 4.15 0.35
text 3.0 0.8 "SO_{3}" num blue
text 3.0 -0.1 "H_{2}SO_{4}" num
origin 6.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs b2 30 "SO3H"
color bs blue
tint blue b2-bs`,
  snar: `alt: 1-Chloro-4-nitrobenzene reacts with sodium methoxide to give 1-methoxy-4-nitrobenzene: OCH3 replaces the Cl para to the nitro group.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from acl a2 30 "Cl"
from an a5 210 "NO2"
color acl red
tint red a2-acl
arrow 2.4 0.35 4.4 0.35
text 3.4 0.8 "NaOCH_{3}" num blue
origin 7.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bo b2 30 "O"
from bm bo 330
from bn b5 210 "NO2"
color bo blue
tint blue b2-bo bo-bm`,
  'baeyer-villiger': `alt: Cyclopentanone with peroxyacetic acid gives a six-membered lactone, with an oxygen inserted between the carbonyl carbon and the ring.
at a1 0 0.851
at a2 0.809 0.263
at a3 0.5 -0.688
at a4 -0.5 -0.688
at a5 -0.809 0.263
bond a1-a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5-a1
from ao a1 90 "O"
bond a1=ao
arrow 1.4 0.1 3.8 0.1
text 2.6 0.55 "CH_{3}CO_{3}H" num blue
at l1 5.0 0.866
at l2 6.0 0.866 "O"
at l3 6.5 0
at l4 6.0 -0.866
at l5 5.0 -0.866
at l6 4.5 0
bond l1-l2
bond l2-l3
bond l3-l4
bond l4-l5
bond l5-l6
bond l6-l1
from lo l1 120 "O"
bond l1=lo
color l2 blue`,
  'wolff-kishner': `alt: Acetophenone with hydrazine, then potassium hydroxide, water and heat, gives ethylbenzene: the C=O becomes CH2.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as a2 30 0.85
from ao as 90 "O"
bond as=ao
from am as 330
mark as
arrow 3.0 0.1 6.6 0.1
text 4.8 0.55 "1. H_{2}NNH_{2}" num blue
text 4.8 -0.35 "2. KOH, H_{2}O, heat" num
origin 8.2 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs b2 30 0.85
from bm bs 330
tint blue b2-bs bs-bm
text 2.75 0.1 "+ N_{2}" num`,
  'amide-hydrolysis': `alt: Butanamide with aqueous acid and heat gives butanoic acid plus ammonium ion: the NH2 is replaced by OH.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from an a4 330 "NH2"
color an blue
arrow 4.4 0.1 6.8 0.1
text 5.6 0.55 "H_{3}O^{+}" num blue
text 5.6 -0.35 "heat" num
origin 7.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bh b4 330 "OH"
color bh red
text 5.0 0.1 "+ NH_{4}^{+}" num`,
  'nitrile-hydrolysis': `alt: Butanenitrile with aqueous acid adds water to give butanamide, which with more acid and heat hydrolyzes to butanoic acid.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from an a4 30 "N"
bond a4#an
color an blue
arrow 4.4 0.1 6.4 0.1
text 5.4 0.55 "H_{3}O^{+}" num blue
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bn b4 330 "NH2"
color bn blue
color bo red`,
  'ester-hydrolysis': `alt: Ethyl butanoate with water and acid gives butanoic acid plus ethanol, reversibly: the OEt is replaced by OH.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from az a4 330 "O"
from ae1 az 30
from ae2 ae1 330
color az blue
tint blue az-ae1 ae1-ae2
arrow 5.3 0.1 7.9 0.1 eq
text 6.6 0.55 "H_{2}O, H^{+}" num blue
origin 8.6 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bh b4 330 "OH"
color bh red
text 4.95 0.1 "+ EtOH" num`,
  cyanohydrin: `alt: Cyclohexanone reacts reversibly with sodium cyanide and HCl to give a cyanohydrin: OH and CN on the same ring carbon.
ring a 0 0 6 0
from ao a1 0 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 2.5 0.35 4.8 0.35 eq
text 3.65 0.8 "NaCN" num blue
text 3.65 -0.1 "HCl" num
origin 6.9 0
ring b 0 0 6 0
from bo b1 315 "OH"
from bc b1 45
from bn bc 45 "N"
bond bc#bn
color bo red
color bn blue
tint blue b1-bc`,
  'imine-formation': `alt: Cyclohexanone reacts reversibly with methylamine and catalytic tosic acid to give an imine: the C=O becomes C=N with a methyl on nitrogen, and water is lost.
ring a 0 0 6 0
from ao a1 0 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 2.5 0.35 4.8 0.35 eq
text 3.65 0.8 "CH_{3}NH_{2}" num blue
text 3.65 -0.1 "TsOH (cat.)" num
origin 6.9 0
ring b 0 0 6 0
from bn b1 0 "N"
bond b1=bn
from bm bn 60
color bn blue
tint blue b1-bn bn-bm`,
  'enamine-formation': `alt: Cyclohexanone reacts reversibly with pyrrolidine, a cyclic secondary amine, and catalytic tosic acid to give an enamine: the ring now has a C=C with the pyrrolidine nitrogen on one end, and water is lost.
ring a 0 0 6 0
from ao a1 0 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 2.5 0.35 4.8 0.35 eq
text 3.65 0.8 "pyrrolidine" num blue
text 3.65 -0.1 "TsOH (cat.)" num
origin 6.9 0
ring b 0 0 6 0
bond b1=b2
from bn b1 0 "N"
from c2 bn -54
from c3 c2 18
from c4 c3 90
from c5 c4 162
bond c5-bn
color bn blue
tint blue b1-bn`,
  wittig: `alt: Cyclohexanone reacts with the ylide Ph3P=CH2 to give methylenecyclohexane: the C=O becomes C=CH2, and Ph3P=O is the by-product.
ring a 0 0 6 0
from ao a1 0 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 2.5 0.35 4.8 0.35
text 3.65 0.8 "Ph_{3}P=CH_{2}" num blue
origin 6.9 0
ring b 0 0 6 0
from bm b1 0
bond b1=bm
tint blue b1-bm`,
  'acetal-formation': `alt: Cyclohexanone reacts reversibly with two methanols and catalytic tosic acid to give an acetal: the carbonyl carbon now holds two OCH3 groups, and water is lost.
ring a 0 0 6 0
from ao a1 0 "O"
bond a1=ao
color ao red
tint red a1-ao
arrow 2.5 0.35 4.8 0.35 eq
text 3.65 0.8 "2 CH_{3}OH" num blue
text 3.65 -0.1 "TsOH (cat.)" num
origin 6.9 0
ring b 0 0 6 0
from b1o b1 40 "O"
from b1m b1o 0
from b2o b1 320 "O"
from b2m b2o 0
color b1o b2o blue
tint blue b1-b1o b1-b2o`,
  claisen: `alt: Two molecules of ethyl acetate react with sodium ethoxide, then acid, to give ethyl acetoacetate: the alpha carbon of one ester bonds to the carbonyl carbon of the other, which loses its ethoxy group.
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from ae a2 330 "O"
from a3 ae 30
from a4 a3 330
text 1.4 -1.3 "2 ×" num
arrow 3.9 0.35 6.1 0.35
text 5.0 0.8 "1. NaOEt" num blue
text 5.0 -0.1 "2. H_{3}O^{+}" num
origin 6.9 0
at b1 0 0
from b2 b1 30
from bo b2 90 "O"
bond b2=bo
from b3 b2 330
from b4 b3 30
from bp b4 90 "O"
bond b4=bp
from be b4 330 "O"
from b5 be 30
from b6 b5 330
tint blue b2-b3 b3-b4`,
  'alpha-bromination': `alt: 2-Methylcyclohexanone with bromine and acid gives 2-bromo-2-methylcyclohexanone: one bromine on the alpha carbon that already carries the methyl.
ring a 0 0 6 90
from ao a1 90 "O"
bond a1=ao
from am a2 30
mark a2
arrow 1.9 0.1 4.4 0.1
text 3.15 0.55 "Br_{2}" num blue
text 3.15 -0.35 "H_{3}O^{+}" num
origin 6.2 0
ring b 0 0 6 90
from bo b1 90 "O"
bond b1=bo
from bm b2 30
from bb b2 330 "Br"
color bb blue
tint blue b2-bb`,
  'lda-alkylation': `alt: 2-Methylcyclohexanone with LDA at minus 78 degrees, then bromoethane, gives 2-ethyl-6-methylcyclohexanone: the ethyl goes on the less substituted alpha carbon.
ring a 0 0 6 90
from ao a1 90 "O"
bond a1=ao
from am a2 30
mark a6
arrow 1.9 0.1 4.4 0.1
text 3.15 0.55 "1. LDA, −78 °C" num blue
text 3.15 -0.35 "2. CH_{3}CH_{2}Br" num
origin 6.8 0
ring b 0 0 6 90
from bo b1 90 "O"
bond b1=bo
from bm b2 30
from be b6 150
from bf be 90
tint blue b6-be be-bf`,
  'stork-enamine': `alt: The pyrrolidine enamine of cyclohexanone reacts with allyl bromide, then aqueous acid, to give 2-allylcyclohexanone: the allyl group goes on the alpha carbon.
ring a 0 0 6 90
bond a1=a6
at p1 0 2 "N"
at p2 0.809 2.588
at p3 0.5 3.539
at p4 -0.5 3.539
at p5 -0.809 2.588
bond a1-p1
bond p1-p2
bond p2-p3
bond p3-p4
bond p4-p5
bond p5-p1
mark a6
arrow 1.9 0.1 4.4 0.1
text 3.15 0.55 "1. CH_{2}=CHCH_{2}Br" num blue
text 3.15 -0.35 "2. H_{2}O, H^{+}" num
origin 6.8 0
ring b 0 0 6 90
from bo b1 90 "O"
bond b1=bo
from be b6 150
from bf be 90
from bg bf 150
bond bf=bg
tint blue b6-be be-bf bf-bg`,
  haloform: `alt: Acetophenone with excess bromine and sodium hydroxide, then acid, gives benzoic acid plus bromoform, CHBr3: the methyl carbon leaves.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as a2 30 0.85
from ao as 90 "O"
bond as=ao
from am as 330
mark am
arrow 3.3 0.1 7.3 0.1
text 5.3 0.55 "1. Br_{2} (excess), NaOH" num blue
text 5.3 -0.35 "2. H_{3}O^{+}" num
origin 8.9 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs b2 30 0.85
from bo bs 90 "O"
bond bs=bo
from bh bs 330 "OH"
color bh red
text 3.9 0.1 "+ CHBr_{3}" num`,
  decarboxylation: `alt: 3-Oxobutanoic acid, a beta-keto acid, with aqueous acid and heat gives propanone plus carbon dioxide: the CO2H group is replaced by H.
at a0 0 -0.25
from a1 a0 30
from ao a1 90 "O"
bond a1=ao
from a2 a1 330
from a3 a2 30
from a3o a3 90 "O"
bond a3=a3o
from a3h a3 330 "OH"
color a3o a3h red
tint red a2-a3
arrow 4.0 0.1 6.2 0.1
text 5.1 0.55 "H_{3}O^{+}" num blue
text 5.1 -0.35 "heat" num
origin 6.9 0
at b0 0 -0.25
from b1 b0 30
from bo b1 90 "O"
bond b1=bo
from b2 b1 330
tint blue b1-b2
text 2.6 0.1 "+ CO_{2}" num`,
  'michael-addition': `alt: Diethyl malonate adds to the beta carbon of but-3-en-2-one with sodium ethoxide, then acid, to give diethyl 2-(3-oxobutyl)malonate: the malonate carbon is bonded to the former beta carbon.
at mc 0 0
from ma mc 150 "EtO2{C}"
from mb mc 30 "CO2Et"
color mc blue
text 2.5 -0.05 "+" bold
at v1 3.1 -0.25
from v2 v1 30
bond v1=v2
from v3 v2 330
from vo v3 270 "O"
bond v3=vo
from v4 v3 30
mark v1
arrow 6.1 0.1 8.1 0.1
text 7.1 0.55 "1. NaOEt" num blue
text 7.1 -0.35 "2. H_{3}O^{+}" num
origin 10.8 0.2
at pc 0 0
from pa pc 210 "EtO2{C}"
from pb pc 90 "CO2Et"
from c1 pc 330
from c2 c1 30
from c3 c2 330
from co c3 270 "O"
bond c3=co
from c4 c3 30
color pc blue
tint blue pc-c1`,
  'grignard-ester': `alt: Ethyl butanoate reacts with two equivalents of methylmagnesium bromide, then acid workup, to give 2-methylpentan-2-ol: the ethoxy group is lost and two methyls add to the carbonyl carbon.
at a0 0 -0.25
from a1 a0 30
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from ae a3 330 "O"
from a4 ae 30
from a5 a4 330
color ao red
tint red a3-ae
arrow 5.6 0.1 7.9 0.1
text 6.75 0.55 "1. 2 CH_{3}MgBr" num blue
text 6.75 -0.35 "2. H_{3}O^{+}" num
origin 8.6 0
at b0 0 -0.25
from b1 b0 30
from b2 b1 330
from b3 b2 30
from bo b3 90 "OH"
from bm1 b3 30
from bm2 b3 330
color bo red
tint blue b3-bm1 b3-bm2`,
  'lialh4-ester': `alt: Ethyl butanoate reacts with lithium aluminum hydride, then water workup, to give butan-1-ol: the C=O carbon becomes a CH2OH, and the ethoxy group leaves as ethanol.
at a0 0 -0.25
from a1 a0 30
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from ae a3 330 "O"
from a4 ae 30
from a5 a4 330
color ao red
tint red a3-ae
arrow 5.6 0.1 7.9 0.1
text 6.75 0.55 "1. LiAlH_{4}" num blue
text 6.75 -0.35 "2. H_{2}O" num
origin 8.6 0
at b0 0 -0.25
from b1 b0 30
from b2 b1 330
from b3 b2 30
from bo b3 330 "OH"
color bo red
tint blue b3-bo`,
  'socl2-acid': `alt: Propanoic acid reacts with thionyl chloride to give propanoyl chloride: Cl replaces the OH, and SO2 and HCl are released.
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from ah a3 330 "OH"
color ah red
tint red a3-ah
arrow 3.3 0.1 5.3 0.1
text 4.3 0.55 "SOCl_{2}" num blue
origin 5.9 0
at b1 0 0
from b2 b1 330
from b3 b2 30
from bo b3 90 "O"
bond b3=bo
from bc b3 330 "Cl"
color bc blue
tint blue b3-bc`,
  'acyl-chloride-amine': `alt: Propanoyl chloride reacts with dimethylamine and pyridine to give N,N-dimethylpropanamide: the Cl on the carbonyl carbon is replaced by N(CH3)2.
at c1 0 -0.25
from c2 c1 330
from c3 c2 30
from co c3 90 "O"
bond c3=co
from cz c3 330 "Cl"
color cz red
tint red c3-cz
arrow 3.2 0 5.6 0
text 4.4 0.45 "(CH_{3})_{2}NH" num blue
text 4.4 -0.4 "pyridine" num
origin 6.2 0
at a1 0 -0.25
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "N"
from am1 az 30
from am2 az 270
color az blue
tint blue a3-az`,
  saponification: `alt: Ethyl butanoate reacts with sodium hydroxide and water, then acid, to give butanoic acid: the OCH2CH3 group of the ester is replaced by OH, releasing ethanol.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from oe c4 330 "O"
from e1 oe 30
from e2 e1 330
color oe red
tint red c4-oe
arrow 4.6 0.3 7.6 0.3
text 6.1 0.75 "1. NaOH, H_{2}O" num blue
text 6.1 -0.1 "2. H_{3}O^{+}" num
origin 8.1 0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from do d4 90 "O"
bond d4=do
from dh d4 330 "OH"
color dh blue
tint blue d4-dh`,
  'aldol-addition': `alt: Two molecules of butanal with sodium hydroxide in water give 2-ethyl-3-hydroxyhexanal: the alpha carbon of one bonds to the carbonyl carbon of the other, which becomes a CH–OH.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "O"
bond a4=ao
text 1.3 -1.1 "2 ×" cap
arrow 3.8 0.3 5.8 0.3
text 4.8 0.75 "NaOH, H_{2}O" num blue
origin 6.4 -0.4
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "OH"
from b5 b4 330
from bc b5 30
from bco bc 330 "O"
bond bc=bco
from be1 b5 270
from be2 be1 330
color bo blue
tint blue b4-b5`,
  'fischer-esterification': `alt: Benzoic acid reacts reversibly with methanol and catalytic sulfuric acid to give methyl benzoate and water: OCH3 replaces the OH of the acid.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from ac a2 30
from ao ac 90 "O"
bond ac=ao
from aoh ac 330 "OH"
color aoh red
tint red ac-aoh
arrow 3.45 0.35 5.75 0.35 eq
text 4.6 0.8 "CH_{3}OH" num blue
text 4.6 -0.1 "H_{2}SO_{4} (cat.)" num
origin 7.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bc b2 30
from bo bc 90 "O"
bond bc=bo
from bom bc 330 "O"
from bme bom 30
color bom blue
tint blue bc-bom
tint blue bom-bme`,
  'robinson-annulation': `alt: Cyclohexanone plus but-3-en-2-one with excess sodium hydroxide and heat gives a fused bicyclic enone: a new six-membered ring sharing an edge with the first, with a C=C conjugated to its ketone.
origin 0.9 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 2.2 0.1 "+" bold
origin 3.05 0
at v1 0 0
from v2 v1 330
from v3 v2 30
from v4 v3 330
bond v1=v2
from vo v3 90 "O"
bond v3=vo
mark v1
origin 0 0
arrow 6.1 0.1 8.1 0.1
text 7.1 0.55 "NaOH (excess)" num blue
text 7.1 -0.35 "heat" num
origin 9.6 0
at x1 0 1
at x2 0.866 0.5
at x3 0.866 -0.5
at x4 0 -1
at x5 -0.866 -0.5
at x6 -0.866 0.5
at y1 1.732 1
at y2 2.598 0.5
at y3 2.598 -0.5
at y4 1.732 -1
bond x1-x2
bond x2-x3
bond x3-x4
bond x4-x5
bond x5-x6
bond x6-x1
bond x2=y1
bond y1-y2
bond y2-y3
bond y3-y4
bond y4-x3
from yo y2 30 "O"
bond y2=yo
tint blue x3-y4
tint blue x2-y1`,
};
