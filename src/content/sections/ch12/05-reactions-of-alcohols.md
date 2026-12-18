---
unit: ch12
order: 5
slug: reactions-of-alcohols
title: Reactions of alcohols
summary: Dehydration, H–X, SOCl₂ and PBr₃, and turning OH into a tosylate.
status: draft
updated: 2026-12-08
---

OH⁻ is a bad [[leaving group]]. Every reaction here first turns the OH into something that leaves easily.

## Dehydration (Ch 7, 8)

- **Conc. H<sub>2</sub>SO<sub>4</sub> or TsOH, heat** → alkene + H<sub>2</sub>O. Use a strong acid whose conjugate base is a poor nucleophile, so you get elimination, not substitution.
- The more substituted the alcohol, the faster: **1° < 2° < 3°** (more stable carbocation, E1).
- The more substituted alkene is the major product ([[Zaitsev's rule|zaitsev-rule]]).

**Watch it step by step.** 2-Methylbutan-2-ol with H<sub>2</sub>SO<sub>4</sub>: protonate, lose water, lose a β-H (E1):

```widget
mechanism dehydration
```

```mol
alt: 2-Methylbutan-2-ol with concentrated sulfuric acid and heat gives 2-methylbut-2-ene as the major product plus water. Cyclohexanol with TsOH and heat gives cyclohexene plus water.
caption: The new C=C is circled.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from am a2 120
from ao a2 60 "OH"
origin 0 0
text 1.3 -1.0 "2-methylbutan-2-ol" cap
arrow 3.4 0.3 6.4 0.3
text 4.9 0.7 "conc. H_{2}SO_{4}" num
text 4.9 -0.15000000000000002 "heat" num
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bm b2 90
bond b2=b3
mark b2 b3
origin 0 0
text 8.3 -1.0 "2-methylbut-2-ene (major)" cap
text 11.4 0.3 "+ H_{2}O" start
origin 1.3 -3.6
ring c 0 0 6 90
from cs0 c1 90 0.85 "OH"
origin 0 0
arrow 3.4 -3.4 6.4 -3.4
text 4.9 -3.0 "TsOH" num
text 4.9 -3.85 "heat" num
origin 8.3 -3.6
ring d 0 0 6 90
bond d1=d2
origin 0 0
mark d1 d2
text 11.4 -3.4 "+ H_{2}O" start
```

## With H–X (Ch 7)

- **R–OH + H–X** → R–X + H<sub>2</sub>O. The acid protonates the OH so water can leave.
- 3° and 2° alcohols go [[S_{N}1|sn1]]; methyl and 1° alcohols go [[S_{N}2|sn2]].
- **Stronger acid = faster:** HCl < HBr < HI.

**Watch it step by step.** Butan-1-ol + HBr: protonate the OH, then S<sub>N</sub>2 (the S<sub>N</sub>1 version, with a carbocation, is in Ch 7):

```widget
mechanism alcohol-hbr
```

```mol
alt: 2-Methylbutan-2-ol with HCl gives 2-chloro-2-methylbutane by SN1. Butan-1-ol with HBr gives 1-bromobutane by SN2.
caption: Same reaction, two mechanisms.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from am a2 120
from ao a2 60 "OH"
origin 0 0
arrow 3.4 0.3 5.8 0.3
text 4.6 0.7 "HCl" num
text 4.6 -0.15000000000000002 "S_{N}1" num
origin 6.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bm b2 120
from bx b2 60 "Cl"
color bx
origin 0 0
text 7.7 -1.0 "2-chloro-2-methylbutane" cap
origin 0 -3.0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 330 "OH"
origin 0 0
arrow 4.3 -2.7 6.0 -2.7
text 5.15 -2.3000000000000003 "HBr" num
text 5.15 -3.1500000000000004 "S_{N}2" num
origin 6.4 -3.0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from dx d4 330 "Br"
color dx
origin 0 0
text 8.0 -4.0 "1-bromobutane" cap
```

## SOCl₂ and PBr₃

- **SOCl<sub>2</sub>, pyridine** → alkyl chloride. Pyridine is required: it soaks up the HCl that forms.
- **PBr<sub>3</sub>** → alkyl bromide.
- Both go through S<sub>N</sub>2 at the carbinol carbon, so a stereocenter is **inverted** ([[inversion of configuration]]).

```mol
alt: (R)-Pentan-2-ol with thionyl chloride and pyridine gives (S)-2-chloropentane. (R)-Pentan-2-ol with phosphorus tribromide gives (S)-2-bromopentane. The OH is on a wedge and the halogen ends up on a dash.
caption: Wedge OH in, dashed halogen out: inversion.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from ax a2 90 "OH"
bond a2>ax
origin 0 0
text 1.7 -1.0 "(R)-pentan-2-ol" cap
arrow 4.0 0.3 6.6 0.3
text 5.3 0.7 "SOCl_{2}" num
text 5.3 -0.15000000000000002 "pyridine" num
origin 7.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bx b2 90 "Cl"
bond b2:bx
color bx
origin 0 0
text 8.9 -1.0 "(S)-2-chloropentane" cap
origin 0 -3.4
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from cx c2 90 "OH"
bond c2>cx
origin 0 0
text 1.7 -4.4 "(R)-pentan-2-ol" cap
arrow 4.0 -3.1 6.6 -3.1
text 5.3 -2.7 "PBr_{3}" num
origin 7.2 -3.4
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from d5 d4 330
from dx d2 90 "Br"
bond d2:dx
color dx
origin 0 0
text 8.9 -4.4 "(S)-2-bromopentane" cap
```

**Watch it step by step.** The oxygen attacks phosphorus first, which turns the OH into a good leaving group. Then bromide comes in from the back (S<sub>N</sub>2), so the stereocenter flips. No carbocation forms, so there are no rearrangements.

```widget
mechanism pbr3
```

## Tosylates

- **Ts–Cl, pyridine** turns R–OH into R–OTs, a [[tosylate]]. OTs (like OMs and OTf, Ch 7) is an excellent leaving group.
- Only the O–H bond is broken; the C–O bond is untouched, so the configuration is **kept** (no inversion).
- The tosylate can then do S<sub>N</sub>2 or E2 like an alkyl halide.

```mol
alt: (R)-Pentan-2-ol with tosyl chloride and pyridine gives (R)-pentan-2-yl tosylate, with OTs still on a wedge. Below, tosyl chloride is drawn: a benzene ring with a methyl group at one end and an SO2Cl group at the other.
caption: The C–O bond doesn't break, so the wedge stays a wedge.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from ax a2 90 "OH"
bond a2>ax
origin 0 0
text 1.7 -1.0 "(R)-pentan-2-ol" cap
arrow 4.0 0.3 6.6 0.3
text 5.3 0.7 "Ts–Cl" num
text 5.3 -0.15000000000000002 "pyridine" num
origin 7.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bx b2 90 "OTs"
bond b2>bx
color bx
origin 0 0
text 8.9 -1.0 "(R)-pentan-2-yl tosylate" cap
text 2.6 -4.6 "Ts–Cl =" bold
origin 6.0 -5.4
ring t 0 0 6 90
bond t1=t2
bond t3=t4
bond t5=t6
from ts0 t4 270 0.85
origin 0 0
origin 6.0 -5.4
from ts t1 90 "S"
from tx1 ts 180 "O"
from tx2 ts 0 "O"
bond ts=tx1
bond ts=tx2
from tc ts 90 "Cl"
origin 0 0
text 9.0 -4.6 "p-toluenesulfonyl chloride" start
text 9.0 -5.2 "(tosyl chloride)" start
```

```quiz
- q: (*R*)-Butan-2-ol reacts with PBr_{3}. What is the product?
  choices:
    - text: (*R*)-2-bromobutane
      why: PBr_{3} works by S_{N}2 at the carbinol carbon, so the carbon is inverted. Br ranks first, just as OH did, so the label flips.
    - text: racemic 2-bromobutane
      why: Racemization needs a carbocation. PBr_{3} goes by S_{N}2, so no carbocation forms.
    - text: (*S*)-2-bromobutane
      ok: true
      why: Right. Bromide comes in from the back (S_{N}2), inverting the carbon. Br takes OH’s top rank, so *R* becomes *S*.
  steps:
    - "PBr_{3}: O attacks P, making a good leaving group; Br^{−} then does S_{N}2."
    - "S_{N}2 = inversion of configuration."
    - "Br has OH’s top priority, so the label flips: **(S)-2-bromobutane**."
- q: (*R*)-Butan-2-ol reacts with TsCl and pyridine. What is the product?
  choices:
    - text: (*R*)-butan-2-yl tosylate
      ok: true
      why: Right. Only the O–H bond breaks. The C–O bond is untouched, so the configuration stays the same.
    - text: (*S*)-butan-2-yl tosylate
      why: Nothing attacks the carbon, so it isn’t inverted. Inversion comes later, if a nucleophile does S_{N}2 on the tosylate.
    - text: (*S*)-2-chlorobutane
      why: TsCl puts a tosyl group on the O. The Cl leaves with the H as pyridinium chloride.
  steps:
    - "TsCl, pyridine: R–OH → R–OTs. Only the O–H bond breaks."
    - "The stereocenter’s bonds don’t change → configuration **kept**."
    - "Product: **(R)-butan-2-yl tosylate**."
```
