---
unit: ch15
order: 7
slug: solving-structures
title: Solving structures with IR, MS and NMR
summary: Using mass spectrometry, IR, carbon-13 and proton NMR together to identify an unknown, with two worked examples.
status: draft
updated: 2026-12-08
---

## What each technique gives you

| Technique | Gives you |
|---|---|
| **Mass spectrometry** (Ch 14) | molecular weight; Cl or Br (M+2); odd or even N (nitrogen rule); fragments |
| **Formula** | [[degree of unsaturation]] (rings + π bonds) |
| **IR** (Ch 14) | functional groups: O–H, N–H, C=O, C≡N, C≡C... |
| **<sup>13</sup>C NMR + DEPT** | number of kinds of C; C=O type; CH<sub>3</sub> / CH<sub>2</sub> / CH / C |
| **<sup>1</sup>H NMR** | kinds of H, their environments, how many, and their neighbors |

## Order of attack

1. **MS** → molecular weight (and any Cl, Br, N).
2. **Formula** → degree of unsaturation.
3. **IR** → which functional groups are there, and which are **not**.
4. **<sup>13</sup>C** → count the carbons; look for C=O (160–220) and aromatic C (100–150).
5. **<sup>1</sup>H** → build fragments from integration and splitting.
6. **Assemble**, then check every piece of data against the answer (including MS fragments).

## Worked example 1: C<sub>9</sub>H<sub>10</sub>O

**Data**
- **MS:** [M]<sup>•+</sup> at m/z 134; big peaks at 105 and 77.
- **IR:** strong band at ≈ 1685 cm<sup>−1</sup>; no broad O–H.
- **<sup>13</sup>C:** 7 signals: 200.8, 137.0, 132.9, 128.6, 128.0, 31.8, 8.3.
- **<sup>1</sup>H:** 7.96 (2H, d), 7.4–7.6 (3H, m), 3.00 (2H, q), 1.23 (3H, t).

**Solving it**
- Degree of unsaturation = (18 + 2 − 10) ÷ 2 = **5** → a **benzene ring** (4) + **one more** π bond.
- IR 1685 → a **C=O**, at the low end, so it is **conjugated** with the ring. <sup>13</sup>C 200.8 → a **ketone**.
- <sup>1</sup>H: **5 aromatic H** → a **monosubstituted** ring (C<sub>6</sub>H<sub>5</sub>–).
- **2H q + 3H t** → an **ethyl**. Its CH<sub>2</sub> at **3.0** sits next to the C=O.
- <sup>13</sup>C: 4 aromatic signals for 6 ring C, as expected for a C<sub>6</sub>H<sub>5</sub>– group (symmetry).
- MS check: 134 − 29 (•CH<sub>2</sub>CH<sub>3</sub>) = **105**, the acylium C<sub>6</sub>H<sub>5</sub>C≡O<sup>+</sup>; 105 − 28 (CO) = **77**, C<sub>6</sub>H<sub>5</sub><sup>+</sup>.
- Answer: **1-phenylpropan-1-one**, C<sub>6</sub>H<sub>5</sub>C(=O)CH<sub>2</sub>CH<sub>3</sub>.

```mol
alt: 1-Phenylpropan-1-one: a benzene ring bonded to a C=O, then CH2 and CH3. Ring H ortho to the carbonyl are a, the para H is b, the meta H are c, the CH2 is d and the CH3 is e. Spectrum: a at 7.96 ppm (2H, doublet), b and c together at 7.4 to 7.6 (3H, multiplet), d at 3.0 (2H, quartet), e at 1.23 (3H, triplet).
caption: The C=O deshields the ring H closest to it (a) the most.
origin 5.2 4.2
ring r 0 0 6 0
bond r1=r2
bond r3=r4
bond r5=r6
from k1 r1 30
from ko k1 90 "O"
bond k1=ko
from k2 k1 330
from k3 k2 30
text 0.72 1.3 "H_{a}" bold blue
text 0.72 -1.3 "H_{a}" bold blue
text -1.45 0 "H_{b}" bold orange
text -0.72 1.3 "H_{c}" bold green
text -0.72 -1.3 "H_{c}" bold green
text 2.732 -0.42 "H_{d}" bold red
text 3.95 0.5 "H_{e}" bold violet
origin 0 0
line 0 0 11 0
line 0.647 0 0.647 -0.12
line 1.941 0 1.941 -0.12
line 3.235 0 3.235 -0.12
line 4.529 0 4.529 -0.12
line 5.824 0 5.824 -0.12
line 7.118 0 7.118 -0.12
line 8.412 0 8.412 -0.12
line 9.706 0 9.706 -0.12
line 11.0 0 11.0 -0.12
text 0.647 -0.45 "8" num
text 1.941 -0.45 "7" num
text 3.235 -0.45 "6" num
text 4.529 -0.45 "5" num
text 5.824 -0.45 "4" num
text 7.118 -0.45 "3" num
text 8.412 -0.45 "2" num
text 9.706 -0.45 "1" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
line 0.649 0 0.649 0.9 blue
line 0.749 0 0.749 0.9 blue
text 0.399 1.2 "H_{a}" bold blue
text 0.399 1.62 "2H, d" num blue
line 1.114 0 1.114 0.42
line 1.174 0 1.174 0.63
line 1.234 0 1.234 1.05
line 1.294 0 1.294 0.84
line 1.354 0 1.354 1.26
line 1.414 0 1.414 0.63
line 1.474 0 1.474 0.42
text 1.644 1.56 "H_{b}, H_{c}" bold
text 1.644 1.98 "3H, m" num 
line 6.968 0 6.968 0.33 red
line 7.068 0 7.068 0.99 red
line 7.168 0 7.168 0.99 red
line 7.268 0 7.268 0.33 red
text 7.118 1.29 "H_{d}" bold red
text 7.118 1.71 "2H, q" num red
line 9.308 0 9.308 0.765 violet
line 9.408 0 9.408 1.53 violet
line 9.508 0 9.508 0.765 violet
text 9.408 1.83 "H_{e}" bold violet
text 9.408 2.25 "3H, t" num violet
```

