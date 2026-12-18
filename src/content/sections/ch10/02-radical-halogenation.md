---
unit: ch10
order: 2
slug: radical-halogenation
title: Radical halogenation
summary: Chlorination vs bromination of alkanes, why bromine is selective, allylic and benzylic bromination with NBS, and radical HBr addition.
status: draft
updated: 2026-12-08
---

## Halogenating alkanes (X<sub>2</sub>, hν)

Light (hν) splits X<sub>2</sub> into two X• radicals (**homolytic cleavage**, Ch 6). A chain reaction then swaps an H for an X.

1. **[[Initiation|radical-chain-reaction]]:** X<sub>2</sub> → 2 X•
2. **Propagation:** X• takes an H from the alkane (making R•); then R• takes an X from X<sub>2</sub>, making R–X and a new X•.
3. **Termination:** two radicals meet and pair up, ending the chain.

```mol
alt: Top: 2-methylpropane with chlorine and light gives a mixture of 1-chloro-2-methylpropane and 2-chloro-2-methylpropane. Bottom: with bromine and light it gives almost only 2-bromo-2-methylpropane, the tertiary bromide.
caption: Chlorine reacts with almost any C–H. Bromine picks the C–H that gives the most stable radical.
origin 0 0
at i 0 0
from i1 i 90 0.9
from i2 i 210 0.9
from i3 i 330 0.9
origin 0 0
arrow 1.6 0 3.4 0
text 2.5 0.4 "Cl_{2}" num
text 2.5 -0.45 "hν" num
origin 4.6 0
at j 0 0
from j1 j 90 0.9
from j2 j 210 0.9
from j3 j 330 0.9
from jc j1 30 0.9 "Cl"
origin 0 0
text 6.0 0 "+" bold
origin 7.4 0
at k 0 0
from k1 k 90 0.9
from k2 k 210 0.9
from k3 k 330 0.9
from kc k 270 0.9 "Cl"
origin 0 0
text 6.0 -1.8 "mixture: Cl goes almost anywhere" cap
origin 0 -3.6
at m 0 0
from m1 m 90 0.9
from m2 m 210 0.9
from m3 m 330 0.9
origin 0 0
arrow 1.6 -3.6 3.4 -3.6
text 2.5 -3.2 "Br_{2}" num
text 2.5 -4.05 "hν" num
origin 4.6 -3.6
at n 0 0
from n1 n 90 0.9
from n2 n 210 0.9
from n3 n 330 0.9
from nb n 270 0.9 "Br"
origin 0 0
text 4.6 -5.4 "almost only the 3° bromide" cap
```

**Why the difference?** The first propagation step (X• takes an H) is the **rate-determining step**.

| | Chlorination | Bromination |
|---|---|---|
| H-abstraction step | **exothermic** | **endothermic** |
| Transition state (Hammond) | early, looks like the reactants | late, looks like the radical |
| Selectivity | **not regioselective**: a mixture | **selective**: Br goes to the **most substituted** carbon |

Because bromination's transition state looks like the radical, the more stable radical (3° &gt; 2° &gt; 1°) forms much faster.

**Watch it step by step.** The full chain for brominating 2-methylpropane, with fishhook arrows:

```widget
mechanism radical-bromination
```

## Allylic and benzylic bromination

Allylic and benzylic C–H bonds are weak (they give resonance-stabilized radicals), so substitution happens **there**.

- Br<sub>2</sub> with hν works, but Br<sub>2</sub> could also **add** to a C=C (Ch 8).
- A milder, more selective reagent is **NBS** (*N*-bromosuccinimide) with hν or a peroxide (ROOR). It keeps the Br<sub>2</sub> concentration tiny, so substitution wins over addition.

