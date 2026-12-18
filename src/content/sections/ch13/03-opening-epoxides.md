---
unit: ch13
order: 3
slug: opening-epoxides
title: Opening epoxides, basic vs acidic
summary: Strong nucleophiles hit the less hindered carbon; under acid the nucleophile goes to the more substituted carbon.
status: draft
updated: 2026-12-08
---

Ring strain makes epoxides react with nucleophiles that would never touch a normal ether. Where the nucleophile ends up depends on the conditions.

## Basic conditions (strong nucleophiles)

- **Strong, negatively charged nucleophiles** (RO⁻, RS⁻, CN⁻, R–MgBr, LiAlH<sub>4</sub> as H⁻) open epoxides by **[[S_{N}2|sn2]]**.
- The nucleophile **always** attacks the **less hindered** carbon.
- It attacks from the back, so that carbon is **inverted**. Then **H<sub>2</sub>O** (the separate workup step) protonates the O⁻ to give the alcohol.

```mol
alt: 2-Ethyloxirane opened by four strong nucleophiles, each followed by water. Sodium methoxide gives 1-methoxybutan-2-ol. Sodium cyanide gives 3-hydroxypentanenitrile. Methylmagnesium bromide gives pentan-3-ol. Lithium aluminum hydride gives butan-2-ol. In every case the new group, shown in violet, is on the CH2 end.
caption: Strong nucleophile → the less hindered carbon (the CH₂).
origin 0 -3.0
at e2 0 0
at e3 1 0
at eo 0.5 0.87 "O"
bond e2-e3
bond e2-eo
bond e3-eo
from e4 e3 330
from e5 e4 30
origin 0 0
text 1.4 -4.0 "2-ethyloxirane" cap
arrow 3.6 1.4 6.4 1.4
text 5.0 1.7999999999999998 "1. NaOCH_{3}" num
text 5.0 0.95 "2. H_{2}O" num
origin 8.4 1.0
at r01 0 0
from r02 r01 30
from r0o r02 90 "OH"
from r03 r02 330
from r04 r03 30
from r0n r01 150 "H3CO"
color r0n
origin 0 0
text 11.6 1.2 "1-methoxybutan-2-ol" start
arrow 3.6 -1.2000000000000002 6.4 -1.2000000000000002
text 5.0 -0.8000000000000002 "1. NaCN" num
text 5.0 -1.6500000000000001 "2. H_{2}O" num
origin 8.4 -1.6
at r11 0 0
from r12 r11 30
from r1o r12 90 "OH"
from r13 r12 330
from r14 r13 30
from r1c r11 150
from r1n r1c 150 "N"
bond r1c#r1n
color r1c r1n
origin 0 0
text 11.6 -1.4000000000000001 "3-hydroxypentanenitrile" start
arrow 3.6 -3.8 6.4 -3.8
text 5.0 -3.4 "1. CH_{3}MgBr" num
text 5.0 -4.25 "2. H_{2}O" num
origin 8.4 -4.2
at r21 0 0
from r22 r21 30
from r2o r22 90 "OH"
from r23 r22 330
from r24 r23 30
from r2n r21 150
color r2n
origin 0 0
text 11.6 -4.0 "pentan-3-ol" start
arrow 3.6 -6.4 6.4 -6.4
text 5.0 -6.0 "1. LiAlH_{4}" num
text 5.0 -6.8500000000000005 "2. H_{2}O" num
origin 8.4 -6.800000000000001
at r31 0 0
from r32 r31 30
from r3o r32 90 "OH"
from r33 r32 330
from r34 r33 30
from r3n r31 150 "H"
color r3n
origin 0 0
text 11.6 -6.6000000000000005 "butan-2-ol" start
```

- Grignard + epoxide makes a **new C–C bond** with the OH on the very next carbon.

**Watch it step by step.** Methoxide opens 2-ethyloxirane at the CH<sub>2</sub>, then water protonates the alkoxide:

```widget
mechanism epoxide-opening
```

## Acidic conditions

- The acid protonates the epoxide O first. The C–O bonds weaken, and the **more substituted** carbon carries more of the δ+ (like a carbocation).
- So the (weak) nucleophile **always** adds to the **more substituted** carbon.
- It still comes in from the back (anti), so you get **trans** products from ring epoxides.

