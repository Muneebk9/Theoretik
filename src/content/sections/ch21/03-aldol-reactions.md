---
unit: ch21
order: 3
slug: aldol-reactions
title: Aldol reactions
summary: Aldol addition and condensation, crossed and directed aldols, and ring-forming intramolecular aldols.
status: draft
updated: 2026-12-08
---

## Aldol addition

- **NaOH, H<sub>2</sub>O**: two molecules of the **same aldehyde** join → **β-hydroxy aldehyde** (the "aldol").
- **2 equivalents** are needed:
  - one acts as the **nucleophile** (its enolate),
  - one acts as the **electrophile** (its C=O).
- **Reversible** (the reverse is a **retro-aldol**).
- **Aldehydes work better than ketones.**

```mol
alt: Two molecules of butanal with sodium hydroxide in water give, reversibly, 2-ethyl-3-hydroxyhexanal. The new carbon–carbon bond, between the alpha carbon of one butanal and the carbonyl carbon of the other, is circled.
caption: The enolate's α-C bonds to the other molecule's C=O carbon.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "O"
bond a4=ao
origin 0 0
text 1.5 -1.0 "butanal (2 equiv.)" cap
arrow 3.8 0.3 6.2 0.3 eq
text 5.0 0.7 "NaOH" num
text 5.0 -0.15000000000000002 "H_{2}O" num
origin 7.0 -0.2
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from b6 b5 330
from bo b6 30 "O"
bond b6=bo
from be1 b5 90
from be2 be1 30
from bh b4 270 "OH"
color bh
mark b4 b5
origin 0 0
text 9.2 -2.6 "β-hydroxy aldehyde (aldol)" cap
```

**Watch it step by step.** Hydroxide makes the enolate, which attacks a second butanal:

```widget
mechanism aldol-addition
```

## Aldol condensation

- Same reaction **with heat** (NaOH, H<sub>2</sub>O, Δ). **Not reversible.**
- **HO<sup>−</sup> is eliminated** → a C=C conjugated with the C=O (an **α,β-unsaturated** carbonyl).
- The **E (trans) alkene** is favored.
- Can also be **acid catalyzed** (H<sub>2</sub>SO<sub>4</sub>).

```mol
alt: The aldol product, heated, loses water to give (E)-2-ethylhex-2-enal, with a C=C between the former alpha and beta carbons.
caption: Heat removes water: aldol → enal.
origin 0 -0.2
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from b6 b5 330
from bo b6 30 "O"
bond b6=bo
from be1 b5 90
from be2 be1 30
from bh b4 270 "OH"
color bh
mark b4 b5
origin 0 0
text 2.2 -2.6 "aldol" cap
arrow 5.6 0.3 7.6 0.3
text 6.6 0.7 "heat" num
text 6.6 -0.15000000000000002 "− H_{2}O" num
origin 8.4 -0.2
at c1 0 0
from c2 c1 330
from c3 c2 30
from c4 c3 330
from c5 c4 30
from c6 c5 330
from co c6 30 "O"
bond c6=co
from ce1 c5 90
from ce2 ce1 30
bond c4=c5
mark c4 c5
origin 0 0
text 10.6 -1.4 "(E)-2-ethylhex-2-enal" cap
text 10.6 -1.9 "α,β-unsaturated aldehyde" num
```

## Crossed (mixed) aldol

- **Two different carbonyls**:
  - one acts as the **nucleophile** (enolate): it **has α-H**,
  - one acts as the **electrophile** (C=O): it has **no α-H** (for example R = Ph, H or t-butyl).
- With **strong bases (NaH, LDA)**, the **order of adding the reagents matters**: make the enolate first, then add the electrophile. This is a **directed aldol**.

