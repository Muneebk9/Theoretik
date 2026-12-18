---
unit: ch8
order: 3
slug: adding-hx
title: Adding H–X (Markovnikov and anti-Markovnikov)
summary: Hydrohalogenation through a carbocation, Markovnikov's rule, and the radical version that gives the opposite product.
status: draft
updated: 2026-12-08
---

## Markovnikov's rule

- **[[Markovnikov's rule|markovnikov-rule]]:** in an addition, the **most stable carbocation** forms. So H goes to the less substituted carbon and the nucleophile ends up on the **more substituted** carbon.
- **[[Anti-Markovnikov|anti-markovnikov]]:** the nucleophile ends up on the **less substituted** carbon.

## Hydrohalogenation: H–X (X = Cl, Br, I)

```mol
alt: Top: 1-methylcyclohexene with HBr gives 1-bromo-1-methylcyclohexane, with Br on the ring carbon that also holds the methyl. Bottom: 1-methylcyclohexene with HBr and a peroxide (ROOR) under light or heat gives 1-bromo-2-methylcyclohexane, with Br on the neighboring ring carbon.
caption: Same alkene, same HBr. A peroxide flips where the Br goes.
origin 0 0
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
origin 0 0
arrow 1.6 0.3 3.6 0.3
text 2.6 0.7 "HBr" num
origin 5.2 0
ring b 0 0 6 90
from bs0 b1 120 0.85
from bs1 b1 60 0.85 "Br"
origin 0 0
text 5.2 -1.9 "Br on the more substituted C" cap
origin 0 -4.2
ring c 0 0 6 90
bond c1=c2
from cs0 c1 90 0.85
origin 0 0
arrow 1.6 -3.9 3.6 -3.9
text 2.6 -3.5 "HBr" num
text 2.6 -4.35 "ROOR, hν or heat" num
origin 5.2 -4.2
ring d 0 0 6 90
from ds0 d1 90 0.85
from ds1 d2 30 0.85 "Br"
origin 0 0
text 5.2 -6.1 "Br on the less substituted C" cap
```

**Plain H–X:**

- **Markovnikov:** X goes to the **more substituted** carbon.
- Goes through a **carbocation** (Ch 6), so **rearrangements are possible**.
- A new stereocenter comes out **racemic**: X⁻ can attack either face of the flat cation.
- A more electron-rich (more substituted) alkene reacts faster.

**Watch it step by step.** HBr adds to 2-methylpropene: the proton goes to the CH<sub>2</sub> end so the cation forms on the 3° carbon, then bromide bonds to it:

```widget
mechanism hbr-addition
```

**Radical H–Br:** HBr + ROOR (a peroxide), with light (hν) or heat. **Only HBr** does this: with HCl and HI the radical chain doesn't keep going, so they stay Markovnikov.

- **Anti-Markovnikov:** Br goes to the **less substituted** carbon.
- Goes through a **radical** intermediate, not a carbocation, so **no rearrangements**.
- Products are racemic.

**Why the switch:** in the radical version the Br atom adds first, and it adds where it leaves behind the more stable radical (on the more substituted carbon). The H comes last.

**Watch it step by step.** The same alkene and HBr, now with a peroxide. Fishhook arrows move one electron each:

```widget
mechanism peroxide-hbr
```

```quiz
- q: 2-Methylpropene reacts with HBr and a peroxide (ROOR) with heat. What is the main product?
  choices:
    - text: 2-bromo-2-methylpropane
      why: That is the Markovnikov product from plain HBr. The peroxide switches the reaction to a radical path, which puts Br on the other carbon.
    - text: 1-bromo-2-methylpropane
      ok: true
      why: Right. The Br atom adds to the CH_{2} end so the radical forms on the more stable 3° carbon. Then that carbon takes an H.
    - text: 1,2-dibromo-2-methylpropane
      why: Two Br’s add only with Br_{2}. Here H–Br adds, so the product gets one H and one Br.
  steps:
    - "HBr + ROOR (with heat or light) → radical addition → **anti-Markovnikov**."
    - Br adds first, at the CH_{2} end, leaving the 3° radical. That radical then takes H from HBr.
    - "Product: **1-bromo-2-methylpropane**, BrCH_{2}CH(CH_{3})_{2}."
- q: 3-Methylbut-1-ene reacts with HCl. What is the major product?
  choices:
    - text: 2-chloro-3-methylbutane
      why: That would come from the first 2° carbocation. But a hydride shift next door turns it into a more stable 3° carbocation before Cl^{−} adds.
    - text: 1-chloro-3-methylbutane
      why: Cl on the end carbon is anti-Markovnikov. Plain HCl adds Markovnikov, and HCl never goes the radical way.
    - text: 2-chloro-2-methylbutane
      ok: true
      why: Right. H^{+} adds to C1 to give a 2° cation at C2. An H on C3 shifts over, making a 3° cation at C3, and Cl^{−} bonds there.
  steps:
    - H^{+} adds to the CH_{2} end → 2° carbocation on C2.
    - "C3 is a 3° carbon with an H: a 1,2-hydride shift gives the more stable **3° carbocation** on C3."
    - "Cl^{−} adds to that carbon: **2-chloro-2-methylbutane**."
```