```mol
alt: 2-Ethyl-2-methyloxirane opened under acid. HBr gives 2-bromo-2-methylbutan-1-ol. Sulfuric acid in methanol gives 2-methoxy-2-methylbutan-1-ol. Sulfuric acid in water gives 2-methylbutane-1,2-diol. The new group, shown in violet, is on the tertiary carbon.
caption: Acid → the more substituted carbon.
origin 0 -2.0
at f2 0 0
at f3 1 0
at fo 0.5 0.87 "O"
bond f2-f3
bond f2-fo
bond f3-fo
from fx f3 330
from fy fx 30
from fm f3 270
origin 0 0
text 1.4 -3.6 "2-ethyl-2-methyloxirane" cap
arrow 3.8 1.2 6.4 1.2
text 5.1 1.6 "HBr" num
origin 7.4 0.8
at g0o 0 0 "HO"
from g01 g0o 330
from g02 g01 30
from g0n g02 90 "Br"
from g0m g02 270
from g03 g02 330
from g04 g03 30
color g0n
origin 0 0
text 11.4 1.0 "2-bromo-2-methylbutan-1-ol" start
arrow 3.8 -1.5999999999999999 6.4 -1.5999999999999999
text 5.1 -1.1999999999999997 "H_{2}SO_{4}" num
text 5.1 -2.05 "CH_{3}OH" num
origin 7.4 -1.9999999999999998
at g1o 0 0 "HO"
from g11 g1o 330
from g12 g11 30
from g1n g12 90 "OCH3"
from g1m g12 270
from g13 g12 330
from g14 g13 30
color g1n
origin 0 0
text 11.4 -1.7999999999999998 "2-methoxy-2-methylbutan-1-ol" start
arrow 3.8 -4.3999999999999995 6.4 -4.3999999999999995
text 5.1 -3.9999999999999996 "H_{2}SO_{4}" num
text 5.1 -4.85 "H_{2}O" num
origin 7.4 -4.8
at g2o 0 0 "HO"
from g21 g2o 330
from g22 g21 30
from g2n g22 90 "OH"
from g2m g22 270
from g23 g22 330
from g24 g23 30
color g2n
origin 0 0
text 11.4 -4.6 "2-methylbutane-1,2-diol" start
```

**Watch it step by step.** Methanol opens 2-ethyl-2-methyloxirane under acid, at the more substituted carbon:

```widget
mechanism epoxide-opening-acid
```

## Side by side

| Conditions | Nucleophile | Attacks | Why |
|---|---|---|---|
| basic / neutral | strong, charged (RO⁻, RS⁻, CN⁻, RMgBr, H⁻) | **less** hindered C | S<sub>N</sub>2: sterics decide |
| acidic (H–X, H<sub>2</sub>SO<sub>4</sub> + ROH or H<sub>2</sub>O) | weak, neutral (H<sub>2</sub>O, ROH) or X⁻ | **more** substituted C | carbocation-like: charge decides |

```quiz
- q: 2,2-Dimethyloxirane reacts with NaOCH_{3} in CH_{3}OH, then H_{2}O. What is the product?
  choices:
    - text: 2-methoxy-2-methylpropan-1-ol
      why: That has OCH_{3} on the more substituted carbon, which is what happens under acid.
    - text: 1-methoxy-2-methylpropan-2-ol
      ok: true
      why: Right. Methoxide is a strong nucleophile, so it does S_{N}2 at the less hindered CH_{2}.
    - text: 2-methylpropane-1,2-diol
      why: Water only protonates the alkoxide at the end. Methoxide is what opens the ring.
  steps:
    - "Strong, charged nucleophile → **basic** conditions → S_{N}2."
    - "S_{N}2 hits the **less hindered** carbon, the CH_{2}."
    - "Product: CH_{3}OCH_{2}C(CH_{3})_{2}OH, **1-methoxy-2-methylpropan-2-ol**."
- q: The same epoxide, 2,2-dimethyloxirane, reacts with CH_{3}OH and a little H_{2}SO_{4}. What is the product?
  choices:
    - text: 2-methoxy-2-methylpropan-1-ol
      ok: true
      why: Right. Under acid, the more substituted carbon carries more δ+, so methanol adds there.
    - text: 1-methoxy-2-methylpropan-2-ol
      why: That is the basic-conditions product. Acid changes where the nucleophile goes.
    - text: 2-methylpropene and methanol
      why: The epoxide ring opens. Nothing is eliminated.
  steps:
    - "Acid protonates the epoxide O first."
    - "The **more substituted** carbon holds more + charge, so the weak nucleophile (CH_{3}OH) attacks there."
    - "Product: HOCH_{2}C(CH_{3})_{2}OCH_{3}, **2-methoxy-2-methylpropan-1-ol**."
```
