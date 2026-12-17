---
unit: ch1
order: 2
slug: hybridization
title: Hybridization
summary: sp³, sp² and sp atoms, their shapes and angles, σ vs. π bonds, and how bond order changes strength and length.
status: draft
updated: 2026-12-08
---

[[Hybridization]]: an atom mixes its valence s and p orbitals into the **same number** of new hybrid orbitals. Hybrid orbitals make the bonds.

**Count the groups** around the atom. A group = a bonded atom **or** a [[lone pair]].

| Groups | Type | Shape | Angle | Free p |
|---|---|---|---|---|
| 4 | **sp³** | tetrahedral | 109.5° | 0 |
| 3 | **sp²** | trigonal planar | 120° | 1 (1 π) |
| 2 | **sp** | linear | 180° | 2 (2 π) |

"Free p" = p orbitals left unmixed. Each one can make a π bond.

## sp³: four groups

- 4 sp³ orbitals, each makes one [[σ bond|sigma-bond]] (or holds a lone pair).
- Tetrahedral, 109.5°.

```mol
alt: Methane, ammonia and water drawn in 3D with wedge and dash bonds. Ammonia has one lone pair and water has two; all three central atoms are sp3.
caption: All three central atoms have 4 groups, so all are sp³. Lone pairs count as groups (1 on N, 2 on O).
at c 0 0 "C"
from h1 c 90 "H"
from h2 c 210 "H"
from h3 c 345 0.9 "H"
from h4 c 290 0.9 "H"
bond c>h3 c:h4
text 0 -1.5 "methane" cap
origin 3.2 0
at n 0 0 "N"
from h5 n 210 "H"
from h6 n 345 0.9 "H"
from h7 n 290 0.9 "H"
bond n>h6 n:h7
lp n 90
text 0 -1.5 "ammonia" cap
origin 6.2 0
at o 0 0 "O"
from h8 o 210 "H"
from h9 o 330 "H"
lp o 45 135
text 0 -1.5 "water" cap
```

## sp²: three groups

- 3 sp² orbitals make σ bonds; **1 p orbital** is left over, at 90° to the plane.
- That p orbital makes the [[π bond|pi-bond]] of a double bond, or sits empty (in a [[carbocation]]).
- Trigonal planar, 120°.

```mol
alt: Three sp2 examples. An alkene with a p orbital above and below each carbon; the p orbitals overlap side by side to make the pi bond. A carbonyl, where both C and O are sp2. A carbocation, whose p orbital is empty.
caption: Alkene carbons, carbonyl C and O, and carbocations are sp². In the carbocation the p orbital is <b>empty</b>.
at a 0 0 "C"
from b a 0 "C"
bond a=b
from h1 a 150 0.85 "H"
from h2 a 210 0.85 "H"
from h3 b 30 0.85 "H"
from h4 b 330 0.85 "H"
bond a:h1 a>h2 b:h3 b>h4
lobe @a 90 0.8 soft
lobe @a 270 0.8 soft
lobe @b 90 0.8 soft
lobe @b 270 0.8 soft
text 0.5 -1.6 "alkene" cap
origin 3.8 0
at c 0 0 "C"
from o c 90 "O"
bond c=o
from m1 c 210 "H3C"
from m2 c 330 "CH3"
lp o 45 135
text 0 -1.6 "carbonyl" cap
origin 7.0 0
at k 0 0 "C"
from k1 k 180 "H"
from k2 k 330 0.85 "H"
from k3 k 30 0.85 "H"
bond k>k2 k:k3
text 0 0.64 "+" bold
lobe @k 90 0.8 empty
lobe @k 270 0.8 empty
text 0 -1.6 "carbocation" cap
```

A double bond = **1 σ + 1 π**.

## sp: two groups

- 2 sp orbitals make σ bonds; **2 p orbitals** are left over and make two π bonds.
- Linear, 180°.

