---
unit: ch20
order: 5
slug: esters
title: Esters
summary: Naming esters and lactones, four ways to make them, hydrolysis and saponification, and DIBAL versus LiAl(Ot-Bu)₃H.
status: draft
updated: 2026-12-08
---

## Naming

1. Name the group on the O (R') **first**, as a substituent (methyl, ethyl...).
2. Name the acyl part like the acid, but change **-oic acid** to **-oate** (common names: **-ate**).
3. A **cyclic ester** is a **[[lactone]]**.

```mol
alt: Methyl propanoate, isopropyl acetate, ethyl benzoate, and a five-membered lactone with the ring oxygen next to the carbonyl.
caption: Alkyl group first, then the -oate.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "O"
color az
from ae1 az 30
origin 0 0
text 1.7 -1.0 "methyl propanoate" cap
origin 4.6 0
at i1 0 0
from i2 i1 30
from io i2 90 "O"
bond i2=io
from iz i2 330 "O"
color iz
from ie1 iz 30
from ie2 ie1 90
from ie3 ie1 330
origin 0 0
text 6.0 -1.0 "isopropyl acetate" cap
origin 1.0 -3.8
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 1.0 -3.8
from bo bs0 90 "O"
bond bs0=bo
from bz bs0 330 "O"
from be1 bz 30
from be2 be1 330
color bz
origin 0 0
text 1.8 -5.4 "ethyl benzoate" cap
at l1 7.2 -3.149
at l2 8.009 -3.737 "O"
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
text 7.2 -5.4 "a lactone (cyclic ester)" cap
```

## Making esters

| From | Reagents |
|---|---|
| **carboxylic acid** | **R'OH, H<sub>2</sub>SO<sub>4</sub> (cat.)** or TsOH (Fischer esterification, reversible) |
| **carboxylic acid** | **1. NaH, 2. R'–X** |
| **acyl chloride** | **R'OH, pyridine**, or **R'ONa** |
| **anhydride** | **R'OH, pyridine**, or **R'ONa** |

```mol
alt: Benzoic acid reacts reversibly with methanol and catalytic sulfuric acid to give methyl benzoate plus water.
caption: Fischer esterification. Removing water pushes it to the right.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
origin 1.0 0
from ao as0 90 "O"
bond as0=ao
from ah as0 330 "OH"
origin 0 0
text 1.6 -1.6 "benzoic acid" cap
arrow 4.4 0.3 7.0 0.3 eq
text 5.7 0.7 "CH_{3}OH" num
text 5.7 -0.15000000000000002 "H_{2}SO_{4} (cat.)" num
origin 8.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 8.4 0
from bo bs0 90 "O"
bond bs0=bo
from bz bs0 330 "O"
from bm bz 30
color bz
origin 0 0
text 9.0 -1.6 "methyl benzoate" cap
text 12.0 0.1 "+ H_{2}O" bold start
```

**Watch it step by step.** Fischer esterification is six steps, all reversible: protonate, add, deprotonate, protonate, eliminate, deprotonate. Follow the one methanol that carries every proton.

```widget
mechanism fischer-esterification
```

## Reactions with mild nucleophiles

| Reagents | Product | Name |
|---|---|---|
| **HNR<sub>2</sub>** | **amide** | |
| **H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** + R'OH | **acidic hydrolysis** |
| **1. NaOH, H<sub>2</sub>O, 2. H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** + R'OH | **[[saponification]]** (basic hydrolysis) |

```mol
alt: Ethyl butanoate with dimethylamine gives N,N-dimethylbutanamide. With water and acid it gives butanoic acid. With sodium hydroxide and water, then acid, it also gives butanoic acid.
caption: Ester → amide or acid.
origin 0 -0.3
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from cz c4 330 "O"
color cz
from ce1 cz 30
from ce2 ce1 330
origin 0 0
text 2.0 -1.4 "ethyl butanoate" cap

line 5.6 0.2 6.4 2.4
arrow 6.4 2.4 9.2 2.4
text 7.8 2.8 "(CH_{3})_{2}NH" num
origin 9.8 2.1
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from az a4 330 "N"
color az
from am1 az 30
from am2 az 270
origin 0 0
text 14.4 2.3 "amide" start
line 5.6 0.2 6.4 0.0
arrow 6.4 0.0 9.2 0.0
text 7.8 0.4 "H_{2}O, H^{+}" num
origin 9.8 -0.3
at h1 0 0
from h2 h1 30
from h3 h2 330
from h4 h3 30
from ho h4 90 "O"
bond h4=ho
from hz h4 330 "OH"
color hz
origin 0 0
text 14.4 -0.1 "acidic hydrolysis" start
line 5.6 0.2 6.4 -2.4
arrow 6.4 -2.4 9.2 -2.4
text 7.8 -2.0 "1. NaOH, H_{2}O" num
text 7.8 -2.85 "2. H_{2}O, H^{+}" num
origin 9.8 -2.7
at s1 0 0
from s2 s1 30
from s3 s2 330
from s4 s3 30
from so s4 90 "O"
bond s4=so
from sz s4 330 "OH"
color sz
origin 0 0
text 14.4 -2.5 "saponification" start
```

**Watch the acid route step by step.** It is Fischer esterification run backward. Saponification, the one-way basic version, follows below:

```widget
mechanism ester-hydrolysis
```

**Watch it step by step.** Saponification is addition, then elimination, then a proton transfer that can't reverse. The acid only appears after the H<sub>3</sub>O<sup>+</sup> workup:

```widget
mechanism saponification
```

## Reactions with hydrides and organometallics

- **DIBAL and LiAl(OR)<sub>3</sub>H are different.** DIBAL is **more reactive** and reduces **esters to aldehydes**. **LiAl(Ot-Bu)<sub>3</sub>H does not react with esters**, only with acyl chlorides and anhydrides.

| Reagent | Product |
|---|---|
| **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | **1° alcohol** (plus R'OH) |
| **1. DIBAL, 2. H<sub>2</sub>O, H<sup>+</sup>** | **aldehyde** |
| **1. R'–MgBr, 2. H<sub>2</sub>O, H<sup>+</sup>** | **3° alcohol** (two R' added) |
| **R'<sub>2</sub>CuLi** or **LiAl(Ot-Bu)<sub>3</sub>H** | **no reaction** |

```mol
alt: Ethyl butanoate with LiAlH4 gives butan-1-ol. With DIBAL it gives butanal. With excess methylmagnesium bromide it gives 2-methylpentan-2-ol. Lithium dimethylcuprate or lithium tri-tert-butoxyaluminum hydride give no reaction.
caption: DIBAL stops at the aldehyde. Cuprates and LiAl(Ot-Bu)₃H leave esters alone.
origin 0 -0.3
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from cz c4 330 "O"
color cz
from ce1 cz 30
from ce2 ce1 330
origin 0 0
text 2.0 -1.4 "ethyl butanoate" cap

line 5.6 0.2 6.4 3.6
arrow 6.4 3.6 9.8 3.6
text 8.100000000000001 4.0 "1. LiAlH_{4}" num
text 8.100000000000001 3.15 "2. H_{2}O, H^{+}" num
origin 10.4 3.3
at l1 0 0
from l2 l1 30
from l3 l2 330
from l4 l3 30
from lh l4 330 "OH"
color lh
origin 0 0
text 15.2 3.5 "1° alcohol" start
line 5.6 0.2 6.4 1.2
arrow 6.4 1.2 9.8 1.2
text 8.100000000000001 1.6 "1. DIBAL" num
text 8.100000000000001 0.75 "2. H_{2}O, H^{+}" num
origin 10.4 0.9
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from do d4 330 "O"
bond d4=do
color do
origin 0 0
text 15.2 1.1 "aldehyde" start
line 5.6 0.2 6.4 -1.2
arrow 6.4 -1.2 9.8 -1.2
text 8.100000000000001 -0.7999999999999999 "1. CH_{3}MgBr (excess)" num
text 8.100000000000001 -1.65 "2. H_{2}O, H^{+}" num
origin 10.4 -1.5
at g1 0 0
from g2 g1 30
from g3 g2 330
from g4 g3 30
from gh g4 90 "OH"
from gm1 g4 330
from gm2 g4 270
color gh gm1 gm2
origin 0 0
text 15.2 -1.3 "3° alcohol" start
line 5.6 0.2 6.4 -3.6
arrow 6.4 -3.6 9.8 -3.6
text 8.100000000000001 -3.2 "(CH_{3})_{2}CuLi" num
text 8.100000000000001 -4.05 "or LiAl(Ot-Bu)_{3}H" num
origin 10.4 -3.9

origin 0 0
text 15.2 -3.7 "no reaction" start
```

**Watch it step by step.** Why the Grignard adds twice:

```widget
mechanism grignard-ester
```

And the same two-step pattern with hydride as the nucleophile:

```widget
mechanism lialh4-ester
```

```quiz
- q: Name CH_{3}CH_{2}CO_{2}CH_{3}.
  choices:
    - text: methyl propanoate
      ok: true
      why: Right. The group on the O (methyl) comes first, then the acyl part, propanoic → propanoate.
    - text: propyl methanoate
      why: That is HCO_{2}CH_{2}CH_{2}CH_{3}. Here the three-carbon part holds the C=O.
    - text: ethyl acetate
      why: Ethyl acetate is CH_{3}CO_{2}CH_{2}CH_{3}, an isomer with the groups the other way round.
  steps:
    - "O–R′ part: CH_{3} → methyl."
    - "Acyl part: CH_{3}CH_{2}CO– (3 C) → propanoate."
    - "Name: **methyl propanoate**."
- q: Ethyl benzoate is treated with 1. DIBAL, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: benzyl alcohol
      why: That is what LiAlH_{4} gives. DIBAL stops at the aldehyde.
    - text: no reaction
      why: That is true for LiAl(Ot-Bu)_{3}H, which doesn’t touch esters. DIBAL is more reactive.
    - text: benzaldehyde
      ok: true
      why: Right. DIBAL reduces an ester to the aldehyde (plus ethanol).
  steps:
    - "DIBAL: ester → aldehyde. LiAlH_{4}: ester → 1° alcohol. LiAl(Ot-Bu)_{3}H: no reaction."
    - "Product: **benzaldehyde**."
```
