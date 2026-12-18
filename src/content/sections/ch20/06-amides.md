---
unit: ch20
order: 6
slug: amides
title: Amides
summary: Naming amides and lactams, how many equivalents of amine you need, and reducing, dehydrating and hydrolyzing amides.
status: draft
updated: 2026-12-08
---

## Naming

- **1° amides**: same rules as carboxylic acids, but **-oic acid → -amide**.
- **2° and 3° amides**: put **N-** before the name of each group on the nitrogen, in alphabetical order (N-ethyl-N-methyl...).
- A **cyclic amide** is a **[[lactam]]**.

```mol
alt: Propanamide, a primary amide with NH2. N-Methylbutanamide, with one methyl and one H on nitrogen. N,N-Dimethylbenzamide, with two methyls on nitrogen. A five-membered lactam with NH in the ring next to the carbonyl.
caption: N- tells you which groups sit on the nitrogen.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "NH2"
color az
origin 0 0
text 1.3 -1.4 "propanamide" cap
origin 4.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bz b4 330 "N"
color bz
from bh bz 270 0.7 "H"
from bm bz 30
color bm
origin 0 0
text 5.9 -1.7 "N-methylbutanamide" cap
origin 1.0 -4.0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 1.0 -4.0
from co cs0 90 "O"
bond cs0=co
from cn cs0 330 "N"
from cm1 cn 30
from cm2 cn 270
color cn cm1 cm2
origin 0 0
text 1.6 -5.8 "N,N-dimethylbenzamide" cap
at l1 7.2 -3.149
at l2 8.009 -3.737 "NH"
at l3 7.7 -4.688
at l4 6.7 -4.688
at l5 6.391 -3.737
bond l1-l2
bond l2-l3
bond l3-l4
bond l4-l5
bond l5-l1
origin 7.2 -4.0
from lo l1 90 0.85 "O"
bond l1=lo
color l2
origin 0 0
text 7.2 -5.4 "a lactam (cyclic amide)" cap
```

## Making amides

| From | Amine needed | Why |
|---|---|---|
| **ester** | **1 equiv.** HNR<sub>2</sub> | the by-product is an **alcohol** (pK<sub>a</sub> 16), which doesn't use up amine |
| **acyl chloride** | **2 equiv.** (or 1 equiv. + pyridine) | the by-product is **HCl**, which protonates one amine |
| **anhydride** | **2 equiv.** (or 1 equiv. + pyridine) | the by-product is a **carboxylic acid**, which protonates one amine |

```mol
alt: Propanoyl chloride reacts with two equivalents of methylamine to give N-methylpropanamide plus methylammonium chloride. The second equivalent of amine traps the HCl.
caption: Why the acyl chloride route needs two equivalents.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "Cl"
color az
origin 0 0
text 1.3 -1.4 "propanoyl chloride" cap
arrow 3.4 0.3 6.4 0.3
text 4.9 0.7 "2 CH_{3}NH_{2}" num
origin 7.0 0
at b1 0 0
from b2 b1 330
from b3 b2 30
from bo b3 90 "O"
bond b3=bo
from bz b3 330 "N"
color bz
from bh bz 270 0.7 "H"
from bm bz 30
color bm
origin 0 0
text 8.6 -1.9 "N-methylpropanamide" cap
text 11.0 0.1 "+" bold
text 12.8 0.0 "CH_{3}NH_{3}^{+} Cl⁻" bold
text 12.8 -0.7 "(the 2nd equivalent traps HCl)" num
```

## Reactions

| Reagents | Product |
|---|---|
| **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | **amine** (the C=O becomes CH<sub>2</sub>) |
| **SOCl<sub>2</sub>** | **nitrile** (**only 1° amides**, R–CONH<sub>2</sub>) |
| **H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** (acidic hydrolysis) |
| **1. NaOH, H<sub>2</sub>O, heat, 2. H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** (basic hydrolysis) |

