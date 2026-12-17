---
unit: ch4
order: 5
slug: cyclohexane-chairs
title: Cyclohexane chair conformations
summary: Axial and equatorial bonds, ring flips, turning a flat ring into a chair, and picking the more stable chair.
status: draft
updated: 2026-12-08
---

## Why a chair

A flat hexagon would force 120° angles and eclipse every bond. Real cyclohexane puckers instead. It has four main shapes:

| Shape | Energy |
|---|---|
| **[[Chair\|chair-conformation]]** | lowest: 109.5° angles, every bond staggered |
| twist-boat | higher |
| boat | higher still (eclipsing and two H's that bump) |
| half-chair | highest (the step between chair and twist-boat) |

At room temperature almost every molecule is in a chair, and the two chair forms keep switching back and forth.

## Axial and equatorial

Each ring carbon has two non-ring bonds:

- **[[Axial]]:** points straight up or straight down, parallel to the ring's axis. They alternate up, down, up… around the ring.
- **[[Equatorial]]:** points out to the side, roughly along the ring's "equator", tilted slightly up or down.

```mol
alt: Two cyclohexane chairs. The left one shows only the six axial bonds, pointing straight up or down and alternating. The right one shows only the six equatorial bonds, pointing outward around the ring.
caption: Left: the 6 axial bonds. Right: the 6 equatorial bonds. Each carbon has one of each.
at c1 0.000 0.000
at c2 0.517 0.862
at c3 1.667 0.517
at c4 2.587 0.724
at c5 2.070 -0.138
at c6 0.920 0.207
bond c1-c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5-c6
bond c6-c1
at c1a 0.000 -0.600
bond c1-c1a
at c2a 0.517 1.462
bond c2-c2a
at c3a 1.667 -0.083
bond c3-c3a
at c4a 2.587 1.325
bond c4-c4a
at c5a 2.070 -0.738
bond c5-c5a
at c6a 0.920 0.807
bond c6-c6a
text 1.4 -1.3 "axial bonds" cap
at d1 4.600 0.000
at d2 5.117 0.862
at d3 6.267 0.517
at d4 7.188 0.724
at d5 6.670 -0.138
at d6 5.520 0.207
bond d1-d2
bond d2-d3
bond d3-d4
bond d4-d5
bond d5-d6
bond d6-d1
at d1e 3.834 0.230
bond d1-d1e
at d2e 4.337 0.687
bond d2-d2e
at d3e 6.679 1.203
bond d3-d3e
at d4e 7.954 0.495
bond d4-d4e
at d5e 7.450 0.038
bond d5-d5e
at d6e 5.108 -0.479
bond d6-d6e
text 6.0 -1.3 "equatorial bonds" cap
```

**Drawing tip:** each equatorial bond runs parallel to the ring bonds one carbon away from it.

## Up carbons and down carbons

In a chair, three carbons point **up** and three point **down**, alternating. Up carbons are also called **summits** and down carbons **valleys**.

- On an **up carbon**, the axial bond points **up**.
- On a **down carbon**, the axial bond points **down**.
- The equatorial bond always tilts the opposite way from the axial bond.

```mol
alt: A large cyclohexane chair. The three carbons that stick up are circled and marked summit; the three that point down are marked valley.
caption: Up carbons (circled) and down carbons alternate around the ring.
at s1 0.000 0.000
at s2 0.931 1.552
at s3 3.001 0.931
at s4 4.657 1.304
at s5 3.726 -0.248
at s6 1.656 0.373
bond s1-s2
bond s2-s3
bond s3-s4
bond s4-s5
bond s5-s6
bond s6-s1
text -0.75 -0.10 "valley" cap
mark s2
text 0.93 2.00 "summit" num
text 3.10 1.38 "valley" cap
mark s4
text 5.41 1.50 "summit" num
text 3.73 -0.70 "valley" cap
mark s6
text 1.56 -0.08 "summit" num
```

## The ring flip

A **[[ring flip]]** turns one chair into the other by rotating bonds, not breaking them.

- **Every axial group becomes equatorial**, and every equatorial group becomes axial.
- A group that pointed **up stays up** (a wedge stays a wedge). So cis stays cis and trans stays trans.

```mol
alt: Methylcyclohexane as two chairs in equilibrium. In the left chair the methyl is axial, pointing straight up. After the flip, on the right, the methyl is equatorial, pointing out to the side.
caption: Methylcyclohexane: the flip moves CH<sub>3</sub> from axial (left) to equatorial (right). The equatorial chair is more stable.
at m1 0.517 0.862
at m2 1.667 0.517
at m3 2.587 0.724
at m4 2.070 -0.138
at m5 0.920 0.207
at m6 0.000 0.000
bond m1-m2
bond m2-m3
bond m3-m4
bond m4-m5
bond m5-m6
bond m6-m1
at m1a 0.517 1.612 "CH3"
bond m1-m1a
text 1.3 -1.0 "CH_{3} axial" cap
arrow 3.4 0.3 4.6 0.3 eq
at n1 6.518 -0.138
at n2 6.000 0.724
at n3 6.920 0.517
at n4 8.070 0.862
at n5 8.588 0.000
at n6 7.667 0.207
bond n1-n2
bond n2-n3
bond n3-n4
bond n4-n5
bond n5-n6
bond n6-n1
at n1e 5.639 0.060 "H3C"
bond n1-n1e
text 7.3 -1.0 "CH_{3} equatorial: more stable" cap
```

## Which chair is more stable

An axial group sits right next to the axial H's two carbons away on the same face (C3 and C5 if the group is on C1). These clashes are called **[[1,3-diaxial interactions|diaxial-interaction]]**. Equatorial groups point away from the ring and avoid them.

**[[Barton rule]]:** the more stable chair puts the **biggest group equatorial**. If there are several groups, put as many big ones equatorial as possible.

Size order (smallest → largest):

<div class="formula">H &lt; F &lt; Cl &lt; OH &lt; CH<sub>3</sub> &lt; ethyl &lt; isopropyl &lt; <i>tert</i>-butyl</div>

A *tert*-butyl group is so big that it essentially locks the ring in the chair where it is equatorial.

## Flat ring → chair, step by step

1. Number the flat ring, then number the chair **in the same direction** (both clockwise works).
2. For each substituted carbon, ask: is it an **up** or a **down** carbon on the chair?
3. A **wedge** means the group points **up**; a **dash** means **down**.
4. Put the group on whichever bond (axial or equatorial) points that way:

| | Up carbon | Down carbon |
|---|---|---|
| Axial points | up | down |
| Equatorial points | slightly down | slightly up |
| **Wedge** goes | axial | equatorial |
| **Dash** goes | equatorial | axial |

5. Flip the chair (axial ↔ equatorial), then use the Barton rule to choose.

```mol
alt: Trans-3-methylcyclohexan-1-ol. On the left, a flat ring with OH on a wedge at carbon 1 and CH3 on a dash at carbon 3. It is redrawn as a chair with OH equatorial and CH3 axial pointing down. That chair is in equilibrium with the flipped chair, where OH is axial pointing up and CH3 is equatorial.
caption: <i>trans</i>-3-Methylcyclohexan-1-ol. First chair: OH equatorial, CH<sub>3</sub> axial. After the flip: OH axial, CH<sub>3</sub> equatorial. CH<sub>3</sub> is bigger than OH, so the second chair is more stable.
ring r 0 0 6 90
from oh r2 30 "OH"
bond r2>oh
from me r4 270 "CH3"
bond r4:me
text 0.95 0.95 "1" num
text 0.25 -1.35 "3" num
line 1.6 0 2.4 0
line 1.6 0.09 2.4 0.09
line 1.6 -0.09 2.4 -0.09
at a1 5.070 -0.338
at a2 3.920 0.007
at a3 3.000 -0.200
at a4 3.518 0.662
at a5 4.667 0.317
at a6 5.588 0.524
bond a1-a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5-a6
bond a6-a1
at a1e 5.948 -0.140 "OH"
bond a1-a1e
at a3a 3.000 -0.950 "CH3"
bond a3-a3a
text 4.3 -1.7 "OH equatorial, CH_{3} axial" cap
arrow 6.6 0.1 7.7 0.1 eq
at b1 11.270 0.662
at b2 11.787 -0.200
at b3 10.867 0.007
at b4 9.717 -0.338
at b5 9.200 0.524
at b6 10.120 0.317
bond b1-b2
bond b2-b3
bond b3-b4
bond b4-b5
bond b5-b6
bond b6-b1
at b1a 11.270 1.412 "OH"
bond b1-b1a
at b3e 11.331 -0.765 "H3C"
bond b3-b3e
text 10.5 -1.7 "OH axial, CH_{3} equatorial" cap
```

## Cis and trans on a ring

- **[[Cis]]:** two groups on the **same face** of the ring (both wedges or both dashes).
- **[[Trans]]:** groups on **opposite faces** (one wedge, one dash).
- Cis and trans versions are different compounds (stereoisomers). A ring flip can't turn one into the other.

```mol
alt: Cis-1,2-dichlorocyclopentane, with both chlorines on wedges, and trans-1-ethyl-3-methylcyclohexane, with ethyl on a wedge and methyl on a dash.
caption: Left: <i>cis</i>-1,2-dichlorocyclopentane (both up). Right: <i>trans</i>-1-ethyl-3-methylcyclohexane (one up, one down).
ring p 0 0 5 90
from c1 p2 0 "Cl"
from c2 p3 -20 "Cl"
bond p2>c1 p3>c2
text 0 -2.5 "cis: same side" cap
origin 4.0 0
ring q 0 0 6 90
from e q2 30
bond q2>e
from f e 0
from m q4 270 "CH3"
bond q4:m
text 0 -2.5 "trans: opposite sides" cap
```

What that means in a chair:

| Positions | Cis | Trans |
|---|---|---|
| 1,2 | axial + equatorial | both equatorial or both axial |
| 1,3 | both equatorial or both axial | axial + equatorial |
| 1,4 | axial + equatorial | both equatorial or both axial |

When "both equatorial" is possible, that chair wins.

```quiz
- q: In the more stable chair of methylcyclohexane, where is the CH_{3}?
  choices:
    - text: Axial
      why: An axial CH_{3} clashes with the axial H’s two carbons away (1,3-diaxial interactions). That chair is less stable.
    - text: Equatorial
      ok: true
      why: Right. Pointing out to the side, it avoids the 1,3-diaxial interactions (Barton rule).
    - text: It spends equal time axial and equatorial
      why: The ring does flip back and forth, but the two chairs aren’t equal in energy. Most molecules sit in the one with CH_{3} equatorial.
  steps:
    - "A ring flip swaps axial and equatorial, so methylcyclohexane has two chairs."
    - "Axial CH_{3}: bumps the axial H’s on C3 and C5 (1,3-diaxial interactions)."
    - "Equatorial CH_{3}: points away from the ring, no clash → **more stable chair**."
- q: What is the more stable chair of *cis*-1,3-dimethylcyclohexane?
  choices:
    - text: One CH_{3} axial and one equatorial
      why: For 1,3 positions, axial + equatorial means trans. A ring flip can’t turn cis into trans.
    - text: Both CH_{3}’s axial
      why: That’s one of the two cis chairs, but both groups suffer 1,3-diaxial interactions. Flip it.
    - text: Both CH_{3}’s equatorial
      ok: true
      why: Right. Cis-1,3 can be both equatorial or both axial, and both equatorial wins.
  steps:
    - "Cis = both groups on the same face (both up)."
    - "For 1,3 positions on a chair, cis means **both equatorial** or **both axial** (they swap on a ring flip)."
    - "Barton rule: put the big groups equatorial → both equatorial is the more stable chair."
```
