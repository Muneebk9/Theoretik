---
unit: ch24
order: 1
slug: monosaccharides
title: Monosaccharides, Fischer projections, D and L
summary: Aldoses vs ketoses, drawing sugars as Fischer projections, and how to tell a D-sugar from an L-sugar.
status: draft
updated: 2026-12-08
---

## Aldoses and ketoses

- **[[Monosaccharide]]s** are simple sugars with **3 to 7 carbons**, a C=O and OH groups on the other carbons.
- **[[Aldose]]:** an **aldehyde** at **C1** (the end carbon).
- **[[Ketose]]:** a **ketone** at **C2**.
- Number the chain from the end **closest to the C=O** (C1 at the top of the Fischer projection).

```mol
alt: Two Fischer projections. D-ribose: CHO at the top as C1, then three carbons each with OH on the right and H on the left, then CH2OH at the bottom. D-fructose: CH2OH at the top, C2 as a C=O, then C3 with OH on the left, C4 and C5 with OH on the right, and CH2OH at the bottom.
caption: Aldose: C=O at C1. Ketose: C=O at C2.
at at 0 0 "CHO"
from a1 at 270 0.9
from a1l a1 180 0.8 "H"
from a1r a1 0 0.8 "OH"
from a2 a1 270 0.9
from a2l a2 180 0.8 "H"
from a2r a2 0 0.8 "OH"
from a3 a2 270 0.9
from a3l a3 180 0.8 "H"
from a3r a3 0 0.8 "OH"
from ab a3 270 0.9 "CH2OH"
color at
text 0 -4.4 "D-ribose (aldose)" cap
text 0 -4.9 "C=O at C1" num
at kt 4.0 0 "CH2OH"
from k1 kt 270 0.9
from k1r k1 0 0.8 "O"
bond k1=k1r
from k2 k1 270 0.9
from k2l k2 180 0.8 "HO"
from k2r k2 0 0.8 "H"
from k3 k2 270 0.9
from k3l k3 180 0.8 "H"
from k3r k3 0 0.8 "OH"
from k4 k3 270 0.9
from k4l k4 180 0.8 "H"
from k4r k4 0 0.8 "OH"
from kb k4 270 0.9 "CH2OH"
color k1r
text 4.0 -5.3 "D-fructose (ketose)" cap
text 4.0 -5.8 "C=O at C2" num
```

## Fischer projections (review)

- Each cross is a carbon. **Horizontal** bonds come **toward you** (wedges). **Vertical** bonds go **away** (dashes).
- To turn a bond-line drawing into a Fischer projection, use the **summit and valley rules** from [Ch 5](/learn/oc1/ch5/fischer-projections/):
  1. **Left** end of the chain → **bottom**. **Right** end → **top**.
  2. **Summits:** wedge → **right**, dash → **left**.
  3. **Valleys:** wedge → **left**, dash → **right**.

## D and L sugars

- Find the stereocenter **farthest from the C=O** (the one just above the bottom CH<sub>2</sub>OH).
- **OH on the right → D-sugar.** **OH on the left → L-sugar.**
- D and L versions of the same sugar are **enantiomers**: every stereocenter flips.

```mol
alt: Four Fischer projections. D-glyceraldehyde has its single OH on the right; L-glyceraldehyde has it on the left. D-xylose has OH right, left, right going down, so the lowest stereocenter has OH on the right. L-xylose is its mirror image: left, right, left, with the lowest OH on the left. The deciding OH is highlighted in each.
caption: Only the lowest stereocenter decides D or L.
at at 0 0 "CHO"
from a1 at 270 0.9
from a1l a1 180 0.8 "H"
from a1r a1 0 0.8 "OH"
from ab a1 270 0.9 "CH2OH"
color a1r
text 0 -2.6 "D-glyceraldehyde" cap
at bt 3.6 0 "CHO"
from b1 bt 270 0.9
from b1l b1 180 0.8 "HO"
from b1r b1 0 0.8 "H"
from bb b1 270 0.9 "CH2OH"
color b1l
text 3.6 -2.6 "L-glyceraldehyde" cap
at ct 7.6 0 "CHO"
from c1 ct 270 0.9
from c1l c1 180 0.8 "H"
from c1r c1 0 0.8 "OH"
from c2 c1 270 0.9
from c2l c2 180 0.8 "HO"
from c2r c2 0 0.8 "H"
from c3 c2 270 0.9
from c3l c3 180 0.8 "H"
from c3r c3 0 0.8 "OH"
from cb c3 270 0.9 "CH2OH"
color c3r
text 7.6 -4.4 "D-xylose" cap
at dt 10.8 0 "CHO"
from d1 dt 270 0.9
from d1l d1 180 0.8 "HO"
from d1r d1 0 0.8 "H"
from d2 d1 270 0.9
from d2l d2 180 0.8 "H"
from d2r d2 0 0.8 "OH"
from d3 d2 270 0.9
from d3l d3 180 0.8 "HO"
from d3r d3 0 0.8 "H"
from db d3 270 0.9 "CH2OH"
color d3l
text 10.8 -4.4 "L-xylose" cap
```

```quiz
- q: In a sugar’s Fischer projection, the OH on the stereocenter farthest from the C=O points left. What kind of sugar is it?
  choices:
    - text: a D-sugar
      why: D-sugars have that OH on the right.
    - text: an L-sugar
      ok: true
      why: Right. The bottom stereocenter decides it. OH on the left means L.
    - text: a ketose
      why: Aldose vs ketose depends on where the C=O is, not on the bottom OH.
  steps:
    - "Look at the stereocenter just above the bottom CH_{2}OH."
    - "OH right → D. **OH left → L**."
- q: A six-carbon sugar has its C=O as a ketone at C2. What is it called?
  choices:
    - text: an aldohexose
      why: An aldose has an aldehyde at C1, not a ketone at C2.
    - text: a ketopentose
      why: Pentose means five carbons. This sugar has six.
    - text: a ketohexose
      ok: true
      why: Right. Ketone at C2 → ketose; six carbons → hexose. Fructose is an example.
  steps:
    - "Ketone at C2 → **keto**se. Six carbons → **hex**ose."
    - "Answer: **ketohexose**."
```
