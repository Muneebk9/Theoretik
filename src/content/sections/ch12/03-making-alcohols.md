---
unit: ch12
order: 3
slug: making-alcohols
title: Making alcohols
summary: Alcohols from alkyl halides, from alkenes, and by reducing carbonyls, plus which reducing agent touches what.
status: draft
updated: 2026-12-08
---

## From alkyl halides (Ch 7)

- **1° halide + NaOH** → 1° alcohol by [[S_{N}2|sn2]].
- **3° halide + H<sub>2</sub>O** → 3° alcohol by [[S_{N}1|sn1]] (a strong base would cause elimination instead).

```mol
alt: 1-Bromobutane with sodium hydroxide gives butan-1-ol by SN2. 2-Bromo-2-methylbutane with water gives 2-methylbutan-2-ol by SN1.
caption: Pick the mechanism that suits the halide.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ab a4 330 "Br"
origin 0 0
arrow 3.9 0.3 5.8 0.3
text 4.85 0.7 "NaOH" num
text 4.85 -0.15000000000000002 "S_{N}2" num
origin 6.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 330 "OH"
color bo
origin 0 0
text 7.7 -0.9 "butan-1-ol (1°)" cap
origin 0 -3.0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from cm c2 120
from cb c2 60 "Br"
origin 0 0
arrow 3.6 -2.7 5.6 -2.7
text 4.6 -2.3000000000000003 "H_{2}O" num
text 4.6 -3.1500000000000004 "S_{N}1" num
origin 6.0 -3.0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from dm d2 120
from do d2 60 "OH"
color do
origin 0 0
text 7.3 -3.9 "2-methylbutan-2-ol (3°)" cap
```

## From alkenes (Ch 8)

| Reagents | OH ends up on | Notes |
|---|---|---|
| H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O | more substituted C ([[Markovnikov\|markovnikov-rule]]) | carbocation, can rearrange |
| 1. Hg(OAc)<sub>2</sub>, H<sub>2</sub>O 2. NaBH<sub>4</sub> | more substituted C | no rearrangements |
| 1. BH<sub>3</sub>·THF 2. H<sub>2</sub>O<sub>2</sub>, NaOH | less substituted C ([[anti-Markovnikov\|anti-markovnikov]]) | syn addition |

```mol
alt: 2-Methylpent-1-ene with three sets of reagents. Acid-catalyzed hydration and oxymercuration-demercuration both give 2-methylpentan-2-ol. Hydroboration-oxidation gives 2-methylpentan-1-ol.
caption: Same alkene, two different alcohols.
origin 0 -1.6
at a2 0 0
from a1 a2 90
bond a2=a1
from am a2 210
from a3 a2 330
from a4 a3 30
from a5 a4 330
origin 0 0
text 1.2 -3.2 "2-methylpent-1-ene" cap
arrow 3.8 1.4 6.4 1.4
text 5.1 1.7999999999999998 "H_{2}SO_{4}, H_{2}O" num
arrow 3.8 -1.6 6.4 -1.6
text 5.1 -1.2000000000000002 "1. Hg(OAc)_{2}, H_{2}O" num
text 5.1 -2.0500000000000003 "2. NaBH_{4}" num
arrow 3.8 -4.6 6.4 -4.6
text 5.1 -4.199999999999999 "1. BH_{3}·THF" num
text 5.1 -5.05 "2. H_{2}O_{2}, NaOH" num
origin 7.2 1.1
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30
from p5 p4 330
from pm p2 120
from po p2 60 "OH"
color po
origin 0 0
text 12.0 1.4 "Markovnikov" start
origin 7.2 -1.9
at q1 0 0
from q2 q1 30
from q3 q2 330
from q4 q3 30
from q5 q4 330
from qm q2 120
from qo q2 60 "OH"
color qo
origin 0 0
text 12.0 -1.6 "Markovnikov, no shifts" start
origin 8.0 -4.9
at r1 0 0
from ro r1 150 "HO"
from r2 r1 30
from rm r2 90
from r3 r2 330
from r4 r3 30
from r5 r4 330
color ro
origin 0 0
text 12.0 -4.6 "anti-Markovnikov" start
```

- Don't forget diols: OsO<sub>4</sub> gives syn diols and epoxide + H<sub>3</sub>O<sup>+</sup> gives anti diols (Ch 8).

## By reducing a C=O

