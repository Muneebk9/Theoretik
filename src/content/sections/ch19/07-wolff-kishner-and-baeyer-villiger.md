---
unit: ch19
order: 7
slug: wolff-kishner-and-baeyer-villiger
title: Wolff–Kishner reduction and Baeyer–Villiger oxidation
summary: Reducing C=O all the way to CH₂ under basic conditions, and inserting an O next to the C=O with a peroxyacid.
status: draft
updated: 2026-12-08
---

## Wolff–Kishner reduction

- **1. H<sub>2</sub>NNH<sub>2</sub>, 2. KOH, H<sub>2</sub>O, heat**: **C=O → CH<sub>2</sub>** (an alkane).
- **Two reactions** in one:
  1. **Hydrazone** formation with hydrazine.
  2. The hydrazone is reduced under **basic** conditions, losing **N<sub>2</sub>**.
- Same result as a thioacetal + Raney Ni, or a Clemmensen reduction (Ch 18), which uses **acid** instead.

```mol
alt: Acetophenone with hydrazine gives a hydrazone, with C=N–NH2 in place of the C=O. Potassium hydroxide, water and heat then remove nitrogen gas and give ethylbenzene.
caption: Wolff–Kishner: C=O → CH₂ under basic conditions.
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
origin 0 0
text 1.4 -1.6 "acetophenone" cap
arrow 3.9 0.3 5.7 0.3
text 4.8 0.7 "H_{2}NNH_{2}" num
origin 7.2 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 7.2 0
from bn bs0 90 "N"
bond bs0=bn
from bh bn 150 "H2{N}"
from bm bs0 330
color bn bh
origin 0 0
text 7.6 -1.6 "hydrazone" cap
arrow 9.9 0.3 12.5 0.3
text 11.2 0.7 "KOH, H_{2}O, heat" num
text 11.2 -0.15000000000000002 "− N_{2}" num
origin 13.9 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 13.9 0
from cm cs0 330
color cs0
origin 0 0
text 14.3 -1.6 "ethylbenzene" cap
```

**Watch stage 2 step by step.** Starting from the hydrazone: two N–H’s come off, two H’s go on carbon, and N<sub>2</sub> leaves:

```widget
mechanism wolff-kishner
```

## Baeyer–Villiger oxidation

- **Peroxyacid (RCO<sub>3</sub>H)** + aldehyde or ketone → **ester**. An **O is inserted** between the C=O carbon and one of its groups.
- An **oxidative C–C bond cleavage**.
- Common peroxyacids: **m-CPBA** and **peroxyacetic acid (PAA)**.
- A **cyclic ketone** gives a **[[lactone]]** (cyclic ester), one atom bigger.

```mol
alt: Two peroxyacids. Meta-chloroperoxybenzoic acid, m-CPBA: a benzene ring with a chlorine and, meta to it, a C(=O)–O–OH group. Peroxyacetic acid: CH3–C(=O)–O–OH.
caption: Both have the O–OH that delivers the extra oxygen.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
from as1 a6 150 0.85 "Cl"
origin 0 0
origin 1.0 0
from ao as0 90 "O"
bond as0=ao
from ap as0 330 "O"
from aq ap 30 "OH"
color ap aq
origin 0 0
text 1.6 -1.6 "m-CPBA" cap
origin 6.4 0
at p1 0 0
from p2 p1 30
from po p2 90 "O"
bond p2=po
from px p2 330 "O"
from py px 30 "OH"
color px py
origin 0 0
text 7.6 -1.0 "peroxyacetic acid (PAA)" cap
```

### Which group moves?

- The group that **migrates** (ends up on the new O) is the one that best stabilizes a **positive charge** ([[migratory aptitude]]):

**H > 3° > 2° > phenyl > 1° > methyl**

- So aldehydes usually give **carboxylic acids** (H moves), and methyl ketones give **acetate esters** (the methyl stays on the C=O).

