---
unit: ch8
order: 4
slug: hydration
title: "Adding water: three ways to make alcohols"
summary: Acid-catalyzed hydration, oxymercuration–demercuration and hydroboration–oxidation, and which alcohol each one gives.
status: draft
updated: 2026-12-08
---

## Overview

All three add H and OH across the C=C. They differ in **where the OH goes** and **whether a carbocation forms**.

```mol
alt: Top: 1-methylcyclohexene with sulfuric acid and water, or with mercuric acetate and water then sodium borohydride, gives 1-methylcyclohexanol, with OH on the carbon bearing the methyl. Bottom: with borane then hydrogen peroxide and sodium hydroxide, it gives trans-2-methylcyclohexanol as a pair of enantiomers, with OH on the neighboring carbon.
caption: Top: Markovnikov alcohol. Bottom: anti-Markovnikov alcohol. The H and OH add to the same face, so the CH<sub>3</sub> and OH end up trans.
origin 0 0
ring a 0 0 6 90
bond a1=a2
from as0 a1 90 0.85
origin 0 0
arrow 1.6 0.6 4.2 0.6
text 2.9000000000000004 1.0 "H_{2}SO_{4}, H_{2}O" num
text 2.9 -0.1 "or 1. Hg(OAc)_{2}, H_{2}O" num
text 2.9 -0.55 "2. NaBH_{4}" num
origin 5.8 0
ring b 0 0 6 90
from bs0 b1 120 0.85
from bs1 b1 60 0.85 "OH"
origin 0 0
text 5.8 -1.9 "Markovnikov alcohol" cap
origin 0 -4.4
ring c 0 0 6 90
bond c1=c2
from cs0 c1 90 0.85
origin 0 0
arrow 1.6 -4.1 4.2 -4.1
text 2.9000000000000004 -3.6999999999999997 "1. BH_{3}·THF" num
text 2.9000000000000004 -4.55 "2. H_{2}O_{2}, NaOH" num
origin 5.8 -4.4
ring d 0 0 6 90
from ds0 d1 90 0.85
bond d1:ds0
from ds1 d2 30 0.85 "OH"
bond d2>ds1
origin 0 0
text 7.9 -4.3 "+" bold
origin 9.8 -4.4
ring e 0 0 6 90
from es0 e1 90 0.85
bond e1>es0
from es1 e2 30 0.85 "OH"
bond e2:es1
origin 0 0
text 7.9 -6.3 "anti-Markovnikov, H and OH syn" cap
```

## 1. Acid-catalyzed hydration

Reagents: H<sub>2</sub>SO<sub>4</sub> (or TsOH) + H<sub>2</sub>O.

- **Markovnikov:** OH goes to the more substituted carbon.
- **Carbocation** intermediate → **rearrangements possible**.
- Racemic at any new stereocenter.
- More substituted alkenes react faster.

**Watch it step by step.** 1-Methylcyclohexene takes a proton, water adds to the 3° carbocation, and a proton is lost:

```widget
mechanism acid-hydration
```

## 2. Oxymercuration–demercuration

Reagents: 1. Hg(OAc)<sub>2</sub>, H<sub>2</sub>O &nbsp;2. NaBH<sub>4</sub>.

- **Markovnikov:** OH goes to the more substituted carbon.
- **No free carbocation** → **no rearrangements**. This is its advantage over acid hydration.
- Racemic at any new stereocenter.
- More substituted alkenes react faster.

**Watch it step by step.** Hg forms a bridged mercurinium ion, water opens it at the more substituted carbon, and NaBH<sub>4</sub> swaps Hg for H:

```widget
mechanism oxymercuration
```

## 3. Hydroboration–oxidation

Reagents: 1. BH<sub>3</sub> (or 9-BBN) &nbsp;2. H<sub>2</sub>O<sub>2</sub>, NaOH.

- **Anti-Markovnikov:** OH goes to the **less substituted** carbon.
- **[[Syn addition]]:** the H and the OH add to the **same face**.
- Two reactions in one sequence:
  1. **Hydroboration:** H and B add together in one **concerted** step (syn).
  2. **Oxidation:** B is replaced by OH with **retention of configuration** (the OH takes B's exact spot).

**Watch it step by step.** BH<sub>3</sub> adds to 1-methylcyclohexene, then the B becomes OH:

```widget
mechanism hydroboration
```

**About the boranes**

- BH<sub>3</sub> pairs up into a dimer, B<sub>2</sub>H<sub>6</sub>, where two electrons are shared over three atoms (B–H–B bridges). It is usually used as BH<sub>3</sub>·THF.
- **9-BBN** is a bulky bicyclic borane with one B–H. Its size makes it even more selective for the less substituted carbon.

## Which one to use

| Goal | Use |
|---|---|
| Markovnikov alcohol, rearrangement not a risk | H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O |
| Markovnikov alcohol, **no rearrangement** | Hg(OAc)<sub>2</sub>, H<sub>2</sub>O; then NaBH<sub>4</sub> |
| **Anti-Markovnikov** alcohol, syn | BH<sub>3</sub>; then H<sub>2</sub>O<sub>2</sub>, NaOH |

```quiz
- q: Which conditions turn 3,3-dimethylbut-1-ene into 3,3-dimethylbutan-2-ol?
  choices:
    - text: H_{2}SO_{4}, H_{2}O
      why: The 2° carbocation next to the (CH_{3})_{3}C group rearranges by a methyl shift, so you get 2,3-dimethylbutan-2-ol instead.
    - text: 1. Hg(OAc)_{2}, H_{2}O 2. NaBH_{4}
      ok: true
      why: Right. Oxymercuration puts OH on the more substituted carbon (C2), and no free carbocation forms, so nothing rearranges.
    - text: 1. BH_{3}·THF 2. H_{2}O_{2}, NaOH
      why: Hydroboration puts OH on the less substituted carbon, giving 3,3-dimethylbutan-1-ol.
  steps:
    - "The target has OH on C2, the more substituted alkene carbon → **Markovnikov**."
    - The carbon next door is quaternary, so a carbocation at C2 would rearrange (methyl shift).
    - "Markovnikov without a carbocation = **oxymercuration–demercuration**."
- q: 1-Methylcyclohexene is treated with 1. BH_{3}·THF, 2. H_{2}O_{2}, NaOH. What is the product?
  choices:
    - text: 1-methylcyclohexan-1-ol
      why: OH on the carbon with the methyl is the Markovnikov alcohol. Hydroboration puts the OH on the less substituted carbon.
    - text: "*cis*-2-methylcyclohexan-1-ol"
      why: H and OH add to the same face. Since the new H on C1 is on the face opposite the CH_{3}, the OH ends up opposite the CH_{3} too.
    - text: "*trans*-2-methylcyclohexan-1-ol (with its enantiomer)"
      ok: true
      why: Right. Anti-Markovnikov puts OH on C2, and syn addition puts it on the same face as the new H, which is the face away from the CH_{3}.
  steps:
    - "Hydroboration–oxidation: **anti-Markovnikov** (OH on C2) and **syn** (H and OH on the same face)."
    - The H adds to C1, on the face opposite the CH_{3}. The OH goes on that same face at C2.
    - "So CH_{3} and OH are on opposite faces: **trans-2-methylcyclohexan-1-ol**, formed as a racemic pair."
```