[[Reduction]] here means adding H<sub>2</sub> across the C=O. Aldehydes give **1°** alcohols; ketones give **2°** alcohols.

| Reagent | Reduces | Notes |
|---|---|---|
| H<sub>2</sub> (**high pressure**), Pd/C, Ni or Pt | aldehydes, ketones **and** C=C | not selective |
| NaBH<sub>4</sub>, MeOH | **aldehydes and ketones only** | mild [[hydride reagent]] |
| 1. LiAlH<sub>4</sub> (LAH) 2. H<sub>2</sub>O | aldehydes, ketones, **esters, carboxylic acids, amides** | strong; the water step is separate |

```mol
alt: Butanal with sodium borohydride gives butan-1-ol. Cyclohexanone with lithium aluminum hydride then water gives cyclohexanol. Methyl pentanoate with lithium aluminum hydride then water gives pentan-1-ol plus methanol.
caption: An ester is cut in two: both halves come out as alcohols.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "O"
bond a4=ao
origin 0 0
text 1.6 -1.2 "butanal" cap
arrow 4.1 0.3 6.3 0.3
text 5.199999999999999 0.7 "NaBH_{4}" num
text 5.199999999999999 -0.15000000000000002 "MeOH" num
origin 6.6 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 330 "OH"
color bo
origin 0 0
text 8.2 -1.2 "butan-1-ol (1°)" cap
origin 1.2 -3.9
ring c 0 0 6 90
from cs0 c1 90 0.85 "O"
origin 0 0
bond c1=cs0
arrow 3.8 -3.7 6.2 -3.7
text 5.0 -3.3000000000000003 "1. LiAlH_{4}" num
text 5.0 -4.15 "2. H_{2}O" num
origin 7.8 -3.9
ring d 0 0 6 90
from ds0 d1 90 0.85 "OH"
origin 0 0
color ds0
text 9.6 -3.9 "cyclohexanol (2°)" start
origin 0 -6.8
at e1 0 0
from e2 e1 330
from e3 e2 30
from e4 e3 330
from e5 e4 30
from eo e5 90 "O"
bond e5=eo
from ex e5 330 "O"
from em ex 30
origin 0 0
arrow 5.4 -6.5 7.6 -6.5
text 6.5 -6.1 "1. LiAlH_{4}" num
text 6.5 -6.95 "2. H_{2}O" num
origin 8.0 -6.8
at f1 0 0
from f2 f1 30
from f3 f2 330
from f4 f3 30
from f5 f4 330
from fo f5 30 "OH"
color fo
origin 0 0
text 13.4 -6.6 "+ CH_{3}OH" start
text 2.2 -8.0 "methyl pentanoate (ester)" cap
```

- Esters and acids give **1° alcohols** with LAH. Amides give amines, not alcohols.

**Watch it step by step.** NaBH<sub>4</sub> reduces butan-2-one: hydride adds to the C=O carbon, then methanol protonates the alkoxide:

```widget
mechanism nabh4-reduction
```

## Which reagent touches what

- **H<sub>2</sub> at low pressure** reduces only the C=C.
- **H<sub>2</sub> at high pressure** reduces the C=C **and** the C=O.
- **NaBH<sub>4</sub> and LiAlH<sub>4</sub>** reduce the C=O and **leave a C=C alone**.

```mol
alt: Hex-5-en-2-one with three sets of reagents. Hydrogen at low pressure gives hexan-2-one, with only the alkene reduced. Hydrogen at high pressure gives hexan-2-ol, with both reduced. Sodium borohydride or lithium aluminum hydride gives hex-5-en-2-ol, with only the ketone reduced.
caption: Choose the reagent by which group you want to keep.
origin 0 -2.6
at k1 0 0
from k2 k1 30
from ko k2 90 "O"
bond k2=ko
from k3 k2 330
from k4 k3 30
from k5 k4 330
from k6 k5 30
bond k5=k6
origin 0 0
text 2.2 -3.6 "hex-5-en-2-one" cap
arrow 4.8 2.0 7.6 2.0
text 6.199999999999999 2.4 "H_{2} (low pressure)" num
text 6.199999999999999 1.55 "Pd/C" num
arrow 4.8 -1.6 7.6 -1.6
text 6.199999999999999 -1.2000000000000002 "H_{2} (high pressure)" num
text 6.199999999999999 -2.0500000000000003 "Pd/C" num
arrow 4.8 -5.2 7.6 -5.2
text 6.199999999999999 -4.8 "NaBH_{4} or" num
text 6.199999999999999 -5.65 "1. LiAlH_{4} 2. H_{2}O" num
origin 8.2 1.6
at p1 0 0
from p2 p1 30
from po p2 90 "O"
bond p2=po
from p3 p2 330
from p4 p3 30
from p5 p4 330
from p6 p5 30

mark p5 p6
origin 0 0
text 10.4 0.6 "C=C reduced" cap
origin 8.2 -2.0
at q1 0 0
from q2 q1 30
from qo q2 90 "OH"

from q3 q2 330
from q4 q3 30
from q5 q4 330
from q6 q5 30

mark q2 q5 q6
origin 0 0
text 10.4 -3.0 "both reduced" cap
origin 8.2 -5.6
at r1 0 0
from r2 r1 30
from ro r2 90 "OH"

from r3 r2 330
from r4 r3 30
from r5 r4 330
from r6 r5 30
bond r5=r6
mark r2
origin 0 0
text 10.4 -6.6 "C=O reduced" cap
```

