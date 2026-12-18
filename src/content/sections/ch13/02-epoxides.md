---
unit: ch13
order: 2
slug: epoxides
title: Making and naming epoxides
summary: Epoxides from alkenes with mCPBA, from halohydrins, and by Sharpless epoxidation, plus the two ways to name them.
status: draft
updated: 2026-12-08
---

An [[epoxide]] is a three-membered ring with one O. The tight ring is strained, which is why epoxides open so easily (next section).

## From alkenes in one step (Ch 8)

- **mCPBA** (or another RCO<sub>3</sub>H) adds one O across the C=C.
- From an achiral alkene you get a [[racemic mixture]]: the O adds to either face equally.

```mol
alt: But-1-ene with mCPBA gives 2-ethyloxirane as a racemic mixture.
caption: One step, both enantiomers.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
origin 0 0
text 1.3 -1.0 "but-1-ene" cap
arrow 3.4 0.3 5.6 0.3
text 4.5 0.7 "mCPBA" num
origin 6.2 0
at e2 0 0
at e3 1 0
at eo 0.5 0.87 "O"
bond e2-e3
bond e2-eo
bond e3-eo
from e4 e3 330
from e5 e4 30
color eo
origin 0 0
text 7.4 -1.0 "2-ethyloxirane (racemic)" cap
```

## From halohydrins (Ch 8)

1. **X<sub>2</sub>, H<sub>2</sub>O** → [[halohydrin]] (anti addition, OH on the more substituted C).
2. **NaH** deprotonates the OH. The O⁻ does an intramolecular S<sub>N</sub>2 and pushes out X⁻, closing the ring.

```mol
alt: 1-Methylcyclohexene with bromine and water gives the trans bromohydrin, with OH on a wedge on the methyl-bearing carbon and Br on a dash on the next carbon. Sodium hydride then closes the epoxide ring. Both products are racemic.
caption: The O⁻ attacks from the back of the C–Br bond, which works because OH and Br are trans.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 150 0.85
origin 0 0
bond a1=a2
text 1.0 -1.6 "1-methylcyclohexene" cap
arrow 2.6 0.3 4.8 0.3
text 3.7 0.7 "Br_{2}" num
text 3.7 -0.15000000000000002 "H_{2}O" num
origin 6.4 0
ring b 0 0 6 90
from bs0 b1 150 0.85
from bs1 b1 90 0.85 "OH"
bond b1>bs1
from bs2 b2 30 0.85 "Br"
bond b2:bs2
origin 0 0
text 6.4 -1.6 "bromohydrin (anti)" cap
arrow 8.5 0.3 10.3 0.3
text 9.4 0.7 "NaH" num
origin 11.6 0
ring c 0 0 6 90
at co 0.87 1.5 "O"
bond c1-co
bond c2-co
from cm c1 150
origin 0 0
color co
text 11.6 -1.6 "epoxide (racemic)" cap
```

## Sharpless epoxidation

[[Sharpless epoxidation]] makes **one enantiomer** of an epoxide (enantioselective).

- **Only works on allylic alcohols**: the OH must be on the carbon right next to the C=C.
- Reagents: **(CH<sub>3</sub>)<sub>3</sub>COOH** (the O source), a **Ti[OCH(CH<sub>3</sub>)<sub>2</sub>]<sub>4</sub>** catalyst, and either **(+)-DET** or **(−)-DET** (diethyl tartrate, the chiral ligand).
- **Which face?** Picture the alkene lying flat, drawn with the CH<sub>2</sub>OH in the **upper right corner**:
  - **(+)-DET:** the O adds from **above** the plane.
  - **(−)-DET:** the O adds from **below** the plane.
- Switching between (+) and (−)-DET gives the **other enantiomer**.

