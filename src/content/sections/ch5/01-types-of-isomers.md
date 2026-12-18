---
unit: ch5
order: 1
slug: types-of-isomers
title: Types of isomers
summary: Constitutional isomers, stereoisomers, conformers and configurational isomers, and how they fit together.
status: draft
updated: 2026-12-08
---

## The family tree

```mol
alt: Family tree of isomers. Isomers split into constitutional isomers and stereoisomers. Stereoisomers split into configurational isomers and conformers. Configurational isomers split into enantiomers and diastereomers.
text 3 0 "Isomers" bold
line 3 -0.3 3 -0.6
line 0.6 -0.6 5.4 -0.6
line 0.6 -0.6 0.6 -0.9
line 5.4 -0.6 5.4 -0.9
text 0.6 -1.2 "Constitutional isomers" bold
text 5.4 -1.2 "Stereoisomers" bold
line 5.4 -1.5 5.4 -1.8
line 3.9 -1.8 6.9 -1.8
line 3.9 -1.8 3.9 -2.1
line 6.9 -1.8 6.9 -2.1
text 3.9 -2.4 "Configurational" bold
text 6.9 -2.4 "Conformers" bold
line 3.9 -2.7 3.9 -3.0
line 2.6 -3.0 5.2 -3.0
line 2.6 -3.0 2.6 -3.3
line 5.2 -3.0 5.2 -3.3
text 2.6 -3.6 "Enantiomers" bold
text 5.2 -3.6 "Diastereomers" bold
```

- **[[Isomers]]**: different compounds, **same molecular formula**.
- **[[Constitutional isomers]]**: atoms connected in a **different order**.
- **[[Stereoisomers]]**: **same connections**, different arrangement **in space**.
  - **[[Conformers]]**: interconvert by **rotating a single bond**. Same compound, different shape.
  - **[[Configurational isomers]]**: interconvert only by **breaking a bond**. Different compounds.
    - **[[Enantiomers]]**: **mirror images**, not superimposable.
    - **[[Diastereomers]]**: **not** mirror images.

## Examples

**Constitutional isomers:** same formula, different connections.

```mol
alt: Ethanol and dimethyl ether, both C2H6O.
caption: Both C<sub>2</sub>H<sub>6</sub>O. In ethanol O is on the end of the chain; in dimethyl ether it sits between the carbons.
at a 0 0
from b a 30
from o b -30 "OH"
text 0.85 -1.0 "ethanol" cap
origin 4 0
at c 0 0
from o2 c 30 "O"
from d o2 -30
text 0.85 -1.0 "dimethyl ether" cap
```

**Conformers:** same molecule, turned around a single bond.

```mol
alt: Two Newman projections of butane looking down the C2–C3 bond. Left, anti: the two methyl groups are 180 degrees apart. Right, gauche: they are 60 degrees apart.
caption: Butane viewed down the C2–C3 bond. Rotating the back carbon by 120° turns anti into gauche. No bond breaks.
at f 0 0
from f1 f 90 0.95 "CH3"
from f2 f 210 0.95 "H"
from f3 f 330 0.95 "H"
circle 0 0 0.45
at k1 0 -0.45
from kk1 k1 270 0.5 "CH3"
at k2 0.39 0.225
from kk2 k2 30 0.5 "H"
at k3 -0.39 0.225
from kk3 k3 150 0.5 "H"
text 0 -1.65 "anti" cap
origin 4.2 0
at g 0 0
from g1 g 90 0.95 "CH3"
from g2 g 210 0.95 "H"
from g3 g 330 0.95 "H"
circle 0 0 0.45
at m1 0 -0.45
from mm1 m1 270 0.5 "H"
at m2 0.39 0.225
from mm2 m2 30 0.5 "CH3"
at m3 -0.39 0.225
from mm3 m3 150 0.5 "H"
text 0 -1.65 "gauche" cap
```

**Configurational isomers:** a bond would have to break to swap them.

```mol
alt: cis- and trans-1,2-dimethylcyclohexane. In cis both methyls are on wedges; in trans one is on a wedge and one on a dash.
caption: cis and trans 1,2-dimethylcyclohexane. No rotation moves a methyl to the other face of the ring. They are not mirror images, so they are diastereomers.
ring r 0 0 6 90
from m1 r1 90
from m2 r2 30
bond r1>m1 r2>m2
text 0 -1.6 "cis" cap
origin 4.2 0
ring s 0 0 6 90
from n1 s1 90
from n2 s2 30
bond s1>n1 s2:n2
text 0 -1.6 "trans" cap
```

## Quick test

| Ask | Yes | No |
|---|---|---|
| Same formula? | isomers | not isomers |
| Same connections? | stereoisomers | constitutional isomers |
| Just a bond rotation apart? | conformers | configurational isomers |
| Mirror images? | enantiomers | diastereomers |

> Shortcut: constitutional isomers have **different names**. Stereoisomers share a name except for a descriptor (*cis/trans*, *R/S*, *E/Z*).

```quiz
- q: How are *cis*- and *trans*-1,2-dimethylcyclohexane related?
  choices:
    - text: Constitutional isomers
      why: Their atoms are connected in exactly the same order. Only the arrangement in space differs, so they’re stereoisomers.
    - text: Conformers
      why: A ring flip or bond rotation can’t move a methyl from one face of the ring to the other. A bond would have to break.
    - text: Enantiomers
      why: They aren’t mirror images of each other (cis has a mirror plane; trans doesn’t).
    - text: Diastereomers
      ok: true
      why: Right. Same connections, a bond would have to break to swap them, and they aren’t mirror images.
  steps:
    - "Same formula and same connections → stereoisomers."
    - "Swapping cis and trans needs a bond to break → configurational isomers."
    - "Not mirror images → **diastereomers**."
- q: How are butan-1-ol and butan-2-ol related?
  choices:
    - text: Constitutional isomers
      ok: true
      why: Right. Both are C_{4}H_{10}O, but the OH is attached to a different carbon.
    - text: Stereoisomers
      why: Stereoisomers have the same connections. Here the OH is on C1 in one and C2 in the other, so the connections differ.
    - text: The same compound
      why: Their names differ by more than a stereo descriptor (1 vs. 2), so they’re different compounds.
  steps:
    - "Same formula (C_{4}H_{10}O) → isomers."
    - "Different connections (OH on C1 vs. C2) → **constitutional isomers**."
    - "Shortcut: their names differ, not just a descriptor like *R*/*S* or *cis*/*trans*."
```
