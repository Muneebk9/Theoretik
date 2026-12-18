---
unit: ch15
order: 1
slug: nmr-basics
title: How NMR works
summary: Nuclear spin in a magnetic field, shielding, the ppm scale, TMS, and the four things a proton spectrum tells you.
status: draft
updated: 2026-12-08
---

## The idea

- [[NMR spectroscopy]] (nuclear magnetic resonance) maps the **carbon–hydrogen framework** of a molecule.
- It works on nuclei that have **spin**, mainly <sup>1</sup>H (proton NMR) and <sup>13</sup>C (carbon NMR).
- A spinning nucleus acts like a **tiny magnet**.
  - With no field, its two spin states (α and β) have the same energy.
  - In a strong magnetic field **B<sub>0</sub>**, it lines up **with** the field (α, lower energy) or **against** it (β, higher energy).
- A **radio wave** with exactly the energy gap ΔE flips α → β. That absorption is the **resonance** the spectrometer records.

```mol
alt: An energy diagram. With no magnetic field the two spin states have one energy. In a field B0 they split: alpha, aligned with the field, is lower; beta, against the field, is higher. An arrow labeled delta E shows a radio wave flipping alpha to beta.
caption: A field splits the spin states; a radio wave of the right energy flips them.
line 0 0 1.6 0
text 0.6 -0.55 "no field: one energy" num
line 1.6 0 3.4 0.8 dash
line 1.6 0 3.4 -0.8 dash
line 3.4 0.8 5.4 0.8
line 3.4 -0.8 5.4 -0.8
arrow 4.4 -0.7 4.4 0.7
text 4.25 0 "ΔE" end
text 5.6 0.8 "β: against B_{0} (higher energy)" start
text 5.6 -0.8 "α: with B_{0} (lower energy)" start
text 4.4 -1.5 "in a magnetic field B_{0}" num
text 5.6 0 "radio wave of energy ΔE flips α → β" start
```

## Shielding

- The **electrons** around an H circulate and make a small field that **opposes B<sub>0</sub>**. The H feels a little less field: it is **[[shielded]]**.
- **More electron density** around the H → more shielded → signal to the **right** ([[upfield]], lower δ).
- **Less electron density** (pulled away by O, N, halogens, C=O...) → **[[deshielded]]** → signal to the **left** ([[downfield]], higher δ).
- Different H environments are shielded by different amounts, so they absorb at **different frequencies**. That is what separates the signals.

## The δ (ppm) scale

- Signal positions are given as the **[[chemical shift]], δ**, in **parts per million (ppm)**.
- δ = (signal frequency − TMS frequency, in Hz) ÷ (spectrometer frequency, in MHz).
  - Dividing by the spectrometer frequency makes δ the **same on every instrument** (300 MHz, 400 MHz...).
- **[[TMS]]** (tetramethylsilane) is the reference, set at **δ = 0**.
  - Si is less electronegative than C, so its 12 equivalent H are very **shielded**. Almost every other H appears to its left.
- Most <sup>1</sup>H signals fall between **0 and 12 ppm**. The scale runs **right to left** (0 on the right).
- Samples are dissolved in **CDCl<sub>3</sub>** (deuterated chloroform), which has no <sup>1</sup>H to get in the way.

```mol
alt: A ppm axis from 10 on the left to 0 on the right, with a TMS peak at 0. An arrow pointing left is labeled downfield, deshielded, higher delta; an arrow pointing right is labeled upfield, shielded, lower delta.
caption: Left = deshielded (downfield); right = shielded (upfield).
line 0 0 11 0
line 0.0 0 0.0 -0.12
line 1.1 0 1.1 -0.12
line 2.2 0 2.2 -0.12
line 3.3 0 3.3 -0.12
line 4.4 0 4.4 -0.12
line 5.5 0 5.5 -0.12
line 6.6 0 6.6 -0.12
line 7.7 0 7.7 -0.12
line 8.8 0 8.8 -0.12
line 9.9 0 9.9 -0.12
line 11.0 0 11.0 -0.12
text 0.0 -0.45 "10" num
text 1.1 -0.45 "9" num
text 2.2 -0.45 "8" num
text 3.3 -0.45 "7" num
text 4.4 -0.45 "6" num
text 5.5 -0.45 "5" num
text 6.6 -0.45 "4" num
text 7.7 -0.45 "3" num
text 8.8 -0.45 "2" num
text 9.9 -0.45 "1" num
text 11.0 -0.45 "0" num
text 5.5 -0.95 "δ (ppm)" num
line 11.0 0 11.0 1.17
text 11.0 1.47 "TMS" bold
arrow 4.6 -1.45 0.2 -1.45
text 2.4 -1.95 "downfield · deshielded · higher δ" num
arrow 6.4 -1.45 10.8 -1.45
text 8.6 -1.95 "upfield · shielded · lower δ" num
text 2.4 1.1 "less electron density on H" num
text 8.0 1.1 "more electron density on H" num
```

```mol
alt: Tetramethylsilane: a silicon atom bonded to four methyl groups.
caption: TMS: one sharp signal, defined as 0 ppm.
origin 0 0
at si 0 0 "Si"
from m1 si 90 "CH3"
from m2 si 0 "CH3"
from m3 si 180 "H3C"
from m4 si 270 "CH3"
origin 0 0
text 0 -1.8 "tetramethylsilane (TMS): 12 equivalent H, δ = 0" num
```

## What a proton spectrum tells you

| Feature | Tells you |
|---|---|
| **Number of signals** | how many **kinds** of H (section 2) |
| **Chemical shift (δ)** | the **environment** of each kind of H (section 3) |
| **Integration** | **how many** H give each signal (section 4) |
| **Splitting (multiplicity)** | how many H are on the **neighboring** carbons (section 4) |

```quiz
- q: A proton signal appears far to the left of the spectrum (high δ). What does that say about the H?
  choices:
    - text: It is heavily shielded.
      why: Shielded H appear to the right (upfield), near TMS at 0.
    - text: It is deshielded.
      ok: true
      why: Right. Less electron density around the H (pulled away by O, N, halogens, C=O…) moves its signal left (downfield).
    - text: It has many neighboring H.
      why: Neighbors change the splitting (number of lines), not where the signal sits.
  steps:
    - "More electron density → shielded → right (low δ)."
    - "Less electron density → **deshielded** → left (high δ)."
- q: Why is chemical shift reported in ppm (δ) instead of in Hz?
  choices:
    - text: So the same H has the same δ on a 300 MHz or a 400 MHz instrument.
      ok: true
      why: Right. δ divides the frequency difference by the spectrometer frequency, so it doesn’t depend on the magnet.
    - text: Because ppm makes TMS appear at the left end.
      why: TMS is set at δ = 0, at the right end of the spectrum.
    - text: Because ppm shows how many H give each signal.
      why: That is integration, the area under each signal.
  steps:
    - "δ = (signal − TMS, in Hz) ÷ (spectrometer frequency, in MHz)."
    - "Dividing by the instrument frequency makes δ **the same on every instrument**."
```
