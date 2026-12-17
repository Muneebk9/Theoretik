---
unit: ch7
order: 1
slug: alkyl-halides-and-leaving-groups
title: Alkyl halides and leaving groups
summary: Classifying alkyl halides, ranking leaving groups, naming them, and how nucleophiles and bases differ.
status: draft
updated: 2026-12-08
---

## Alkyl halides

An **[[alkyl halide]]** (R–X) has a halogen (X = F, Cl, Br, I) on an sp<sup>3</sup> carbon. They are classified like carbons, by how many carbons are attached to the C–X carbon:

```mol
alt: Four alkyl bromides: bromomethane (methyl), bromoethane (primary), 2-bromopropane (secondary) and 2-bromo-2-methylpropane (tertiary).
caption: Methyl, 1°, 2° and 3° alkyl bromides.
at m 0 0 "H3C"
from mb m 0 "Br"
text 0.5 -1.4 "methyl" cap
origin 2.8 0
at p1 0 -0.25
from p2 p1 30
from pb p2 330 "Br"
text 0.85 -1.4 "1°" cap
origin 5.6 0
at s1 0 -0.25
from s2 s1 30
from s3 s2 330
from sb s2 90 "Br"
text 0.87 -1.4 "2°" cap
origin 8.9 0
at t 0 0
from t1 t 180
from t2 t 0
from t3 t 270 0.8
from tb t 90 "Br"
text 0 -1.4 "3°" cap
```

## Leaving groups

A good **[[leaving group]]** is a **weak base**: it is happy to leave holding the electron pair.

**Halides:** electronegativity goes F &gt; Cl &gt; Br &gt; I, but leaving-group ability goes the other way:

<div class="formula">F<sup>−</sup> ≪ Cl<sup>−</sup> &lt; Br<sup>−</sup> &lt; I<sup>−</sup> &nbsp;&nbsp;(best leaving group →)</div>

Bigger ions spread out their charge, so they are weaker bases and better leaving groups.

**Sulfonates** are leaving groups made from alcohols. Their negative charge is shared over three oxygens:

| Leaving group | Short name | Note |
|---|---|---|
| CF<sub>3</sub>SO<sub>3</sub><sup>−</sup> | triflate (TfO<sup>−</sup>) | the best; better than I<sup>−</sup> |
| CH<sub>3</sub>C<sub>6</sub>H<sub>4</sub>SO<sub>3</sub><sup>−</sup> | tosylate (TsO<sup>−</sup>) | about the same as mesylate |
| CH<sub>3</sub>SO<sub>3</sub><sup>−</sup> | mesylate (MsO<sup>−</sup>) | |

<div class="formula">TfO<sup>−</sup> &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup> &gt; TsO<sup>−</sup> ≈ MsO<sup>−</sup></div>

## Naming

- Halogens are named as substituents: **fluoro, chloro, bromo, iodo**.
- They follow the same rules as alkanes (Ch 4). A halogen has the **same priority as an alkyl group**, so number for the lowest set and break ties alphabetically.
- Add R/S in front when there are stereocenters (Ch 5).

```mol
alt: Two examples. 2-Bromo-3-methylpentane: a five-carbon chain with Br on carbon 2 and a methyl on carbon 3. 1-Chloro-3-ethylcyclohexane: a ring with Cl on carbon 1 and ethyl on carbon 3.
caption: Left: 2-bromo-3-methylpentane. Right: 1-chloro-3-ethylcyclohexane (1,3 either way, so chloro wins alphabetically).
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from br c2 90 "Br"
from me c3 270
text 0 -0.45 "1" num
text 0.87 0.05 "2" num
text 1.73 0.45 "3" num
text 2.0 -1.9 "2-bromo-3-methylpentane" cap
origin 7.4 0
ring r 0 0 6 90
from cl r1 90 "Cl"
from e1 r3 330
from e2 e1 30
text 0.35 1.3 "1" num
text 0.5 -0.2 "3" num
text 0.3 -1.9 "1-chloro-3-ethylcyclohexane" cap
```

## What alkyl halides do

The C–X carbon is an **electrophile**. Two things can happen:

| Reaction | What reacts with the alkyl halide | Product | Mechanisms |
|---|---|---|---|
| Substitution | a nucleophile attacks the **carbon** | X is replaced by Nu | S<sub>N</sub>2, S<sub>N</sub>1 |
| Elimination | a base removes an **H** on the next carbon | an alkene | E2, E1 |

**Nucleophile vs base:** often the same species (HO⁻, RO⁻). Acting as a **base**, it grabs a proton. Acting as a **nucleophile**, it attacks an electron-poor atom, usually carbon.

- Nucleophilicity increases **going left across a row** and **down a column** of the periodic table. Bigger, more polarizable atoms make better nucleophiles.

```quiz
- q: Which is the best leaving group?
  choices:
    - text: F^{−}
      why: Fluorine is the most electronegative, but F^{−} is small and fairly basic. It’s the worst halide leaving group.
    - text: HO^{−}
      why: Hydroxide is a strong base, so it holds on to carbon. Strong bases are poor leaving groups.
    - text: Cl^{−}
      why: Chloride is decent, but bigger halides are better.
    - text: I^{−}
      ok: true
      why: Right. Iodide is the biggest, so it spreads its charge best. It’s the weakest base and the best leaving group here.
  steps:
    - "A good leaving group is a **weak base**: happy to leave holding the electron pair."
    - "Down the halogen column, ions get bigger and spread their charge more → weaker bases."
    - "So F^{−} ≪ Cl^{−} < Br^{−} < I^{−}; HO^{−} is a strong base and leaves poorly → **I^{−}**."
- q: Which is the better nucleophile?
  choices:
    - text: HO^{−}
      why: Hydroxide is the stronger base, but nucleophilicity rises **down** a column. S is bigger and more polarizable than O.
    - text: HS^{−}
      ok: true
      why: Right. Sulfur is below oxygen, so HS^{−} is bigger, more polarizable and the better nucleophile.
  steps:
    - "O and S are in the same column."
    - "Down a column, atoms get bigger and more polarizable → better nucleophiles."
    - "So **HS^{−}** > HO^{−}, even though HO^{−} is the stronger base."
```
