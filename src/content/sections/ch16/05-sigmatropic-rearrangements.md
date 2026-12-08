---
unit: ch16
order: 5
slug: sigmatropic-rearrangements
title: Sigmatropic rearrangements
summary: Cope and Claisen rearrangements and hydrogen shifts, where a σ bond moves across a π system.
status: draft
updated: 2026-12-08
---

## What moves

- In a [[sigmatropic rearrangement]], a **σ bond migrates across a π system**. The π bonds shift to make room.
- All of them are **concerted** (one step, cyclic transition state) and run with **heat**.

| Name | Bond that moves |
|---|---|
| **[[Cope rearrangement]]** | a C–C σ bond (in a 1,5-diene) |
| **[[Claisen rearrangement]]** | a C–O σ bond (in an allyl vinyl ether) |
| **Hydrogen migration** | a C–H bond across a conjugated diene |

## Cope rearrangement

```mol
alt: 3,3-Dimethylhexa-1,5-diene drawn as an open six-membered ring with three curved arrows. On heating it is in equilibrium with 6-methylhepta-1,5-diene: the C3–C4 bond breaks, a new bond forms between C1 and C6, and both double bonds shift.
caption: Six atoms, three arrows: one σ bond out, one σ bond in.
at a1 0.8 1.0
at a2 1.666 0.5
at a3 1.666 -0.5
at a4 0.8 -1.0
at a5 -0.066 -0.5
at a6 -0.066 0.5
bond a1=a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5=a6
from am1 a3 0
from am2 a3 300
curve @a1-a2 @a2-a3 0.5
curve @a3-a4 @a4-a5 0.5
curve @a5-a6 0.367 0.75 0.5
text 0.8 -1.6 "3,3-dimethylhexa-1,5-diene" cap
arrow 2.6 0.1 4.8 0.1 eq
text 3.7 0.5 "heat" num
at b1 6.6 1.0
at b2 7.466 0.5
at b3 7.466 -0.5
at b4 6.6 -1.0
at b5 5.734 -0.5
at b6 5.734 0.5
bond b6-b1
bond b1-b2
bond b2=b3
bond b4=b5
bond b5-b6
from bm1 b3 0
from bm2 b3 300
text 6.6 -1.6 "6-methylhepta-1,5-diene" cap
```

- The equilibrium favours the side with the **more substituted** (more stable) C=C bonds.

## Claisen rearrangement

```mol
alt: Allyl vinyl ether drawn as an open six-membered ring with three curved arrows. On heating it gives pent-4-enal: the O–C bond breaks, a new C–C bond forms, and a C=O appears.
caption: The same six-atom shift, with O in the chain.
at c1 0.8 -2.6
at c2 1.666 -3.1
at c3 1.666 -4.1 "O"
at c4 0.8 -4.6
at c5 -0.066 -4.1
at c6 -0.066 -3.1
bond c1=c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5=c6
curve @c1-c2 @c2-c3 0.5
curve @c3-c4 @c4-c5 0.5
curve @c5-c6 0.367 -2.85 0.5
text 0.8 -5.2 "allyl vinyl ether" cap
arrow 2.6 -3.5 4.8 -3.5 eq
text 3.7 -3.1 "heat" num
at d1 6.6 -2.6
at d2 7.466 -3.1
at d3 7.466 -4.1 "O"
at d4 6.6 -4.6
at d5 5.734 -4.1
at d6 5.734 -3.1
bond d6-d1
bond d1-d2
bond d2=d3
bond d4=d5
bond d5-d6
text 6.6 -5.2 "pent-4-enal" cap
```

- It strongly favours the product because a **C=O** is much stronger than the C=C it replaces.

## Hydrogen migration

- An H on the carbon at one end of a (Z) conjugated diene system shifts across to the other end, five atoms away, and the two C=C bonds move along.
- Example: (3Z)-hexa-1,3-diene → hexa-2,4-diene.
