---
unit: ch4
order: 1
slug: alkanes-and-isomers
title: Alkanes, cycloalkanes and isomers
summary: What alkanes are, their general formulas, constitutional isomers, and labeling carbons as methyl, 1°, 2°, 3° or 4°.
status: draft
updated: 2026-12-08
---

## What they are

- **[[Alkanes|alkane]]** contain only C and H, joined by **single bonds**. Every carbon is sp<sup>3</sup>.
- They are "saturated": each carbon holds as many H's as it can.

<div class="formula">Alkane: C<sub>n</sub>H<sub>2n+2</sub> &nbsp;&nbsp;·&nbsp;&nbsp; Cycloalkane: C<sub>n</sub>H<sub>2n</sub></div>

- A **[[cycloalkane]]** joins its ends into a ring. Closing the ring removes 2 H's, so the formula drops to C<sub>n</sub>H<sub>2n</sub> (one degree of unsaturation).

```mol
alt: Bond-line drawings of cyclopropane, cyclobutane, cyclopentane and cyclohexane, shown as a triangle, square, pentagon and hexagon, with formulas C3H6, C4H8, C5H10 and C6H12.
caption: The four smallest cycloalkanes. Each corner is a CH<sub>2</sub>.
ring a 0 0 3 90
text 0 -1.4 "C_{3}H_{6}" cap
origin 2.2 0
ring b 0 0 4 45
text 0 -1.4 "C_{4}H_{8}" cap
origin 4.4 0
ring c 0 0 5 90
text 0 -1.4 "C_{5}H_{10}" cap
origin 6.8 0
ring d 0 0 6 90
text 0 -1.4 "C_{6}H_{12}" cap
```

## Constitutional isomers

[[Constitutional isomers]] share a molecular formula but connect the atoms in a different order. Branching changes the shape, so it changes properties such as boiling point.

```mol
alt: Two isomers of C4H10, butane (a straight chain) and isobutane (a branched chain), followed by the three isomers of C5H12: pentane, isopentane and neopentane.
caption: C<sub>4</sub>H<sub>10</sub> has 2 isomers; C<sub>5</sub>H<sub>12</sub> has 3. Neopentane has one central carbon bonded to four CH<sub>3</sub> groups.
at a 0 0
from b a 30
from c b -30
from d c 30
text 1.3 -1.4 "butane" cap
origin 3.4 0
at e 0 0
from f e 30
from g f -30
from h f 90
text 0.87 -1.4 "isobutane" cap
origin 6.2 0
at i 0 0
from j i 30
from k j -30
from l k 30
from m l -30
text 1.73 -1.4 "pentane" cap
origin 10.4 0
at n 0 0
from o n 30
from p o -30
from q p 30
from r o 90
text 1.3 -1.4 "isopentane" cap
origin 14.8 0
at s 0 0
from t s 90
from u s 180
from v s 0
from w s 270
text 0 -1.4 "neopentane" cap
```

- The number of possible isomers grows fast as carbons are added.
- To check if two drawings are the same compound, find the longest chain in each and compare where the branches sit.

## Labeling carbons

Count how many **other carbons** a carbon is bonded to ([[substitution degree|substitution-degree]]):

| Label | Bonded to | Example |
|---|---|---|
| methyl | 0 carbons | CH<sub>4</sub> |
| primary (1°) | 1 carbon | end of a chain (CH<sub>3</sub>–) |
| secondary (2°) | 2 carbons | middle of a chain (–CH<sub>2</sub>–) |
| tertiary (3°) | 3 carbons | a branch point (–CH–) |
| quaternary (4°) | 4 carbons | a carbon with no H's |

```mol
alt: 2,2,4-Trimethylpentane drawn as a bond-line structure with one carbon of each type labeled: 1 degree at the chain ends, 4 degree at carbon 2, 2 degree at carbon 3, and 3 degree at carbon 4.
caption: 2,2,4-Trimethylpentane has 1°, 2°, 3° and 4° carbons in one molecule.
at a 0 0
from b a 30
from c b -30
from d c 30
from e d -30
from f b 90
from g b 150
from h d 90
text -0.25 -0.4 "1°" num
text 0.87 -0.15 "4°" num
text 1.73 -0.45 "2°" num
text 2.6 0.05 "3°" num
text 3.6 -0.45 "1°" num
```

**Tip:** the label is about carbons, not H's. A 3° carbon has one H; a 4° carbon has none.

```quiz
- q: What is the molecular formula of cycloheptane (a 7-carbon ring)?
  choices:
    - text: C_{7}H_{16}
      why: That’s heptane, the open chain (C_{n}H_{2n+2}). Closing the ring removes 2 H’s.
    - text: C_{7}H_{14}
      ok: true
      why: Right. A cycloalkane is C_{n}H_{2n}, so 7 carbons carry 14 H’s.
    - text: C_{7}H_{12}
      why: That has 2 degrees of unsaturation, like two rings or a ring plus a C=C. One ring only costs 2 H’s.
  steps:
    - "Open-chain alkane: C_{n}H_{2n+2} → C_{7}H_{16}."
    - "Joining the two ends makes one new C–C bond, so each end carbon gives up one H: 2 H’s lost."
    - "Cycloalkane: C_{n}H_{2n} → **C_{7}H_{14}**."
- q: How many **tertiary (3°)** carbons does this molecule have?
  mol: |
    alt: 2,3-Dimethylbutane in bond-line form, a four-carbon chain with a methyl branch on each of the two middle carbons.
    at a 0 0
    from b a 30
    from c b 330
    from d c 30
    from m1 b 90
    from m2 c 270
  choices:
    - text: "0"
      why: Look at the two branch points. Each is bonded to 3 other carbons, and that’s what makes a carbon 3°.
    - text: "1"
      why: The molecule is symmetric, and both middle carbons are branch points.
    - text: "2"
      ok: true
      why: Right. Both middle carbons are bonded to 3 carbons each.
    - text: "4"
      why: The four end carbons (the CH_{3}’s) are each bonded to only 1 carbon, so they’re primary.
  steps:
    - "The label counts **carbons attached**, not H’s."
    - "Each CH_{3} end is bonded to 1 carbon → 1° (four of them)."
    - "Each middle carbon is bonded to 3 carbons (two in the chain, one branch) → 3° (two of them)."
```
