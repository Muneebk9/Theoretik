---
unit: ch19
order: 2
slug: making-aldehydes-and-ketones
title: Making aldehydes and ketones
summary: Oxidation, reduction, alkyne hydration and hydroboration, and ozonolysis routes to C=O compounds.
status: draft
updated: 2026-12-08
---

## Aldehydes

| Start from | Reagents | Notes |
|---|---|---|
| **1° alcohol** | **PCC**, CH<sub>2</sub>Cl<sub>2</sub> | stops at the aldehyde ([[PCC]], Ch 12) |
| **ester** or **acyl chloride** | **1. DIBAL, 2. H<sub>2</sub>O, H<sup>+</sup>** | partial reduction (Ch 20) |
| **terminal** alkyne | **1. BH<sub>3</sub>·THF, 2. H<sub>2</sub>O<sub>2</sub>, NaOH** | anti-Markovnikov: the O ends up on the end carbon (Ch 9) |
| alkene | **1. O<sub>3</sub>, 2. (CH<sub>3</sub>)<sub>2</sub>S** | reductive ozonolysis (Ch 8) |

```mol
alt: Three routes to aldehydes. Hexan-1-ol with PCC in dichloromethane gives hexanal. Methyl butanoate with DIBAL then aqueous acid gives butanal. Pent-1-yne with borane then hydrogen peroxide and sodium hydroxide gives pentanal.
caption: Three ways to an aldehyde.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from a6 a5 30
from ao a6 330 "OH"
origin 0 0
text 2.6 -1.0 "hexan-1-ol (1° alcohol)" cap
arrow 6.0 0.3 8.4 0.3
text 7.2 0.7 "PCC" num
text 7.2 -0.15000000000000002 "CH_{2}Cl_{2}" num
origin 9.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from b6 b5 30
from bo b6 330 "O"
bond b6=bo
color bo
origin 0 0
text 11.6 -1.0 "hexanal" cap
origin 0 -3.2
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from ce c4 330 "O"
from cm ce 30
origin 0 0
text 2.2 -4.2 "methyl butanoate (ester)" cap
arrow 5.4 -2.9 7.8 -2.9
text 6.6 -2.5 "1. DIBAL" num
text 6.6 -3.35 "2. H_{2}O, H^{+}" num
origin 8.6 -3.2
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from do d4 330 "O"
bond d4=do
color do
origin 0 0
text 9.9 -4.2 "butanal" cap
origin 0 -6.4
at e1 0 0
from e2 e1 30
from e3 e2 330
from e4 e3 30
from e5 e4 30
bond e4#e5
origin 0 0
text 1.7 -7.4 "pent-1-yne (terminal)" cap
arrow 4.4 -6.1 7.2 -6.1
text 5.800000000000001 -5.699999999999999 "1. BH_{3}·THF" num
text 5.800000000000001 -6.55 "2. H_{2}O_{2}, NaOH" num
origin 8.0 -6.4
at f1 0 0
from f2 f1 30
from f3 f2 330
from f4 f3 30
from f5 f4 330
from fo f5 30 "O"
bond f5=fo
color fo
origin 0 0
text 9.9 -7.4 "pentanal" cap
```

## Ketones

| Start from | Reagents | Notes |
|---|---|---|
| **2° alcohol** | **Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O** | (Ch 12) |
| **internal** alkyne | **1. BH<sub>3</sub>·THF, 2. H<sub>2</sub>O<sub>2</sub>, NaOH** | (Ch 9) |
| **internal or terminal** alkyne | **H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>, H<sub>2</sub>O** | Markovnikov: a terminal alkyne gives a **methyl ketone** |
| alkene | **1. O<sub>3</sub>, 2. (CH<sub>3</sub>)<sub>2</sub>S** | reductive ozonolysis |

