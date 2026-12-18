---
unit: ch20
order: 3
slug: acyl-chlorides
title: Acyl chlorides
summary: Naming and making acyl halides, and what each nucleophile and reducing agent turns them into.
status: draft
updated: 2026-12-08
---

## Naming

- **Name = prefix + parent chain + suffix.** Suffix: **-oyl halide** (replace -oic acid with **-oyl chloride**, -oyl bromide...).
- Same rules as carboxylic acids. On a ring: name the ring, then add **carbonyl chloride**.

```mol
alt: Butanoyl chloride, a four-carbon acyl chloride. 3-Methylbutanoyl bromide, with a methyl on carbon 3. Cyclohexanecarbonyl chloride, a COCl group on a cyclohexane ring.
caption: Acyl halides: -oyl chloride, or carbonyl chloride on a ring.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from az a4 330 "Cl"
color az
origin 0 0
text 1.6 -1.0 "butanoyl chloride" cap
origin 5.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bz b4 330 "Br"
color bz
from bm b2 90
origin 0 0
text 6.6 -1.0 "3-methylbutanoyl bromide" cap
origin 10.6 -0.4
ring c 0 0 6 90
from cs0 c2 30 0.85
origin 0 0
origin 10.6 -0.4
from co cs0 90 "O"
bond cs0=co
from cl cs0 330 "Cl"
color cl
origin 0 0
text 11.2 -2.0 "cyclohexanecarbonyl chloride" cap
```

## Making acyl chlorides

- **R–COOH + SOCl<sub>2</sub> → R–COCl** (see the carboxylic acids section). SO<sub>2</sub> gas leaving drives it.

## Reactions with mild nucleophiles

- Alcohols, amines and water react with acyl chlorides. **Pyridine** is added as a **base** to soak up the **HCl** by-product.

| Nucleophile | Product |
|---|---|
| **R'OH**, pyridine | **ester** |
| **HNR<sub>2</sub>** (1° or 2° amine), pyridine | **amide** (1° amine → 2° amide, 2° amine → 3° amide) |
| **H<sub>2</sub>O** | **carboxylic acid** (hydrolysis) |

```mol
alt: Propanoyl chloride reacts with methanol and pyridine to give methyl propanoate, with dimethylamine and pyridine to give N,N-dimethylpropanamide, and with water to give propanoic acid.
caption: Cl is swapped for OR, NR₂ or OH.
origin 0 -0.3
at c1 0 0
from c2 c1 330
from c3 c2 30
from co c3 90 "O"
bond c3=co
from cz c3 330 "Cl"
color cz
origin 0 0
text 1.3 -1.4 "propanoyl chloride" cap

line 3.4 0.2 4.2 2.4
arrow 4.2 2.4 8.0 2.4
text 6.1 2.8 "CH_{3}OH" num
text 6.1 1.95 "pyridine" num
origin 8.6 2.1
at e1 0 0
from e2 e1 330
from e3 e2 30
from eo e3 90 "O"
bond e3=eo
from ez e3 330 "O"
color ez
from ee1 ez 30
origin 0 0
text 12.4 2.3 "ester" start
line 3.4 0.2 4.2 0.0
arrow 4.2 0.0 8.0 0.0
text 6.1 0.4 "(CH_{3})_{2}NH" num
text 6.1 -0.45 "pyridine" num
origin 8.6 -0.3
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "N"
color az
from am1 az 30
from am2 az 270
origin 0 0
text 12.4 -0.1 "amide" start
line 3.4 0.2 4.2 -2.4
arrow 4.2 -2.4 8.0 -2.4
text 6.1 -2.0 "H_{2}O" num
origin 8.6 -2.7
at h1 0 0
from h2 h1 330
from h3 h2 30
from ho h3 90 "O"
bond h3=ho
from hz h3 330 "OH"
color hz
origin 0 0
text 12.4 -2.5 "carboxylic acid" start
```

**Watch it step by step.** The amine version: add, kick out Cl⁻, then pyridine takes the H.

```widget
mechanism acyl-chloride-amine
```

## Reactions with hydrides and organometallics

| Reagent | Adds | Product |
|---|---|---|
| **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | two H | **1° alcohol** |
| **1. LiAl(Ot-Bu)<sub>3</sub>H, 2. H<sub>2</sub>O, H<sup>+</sup>** | **one** H | **aldehyde** (a mild, selective hydride) |
| **1. R'–MgBr, 2. H<sub>2</sub>O, H<sup>+</sup>** | **two** R' | **3° alcohol** |
| **R'<sub>2</sub>CuLi** (lithium dialkyl cuprate) | **one** R' | **ketone** |

