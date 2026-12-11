---
unit: ch5
order: 6
slug: e-and-z
title: Naming alkenes E or Z
summary: Why cis/trans isn't always enough, and how the CIP priorities give every stereo double bond an E or Z label.
status: draft
updated: 2026-12-08
---

## Why E/Z?

A C=C can't rotate, so an alkene with **two different groups on each carbon** has two stereoisomers (they are diastereomers).

- ***cis / trans***: only works for **disubstituted** alkenes (one H on each carbon).
- ***E / Z***: **always** works.

| Label | Priority-1 groups are… | From German |
|---|---|---|
| **[[Z|Z alkene]]** | on the **same** side | *zusammen*, together |
| **[[E|E alkene]]** | on **opposite** sides | *entgegen*, opposite |

## How to assign it

1. On the **left** alkene carbon, rank its two groups ([[CIP rules|CIP priority]]). Mark the winner **1**.
2. Do the same on the **right** alkene carbon, **on its own**.
3. Both **1**s on the same side → ***Z***. Opposite sides → ***E***.

```mol
alt: (Z)- and (E)-3-methylpent-2-ene with priority numbers. On C2, CH3 is 1. On C3, ethyl is 1 and methyl is 2. In Z both priority-1 groups are up; in E one is up and one is down.
caption: 3-Methylpent-2-ene. On C2, CH<sub>3</sub> beats H. On C3, ethyl beats methyl (one atom further out, C beats H).
at c2 0 0
at c3 1 0
bond c2=c3
from c1 c2 120
from c4 c3 60
from c5 c4 0
from m c3 -60
text -0.75 1.1 "1" num
text 1.95 1.2 "1" num
text 1.95 -1.0 "2" num
text 0.5 -1.9 "Z: 1s on the same side" cap
origin 4.8 0
at e2 0 0
at e3 1 0
bond e2=e3
from e1 e2 120
from em e3 60
from e4 e3 -60
from e5 e4 0
text -0.75 1.1 "1" num
text 1.95 1.0 "2" num
text 1.95 -1.2 "1" num
text 0.5 -1.9 "E: 1s on opposite sides" cap
```

- Never compare a group on one carbon with a group on the other.
- *E* ≠ always *trans*, *Z* ≠ always *cis*. The label follows priorities, not the main chain.
- Written in parentheses at the front: (*E*)-3-methylpent-2-ene.

## Rings and double bonds

- Rings with **fewer than 7 carbons** can only hold a *cis* (*Z*) double bond (Ch 8). Cyclohexene needs no *E*/*Z* label.
- **[[Bredt’s rule]]**: a bridgehead carbon of a small bicyclic ring can't be part of a double bond, because the bridgehead can't become flat. Rings of about 8 or more atoms are the exception.
