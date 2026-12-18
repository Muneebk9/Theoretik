---
unit: ch19
order: 4
slug: wittig-reaction
title: The Wittig reaction
summary: Turning a C=O into a C=C with a phosphorus ylide, making the ylide, and predicting E or Z.
status: draft
updated: 2026-12-08
---

## The idea

- The **[[Wittig reaction]]** turns a **C=O into a C=C**. The O is swapped for the carbon of the ylide.
- **Wittig reagent** = a phosphorus **[[ylide]]**: Ph<sub>3</sub>P<sup>+</sup>–C<sup>−</sup>R<sub>2</sub> (a + and a − on neighboring atoms).
- The mechanism goes through a four-membered ring, the **[[oxaphosphetane]]**.
- The **driving force** is forming **triphenylphosphine oxide**, Ph<sub>3</sub>P=O (a very strong P=O bond).

```mol
alt: Cyclohexanone plus the ylide Ph3P plus, CH2 minus, gives an oxaphosphetane: a four-membered ring of the former carbonyl carbon, oxygen, phosphorus and the CH2. The ring breaks apart to give methylenecyclohexane, which has a C=CH2 where the C=O was, plus triphenylphosphine oxide.
caption: C=O in, C=C out. Ph₃P=O is the by-product.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
text 2.6 0.1 "+" bold
at y1 4.0 0 "Ph3{P}"
from yc y1 0 1.1 "CH2"
charge y1 + 90
charge yc - 90
color yc
text 4.9 -1.6 "ylide" cap
arrow 6.6 0.3 8.2 0.3
origin 9.8 0
ring x 0 0 6 90
origin 0 0
origin 9.8 0
from xo x1 135 "O"
from xc x1 45
from xp xo 45 "PPh3"
bond xp-xc
color xc
origin 0 0
text 9.8 -1.6 "oxaphosphetane" cap
arrow 11.6 0.3 13.2 0.3
origin 14.8 0
ring z 0 0 6 90
from zs0 z1 90 0.85
origin 0 0
bond z1=zs0
color zs0
text 14.8 -1.6 "methylenecyclohexane" cap
text 16.4 0.1 "+" bold
at po 17.6 0 "Ph3{P}"
from pq po 0 "O"
bond po=pq
```

**Watch it step by step.** The ylide closes the four-membered ring, then the ring splits the other way:

```widget
mechanism wittig
```


## Making the ylide

1. **Ph<sub>3</sub>P + R–X** (X = Cl, Br, I, OTs, OTf): S<sub>N</sub>2 → **phosphonium salt**. Use a 1° or methyl halide.
2. **Strong base (n-BuLi)** removes the H on the carbon next to P → **ylide**.

```mol
alt: Triphenylphosphine reacts with bromoethane by SN2 to give the phosphonium salt Ph3P plus, CH2CH3 with a bromide counterion. n-Butyllithium removes a proton from the carbon next to phosphorus, giving the ylide Ph3P plus, CH minus, CH3.
caption: Phosphine + alkyl halide, then a strong base.
at a1 0 0 "Ph3{P}"
text 0.9 0.1 "+" bold
at b1 1.6 0
from b2 b1 30
from bb b2 330 "Br"
text 2.5 -1.0 "bromoethane" cap
arrow 4.2 0.3 5.8 0.3
text 5.0 0.7 "S_{N}2" num
at p1 7.2 0 "Ph3{P}"
from p2 p1 0
from p3 p2 30
charge p1 + 90
text 9.4 0.0 "Br⁻" bold
text 7.6 -1.0 "phosphonium salt" cap
arrow 10.2 0.3 12.0 0.3
text 11.1 0.7 "n-BuLi" num
at y1 13.4 0 "Ph3{P}"
from y2 y1 0
from y3 y2 30
charge y1 + 90
charge y2 - 270
color y2
text 13.8 -1.0 "ylide" cap
```

## E or Z?

- **Ylide group R<sub>2</sub> is an EWG** (for example CO<sub>2</sub>R): the **E** alkene is favored.
- **Ylide group R<sub>2</sub> is an EDG** (for example an alkyl): the **Z** alkene is favored.

```mol
alt: Propanal with the ylide Ph3P=CHCO2CH2CH3, which carries an ester group, gives the E alkene ethyl pent-2-enoate. Propanal with the ylide Ph3P=CHCH3, which carries a methyl group, gives the Z alkene pent-2-ene.
caption: EWG on the ylide: E. Alkyl (EDG) on the ylide: Z.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from ao a3 30 "O"
bond a3=ao
origin 0 0
arrow 3.2 0.3 7.0 0.3
text 5.1 0.7 "Ph_{3}P=CHCO_{2}CH_{2}CH_{3}" num
origin 7.6 0
at e1 0 0
from e2 e1 30
from e3 e2 330
from e4 e3 30
from e5 e4 330
bond e3=e4
from eo e5 270 "O"
bond e5=eo
from ex e5 30 "O"
from ey ex 330
from ez ey 30
mark e3 e4
origin 0 0
text 10.2 -1.6 "E alkene: the ylide group is an EWG" cap
origin 0 -3.4
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 30 "O"
bond b3=bo
origin 0 0
arrow 3.2 -3.1 7.0 -3.1
text 5.1 -2.7 "Ph_{3}P=CHCH_{3}" num
origin 8.4 -3.4
at z2 0 0
from z3 z2 0
bond z2=z3
from z1 z2 240
from z4 z3 300
from z5 z4 0
mark z2 z3
origin 0 0
text 9.4 -5.0 "Z alkene: the ylide group is an EDG" cap
```

```quiz
- q: Cyclohexanone reacts with Ph_{3}P=CH_{2}. What is the organic product (besides Ph_{3}P=O)?
  choices:
    - text: 1-methylcyclohexene
      why: The Wittig reaction puts the new C=C exactly where the C=O was, outside the ring here.
    - text: methylenecyclohexane
      ok: true
      why: Right. The O of the C=O is swapped for the CH_{2} of the ylide, so you get a ring carbon double-bonded to CH_{2}.
    - text: 1-methylcyclohexan-1-ol
      why: That is the Grignard (CH_{3}MgBr) product. An ylide replaces the O instead of adding to the C=O.
  steps:
    - "Wittig: C=O → C=C. The ylide carbon takes the O’s place."
    - "Product: **methylenecyclohexane** + Ph_{3}P=O."
- q: How do you make the ylide Ph_{3}P=CHCH_{3}?
  choices:
    - text: 1. Ph_{3}P, CH_{3}Br 2. n-BuLi
      why: That gives Ph_{3}P=CH_{2}. You need two carbons on the ylide carbon.
    - text: 1. Ph_{3}P, CH_{3}CH_{2}Br 2. H_{2}O
      why: Water isn’t nearly strong enough to remove the H next to the P. Use a strong base like n-BuLi.
    - text: 1. Ph_{3}P, CH_{3}CH_{2}Br 2. n-BuLi
      ok: true
      why: Right. S_{N}2 makes the ethyl phosphonium salt, and n-BuLi removes an H from the carbon on P.
  steps:
    - "Ph_{3}P + R–X (1° or methyl) by S_{N}2 → phosphonium salt."
    - "Strong base (n-BuLi) removes the H on the carbon next to P → ylide."
    - "Ethyl bromide gives **Ph_{3}P=CHCH_{3}**."
```
