---
unit: ch9
order: 3
slug: reducing-alkynes
title: "Reducing alkynes: alkane, cis or trans alkene"
summary: Full hydrogenation, Lindlar's catalyst for Z alkenes, and dissolving-metal reduction for E alkenes.
status: draft
updated: 2026-12-08
---

## Three choices

```mol
alt: Pent-2-yne with three sets of reagents. Hydrogen with palladium on carbon gives pentane. Hydrogen with Lindlar's catalyst gives (Z)-pent-2-ene, the cis alkene. Sodium in liquid ammonia gives (E)-pent-2-ene, the trans alkene.
caption: Pick the reagent for the product you want: alkane, cis alkene or trans alkene.
origin 0 0
at s1 0 0
from s2 s1 0
from s3 s2 0
bond s2#s3
from s4 s3 0
from s5 s4 30
origin 0 0
arrow 4.6 0.6 6.6 2.6
text 5.2 2.0 "H_{2}, Pd/C" num end
arrow 4.6 0 6.6 0
text 5.6 0.4 "H_{2}" num
text 5.6 -0.45 "Lindlar" num
arrow 4.6 -0.6 6.6 -2.6
text 5.3 -2.2 "Na, NH_{3}(l)" num end
origin 7.4 2.4
at u1 0 0
from u2 u1 30
from u3 u2 330
from u4 u3 30
from u5 u4 330
origin 0 0
text 12.0 2.6 "pentane: all the way" cap start
origin 7.9 -0.2
at z2 0 0
from z3 z2 0
bond z2=z3
from z1 z2 120 0.9
from z4 z3 60 0.9
from z5 z4 0 0.9
origin 0 0
text 12.0 0.1 "(Z)-pent-2-ene: cis only" cap start
origin 7.4 -2.6
at w1 0 0
from w2 w1 30
from w3 w2 330
bond w2=w3
from w4 w3 30
from w5 w4 330
origin 0 0
text 12.0 -2.4 "(E)-pent-2-ene: trans only" cap start
```

| Reagents | Product | Notes |
|---|---|---|
| H<sub>2</sub>, Pd/C (or Pt, Ni, Rh, Ru) | **alkane** | complete reduction; can't stop at the alkene |
| H<sub>2</sub>, [[Lindlar's catalyst\|lindlar-catalyst]] | ***Z* (cis) alkene only** | the catalyst is "poisoned" so it stops at the alkene |
| Na or Li, NH<sub>3</sub>(l) | ***E* (trans) alkene only** | [[dissolving metal reduction]] |

## Lindlar's catalyst

- Pd on CaCO<sub>3</sub> + Pb(OAc)<sub>2</sub> + quinoline.
- The lead and quinoline partly deactivate the palladium, so it reduces C≡C but not the C=C that forms.
- Both H's add to the same face (syn) → **cis**.

## Dissolving metal reduction

- The metal (Na or Li) gives the alkyne **electrons**, one at a time.
- This makes a **vinyl carbanion**; liquid ammonia supplies the **protons**.
- The intermediate settles into the less crowded trans shape before the second H is added → **trans**.

**Watch it step by step.** Electron, proton, electron, proton: each sodium gives one electron (fishhook arrows), and ammonia gives each proton.

```widget
mechanism dissolving-metal
```
