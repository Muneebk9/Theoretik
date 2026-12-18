---
unit: ch22
order: 4
slug: reactions-of-amines
title: Reactions of amines
summary: Amines with carbonyls (imines, enamines, amides), Hofmann elimination, and amines with nitrous acid.
status: draft
updated: 2026-12-08
---

## Amines with carbonyl compounds

| Carbonyl | Amine | Conditions | Product | More |
|---|---|---|---|---|
| aldehyde or ketone | **1°** (R–NH<sub>2</sub>) | TsOH (cat.), ⇌ | **[[imine]]** (C=N–R) | Ch 19 |
| aldehyde or ketone (needs an α-H) | **2°** (R<sub>2</sub>NH) | TsOH (cat.), ⇌ | **[[enamine]]** (C=C–NR<sub>2</sub>) | Ch 19 |
| ester, acyl chloride or anhydride | NH<sub>3</sub>, 1° or 2° | — | **amide** (1°, 2° or 3°) | Ch 20 |

- 1° amines are **required** for imines. 2° amines are **required** for enamines (no second N–H to lose, so the double bond forms to carbon instead).

## Hofmann elimination

- [[Hofmann elimination]] steps:
  1. **CH<sub>3</sub>I (excess)** puts three methyls on N → **trimethylammonium salt** (–N(CH<sub>3</sub>)<sub>3</sub><sup>+</sup> is now a good leaving group).
  2. **Ag<sub>2</sub>O, H<sub>2</sub>O, heat** → E2 elimination.
- The **Hofmann alkene** (**less substituted**) is the **major** product. The [[Zaitsev rule|zaitsev-rule]] alkene (more substituted) is minor. The bulky leaving group makes the base take the more reachable H.

```mol
alt: Pentan-2-amine with excess methyl iodide becomes a trimethylammonium iodide on carbon 2. Silver oxide, water and heat then give pent-1-ene, the Hofmann alkene, as the major product and pent-2-ene, the Zaitsev alkene, as the minor product.
caption: Opposite of Zaitsev: the less substituted alkene wins.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
from a5 a4 30
from an a2 270 "NH2"
color an
origin 0 0
text 1.7 -2.5 "pentan-2-amine" cap
arrow 4.2 0.3 6.4 0.3
text 5.300000000000001 0.7 "CH_{3}I (excess)" num
origin 7.2 0
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from bn b2 270 "N"
from bm1 bn 180
from bm2 bn 0
from bm3 bn 270
charge bn + 315
color bn
origin 0 0
text 9.9 -1.0 "I⁻" bold
text 8.9 -3.1 "trimethylammonium salt" cap
arrow 4.2 -4.4 7.0 -4.4
text 5.6 -4.0 "Ag_{2}O, H_{2}O" num
text 5.6 -4.8500000000000005 "heat" num
origin 7.8 -4.7
at c1 0 0.5
from c2 c1 330
bond c1=c2
from c3 c2 30
from c4 c3 330
from c5 c4 30
mark c1 c2
origin 0 0
text 9.4 -5.7 "pent-1-ene: Hofmann (major)" cap
text 12.6 -4.4 "+" bold
origin 14.0 -4.7
at d1 0 0
from d2 d1 330
from d3 d2 30
from d4 d3 330
from d5 d4 30
bond d2=d3
mark d2 d3
origin 0 0
text 15.9 -5.7 "pent-2-ene: Zaitsev (minor)" cap
```

**Watch it step by step.** First the exhaustive methylation: three S<sub>N</sub>2s on CH<sub>3</sub>I, then Ag<sub>2</sub>O swaps iodide for hydroxide:

```widget
mechanism exhaustive-methylation
```

Then the E2 step, with hydroxide reaching the H on the less crowded CH<sub>3</sub> end:

```widget
mechanism hofmann-elimination
```

## Amines with nitrous acid (NaNO<sub>2</sub>, HCl)

| Amine | Product |
|---|---|
| **1°** R–NH<sub>2</sub> | **diazonium salt**, R–N<sup>+</sup>≡N Cl<sup>−</sup>. Aryl versions are used in Ch 18 ([[aryl diazonium salt]], Sandmeyer). |
| **2°** R<sub>2</sub>NH | **[[N-nitrosamine]]**, R<sub>2</sub>N–N=O |

```mol
alt: Aniline with NaNO2 and HCl gives benzenediazonium chloride, a ring bonded to N+ triple-bonded to N. Diethylamine with NaNO2 and HCl gives N-nitrosodiethylamine, where the nitrogen carries an N=O group.
caption: 1° amine → diazonium. 2° amine → N-nitrosamine.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85 "NH2"
origin 0 0
text 1.4 -1.6 "aniline (1° amine)" cap
arrow 3.6 0.3 5.6 0.3
text 4.6 0.7 "NaNO_{2}" num
text 4.6 -0.15000000000000002 "HCl" num
origin 7.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85 "N"
origin 0 0
origin 7.0 0
from bn bs0 30 "N"
bond bs0#bn
charge bs0 + 120
color bs0 bn
origin 0 0
text 9.8 0.0 "Cl⁻" bold
text 7.4 -1.6 "diazonium salt (Ch 18)" cap
origin 0 -3.6
at e1 0 0
from e2 e1 330
from en e2 30 "N"
from ex en 330
from ey ex 30
from eh en 90 0.7 "H"
color en
origin 0 0
text 1.8 -4.6 "diethylamine (2° amine)" cap
arrow 4.4 -3.3 6.4 -3.3
text 5.4 -2.9 "NaNO_{2}" num
text 5.4 -3.75 "HCl" num
origin 7.2 -3.6
at f1 0 0
from f2 f1 330
from fn f2 30 "N"
from fx fn 330
from fy fx 30
from fo fn 90 "N"
from fq fo 30 "O"
bond fo=fq
color fo fq
origin 0 0
text 9.0 -4.6 "N-nitrosamine" cap
```

```quiz
- q: Butan-2-amine is treated with excess CH_{3}I, then Ag_{2}O, H_{2}O and heat. What is the major alkene?
  choices:
    - text: but-2-ene
      why: That is the Zaitsev (more substituted) alkene. The bulky N(CH_{3})_{3}^{+} leaving group makes it the minor product here.
    - text: but-1-ene
      ok: true
      why: Right. Hofmann elimination favors the less substituted alkene; the base takes an H from the less crowded CH_{3}.
    - text: butan-2-ol
      why: Hydroxide acts as a base here, doing E2, not substitution.
  steps:
    - "Excess CH_{3}I → –N(CH_{3})_{3}^{+}; Ag_{2}O/heat → E2."
    - "Bulky leaving group → **Hofmann** (less substituted) alkene: **but-1-ene**."
- q: Diethylamine reacts with NaNO_{2} and HCl. What forms?
  choices:
    - text: a diazonium salt
      why: Diazonium salts come from 1° amines. Diethylamine is 2°.
    - text: an N-nitrosamine, (CH_{3}CH_{2})_{2}N–N=O
      ok: true
      why: Right. A 2° amine has only one N–H, so it stops at the N–N=O stage.
    - text: no reaction
      why: 2° amines do react with nitrous acid.
  steps:
    - "NaNO_{2}, HCl: 1° amine → diazonium salt; **2° amine → N-nitrosamine**."
```
