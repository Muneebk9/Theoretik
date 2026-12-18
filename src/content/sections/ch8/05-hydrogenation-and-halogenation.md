---
unit: ch8
order: 5
slug: hydrogenation-and-halogenation
title: Hydrogenation, halogenation and halohydrins
summary: Syn addition of H2 on a metal catalyst, anti addition of Br2 and Cl2 through a halonium ion, and halohydrin formation.
status: draft
updated: 2026-12-08
---

## Catalytic hydrogenation

Reagents: H<sub>2</sub> + a metal catalyst (Pd, Pt, Rh, Ni; often Pd/C).

```mol
alt: 1,2-Dimethylcyclohexene with hydrogen gas and palladium on carbon gives cis-1,2-dimethylcyclohexane, with both methyls on wedges.
caption: Both H's come from the metal surface, so they add to the same face. The two CH<sub>3</sub>'s end up cis.
origin 0 0
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
from as1 a2 30 0.85
origin 0 0
arrow 1.8 0.3 4.0 0.3
text 2.9 0.7 "H_{2}" num
text 2.9 -0.15000000000000002 "Pd/C (or Pt, Ni)" num
origin 5.6 0
ring b 0 0 6 90
from bs0 b1 90 0.85
bond b1>bs0
from bs1 b2 30 0.85
bond b2>bs1
origin 0 0
text 5.6 -1.9 "cis: both H added to one face" cap
```

