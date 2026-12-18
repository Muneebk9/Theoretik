---
unit: ch9
order: 2
slug: making-alkynes
title: Making alkynes
summary: Two E2 eliminations from vicinal or geminal dihalides, and the alkene → dihalide → alkyne route.
status: draft
updated: 2026-12-08
---

## From dihalides: two E2 reactions in a row

A dihalide loses **two H–X** to make a C≡C. Use a strong base, **2 equivalents** or more (NaNH<sub>2</sub> is typical).

- **[[Vicinal dihalide]]:** the two X's are on **neighboring** carbons.
- **[[Geminal dihalide]]:** the two X's are on the **same** carbon.

Either one works.

## From an alkene: two steps

1. **X<sub>2</sub>** in CH<sub>2</sub>Cl<sub>2</sub> adds across the C=C (anti addition, Ch 8) → vicinal dihalide.
2. **Strong base (2 equiv)** removes two H–X → alkyne.

```mol
alt: Top: pent-2-ene reacts with bromine to give 2,3-dibromopentane, a vicinal dibromide, which with two equivalents of sodium amide gives pent-2-yne. Bottom: 3,3-dichloropentane, a geminal dichloride, also gives pent-2-yne with two equivalents of sodium amide.
caption: Top: alkene → vicinal dibromide → alkyne. Bottom: a geminal dichloride gives the same alkyne.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
bond a2=a3
from a4 a3 30
from a5 a4 330
origin 0 0
arrow 3.8 0.2 5.2 0.2
text 4.5 0.6000000000000001 "Br_{2}" num
origin 5.8 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bx b2 90 0.8 "Br"
from by b3 270 0.8 "Br"
origin 0 0
text 7.6 -1.5 "vicinal dibromide" cap
arrow 9.6 0.2 11.6 0.2
text 10.6 0.6000000000000001 "2 NaNH_{2}" num
origin 12.2 0
at p1 0 0
from p2 p1 0
from p3 p2 0
bond p2#p3
from p4 p3 0
from p5 p4 30
origin 0 0
origin 5.8 -3.4
at g1 0 0
from g2 g1 30
from g3 g2 330
from g4 g3 30
from g5 g4 330
from gx g3 300 0.8 "Cl"
from gy g3 240 0.8 "Cl"
origin 0 0
text 7.6 -5.0 "geminal dichloride" cap
arrow 9.6 -3.2 11.6 -3.2
text 10.6 -2.8000000000000003 "2 NaNH_{2}" num
origin 12.2 -3.4
at q1 0 0
from q2 q1 0
from q3 q2 0
bond q2#q3
from q4 q3 0
from q5 q4 30
origin 0 0
```

**Watch it step by step.** Amide removes an H that is anti to a Br (E2), giving a vinyl bromide. The leftover H and Br are trans, so a second amide does a second E2 and the C=C becomes a C≡C.

```widget
mechanism double-elimination
```

**Tip:** to make a **terminal** alkyne this way, add water at the end. NaNH<sub>2</sub> also removes the acidic terminal H, so the product comes out as the acetylide until it is protonated.

## From a smaller alkyne

Deprotonate a terminal alkyne and alkylate it with a 1° alkyl halide (previous section).

```quiz
- q: Which compound gives but-1-yne when treated with excess NaNH_{2}, then H_{2}O?
  choices:
    - text: 2,3-dibromobutane
      why: Losing two H–Br from C2 and C3 puts the triple bond in the middle, so you get but-2-yne.
    - text: 1,2-dibromobutane
      ok: true
      why: Right. It is a vicinal dibromide with the Br’s on C1 and C2, so two E2’s put the C≡C between C1 and C2.
    - text: 1-bromobutane
      why: One Br allows only one E2, which stops at but-1-ene. A triple bond needs two leaving groups.
  steps:
    - "An alkyne needs **two** H–X lost, so start from a dihalide."
    - "The C≡C forms between the carbons that held the X’s (vicinal) or next to the carbon that held both (geminal)."
    - "Br’s on C1 and C2 → C≡C at C1: **1,2-dibromobutane**."
- q: 1,2-Dibromopentane is turned into pent-1-yne with NaNH_{2}, then H_{2}O. How many equivalents of NaNH_{2} are used up?
  choices:
    - text: "1"
      why: Each E2 removes one H–Br, and you need two of them to get from the dibromide to the C≡C.
    - text: "2"
      why: Two equivalents do the two eliminations. But the product is a terminal alkyne, and its acidic C–H uses up another NH_{2}^{−}.
    - text: "3"
      ok: true
      why: Right. Two go into the two E2’s, and the third removes the terminal alkyne H (pKa ≈ 25). Water then gives that H back.
  steps:
    - "Two E2’s: 2 equiv of NaNH_{2}."
    - "The product HC≡C–R is acidic (pKa ≈ 25), and NH_{2}^{−} (NH_{3} pKa ≈ 38) pulls that H off: 1 more equiv."
    - "Total **3 equivalents**, then H_{2}O protonates the acetylide to give pent-1-yne."
```
