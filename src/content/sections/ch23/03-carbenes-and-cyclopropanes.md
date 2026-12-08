---
unit: ch23
order: 3
slug: carbenes-and-cyclopropanes
title: Carbenes and cyclopropanes
summary: The Simmons–Smith reaction, its stereospecificity, and dichlorocarbene from chloroform.
status: draft
updated: 2026-12-08
---

## Simmons–Smith reaction

- [[Simmons–Smith reaction|simmons-smith-reaction]]: alkene + **CH<sub>2</sub>I<sub>2</sub>, Zn(Cu)**, in Et<sub>2</sub>O → **cyclopropane**. A CH<sub>2</sub> is added across the C=C.
- **[[Stereospecific]]:** a **trans** alkene gives a **trans** cyclopropane, and a **cis** alkene gives a **cis** one.
- It works like a **carbene** adding to an alkene (the zinc reagent is a "carbenoid").

```mol
alt: (E)-Pent-2-ene with diiodomethane and zinc–copper in ether gives a cyclopropane with the methyl on a wedge and the ethyl on a dash: trans. (Z)-Pent-2-ene under the same conditions gives the cyclopropane with both groups on wedges: cis.
caption: The alkene's geometry is kept in the ring.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
bond a2=a3
origin 0 0
text 1.7 -1.0 "(E)-pent-2-ene" cap
arrow 4.2 0.3 6.6 0.3
text 5.4 0.7 "CH_{2}I_{2}, Zn(Cu)" num
text 5.4 -0.15000000000000002 "Et_{2}O" num
at b1 8.0 0
at b2 9.0 0
at b3 8.5 0.866
bond b1-b2
bond b2-b3
bond b3-b1
from bm b1 210
bond b1>bm
from be b2 330
bond b2:be
from bf be 30
text 8.6 -1.2 "trans product" cap
at z2 0.9 -3.0
from z3 z2 0
bond z2=z3
from z1 z2 240
from z4 z3 300
from z5 z4 0
text 1.4 -4.6 "(Z)-pent-2-ene" cap
arrow 4.2 -3.1 6.6 -3.1
text 5.4 -2.7 "CH_{2}I_{2}, Zn(Cu)" num
text 5.4 -3.5500000000000003 "Et_{2}O" num
at c1 8.0 -3.4
at c2 9.0 -3.4
at c3 8.5 -2.534
bond c1-c2
bond c2-c3
bond c3-c1
from cm c1 210
bond c1>cm
from ce c2 330
bond c2>ce
from cf ce 30
text 8.6 -4.6 "cis product" cap
```

## Carbenes

- A [[carbene]] carbon has **only 6 electrons**: two bonds plus **one lone pair**. It is **neutral**, but it's missing 2 electrons for an octet.
- Make **dichlorocarbene** (:CCl<sub>2</sub>) from **HCCl<sub>3</sub> + KOt-Bu**.
- A carbene adds to an alkene in one step → cyclopropane (same geometry rule).

```mol
alt: Chloroform with potassium tert-butoxide gives dichlorocarbene, a carbon with two chlorines and a lone pair. Dichlorocarbene adds to cyclohexene to give 7,7-dichlorobicyclo[4.1.0]heptane, a cyclohexane ring fused to a cyclopropane that carries two chlorines.
caption: :CCl₂ adds across the C=C to make a three-membered ring.
text 0 0 "HCCl_{3}" bold
arrow 1.0 0.1 3.0 0.1
text 2.0 0.5 "KOt-Bu" num
at k 4.4 0 "C"
from k1 k 150 0.8 "Cl"
from k2 k 210 0.8 "Cl"
lp k 0
text 4.1 -1.2 "dichlorocarbene" cap
text 5.6 0.0 "+" bold
origin 7.0 0
ring h 0 0 6 90
bond h2=h3
origin 0 0
text 7.0 -1.4 "cyclohexene" cap
arrow 8.4 0.1 10.2 0.1
origin 11.4 0
ring p 0 0 6 90
origin 0 0
at pk 12.872 0
bond p2-pk
bond p3-pk
from pc1 pk 30 0.8 "Cl"
from pc2 pk 330 0.8 "Cl"
color pc1 pc2
text 12.0 -1.4 "7,7-dichlorobicyclo[4.1.0]heptane" cap
```