## Worked example 2: C<sub>4</sub>H<sub>10</sub>O

**Data**
- **IR:** broad band at 3200–3500 cm<sup>−1</sup>; no C=O.
- **<sup>13</sup>C:** 3 signals: 69.6 (DEPT-135 down), 30.8 (in DEPT-90), 18.9 (DEPT-135 up, not in DEPT-90).
- **<sup>1</sup>H:** 3.4 (2H, d), ≈ 2 (1H, broad s, gone after D<sub>2</sub>O), 1.8 (1H, m), 0.9 (6H, d).

**Solving it**
- Degree of unsaturation = (8 + 2 − 10) ÷ 2 = **0** → no rings, no π bonds.
- Broad IR band + a 1H signal that vanishes with D<sub>2</sub>O → an **alcohol O–H**.
- DEPT: 69.6 = **CH<sub>2</sub>** (on O, so C–O range), 30.8 = **CH**, 18.9 = **CH<sub>3</sub>**.
- **4 C but only 3 signals** → two carbons are equivalent: the **6H doublet** = two CH<sub>3</sub> on one CH (**isopropyl**).
- The CH<sub>2</sub> at **3.4** is a **doublet** (1 neighbor, the CH) and is on the **O**.
- Answer: **2-methylpropan-1-ol**, (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>OH.

```mol
alt: 2-Methylpropan-1-ol with the proton shift on each carbon: 0.9 on both CH3 groups, 1.8 on the CH, 3.4 on the CH2 bonded to OH, and about 2 for the OH.
caption: Fewer carbon signals than carbons means symmetry.
origin 0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 30 "OH"
from bm b2 90
origin 0 0
text -0.4 0 "0.9" bold
text 1.366 1.5 "0.9" bold
text 0.366 0.8 "1.8" bold
text 1.732 -0.45 "3.4" bold
text 3.25 0.5 "(OH ≈ 2)" start
text 1.3 -1.25 "2-methylpropan-1-ol" num
```

## Common traps

- **Fewer signals than atoms** → look for **symmetry**.
- **OH/NH** signals move around and are broad. Use IR and the D<sub>2</sub>O test to confirm them.
- **C=O in IR but no H at 9–10** → not an aldehyde. Check the <sup>13</sup>C (ketone > 190, ester/acid/amide 160–185).
- Always **use up every atom** in the formula, and check that the **degree of unsaturation** matches your answer.

```quiz
- q: "An unknown C_{4}H_{8}O shows: IR strong band near 1715 cm^{−1}, nothing at 2700–2800 or 3100–3500; ^{13}C peak at 209 ppm. What is it?"
  choices:
    - text: butanal
      why: An aldehyde would show its C–H at 2700–2800 in IR and an H near 9–10 ppm in ^{1}H NMR.
    - text: butan-2-one
      ok: true
      why: Right. A C=O with no aldehyde C–H and a ^{13}C peak above 190 means a ketone.
    - text: but-3-en-2-ol
      why: An alcohol would show a broad O–H band at 3100–3500, and it has no C=O.
  steps:
    - "IR 1715 → C=O. No 2700–2800 → not an aldehyde. No broad 3100–3500 → no O–H."
    - "^{13}C 209 (above 190) → ketone."
    - "C_{4}H_{8}O ketone: **butan-2-one**."
- q: "An unknown shows M^{•+} at m/z 136 and 138 (1 : 1), and its ^{1}H spectrum is a single 9H singlet. What is it?"
  choices:
    - text: 1-bromobutane
      why: It has four different kinds of H, so it would give four signals, not one.
    - text: 2-bromobutane
      why: It has several kinds of H, including a CH split by its neighbors.
    - text: 2-bromo-2-methylpropane, (CH_{3})_{3}CBr
      ok: true
      why: "Right. 1 : 1 at M and M+2 means one Br (C_{4}H_{9}Br = 136), and three CH_{3}’s on a carbon with no H give one 9H singlet."
  steps:
    - "M / M+2 at 1 : 1 → one Br. 136 − 79 = 57 = C_{4}H_{9}."
    - "9H singlet → a *tert*-butyl group, –C(CH_{3})_{3}."
    - "Answer: **2-bromo-2-methylpropane**."
```
