---
unit: ch18
order: 2
slug: friedel-crafts
title: Friedel–Crafts alkylation and acylation
summary: Adding carbon chains to a ring, the limits of alkylation, and acylation followed by Clemmensen reduction.
status: draft
updated: 2026-12-08
---

## Friedel–Crafts alkylation

- **R–Cl, AlCl<sub>3</sub>** → alkylbenzene. The electrophile is an **alkyl carbocation**.
- Because it is a carbocation, **rearrangements are possible** (hydride and methyl shifts, Ch 7).
- Alkyl groups are **moderate activators (EDG)**, **ortho/para** directors. So the product is more reactive than benzene and **polyalkylation** often happens.

```mol
alt: Benzene with 2-chloropropane and aluminum chloride gives isopropylbenzene. Benzene with 1-chloropropane and aluminum chloride also gives mainly isopropylbenzene, because the primary cation rearranges to a secondary cation by a hydride shift.
caption: Alkylation can rearrange: you can't make propylbenzene this way.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
arrow 2.4 0.3 5.4 0.3
text 3.9000000000000004 0.7 "(CH_{3})_{2}CHCl" num
text 3.9000000000000004 -0.15000000000000002 "AlCl_{3}" num
origin 6.8 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 6.8 0
from b8 bs0 90
from b9 bs0 330
origin 0 0
text 7.0 -1.9 "isopropylbenzene" cap
origin 1.0 -4.6
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
origin 0 0
arrow 2.4 -4.3 5.4 -4.3
text 3.9000000000000004 -3.9 "CH_{3}CH_{2}CH_{2}Cl" num
text 3.9000000000000004 -4.75 "AlCl_{3}" num
origin 6.8 -4.6
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d2 30 0.85
origin 0 0
origin 6.8 -4.6
from d8 ds0 90
from d9 ds0 330
origin 0 0
text 7.0 -6.2 "isopropylbenzene (major)" cap
text 11.0 -4.2 "1° cation → 2° by a" num start
text 11.0 -4.7 "hydride shift" num start
```

**Watch it step by step.** 1-Chloropropane and AlCl<sub>3</sub>: an H shifts over as Cl leaves, and the ring attacks the 2° cation:

```widget
mechanism fc-alkylation
```

**When it fails (no reaction):**
- The halide is on an **sp<sup>2</sup>** carbon (vinyl or aryl halides). Only **sp<sup>3</sup>** alkyl halides work.
- The ring has a **strong deactivator** such as NO<sub>2</sub>.
- The ring has an **amine** (NH<sub>2</sub>, NHR, NR<sub>2</sub>): the Lewis acid binds to the N.

## Friedel–Crafts acylation

- **RCOCl, AlCl<sub>3</sub>** → aryl ketone. The electrophile is the **[[acylium ion]]**, R–C≡O<sup>+</sup>.
- **No rearrangements** (the acylium ion is resonance-stabilized).
- The acyl group is a **moderate deactivator (EWG)**, a **meta** director, so the product is *less* reactive: **no polyacylation**.

**Watch it step by step.** AlCl<sub>3</sub> turns acetyl chloride into the acylium ion, and benzene attacks it:

```widget
mechanism fc-acylation
```

## Clemmensen reduction

- **Zn(Hg) (zinc amalgam), HCl, heat** reduces an **aryl ketone's C=O all the way to CH<sub>2</sub>**.
- Acylation + Clemmensen = a clean way to add a **straight alkyl chain** without rearrangement.

```mol
alt: Benzene with propanoyl chloride and aluminum chloride gives 1-phenylpropan-1-one. Clemmensen reduction with zinc amalgam, HCl and heat then gives propylbenzene.
caption: Acylate, then reduce: propylbenzene with no rearrangement.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
arrow 2.4 0.3 5.2 0.3
text 3.8 0.7 "CH_{3}CH_{2}COCl" num
text 3.8 -0.15000000000000002 "AlCl_{3}" num
origin 6.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 6.6 0
from bo bs0 90 "O"
bond bs0=bo
from b8 bs0 330
from b9 b8 30
color bo
origin 0 0
text 6.8 -1.6 "1-phenylpropan-1-one" cap
arrow 10.2 0.3 12.6 0.3
text 11.399999999999999 0.7 "Zn(Hg), HCl" num
text 11.399999999999999 -0.15000000000000002 "heat" num
origin 14.0 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 14.0 0
from c8 cs0 330
from c9 c8 30
origin 0 0
text 14.4 -1.6 "propylbenzene" cap
```

```quiz
- q: Benzene reacts with 1-chloropropane and AlCl_{3}. What is the major product?
  choices:
    - text: propylbenzene
      why: The 1° cation rearranges before the ring attacks. A hydride shift makes the more stable 2° cation.
    - text: isopropylbenzene
      ok: true
      why: Right. An H shifts as Cl leaves, so the ring attacks the 2° carbon and gets an isopropyl group.
    - text: no reaction
      why: An sp^{3} alkyl chloride on a plain benzene ring works fine for Friedel–Crafts alkylation.
  steps:
    - "Friedel–Crafts alkylation goes through a carbocation → **rearrangements possible**."
    - "1° → 2° by a hydride shift."
    - "Major product: **isopropylbenzene**."
- q: What is the best way to make propylbenzene from benzene?
  choices:
    - text: CH_{3}CH_{2}CH_{2}Cl, AlCl_{3}
      why: The propyl cation rearranges, so you mostly get isopropylbenzene.
    - text: 1. CH_{3}CH_{2}COCl, AlCl_{3} 2. Zn(Hg), HCl, heat
      ok: true
      why: Right. The acylium ion doesn’t rearrange, and Clemmensen reduction turns the C=O into CH_{2}, leaving a straight propyl chain.
    - text: 1. CH_{3}CH_{2}COCl, AlCl_{3} 2. NaBH_{4}
      why: NaBH_{4} only reduces the C=O to an alcohol, CH–OH. Clemmensen takes it all the way to CH_{2}.
  steps:
    - "Alkylation would rearrange. Acylation doesn’t."
    - "Acylate with propanoyl chloride → 1-phenylpropan-1-one."
    - "Clemmensen (Zn(Hg), HCl, heat): C=O → CH_{2} → **propylbenzene**."
```