- With an ester and a ketone in the same molecule: **NaBH<sub>4</sub>** reduces only the ketone; **LiAlH<sub>4</sub>** reduces both.

```mol
alt: Methyl 5-oxohexanoate. Sodium borohydride reduces only the ketone, giving methyl 5-hydroxyhexanoate. Lithium aluminum hydride then water reduces both the ketone and the ester, giving hexane-1,5-diol plus methanol.
caption: NaBH₄ leaves the ester alone; LiAlH₄ does not.
origin 3.0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from a3 a2 330
from a4 a3 30
from a5 a4 330
from a6 a5 30
from ax a6 330 "O"
from ay a6 90 "O"
bond a6=ay
from am ax 30
origin 0 0
text 6.0 -1.0 "methyl 5-oxohexanoate" cap
arrow 4.6 -1.6 2.6 -3.0
text 1.6 -2.1 "NaBH_{4}, MeOH" num
arrow 7.4 -1.6 9.4 -3.0
text 10.8 -2.1 "1. LiAlH_{4} 2. H_{2}O" num
origin 0 -4.4
at b1 0 0
from b2 b1 30
from bo b2 90 "OH"
from b3 b2 330
from b4 b3 30
from b5 b4 330
from b6 b5 30
from bx b6 330 "O"
from by b6 90 "O"
bond b6=by
from bm bx 30
color bo
origin 0 0
text 2.8 -5.5 "ketone only" cap
origin 7.6 -4.4
at c1 0 0
from c2 c1 30
from co c2 90 "OH"
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from cx c6 330 "OH"
color co cx
origin 0 0
text 9.8 -5.5 "ketone and ester" cap
text 9.8 -6.0 "(+ CH_{3}OH)" num
```

```quiz
- q: Methyl 4-oxopentanoate has a ketone and an ester. Which reagent reduces only the ketone?
  choices:
    - text: 1. LiAlH_{4} 2. H_{2}O
      why: LiAlH_{4} is strong enough to reduce esters too, so both groups end up as OH’s.
    - text: NaBH_{4}, MeOH
      ok: true
      why: Right. NaBH_{4} reduces aldehydes and ketones but leaves esters alone.
    - text: H_{2} (low pressure), Pd/C
      why: Low-pressure H_{2} reduces only C=C bonds, and this molecule has none. Neither C=O changes.
  steps:
    - "NaBH_{4}: aldehydes and ketones only. LiAlH_{4}: also esters, acids, amides."
    - "To touch only the ketone, use the mild reagent: **NaBH_{4}, MeOH**."
- q: Which compound gives a 2° alcohol when treated with NaBH_{4} in methanol?
  choices:
    - text: butanal
      why: An aldehyde’s C=O carbon has only one carbon group, so reduction gives a 1° alcohol (butan-1-ol).
    - text: ethyl butanoate
      why: NaBH_{4} doesn’t reduce esters. Nothing happens.
    - text: butan-2-one
      ok: true
      why: Right. A ketone’s C=O carbon has two carbon groups, so adding H_{2} gives a 2° alcohol, butan-2-ol.
  steps:
    - "Aldehyde → 1° alcohol. Ketone → 2° alcohol."
    - "NaBH_{4} reduces aldehydes and ketones, not esters."
    - "The ketone, **butan-2-one**, gives butan-2-ol."
```
