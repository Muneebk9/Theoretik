---
unit: ch14
order: 4
slug: ir-spectroscopy
title: Infrared (IR) spectroscopy
summary: How IR spots functional groups, and the absorptions to memorize.
status: draft
updated: 2026-12-08
---

## What it shows

- [[IR spectroscopy]] is mainly used to tell **which functional groups** are in a molecule.
- The spectrum plots absorbance (or transmittance) against [[wavenumber]] in **cm<sup>−1</sup>**.
- A bond absorbs the IR frequency that matches its own **vibration**. That frequency depends on:
  - the **mass of the atoms** in the bond (lighter atoms, like H, vibrate faster: higher cm<sup>−1</sup>),
  - the **bond's polarity** (more polar = stronger absorption),
  - the **hybridization / bond order** (triple > double > single).

## Absorptions to memorize

| Group | Bond | Wavenumber (cm<sup>−1</sup>) | Notes |
|---|---|---|---|
| alkyne | C≡C | ≈ 2100 | a bit lower than a nitrile |
| terminal alkyne | C(sp)–H | ≈ 3300 | sharp; internal alkynes don't have it |
| nitrile | C≡N | ≈ 2250 | higher than an alkyne |
| alcohol | O–H | 3100–3500 | **broad** |
| carboxylic acid, amine, amide | O–H, N–H | also within 3100–3500 | |
| alkene | C=C | 1600–1660 | lower than a C=O |
| aldehyde, ketone, ester | C=O | 1680–1740 | strong |
| conjugated (α,β-unsaturated) C=O | C=O | 1680–1700 | the lower end |
| ester | C=O | 1730–1740 | the upper end |
| aldehyde | C(sp<sup>2</sup>)–H | 2700–2800 | the aldehyde's own H |
| aromatic ring | C=C | 1500–1600 | |
| aromatic ring | C(sp<sup>2</sup>)–H | 3000–3200 | |

## Quick pairs to tell apart

- **C≡N (≈ 2250) vs C≡C (≈ 2100):** nitrile is higher.
- **C=O (1680–1740) vs C=C (1600–1660):** carbonyl is higher (and much stronger).
- **Aldehyde vs ketone:** both have a C=O; only the aldehyde also shows C–H at 2700–2800.
- **Alcohol O–H:** a broad, rounded band, not a sharp spike.

```quiz
- q: An IR spectrum shows a sharp band at about 2250 cm^{−1} and nothing at 3300. Which group is present?
  choices:
    - text: a nitrile, C≡N
      ok: true
      why: Right. C≡N absorbs near 2250, a bit higher than C≡C.
    - text: a terminal alkyne
      why: A terminal alkyne also shows a sharp C–H band near 3300 and its C≡C near 2100.
    - text: a ketone
      why: A ketone’s C=O is a strong band at 1680–1740, far from 2250.
    - text: an alcohol
      why: An alcohol O–H is a broad band at 3100–3500.
  steps:
    - "Triple bonds absorb around 2100–2250 cm^{−1}."
    - "C≡N ≈ 2250 (higher), C≡C ≈ 2100; a terminal alkyne adds C–H ≈ 3300."
    - "So this is a **nitrile**."
- q: How can IR tell butanal from butan-2-one?
  choices:
    - text: Only butanal shows a C=O band.
      why: Both are carbonyl compounds, so both show a strong C=O near 1680–1740.
    - text: Butanal shows a C–H band at 2700–2800 cm^{−1}.
      ok: true
      why: Right. That is the aldehyde’s own C–H on the C=O carbon. Ketones don’t have it.
    - text: Butan-2-one shows a broad band at 3100–3500 cm^{−1}.
      why: A broad band there means O–H (or N–H). Neither compound has one.
  steps:
    - "Both have a C=O (1680–1740)."
    - "Only the aldehyde has an H on the C=O carbon: **C–H at 2700–2800**."
```