```mol
alt: Propanoyl chloride with LiAlH4 gives propan-1-ol. With lithium tri-tert-butoxyaluminum hydride it gives propanal. With excess methylmagnesium bromide it gives 2-methylbutan-2-ol, a tertiary alcohol with two new methyl groups. With lithium dimethylcuprate it gives butan-2-one.
caption: Strong reagents add twice. Mild ones stop after one.
origin 0 -0.3
at c1 0 0
from c2 c1 330
from c3 c2 30
from co c3 90 "O"
bond c3=co
from cz c3 330 "Cl"
color cz
origin 0 0
text 1.3 -1.4 "propanoyl chloride" cap

line 3.4 0.2 4.2 3.6
arrow 4.2 3.6 8.0 3.6
text 6.1 4.0 "1. LiAlH_{4}" num
text 6.1 3.15 "2. H_{2}O, H^{+}" num
origin 8.6 3.3
at l1 0 0
from l2 l1 330
from l3 l2 30
from lh l3 330 "OH"
color lh
origin 0 0
text 12.4 3.5 "1° alcohol" start
line 3.4 0.2 4.2 1.2
arrow 4.2 1.2 8.0 1.2
text 6.1 1.6 "1. LiAl(Ot-Bu)_{3}H" num
text 6.1 0.75 "2. H_{2}O, H^{+}" num
origin 8.6 0.9
at d1 0 0
from d2 d1 30
from d3 d2 330
from do d3 30 "O"
bond d3=do
color do
origin 0 0
text 12.4 1.1 "aldehyde (one H added)" start
line 3.4 0.2 4.2 -1.2
arrow 4.2 -1.2 8.0 -1.2
text 6.1 -0.7999999999999999 "1. CH_{3}MgBr (excess)" num
text 6.1 -1.65 "2. H_{2}O, H^{+}" num
origin 8.6 -1.5
at g1 0 0
from g2 g1 330
from g3 g2 30
from gh g3 90 "OH"
from gm1 g3 330
from gm2 g3 270
color gh gm1 gm2
origin 0 0
text 12.4 -1.3 "3° alcohol (two CH_{3} added)" start
line 3.4 0.2 4.2 -3.6
arrow 4.2 -3.6 8.0 -3.6
text 6.1 -3.2 "(CH_{3})_{2}CuLi" num
origin 8.6 -3.9
at k1 0 0
from k2 k1 330
from k3 k2 30
from ko k3 90 "O"
bond k3=ko
from kz k3 330
origin 0 0
text 12.4 -3.7 "ketone (one CH_{3} added)" start
```

```quiz
- q: Which reagent turns butanoyl chloride into butanal?
  choices:
    - text: 1. LiAlH_{4} 2. H_{2}O, H^{+}
      why: LiAlH_{4} adds two H’s and goes on to the 1° alcohol, butan-1-ol.
    - text: 1. LiAl(Ot-Bu)_{3}H 2. H_{2}O, H^{+}
      ok: true
      why: Right. This mild, bulky hydride adds only one H, so it stops at the aldehyde.
    - text: (CH_{3})_{2}CuLi
      why: A cuprate adds one CH_{3}, giving a ketone (pentan-2-one).
  steps:
    - "Acyl chloride + one H → aldehyde."
    - "Use the mild hydride **LiAl(Ot-Bu)_{3}H**."
- q: Acetyl chloride reacts with (CH_{3}CH_{2})_{2}CuLi. What is the product?
  choices:
    - text: 3-methylpentan-3-ol
      why: Two ethyls adding would come from a Grignard reagent (two R’s, 3° alcohol). A cuprate adds only once.
    - text: butan-2-one
      ok: true
      why: Right. The cuprate swaps the Cl for one ethyl group, giving CH_{3}COCH_{2}CH_{3}.
    - text: butanal
      why: The C=O carbon still carries its CH_{3}, so the product has to be a ketone, not an aldehyde.
  steps:
    - "R′_{2}CuLi adds **one** R′ to an acyl chloride → **ketone**."
    - "CH_{3}CO– + ethyl → **butan-2-one**."
```
