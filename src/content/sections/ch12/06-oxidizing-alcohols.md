---
unit: ch12
order: 6
slug: oxidizing-alcohols
title: Oxidizing alcohols
summary: Strong chromium oxidants versus PCC, and why 3° alcohols don't react.
status: draft
updated: 2026-12-08
---

## The rule

- Only **1° and 2°** alcohols can be oxidized. [[Oxidation]] removes the H on the carbinol carbon, and a **3° alcohol has none**.
- 1° → aldehyde → (can go on to) carboxylic acid. 2° → ketone, and it stops there.

## Strong oxidants: chromic acid

- **Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> or CrO<sub>3</sub>**, always with **H<sub>2</sub>SO<sub>4</sub>** (and water). Together they make chromic acid, H<sub>2</sub>CrO<sub>4</sub>.
- **1° alcohol → carboxylic acid.** The aldehyde forms first but is oxidized again in the water; you can't stop at it.
- **2° alcohol → ketone.**

```mol
alt: With sodium dichromate, sulfuric acid and water: butan-1-ol gives butanoic acid; cyclopentanol gives cyclopentanone; 2-methylbutan-2-ol gives no reaction.
caption: Not selective: a 1° alcohol goes all the way to the acid.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "OH"
origin 0 0
text 1.6 -1.0 "butan-1-ol (1°)" cap
arrow 4.0 0.3 7.6 0.3
text 5.8 0.7 "Na_{2}Cr_{2}O_{7}" num
text 5.8 -0.15000000000000002 "H_{2}SO_{4}, H_{2}O" num
origin 8.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 330 "OH"
from bd b4 90 "O"
bond b4=bd
color bo bd
origin 0 0
text 9.8 -1.0 "butanoic acid" cap
ring c 1.0 -3.8 5 90
from co c1 90 "OH"
text 1.0 -5.0 "cyclopentanol (2°)" cap
arrow 3.8 -3.7 7.6 -3.7
text 5.699999999999999 -3.3000000000000003 "Na_{2}Cr_{2}O_{7}" num
text 5.699999999999999 -4.15 "H_{2}SO_{4}, H_{2}O" num
ring d 9.2 -3.8 5 90
from do d1 90 "O"
bond d1=do
color do
text 9.2 -5.0 "cyclopentanone" cap
origin 0 -7.2
at e1 0 0
from e2 e1 30
from e3 e2 330
from e4 e3 30
from em e2 120
from eo e2 60 "OH"
origin 0 0
text 1.3 -8.2 "2-methylbutan-2-ol (3°)" cap
arrow 3.8 -6.9 7.6 -6.9
text 5.699999999999999 -6.5 "Na_{2}Cr_{2}O_{7}" num
text 5.699999999999999 -7.3500000000000005 "H_{2}SO_{4}, H_{2}O" num
text 9.8 -6.9 "no reaction" bold
```

**Watch it step by step.** The chromate ester, then the step that needs the H on the carbinol carbon:

```widget
mechanism chromic-acid
```

## Selective oxidant: PCC

- [[PCC]] (pyridinium chlorochromate, C<sub>5</sub>H<sub>5</sub>NH<sup>+</sup> CrO<sub>3</sub>Cl⁻) is made from pyridine, CrO<sub>3</sub> and HCl.
- **1° alcohol → aldehyde, and it stops.** 2° alcohol → ketone.
- Needs **CH<sub>2</sub>Cl<sub>2</sub>** as the solvent and **no water**. With water present the aldehyde gets oxidized on to the acid.

```mol
alt: With PCC in dichloromethane: butan-1-ol gives butanal and stops there; pentan-3-ol gives pentan-3-one.
caption: PCC is the way to stop at the aldehyde.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 330 "OH"
origin 0 0
text 1.6 -1.0 "butan-1-ol (1°)" cap
arrow 4.0 0.3 6.6 0.3
text 5.3 0.7 "PCC" num
text 5.3 -0.15000000000000002 "CH_{2}Cl_{2}" num
origin 7.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 330 "O"
bond b4=bo
color bo
origin 0 0
text 8.8 -1.0 "butanal (stops here)" cap
origin 0 -3.0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from co c3 270 "OH"
origin 0 0
text 1.7 -4.6 "pentan-3-ol (2°)" cap
arrow 3.8 -2.7 6.6 -2.7
text 5.199999999999999 -2.3000000000000003 "PCC" num
text 5.199999999999999 -3.1500000000000004 "CH_{2}Cl_{2}" num
origin 7.2 -3.0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from d5 d4 330
from do d3 270 "O"
bond d3=do
color do
origin 0 0
text 8.9 -4.6 "pentan-3-one" cap
```

## Quick pick

| Start | Want | Use |
|---|---|---|
| 1° alcohol | aldehyde | PCC, CH<sub>2</sub>Cl<sub>2</sub> |
| 1° alcohol | carboxylic acid | Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub> (or K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, CrO<sub>3</sub>), H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O |
| 2° alcohol | ketone | either one |
| 3° alcohol | — | no reaction |

```quiz
- q: Which alcohol does NOT react with Na_{2}Cr_{2}O_{7}, H_{2}SO_{4}, H_{2}O?
  choices:
    - text: butan-1-ol
      why: A 1° alcohol is oxidized all the way to butanoic acid.
    - text: 2-methylpropan-2-ol
      ok: true
      why: Right. It is a 3° alcohol, so there’s no H on the carbinol carbon to remove.
    - text: propan-2-ol
      why: A 2° alcohol is oxidized to a ketone, acetone.
  steps:
    - "Oxidation removes the H on the carbinol carbon."
    - "1° and 2° alcohols have one; a **3° alcohol has none**."
    - "No reaction: **2-methylpropan-2-ol**."
- q: Butan-1-ol reacts with PCC in CH_{2}Cl_{2}. What is the product?
  choices:
    - text: butanoic acid
      why: Chromic acid in water would go on to the acid. PCC in dry CH_{2}Cl_{2} stops at the aldehyde.
    - text: butan-2-one
      why: Oxidation doesn’t move the oxygen. The C=O forms on C1, where the OH was.
    - text: butanal
      ok: true
      why: Right. PCC turns a 1° alcohol into the aldehyde, and with no water present it stops there.
  steps:
    - "1° alcohol + PCC (no water) → aldehyde, and it stops."
    - "Product: **butanal**, CH_{3}CH_{2}CH_{2}CHO."
```