```mol
alt: (E)-Hex-2-en-1-ol with tert-butyl hydroperoxide and titanium isopropoxide. With (+)-DET it gives the (2S,3S) epoxy alcohol, drawn with the CH2OH on a dash and the propyl on a wedge. With (−)-DET it gives the (2R,3R) enantiomer, with CH2OH on a wedge and propyl on a dash.
caption: Same alkene, opposite tartrate, opposite enantiomer.
origin 0 0
at c1 0 0
from oh c1 150 "HO"
from c2 c1 330
from c3 c2 30
bond c2=c3
from c4 c3 330
from c5 c4 30
from c6 c5 330
origin 0 0
text 2.2 -1.5 "(E)-hex-2-en-1-ol" cap
arrow 5.0 0.5 7.6 1.5
text 6.0 1.6 "(+)-DET" num
arrow 5.0 -0.7 7.6 -1.7
text 6.0 -1.9 "(−)-DET" num
origin 10.0 1.6
at p2 0 0
at p3 1 0
at po 0.5 0.87 "O"
bond p2-p3
bond p2-po
bond p3-po
from p1 p2 210
bond p2:p1
from ph p1 150 "HO"
from p4 p3 330
bond p3>p4
from p5 p4 30
from p6 p5 330
color po
origin 0 0
text 14.6 2.0 "(2S,3S)" start
origin 10.0 -2.6
at q2 0 0
at q3 1 0
at qo 0.5 0.87 "O"
bond q2-q3
bond q2-qo
bond q3-qo
from q1 q2 210
bond q2>q1
from qh q1 150 "HO"
from q4 q3 330
bond q3:q4
from q5 q4 30
from q6 q5 330
color qo
origin 0 0
text 14.6 -2.2 "(2R,3R)" start
text 6.5 -4.4 "both: (CH_{3})_{3}COOH, Ti[OCH(CH_{3})_{2}]_{4}" num
```

## Naming epoxides

| Method | How | Example |
|---|---|---|
| **epoxy** | treat the O as an "epoxy" substituent on the parent chain; give both carbons it bridges | 2,3-epoxyhexane |
| **oxirane** | the ring is the parent "oxirane" (O = 1); list the groups on the ring alphabetically | 2-methyl-3-propyloxirane |

```mol
alt: 2,3-Epoxyhexane, also named 2-methyl-3-propyloxirane. 1,2-Epoxy-2-methylbutane, also named 2-ethyl-2-methyloxirane.
caption: Each epoxide has an "epoxy" name and an "oxirane" name.
origin 0 0
at a2 0 0
at a3 1 0
at ao 0.5 0.87 "O"
bond a2-a3
bond a2-ao
bond a3-ao
from a1 a2 210
from a4 a3 330
from a5 a4 30
from a6 a5 330
origin 0 0
text 1.9 -1.3 "2,3-epoxyhexane" cap
text 1.9 -1.8 "2-methyl-3-propyloxirane" num
origin 7.4 0
at b2 0 0
at b3 1 0
at bo 0.5 0.87 "O"
bond b2-b3
bond b2-bo
bond b3-bo
from bx b3 330
from by bx 30
from bm b3 270
origin 0 0
text 8.3 -1.3 "1,2-epoxy-2-methylbutane" cap
text 8.3 -1.8 "2-ethyl-2-methyloxirane" num
```

```quiz
- q: Which compound can be used in a Sharpless epoxidation?
  choices:
    - text: but-3-en-1-ol
      why: Its OH is two carbons away from the C=C. Sharpless needs the OH on the carbon right next to it.
    - text: (*E*)-but-2-en-1-ol
      ok: true
      why: Right. It is an allylic alcohol, with the CH_{2}OH directly on a C=C carbon.
    - text: cyclohexene
      why: It has no OH at all. Sharpless only works on allylic alcohols.
  steps:
    - "Sharpless epoxidation works **only on allylic alcohols**: OH on the carbon next to the C=C."
    - "Only **(E)-but-2-en-1-ol** fits."
- q: An oxirane ring has a methyl on one carbon and an ethyl on the other. What is its oxirane name?
  choices:
    - text: 2-methyl-3-ethyloxirane
      why: Substituents are listed alphabetically, so ethyl comes before methyl.
    - text: 1,2-epoxypentane
      why: The epoxide bridges C2 and C3 of the pentane chain, not C1 and C2.
    - text: 2-ethyl-3-methyloxirane
      ok: true
      why: Right. O is 1, the ring carbons are 2 and 3, and the groups go in alphabetical order.
  steps:
    - "Oxirane: O = 1, the two ring carbons are 2 and 3."
    - "List the groups alphabetically: ethyl, then methyl."
    - "Name: **2-ethyl-3-methyloxirane** (or 2,3-epoxypentane)."
```
