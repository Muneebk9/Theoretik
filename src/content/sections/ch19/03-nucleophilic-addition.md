---
unit: ch19
order: 3
slug: nucleophilic-addition
title: Nucleophilic addition of hydrides, Grignards and cyanide
summary: The two ways a carbonyl reacts, the general addition mechanism, and hydride, organometallic and cyanide nucleophiles.
status: draft
updated: 2026-12-08
---

## Two ways a carbonyl reacts

1. **As a nucleophile at the α-carbon**: a base removes an **α-H** (pK<sub>a</sub> 18–20), and the anion attacks an **electrophile**. Covered in Ch 21.
2. **As an electrophile at the C=O carbon**: a **nucleophile adds** to the δ+ carbon. This is **[[nucleophilic addition]]**, the topic of this chapter.

```mol
alt: Step 1: a nucleophile with a negative charge attacks the carbonyl carbon of a ketone while the pi electrons move onto oxygen, giving a tetrahedral alkoxide. Step 2: acid workup with hydronium protonates the oxygen to give an alcohol, with the nucleophile and the OH on the same carbon.
caption: Nucleophilic addition: sp² C=O becomes an sp³ carbon with OH.
origin 0 0
at k1 0 0
from k2 k1 30
from k3 k2 330
from ko k2 90 "O"
bond k2=ko
lp ko 30 150
at nu 0.866 -1.3 "Nu"
lp nu 90
charge nu - 0
origin 0 0
curve @nu/90 @k2 0.3
curve @k2-ko @ko/30 -0.8
text 0.87 -2.4 "trigonal planar C=O" cap
arrow 3.0 0.3 4.6 0.3
text 3.8 0.7 "step 1" num
origin 5.6 0
at t1 0 0
from t2 t1 30
from t3 t2 330
from t4 t2 270 "Nu"
from to t2 90 "O"
lp to 90 0 180
charge to - 225
color t4
origin 0 0
text 6.47 -1.6 "tetrahedral alkoxide" cap
arrow 8.2 0.3 10.2 0.3
text 9.2 0.7 "step 2" num
text 9.2 -0.15000000000000002 "H_{3}O^{+} (workup)" num
origin 11.0 0
at u1 0 0
from u2 u1 30
from u3 u2 330
from u4 u2 270 "Nu"
from uo u2 90 "OH"
color u4 uo
origin 0 0
text 11.87 -1.6 "alcohol" cap
```

## Hydrides and organometallics (see Ch 12)

| Reagent | Does what |
|---|---|
| **NaBH<sub>4</sub>**, CH<sub>3</sub>OH | **selective**: reduces **aldehydes and ketones** only |
| **1. LiAlH<sub>4</sub> (LAH), 2. H<sub>3</sub>O<sup>+</sup>** | **strong**: reduces aldehydes, ketones, **esters, amides and carboxylic acids** |
| **1. R–MgBr, 2. H<sub>3</sub>O<sup>+</sup>** | adds an R group: new C–C bond |
| **1. R–Li, 2. H<sub>3</sub>O<sup>+</sup>** | same as a Grignard (similar reactivity) |

- Aldehyde + hydride → **1° alcohol**. Ketone + hydride → **2° alcohol**.
- Aldehyde + R–MgBr → **2° alcohol**. Ketone + R–MgBr → **3° alcohol**.

```mol
alt: Cyclopentanone with sodium borohydride in methanol gives cyclopentanol. Propanal with phenylmagnesium bromide, then hydronium workup, gives 1-phenylpropan-1-ol, a secondary alcohol with a phenyl ring and an OH on the same carbon.
caption: A hydride adds H. A Grignard adds a carbon group.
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
text 3.5 0.7 "NaBH_{4}" num
text 3.5 -0.15000000000000002 "CH_{3}OH" num
at b1 6.0 0.851
at b2 6.809 0.263
at b3 6.5 -0.688
at b4 5.5 -0.688
at b5 5.191 0.263
bond b1-b2
bond b2-b3
bond b3-b4
bond b4-b5
bond b5-b1
from bo b1 90 0.85 "OH"
color bo
text 6.0 -1.4 "cyclopentanol" cap
origin 0 -3.4
at p1 0 0
from p2 p1 30
from p3 p2 330
from po p3 30 "O"
bond p3=po
origin 0 0
text 1.2 -4.4 "propanal" cap
arrow 3.2 -3.1 5.6 -3.1
text 4.4 -2.7 "1. C_{6}H_{5}MgBr" num
text 4.4 -3.5500000000000003 "2. H_{3}O^{+}" num
origin 6.4 -3.4
at q1 0 0
from q2 q1 30
from q3 q2 330
from qo q3 30 "OH"
ring r 1.732 -1.85 6 90
bond q3-r1
bond r1=r2
bond r3=r4
bond r5=r6
color qo r1
origin 0 0
text 9.6 -4.4 "1-phenylpropan-1-ol" start
text 9.6 -4.9 "(2° alcohol)" start
```

