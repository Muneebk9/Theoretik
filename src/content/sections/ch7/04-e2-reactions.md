---
unit: ch7
order: 4
slug: e2-reactions
title: E2 reactions
summary: One-step elimination, the anti-periplanar requirement, E2 on cyclohexane rings, and what favors E2.
status: draft
updated: 2026-12-08
---

## The mechanism

Also called **β-elimination** or **1,2-elimination**: the H comes off the carbon next to (β to) the C–LG carbon.

- **One step**, second order: rate = k[R–LG][base].
- Three things happen at once: the base takes the H, the C–H electrons form the π bond, and the leaving group leaves.

**Watch it step by step.** Ethoxide and *tert*-butyl bromide:

```widget
mechanism e2
```

## Anti-periplanar geometry

For E2, the H and the leaving group must be **[[anti-periplanar]]**: in the **same plane** and on **opposite sides** (180° apart in a Newman projection).

| Arrangement of H and LG | Newman | E2? |
|---|---|---|
| gauche (60°) | staggered | no: not in the same plane |
| syn-periplanar (0°) | eclipsed | no: same plane but same side |
| **anti-periplanar (180°)** | staggered | **yes** |

> **Color key** for reaction drawings: <span style="color:#b3261e">red</span> = leaving group, <span style="color:#1d5bb8">blue</span> = nucleophile and the bond it forms, <span style="color:#b04a00">orange</span> = the H a base removes, <span style="color:#1e7b45">green</span> = a group that moves, <span style="color:#6b509c">violet</span> = the new π bond.

```mol
alt: Newman projection of 2-bromobutane with the front-carbon H pointing up and the back-carbon Br pointing down, 180 degrees apart. The two methyl groups are on opposite sides. E2 gives trans-2-butene.
caption: Rotate until H and Br are anti. The groups left behind keep their places, so the two CH<sub>3</sub>'s here end up trans.
at nf 0 0
from nf0 nf 90 0.95 "H"
from nf1 nf 210 0.95 "H3C"
from nf2 nf 330 0.95 "H"
circle 0 0 0.45
at nk0 -0.000 -0.450
from nb0 nk0 270 0.6 "Br"
at nk1 0.390 0.225
from nb1 nk1 30 0.6 "CH3"
at nk2 -0.390 0.225
from nb2 nk2 150 0.6 "H"
mark nf0 orange
mark nb0 red
color nf0 orange
color nb0 red
text 0 -2.1 "H and Br anti (180°)" cap
arrow 2.0 0 3.6 0
text 2.8 0.4 "base" num orange
origin 4.4 0
at a 0 -0.25
from b a 30
from c b 330
bond b=c
tint violet b-c
from d c 30
text 1.3 -1.85 "trans-2-butene" cap
origin 0 0
```

Because only one geometry works, E2 is **[[stereospecific]]**: one stereoisomer of the starting material gives one specific alkene stereoisomer.

## E2 on cyclohexane rings

On a ring, H and LG can only be anti-periplanar when **both are axial**, one pointing up and one pointing down (trans-diaxial).

- The leaving group must be **axial** in the chair that reacts. If it is equatorial, the ring flips first.
- Only a neighboring H that is **axial on the opposite face** can be removed.
- This can block the Zaitsev product (next section) and force the less substituted alkene.

```mol
alt: Trans-1-chloro-2-methylcyclohexane, with Cl on a wedge and methyl on a dash, reacts with sodium ethoxide. The only product is 3-methylcyclohexene, with the double bond away from the methyl. 1-Methylcyclohexene is not formed.
caption: <i>trans</i>-1-Chloro-2-methylcyclohexane gives only 3-methylcyclohexene.
ring r 0 0 6 90
from cl r1 90 "Cl"
bond r1>cl
color cl red
tint red r1-cl
from me r2 30
bond r2:me
text 0 -1.9 "trans" cap
arrow 2.0 0 3.6 0
text 2.8 0.4 "NaOEt" num
origin 5.4 0
ring p 0 0 6 90
bond p6=p1
tint violet p6-p1
from pm p2 30
bond p2:pm
text 0 -1.9 "only product" cap
origin 10.2 0
ring q 0 0 6 90
bond q1=q2
from qm q2 30
text 0 -1.9 "not formed" cap
origin 0 0
```

