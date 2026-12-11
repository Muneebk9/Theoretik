---
unit: ch4
order: 7
slug: common-mistakes
title: Common mistakes
summary: "The slips that cost the most points in Chapter 4: hidden longest chains, numbering, alphabetizing, chairs, ring flips and heats of combustion."
status: draft
updated: 2026-12-11
---

These are the errors that show up most on Chapter 4 problems. Each one has the quick check that catches it.

### 1. Missing a longest chain that bends

**✗ Wrong:** "2-ethylpentane".

**✓ Right:** the longest chain doesn't have to run straight across the drawing. An ethyl on C2 extends the chain, so this is really **3-methylhexane**. A name with 1-methyl or 2-ethyl on a chain is a red flag.

### 2. Numbering from the end nearest one branch

**✗ Wrong:** with two or more substituents, numbering from whichever end is closest to a single branch.

**✓ Right:** with two or more substituents, number so the **second substituent** gets the lowest number. 2,4-Dimethylhexane, not 3,5-dimethylhexane: the second methyl is on C4 one way and C5 the other. One substituent? Just give it the lowest number.

### 3. Alphabetizing with the prefixes

**✗ Wrong:** 2,2-dimethyl-4-ethylheptane ("d" before "e").

**✓ Right:** ignore di-, tri-, *sec*- and *tert*- when alphabetizing: **4-ethyl-2,2-dimethylheptane**. But *iso* is part of the name: isopropyl goes under "i".

### 4. Treating conformations as different compounds

**✗ Wrong:** "The anti and gauche forms of butane are isomers."

**✓ Right:** they are the **same molecule**, turned around a single bond. They interconvert millions of times a second at room temperature.

### 5. "A wedge is always axial"

**✗ Wrong:** putting every wedge group on an axial bond.

**✓ Right:** a wedge means **up**. On an up carbon, up is axial; on a down carbon, up is equatorial. Work out which kind of carbon it is first.

### 6. A ring flip changing cis or trans

**✗ Wrong:** "After the ring flip, the cis compound becomes trans."

**✓ Right:** a ring flip swaps axial ↔ equatorial, but **up stays up**. Cis stays cis; only bond-breaking can change it.

### 7. Reading heats of combustion backwards

**✗ Wrong:** "More heat released, so it's more stable."

**✓ Right:** more heat out means more energy was stored, so **less stable**. And compare **isomers** only; a bigger molecule always releases more heat.

## Try it

This is the "isooctane" that sets 100 on the octane scale. Give its IUPAC name.

```mol
alt: Bond-line structure of a branched alkane: a five-carbon zigzag chain with two methyl groups on the second carbon and one methyl group on the fourth carbon.
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from m1 b2 60
from m2 b2 120
from m4 b4 90
```

<details class="reveal">
<summary>Show the answer</summary>

**2,2,4-Trimethylpentane.**

1. Longest chain: 5 carbons → pentane. (Any path through the branches is still 5 long.)
2. Number from the left: methyls on 2, 2, 4. From the right: 2, 4, 4. The second substituent gets 2 from the left and 4 from the right, so number from the left.
3. Three methyls → trimethyl, with one number each: 2,2,4-.

</details>
