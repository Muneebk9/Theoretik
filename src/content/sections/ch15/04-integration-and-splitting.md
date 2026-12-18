---
unit: ch15
order: 4
slug: integration-and-splitting
title: Integration and splitting
summary: Counting H from integration, the n + 1 rule, coupling constants, common patterns, and when splitting is not seen.
status: draft
updated: 2026-12-08
---

## Integration: how many H

- The **area** under a signal is proportional to the **number of H** making it. This is its **[[integration]]**.
- The spectrometer draws a step for each signal; measure the **step heights** and compare.
- Integration gives a **ratio**, not exact numbers. Divide by the smallest, then scale to the molecular formula.
  - Example: steps 1.5 : 1 → 3 : 2 → could be 3H : 2H or 6H : 4H. The formula decides.

```mol
alt: tert-Butyl methyl ether with the three CH3 groups on the central carbon labeled a and the O–CH3 labeled b. Its spectrum: a singlet at 3.2 ppm (b, 3H) and a singlet at 1.2 ppm (a, 9H). The integration trace above rises one unit at 3.2 and three units at 1.2.
caption: Step heights 1 : 3 = 3H : 9H.
origin 4.6 6.6
at tc 0 0
from t1 tc 90
from t2 tc 180
from t3 tc 270
from to tc 0 "O"
from tm to 330
origin 0 0
text 4.6 8.0 "H_{a}" bold blue
text 3.2 6.6 "H_{a}" bold blue
text 4.6 5.2 "H_{a}" bold blue
text 6.85 6.1 "H_{b}" bold orange
line 0 0 10 0
line 0.0 0 0.0 -0.12
line 2.5 0 2.5 -0.12
line 5.0 0 5.0 -0.12
line 7.5 0 7.5 -0.12
line 10.0 0 10.0 -0.12
text 0.0 -0.45 "4" num
text 2.5 -0.45 "3" num
text 5.0 -0.45 "2" num
text 7.5 -0.45 "1" num
text 10.0 -0.45 "0" num
text 5.0 -0.95 "δ (ppm)" num
line 2.0 0 2.0 0.6 orange
text 2.0 0.9 "H_{b}" bold orange
text 2.0 1.32 "3H, s" num orange
line 7.0 0 7.0 1.8 blue
text 7.0 2.1 "H_{a}" bold blue
text 7.0 2.52 "9H, s" num blue
line 0.2 2.9 1.75 2.9
line 1.75 2.9 2.25 3.29
line 2.25 3.29 6.75 3.29
line 6.75 3.29 7.25 4.46
line 7.25 4.46 9.8 4.46
text 1.65 3.095 "step 1" end
text 6.65 3.875 "step 3" end
```

## Splitting: how many neighbors

- An H "feels" the spins of H on the **neighboring carbons** (3 bonds away). Their spins add a little to or take a little from the field, so the signal **splits** into several lines. This is **[[multiplicity]]**.
- **[[n + 1 rule|n-plus-1-rule]]**: an H with **n equivalent neighboring H** is split into **n + 1 lines**.
- The line heights follow **Pascal's triangle**.

```mol
alt: Stick drawings of six splitting patterns. Singlet, one line, 0 neighbors. Doublet, two equal lines, 1 neighbor. Triplet, 1:2:1, 2 neighbors. Quartet, 1:3:3:1, 3 neighbors. Quintet, 1:4:6:4:1, 4 neighbors. Septet, 1:6:15:20:15:6:1, 6 neighbors.
caption: n neighbors → n + 1 lines.
line 0.55 0 1.25 0
line 0.9 0 0.9 1.6
text 0.9 -0.45 "singlet (s)" bold
text 0.9 -0.9 "1" num
text 0.9 -1.35 "0 neighbors" num
line 3.11 0 4.09 0
line 3.46 0 3.46 1.6
line 3.74 0 3.74 1.6
text 3.6 -0.45 "doublet (d)" bold
text 3.6 -0.9 "1:1" num
text 3.6 -1.35 "1 neighbor" num
line 5.67 0 6.93 0
line 6.02 0 6.02 0.8
line 6.3 0 6.3 1.6
line 6.58 0 6.58 0.8
text 6.3 -0.45 "triplet (t)" bold
text 6.3 -0.9 "1:2:1" num
text 6.3 -1.35 "2 neighbors" num
line 0.13 -3.9 1.67 -3.9
line 0.48 -3.9 0.48 -3.367
line 0.76 -3.9 0.76 -2.3
line 1.04 -3.9 1.04 -2.3
line 1.32 -3.9 1.32 -3.367
text 0.9 -4.35 "quartet (q)" bold
text 0.9 -4.8 "1:3:3:1" num
text 0.9 -5.25 "3 neighbors" num
line 2.69 -3.9 4.51 -3.9
line 3.04 -3.9 3.04 -3.633
line 3.32 -3.9 3.32 -2.833
line 3.6 -3.9 3.6 -2.3
line 3.88 -3.9 3.88 -2.833
line 4.16 -3.9 4.16 -3.633
text 3.6 -4.35 "quintet" bold
text 3.6 -4.8 "1:4:6:4:1" num
text 3.6 -5.25 "4 neighbors" num
line 5.41 -3.9 7.79 -3.9
line 5.76 -3.9 5.76 -3.82
line 6.04 -3.9 6.04 -3.42
line 6.32 -3.9 6.32 -2.7
line 6.6 -3.9 6.6 -2.3
line 6.88 -3.9 6.88 -2.7
line 7.16 -3.9 7.16 -3.42
line 7.44 -3.9 7.44 -3.82
text 6.6 -4.35 "septet" bold
text 6.6 -4.8 "1:6:15:20:15:6:1" num
text 6.6 -5.25 "6 neighbors" num
```

