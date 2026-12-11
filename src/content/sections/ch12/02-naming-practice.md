---
unit: ch12
order: 2
slug: naming-practice
title: Naming practice (alcohols)
summary: Seven alcohols and phenols to name, including an R/S example, each with a tap-to-check answer and the steps.
status: draft
updated: 2026-12-11
---

Name each alcohol, then tap to check. The rules are in [Alcohols and phenols](/learn/oc1/ch12/alcohols-and-phenols/). Quick reminder: the parent chain must hold the **C–OH carbon**, the OH gets the **lowest number** (ahead of C=C and substituents), and the name ends in **-ol**.

### 1. A 3° alcohol

```mol
alt: A central carbon with an OH pointing right and three methyl groups pointing up, left and down.
at c 0 0
from o c 0 "OH"
from m1 c 90
from m2 c 180
from m3 c 270
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Methylpropan-2-ol** (*tert*-butyl alcohol).

The longest chain through the C–OH carbon has 3 carbons: propane. The OH is on the middle carbon (C2), and the leftover methyl is also on C2.

</details>

### 2. OH first, then the branch

```mol
alt: A five-carbon zigzag chain with an OH on the second carbon from the left and a methyl group on the fourth carbon.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from o c2 90 "OH"
from m c4 90
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**4-Methylpentan-2-ol.**

Number from the end that gives the **OH** the lowest number: C2 from the left (C4 from the right). The methyl then lands on C4. Unlike a tie between substituents, the OH always wins.

</details>

### 3. The chain must hold the OH carbon

```mol
alt: A CH2OH group attached to a carbon that carries two ethyl groups, one to the left and one to the right.
at c2 0 0
from c1 c2 90
from o c1 30 "OH"
from l1 c2 210
from l2 l1 150
from r1 c2 330
from r2 r1 30
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Ethylbutan-1-ol.**

The longest chain overall (5 carbons, left ethyl to right ethyl) doesn't contain the C–OH carbon, so it can't be the parent. The longest chain that **does** starts at the CH<sub>2</sub>OH and runs into one ethyl: 4 carbons → butan-1-ol, with an ethyl on C2.

</details>

### 4. A ring

```mol
alt: A cyclohexane ring with an OH on the top carbon and a methyl group on the next carbon clockwise.
ring r 0 0 6 90
from o r1 90 "OH"
from m r2 30
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Methylcyclohexan-1-ol.**

The C–OH carbon is C1. Go around the ring toward the methyl, which then gets C2 (the other way it would be C6).

</details>

### 5. OH beats the C=C

```mol
alt: A four-carbon chain: a terminal CH2 double-bonded to the next carbon, then a carbon with an OH, then a methyl.
at c4 0 0
from c3 c4 30
bond c4=c3
from c2 c3 330
from c1 c2 30
from o c2 270 "OH"
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**But-3-en-2-ol.**

The chain has 4 carbons with a C=C, so it's a butene. The **OH** gets the lowest number, not the C=C: numbering from the right puts the OH on C2 and the C=C at C3. Both numbers go in: but-**3**-en-**2**-ol.

</details>

### 6. Add R or S

```mol
alt: A four-carbon zigzag chain with an OH on a wedge on the second carbon from the left.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from o c2 90 "OH"
bond c2>o
color o
```

<details class="reveal">
<summary>Show the answer</summary>

**(*R*)-Butan-2-ol.**

The name is butan-2-ol; C2 is a stereocenter. Priorities: OH (1) > ethyl (2) > CH<sub>3</sub> (3) > H (4). The OH is on a wedge, so the H (not drawn) points away from you, and you can read 1 → 2 → 3 as drawn: OH at the top, ethyl to the lower right, CH<sub>3</sub> to the lower left. That's clockwise → ***R***.

</details>

### 7. A phenol

```mol
alt: A benzene ring with an OH on the top carbon and a chlorine on the ring carbon two positions away clockwise.
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from o a1 90 "OH"
from cl a3 330 "Cl"
color o
color cl green
```

<details class="reveal">
<summary>Show the answer</summary>

**3-Chlorophenol.**

Name it as a phenol: the C–OH carbon is C1. Count toward the Cl: it's on C3 (the other way it would be C5).

</details>
