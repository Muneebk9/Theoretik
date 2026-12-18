---
unit: ch5
order: 4
slug: optical-activity
title: Optical activity and enantiomeric excess
summary: How chiral compounds rotate plane-polarized light, specific rotation, racemic mixtures and enantiomeric excess.
status: draft
updated: 2026-12-08
---

## Rotating polarized light

Chiral compounds rotate [[plane-polarized light]]. They are **[[optically active]]**, and the rotation is measured with a polarimeter.

| Type | Rotates light | Sign |
|---|---|---|
| **[[Dextrorotatory]]** | clockwise | (+) or *d* |
| **[[Levorotatory]]** | counter-clockwise | (−) or *l* |

- Two enantiomers rotate light by the **same amount** in **opposite directions** (+13.5° vs. −13.5°).
- **No rotation:** [[achiral]] compounds (including [[meso compounds|meso compound]]) and **[[racemic mixtures|racemic mixture]]** (50% *R* + 50% *S*, written ±), where the two enantiomers cancel out.

## Specific rotation

<div class="formula">[α] = α ÷ (c × l)</div>

| Symbol | Meaning | Units |
|---|---|---|
| α | observed rotation | degrees |
| c | concentration | g/mL |
| l | length of the sample tube | dm (1 dm = 10 cm) |

[[Specific rotation]] is a constant for each compound, like a melting point.

> **R/S and (+)/(−) are unrelated.** R/S comes from the drawing. (+)/(−) can only be measured. An *R* compound can rotate either way.

## Enantiomeric excess (ee)

<div class="formula">ee = % major enantiomer − % minor enantiomer</div>

- 99% *S* + 1% *R* → ee = **98%**
- Racemic → ee = **0%**. Single pure enantiomer → ee = **100%**.

From a polarimeter reading:

<div class="formula">ee = |observed [α]| ÷ |[α] of the pure enantiomer| × 100%</div>

**Try it.** Pure *S* has [α] = +50°. A sample reads +40°. What is the ee, and what percent of the sample is *S*?

<details class="reveal">
<summary>Show the answer</summary>

1. ee = 40 ÷ 50 × 100% = **80%**, in favor of *S* (same sign as pure *S*).
2. The other 20% is racemic: 10% *S* + 10% *R*.
3. Sample = **90% *S*, 10% *R***.

</details>

```quiz
- q: A sample is 80% *R* and 20% *S*. What is its enantiomeric excess?
  choices:
    - text: 80%
      why: That’s just the share of *R*. Some of it is cancelled out by the *S*.
    - text: 60%
      ok: true
      why: Right. ee = 80% − 20% = 60%.
    - text: 40%
      why: Check the subtraction. ee = % major − % minor = 80 − 20.
  steps:
    - "ee = % major enantiomer − % minor enantiomer."
    - "The 20% *S* cancels the rotation of 20% of the *R*."
    - "80% − 20% = **60%** ee."
- q: (*R*)-X has a specific rotation of −40°. What is the specific rotation of (*S*)-X?
  choices:
    - text: −40°
      why: Enantiomers rotate light by the same amount but in **opposite** directions.
    - text: +40°
      ok: true
      why: Right. Same size, opposite sign.
    - text: You can’t tell without measuring it
      why: You can’t predict the sign of (*R*)-X from its drawing, but once it’s measured, its enantiomer must be the exact opposite.
  steps:
    - "Enantiomers have the same physical properties except the direction they rotate light."
    - "So (*S*)-X rotates by the same 40°, the other way: **+40°**."
    - "Note: *R* didn’t tell us the sign. −40° had to be measured."
```