```mol
alt: Cyclopentanone with a peroxyacid gives a six-membered lactone, with an oxygen inserted next to the carbonyl. Acetophenone gives phenyl acetate because the phenyl group migrates rather than the methyl. Benzaldehyde gives benzoic acid because the hydrogen migrates.
caption: The higher-ranked group ends up on the new oxygen.
at a1 1.0 0.851
at a2 1.809 0.263
at a3 1.5 -0.688
at a4 0.5 -0.688
at a5 0.191 0.263
bond a1-a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5-a1
from ao a1 90 0.85 "O"
bond a1=ao
text 1.0 -1.4 "cyclopentanone" cap
arrow 2.4 0.3 4.6 0.3
text 3.5 0.7 "RCO_{3}H" num
at l1 6.0 1.0
at l2 6.866 0.5 "O"
at l3 6.866 -0.5
at l4 6.0 -1.0
at l5 5.134 -0.5
at l6 5.134 0.5
bond l1-l2
bond l2-l3
bond l3-l4
bond l4-l5
bond l5-l6
bond l6-l1
origin 6.0 0
from lo l1 90 0.85 "O"
bond l1=lo
origin 0 0
color l2
text 6.0 -1.6 "lactone (cyclic ester)" cap
origin 1.0 -4.0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 1.0 -4.0
from bo bs0 90 "O"
bond bs0=bo
from bm bs0 330
origin 0 0
text 1.4 -5.9 "acetophenone" cap
arrow 3.9 -3.7 6.3 -3.7
text 5.1 -3.3000000000000003 "RCO_{3}H" num
text 5.1 -4.15 "Ph migrates" num
origin 7.8 -4.0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85 "O"
origin 0 0
origin 7.8 -4.0
from cc cs0 330
from co cc 270 "O"
bond cc=co
from cm cc 30
color cs0
origin 0 0
text 8.6 -5.9 "phenyl acetate" cap
origin 1.0 -8.4
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d2 30 0.85
origin 0 0
origin 1.0 -8.4
from do ds0 90 "O"
bond ds0=do
from dh ds0 330 "H"
color dh
origin 0 0
text 1.4 -10.0 "benzaldehyde" cap
arrow 3.9 -8.1 6.3 -8.1
text 5.1 -7.699999999999999 "RCO_{3}H" num
text 5.1 -8.549999999999999 "H migrates" num
origin 7.8 -8.4
ring e 0 0 6 90
bond e1=e2
bond e3=e4
bond e5=e6
from es0 e2 30 0.85
origin 0 0
origin 7.8 -8.4
from eo es0 90 "O"
bond es0=eo
from eh es0 330 "OH"
color eh
origin 0 0
text 8.2 -10.0 "benzoic acid" cap
```

**Watch it step by step.** The peroxyacid adds, then a ring carbon moves onto oxygen as acetate leaves:

```widget
mechanism baeyer-villiger
```

```quiz
- q: Acetophenone, C_{6}H_{5}COCH_{3}, reacts with mCPBA (Baeyer–Villiger). What is the product?
  choices:
    - text: methyl benzoate, C_{6}H_{5}CO_{2}CH_{3}
      why: That would need the methyl to move. Phenyl stabilizes + charge better, so the phenyl moves.
    - text: phenyl acetate, CH_{3}CO_{2}C_{6}H_{5}
      ok: true
      why: Right. Phenyl outranks methyl in migratory aptitude, so the O is inserted between the C=O and the phenyl.
    - text: benzoic acid
      why: An acid forms from an aldehyde, where H moves. Here neither group is H.
  steps:
    - "Migratory aptitude: H > 3° > 2° > phenyl > 1° > methyl."
    - "Phenyl moves onto the new O; methyl stays on the C=O."
    - "Product: **phenyl acetate**."
- q: Which conditions reduce acetophenone to ethylbenzene under basic conditions?
  choices:
    - text: 1. H_{2}NNH_{2} 2. KOH, H_{2}O, heat
      ok: true
      why: Right. Wolff–Kishner makes the hydrazone, then base and heat drive off N_{2}, leaving CH_{2}.
    - text: Zn(Hg), HCl, heat
      why: The Clemmensen reduction also gives CH_{2}, but under acidic conditions.
    - text: NaBH_{4}, CH_{3}OH
      why: NaBH_{4} stops at the alcohol, 1-phenylethanol.
  steps:
    - "C=O → CH_{2}: Wolff–Kishner (base), Clemmensen (acid), or thioacetal + Raney Ni."
    - "Basic: **1. H_{2}NNH_{2} 2. KOH, H_{2}O, heat**."
```
