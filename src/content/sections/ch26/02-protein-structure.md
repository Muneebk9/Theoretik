---
unit: ch26
order: 2
slug: protein-structure
title: Protein structure
summary: Primary, secondary, tertiary and quaternary structure, and disulfide bonds.
status: draft
updated: 2026-12-08
---

## Four levels

| Level | What it is | Held by |
|---|---|---|
| **Primary** | the **sequence** of amino acids (e.g. Gly-Ala-Ser...) | amide bonds |
| **Secondary** | 3D shape of **local regions**: **α-helix** and **β-pleated sheet** | **hydrogen bonds** |
| **Tertiary** | 3D shape of the **whole** peptide chain | side-chain interactions; **[[disulfide]] bonds** are the only **covalent** ones |
| **Quaternary** | **two or more** folded chains packed into one protein complex | interactions between chains |

## Disulfide bonds

- Two **cysteine** –SH groups + an **oxidizer [O]** → **–S–S–** (disulfide).
- Can link two parts of the **same** chain or **two different** chains.

```mol
alt: Two cysteine side chains, each ending in SH, react with an oxidizer to form a single S–S bond that joins them.
caption: 2 –SH + [O] → –S–S–.
origin 0 0
at p1 0 0
from p2 p1 330
from ps p2 30 "SH"
at q1 0 -1.6
from q2 q1 30
from qs q2 330 "SH"
color ps qs
origin 0 0
text 0.9 -2.6 "two cysteine side chains" cap
arrow 3.0 -0.6 4.8 -0.6
text 3.9 -0.19999999999999996 "[O]" num
text 3.9 -1.05 "(oxidizer)" num
origin 5.4 0
at r1 0 0
from r2 r1 330
from rs r2 30 "S"
at t1 0 -1.6
from t2 t1 30
from ts t2 330 "S"
bond rs-ts
color rs ts
origin 0 0
text 6.3 -2.6 "disulfide bond (S–S)" cap
```

```quiz
- q: What holds an α-helix or a β-pleated sheet in place?
  choices:
    - text: disulfide bonds
      why: Disulfides help fix the overall (tertiary) fold. Secondary structure comes from backbone H bonds.
    - text: hydrogen bonds
      ok: true
      why: Right. H bonds between backbone N–H and C=O groups hold the helix and the sheet.
    - text: the amide bonds of the backbone
      why: Amide bonds set the sequence (primary structure).
  steps:
    - "Primary: amide bonds. **Secondary: hydrogen bonds.** Tertiary: side chains + disulfides."
- q: Which interaction in tertiary structure is covalent?
  choices:
    - text: hydrogen bonds between side chains
      why: H bonds are strong attractions, but not covalent bonds.
    - text: disulfide (S–S) bonds between cysteines
      ok: true
      why: Right. Two cysteine SH groups are oxidized to an S–S bond, the only covalent link among these.
    - text: ionic attractions between charged side chains
      why: Salt bridges are ionic, not covalent.
  steps:
    - "Cys–SH + HS–Cys + [O] → **Cys–S–S–Cys**: a covalent disulfide."
```
