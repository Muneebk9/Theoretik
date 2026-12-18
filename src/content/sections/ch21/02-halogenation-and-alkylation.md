---
unit: ch21
order: 2
slug: halogenation-and-alkylation
title: α-Halogenation and alkylation
summary: Halogenating the α-carbon under acid or base, the haloform reaction, α-bromination of acids, and alkylating enolates.
status: draft
updated: 2026-12-08
---

## α-Halogenation of ketones and aldehydes

| Conditions | Result |
|---|---|
| **X<sub>2</sub>, NaOH, H<sub>2</sub>O** (base) | **hard to stop**: each halogen makes the next α-H more acidic → **polyhalogenated** product |
| **X<sub>2</sub>, H<sub>2</sub>O, H<sup>+</sup>** (acid: HCl or acetic acid) | **one** halogen (monohalogenated), on the **more substituted** α-carbon |

```mol
alt: 2-Methylcyclohexanone with bromine and sodium hydroxide gives 6,6-dibromo-2-methylcyclohexanone: the bromination keeps going. With bromine and acid it gives a single bromine on carbon 2, the alpha carbon that already carries the methyl group.
caption: Base: many X. Acid: one X, on the more substituted side.
origin 1.0 -0.3
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
from am a6 150
text 1.0 -1.9 "2-methylcyclohexanone" cap
line 2.8 0.0 3.4 1.8
arrow 3.4 1.8 6.6 1.8
text 5.0 2.2 "Br_{2}, NaOH, H_{2}O" num
origin 9.2 1.5
ring b 0 0 6 90
from bs0 b1 90 0.85 "O"
origin 0 0
bond b1=bs0
from bm b6 150
from bx b2 0 "Br"
from by b2 60 "Br"
color bx by
text 11.8 1.7 "base: keeps going (polyhalogenation)" start
line 2.8 0.0 3.4 -1.8
arrow 3.4 -1.8 6.6 -1.8
text 5.0 -1.4 "Br_{2}, H_{2}O, H^{+}" num
text 5.0 -2.25 "(HCl or CH_{3}CO_{2}H)" num
origin 9.2 -2.1
ring c 0 0 6 90
from cs0 c1 90 0.85 "O"
origin 0 0
bond c1=cs0
from cm c6 120
from cx c6 180 "Br"
color cx
text 11.8 -1.9 "acid: one Br, on the more substituted α-C" start
```

**Watch the acid route step by step.** Enol first, then Br<sub>2</sub>:

```widget
mechanism alpha-bromination
```

## Haloform reaction

- **Methyl ketones only** (R–CO–CH<sub>3</sub>).
- **1. X<sub>2</sub> (excess), NaOH, 2. H<sub>2</sub>O, H<sup>+</sup>** → **carboxylic acid** + **haloform** (HCX<sub>3</sub>: chloroform, bromoform or iodoform).
- Same mechanism as α-halogenation under basic conditions: the CH<sub>3</sub> becomes CX<sub>3</sub>, which then leaves.

```mol
alt: Acetophenone, a methyl ketone with its methyl circled, reacts with excess bromine and sodium hydroxide, then acid, to give benzoic acid plus bromoform, CHBr3.
caption: The methyl group leaves as HCX₃.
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
from am as0 330
mark am
origin 0 0
text 1.4 -1.6 "acetophenone (methyl ketone)" cap
arrow 4.4 0.3 7.6 0.3
text 6.0 0.7 "1. Br_{2} (excess), NaOH" num
text 6.0 -0.15000000000000002 "2. H_{2}O, H^{+}" num
origin 9.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 9.0 0
from bo bs0 90 "O"
bond bs0=bo
from bh bs0 330 "OH"
color bh
origin 0 0
text 9.6 -1.6 "benzoic acid" cap
text 12.0 0.1 "+" bold
text 13.2 0.0 "CHBr_{3}" bold
text 13.2 -0.6 "bromoform" num
```

**Watch it step by step.** One round of enolate + Br<sub>2</sub>, then the CBr<sub>3</sub> ketone splits:

```widget
mechanism haloform
```

## α-Halogenation of carboxylic acids

- **1. Br<sub>2</sub>, PBr<sub>3</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** → **α-bromo acid**.

