---
unit: ch3
order: 1
slug: lewis-acids-and-bases
title: Lewis acids and bases
summary: Electron-pair acceptors and donors, nucleophiles and electrophiles, and drawing the arrows when they react.
status: draft
updated: 2026-12-08
---

## Definitions

| | Does what | Look for | Examples |
|---|---|---|---|
| [[Lewis acid]] | **accepts** an electron pair | an empty orbital (vacancy) | BF<sub>3</sub>, H<sup>+</sup>, carbocations, metal cations (Li<sup>+</sup>) |
| [[Lewis base]] | **donates** an electron pair | a lone pair | amines, alkoxides (RO⁻), halide ions, carbanions |

- Electron-rich species = **[[nucleophiles|nucleophile]]**.
- Electron-poor species = **[[electrophiles|electrophile]]**.

## How they react

The lone pair of the base (nucleophile) attacks the empty orbital of the acid, or the electron-poor atom of an electrophile. The curved arrow starts **at the lone pair** and ends **at the atom it attacks**.

```mol
alt: Trimethylamine's lone pair attacks the boron of BF3. The product has a bond from N to B, with a positive charge on N and a negative charge on B.
caption: The N lone pair fills boron's empty orbital. New formal charges appear: N⁺ (4 bonds) and B⁻ (4 bonds).
at n 0 0 "N"
from m1 n 120
from m2 n 180
from m3 n 240
lp n 0
text 0 -1.2 "Lewis base" cap
text 1.4 0 "+" bold
origin 2.9 0
at b 0 0 "B"
from f1 b 90 "F"
from f2 b 210 "F"
from f3 b 330 "F"
text 0 -1.2 "Lewis acid" cap
origin 0 0
curve @n/0 @b 0.45
arrow 4.3 0 5.4 0
origin 6.6 0
at n2 0 0 "N"
from q1 n2 90
from q2 n2 210
from q3 n2 270
from b2 n2 0 1.1 "B"
from g1 b2 90 "F"
from g2 b2 0 "F"
from g3 b2 270 "F"
charge n2 + 135
charge b2 - 45
```

**Watch the octet.** If the atom being attacked already has 8 electrons, a π bond has to move out of the way at the same time:

```mol
alt: Ethoxide's negative oxygen attacks the carbonyl carbon of acetone. At the same time the C=O pi bond moves onto oxygen. The product is a tetrahedral carbon with an O-ethyl group and an O minus.
caption: Ethoxide attacks the C=O carbon. Two arrows: one to make the new bond, one to push the π electrons onto O so carbon keeps 4 bonds.
at a 0 0
from b a 30
from o b -30 "O"
lp o 30 210 270
charge o - 90
text 2.5 -0.55 "+" bold
origin 3.6 0
at c 0 0
from p c 90 "O"
from m c 210
from k c 330
bond c=p
lp p 45 135
origin 0 0
curve @o/0 @c 0.4
curve @c-p @p/45 -0.6
arrow 5.2 0 6.3 0
origin 7.8 0
at c2 0 0
from p2 c2 90 "O"
from m2 c2 180
from k2 c2 0
from o2 c2 270 "O"
from b3 o2 210
from a3 b3 150
lp p2 0 90 180
charge p2 - 45
lp o2 0 300
```

The same idea works with a metal cation: the lone pair of a C=O oxygen can bond to Li⁺, leaving + on the oxygen.
