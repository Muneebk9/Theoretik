---
unit: ch22
order: 1
slug: amine-basics
title: Amines as bases and nucleophiles, naming and spectroscopy
summary: Classes of amines, how they act as bases and nucleophiles, pKa values, naming rules, and IR and NMR signals.
status: draft
updated: 2026-12-08
---

## Classes of amines

- Count the **carbons on N**: one = **1° amine** (RNH<sub>2</sub>), two = **2°** (R<sub>2</sub>NH), three = **3°** (R<sub>3</sub>N).
- Four carbons on N = **[[quaternary ammonium salt]]** (R<sub>4</sub>N<sup>+</sup> X<sup>−</sup>). N carries a + charge and no lone pair.

```mol
alt: Five structures in a row: ammonia, NH3; a primary amine with one carbon on NH2; a secondary amine with two carbons and an H on N; a tertiary amine with three carbons on N; and an ammonium salt with four carbons on a positive nitrogen and a chloride counter-ion.
caption: Count the carbons on N.
text 0 0 "NH_{3}" bold
text 0 -2.0 "ammonia" cap
origin 1.6 0
at a1 0 0
from an a1 0 "NH2"
color an
origin 0 0
text 2.3 -2.0 "1° amine" cap
origin 4.4 0
at b1 0 0
from bn b1 330 "N"
from bh bn 270 0.7 "H"
from b2 bn 30
color bn
origin 0 0
text 5.3 -2.0 "2° amine" cap
origin 7.6 0
at c1 0 0
from cn c1 330 "N"
from c2 cn 30
from c3 cn 270
color cn
origin 0 0
text 8.5 -2.0 "3° amine" cap
origin 10.8 0
at d1 0 0
from dn d1 330 "N"
from d2 dn 30
from d3 dn 270
from d4 dn 330
charge dn + 120
color dn
origin 0 0
text 12.9 -0.6 "Cl⁻" bold
text 11.8 -2.0 "ammonium salt" cap
```

## Amines react with their lone pair

- **As a base:** N grabs **H<sup>+</sup>** from an acid (H–A) → R<sub>3</sub>N<sup>+</sup>–H A<sup>−</sup>.
- **As a [[nucleophile]]:** N attacks an electrophile **E–X** (X = Cl, Br, I, OTs, OTf) → R<sub>3</sub>N<sup>+</sup>–E X<sup>−</sup>.

```mol
alt: Top: trimethylamine uses its lone pair to take the proton from HBr, giving trimethylammonium bromide. Bottom: trimethylamine attacks methyl iodide in an SN2 step, giving tetramethylammonium iodide.
caption: Same lone pair: H⁺ makes it a base, C makes it a nucleophile.
at n1 0 0 "(CH3)3{N}"
lp n1 0
at h1 1.6 0 "H"
from x1 h1 0 "Br"
curve @n1/0 @h1 0.5
curve @h1-x1 @x1/90 0.6
arrow 3.6 0.0 5.0 0.0
at n2 6.8 0 "(CH3)3{N}"
from h2 n2 0 "H"
charge n2 + 90
color h2
text 8.8 -0.1 "Br⁻" bold
text 4.3 -1.0 "as a base (removes H⁺)" num
at n3 0 -2.8 "(CH3)3{N}"
lp n3 0
at c3 1.6 -2.8 "CH3"
from x3 c3 0 1.2 "I"
curve @n3/0 @c3 0.5
curve @c3-x3 @x3/90 0.6
arrow 3.6 -2.8 5.0 -2.8
at n4 6.8 -2.8 "(CH3)3{N}"
from c4 n4 0 1.1 "CH3"
charge n4 + 90
color c4
text 9.4 -2.9 "I⁻" bold
text 4.3 -3.8 "as a nucleophile (S_{N}2)" num
```

## pK<sub>a</sub> values

| Amine | [[pKa]] of the amine | pK<sub>a</sub> of its [[conjugate acid]] |
|---|---|---|
| ethylamine, EtNH<sub>2</sub> | 36 | 11 (EtNH<sub>3</sub><sup>+</sup>) |
| aniline, PhNH<sub>2</sub> | 25 (other tables give up to ≈ 30) | 4.5 (PhNH<sub>3</sub><sup>+</sup>) |
| pyridine | 45 (a ring C–H: pyridine has no N–H) | 5 (pyridinium) |

