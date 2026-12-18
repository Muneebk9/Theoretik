---
unit: ch9
order: 1
slug: alkynes-structure-and-acidity
title: Alkynes, acetylides and naming
summary: The structure of the triple bond, why terminal alkynes are acidic, acetylide alkylation, and naming enynes.
status: draft
updated: 2026-12-08
---

## Structure

- An **[[alkyne]]** has a C≡C: **one σ bond + two π bonds**.
- The alkyne carbons are **sp**, with a **180°** (linear) angle. Draw the C≡C and its two neighbors in a straight line.

<div class="formula">Acyclic alkyne: C<sub>n</sub>H<sub>2n−2</sub> &nbsp;&nbsp;·&nbsp;&nbsp; Cyclic alkyne: C<sub>n</sub>H<sub>2n−4</sub></div>

```mol
alt: A terminal alkyne, R–C≡C–H, with the triple bond at the end of the chain, and an internal alkyne, R–C≡C–R, with carbon groups on both sides.
caption: Terminal: an H on the triple bond. Internal: carbons on both ends.
origin 0 0
at a 0 0 "R"
from b a 0
from c b 0
bond b#c
from h c 0 0.8 "H"
origin 0 0
text 1.4 -1.0 "terminal alkyne" cap
origin 5 0
at a2 0 0 "R"
from b2 a2 0
from c2 b2 0
bond b2#c2
from d2 c2 0 "R"
origin 0 0
text 6.5 -1.0 "internal alkyne" cap
```

- A ring has to be big to hold a linear C≡C. Cyclooctyne (8 carbons) is the smallest stable cyclic alkyne.

## Terminal alkynes are acidic

The C–H of a terminal alkyne has **pKa ≈ 25**, far lower than an alkene (≈ 44) or alkane (≈ 50). The sp carbon has 50% s-character, so it holds the − charge close to the nucleus (Ch 3).

- A strong enough base removes it, giving an **[[acetylide ion]]**: NaH, LDA, *n*-BuLi or NaNH<sub>2</sub>.
- Hydroxide and alkoxides are **not** strong enough (water pKa 15.7 &lt; 25).

## Alkylation: making a bigger alkyne

The acetylide is a strong nucleophile. It does **S<sub>N</sub>2** on an alkyl halide and makes a new C–C bond.

```mol
alt: Top: propyne with sodium amide loses its terminal hydrogen to give the propynide acetylide ion with sodium. Bottom: the acetylide's lone pair attacks the CH2 carbon of bromoethane as bromide leaves, giving pent-2-yne.
caption: Deprotonate, then S<sub>N</sub>2. The new C–C bond turns a terminal alkyne into an internal one.
origin 0 0
at a 0 0
from b a 0
from c b 0
bond b#c
from h c 0 0.8 "H"
origin 0 0
arrow 3.4 0 5.4 0
text 4.4 0.4 "NaNH_{2}" num
origin 6.0 0
at a2 0 0
from b2 a2 0
from c2 b2 0 "C"
bond b2#c2
lp c2 0
charge c2 - 60
origin 0 0
text 9.0 0 "Na^{+}" bold
text 7.0 -1.0 "acetylide ion" cap
origin 0 -3.2
at k 0 0
from k2 k 0
from k3 k2 0 "C"
bond k2#k3
lp k3 0
charge k3 - 60
at e2 3.4 0
from br e2 0 "Br"
lp br 0 90 270
from e1 e2 120
origin 0 0
curve @k3/0 @e2 -0.5
curve @e2-br @br/270 -0.9
arrow 6.4 -3.2 8.0 -3.2
text 7.2 -2.8000000000000003 "S_{N}2" num
origin 8.6 -3.2
at p1 0 0
from p2 p1 0
from p3 p2 0
bond p2#p3
from p4 p3 0
from p5 p4 30
origin 0 0
text 10.6 -4.2 "pent-2-yne" cap
```

- Works with **methyl and 1°** alkyl halides (LG = Cl, Br, I, OTs, OTf).
- With **2° and 3°** alkyl halides the acetylide acts as a base instead: **E2 only**, no alkylation.

**Watch it step by step.** Amide deprotonates propyne, then the acetylide does S<sub>N</sub>2 on bromoethane:

```widget
mechanism acetylide-alkylation
```

## Naming

- Same rules as alkenes, with the suffix **-yne**.
- **Alkenes and alkynes count equally.** Give the lowest numbers to the multiple bonds as a set.
- If there is still a tie, the **alkene** gets the lower number.
- With both, the name ends in **-en-…-yne**, e.g. pent-1-en-4-yne.
- Alcohols and amines outrank both (Ch 12): the OH gets the lowest number first.

```mol
alt: Two examples. Pent-1-en-4-yne: a five-carbon chain with a double bond at one end and a triple bond at the other. (E)-Hept-5-en-1-yne: a seven-carbon chain with a triple bond at carbon 1 and a trans double bond between carbons 5 and 6.
caption: Left: 1,4 from either end, so the alkene gets the 1. Right: numbering from the alkyne end gives 1,5 instead of 2,6.
origin 0 0
at c1 0 0
from c2 c1 30
bond c1=c2
from c3 c2 330
from c4 c3 30
from c5 c4 30
bond c4#c5
origin 0 0
text 1.7 -1.0 "pent-1-en-4-yne" cap
origin 5.4 0.4
at d1 0 0
from d2 d1 0
from d3 d2 0
bond d1#d2
from d4 d3 330
from d5 d4 30
from d6 d5 330
bond d5=d6
from d7 d6 30
origin 0 0
text 7.8 -1.4 "(E)-hept-5-en-1-yne" cap
```

```quiz
- q: Name HC≡CCH_{2}CH_{2}CH=CH_{2}.
  choices:
    - text: hex-5-en-1-yne
      why: Both ends give the multiple bonds the numbers 1 and 5. On a tie like that, the alkene gets the lower number, not the alkyne.
    - text: hex-1-yn-5-ene
      why: The suffix order is always -en-…-yne, with the ending -yne last. And on the tie, the alkene takes the 1.
    - text: hex-1-en-5-yne
      ok: true
      why: Right. Either end gives 1 and 5, so the tie goes to the alkene. Number from the CH_{2}= end.
  steps:
    - "Six carbons hold both multiple bonds: hex-…-en-…-yne."
    - "From the CH_{2}= end: C=C at 1, C≡C at 5. From the HC≡ end: C≡C at 1, C=C at 5. Same set, {1, 5}."
    - "Tie → the alkene gets the lower number: **hex-1-en-5-yne**."
- q: You want pent-1-yne from sodium acetylide, HC≡C^{−} Na^{+}. Which alkyl halide do you add?
  choices:
    - text: 2-bromopropane
      why: It has the right three carbons, but it is 2°. The acetylide is a strong base, so with a 2° halide it does E2 and makes propene.
    - text: 1-bromopropane
      ok: true
      why: Right. A 1° halide does S_{N}2, adding a straight three-carbon chain to the two alkyne carbons. That makes HC≡CCH_{2}CH_{2}CH_{3}.
    - text: bromoethane
      why: That adds only two carbons, giving but-1-yne. Pent-1-yne needs three more carbons.
  steps:
    - "Pent-1-yne = HC≡C–CH_{2}CH_{2}CH_{3}. The acetylide brings 2 carbons, so the halide must bring 3."
    - "It has to be **methyl or 1°**: 2° and 3° halides give E2 with an acetylide."
    - "So: **1-bromopropane**."
```