## Rules for splitting

- **Equivalent H do not split each other.** The 6 H of ethane give one singlet.
- **O–H and N–H** are usually **singlets** and usually **do not split** their neighbors (fast exchange).
- The gap between the lines is the **[[coupling constant]], J**, in **Hz**.
  - Two signals that split each other have the **same J**. Matching J tells you which groups are neighbors.
  - Typical J values:

| H–H relationship | Typical J |
|---|---|
| H–C–C–H in a freely rotating chain | ≈ 7 Hz |
| alkene H, **trans** | 12–18 Hz |
| alkene H, **cis** | 6–12 Hz |
| two H on the **same** alkene C (geminal) | 0–3 Hz |
| aromatic H, ortho | 7–8 Hz |

- If an H has **two different kinds** of neighbors with **different J**, the splitting multiplies: a **doublet of doublets** (dd), and so on. This is common for alkene H.
- In chains, the different J values are often close, so the n + 1 rule still works if you **add up all the neighbors**. Overlapping lines are reported as a **multiplet (m)**.

## Patterns to recognize

| Signals | Fragment |
|---|---|
| **3H triplet** + **2H quartet** | **ethyl**, –CH<sub>2</sub>CH<sub>3</sub> |
| **6H doublet** + **1H septet** | **isopropyl**, –CH(CH<sub>3</sub>)<sub>2</sub> |
| **9H singlet** | **tert-butyl**, –C(CH<sub>3</sub>)<sub>3</sub> |
| **3H singlet** | CH<sub>3</sub> on an atom with no H (O, C=O, a ring C...) |
| **2H + 2H doublets near 7** | **para**-disubstituted benzene ring |
| **5H near 7.2–7.4** | monosubstituted benzene ring, C<sub>6</sub>H<sub>5</sub>– |

```quiz
- q: In 1-chloropropane, ClCH_{2}CH_{2}CH_{3}, what is the splitting of the middle CH_{2}?
  choices:
    - text: triplet
      why: A triplet means 2 neighbors. The middle CH_{2} has neighbors on both sides.
    - text: quartet
      why: That counts only the CH_{3}. Add the 2 H of the CH_{2}Cl on the other side.
    - text: sextet
      ok: true
      why: Right. It has 2 + 3 = 5 neighboring H, so n + 1 = 6 lines.
    - text: septet
      why: A septet needs 6 neighbors. There are 5 here.
  steps:
    - "Neighbors of the middle CH_{2}: the CH_{2}Cl (2 H) and the CH_{3} (3 H)."
    - "In a chain the J values are close, so add them: n = 5."
    - "n + 1 = 6 → **sextet** (often reported as a multiplet)."
- q: Two alkene H split each other into doublets with J = 16 Hz. How are they arranged?
  choices:
    - text: cis to each other
      why: Cis alkene H couple more weakly, about 6–12 Hz.
    - text: trans to each other
      ok: true
      why: Right. Trans alkene H couple strongly, about 12–18 Hz.
    - text: on the same carbon
      why: Two H on the same alkene carbon couple only 0–3 Hz.
  steps:
    - "Alkene J values: trans 12–18 Hz, cis 6–12 Hz, geminal 0–3 Hz."
    - "16 Hz → **trans**."
```
