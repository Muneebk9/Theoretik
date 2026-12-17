---
unit: ch5
order: 5
slug: fischer-projections
title: Fischer projections
summary: Reading and drawing Fischer projections, erythro vs. threo, and converting bond-line drawings with the summit and valley rule.
status: draft
updated: 2026-12-08
---

## Reading a Fischer projection

A **[[Fischer projection]]** draws each stereocenter as a cross. The carbon sits where the lines cross.

- **Horizontal** bonds → **toward** you (wedges).
- **Vertical** bonds → **away** from you (dashes).
- The carbon chain runs **top to bottom**.

```mol
alt: (R)-glyceraldehyde drawn two ways: with wedges and dashes, and as the equivalent Fischer projection.
caption: The same molecule, (R)-glyceraldehyde, with wedges and dashes (left) and as a Fischer projection (right).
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

**Moves that keep the same molecule:**

- Rotate the whole drawing **180°** ✓
- Rotate it **90°** ✗ (inverts every stereocenter)
- Swap **two** groups ✗ (inverts that stereocenter). Swap twice ✓

**R/S straight from the cross:** group 4 on a **vertical** line → read as drawn. Group 4 on a **horizontal** line (the usual spot for H) → read 1 → 2 → 3 and **flip** it. Glyceraldehyde above: OH → CHO → CH<sub>2</sub>OH is counter-clockwise with H horizontal, so it is ***R***.

## Erythro and threo

For two neighboring stereocenters with similar groups:

- **[[Erythro]]**: similar groups on the **same side**.
- **[[Threo]]**: similar groups on **opposite sides**.

```mol
alt: Two Fischer projections of 3-chlorobutan-2-ol. Erythro: Cl and OH both on the right. Threo: Cl on the left and OH on the right.
caption: 3-Chlorobutan-2-ol: erythro (same side) and threo (opposite sides).
at p1 0 0.5
from pt p1 90 "CH3"
from pl1 p1 180 "H"
from pr1 p1 0 "Cl"
from p2 p1 -90
from pl2 p2 180 "H"
from pr2 p2 0 "OH"
from pb p2 -90 "CH3"
color pr1 pr2
text 0 -2.1 "erythro" cap
origin 4 0
at q1 0 0.5
from qt q1 90 "CH3"
from ql1 q1 180 "Cl"
from qr1 q1 0 "H"
from q2 q1 -90
from ql2 q2 180 "H"
from qr2 q2 0 "OH"
from qb q2 -90 "CH3"
color ql1 qr2
text 0 -2.1 "threo" cap
```

If both stereocenters carry the **same** groups (like 2,3-dibromobutane), erythro = **meso** and threo = **chiral**.

## Bond-line → Fischer: summits and valleys

Picture the zigzag chain as a row of mountains.

```mol
alt: A zigzag chain drawn as a row of shaded mountains. The peaks are labeled summit and the low point between them is labeled valley.
caption: Every carbon on a peak is a summit. Every carbon at a low point is a valley.
poly 0 0 1.3 0.75 2.6 0 3.9 0.75 5.2 0 5.2 -0.8 0 -0.8
at a 0 0
from b a 30 1.5
from c b -30 1.5
from d c 30 1.5
from e d -30 1.5
text 1.3 1.15 "summit" bold
text 3.9 1.15 "summit" bold
text 2.6 -0.4 "valley" bold
```

**The rule:**

1. **Left** end of the chain → **bottom** of the Fischer projection. **Right** end → **top**.
2. Put each stereocenter's groups on the side the table gives:

| | Wedge goes | Dash goes |
|---|---|---|
| **[[Summit]]** | right | left |
| **[[Valley]]** | left | right |

3. H fills the empty side.

```mol
alt: 3-Chlorobutan-2-ol as a zigzag with OH on a wedge at the summit C2 and Cl on a wedge at the valley C3, converted to a Fischer projection: C4 at the top, then Cl on the left of C3, then OH on the right of C2, then C1 at the bottom.
caption: C2 is a summit, so its wedged OH goes right. C3 is a valley, so its wedged Cl goes left. The left end (C1) goes to the bottom.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 90 "OH"
from cl c -90 "Cl"
bond b>o c>cl
color o cl
text -0.05 -0.4 "C1" num
text 0.866 0.08 "C2" num
text 1.732 0.42 "C3" num
text 2.75 0.85 "C4" num
arrow 3.3 0 4.4 0
origin 6 0
at q1 0 0.5
from qt q1 90 "CH3"
from ql1 q1 180 "Cl"
from qr1 q1 0 "H"
from q2 q1 -90
from ql2 q2 180 "H"
from qr2 q2 0 "OH"
from qb q2 -90 "CH3"
color ql1 qr2
text 2.0 1.5 "C4" num start
text 2.0 0.5 "C3 · valley" num start
text 2.0 -0.5 "C2 · summit" num start
text 2.0 -1.5 "C1" num start
```

Check it: both drawings give (2*R*,3*R*), and the result is the threo isomer.

```quiz
- q: Which change to a Fischer projection still shows the **same** molecule?
  choices:
    - text: Rotating it 90°
      why: A 90° turn puts the horizontal (toward you) bonds on the vertical (away) positions, which inverts every stereocenter.
    - text: Rotating it 180° in the plane of the page
      ok: true
      why: Right. Horizontal bonds stay horizontal and vertical stay vertical, so nothing inverts.
    - text: Swapping two groups on one stereocenter
      why: One swap inverts that stereocenter (R ↔ S). It takes two swaps to get back.
  steps:
    - "In a Fischer projection, horizontal = toward you, vertical = away."
    - "A 180° turn keeps every bond on the same kind of line, so it’s the same molecule."
    - "A 90° turn or a single swap inverts stereocenters."
- q: In a Fischer projection, H is on a horizontal line and 1 → 2 → 3 runs clockwise. What is the configuration?
  choices:
    - text: R
      why: Horizontal bonds point toward you, so H is toward you. Flip the reading.
    - text: S
      ok: true
      why: Right. H on a horizontal line points toward you, so clockwise flips to *S*.
  steps:
    - "Horizontal bonds come toward you."
    - "Group 4 (H) toward you → read 1 → 2 → 3, then flip."
    - "Clockwise → flip → **S**."
```
