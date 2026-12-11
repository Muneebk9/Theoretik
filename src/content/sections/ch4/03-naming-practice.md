---
unit: ch4
order: 3
slug: naming-practice
title: Naming practice (alkanes)
summary: Eight alkanes and cycloalkanes to name, from easy to tricky, each with a tap-to-check answer and the steps.
status: draft
updated: 2026-12-11
---

Name each structure, then tap to check. The rules are in [Naming alkanes](/learn/oc1/ch4/naming-alkanes/). Quick reminder: longest chain, number so the **second substituent** gets the lowest number, then a tie goes **alphabetical**.

### 1. Warm-up

```mol
alt: A six-carbon zigzag chain with a methyl group on the third carbon from the left.
at c1 0 0
from c2 c1 330
from c3 c2 30
from c4 c3 330
from c5 c4 30
from c6 c5 330
from m c3 90
```

<details class="reveal">
<summary>Show the answer</summary>

**3-Methylhexane.**

The longest chain has 6 carbons (hexane). From the left the methyl is on C3; from the right it would be C4. Use the lower number.

</details>

### 2. Three methyls

```mol
alt: A six-carbon zigzag chain with methyl groups on the second, third and fifth carbons from the left.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from m2 c2 90
from m3 c3 270
from m5 c5 270
```

<details class="reveal">
<summary>Show the answer</summary>

**2,3,5-Trimethylhexane.**

From the left the methyls are on 2, 3, 5. From the right they're on 2, 4, 5. The first ones tie (2 and 2); the second is 3 vs. 4, so number from the left. Three methyls → **tri**methyl, and every one gets a number.

</details>

### 3. The longest chain bends

```mol
alt: A six-carbon zigzag chain drawn left to right. On its third carbon, a branch goes up to a carbon that carries two methyl groups (an isopropyl group).
at h1 0 0
from h2 h1 330
from h3 h2 30
from h4 h3 330
from h5 h4 30
from h6 h5 330
from i1 h3 90
from i2 i1 30
from i3 i1 150
```

<details class="reveal">
<summary>Show the answer</summary>

**3-Ethyl-2-methylhexane.**

Two different 6-carbon chains tie: the straight one across the page, and one that turns up into the branch. With a tie, pick the chain with **more substituents**. The straight chain has one (an isopropyl); the bent chain, through the branch carbon, has two (an ethyl and a methyl). Number from the branch end: methyl on C2, ethyl on C3 (the other way gives 4 and 5). Ethyl comes before methyl alphabetically.

</details>

### 4. A tie that goes alphabetical

```mol
alt: A five-carbon zigzag chain with a bromine on the second carbon from the left and a methyl group on the fourth carbon.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from br c2 90 "Br"
from m c4 90
color br
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Bromo-4-methylpentane.**

Halogens are named as substituents, like alkyl groups. Either way you number, the two groups sit on C2 and C4, so it's a tie. Ties go **alphabetical**: **b**romo comes before **m**ethyl, so Br gets the 2.

</details>

### 5. Ignore "di" when alphabetizing

```mol
alt: A seven-carbon zigzag chain. The second carbon from the left carries two methyl groups; the fifth carbon carries an ethyl group pointing down.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from c7 c6 330
from m1 c2 60
from m2 c2 120
from e1 c5 270
from e2 e1 330
```

<details class="reveal">
<summary>Show the answer</summary>

**5-Ethyl-2,2-dimethylheptane.**

The longest chain is 7 carbons (heptane). Going down into the ethyl gives another 7-carbon chain with the same three substituents, so the name is the same either way. From the left the groups are on 2, 2, 5; from the right, 3, 6, 6. The second substituent gets 2 from the left, so number from the left. Alphabetize **e**thyl before **m**ethyl: the "di" in dimethyl doesn't count.

</details>

### 6. A bulky ring substituent

```mol
alt: A cyclohexane ring with a tert-butyl group, a carbon carrying three methyls, at the top, and a methyl group at the bottom, directly across the ring.
ring r 0 0 6 90
from t r1 90
from t1 t 30
from t2 t 150
from t3 t 90
from m r4 270
```

<details class="reveal">
<summary>Show the answer</summary>

**1-*tert*-Butyl-4-methylcyclohexane.**

The ring (6 carbons) is the parent: cyclohexane. The two groups are 1,4 apart whichever way you count, so the tie goes alphabetical. Ignore *tert*- when alphabetizing: **b**utyl comes before **m**ethyl, so the *tert*-butyl carbon is C1.

</details>

### 7. A five-membered ring

```mol
alt: A cyclopentane ring with an ethyl group on the top carbon and a methyl group on the next carbon clockwise.
ring p 0 0 5 90
from e1 p1 90
from e2 e1 30
from m p2 18
```

<details class="reveal">
<summary>Show the answer</summary>

**1-Ethyl-2-methylcyclopentane.**

The ring has 5 carbons: cyclopentane. The groups are on neighboring carbons, so they're 1 and 2 either way. That's a tie, so **e**thyl (alphabetically first) gets C1.

</details>

### 8. Two groups on one ring carbon

```mol
alt: A cyclohexane ring with two methyl groups on the top carbon and one methyl group two carbons away clockwise.
ring r 0 0 6 90
from m1 r1 60
from m2 r1 120
from m3 r3 330
```

<details class="reveal">
<summary>Show the answer</summary>

**1,1,3-Trimethylcyclohexane.**

Start at the carbon with two methyls (C1, C1), then count toward the third methyl: it's on C3. Starting at the single methyl instead gives 1,3,3. Compare the second numbers: 1 beats 3, so 1,1,3 wins.

</details>
