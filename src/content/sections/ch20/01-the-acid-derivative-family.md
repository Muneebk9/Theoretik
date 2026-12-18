---
unit: ch20
order: 1
slug: the-acid-derivative-family
title: The carboxylic acid derivative family
summary: The six members of the family, how reactive each one is toward nucleophiles, and how to spot them in IR and NMR.
status: draft
updated: 2026-12-08
---

## The family

- All have a **C=O with a group Z** on it (R–CO–Z): the **[[carboxyl group]]** family.
- Z = **Cl** (acyl chloride), **O–CO–R** (anhydride), **OR** (ester), **OH** (carboxylic acid), **NR<sub>2</sub>** (amide). Nitriles (R–C≡N) are at the same oxidation level and convert into the others.

## Reactivity

- Reactivity toward nucleophilic attack **goes up as the pK<sub>a</sub> of H–Z goes down** (a weaker base Z is a better leaving group).

**acyl chloride > anhydride > ester > carboxylic acid > amide**

- Read left to right: **more stable**, **less reactive**. A more reactive derivative can be turned into a less reactive one, not the other way.

```mol
alt: The six derivatives drawn with a general R group, each with its IR C=O stretch. Acyl chloride, R–CO–Cl, about 1800. Anhydride, R–CO–O–CO–R, two peaks at 1760 and 1820. Ester, R–CO–OR', 1740. Carboxylic acid, R–CO–OH, about 1710. Amide, R–CO–NH2, 1660. Nitrile, R–C≡N, about 2250 for the triple bond.
caption: The family and their IR stretches (in cm⁻¹).
origin 0 0
at ar 0 0 "R"
from ac ar 30
from ao ac 90 "O"
bond ac=ao
from az ac 330 "Cl"
color az
origin 0 0
text 0.9 -1.1 "acyl chloride" cap
text 0.9 -1.6 "≈ 1800 cm⁻¹" num
origin 3.4 0
at br 0 0 "R"
from bc br 30
from bo bc 90 "O"
bond bc=bo
from bz bc 330 "O"
color bz
from b2 bz 30
from bo2 b2 90 "O"
bond b2=bo2
from br2 b2 330 "R"
origin 0 0
text 5.1 -1.1 "anhydride" cap
text 5.1 -1.6 "1760 and 1820 cm⁻¹" num
origin 8.6 0
at er 0 0 "R"
from ec er 30
from eo ec 90 "O"
bond ec=eo
from ez ec 330 "O"
color ez
from e2 ez 30 "R'"
origin 0 0
text 9.9 -1.1 "ester" cap
text 9.9 -1.6 "1740 cm⁻¹" num
origin 0 -4.0
at hr 0 0 "R"
from hc hr 30
from ho hc 90 "O"
bond hc=ho
from hz hc 330 "OH"
color hz
origin 0 0
text 0.9 -5.1 "carboxylic acid" cap
text 0.9 -5.6 "~1710 cm⁻¹" num
origin 3.8 -4.0
at mr 0 0 "R"
from mc mr 30
from mo mc 90 "O"
bond mc=mo
from mz mc 330 "NH2"
color mz
origin 0 0
text 4.7 -5.1 "amide" cap
text 4.7 -5.6 "1660 cm⁻¹" num
origin 8.0 -4.0
at nr 0 0 "R"
from nc nr 0
from nn nc 0 "N"
bond nc#nn
color nn
origin 0 0
text 9.0 -5.1 "nitrile" cap
text 9.0 -5.6 "C≡N ~2250 cm⁻¹" num
```

## Spectroscopy

