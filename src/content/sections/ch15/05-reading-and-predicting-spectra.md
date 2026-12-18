---
unit: ch15
order: 5
slug: reading-and-predicting-spectra
title: Reading and predicting a spectrum
summary: A step-by-step method for solving a structure from a proton spectrum, two worked examples, and predicting a spectrum from a structure.
status: draft
updated: 2026-12-08
---

## Step by step

1. **Formula → [[degree of unsaturation]]**: (2C + 2 + N − H − X) ÷ 2 = rings + π bonds.
   - 4 or more often means a **benzene ring**.
2. **Count the signals** → number of kinds of H.
3. **Integration** → H per signal. Scale the ratio to the formula's H count.
4. **Chemical shift** → what each group sits next to (O, C=O, ring...).
5. **Splitting** → neighbors. Build fragments (ethyl, isopropyl, CH<sub>3</sub> singlet...).
6. **Join the fragments**, using up every atom in the formula. Check that **every signal fits**.

- In the drawings, each kind of H has its own letter and color, and **its peak in the spectrum has the same color**.

## Worked example 1: C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>

Signals: 4.12 (2H, q), 2.04 (3H, s), 1.26 (3H, t)

- Degree of unsaturation = (8 + 2 − 8) ÷ 2 = **1** → one C=O or one C=C (or a ring).
- **2H q + 3H t** → an **ethyl** group. The CH<sub>2</sub> at **4.1** is on an **O**.
- **3H s at 2.0** → a CH<sub>3</sub> with no neighbors, next to a **C=O**.
- Left over: C, O, O → an **ester**, CH<sub>3</sub>–C(=O)–O–CH<sub>2</sub>CH<sub>3</sub>.
- Answer: **ethyl acetate**.

```mol
alt: Ethyl acetate with its three kinds of H labeled: b, the CH3 on the carbonyl; a, the O–CH2; c, the CH3 of the ethyl. Below, its spectrum: a at 4.12 ppm (2H, quartet), b at 2.04 ppm (3H, singlet), c at 1.26 ppm (3H, triplet).
caption: The CH2 on the ester O is the furthest left.
origin 3.6 3.6
at e1 0 0
from e2 e1 30
from e3 e2 330 "O"
from e4 e3 30
from e5 e4 330
from eo e2 90 "O"
bond e2=eo
origin 0 0
text 3.2 3.6 "H_{b}" bold orange
text 6.198 4.55 "H_{a}" bold blue
text 7.46 3.6 "H_{c}" bold green
line 0 0 11 0
line 0.0 0 0.0 -0.12
line 2.2 0 2.2 -0.12
line 4.4 0 4.4 -0.12
line 6.6 0 6.6 -0.12
line 8.8 0 8.8 -0.12
line 11.0 0 11.0 -0.12
text 0.0 -0.45 "5" num
text 2.2 -0.45 "4" num
text 4.4 -0.45 "3" num
text 6.6 -0.45 "2" num
text 8.8 -0.45 "1" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
line 1.741 0 1.741 0.33 blue
line 1.871 0 1.871 0.99 blue
line 2.001 0 2.001 0.99 blue
line 2.131 0 2.131 0.33 blue
text 1.936 1.29 "H_{a}" bold blue
text 1.936 1.71 "2H, q" num blue
line 6.512 0 6.512 1.8 orange
text 6.512 2.1 "H_{b}" bold orange
text 6.512 2.52 "3H, s" num orange
line 8.098 0 8.098 0.675 green
line 8.228 0 8.228 1.35 green
line 8.358 0 8.358 0.675 green
text 8.228 1.65 "H_{c}" bold green
text 8.228 2.07 "3H, t" num green
```

## Worked example 2: C<sub>3</sub>H<sub>7</sub>Br

Signals: 4.3 (1H, septet), 1.7 (6H, d)

- Degree of unsaturation = (6 + 2 − 7 − 1) ÷ 2 = **0**.
- **6H d + 1H septet** → an **isopropyl** group.
- The CH at **4.3** is far left → it carries the **Br**.
- Answer: **2-bromopropane**, (CH<sub>3</sub>)<sub>2</sub>CHBr. (1-Bromopropane would give 3 signals.)

```mol
alt: 2-Bromopropane: the CH bonded to Br is labeled a and both CH3 groups are labeled b. Spectrum: a at 4.3 ppm (1H, septet), b at 1.7 ppm (6H, doublet).
caption: Isopropyl: a 1H septet and a 6H doublet.
origin 4.6 3.4
at g1 0 0
from g2 g1 30
from g3 g2 330
from gb g2 90 "Br"
origin 0 0
text 4.2 3.4 "H_{b}" bold orange
text 6.73 3.4 "H_{b}" bold orange
text 5.85 4.12 "H_{a}" bold blue
line 0 0 11 0
line 0.0 0 0.0 -0.12
line 2.2 0 2.2 -0.12
line 4.4 0 4.4 -0.12
line 6.6 0 6.6 -0.12
line 8.8 0 8.8 -0.12
line 11.0 0 11.0 -0.12
text 0.0 -0.45 "5" num
text 2.2 -0.45 "4" num
text 4.4 -0.45 "3" num
text 6.6 -0.45 "2" num
text 8.8 -0.45 "1" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
line 1.15 0 1.15 0.038 blue
line 1.28 0 1.28 0.227 blue
line 1.41 0 1.41 0.567 blue
line 1.54 0 1.54 0.756 blue
line 1.67 0 1.67 0.567 blue
line 1.8 0 1.8 0.227 blue
line 1.93 0 1.93 0.038 blue
text 1.54 1.056 "H_{a}" bold blue
text 1.54 1.476 "1H, septet" num blue
line 7.195 0 7.195 1.8 orange
line 7.325 0 7.325 1.8 orange
text 7.26 2.1 "H_{b}" bold orange
text 7.26 2.52 "6H, d" num orange
```

