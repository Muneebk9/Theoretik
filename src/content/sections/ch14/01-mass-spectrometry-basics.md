---
unit: ch14
order: 1
slug: mass-spectrometry-basics
title: Mass spectrometry basics
summary: What a mass spectrum measures, EI vs ESI, the molecular ion and the base peak.
status: draft
updated: 2026-12-08
---

## What it measures

- [[Mass spectrometry]] (MS) tells you a compound's **molecular weight**.
- The molecule is turned into ions, and each ion is detected by its **mass-to-charge ratio, m/z**. Most ions have a charge of 1, so m/z is just the ion's mass.

## Two ways to make the ions

| | [[Electron ionization]] (EI) | [[Electrospray ionization]] (ESI) |
|---|---|---|
| Paired with | gas chromatography (**GC-MS**) | liquid chromatography (**LC-MS**) |
| Energy | **high** | **mild** |
| What forms | a **radical cation**, [M]<sup>•+</sup> (the [[molecular ion]]) | the molecule gets protonated or deprotonated after vaporizing: **[M+H]<sup>+</sup>** or **[M−H]<sup>−</sup>** |
| Fragments? | yes, [M]<sup>•+</sup> usually **breaks into smaller ions** | few |
| Ions seen | **positive only** | **positive and negative** |

## Reading an EI spectrum

- The x-axis is m/z; the y-axis is **relative abundance**. Each peak's height is proportional to how many ions of that m/z reached the detector.
- The tallest peak is set to **100%** and is called the [[base peak]]. It is often a fragment, not the molecular ion.
- If the molecular ion [M]<sup>•+</sup> shows up, it is the peak with the **highest m/z** (ignoring the small isotope peaks next to it).
- Only **positive** ions are detected. A neutral piece that breaks off (a radical or a small molecule like H<sub>2</sub>O) is invisible; you see it only as the **mass lost** from M.

```quiz
- q: In an EI mass spectrum, what is the base peak?
  choices:
    - text: the peak at the highest m/z
      why: That is where the molecular ion shows up, if it shows up at all. It is often small.
    - text: always the molecular ion
      why: The molecular ion often breaks apart, so the tallest peak is usually a fragment.
    - text: the tallest peak, set to 100%
      ok: true
      why: Right. Every other peak’s height is given relative to it. It is often a stable fragment.
  steps:
    - "y-axis = relative abundance; the tallest peak is set to 100%."
    - "That peak is the **base peak**. It is often a fragment, not [M]^{•+}."
- q: A molecule M is analyzed by ESI in positive mode. Which ion do you mainly see?
  choices:
    - text: "[M]^{•+}, the radical cation"
      why: The radical cation comes from high-energy EI. ESI is mild and adds or removes a proton instead.
    - text: "[M+H]^{+}"
      ok: true
      why: Right. ESI protonates the molecule gently, so you mostly see [M+H]^{+} with few fragments.
    - text: mostly small fragments
      why: Heavy fragmentation is typical of EI. ESI is mild, so few fragments form.
  steps:
    - "EI: high energy → [M]^{•+} + many fragments, positive ions only."
    - "ESI: mild → **[M+H]^{+}** (or [M−H]^{−}), few fragments."
```
