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

```quiz
- q: Is this alkene *E* or *Z*?
  mol: |
    alt: 1-Bromo-1-chloropropene. The left alkene carbon carries a methyl pointing up and an H. The right alkene carbon carries Br pointing up and Cl pointing down.
    at c1 0 0
    from c2 c1 0
    bond c1=c2
    from me c1 120
    from br c2 60 "Br"
    from cl c2 300 "Cl"
  choices:
    - text: "*E*"
      why: "On the right carbon, rank by atomic number, not electronegativity: Br (35) beats Cl (17). So Br is the priority-1 group, and it’s on the CH_{3}’s side."
    - text: "*Z*"
      ok: true
      why: Right. CH_{3} beats H on the left carbon, Br beats Cl on the right, and both winners are on the top side.
    - text: It doesn’t need *E* or *Z*
      why: Each alkene carbon carries two different groups (CH_{3}/H and Br/Cl), so there are two stereoisomers.
  steps:
    - "Left carbon: CH_{3} vs. H → CH_{3} is 1."
    - "Right carbon, on its own: Br vs. Cl → Br is 1 (higher atomic number)."
    - "Both 1’s are on the top side → **Z** (*zusammen*, together)."
- q: Why doesn’t cyclohexene’s double bond need an *E*/*Z* label?
  choices:
    - text: A six-membered ring can only hold a *cis* (*Z*) double bond
      ok: true
      why: Right. Rings with fewer than 7 carbons are too small to fit a *trans* double bond, so there’s only one possibility.
    - text: Each alkene carbon has two identical groups
      why: Each ring alkene carbon carries an H and a ring carbon, two different groups. The ring size is the reason.
    - text: Ring double bonds can rotate
      why: No C=C can rotate. That’s why alkenes have *E*/*Z* isomers at all.
  steps:
    - "A *trans* double bond needs the ring to stretch across to the far side."
    - "Rings with fewer than 7 carbons can’t reach, so only the *cis* (*Z*) form exists."
    - "With only one possible form, no label is needed."
```