```mol
alt: Top: cyclohexene with NBS and light gives 3-bromocyclohexene, with Br on the carbon next to the double bond. Bottom: ethylbenzene with NBS and light gives (1-bromoethyl)benzene, with Br on the carbon attached to the ring.
caption: Br goes onto the allylic carbon (next to C=C) or the benzylic carbon (next to the ring).
origin 0 0
ring r 0 0 6 90
bond r1=r2
origin 0 0
arrow 1.6 0 3.6 0
text 2.6 0.4 "NBS" num
text 2.6 -0.45 "hν or ROOR" num
origin 5.2 0
ring s 0 0 6 90
bond s1=s2
from sb s3 330 0.9 "Br"
origin 0 0
text 5.2 -1.9 "allylic bromide" cap
origin 0 -4.0
ring p 0 0 6 90
bond p1=p2
bond p3=p4
bond p5=p6
from pa p2 30
from pb pa 330
origin 0 0
arrow 2.6 -4.0 4.6 -4.0
text 3.6 -3.6 "NBS" num
text 3.6 -4.45 "hν or ROOR" num
origin 6.0 -4.0
ring q 0 0 6 90
bond q1=q2
bond q3=q4
bond q5=q6
from qa q2 30
from qb qa 330
from qr qa 90 0.9 "Br"
origin 0 0
text 6.6 -5.9 "benzylic bromide" cap
```

```mol
alt: N-bromosuccinimide: a five-membered ring with a nitrogen flanked by two C=O groups, and a bromine on the nitrogen.
caption: NBS. The weak N–Br bond is the source of Br.
origin 0 0
at t1 0 0.85 "N"
at t2 0.81 0.26
at t3 0.5 -0.69
at t4 -0.5 -0.69
at t5 -0.81 0.26
bond t1-t2
bond t2-t3
bond t3-t4
bond t4-t5
bond t5-t1
from o2 t2 18 0.9 "O"
bond t2=o2
from o5 t5 162 0.9 "O"
bond t5=o5
from tb t1 90 0.9 "Br"
origin 0 0
text 0 -1.5 "NBS (N-bromosuccinimide)" cap
```

**Watch it step by step.** Br• takes an allylic H from cyclohexene, the allylic radical shares its electron between two carbons, and it takes Br from Br<sub>2</sub>:

```widget
mechanism nbs-allylic
```

## Radical HBr addition (review)

HBr + ROOR with hν or heat adds **anti-Markovnikov** through a radical, with **no rearrangements**.

Only HBr works: with HCl and HI one of the two propagation steps is too slow or uphill, so the chain stops.

```widget
mechanism peroxide-hbr
```

| Substrate | Product |
|---|---|
| alkene (Ch 8) | Br on the **less** substituted carbon, racemic |
| alkyne, 1 equiv (Ch 9) | vinyl bromide, Br on the less substituted carbon |
| alkyne, 2 equiv (Ch 9) | geminal dibromide on the less substituted carbon |

```quiz
- q: 2-Methylbutane reacts with Br_{2} and light. What is the major product?
  choices:
    - text: 1-bromo-2-methylbutane
      why: That comes from a 1° radical. Bromination is selective and goes almost entirely to the most stable radical.
    - text: a mixture of all four monobromides, in proportion to the number of H’s
      why: That describes chlorination, which isn’t selective. Bromine’s H-abstraction step has a late transition state, so it is selective.
    - text: 2-bromo-2-methylbutane
      ok: true
      why: Right. C2 holds the only 3° C–H, and bromine picks the H whose loss gives the most stable radical.
  steps:
    - "Bromination: endothermic H-abstraction → late transition state → **very selective**."
    - "The most stable radical comes from the 3° C–H on C2."
    - "Major product: **2-bromo-2-methylbutane**."
- q: Why is NBS used instead of plain Br_{2} to brominate the allylic position of cyclohexene?
  choices:
    - text: NBS keeps the Br_{2} concentration tiny, so Br_{2} doesn’t add across the C=C.
      ok: true
      why: Right. With lots of Br_{2}, addition to the alkene competes. NBS releases Br_{2} slowly, so radical substitution wins.
    - text: NBS puts the Br on the C=C carbon itself.
      why: NBS still brominates the allylic carbon, next to the C=C, not the alkene carbon.
    - text: Br_{2} can’t form radicals, but NBS can.
      why: Br_{2} splits into Br• with light easily. That is how alkane bromination starts.
  steps:
    - "Br_{2} can do two things with an alkene: radical substitution or addition across the C=C (Ch 8)."
    - "NBS supplies Br_{2} a little at a time, so its concentration stays very low."
    - "Low Br_{2} → **allylic substitution** wins over addition."
```
