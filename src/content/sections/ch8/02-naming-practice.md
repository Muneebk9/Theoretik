---
unit: ch8
order: 2
slug: naming-practice
title: Naming practice (alkenes)
summary: Six alkenes and cycloalkenes to name, including E/Z, each with a tap-to-check answer and the steps.
status: draft
updated: 2026-12-11
---

Name each alkene, then tap to check. The rules are in [Alkenes: stability and naming](/learn/oc1/ch8/alkenes-structure-and-naming/). Quick reminder: the parent chain must hold **both** C=C carbons, the C=C gets the **lowest number**, and *E*/*Z* goes in front when each alkene carbon has two different groups.

### 1. A trans alkene

```mol
alt: A five-carbon zigzag chain with a double bond between the second and third carbons. The first carbon and the fourth carbon are on opposite sides of the double bond. The fourth carbon carries a methyl group pointing down.
at c1 0 0
from c2 c1 330
from c3 c2 30
bond c2=c3
from c4 c3 330
from c5 c4 30
from m c4 270
```

<details class="reveal">
<summary>Show the answer</summary>

**(*E*)-4-Methylpent-2-ene.**

1. Parent: 5 carbons including the C=C → pentene. Numbering from the left puts the C=C at C2 (from the right it would be C3).
2. The methyl is then on C4.
3. *E* or *Z*: on C2, CH<sub>3</sub> beats H. On C3, the isopropyl group beats H. They're on **opposite** sides → *E*.

</details>

### 2. No E/Z needed

```mol
alt: A four-carbon zigzag chain with a double bond between the second and third carbons, and a methyl group on the second carbon pointing up.
at c1 0 0
from c2 c1 30
from c3 c2 330
bond c2=c3
from c4 c3 30
from m c2 90
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Methylbut-2-ene.**

The C=C is C2–C3 from either end, so the methyl decides: C2 from the left (C3 from the right). No *E*/*Z*: C2 carries **two methyls**, and an alkene carbon with two identical groups can't have stereoisomers.

</details>

### 3. Rank the groups carefully

```mol
alt: A carbon–carbon double bond drawn horizontally. The left alkene carbon has a methyl group pointing up-left. The right alkene carbon has a propyl chain pointing up-right and an ethyl group pointing down-right.
at c2 0 0
at c3 1 0
bond c2=c3
from c1 c2 120
from p1 c3 60
from p2 p1 0
from p3 p2 60
from e1 c3 300
from e2 e1 0
```

<details class="reveal">
<summary>Show the answer</summary>

**(*Z*)-3-Ethylhex-2-ene.**

1. Parent: the longest chain through both C=C carbons runs from the methyl into the **propyl** group: 6 carbons → hexene, C=C at C2.
2. The ethyl is a substituent on C3.
3. *E* or *Z*: on C2, CH<sub>3</sub> beats H. On C3, propyl vs. ethyl ties at the first carbon (C, H, H each). One atom further out, propyl has a carbon and ethyl has only H's, so **propyl wins**. CH<sub>3</sub> and propyl are on the **same** side → *Z*.

</details>

### 4. The longest chain isn't the parent

```mol
alt: A four-carbon chain drawn to the right from a central carbon. The central carbon has a CH2 double-bonded to it pointing up, and an ethyl group pointing left.
at c2 0 0
from c1 c2 90
bond c2=c1
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from e1 c2 210
from e2 e1 150
```

<details class="reveal">
<summary>Show the answer</summary>

**2-Ethylhex-1-ene.**

The longest chain (7 carbons, from the ethyl across to the right) doesn't contain the CH<sub>2</sub>= carbon, so it can't be the parent. The longest chain holding **both** C=C carbons starts at the CH<sub>2</sub>= and runs right: 6 carbons, C=C at C1. The ethyl sits on C2.

</details>

### 5. Another E/Z

```mol
alt: A carbon–carbon double bond drawn horizontally. The left alkene carbon has a methyl group pointing up-left and an ethyl group pointing down-left. The right alkene carbon has an ethyl group pointing up-right.
at c3 0 0
at c4 1 0
bond c3=c4
from m c3 120
from c2 c3 240
from c1 c2 180
from c5 c4 60
from c6 c5 0
```

<details class="reveal">
<summary>Show the answer</summary>

**(*E*)-3-Methylhex-3-ene.**

1. Parent: ethyl + C=C + ethyl = 6 carbons → hexene. The C=C is C3–C4 from either end.
2. The methyl decides the numbering: C3 (C4 the other way).
3. *E* or *Z*: on C3, ethyl beats methyl. On C4, ethyl beats H. The two ethyls are on **opposite** sides → *E*.

</details>

### 6. A cycloalkene

```mol
alt: A cyclohexene ring with the double bond on the upper right, and two methyl groups on the ring carbon just after the double bond, going clockwise.
ring r 0 0 6 90
bond r1=r2
from m1 r3 300
from m2 r3 0
```

<details class="reveal">
<summary>Show the answer</summary>

**3,3-Dimethylcyclohexene.**

In a cycloalkene the C=C is always **C1 and C2**. Number through the double bond toward the methyls: they land on C3 (going the other way, they'd be on C6). No number is needed for the C=C, and no *E*/*Z*: a six-membered ring can only hold a *cis* double bond.

</details>
