---
unit: ch15
order: 6
slug: carbon-13-nmr
title: Carbon-13 NMR and DEPT
summary: Carbon shift ranges, broadband decoupling, why carbon peaks are not integrated, and using DEPT-90 and DEPT-135 to tell C, CH, CH2 and CH3 apart.
status: draft
updated: 2026-12-08
---

## The basics

- <sup>13</sup>C NMR shows the **carbon skeleton**: **one signal per kind of carbon**. Equivalent carbons (by symmetry) share a signal, as in <sup>1</sup>H NMR.
- Only **≈ 1.1%** of carbon is <sup>13</sup>C, so the signal is **weak** and many scans are added together.
- The shift range is **0–220 ppm**, much wider than <sup>1</sup>H, so signals **rarely overlap**.
- TMS is again **0 ppm**.

## Broadband decoupling

- In a **[[broadband decoupling|broadband-decoupling]]** (proton-decoupled) spectrum, the H are irradiated so they **do not split** the carbon signals.
- Result: **every carbon signal is a single line**.
- <sup>13</sup>C–<sup>13</sup>C splitting is not seen either: two <sup>13</sup>C atoms are almost never next to each other.
- **Peak heights are not reliable**, so carbon spectra are **not integrated**. Carbons with **no H** (C=O, quaternary C) are usually **small**.

## Carbon shift ranges

```mol
alt: A chart of carbon-13 shift ranges on a 220 to 0 ppm axis: aldehyde and ketone C=O 190 to 220; acid, ester and amide C=O 160 to 185; C=C and aromatic C 100 to 150; nitrile C≡N 110 to 125; alkyne C≡C 65 to 90; C–O 50 to 90; C–N 30 to 65; alkyl sp3 C 0 to 50.
caption: The same trend as protons: electronegative neighbors and π bonds push carbons left.
line 0 0 11 0
line 0.0 0 0.0 -0.12
line 1.0 0 1.0 -0.12
line 2.0 0 2.0 -0.12
line 3.0 0 3.0 -0.12
line 4.0 0 4.0 -0.12
line 5.0 0 5.0 -0.12
line 6.0 0 6.0 -0.12
line 7.0 0 7.0 -0.12
line 8.0 0 8.0 -0.12
line 9.0 0 9.0 -0.12
line 10.0 0 10.0 -0.12
line 11.0 0 11.0 -0.12
text 1.0 -0.45 "200" num
text 3.0 -0.45 "160" num
text 5.0 -0.45 "120" num
text 7.0 -0.45 "80" num
text 9.0 -0.45 "40" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
poly 0.0 4.23 1.5 4.23 1.5 4.57 0.0 4.57 outline
text 1.65 4.4 "C=O: aldehyde, ketone" start
poly 1.75 3.68 3.0 3.68 3.0 4.02 1.75 4.02 outline
text 3.15 3.85 "C=O: acid, ester, amide" start
poly 3.5 3.13 6.0 3.13 6.0 3.47 3.5 3.47 outline
text 6.15 3.3 "C=C, aromatic C" start
poly 4.75 2.58 5.5 2.58 5.5 2.92 4.75 2.92 outline
text 5.65 2.75 "C≡N" start
poly 6.5 2.03 7.75 2.03 7.75 2.37 6.5 2.37 outline
text 7.9 2.2 "C≡C" start
poly 6.5 1.48 8.5 1.48 8.5 1.82 6.5 1.82 outline
text 8.65 1.65 "C–O" start
poly 7.75 0.93 9.5 0.93 9.5 1.27 7.75 1.27 outline
text 9.65 1.1 "C–N" start
poly 8.5 0.38 11.0 0.38 11.0 0.72 8.5 0.72 outline
text 8.35 0.55 "alkyl C (sp^{3})" end
```

| Type of C | Shift (ppm) |
|---|---|
| alkyl C (sp<sup>3</sup>) | 0–50 |
| C–N | 30–65 |
| C–O | 50–90 |
| C≡C | 65–90 |
| C=C, aromatic C | 100–150 |
| C≡N | 110–125 |
| C=O of acids, esters, amides | 160–185 |
| C=O of aldehydes, ketones | 190–220 |

- A peak **above 190** = an **aldehyde or ketone**. A peak at **160–185** = an **acid derivative**.

## DEPT: how many H on each carbon

**[[DEPT]]** spectra show which carbons are CH<sub>3</sub>, CH<sub>2</sub>, CH or C (no H). Compare them with the broadband spectrum:

| Spectrum | CH<sub>3</sub> | CH<sub>2</sub> | CH | C (no H) |
|---|---|---|---|---|
| **broadband** | ✓ | ✓ | ✓ | ✓ |
| **DEPT-90** | — | — | **up** | — |
| **DEPT-135** | **up** | **down** | **up** | — |

- In **DEPT-90** only CH shows.
- In **DEPT-135**, a **down** peak = CH<sub>2</sub>. An **up** peak that is **not** in DEPT-90 = CH<sub>3</sub>.
- A carbon in the broadband spectrum but **missing from both DEPTs** = a **C with no H** (C=O, quaternary C).

In this figure the letters label **carbons** (C<sub>a</sub>, C<sub>b</sub>...), and each carbon's peak has the same color.