**Why:** in the chair with Cl axial, the CH<sub>3</sub> on C2 is also axial, so the H on C2 is equatorial and can't line up with Cl. The only anti H is on C6, so the double bond forms between C1 and C6.

E1 has no such requirement, because the leaving group is already gone before the H is removed.

## What favors E2

- **A better leaving group:** faster E2.
- **Heat:** favors E2 over the competing S<sub>N</sub>2.
- **A strong base.** **Bulky, non-nucleophilic bases** work best: they are too crowded to attack carbon (S<sub>N</sub>2) but can still grab a proton.
- **More substituted carbon:** the more R groups on the C–LG carbon, the more E2 wins over S<sub>N</sub>2.
- **Polar aprotic solvents** favor E2 over E1 (THF, DMF, Et<sub>2</sub>O, CH<sub>3</sub>CN, DMSO).

```mol
alt: Three bulky bases: potassium tert-butoxide, lithium diisopropylamide (LDA) and triethylamine.
caption: Bulky bases: <i>t</i>-BuO<sup>−</sup> (as Li, Na or K salt), LDA and Et<sub>3</sub>N. DBU and DBN are two more.
at c 0 0
from c1 c 90 0.8
from c2 c 180 0.8
from c3 c 270 0.8
from o c 0 "O"
lp o 90 270 0
charge o - 45
text 0.5 -1.5 "tert-butoxide (t-BuO^{−})" cap
origin 4.4 0
at n 0 0 "N"
from i1 n 150
from i1a i1 90 0.8
from i1b i1 210 0.8
from i2 n 30
from i2a i2 90 0.8
from i2b i2 330 0.8
lp n 300
charge n - 240
text 0 -1.5 "LDA (with Li^{+})" cap
origin 8.6 0
at m 0 0 "N"
from e1 m 90
from e1b e1 30
from e2 m 210
from e2b e2 150
from e3 m 330
from e3b e3 30
lp m 270
text 0 -1.5 "Et_{3}N" cap
origin 0 0
```

```quiz
- q: For E2, how must the β-H and the leaving group be arranged?
  choices:
    - text: Gauche (60° apart)
      why: Gauche H and LG aren’t in the same plane, so the C–H electrons can’t push out the leaving group.
    - text: Anti-periplanar (180° apart, same plane)
      ok: true
      why: Right. Same plane, opposite sides. On a cyclohexane chair, that means both axial (trans-diaxial).
    - text: Syn-periplanar (0° apart, eclipsed)
      why: Same plane, but on the same side. E2 needs them on opposite sides.
  steps:
    - "In E2 the C–H electrons form the π bond as the leaving group leaves, all in one step."
    - "That only works if the C–H and C–LG bonds line up in one plane, on opposite sides."
    - "So H and LG must be **anti-periplanar** (180° in a Newman projection)."
- q: Which reagent gives E2 instead of S_{N}2 with 1-bromobutane?
  choices:
    - text: NaI in acetone
      why: Iodide is a great nucleophile but a very weak base. It gives S_{N}2.
    - text: NaCN in DMSO
      why: Cyanide is a good nucleophile and a weak base. On a 1° carbon it gives S_{N}2.
    - text: KOC(CH_{3})_{3} (potassium *tert*-butoxide)
      ok: true
      why: Right. It’s a strong but bulky base. It’s too crowded to attack carbon, but it can still grab a β-H.
  steps:
    - "1° carbons favor S_{N}2 with almost any good nucleophile."
    - "To get elimination instead, use a **bulky, non-nucleophilic base**."
    - "*t*-BuO^{−} can’t reach the carbon, so it takes a β-H → E2 (but-1-ene)."
```
