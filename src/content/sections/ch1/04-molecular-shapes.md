---
unit: ch1
order: 4
slug: molecular-shapes
title: Molecular shapes
summary: Bond-length trends on the periodic table, and VSEPR for predicting geometry and bond angles.
status: draft
updated: 2026-12-08
---

## Bond length trends

Bond length follows atom size.

| Direction on the table | Atom size | Bond to H | Example |
|---|---|---|---|
| Left → right across a row | gets smaller | **shorter** | C–H > N–H > O–H |
| Top → bottom down a column | gets bigger | **longer** | Br–H > Cl–H > F–H |

## VSEPR

[[VSEPR]]: the groups around an atom push each other as **far apart as possible**. The number of groups sets the geometry.

- A group = a bonded atom **or** a lone pair.
- A double or triple bond counts as **one** group.

| Groups | Geometry | Angle | Hybridization |
|---|---|---|---|
| 2 | linear | 180° | sp |
| 3 | trigonal planar | 120° | sp² |
| 4 | tetrahedral | 109.5° | sp³ |
| 5 | trigonal bipyramidal | 120° and 90° | – |
| 6 | octahedral | 90° | – |

```mol
alt: Three geometries. CO2, O=C=O, is linear at 180 degrees. BF3 is trigonal planar at 120 degrees. CH4 drawn with wedge and dash is tetrahedral at 109.5 degrees.
caption: CO<sub>2</sub> (2 groups on C), BF<sub>3</sub> (3 groups on B) and CH<sub>4</sub> (4 groups on C).
at c 0 0 "C"
from o1 c 180 "O"
from o2 c 0 "O"
bond c=o1 c=o2
lp o1 120 240
lp o2 60 300
text 0 -1.3 "linear" cap
text 0 -1.75 "180°" cap
origin 4.0 0
at b 0 0 "B"
from f1 b 90 "F"
from f2 b 210 "F"
from f3 b 330 "F"
text 0 -1.3 "trigonal planar" cap
text 0 -1.75 "120°" cap
origin 7.6 0
at m 0 0 "C"
from h1 m 90 "H"
from h2 m 210 "H"
from h3 m 345 0.9 "H"
from h4 m 290 0.9 "H"
bond m>h3 m:h4
text 0 -1.3 "tetrahedral" cap
text 0 -1.75 "109.5°" cap
```

## Lone pairs change the name of the shape

Lone pairs still count as groups, so NH<sub>3</sub> and H<sub>2</sub>O are tetrahedral around the central atom. But the **shape** is named from the atoms only:

```mol
alt: Ammonia has four groups including one lone pair, so its shape is trigonal pyramidal. Water has four groups including two lone pairs, so its shape is bent.
caption: Both are sp³ with 4 groups. The angles squeeze a little below 109.5° because lone pairs take up more room (about 107° in NH<sub>3</sub>, 104.5° in H<sub>2</sub>O).
at n 0 0 "N"
from h5 n 210 "H"
from h6 n 345 0.9 "H"
from h7 n 290 0.9 "H"
bond n>h6 n:h7
lp n 90
text 0 -1.3 "4 groups (1 lone pair)" cap
text 0 -1.75 "shape: trigonal pyramidal" cap
origin 5.0 0
at o 0 0 "O"
from h8 o 210 "H"
from h9 o 330 "H"
lp o 45 135
text 0 -1.3 "4 groups (2 lone pairs)" cap
text 0 -1.75 "shape: bent" cap
```
