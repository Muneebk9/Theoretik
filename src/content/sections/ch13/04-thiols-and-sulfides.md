---
unit: ch13
order: 4
slug: thiols-and-sulfides
title: Thiols, sulfides, disulfides, sulfoxides and sulfones
summary: The sulfur versions of alcohols and ethers, how to make them, and how to oxidize them.
status: draft
updated: 2026-12-08
---

## Properties

| | Group | pK<sub>a</sub> |
|---|---|---|
| alcohol, R–OH | hydroxyl | ≈ 16 |
| [[thiol]], R–SH | sulfhydryl | ≈ 11 |

- Thiols are **more acidic** than alcohols: S is bigger, so the negative charge of RS⁻ is spread over more space.
- RS⁻ is an excellent nucleophile and a weaker base than RO⁻, so it favors S<sub>N</sub>2 over E2.

## Making thiols and sulfides

- **Thiols:** R–LG + **NaSH** → R–SH by S<sub>N</sub>2. LG = Cl, Br, I, OTs, OTf.
- **[[Sulfides|sulfide]]** (R–S–R′, the sulfur version of an ether): just like the Williamson synthesis. 1. NaH makes RS⁻ Na⁺, 2. an alkyl halide finishes the S<sub>N</sub>2.

```mol
alt: 1-Bromopentane with NaSH gives pentane-1-thiol by SN2. Propane-1-thiol with sodium hydride then methyl iodide gives methyl propyl sulfide.
caption: Thiols from NaSH; sulfides by the thiol version of the Williamson synthesis.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from ab a5 30 "Br"
origin 0 0
arrow 4.8 0.3 6.6 0.3
text 5.699999999999999 0.7 "NaSH" num
text 5.699999999999999 -0.15000000000000002 "S_{N}2" num
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bs b5 30 "SH"
color bs
origin 0 0
text 8.8 -1.0 "pentane-1-thiol" cap
origin 0 -3.0
at c1 0 0
from c2 c1 30
from c3 c2 330
from cs c3 30 "SH"
origin 0 0
text 1.3 -4.0 "propane-1-thiol" cap
arrow 3.2 -2.7 6.2 -2.7
text 4.7 -2.3000000000000003 "1. NaH" num
text 4.7 -3.1500000000000004 "2. CH_{3}I" num
origin 6.8 -3.0
at d1 0 0
from d2 d1 30
from d3 d2 330
from ds d3 30 "S"
from dm ds 330
color ds
origin 0 0
text 8.5 -4.0 "methyl propyl sulfide" cap
```

## Disulfides

- Two thiols + **Br<sub>2</sub>, NaOH/H<sub>2</sub>O** → R–S–S–R, a [[disulfide]]. This is an oxidation: each S loses its H.
- Use 2 equivalents of one thiol for a symmetrical disulfide.

```mol
alt: Two molecules of propane-2-thiol with bromine and sodium hydroxide in water give diisopropyl disulfide.
caption: Two S–H become one S–S.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from as a2 90 "SH"
origin 0 0
text 0.87 -1.0 "propane-2-thiol (2 equiv)" cap
arrow 3.0 0.3 5.8 0.3
text 4.4 0.7 "Br_{2}" num
text 4.4 -0.15000000000000002 "NaOH, H_{2}O" num
origin 6.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bs b2 90 "S"
from bt bs 30 "S"
from c2 bt 330
from c1 c2 270
from c3 c2 30
color bs bt
origin 0 0
text 8.0 -1.0 "diisopropyl disulfide" cap
```

## Oxidizing sulfides

| Reagent | Product | Notes |
|---|---|---|
| **NaIO<sub>4</sub>** (sodium metaperiodate) | **[[sulfoxide]]**, R–S(=O)–R | stops here; can't oxidize further |
| **H<sub>2</sub>O<sub>2</sub>** (2 equiv) | **[[sulfone]]**, R–S(=O)<sub>2</sub>–R | two O's added |

```mol
alt: Ethyl propyl sulfide with sodium metaperiodate gives the sulfoxide with one S=O. With two equivalents of hydrogen peroxide it gives the sulfone with two S=O bonds.
caption: One O or two: pick the oxidant.
origin 0 0
at a1 0 0
from a2 a1 30
from as a2 330 "S"
from a3 as 30
from a4 a3 330
from a5 a4 30
origin 0 0
text 2.2 -1.0 "ethyl propyl sulfide" cap
arrow 4.8 0.5 7.0 1.5
text 5.6 1.5 "NaIO_{4}" num
arrow 4.8 -0.5 7.0 -1.5
text 5.4 -1.7 "H_{2}O_{2} (2 equiv)" num
origin 7.6 1.4
at b1 0 0
from b2 b1 30
from bs b2 330 "S"
from bo bs 270 "O"
bond bs=bo
from b3 bs 30
from b4 b3 330
from b5 b4 30
color bo
origin 0 0
text 12.0 1.6 "sulfoxide" start
origin 7.6 -2.0
at c1 0 0
from c2 c1 30
from cs c2 330 "S"
from co cs 270 "O"
bond cs=co
from cq cs 90 "O"
bond cs=cq
from c3 cs 30
from c4 c3 330
from c5 c4 30
color co cq
origin 0 0
text 12.0 -1.8 "sulfone" start
```

```quiz
- q: Which compound is the strongest acid?
  choices:
    - text: ethanol
      why: Alcohols have pKa ≈ 16. A thiol is more acidic.
    - text: ethanethiol
      ok: true
      why: Right. pKa ≈ 11. The bigger S spreads out the negative charge of RS^{−}.
    - text: dimethyl sulfide
      why: It has no S–H or O–H at all, so there is no acidic proton.
  steps:
    - "R–SH pKa ≈ 11 vs R–OH ≈ 16."
    - "S is larger than O, so RS^{−} spreads its charge over more space."
    - "Strongest acid: **ethanethiol**."
- q: Dimethyl sulfide is treated with NaIO_{4}. What is the product?
  choices:
    - text: dimethyl sulfone, (CH_{3})_{2}SO_{2}
      why: Two O’s come from 2 equivalents of H_{2}O_{2}. NaIO_{4} stops after one.
    - text: dimethyl disulfide
      why: Disulfides come from oxidizing two thiols (Br_{2}, NaOH). A sulfide has no S–H to lose.
    - text: dimethyl sulfoxide (DMSO), (CH_{3})_{2}S=O
      ok: true
      why: Right. NaIO_{4} adds one O to the sulfur and stops at the sulfoxide.
  steps:
    - "NaIO_{4} → **sulfoxide** (one O); 2 H_{2}O_{2} → sulfone (two O’s)."
    - "Product: **dimethyl sulfoxide (DMSO)**."
```
