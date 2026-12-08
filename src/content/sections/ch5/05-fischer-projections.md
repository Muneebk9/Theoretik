---
unit: ch5
order: 5
slug: fischer-projections
title: Fischer projections
summary: Reading and drawing Fischer projections, erythro vs. threo, and converting bond-line drawings with the summit and valley rule.
status: draft
updated: 2026-12-08
---

## What the cross means

A **Fischer projection** is a flat shorthand for a chain of stereocenters, used a lot for sugars and amino acids. Each stereocenter is drawn as the crossing point of two lines, and the carbon itself is not written.

- **Horizontal** lines are bonds coming **toward** you (as if on wedges).
- **Vertical** lines are bonds going **away** from you (as if on dashes).
- The main carbon chain runs **vertically**, usually with the most oxidized carbon (C1) at the top.

```mol
alt: (R)-glyceraldehyde drawn two ways: as a wedge and dash structure with CHO and CH2OH going back on dashes and H and OH coming forward on wedges, and as the equivalent Fischer projection cross.
caption: The same molecule, (R)-glyceraldehyde, drawn with wedges and dashes (left) and as a Fischer projection (right).
at c 0 0
from t c 90 "CHO"
from bt c -90 "CH2OH"
from l c 180 "H"
from r c 0 "OH"
bond c:t c:bt c>l c>r
arrow 1.7 0 2.7 0 both
origin 4.4 0
at f 0 0
from ft f 90 "CHO"
from fb f -90 "CH2OH"
from fl f 180 "H"
from fr f 0 "OH"
```

**Rules for handling a Fischer projection without changing the molecule:**

- Rotating the whole drawing by **180°** in the plane of the page is allowed.
- Rotating it by **90°** is **not** allowed: it turns forward bonds into back bonds and inverts every stereocenter.
- Swapping **two** groups on one stereocenter inverts it. Swapping twice puts it back.

**Assigning R and S directly:** rank the groups as usual. If group 4 is on a **vertical** line (pointing away), read 1 → 2 → 3 as drawn. If group 4 is on a **horizontal** line (pointing at you, the usual case for H), read 1 → 2 → 3 and **reverse** the answer. In the glyceraldehyde above, H is horizontal; OH → CHO → CH<sub>2</sub>OH runs counter-clockwise, so the stereocenter is *R*.

## Erythro and threo

For a chain with two neighboring stereocenters that carry similar groups, two names describe the arrangement in a Fischer projection:

- **Erythro:** the similar groups are on the **same side** of the vertical line.
- **Threo:** the similar groups are on **opposite sides**.

```mol
alt: Two Fischer projections of 3-chlorobutan-2-ol. In the erythro isomer the Cl and OH are both on the right. In the threo isomer the Cl is on the left and the OH on the right.
caption: 3-Chlorobutan-2-ol. Erythro (left): Cl and OH on the same side. Threo (right): opposite sides.
at p1 0 0.5
from pt p1 90 "CH3"
from pl1 p1 180 "H"
from pr1 p1 0 "Cl"
from p2 p1 -90
from pl2 p2 180 "H"
from pr2 p2 0 "OH"
from pb p2 -90 "CH3"
text 0 -2.15 "erythro" cap
origin 4 0
at q1 0 0.5
from qt q1 90 "CH3"
from ql1 q1 180 "Cl"
from qr1 q1 0 "H"
from q2 q1 -90
from ql2 q2 180 "H"
from qr2 q2 0 "OH"
from qb q2 -90 "CH3"
text 0 -2.15 "threo" cap
```

When the two stereocenters carry *identical* sets of groups (as in 2,3-dibromobutane), the erythro form is the meso compound and the threo form is the chiral pair.

## From bond-line drawing to Fischer projection: summits and valleys

Converting a zigzag drawing into a Fischer projection by mentally rotating the molecule is slow and easy to get wrong. With the zigzag chain drawn left to right, a shortcut does it in one pass:

1. The **left end** of the zigzag goes to the **bottom** of the Fischer projection and the **right end** goes to the **top**.
2. Each stereocenter in the chain sits either at a **summit** (a peak of the zigzag) or in a **valley** (a low point).
3. At a **summit**: a group on a **wedge** goes to the **right** of the Fischer line, and a group on a **dash** goes to the **left**.
4. In a **valley**: it's the other way round. A **wedge** goes to the **left** and a **dash** goes to the **right**.
5. The H on each stereocenter (usually not drawn) takes the remaining side.

```mol
alt: 3-Chlorobutan-2-ol as a zigzag with the OH on a wedge at a summit and the Cl on a wedge in a valley, converted to a Fischer projection with Cl on the left of the upper carbon and OH on the right of the lower carbon.
caption: C2 sits on a summit, so its wedged OH goes right. C3 sits in a valley, so its wedged Cl goes left. The left end (C1) is at the bottom. The result is the threo isomer.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 90 "OH"
from cl c -90 "Cl"
bond b>o c>cl
text 0.866 -0.35 "summit" cap
text 1.732 0.75 "valley" cap
arrow 3.2 0 4.4 0
origin 6 0
at q1 0 0.5
from qt q1 90 "CH3"
from ql1 q1 180 "Cl"
from qr1 q1 0 "H"
from q2 q1 -90
from ql2 q2 180 "H"
from qr2 q2 0 "OH"
from qb q2 -90 "CH3"
```

You can check any conversion by assigning *R*/*S* in both drawings: every stereocenter should get the same label. Here C2 is *R* and C3 is *R* in both.
