---
unit: ch7
order: 3
slug: sn1-reactions
title: SN1 reactions
summary: Two steps through a carbocation, racemization, carbocation rearrangements, and the conditions that favor SN1.
status: draft
updated: 2026-12-08
---

## The mechanism

1. The leaving group leaves → **carbocation**. This is the slow, [[rate-determining step]].
2. The nucleophile attacks the carbocation. Fast.

- First order: rate = k[R–X].
- The nucleophile's concentration has **no effect** on the rate, because it isn't in the slow step.

**Watch it step by step.** 1-Bromo-1-methylcyclohexane in water:

```widget
mechanism sn1-ring
```

## Racemization

The carbocation is **sp<sup>2</sup> and flat**. The nucleophile can attack the top face or the bottom face equally often.

```mol
alt: A single enantiomer of 3-chloro-3-methylhexane loses chloride to give a flat carbocation. Water then adds from either face, giving two enantiomers of 3-methylhexan-3-ol: one with OH on a wedge and one with OH on a dash.
caption: One enantiomer in → both enantiomers out, 50 : 50.
at q 0 0
from q1 q 210
from q2 q1 150
from p1 q 330
from p2 p1 30
from p3 p2 330
from me q 120 0.9
from cl q 60 "Cl"
bond q:me
bond q>cl
color cl red
tint red q-cl
arrow 2.85 0 4.05 0
text 3.45 0.4 "−Cl^{−}" num red
origin 6.0 0
at k 0 0
from k1 k 210
from k2 k1 150
from j1 k 330
from j2 j1 30
from j3 j2 330
from km k 90
charge k + 30
text 0.2 -1.2 "flat (sp^{2}) carbocation" cap
origin 0 -3.6
at x 0 0
from x1 x 210
from x2 x1 150
from y1 x 330
from y2 y1 30
from y3 y2 330
from xm x 120 0.9
from xo x 60 "OH"
bond x:xm
bond x>xo
color xo blue
tint blue x-xo
text 0.4 -1.2 "OH from the front" cap
text 3.4 0 "+" bold
origin 5.6 -3.6
at w 0 0
from w1 w 210
from w2 w1 150
from v1 w 330
from v2 v1 30
from v3 v2 330
from wm w 120 0.9
from wo w 60 "OH"
bond w>wm
bond w:wo
color wo blue
tint blue w-wo
text 0.4 -1.2 "OH from the back" cap
```

- A stereocenter at the reacting carbon ends up **racemic** ([[racemization]]), a [[racemic mixture]].

## Carbocation rearrangements

A carbocation can **rearrange** to a more stable one before the nucleophile arrives:

- **1,2-hydride shift:** an H on the next carbon moves over with its bond electrons.
- **1,2-methyl shift:** a CH<sub>3</sub> on the next carbon moves over.
- **Ring expansion:** a ring bond shifts so a strained ring grows (e.g. 4 → 5).

```mol
alt: Top: a secondary carbocation next to a carbon bearing an H. The H moves with its electrons to the positive carbon, leaving a tertiary carbocation. Bottom: a secondary carbocation next to a carbon with two methyls. One methyl moves over, leaving a tertiary carbocation.
caption: The curved arrow starts at the bond that moves. Both shifts turn a 2° cation into a 3° one.
at a 0 0
from b a 30
from c b 330
from d c 30
from m c 270 0.8
from h c 90 0.8 "H"
color h green
tint green c-h
charge b + 90
curve @c-h @b -1.0 green
text 0.9 -1.3 "2°" cap
arrow 3.2 0 4.6 0
text 3.9 0.4 "1,2-H shift" num
origin 5.4 0
at a2 0 0
from b2 a2 30
from c2 b2 330
from d2 c2 30
from m2 c2 270 0.8
from h2 b2 90 0.8 "H"
color h2 green
tint green b2-h2
charge c2 + 90
text 0.9 -1.3 "3° (more stable)" cap
origin 0 -3.4
at e 0 0
from f e 30
from g f 330
from i g 30
from gm1 g 90 0.8
tint green g-gm1
from gm2 g 270 0.8
charge f + 90
curve @g-gm1 @f -1.0 green
text 0.9 -1.3 "2°" cap
arrow 3.2 0 4.6 0
text 3.9 0.4 "1,2-CH_{3} shift" num
origin 5.4 -3.4
at e2 0 0
from f2 e2 30
from g2 f2 330
from i2 g2 30
from fm f2 90 0.8
tint green f2-fm
from gm3 g2 270 0.8
charge g2 + 90
text 0.9 -1.3 "3° (more stable)" cap
```

