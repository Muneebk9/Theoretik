---
unit: ch26
order: 1
slug: amino-acids-and-peptides
title: Amino acids and peptides
summary: Configuration of the natural amino acids, zwitterions, peptide bonds, the N- and C-terminus, and s-trans amides.
status: draft
updated: 2026-12-08
---

## General features

- There are **20 natural amino acids**.
  - **18** have the ***S*** configuration at the α-carbon.
  - **1** is ***R***: **cysteine** (its CH<sub>2</sub>SH side chain changes the CIP priorities, Ch 5).
  - **Glycine** (side chain = H) is **not chiral**.
- Natural amino acids are the **L** series.

## Zwitterions

- At **physiological pH**, amino acids exist as **[[zwitterion]]s**: **NH<sub>3</sub><sup>+</sup>** and **CO<sub>2</sub><sup>−</sup>** in the same molecule.
- Amino acids are **[[amphoteric]]**: they react as both an **acid** (the CO<sub>2</sub>H / NH<sub>3</sub><sup>+</sup>) and a **base** (the NH<sub>2</sub> / CO<sub>2</sub><sup>−</sup>).

```mol
alt: L-Alanine in its neutral form, with NH2 on a wedge and CO2H, is in equilibrium at physiological pH with its zwitterion, which has NH3+ and CO2−.
caption: The acid protonates the amine inside the same molecule.
origin 0 0
at ar 0 0
from aa ar 330
from ac aa 30
from ao ac 90 "O"
bond ac=ao
from ax ac 330 "OH"
from an aa 270 "NH2"
bond aa>an
color an ax
origin 0 0
text 1.0 -2.4 "L-alanine (neutral form)" cap
arrow 3.2 0.3 5.6 0.3 eq
text 4.4 0.85 "physiological pH" num
origin 6.4 0
at br 0 0
from ba br 330
from bc ba 30
from bo bc 90 "O"
bond bc=bo
from bx bc 330 "O"
from bn ba 270 "NH3"
bond ba>bn
charge bn + 180
charge bx - 45
color bn bx
origin 0 0
text 7.4 -2.4 "zwitterion: + and − in one molecule" cap
```

## Peptides

- A **[[peptide]]** = at least **two amino acids** joined by **amide bonds** (peptide bonds).
- Every peptide has one **N-terminus** (free NH<sub>2</sub>, written on the **left**) and one **C-terminus** (free CO<sub>2</sub>H, written on the **right**).
- Name it by listing residues from N to C with three-letter codes: Gly-Ala-Ser.

```mol
alt: The tripeptide Gly-Ala-Ser drawn as a zigzag chain. The left end is H2N, the N-terminus; the right end is CO2H, the C-terminus. Two amide bonds, each a C=O carbon bonded to an N–H, are circled. Alanine's methyl is on a wedge and serine's CH2OH is on a dash.
caption: N-terminus on the left, C-terminus on the right.
origin 0 0
at n1 0 0 "H2N"
from g1 n1 330
from g2 g1 30
from go g2 90 "O"
bond g2=go
from n2 g2 330 "N"
from nh2 n2 270 0.7 "H"
from a1 n2 30
from am a1 90
bond a1>am
from a2 a1 330
from ao a2 270 "O"
bond a2=ao
from n3 a2 30 "N"
from nh3 n3 90 0.7 "H"
from s1 n3 330
from sc s1 270
bond s1:sc
from so sc 330 "OH"
from s2 s1 30
from sq s2 90 "O"
bond s2=sq
from sx s2 330 "OH"
mark g2 n2 a2 n3
color n1 sx
origin 0 0
text -0.2 -0.8 "N-terminus" num
text 8.4 -0.55 "C-terminus" num start
text 4.2 -2.6 "Gly-Ala-Ser: amide (peptide) bonds circled" cap
text 0.9 -3.1 "Gly" num
text 3.5 -3.1 "Ala" num
text 6.1 -3.1 "Ser" num
```

## Amide bonds are s-trans

- The **s-trans** conformation of an amide bond (the two chain groups on **opposite** sides of the C–N bond) is **more stable** than **s-cis**.

```mol
alt: N-Methylacetamide in two conformations. s-trans: the carbon's methyl and the nitrogen's methyl are on opposite sides of the C–N bond, with H on N pointing down. s-cis: both methyls are on the same side. s-trans is more stable.
caption: Chain groups opposite = s-trans = favored.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from an a2 330 "N"
from am an 30
from ah an 270 0.7 "H"
mark a1 am
origin 0 0
text 1.3 -1.6 "s-trans (more stable)" cap
arrow 3.4 0 5.4 0 eq
origin 6.0 0
at b1 0 0
from b2 b1 30
from bo b2 90 "O"
bond b2=bo
from bn b2 330 "N"
from bh bn 30 0.7 "H"
from bm bn 270
mark b1 bm
origin 0 0
text 7.3 -1.6 "s-cis" cap
```

```quiz
- q: Which natural amino acid has the *R* configuration at its α-carbon?
  choices:
    - text: alanine
      why: Alanine is one of the 18 *S* amino acids.
    - text: glycine
      why: Glycine’s side chain is H, so its α-carbon isn’t a stereocenter.
    - text: serine
      why: Serine’s CH_{2}OH side chain doesn’t outrank CO_{2}H, so it is *S*.
    - text: cysteine
      ok: true
      why: Right. Its CH_{2}SH side chain outranks CO_{2}H (S beats O), which flips the label to *R* with the same shape.
  steps:
    - "All natural amino acids are L, and most are *S*."
    - "In cysteine, CH_{2}SH ranks above CO_{2}H, so the same L shape is **R**."
- q: In the dipeptide Gly-Ala, which residue is the N-terminus?
  choices:
    - text: glycine
      ok: true
      why: Right. Peptides are written from the N-terminus (left) to the C-terminus (right).
    - text: alanine
      why: Alanine is written on the right, so it holds the free CO_{2}H (C-terminus).
    - text: neither; a dipeptide has no free NH_{2}
      why: Every peptide has one free NH_{2} end and one free CO_{2}H end.
  steps:
    - "Peptides are written N → C, left to right."
    - "Gly is on the left → **glycine** is the N-terminus."
```
