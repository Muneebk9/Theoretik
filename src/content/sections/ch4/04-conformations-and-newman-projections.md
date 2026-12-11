---
unit: ch4
order: 4
slug: conformations-and-newman-projections
title: Conformations and Newman projections
summary: Rotating around single bonds, reading Newman projections, and ranking the conformations of butane by energy.
status: draft
updated: 2026-12-08
---

## Rotation around σ bonds

- A C–C σ bond can spin freely, so one molecule keeps changing shape.
- Each shape is a **[[conformation]]**. They are not different compounds; they convert into each other constantly at room temperature.
- Some conformations are lower in energy than others, so the molecule spends more time in those.

## Newman projections

A [[Newman projection]] looks straight down one C–C bond.

- **Front carbon:** the point where its three bonds meet in the center.
- **Back carbon:** the circle; its three bonds come out from the edge of the circle.
- Turning the back carbon while holding the front still shows each conformation.

Two basic types:

- **[[Staggered]]:** the back bonds sit **between** the front bonds (60° apart). Lower energy.
- **[[Eclipsed]]:** the back bonds line up **behind** the front bonds (0° apart). Higher energy.

## Butane (looking down C2–C3)

Each carbon holds one CH<sub>3</sub> and two H's. As the back carbon turns, the two CH<sub>3</sub> groups move closer and farther apart.

```mol
alt: Four Newman projections of butane down the C2 to C3 bond. Anti: the two methyls point in opposite directions, top and bottom. Eclipsed: a methyl is lined up behind a hydrogen. Gauche: staggered, with the methyls 60 degrees apart. Syn: fully eclipsed, with one methyl directly behind the other.
caption: Butane's four key conformations: anti, eclipsed, gauche and syn (fully eclipsed).
at naf 0 0
from naf0 naf 90 0.95 "CH3"
from naf1 naf 210 0.95 "H"
from naf2 naf 330 0.95 "H"
circle 0 0 0.45
at nak0 -0.000 -0.450
from nab0 nak0 270 0.5 "CH3"
at nak1 0.390 0.225
from nab1 nak1 30 0.5 "H"
at nak2 -0.390 0.225
from nab2 nak2 150 0.5 "H"
text 0 -1.65 "anti" cap
at nbf 3.6 0
from nbf0 nbf 90 0.95 "CH3"
from nbf1 nbf 210 0.95 "H"
from nbf2 nbf 330 0.95 "H"
circle 3.6 0 0.45
at nbk0 4.050 -0.000
from nbb0 nbk0 360 0.85 "CH3"
at nbk1 3.375 0.390
from nbb1 nbk1 120 0.85 "H"
at nbk2 3.375 -0.390
from nbb2 nbk2 240 0.85 "H"
text 3.6 -1.65 "eclipsed" cap
at ncf 7.2 0
from ncf0 ncf 90 0.95 "CH3"
from ncf1 ncf 210 0.95 "H"
from ncf2 ncf 330 0.95 "H"
circle 7.2 0 0.45
at nck0 7.590 0.225
from ncb0 nck0 30 0.5 "CH3"
at nck1 6.810 0.225
from ncb1 nck1 150 0.5 "H"
at nck2 7.200 -0.450
from ncb2 nck2 270 0.5 "H"
text 7.2 -1.65 "gauche" cap
at ndf 10.8 0
from ndf0 ndf 90 0.95 "CH3"
from ndf1 ndf 210 0.95 "H"
from ndf2 ndf 330 0.95 "H"
circle 10.8 0 0.45
at ndk0 10.575 0.390
from ndb0 ndk0 120 0.85 "H3C"
at ndk1 10.575 -0.390
from ndb1 ndk1 240 0.85 "H"
at ndk2 11.250 -0.000
from ndb2 ndk2 360 0.85 "H"
text 10.8 -1.65 "syn (fully eclipsed)" cap
```

| Conformation | CH<sub>3</sub>–CH<sub>3</sub> angle | Energy |
|---|---|---|
| [[Anti\|anti-conformation]] | 180° (staggered) | lowest |
| [[Gauche]] | 60° (staggered) | a bit higher |
| Eclipsed (CH<sub>3</sub>/H) | 120° | higher |
| Syn, fully eclipsed (CH<sub>3</sub>/CH<sub>3</sub>) | 0° | highest |

## Why the energies differ

- **[[Torsional strain]]:** the push between bonding electron clouds when bonds are eclipsed. Every eclipsed conformation has it.
- **[[Steric strain]]:** big groups crowding each other in space. The gauche CH<sub>3</sub>'s bump slightly; syn CH<sub>3</sub>'s collide head-on.

**Rule of thumb:** staggered beats eclipsed, and big groups want to be as far apart as possible. So anti is the most stable and syn the least.
