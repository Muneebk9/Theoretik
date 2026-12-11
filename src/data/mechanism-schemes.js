/* Reaction schemes for the mechanism cards (fix list #19): reactant → product with the reagents over the arrow,
   in the ```mol language of src/lib/mol.js (drawing rules: flat rings, wedge = toward you, hash = away).
   Meaning colours as in lessons: red = leaving group and the bond that breaks, blue = incoming nucleophile and the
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

  e2: `alt: 2-Bromo-2-methylpropane (tert-butyl bromide) reacts with sodium ethoxide in ethanol to give 2-methylpropene: Br and a neighbouring H are removed and a C=C double bond forms.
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
};
