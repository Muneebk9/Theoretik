---
unit: ch7
order: 5
slug: e1-and-zaitsev
title: E1 reactions and Zaitsev vs Hofmann
summary: Two-step elimination through a carbocation, what favors E1, and predicting the major alkene with the Zaitsev rule.
status: draft
updated: 2026-12-08
---

## The mechanism

1. The leaving group leaves → carbocation (slow, rate-determining).
2. A base removes an H from a neighboring carbon → C=C (fast).

- First order: rate = k[R–LG].
- The base's concentration has **no effect** on the rate.

**Watch it step by step.** The same 3° bromide in water, with heat:

```widget
mechanism e1
```

## What favors E1

- **A better leaving group:** faster.
- **Heat:** favors E1 over the competing S<sub>N</sub>1.
- **A weak base**, usually neutral: H<sub>2</sub>O, ROH, NH<sub>3</sub>. (Strong bases favor E2.)
- **A more substituted carbon:** the carbocation is more stable.

<div class="formula">CH<sub>3</sub>–X ⋘ 1° &lt; 2° &lt; 3° &nbsp;&nbsp;(fastest E1 last)</div>

- **Polar protic solvents** (H<sub>2</sub>O, MeOH, EtOH, AcOH, NH<sub>3</sub>) favor E1.
- **Rearrangements can happen**, just like S<sub>N</sub>1. The carbocation shifts first, then loses the β-H.

## Zaitsev vs Hofmann

When there is more than one kind of β-H, more than one alkene can form.

- **[[Zaitsev rule]]:** the major product of E1 or E2 is usually the **most substituted (most stable) alkene**, the Zaitsev product.
- **Hofmann product:** the **less substituted** alkene.
- The **bulkier the base**, the more Hofmann product forms. A big base can't reach the crowded inner H, so it takes an easy outer H.

```mol
alt: 2-Bromo-2,3-dimethylbutane eliminates to give two alkenes: 2,3-dimethylbut-2-ene, with four carbons on the double bond (Zaitsev), and 2,3-dimethylbut-1-ene, with the double bond at the end of the chain (Hofmann).
caption: Zaitsev product (left, tetrasubstituted) vs Hofmann product (right, disubstituted).
at a 0 0
from b a 30
from c b 330
from d c 30
from bm b 90 0.8
from br b 270 0.9 "Br"
color br red
tint red b-br
from cm c 270 0.8
arrow 3.0 0 4.4 0
text 3.7 0.4 "base, heat" num
origin 5.2 0
at a2 0 0
from b2 a2 30
from c2 b2 330
from d2 c2 30
from bm2 b2 90 0.8
from cm2 c2 270 0.8
bond b2=c2
tint violet b2-c2
text 1.3 -1.6 "Zaitsev" cap
origin 10.0 0
at a3 0 0
from b3 a3 30
from c3 b3 330
from d3 c3 30
from bm3 b3 90 0.8
from cm3 c3 270 0.8
bond a3=b3
tint violet a3-b3
text 1.3 -1.6 "Hofmann" cap
text -1.0 0 "+" bold
origin 0 0
```

| Base | Major product |
|---|---|
| small: EtO<sup>−</sup>, HO<sup>−</sup>, MeO<sup>−</sup> | Zaitsev |
| bulky: <i>t</i>-BuO<sup>−</sup>, LDA | Hofmann |

```quiz
- q: 2-Bromo-2-methylbutane is heated with NaOEt in ethanol. What is the major alkene?
  choices:
    - text: 2-methylbut-2-ene
      ok: true
      why: Right. Ethoxide is a small base, so it gives the Zaitsev product, the more substituted (trisubstituted) alkene.
    - text: 2-methylbut-1-ene
      why: That’s the less substituted, Hofmann product. It becomes the major product with a bulky base, not ethoxide.
    - text: 3-methylbut-1-ene
      why: That would need the H and the double bond on carbons that aren’t next to the C–Br carbon. Eliminations only use a β-H.
  steps:
    - "The C–Br carbon is C2. Its β-carbons: C1 (a CH_{3}), the branch CH_{3}, and C3 (a CH_{2})."
    - "Removing an H from C3 gives a C=C with three carbons on it (2-methylbut-2-ene). Removing one from a CH_{3} gives only two (2-methylbut-1-ene)."
    - "A small base like EtO^{−} gives the **Zaitsev** (more substituted) product: **2-methylbut-2-ene**."
- q: The same bromide is heated with potassium *tert*-butoxide instead. What is the major alkene now?
  choices:
    - text: 2-methylbut-2-ene
      why: That’s the Zaitsev product, but its H is on the crowded inner CH_{2}. A bulky base reaches it poorly.
    - text: 2-methylbut-1-ene
      ok: true
      why: Right. Bulky *t*-BuO^{−} takes an easy outer CH_{3} hydrogen, giving the Hofmann product.
  steps:
    - "*t*-BuO^{−} is bulky."
    - "Bulky bases can’t reach the crowded inner H, so they take an outer one."
    - "That gives the less substituted **Hofmann** product: **2-methylbut-1-ene**."
```