## Cyanide: cyanohydrins

- **NaCN, HCl** (or **KCN, HCN**) adds **⁻CN** to the C=O → **[[cyanohydrin]]**: **OH and CN on the same carbon**.
- The reaction is **reversible**.
- Cyanohydrins are useful because the CN can be changed:
  - **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O** reduces CN to **CH<sub>2</sub>NH<sub>2</sub>** → an **amino alcohol**.
  - **H<sub>3</sub>O<sup>+</sup>, heat** hydrolyzes CN to **CO<sub>2</sub>H** → an **α-hydroxy acid**.

```mol
alt: Cyclohexanone reacts reversibly with sodium cyanide and HCl to give a cyanohydrin with OH and CN on the same ring carbon. Lithium aluminum hydride then water turns the CN into CH2NH2, giving an amino alcohol. Aqueous acid with heat turns the CN into CO2H, giving an alpha-hydroxy acid.
caption: One cyanohydrin, two products.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
arrow 2.6 0.3 4.8 0.3 eq
text 3.7 0.7 "NaCN" num
text 3.7 -0.15000000000000002 "HCl" num
origin 6.4 0
ring b 0 0 6 90
from bs0 b1 150 0.85 "HO"
from bs1 b1 30 0.85 "CN"
origin 0 0
color bs1
text 6.4 -1.6 "cyanohydrin" cap
arrow 8.2 0.9 10.0 1.9
arrow 8.2 -0.9 10.0 -1.9
text 8.6 2.3 "1. LiAlH_{4}" num
text 8.6 1.85 "2. H_{2}O" num
text 9.6 -0.9 "H_{3}O^{+}, heat" num start
origin 11.6 1.4
ring c 0 0 6 90
from cs0 c1 150 0.85 "HO"
from cs1 c1 30 0.85 "CH2NH2"
origin 0 0
color cs1
text 13.4 1.0 "amino alcohol" start
origin 11.6 -3.2
ring d 0 0 6 90
from ds0 d1 150 0.85 "HO"
from ds1 d1 30 0.85 "CO2H"
origin 0 0
color ds1
text 13.4 -3.6 "α-hydroxy acid" start
```

**Watch it step by step.** Cyanide adds, then HCN hands over its proton:

```widget
mechanism cyanohydrin
```

```quiz
- q: Cyclohexanone reacts with 1. CH_{3}MgBr, 2. H_{3}O^{+}. What is the product?
  choices:
    - text: cyclohexanol
      why: That would come from a hydride reagent. A Grignard adds a carbon group.
    - text: 1-methylcyclohexan-1-ol
      ok: true
      why: Right. The CH_{3} adds to the C=O carbon and water protonates the alkoxide, giving a 3° alcohol.
    - text: 2-methylcyclohexan-1-ol
      why: The new C–C bond forms at the C=O carbon itself, not the carbon next to it.
  steps:
    - "Ketone + R–MgBr → 3° alcohol."
    - "CH_{3} and OH end up on the same (former C=O) carbon: **1-methylcyclohexan-1-ol**."
- q: Acetone is treated with NaCN and HCl, then heated with H_{3}O^{+}. What is the final product?
  choices:
    - text: 1-amino-2-methylpropan-2-ol
      why: That amino alcohol comes from reducing the CN with LiAlH_{4}. Acid and heat hydrolyze it instead.
    - text: 2-methylpropanenitrile
      why: The cyanohydrin keeps its OH. And hot aqueous acid doesn’t stop at the nitrile.
    - text: 2-hydroxy-2-methylpropanoic acid
      ok: true
      why: Right. The cyanohydrin’s CN is hydrolyzed to CO_{2}H, giving an α-hydroxy acid.
  steps:
    - "NaCN, HCl → cyanohydrin, (CH_{3})_{2}C(OH)CN."
    - "H_{3}O^{+}, heat: CN → CO_{2}H."
    - "Product: **2-hydroxy-2-methylpropanoic acid**."
```