- **[[Syn addition]]:** both H's add to the **same face**.
- The **more substituted** the alkene, the **slower** (it's harder to lie flat on the metal).
- **Heat of hydrogenation:** cis alkenes release more heat than trans alkenes → **trans alkenes are more stable**.

## Halogenation: X<sub>2</sub> (X = Cl, Br)

Reagents: Br<sub>2</sub> or Cl<sub>2</sub> in CH<sub>2</sub>Cl<sub>2</sub>.

```mol
alt: Mechanism of bromine addition to cyclohexene. Step 1: the pi bond attacks one bromine of Br2 and the other bromine leaves as bromide, giving a bridged bromonium ion with a three-membered ring. Step 2: bromide attacks one ring carbon from the opposite face, opening the bridge. The product is trans-1,2-dibromocyclohexane, formed with its enantiomer.
caption: The bridged Br<sup>+</sup> blocks one face, so Br<sup>−</sup> has to come in from the other face.
origin 0 0
ring a 0 0 6 90
bond a1=a2
origin 0 0
at x1 1.0 2.0 "Br"
from x2 x1 0 1.3 "Br"
lp x2 0 90 270
curve @a1-a2 @x1 0.5
curve @x1-x2 @x2/90 0.9
arrow 3.2 0 4.6 0
origin 6.0 0
ring b 0 0 6 90
origin 0 0
origin 6.0 0
at bo 0.83 1.44 "Br"
bond b1>bo
bond b2>bo
origin 0 0
charge bo + 0
lp bo 90
text 8.3 0 "+" bold
at y 9.1 0 "Br"
lp y 0 90 180 270
charge y - 45
text 6.6 -1.9 "bromonium ion (bridged)" cap
origin 0 -4.6
ring c 0 0 6 90
origin 0 0
origin 0 -4.6
at co 0.83 1.44 "Br"
bond c1>co
bond c2>co
origin 0 0
charge co + 0
at z 2.4 -5.4 "Br"
lp z 0 270 180 90
charge z - 315
curve @z/180 @c2 -0.3
curve @c2-co @co 0.5
arrow 3.4 -4.6 5.0 -4.6
text 4.2 -4.199999999999999 "anti attack" num
origin 6.6 -4.6
ring d 0 0 6 90
from ds0 d1 90 0.85 "Br"
bond d1>ds0
from ds1 d2 30 0.85 "Br"
bond d2:ds1
origin 0 0
text 7.0 -6.5 "trans (anti addition)" cap
text 9.2 -4.6 "+ enantiomer" cap start
```

- **[[Anti addition]]:** the two X's add to **opposite faces**.
- Goes through a **[[halonium ion]]** (bromonium or chloronium): a 3-membered ring with X⁺.
- More substituted alkenes react faster.
- **Stereospecific:** a cis alkene and a trans alkene give different (diastereomeric) products.
- F<sub>2</sub> reacts explosively and I<sub>2</sub> too slowly, so only Cl<sub>2</sub> and Br<sub>2</sub> are used.

**Watch it step by step.** Br<sub>2</sub> adds to cyclohexene through the bromonium ion; turn on 3D to see the two faces:

```widget
mechanism br2-addition
```

## Halohydrin formation

Reagents: X<sub>2</sub> + H<sub>2</sub>O (X = Cl, Br). Water is everywhere, so **water**, not X⁻, opens the halonium ion.

```mol
alt: 1-Methylcyclohexene with bromine and water gives trans-2-bromo-1-methylcyclohexan-1-ol: OH on a wedge on the carbon with the methyl, Br on a dash on the neighboring carbon. It forms with its enantiomer.
caption: OH and Br on neighboring carbons, on opposite faces.
origin 0 0
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
origin 0 0
arrow 1.6 0.3 3.8 0.3
text 2.7 0.7 "Br_{2}" num
text 2.7 -0.15000000000000002 "H_{2}O" num
origin 5.4 0
ring b 0 0 6 90
from bs0 b1 120 0.85 "OH"
bond b1>bs0
from bs1 b1 60 0.85
bond b1:bs1
from bs2 b2 30 0.85 "Br"
bond b2:bs2
origin 0 0
text 7.6 0 "+ enantiomer" cap start
text 5.4 -1.9 "OH on the more substituted C, anti to Br" cap
```

The product is a **[[halohydrin]]**: a halogen and an OH on neighboring carbons.

- **Anti addition** (through the halonium ion).
- The **nucleophile (OH) goes to the more substituted carbon**: that carbon holds more of the + charge in the halonium ion.
- Use an **alcohol** instead of water to add OR instead of OH.
- More substituted alkenes react faster. Stereospecific, like halogenation.

**Watch it step by step.** Br<sub>2</sub> makes the bromonium ion, then water opens it at the more substituted carbon from the opposite face:

```widget
mechanism halohydrin
```

```quiz
- q: (*Z*)-But-2-ene reacts with Br_{2} in CH_{2}Cl_{2}. What is the product?
  choices:
    - text: meso-2,3-dibromobutane
      why: Meso comes from the (*E*) alkene. Anti addition to the (*Z*) alkene gives the chiral pair instead.
    - text: only (2*R*,3*R*)-2,3-dibromobutane
      why: Br^{−} can open either carbon of the bromonium ion, and the bromonium ion forms on either face equally, so both enantiomers form.
    - text: a racemic mixture of (2*R*,3*R*)- and (2*S*,3*S*)-2,3-dibromobutane
      ok: true
      why: Right. The two Br’s add anti to the cis alkene, which gives the chiral pair, 50:50.
    - text: 1,2-dibromobutane
      why: The Br’s add to the two carbons of the C=C, which are C2 and C3 here.
  steps:
    - "Br_{2} adds **anti** through a bromonium ion, and the reaction is **stereospecific**."
    - "Anti addition: (*E*) alkene → meso product, (*Z*) alkene → chiral product."
    - "Nothing chiral is present, so both enantiomers form: **racemic (2R,3R) + (2S,3S)**."
- q: 2-Methylpropene reacts with Br_{2} in water. What is the main product?
  choices:
    - text: 1-bromo-2-methylpropan-2-ol
      ok: true
      why: Right. Water opens the bromonium ion at the 3° carbon, which holds more of the + charge, so OH goes there and Br stays on the CH_{2}.
    - text: 2-bromo-2-methylpropan-1-ol
      why: That has the OH on the less substituted carbon. Water attacks the carbon that carries more + charge, the 3° one.
    - text: 1,2-dibromo-2-methylpropane
      why: There is far more water than Br^{−}, so water opens the bromonium ion, not bromide.
  steps:
    - "Br_{2} + H_{2}O → **halohydrin**: Br and OH on neighboring carbons."
    - "Water attacks the bromonium ion at the **more substituted** carbon (more + charge)."
    - "Product: **1-bromo-2-methylpropan-2-ol**, (CH_{3})_{2}C(OH)CH_{2}Br."
```
