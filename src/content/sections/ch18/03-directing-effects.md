---
unit: ch18
order: 3
slug: directing-effects
title: Activators, deactivators and directing effects
summary: How groups already on the ring speed up or slow down EAS and decide where the next group goes.
status: draft
updated: 2026-12-08
---

## Induction vs resonance

- **[[Electron-donating groups|electron-donating-group]] (EDG)** make the ring more electron-rich → they **activate** it and **speed up** the next S<sub>E</sub>Ar.
- **Electron-withdrawing groups (EWG)** make the ring electron-poor → they **deactivate** it and **slow** the next S<sub>E</sub>Ar.
- A **neutral O or N directly on the ring**: **resonance wins** over induction (its lone pair feeds the ring) → usually an **activator (EDG)**.
- A **halogen directly on the ring**: **induction wins** → a **deactivator (EWG)**.

## Where the next group goes

**Activators (EDG) → ortho/para.** From weakest to strongest activation:

| –R | < –NHCOR | < –OR | < –OH | < –NH<sub>2</sub> ≈ –NHR ≈ –NR<sub>2</sub> |
|---|---|---|---|---|

**Halogens** are the exception: **deactivators** but **ortho/para** directors.

**Deactivators (EWG) → meta.** From weakest to strongest deactivation:

| –CHO | < –COR | < –CO<sub>2</sub>R | < –CO<sub>2</sub>H | < –CN | < –SO<sub>3</sub>H | < –NO<sub>2</sub> | < –NR<sub>3</sub><sup>+</sup> |
|---|---|---|---|---|---|---|---|

## Two or more groups on the ring

1. **Reinforcing** (both point to the same carbons): the new group goes there.
2. **Opposing**: the most powerful **activator** wins.
   - Two deactivators: the **least** deactivating one wins.
   - Two activators: the **most** activating one wins.
   - Activator vs deactivator: the **activator** wins.
3. **No substitution between two meta groups**: that carbon is too crowded.

```mol
alt: 4-Methylbenzoic acid with bromine and iron tribromide: the methyl directs ortho to itself and the acid directs meta to itself, both to the same carbons, giving 3-bromo-4-methylbenzoic acid. 4-Methylanisole with bromine: methoxy and methyl oppose each other, and the stronger activator, methoxy, wins, giving bromine ortho to OCH3.
caption: Reinforcing vs opposing directors.
origin 1.2 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "CH3"
from as1 a4 270 0.85
origin 0 0
origin 1.2 0
from ao as1 330 "OH"
from ad as1 210 "O"
bond as1=ad
mark a2 a6
origin 0 0
arrow 3.0 0.3 5.2 0.3
text 4.1 0.7 "Br_{2}" num
text 4.1 -0.15000000000000002 "FeBr_{3}" num
origin 6.8 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "CH3"
from bs1 b2 30 0.85 "Br"
from bs2 b4 270 0.85
origin 0 0
origin 6.8 0
from bo bs2 330 "OH"
from bd bs2 210 "O"
bond bs2=bd
color bs1
origin 0 0
text 9.2 0.2 "reinforcing: both groups" num start
text 9.2 -0.3 "point to the same carbons" num start
origin 1.2 -6.0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c1 90 0.85 "O"
from cs1 c4 270 0.85
origin 0 0
origin 1.2 -6.0
from cm cs0 30
mark c2 c6
origin 0 0
arrow 3.0 -5.7 5.2 -5.7
text 4.1 -5.3 "Br_{2}" num
text 4.1 -6.15 "FeBr_{3}" num
origin 6.8 -6.0
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d1 90 0.85 "O"
from ds1 d2 30 0.85 "Br"
from ds2 d4 270 0.85
origin 0 0
origin 6.8 -6.0
from dm ds0 150
color ds1
origin 0 0
text 9.2 -5.8 "opposing: the stronger" num start
text 9.2 -6.3 "activator (OCH_{3}) wins" num start
```

```mol
alt: 3-Chlorotoluene with the carbon between the chlorine and the methyl circled. That carbon is too crowded to substitute.
caption: Skip the carbon sandwiched between two meta substituents.
origin 1.2 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "CH3"
from as1 a3 330 0.85 "Cl"
origin 0 0
mark a2
text 3.0 0.6 "C2, between two" num start
text 3.0 0.1 "meta groups: too crowded" num start
```

## Important considerations

- **Friedel–Crafts alkylation (and acylation) fails** with a **strong deactivator** on the ring, or with an **amine** (the Lewis acid binds the N).
- With an **amine** on the ring, **don't use acidic conditions** for S<sub>E</sub>Ar: the amine gets protonated to –NH<sub>3</sub><sup>+</sup>, which is a **strong deactivator** (meta).

```quiz
- q: Nitrobenzene reacts with Br_{2} and FeBr_{3}. Where does the Br go?
  choices:
    - text: meta to the NO_{2}
      ok: true
      why: Right. NO_{2} is a strong deactivator and a meta director.
    - text: ortho and para to the NO_{2}
      why: Ortho/para directing comes from activators and halogens. NO_{2} is a deactivator.
    - text: Nowhere; nitrobenzene can’t be brominated.
      why: NO_{2} slows bromination down a lot, but it still happens, at the meta position. (It is Friedel–Crafts that fails.)
  steps:
    - "NO_{2} = strong deactivator (EWG) → **meta** director."
    - "Product: 1-bromo-3-nitrobenzene."
- q: 4-Methylanisole (OCH_{3} and CH_{3} para to each other) is nitrated. Where does the NO_{2} mainly go?
  choices:
    - text: next to the CH_{3}
      why: Both groups are activators, so the stronger one decides. OCH_{3} activates more than CH_{3}.
    - text: next to the OCH_{3}
      ok: true
      why: Right. The groups point to different carbons, and the stronger activator, OCH_{3}, wins.
    - text: in place of the CH_{3}
      why: Electrophilic aromatic substitution replaces an H, not an alkyl group.
  steps:
    - "Para is taken, so each group points to its own ortho carbons: the two directors oppose each other."
    - "Two activators: the **most activating** wins. –OR > –R."
    - "NO_{2} goes **ortho to the OCH_{3}**."
```
