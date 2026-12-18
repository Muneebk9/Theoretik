---
unit: ch23
order: 2
slug: polar-bonds-and-protecting-groups
title: Polar C–M bonds and protecting groups
summary: Why organometallic carbons act like carbanions, the metal electronegativity scale, and why acidic groups must be protected before using a Grignard.
status: draft
updated: 2026-12-08
---

## The C–M bond is polarized

- Metals are less [[electronegative|electronegativity]] than carbon → **C is δ−, M is δ+**.
- The **less electronegative** the metal, the **more polar** the C–M bond, and the more the carbon acts like a **carbanion** (strong nucleophile, strong base).

| Element | Li | Mg | Zn | Mo | Cu | B | Ru ≈ Pd ≈ Pt | C |
|---|---|---|---|---|---|---|---|---|
| Electronegativity | 1.0 | 1.2 | 1.6 | 1.8 | 1.9 | 2.0 | 2.2 | 2.5 |

```mol
alt: An electronegativity scale running from lithium at 1.0, magnesium 1.2, zinc 1.6, molybdenum 1.8, copper 1.9, boron 2.0, ruthenium, palladium and platinum about 2.2, up to carbon at 2.5. Moving left, toward lithium, the C–M bond gets more polar. Beside it, a C–M bond with partial negative charge on carbon and partial positive on the metal.
caption: Li and Mg give the most carbanion-like carbons.
text 0.0 0 "Li" bold
text 0.0 -0.6 "1.0" num
text 1.8 0 "Mg" bold
text 1.8 -0.6 "1.2" num
text 5.4 0 "Zn" bold
text 5.4 -0.6 "1.6" num
text 7.2 0 "Mo" bold
text 7.2 -0.6 "1.8" num
text 8.1 0 "Cu" bold
text 8.1 -0.6 "1.9" num
text 9.0 0 "B" bold
text 9.0 -0.6 "2.0" num
text 10.8 0 "Ru ≈ Pd ≈ Pt" bold
text 10.8 -0.6 "2.2" num
text 13.5 0 "C" bold
text 13.5 -0.6 "2.5" num
arrow 0 -1.3 13.5 -1.3
text 6.75 -1.9 "more electronegative (closer to carbon)" cap
arrow 13.5 -2.6 0 -2.6
text 6.75 -3.2 "more polar C–M bond: carbon is more carbanion-like" cap
at cm 15.6 0 "C"
from mm cm 0 1.1 "M"
text 15.4 0.7 "δ−" num
text 16.9 0.7 "δ+" num
text 16.15 -0.8 "C–M bond" cap
```

## Protecting groups

- Grignard and organolithium reagents are **strong nucleophiles** but also **strong bases**.
- Any acidic **O–H** (or N–H) in the molecule gets **deprotonated first**. That destroys the reagent (R–MgX → R–H) before it can add.
- Fix: put a **[[protecting group]]** on the O–H first, e.g. a **TMS ether** (–OTMS). Then the reagent reacts only with the C=O.

```mol
alt: Top: 4-hydroxybutan-2-one with phenylmagnesium bromide. The Grignard just removes the O–H proton, giving an alkoxide and benzene, so nothing adds to the ketone. Bottom: the same molecule with its OH protected as an OTMS group. Phenylmagnesium bromide then acid adds phenyl to the ketone carbon, giving a tertiary alcohol that still carries the OTMS.
caption: Protect the O–H, then the Grignard does its real job.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from a3 a2 330
from a4 a3 30
from ah a4 330 "OH"
mark ah
origin 0 0
text 2.0 -1.2 "4-hydroxybutan-2-one" cap
arrow 4.6 0.3 6.6 0.3
text 5.6 0.7 "PhMgBr" num
origin 7.4 0
at b1 0 0
from b2 b1 30
from bo b2 90 "O"
bond b2=bo
from b3 b2 330
from b4 b3 30
from bh b4 330 "O"
charge bh - 45
mark bh
origin 0 0
text 12.8 0 "+  Ph–H" bold
text 9.4 -1.2 "O–H is deprotonated: the Grignard is used up as a base" num
origin 0 -3.4
at c1 0 0
from c2 c1 30
from co c2 90 "O"
bond c2=co
from c3 c2 330
from c4 c3 30
from ct c4 330 "OTMS"
color ct
origin 0 0
text 2.0 -4.6 "OH protected as a TMS ether" cap
arrow 4.6 -3.1 6.6 -3.1
text 5.6 -2.7 "1. PhMgBr" num
text 5.6 -3.5500000000000003 "2. H_{3}O^{+}" num
origin 7.4 -3.4
at d1 0 0
from d2 d1 30
from do d2 90 "OH"
from dp d2 270 "Ph"
from d3 d2 330
from d4 d3 30
from dt d4 330 "OTMS"
color dt dp
origin 0 0
text 9.4 -4.9 "Ph adds to the C=O as planned" cap
```

```quiz
- q: Which carbon–metal bond is the most polar?
  choices:
    - text: C–Cu
      why: Cu (1.9) is fairly close to carbon (2.5), so the bond is not very polar.
    - text: C–B
      why: B (2.0) is close to carbon, so C–B is only slightly polar.
    - text: C–Li
      ok: true
      why: Right. Li has the lowest electronegativity here (1.0), so the carbon is the most δ− and the most carbanion-like.
    - text: C–Mg
      why: Mg (1.2) is low, but Li is lower still.
  steps:
    - "Bigger electronegativity gap → more polar C–M bond."
    - "Li 1.0 < Mg 1.2 < Cu 1.9 < B 2.0 (C = 2.5)."
    - "Most polar: **C–Li**."
- q: Why must the OH of 4-bromobutan-1-ol be protected (for example as an OTMS ether) before making a Grignard?
  choices:
    - text: The Grignard would pull the H off the OH, turning R–MgBr into R–H.
      ok: true
      why: Right. Grignards are strong bases, and an O–H is acidic enough to destroy them before they can add to anything.
    - text: Mg would add to the C–O bond instead of the C–Br bond.
      why: Mg inserts into C–X bonds. The real issue is the acidic O–H proton.
    - text: The OH would be oxidized by the Grignard.
      why: Grignards aren’t oxidants. They are strong bases and nucleophiles.
  steps:
    - "R–MgX is a strong base as well as a nucleophile."
    - "Any O–H or N–H is deprotonated first → R–H, reagent lost."
    - "Protect the OH (TMS), react, then deprotect."
```