## Predicting a spectrum from a structure

For each kind of H, write down: **δ** (from the shift table), **integration** (count the H), and **splitting** (count the neighbors, n + 1).

**Butan-2-one, CH<sub>3</sub>C(=O)CH<sub>2</sub>CH<sub>3</sub>**

| H | Integration | Splitting | Shift (ppm) |
|---|---|---|---|
| a, CH<sub>3</sub> on C=O | 3H | singlet (0 neighbors) | ≈ 2.1 |
| b, CH<sub>2</sub> on C=O | 2H | quartet (3 neighbors) | ≈ 2.4 |
| c, end CH<sub>3</sub> | 3H | triplet (2 neighbors) | ≈ 1.1 |

```mol
alt: Butan-2-one with its H labeled: a, the CH3 on the carbonyl; b, the CH2; c, the end CH3. The predicted spectrum: b at 2.44 ppm (2H, quartet), a at 2.14 ppm (3H, singlet), c at 1.06 ppm (3H, triplet).
caption: Both groups next to the C=O land near 2 to 2.5 ppm.
origin 4.2 3.6
at k1 0 0
from k2 k1 30
from k3 k2 330
from k4 k3 30
from ko k2 90 "O"
bond k2=ko
origin 0 0
text 3.8 3.6 "H_{a}" bold blue
text 5.932 3.18 "H_{b}" bold orange
text 7.15 4.1 "H_{c}" bold green
line 0 0 11 0
line 0.0 0 0.0 -0.12
line 2.2 0 2.2 -0.12
line 4.4 0 4.4 -0.12
line 6.6 0 6.6 -0.12
line 8.8 0 8.8 -0.12
line 11.0 0 11.0 -0.12
text 0.0 -0.45 "5" num
text 2.2 -0.45 "4" num
text 4.4 -0.45 "3" num
text 6.6 -0.45 "2" num
text 8.8 -0.45 "1" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
line 5.437 0 5.437 0.33 orange
line 5.567 0 5.567 0.99 orange
line 5.697 0 5.697 0.99 orange
line 5.827 0 5.827 0.33 orange
text 5.182 1.29 "H_{b}" bold orange
text 5.182 1.71 "2H, q" num orange
line 6.292 0 6.292 1.8 blue
text 6.642 2.1 "H_{a}" bold blue
text 6.642 2.52 "3H, s" num blue
line 8.538 0 8.538 0.675 green
line 8.668 0 8.668 1.35 green
line 8.798 0 8.798 0.675 green
text 8.668 1.65 "H_{c}" bold green
text 8.668 2.07 "3H, t" num green
```

```quiz
- q: What is the degree of unsaturation of C_{8}H_{10}?
  choices:
    - text: "3"
      why: Check the formula again. (2C + 2 − H) ÷ 2 = (16 + 2 − 10) ÷ 2.
    - text: "4"
      ok: true
      why: Right. (16 + 2 − 10) ÷ 2 = 4. That often means a benzene ring, as in ethylbenzene or the xylenes.
    - text: "5"
      why: Check the formula again. (2C + 2 − H) ÷ 2 = (16 + 2 − 10) ÷ 2.
  steps:
    - "Degree of unsaturation = (2C + 2 + N − H − X) ÷ 2."
    - "(2·8 + 2 − 10) ÷ 2 = **4** → likely a benzene ring."
- q: "C_{4}H_{10}O shows only two ^{1}H signals: 3.4 (4H, q) and 1.2 (6H, t). What is it?"
  choices:
    - text: butan-1-ol
      why: It would show 5 signals, including an OH and a CH_{2} at about 3.6 that is a triplet, not a quartet.
    - text: diethyl ether, CH_{3}CH_{2}OCH_{2}CH_{3}
      ok: true
      why: Right. Two identical ethyl groups on an O. The CH_{2}’s (4H, q) are next to O, at about 3.4.
    - text: 2-methylpropan-2-ol
      why: It would give a 9H singlet (three CH_{3}’s on a C with no H) plus an OH.
  steps:
    - "Degree of unsaturation 0. 4H q + 6H t = **two equivalent ethyl groups**."
    - "The CH_{2} at 3.4 is on an O (H–C–O range)."
    - "Two ethyls on one O: **diethyl ether**."
```