| Method | Signal | Where |
|---|---|---|
| IR | C=O of acyl chloride | **≈ 1800 cm<sup>−1</sup>** |
| IR | C=O of anhydride | **1760 and 1820 cm<sup>−1</sup>** (two peaks) |
| IR | C=O of ester | **1740 cm<sup>−1</sup>** |
| IR | C=O of carboxylic acid | **~1710 cm<sup>−1</sup>** (lower than an ester because acids pair up by H-bonding) |
| IR | C=O of amide | **1660 cm<sup>−1</sup>** |
| IR | C≡N of nitrile | **~2250 cm<sup>−1</sup>** |
| <sup>1</sup>H NMR | carboxylic acid O–H | **~12 ppm** (very deshielded) |
| <sup>1</sup>H NMR | amide N–H | **7.5–8.5 ppm** |
| <sup>1</sup>H NMR | α-H | **2–2.5 ppm** |
| <sup>13</sup>C NMR | C=O carbon | **160–185 ppm** |
| <sup>13</sup>C NMR | nitrile carbon | **115–130 ppm** |

- Compare with Ch 19: aldehyde and ketone C=O ≈ 1700 cm<sup>−1</sup>, about 30 lower when conjugated.

```mol
alt: Butanoic acid drawn with hydrogens shown. The acid OH is labeled 12 ppm, the two hydrogens on the alpha carbon 2 to 2.5 ppm, and the carbonyl carbon is circled and labeled 160 to 185 ppm. A list on the right gives the NMR values for the whole family.
caption: Where a carboxylic acid shows up in NMR.
origin 0 0
at p1 0 0
from po p1 90 "O"
bond p1=po
from ph p1 330 "OH"
from p2 p1 210
from h1 p2 240 0.75 "H"
from h2 p2 300 0.75 "H"
from p3 p2 150
from p4 p3 210
mark p1
color ph h1 h2
origin 0 0
text 1.6 -1.2 "12 ppm" num
text -0.87 -2.0 "α-H: 2–2.5 ppm" num
text 0.35 0.5 "160–185 ppm" num start
text 4.4 0.6 "¹H: CO_{2}H 12 ppm" start
text 4.4 0.0 "¹H: amide N–H 7.5–8.5 ppm" start
text 4.4 -0.6 "¹H: α-H 2–2.5 ppm" start
text 4.4 -1.2 "¹³C: C=O carbon 160–185 ppm" start
text 4.4 -1.8 "¹³C: C≡N carbon 115–130 ppm" start
```

## Physical properties

- Carboxyl groups have **strong dipole–dipole** forces and can **hydrogen bond**.
- **pK<sub>a</sub> of a carboxylic acid ≈ 5.**
- **pK<sub>a</sub> of the α-H ≈ 18–20.**

```quiz
- q: Which compound reacts fastest with a nucleophile?
  choices:
    - text: acetic anhydride
      why: Anhydrides are very reactive, but one step below acyl chlorides.
    - text: ethyl acetate
      why: Esters sit in the middle of the order. Ethoxide is a poorer leaving group than Cl^{−}.
    - text: acetamide
      why: Amides are the least reactive of the family. NH_{2}^{−} is a terrible leaving group.
    - text: acetyl chloride
      ok: true
      why: Right. Cl^{−} is the weakest base of the leaving groups (HCl has the lowest pKa), so it leaves most easily.
  steps:
    - "Order: acyl chloride > anhydride > ester > carboxylic acid > amide."
    - "Fastest: **acetyl chloride**."
- q: An acid derivative has a strong IR band near 1800 cm^{−1} and nothing at 1760 or 1820. What is it?
  choices:
    - text: an acyl chloride
      ok: true
      why: Right. Acyl chlorides have the highest C=O stretch of the family, about 1800 cm^{−1}.
    - text: an anhydride
      why: An anhydride shows two C=O peaks, at about 1760 and 1820 cm^{−1}.
    - text: an ester
      why: An ester C=O is near 1740 cm^{−1}.
    - text: an amide
      why: An amide C=O is the lowest, near 1660 cm^{−1}.
  steps:
    - "C=O stretches: acyl chloride ≈ 1800; anhydride 1760 + 1820; ester 1740; acid ~1710; amide 1660."
    - "≈ 1800 alone → **acyl chloride**."
```
