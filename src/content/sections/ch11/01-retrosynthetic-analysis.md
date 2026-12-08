---
unit: ch11
order: 1
slug: retrosynthetic-analysis
title: Retrosynthetic analysis
summary: Working backwards from the target, the three questions to ask, and the three arrows not to mix up.
status: draft
updated: 2026-12-08
---

## Working backwards

**[[Retrosynthesis]]:** start at the **target** (the compound you want) and ask, step by step, "what could this have been made from?" Keep going until you reach starting materials you're allowed to use. Then run the steps forward.

**Three questions to ask** when comparing the starting material and the target:

1. Has the **carbon skeleton** changed (rings opened or formed, branches moved)?
2. Has the **number of carbons** changed? More carbons → a C–C bond-forming step. Fewer → a cleavage step.
3. Have the **functional groups** changed, in identity or in position?

## Three arrows, three meanings

| Arrow | Meaning |
|---|---|
| ⟹ (open, double-lined) | **retrosynthesis**: "can be made from" |
| ⇌ (two half-arrows) | **equilibrium** |
| ↔ (double-headed) | **resonance** (one molecule, two drawings) |

## Worked example

**Target:** hexan-3-one, from starting materials with 4 carbons or fewer.

```mol
alt: Retrosynthesis of hexan-3-one. Hexan-3-one is traced back with an open retrosynthesis arrow to hex-3-yne, which is traced back to but-1-yne plus bromoethane.
caption: Read the open arrows as "can be made from".
origin 0 0
at t1 0 0
from t2 t1 30
from t3 t2 330
from to t3 270 0.9 "O"
bond t3=to
from t4 t3 30
from t5 t4 330
from t6 t5 30
origin 0 0
text 2.2 -1.7 "target" cap
at rr1a 4.8 0.07
at rr1b 6.08 0.07
at rr1c 4.8 -0.07
at rr1d 6.08 -0.07
at rr1e 5.88 0.28
at rr1f 6.2 0
at rr1g 5.88 -0.28
bond rr1a~rr1b
bond rr1c~rr1d
bond rr1e~rr1f
bond rr1f~rr1g
origin 6.8 -0.3
at h1 0 0
from h2 h1 30
from h3 h2 0
from h4 h3 0
bond h3#h4
from h5 h4 0
from h6 h5 330
origin 0 0
text 8.9 -1.4 "hex-3-yne" cap
at rr2a 4.8 -2.93
at rr2b 6.08 -2.93
at rr2c 4.8 -3.07
at rr2d 6.08 -3.07
at rr2e 5.88 -2.7199999999999998
at rr2f 6.2 -3.0
at rr2g 5.88 -3.2800000000000002
bond rr2a~rr2b
bond rr2c~rr2d
bond rr2e~rr2f
bond rr2f~rr2g
origin 6.8 -3.3
at b1 0 0
from b2 b1 30
from b3 b2 0
from b4 b3 0
bond b3#b4
origin 0 0
text 10.0 -3.25 "+" bold
origin 10.6 -3.3
at e1 0 0
from e2 e1 30
from eb e2 330 "Br"
origin 0 0
text 9.3 -4.4 "but-1-yne + bromoethane" cap
```

**Thinking backwards:**

- 6 carbons from 4 + 2 → a C–C bond must form. Acetylide alkylation (Ch 9) does that.
- A ketone can come from hydrating an alkyne (Ch 9). Hex-3-yne is symmetric, so hydration gives only one ketone.

**Forward synthesis:**

1. But-1-yne + NaNH<sub>2</sub> → acetylide.
2. + CH<sub>3</sub>CH<sub>2</sub>Br (S<sub>N</sub>2 on a 1° halide) → hex-3-yne.
3. H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O, HgSO<sub>4</sub> → hexan-3-one.

**Remember:** there is usually **more than one correct route**. Any retrosynthesis breaks down into a sequence of one-step reactions you already know.