```mol
alt: Butanamide with LiAlH4 gives butan-1-amine. With thionyl chloride it gives butanenitrile. With aqueous acid it gives butanoic acid, and with sodium hydroxide, water and heat followed by acid it also gives butanoic acid.
caption: LAH keeps the N but removes the O.
origin 0 -0.3
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from cz c4 330 "NH2"
color cz
origin 0 0
text 1.7 -1.4 "butanamide" cap

line 4.6 0.2 5.4 4.05
arrow 5.4 4.05 8.6 4.05
text 7.0 4.45 "1. LiAlH_{4}" num
text 7.0 3.5999999999999996 "2. H_{2}O, H^{+}" num
origin 9.2 3.75
at l1 0 0
from l2 l1 30
from l3 l2 330
from l4 l3 30
from lh l4 330 "NH2"
color lh
origin 0 0
text 14.2 3.95 "amine (C=O → CH_{2})" start
line 4.6 0.2 5.4 1.35
arrow 5.4 1.35 8.6 1.35
text 7.0 1.75 "SOCl_{2}" num
origin 9.2 1.05
at n1 0 0
from n2 n1 330
from n3 n2 30
from n4 n3 330
from nn n4 330 "N"
bond n4#nn
color nn
origin 0 0
text 14.2 1.25 "nitrile (1° amides only)" start
line 4.6 0.2 5.4 -1.35
arrow 5.4 -1.35 8.6 -1.35
text 7.0 -0.9500000000000001 "H_{2}O, H^{+}" num
origin 9.2 -1.65
at h1 0 0
from h2 h1 30
from h3 h2 330
from h4 h3 30
from ho h4 90 "O"
bond h4=ho
from hz h4 330 "OH"
color hz
origin 0 0
text 14.2 -1.45 "acidic hydrolysis" start
line 4.6 0.2 5.4 -4.05
arrow 5.4 -4.05 8.6 -4.05
text 7.0 -3.65 "1. NaOH, H_{2}O, heat" num
text 7.0 -4.5 "2. H_{2}O, H^{+}" num
origin 9.2 -4.35
at s1 0 0
from s2 s1 30
from s3 s2 330
from s4 s3 30
from so s4 90 "O"
bond s4=so
from sz s4 330 "OH"
color sz
origin 0 0
text 14.2 -4.15 "basic hydrolysis" start
```

**Watch the acid route step by step.** Protonate, add water, move a proton to N, and NH<sub>3</sub> leaves:

```widget
mechanism amide-hydrolysis
```

```quiz
- q: Benzoyl chloride is turned into N-methylbenzamide with methylamine and no pyridine. How many equivalents of methylamine are needed?
  choices:
    - text: "1"
      why: The HCl formed protonates a methylamine, and a protonated amine can’t react.
    - text: "2"
      ok: true
      why: Right. One equivalent makes the amide; the second soaks up the HCl as CH_{3}NH_{3}^{+} Cl^{−}.
    - text: "3"
      why: Only one HCl forms per amide, so one extra equivalent is enough.
  steps:
    - "Acyl chloride + amine → amide + **HCl**."
    - "HCl protonates one amine → need **2 equivalents** (or 1 + pyridine)."
- q: N,N-Dimethylacetamide, CH_{3}CON(CH_{3})_{2}, is treated with 1. LiAlH_{4}, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: ethanol and dimethylamine
      why: LiAlH_{4} doesn’t cut the C–N bond. It removes the C=O oxygen instead.
    - text: CH_{3}CH_{2}N(CH_{3})_{2}, an amine
      ok: true
      why: Right. LiAlH_{4} turns the amide C=O into CH_{2}, giving N,N-dimethylethanamine.
    - text: acetaldehyde
      why: Amides are reduced all the way, and the N stays attached.
  steps:
    - "Amide + LiAlH_{4} → **amine**: C=O becomes CH_{2}."
    - "CH_{3}C(=O)N(CH_{3})_{2} → **CH_{3}CH_{2}N(CH_{3})_{2}**."
```