```mol
alt: Propyne, H-C≡C-CH3, with the two triple-bond carbons labeled sp and the CH3 carbon labeled sp3. Acetonitrile, H3C-C≡N, with the CH3 carbon sp3 and both the C and N of the triple bond sp.
caption: Alkyne carbons and both atoms of a nitrile (C≡N) are sp. A triple bond = 1 σ + 2 π.
at h 0 0 "H"
from a h 0 "C"
from b a 0 "C"
from m b 0 "CH3"
bond a#b
text 1 -0.7 "sp" num
text 2 -0.7 "sp" num
text 3 -0.7 "sp^{3}" num
text 1.5 -1.4 "alkyne" cap
origin 5.0 0
at m2 0 0 "H3C"
from c m2 0 "C"
from n c 0 "N"
bond c#n
lp n 0
text 0 -0.7 "sp^{3}" num
text 1 -0.7 "sp" num
text 2 -0.7 "sp" num
text 1 -1.4 "nitrile" cap
```

## Try it: label every atom

Give the hybridization of all four carbons and the nitrogen.

```mol
alt: Skeletal structure of CH3-CH=CH-C≡N, with a lone pair on the nitrogen. Five atoms to label.
at a 0 0
from b a 30
from c b -30
bond b=c
from d c 30
from n d 30 "N"
bond d#n
lp n 30
```

<details class="reveal">
<summary>Show the answer</summary>

```mol
alt: Skeletal structure of CH3-CH=CH-C≡N. Labels: CH3 carbon sp3, both alkene carbons sp2, the nitrile carbon sp, and the nitrogen sp.
caption: Quick rule for C: only single bonds → sp³; one double bond → sp²; a triple bond (or two double bonds) → sp. The N has 1 bond partner + 1 lone pair = 2 groups → sp.
at a 0 0
from b a 30
from c b -30
bond b=c
from d c 30
from n d 30 "N"
bond d#n
lp n 30
text 0 -0.6 "sp^{3}" num
text 0.87 1.1 "sp^{2}" num
text 1.73 -0.6 "sp^{2}" num
text 2.6 -0.1 "sp" num
text 3.46 1.65 "sp" num
```

</details>

## Bond strength and length

```mol
alt: Ethane with a single C-C bond, ethene with a double bond and ethyne with a triple bond. An arrow toward the triple bond shows bonds getting stronger and shorter.
caption: Between the same two atoms: triple > double > single in strength. Length runs the other way.
at a 0 0 "H3C"
from b a 0 "CH3"
text 0.5 -0.7 "single" cap
origin 2.8 0
at c 0 0 "H2C"
from d c 0 "CH2"
bond c=d
text 0.5 -0.7 "double" cap
origin 5.6 0
at e 0 0 "HC"
from g e 0 "CH"
bond e#g
text 0.5 -0.7 "triple" cap
origin 0 0
arrow -0.4 -1.3 6.6 -1.3
text 3.1 -1.75 "stronger and shorter" cap
```

- More bonds between two atoms → **stronger and shorter**.
- Bigger atoms → **longer** bonds (C–I is longer than C–F).

```quiz
- q: What is the hybridization of the nitrogen in acetonitrile, CH_{3}C≡N?
  choices:
    - text: sp³
      why: It looks like you counted the three bonds of the triple bond as three groups. A triple bond counts once, so N has only 2 groups.
    - text: sp²
      why: sp² needs 3 groups. The nitrogen has 2, the carbon and one lone pair.
    - text: sp
      ok: true
      why: Right. The N has 2 groups (the carbon and its lone pair), so it is sp, like the carbon it’s bonded to.
  steps:
    - "Count groups on N: bonded atoms + lone pairs."
    - "Bonded atoms: just the carbon (a triple bond is still **one** bonded atom). Lone pairs: 1."
    - 2 groups → **sp**, linear, with 2 free p orbitals that make the two π bonds.
- q: How many σ and π bonds are in ethyne, H–C≡C–H?
  choices:
    - text: 3 σ and 2 π
      ok: true
      why: Right. Each C–H is one σ bond, and the triple bond is 1 σ + 2 π.
    - text: 5 σ
      why: Only the first bond between two atoms is σ. The second and third bonds of a triple bond are π bonds.
    - text: 3 σ and 1 π
      why: That would be a double bond between the carbons. A triple bond has 2 π bonds.
    - text: 2 σ and 3 π
      why: The C≡C triple bond has one σ bond, and the two C–H bonds are σ too. Every single bond is σ.
  steps:
    - "Every single bond is 1 σ: the two C–H bonds give **2 σ**."
    - "A triple bond is 1 σ + 2 π: the C≡C gives **1 σ + 2 π**."
    - "Total: 3 σ and 2 π."
```
