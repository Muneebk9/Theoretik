---
unit: ch5
order: 2
slug: chirality
title: Chiral and achiral molecules
summary: Mirror images, stereocenters, enantiomers vs. diastereomers, meso compounds and the 2ⁿ rule.
status: draft
updated: 2026-12-08
---

## The mirror test

- **[[Chiral]]**: the mirror image **can't** be laid on top of the original.
- **[[Achiral]]**: the mirror image **can** be laid on top of the original.

```mol
alt: (R)-butan-2-ol and its mirror image (S)-butan-2-ol on either side of a dashed mirror line. In both, the OH is on a wedge.
caption: Butan-2-ol and its mirror image can't be superimposed. Butan-2-ol is chiral, and these two are enantiomers.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 90 "OH"
bond b>o
line 3.3 1.8 3.3 -0.6 dash
text 3.3 -1.0 "mirror" cap
at d2 4.0 0.5
from c2 d2 -30
from b2 c2 30
from a2 b2 -30
from o2 b2 90 "OH"
bond b2>o2
```

## Stereocenters

A **[[stereocenter]]** is a carbon with **four different groups**.

```mol
alt: Left: butan-2-ol with C2 circled; it carries H, OH, CH3 and CH2CH3, so it is a stereocenter. Right: propan-2-ol with C2 circled; it carries two identical CH3 groups, so it is not a stereocenter.
caption: Left: C2 of butan-2-ol has H, OH, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, four different groups. Right: C2 of propan-2-ol has two CH<sub>3</sub> groups, so it isn't a stereocenter and the molecule is achiral.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 65 "OH"
from h b 115 0.85 "H"
bond b>o b:h
mark b
text 1.3 -0.9 "stereocenter ✓" cap
origin 4.6 0
at a2 0 0
from b2 a2 30
from c2 b2 -30
from o2 b2 65 "OH"
from h2 b2 115 0.85 "H"
bond b2>o2 b2:h2
mark b2
text 0.87 -0.9 "not a stereocenter ✗" cap
```

**Spotting them fast:** skip CH<sub>2</sub> and CH<sub>3</sub> carbons and every C=C or C≡C carbon. Check the rest for four different groups, comparing whole groups (–CH<sub>2</sub>CH<sub>3</sub> ≠ –CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>).

- **1** stereocenter → **always chiral**.
- **2 or more** stereocenters → chiral **or not** (see meso compounds below).

## Enantiomers vs. diastereomers

| | [[Enantiomers]] | [[Diastereomers]] |
|---|---|---|
| Mirror images? | yes | no |
| Melting point, boiling point, solubility | **same** | different |
| Plane-polarized light | same amount, opposite direction | unrelated |
| Separate by distillation or crystallization? | no | yes |

## Meso compounds

A **[[meso compound]]** has stereocenters but is **achiral**, because a mirror plane cuts it into two mirror-image halves.

```mol
alt: Left: cis-1,2-dimethylcyclohexane with a dashed mirror plane through the ring, labeled meso. Right: trans-1,2-dimethylcyclohexane with no mirror plane, labeled chiral.
caption: cis: the dashed plane splits it into mirror-image halves, so it is meso. trans: no such plane, so it is chiral.
ring r 0 0 6 90
from m1 r1 90
from m2 r2 30
bond r1>m1 r2>m2
line -0.75 -1.3 1.05 1.82 dash
text 0 -1.75 "cis: meso (achiral)" cap
origin 4.6 0
ring s 0 0 6 90
from n1 s1 90
from n2 s2 30
bond s1>n1 s2:n2
text 0 -1.75 "trans: chiral" cap
```

Look for meso when two stereocenters carry the **same set of groups**. A meso compound has **no enantiomer** and does **not** rotate polarized light.

## How many stereoisomers?

At most **2<sup>*n*</sup>**, where *n* = number of stereocenters.

| Stereocenters | Maximum stereoisomers |
|---|---|
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |

Meso forms lower the count. 1,2-Dimethylcyclohexane has 2 stereocenters but only **3** stereoisomers: cis (meso) plus the two trans enantiomers.

```quiz
- q: Which compound has a stereocenter?
  choices:
    - text: 2-chloropropane
      why: C2 carries two identical CH_{3} groups, so it doesn’t have four different groups.
    - text: 3-chloropentane
      why: C3 carries two identical ethyl groups (one on each side), so it’s not a stereocenter.
    - text: 2-chlorobutane
      ok: true
      why: Right. C2 carries H, Cl, CH_{3} and CH_{2}CH_{3}, four different groups.
    - text: 1-chlorobutane
      why: The Cl is on a CH_{2}, which has two identical H’s. CH_{2} carbons are never stereocenters.
  steps:
    - "Skip every CH_{2} and CH_{3}; look at the carbon carrying Cl."
    - "Compare its four groups as whole groups: in 2-chlorobutane they’re H, Cl, –CH_{3} and –CH_{2}CH_{3}."
    - "All four differ → stereocenter. The others each have a repeated group."
- q: A molecule has 3 stereocenters and no meso forms. How many stereoisomers can it have?
  choices:
    - text: "3"
      why: Each stereocenter can be *R* or *S*, so the count multiplies, it doesn’t add.
    - text: "6"
      why: That’s 2 × 3. The rule is 2 to the power of the number of stereocenters.
    - text: "8"
      ok: true
      why: Right. 2^{3} = 8.
  steps:
    - "Maximum stereoisomers = 2^{n}, where n = number of stereocenters."
    - "n = 3 → 2 × 2 × 2 = **8**."
    - "Only a meso form would lower that count."
```