```mol
alt: Three routes to ketones. Cyclohexanol with sodium dichromate and sulfuric acid gives cyclohexanone. Hex-3-yne with hydroboration-oxidation, or with sulfuric acid, mercury sulfate and water, gives hexan-3-one. Hex-1-yne with sulfuric acid, mercury sulfate and water gives hexan-2-one, a ketone and not an aldehyde.
caption: A terminal alkyne gives a ketone with Hg²⁺ and an aldehyde with hydroboration.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "OH"
origin 0 0
text 1.0 -1.6 "cyclohexanol (2° alcohol)" cap
arrow 2.6 0.3 5.0 0.3
text 3.8 0.7 "Na_{2}Cr_{2}O_{7}" num
text 3.8 -0.15000000000000002 "H_{2}SO_{4}, H_{2}O" num
origin 6.6 0
ring b 0 0 6 90
from bs0 b1 90 0.85 "O"
origin 0 0
bond b1=bs0
color bs0
text 6.6 -1.6 "cyclohexanone" cap
origin 0 -4.4
at g1 0 0
from g2 g1 30
from g3 g2 0
from g4 g3 0
bond g3#g4
from g5 g4 0
from g6 g5 330
origin 0 0
text 2.4 -5.4 "hex-3-yne (internal)" cap
arrow 5.6 -4.1 9.2 -4.1
text 7.3999999999999995 -4.55 "or H_{2}SO_{4}, HgSO_{4}, H_{2}O" num
text 7.4 -3.2499999999999996 "1. BH_{3}·THF" num
text 7.4 -3.6999999999999997 "2. H_{2}O_{2}, NaOH" num
origin 10.0 -4.4
at h1 0 0
from h2 h1 330
from h3 h2 30
from h4 h3 330
from h5 h4 30
from h6 h5 330
from ho h3 90 "O"
bond h3=ho
origin 0 0
color ho
text 12.2 -5.4 "hexan-3-one" cap
origin 0 -8.0
at k1 0 0
from k2 k1 30
from k3 k2 330
from k4 k3 30
from k5 k4 330
from k6 k5 330
bond k5#k6
origin 0 0
text 2.2 -9.0 "hex-1-yne (terminal)" cap
arrow 5.4 -7.7 8.4 -7.7
text 6.9 -7.3 "H_{2}SO_{4}, HgSO_{4}" num
text 6.9 -8.15 "H_{2}O" num
origin 9.2 -8.0
at m1 0 0
from m2 m1 30
from m3 m2 330
from m4 m3 30
from m5 m4 330
from m6 m5 30
from mo m2 90 "O"
bond m2=mo
origin 0 0
color mo
text 11.4 -9.0 "hexan-2-one (not an aldehyde)" cap
```

- **Ozonolysis** splits the C=C: **each alkene carbon becomes a C=O**. A carbon with two R groups becomes a **ketone**; a carbon with an H becomes an **aldehyde**.

```mol
alt: 2-Methylpent-2-ene, with the two alkene carbons circled, reacts with ozone and then dimethyl sulfide. The double bond is cut, giving acetone from the carbon with two methyl groups and propanal from the carbon with a hydrogen.
caption: Ozonolysis: one ketone and one aldehyde from the same alkene.
origin 0 0
at n1 0 0
from n2 n1 30
from nm n2 90
from n3 n2 330
bond n2=n3
from n4 n3 30
from n5 n4 330
mark n2 n3
origin 0 0
text 1.7 -1.0 "2-methylpent-2-ene" cap
arrow 4.4 0.3 6.8 0.3
text 5.6 0.7 "1. O_{3}" num
text 5.6 -0.15000000000000002 "2. (CH_{3})_{2}S" num
origin 7.6 0
at o1 0 0
from o2 o1 30
from o3 o2 330
from oo o2 90 "O"
bond o2=oo
origin 0 0
color oo
text 8.5 -1.0 "acetone" cap
text 10.3 0.2 "+" bold
origin 11.0 0
at q1 0 0
from q2 q1 30
from q3 q2 330
from qo q3 30 "O"
bond q3=qo
color qo
origin 0 0
text 12.1 -1.0 "propanal" cap
```

```quiz
- q: Which reagents turn methyl butanoate into butanal?
  choices:
    - text: 1. LiAlH_{4} 2. H_{2}O
      why: LiAlH_{4} reduces the ester all the way to the 1° alcohol, butan-1-ol.
    - text: NaBH_{4}, CH_{3}OH
      why: NaBH_{4} doesn’t reduce esters.
    - text: 1. DIBAL 2. H_{2}O, H^{+}
      ok: true
      why: Right. DIBAL is a partial reducer that stops an ester at the aldehyde.
  steps:
    - "Ester → aldehyde needs a partial reduction."
    - "Use **1. DIBAL 2. H_{2}O, H^{+}**."
- q: 2-Methylpent-2-ene, (CH_{3})_{2}C=CHCH_{2}CH_{3}, is treated with 1. O_{3}, 2. (CH_{3})_{2}S. What forms?
  choices:
    - text: acetone and propanal
      ok: true
      why: Right. The carbon with two CH_{3}’s becomes acetone; the carbon with an H and an ethyl becomes propanal.
    - text: acetone and propanoic acid
      why: An acid forms only with an oxidative workup (H_{2}O_{2}). DMS keeps the aldehyde.
    - text: butanone and acetaldehyde
      why: Cut exactly at the C=C. The left carbon has two CH_{3}’s, so it gives acetone, not butanone.
  steps:
    - "Cut the C=C; each carbon becomes a C=O."
    - "(CH_{3})_{2}C= → acetone. =CHCH_{2}CH_{3} → propanal."
    - "**Acetone + propanal**."
```