```mol
alt: Butanoic acid with bromine and PBr3, then water and acid, gives 2-bromobutanoic acid, with Br on the alpha carbon.
caption: Br goes on the α-carbon of the acid.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from az a4 330 "OH"
color az
mark a3
origin 0 0
text 1.7 -1.0 "butanoic acid" cap
arrow 4.6 0.3 7.0 0.3
text 5.8 0.7 "1. Br_{2}, PBr_{3}" num
text 5.8 -0.15000000000000002 "2. H_{2}O, H^{+}" num
origin 7.8 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bz b4 330 "OH"
color bz
from bx b3 270 "Br"
color bx
origin 0 0
text 9.5 -1.7 "2-bromobutanoic acid" cap
```

## Alkylating the α-carbon

- Make the enolate, then add an **alkyl halide**: **R–X** (X = Cl, Br, I, OTs, OTf). The enolate does **S<sub>N</sub>2**.
- The choice of base decides **which** α-carbon gets the new group:
  - **1. LDA, −78 °C, 2. R–X** → **kinetic product** (less substituted side).
  - **1. NaH, 25 °C, 2. R–X** → **thermodynamic product** (more substituted side).

```mol
alt: 2-Methylcyclohexanone. With LDA at −78 °C then bromoethane, the ethyl goes on carbon 6, the unsubstituted alpha carbon, giving 2-ethyl-6-methylcyclohexanone. With NaH at 25 °C then bromoethane, the ethyl goes on carbon 2, next to the methyl, giving 2-ethyl-2-methylcyclohexanone.
caption: Bulky base, cold: less substituted side. Small base, warm: more substituted side.
origin 1.0 -0.3
ring m 0 0 6 90
from ms0 m1 90 0.85 "O"
origin 0 0
bond m1=ms0
from mm m6 150
text 1.0 -1.9 "2-methylcyclohexanone" cap
line 2.8 0.0 3.4 1.8
arrow 3.4 1.8 6.2 1.8
text 4.8 2.2 "1. LDA, −78 °C" num
text 4.8 1.35 "2. CH_{3}CH_{2}Br" num
origin 9.0 1.5
ring k 0 0 6 90
from ks0 k1 90 0.85 "O"
origin 0 0
bond k1=ks0
from km k6 150
from ke1 k2 330
from ke2 ke1 30
color ke1 ke2
text 11.8 1.7 "kinetic product" start
line 2.8 0.0 3.4 -1.8
arrow 3.4 -1.8 6.2 -1.8
text 4.8 -1.4 "1. NaH, 25 °C" num
text 4.8 -2.25 "2. CH_{3}CH_{2}Br" num
origin 9.0 -2.1
ring t 0 0 6 90
from ts0 t1 90 0.85 "O"
origin 0 0
bond t1=ts0
from tm t6 120
from te1 t6 180
from te2 te1 240
color te1 te2
text 11.8 -1.9 "thermodynamic product" start
```

**Watch the LDA route step by step.** Kinetic enolate, then S<sub>N</sub>2:

```widget
mechanism lda-alkylation
```

```quiz
- q: Acetophenone, C_{6}H_{5}COCH_{3}, is treated with 1. excess I_{2}, NaOH, 2. H_{2}O, H^{+}. What forms?
  choices:
    - text: benzoic acid and iodoform (CHI_{3})
      ok: true
      why: Right. It is a methyl ketone, so the haloform reaction turns the CH_{3} into CI_{3}, which leaves as CHI_{3}.
    - text: 2-iodo-1-phenylethan-1-one only
      why: Under basic conditions halogenation doesn’t stop at one. Each I makes the next α-H more acidic.
    - text: no reaction
      why: Methyl ketones are exactly what the haloform reaction needs.
  steps:
    - "Methyl ketone + excess X_{2}, NaOH → **haloform reaction**."
    - "CH_{3} → CI_{3}, which leaves; acid workup gives the COOH."
    - "Products: **benzoic acid + CHI_{3}**."
- q: Butan-2-one reacts with Br_{2} in acetic acid. What is the main product?
  choices:
    - text: 1-bromobutan-2-one
      why: Under acid, Br goes to the more substituted α-carbon, the CH_{2}, not the CH_{3}.
    - text: 3-bromobutan-2-one
      ok: true
      why: Right. The more substituted enol forms, so one Br goes on C3.
    - text: 1,1,1-tribromobutan-2-one
      why: Multiple halogens on one carbon happen under basic conditions. Acid stops at one.
  steps:
    - "Acidic conditions → **one** halogen, on the **more substituted** α-carbon."
    - "Product: **3-bromobutan-2-one**."
```