```mol
alt: Propanal, which has alpha hydrogens, plus benzaldehyde, which has none, with sodium hydroxide and heat give (E)-2-methyl-3-phenylprop-2-enal.
caption: Only one partner can form an enolate, so only one product forms.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from ao a3 30 "O"
bond a3=ao
origin 0 0
text 1.2 -1.0 "propanal (has α-H)" cap
text 3.2 0.1 "+" bold
origin 5.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 5.0 0
from bo bs0 330 "O"
bond bs0=bo
origin 0 0
text 5.4 -1.6 "benzaldehyde (no α-H)" cap
arrow 8.0 0.3 10.0 0.3
text 9.0 0.7 "NaOH" num
text 9.0 -0.15000000000000002 "heat" num
origin 11.6 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 11.6 0
from c2x cs0 330
bond cs0=c2x
from cm c2x 270
from c1x c2x 30
from co c1x 330 "O"
bond c1x=co
mark cs0 c2x
origin 0 0
text 13.2 -1.6 "(E)-2-methyl-3-phenylprop-2-enal" cap
```

## Intramolecular aldol

- A molecule with **two carbonyls** can do an aldol with itself and form a **ring** (5- and 6-membered rings form best).

```mol
alt: Heptane-2,6-dione with sodium hydroxide forms a six-membered ring: the enolate of one methyl group attacks the other ketone, giving 3-hydroxy-3-methylcyclohexanone. Heating removes water to give 3-methylcyclohex-2-enone.
caption: Two C=O groups in one molecule → a ring.
origin 0 0
at d1 0 0
from d2 d1 330
from d3 d2 30
from d4 d3 330
from d5 d4 30
from d6 d5 330
from d7 d6 30
from da d2 270 "O"
bond d2=da
from db d6 270 "O"
bond d6=db
mark d1 d6
origin 0 0
text 2.6 -2.4 "heptane-2,6-dione" cap
arrow 5.8 0.3 7.8 0.3 eq
text 6.8 0.7 "NaOH" num
text 6.8 -0.15000000000000002 "H_{2}O" num
origin 9.4 0
ring r 0 0 6 90
from rs0 r1 90 0.85 "O"
origin 0 0
bond r1=rs0
from rh r3 0 "OH"
from rm r3 300
color rh
text 9.4 -1.6 "ring aldol" cap
arrow 11.8 0.3 13.4 0.3
text 12.600000000000001 0.7 "heat" num
text 12.600000000000001 -0.15000000000000002 "− H_{2}O" num
origin 14.8 0
ring f 0 0 6 90
from fs0 f1 90 0.85 "O"
origin 0 0
bond f1=fs0
bond f2=f3
from fm f3 330
mark f2 f3
text 14.8 -1.6 "3-methylcyclohex-2-enone" cap
```

```quiz
- q: Which pair gives mainly one crossed aldol product with NaOH?
  choices:
    - text: acetaldehyde + propanal
      why: Both have α-H’s, so each can be the enolate or the electrophile. You get a mixture of four products.
    - text: acetone + benzaldehyde
      ok: true
      why: Right. Benzaldehyde has no α-H, so it can only be the electrophile, and acetone supplies the enolate.
    - text: butanal + pentanal
      why: Both have α-H’s, so you get a mixture.
  steps:
    - "Crossed aldol works cleanly when one partner has **no α-H** (Ph, H, t-butyl on the C=O)."
    - "Benzaldehyde has none → **acetone + benzaldehyde**."
- q: Acetaldehyde is treated with NaOH in water, without heat. What is the product?
  choices:
    - text: but-2-enal
      why: Losing water to make the C=C (condensation) needs heat.
    - text: 3-hydroxybutanal
      ok: true
      why: Right. One acetaldehyde enolate adds to another’s C=O, giving the β-hydroxy aldehyde.
    - text: butane-1,3-diol
      why: Nothing here reduces the aldehyde. The aldol keeps its CHO.
  steps:
    - "Aldol addition: enolate + second aldehyde → **β-hydroxy aldehyde**."
    - "2 × CH_{3}CHO → CH_{3}CH(OH)CH_{2}CHO = **3-hydroxybutanal**."
```