```mol
alt: Ethyl 2-methylpropanoate with carbons labeled: a, the C=O; b, the O–CH2; c, the CH; d, the ethyl CH3; e, the two equivalent CH3 groups on the CH. Three spectra on a 200 to 0 ppm axis. Broadband: a at 177, b at 60, c at 34, e at 19, d at 14. DEPT-90: only c. DEPT-135: c, e and d point up, b points down, a is missing.
caption: 6 carbons, 5 signals (the two Ce carbons are equivalent). Ca vanishes in both DEPTs, so it has no H.
origin 3.2 10.4
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30 "O"
from p5 p4 330
from p6 p5 30
from pm p2 90
from po p3 270 "O"
bond p3=po
origin 0 0
text 2.8 10.4 "C_{e}" bold violet
text 4.45 11.9 "C_{e}" bold violet
text 3.69 11.12 "C_{c}" bold green
text 4.932 10.82 "C_{a}" bold blue
text 6.664 9.98 "C_{b}" bold orange
text 7.9 10.9 "C_{d}" bold red
line 0 6.2 11 6.2
line 0.0 6.2 0.0 6.08
line 1.1 6.2 1.1 6.08
line 2.2 6.2 2.2 6.08
line 3.3 6.2 3.3 6.08
line 4.4 6.2 4.4 6.08
line 5.5 6.2 5.5 6.08
line 6.6 6.2 6.6 6.08
line 7.7 6.2 7.7 6.08
line 8.8 6.2 8.8 6.08
line 9.9 6.2 9.9 6.08
line 11.0 6.2 11.0 6.08
text 0 7.9 "broadband decoupled: every C" start
line 1.265 6.2 1.265 6.725 blue
text 1.265 7.025 "C_{a}" bold blue
line 7.7 6.2 7.7 7.4 orange
text 7.7 7.7 "C_{b}" bold orange
line 9.13 6.2 9.13 7.4 green
text 9.13 7.7 "C_{c}" bold green
line 9.955 6.2 9.955 7.7 violet
text 9.955 8.0 "C_{e}" bold violet
line 10.23 6.2 10.23 7.025 red
text 10.23 7.325 "C_{d}" bold red
line 0 3.6 11 3.6
line 0.0 3.6 0.0 3.48
line 1.1 3.6 1.1 3.48
line 2.2 3.6 2.2 3.48
line 3.3 3.6 3.3 3.48
line 4.4 3.6 4.4 3.48
line 5.5 3.6 5.5 3.48
line 6.6 3.6 6.6 3.48
line 7.7 3.6 7.7 3.48
line 8.8 3.6 8.8 3.48
line 9.9 3.6 9.9 3.48
line 11.0 3.6 11.0 3.48
text 0 5.3 "DEPT-90: CH only" start
line 9.13 3.6 9.13 4.8 green
text 9.13 5.1 "C_{c}" bold green
line 0 1.3 11 1.3
line 0.0 1.3 0.0 1.18
line 1.1 1.3 1.1 1.18
line 2.2 1.3 2.2 1.18
line 3.3 1.3 3.3 1.18
line 4.4 1.3 4.4 1.18
line 5.5 1.3 5.5 1.18
line 6.6 1.3 6.6 1.18
line 7.7 1.3 7.7 1.18
line 8.8 1.3 8.8 1.18
line 9.9 1.3 9.9 1.18
line 11.0 1.3 11.0 1.18
text 0.0 0.85 "200" num
text 2.2 0.85 "160" num
text 4.4 0.85 "120" num
text 6.6 0.85 "80" num
text 8.8 0.85 "40" num
text 11.0 0.85 "0" num
text 5.5 0.35 "δ (ppm)" num
text 0 3.0 "DEPT-135: CH, CH_{3} up · CH_{2} down" start
line 7.7 1.3 7.7 0.1 orange
text 7.7 -0.25 "C_{b}" bold orange
line 9.13 1.3 9.13 2.5 green
text 9.13 2.8 "C_{c}" bold green
line 9.955 1.3 9.955 2.8 violet
text 9.955 3.1 "C_{e}" bold violet
line 10.23 1.3 10.23 2.125 red
text 10.23 2.425 "C_{d}" bold red
```

```quiz
- q: A ^{13}C spectrum has a peak at 208 ppm. What kind of carbon is it?
  choices:
    - text: the C=O of an ester
      why: Ester (and acid, amide) C=O carbons sit at 160–185.
    - text: an aromatic carbon
      why: Aromatic and alkene carbons sit at 100–150.
    - text: the C=O of a ketone or aldehyde
      ok: true
      why: Right. Above 190 ppm is the ketone and aldehyde range.
  steps:
    - "C=O of acids, esters, amides: 160–185. **C=O of aldehydes, ketones: 190–220**."
    - "208 → ketone or aldehyde."
- q: A carbon peak points down in the DEPT-135 spectrum. What is it?
  choices:
    - text: CH_{3}
      why: CH_{3} points up in DEPT-135 (and is missing from DEPT-90).
    - text: CH_{2}
      ok: true
      why: Right. In DEPT-135 only CH_{2} carbons point down.
    - text: CH
      why: CH points up in DEPT-135 and is the only kind that shows in DEPT-90.
    - text: a carbon with no H
      why: Carbons with no H don’t show up in either DEPT spectrum.
  steps:
    - "DEPT-135: CH_{3} up, **CH_{2} down**, CH up, C missing."
```