- Higher conjugate-acid pK<sub>a</sub> = **stronger base**. Alkyl amines (≈11) are much stronger bases than aniline or pyridine (≈5).
- Amines are very weak acids (pK<sub>a</sub> 25–45): you need a very strong base to pull off an N–H.

## Naming

- Name = **prefix + parent chain + "amine"**.
- **1° amines:** name the chain like an alkane, then swap the ending for **-amine** (number the carbon with N).
- **2° and 3° amines, identical groups:** use **di-** or **tri-** before the 1° amine name (diethylamine, triethylamine).
- **2° and 3° amines, different groups:**
  - The **longest chain** is the parent and gets the 1° amine name.
  - The other groups on N are prefixes written **N-**, in **alphabetical order**.

```mol
alt: Five named amines. Butan-2-amine: a four-carbon chain with NH2 on carbon 2. Cyclohexanamine: a cyclohexane ring with NH2. N-methylbutan-1-amine: a four-carbon chain ending in NH that also carries a methyl. N-ethyl-N-methylcyclohexanamine: a cyclohexane ring on a nitrogen that also carries an ethyl and a methyl. Triethylamine: a nitrogen with three ethyl groups.
caption: Extra groups on N get the N- prefix, alphabetized.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
from an a2 270 "NH2"
color an
origin 0 0
text 1.3 -2.5 "butan-2-amine" cap
origin 5.0 -0.3
ring b 0 0 6 90
from bs0 b2 30 0.85 "NH2"
origin 0 0
color bs0
text 5.4 -2.5 "cyclohexanamine" cap
origin 8.4 0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from cn c4 330 "N"
from ch cn 270 0.7 "H"
from cm cn 30
color cn cm
origin 0 0
text 10.3 -2.5 "N-methylbutan-1-amine" cap
origin 1.0 -5.2
ring d 0 0 6 90
from ds0 d2 30 0.85 "N"
origin 0 0
origin 1.0 -5.2
from dm ds0 90
from de1 ds0 330
from de2 de1 30
color ds0 dm de1 de2
origin 0 0
text 1.8 -7.4 "N-ethyl-N-methylcyclohexanamine" cap
origin 7.6 -5.2
at t1 0 0
from t2 t1 30
from tn t2 330 "N"
from t3 tn 30
from t4 t3 330
from t5 tn 270
from t6 t5 330
color tn
origin 0 0
text 9.4 -7.4 "triethylamine" cap
```

## Spectroscopy

| Method | What to look for |
|---|---|
| **IR** | **1° amine: two** N–H peaks at 3300–3500 cm<sup>−1</sup>. **2° amine: one** N–H peak in the same range. (3° amines have no N–H.) |
| **<sup>1</sup>H NMR** | N–H proton: **0.5–5.0 ppm**. α-protons (on the carbon next to N): **≈2.7 ppm**. |
| **<sup>13</sup>C NMR** | α-carbon (bonded to N): **≈44 ppm**. |

```quiz
- q: Which amine is the strongest base?
  choices:
    - text: aniline, C_{6}H_{5}NH_{2}
      why: Its N lone pair is spread into the ring. The conjugate acid’s pKa is only about 4.5.
    - text: ethylamine, CH_{3}CH_{2}NH_{2}
      ok: true
      why: Right. Its conjugate acid has pKa ≈ 11, far higher than aniline’s or pyridine’s, so it is the strongest base.
    - text: pyridine
      why: Pyridinium has pKa ≈ 5, so pyridine is a much weaker base than an alkyl amine.
  steps:
    - "Higher conjugate-acid pKa = stronger base."
    - "EtNH_{3}^{+} ≈ 11; pyridinium ≈ 5; PhNH_{3}^{+} ≈ 4.5."
    - "Strongest base: **ethylamine**."
- q: An IR spectrum shows two N–H peaks between 3300 and 3500 cm^{−1}. What kind of amine is it?
  choices:
    - text: a 1° amine, R–NH_{2}
      ok: true
      why: Right. Two N–H bonds give two peaks.
    - text: a 2° amine, R_{2}NH
      why: A 2° amine has one N–H, so it shows one peak.
    - text: a 3° amine, R_{3}N
      why: A 3° amine has no N–H, so nothing shows up there.
  steps:
    - "1° amine: **two** N–H peaks. 2°: one. 3°: none."
```