- A rearrangement only happens if it makes a **more stable** carbocation (usually 2° → 3°).
- Watch for it whenever a 2° carbocation sits next to a 3° or 4° carbon.

**Watch it step by step.** 2-Bromo-3-methylbutane ionizes to a 2° cation, the H next door shifts over, and water adds to the new 3° cation:

```widget
mechanism sn1-rearrangement
```

## What makes S<sub>N</sub>1 faster

**1. A more substituted carbon.** It makes a more stable carbocation (hyperconjugation).

<div class="formula">CH<sub>3</sub>–X ⋘ 1° &lt; 2° &lt; 3° &nbsp;&nbsp;(fastest S<sub>N</sub>1 last)</div>

- Methyl and 1°: **never** S<sub>N</sub>1.
- 3°: S<sub>N</sub>1 **only**, never S<sub>N</sub>2.
- 2°: either; it depends on the solvent and nucleophile.
- sp<sup>2</sup> and sp carbons: neither.

**2. A better leaving group.** Same order as for S<sub>N</sub>2.

**3. A [[polar protic solvent|polar-protic-solvent]].** It has O–H or N–H bonds and hydrogen-bonds. It stabilizes the carbocation and the leaving group as they separate.

| H<sub>2</sub>O | MeOH | EtOH | AcOH | NH<sub>3</sub> |
|---|---|---|---|---|
| water | methanol | ethanol | acetic acid | ammonia |

**4. A weak nucleophile.** Usually neutral (H<sub>2</sub>O, ROH). Strong, charged nucleophiles push toward S<sub>N</sub>2 instead.

```quiz
- q: A single enantiomer of 3-chloro-3-methylhexane reacts with water by S_{N}1. What do you get?
  choices:
    - text: One enantiomer, with inversion
      why: Inversion is the S_{N}2 result. In S_{N}1 the nucleophile attacks a flat carbocation.
    - text: One enantiomer, with the same configuration
      why: The stereocenter is lost when the carbocation forms, so the starting configuration isn’t kept.
    - text: A racemic mixture of 3-methylhexan-3-ol
      ok: true
      why: Right. The carbocation is flat (sp^{2}), so water adds to either face equally.
  steps:
    - "Step 1: Cl^{−} leaves → 3° carbocation, sp^{2} and flat."
    - "Step 2: water attacks the top or bottom face equally often."
    - "Two enantiomers in equal amounts → **racemic** 3-methylhexan-3-ol (after losing H^{+})."
- q: 2-Bromo-3-methylbutane reacts in water by S_{N}1. What is the main product?
  choices:
    - text: 3-methylbutan-2-ol
      why: That’s what you’d get without a rearrangement. The 2° carbocation sits next to a 3° carbon, so it shifts first.
    - text: 2-methylbutan-2-ol
      ok: true
      why: Right. A 1,2-hydride shift turns the 2° carbocation into a 3° one, and water adds there.
    - text: 2-methylbutan-1-ol
      why: That would need a 1° carbocation. Carbocations only shift to become **more** stable.
  steps:
    - "Br^{−} leaves → a 2° carbocation on C2."
    - "C3 is next door and carries an H (it’s a 3° carbon). The H moves over with its electrons: **1,2-hydride shift** → 3° carbocation."
    - "Water attacks the 3° carbon, then loses H^{+} → **2-methylbutan-2-ol**."
```
