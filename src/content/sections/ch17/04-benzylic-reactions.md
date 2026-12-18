---
unit: ch17
order: 4
slug: benzylic-reactions
title: Reactions at the benzylic position
summary: Oxidizing side chains down to COOH, NBS bromination, and fast SN1 and SN2 at benzylic carbons.
status: draft
updated: 2026-12-08
---

The **[[benzylic]]** carbon is the one attached directly to the ring. Radicals, cations and S<sub>N</sub>2 transition states there are **stabilized by the ring**, so this carbon is unusually reactive.

## Oxidizing side chains (Ch 12 oxidants)

- **Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O** (or **KMnO<sub>4</sub>**) cuts any alkyl side chain down to **–COOH** on the ring.
- It **only** works if the benzylic carbon has **at least one H**. With one or more benzylic H's, the rest of the chain is **cleaved off**, however long it is.
- A *tert*-butyl group has **no benzylic H**, so it is **not oxidized**.

```mol
alt: 1-tert-Butyl-4-propylbenzene with sodium dichromate, sulfuric acid and water, or with potassium permanganate, gives 4-tert-butylbenzoic acid. The propyl chain, whose benzylic carbon has hydrogens, becomes COOH. The tert-butyl group has no benzylic hydrogen and is untouched.
caption: Benzylic H present → the whole chain becomes COOH.
origin 1.4 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85
from as1 a4 270 0.85
origin 0 0
origin 1.4 0
from a8 as0 30
from a9 a8 330
from ta as1 270
from tb ta 210
from tc ta 330
from td ta 270
mark as0
origin 0 0
text 3.4 1.4 "benzylic C–H" num start
text 2.6 -2.9 "no benzylic H: untouched" num start
arrow 5.6 0.3 8.6 0.3
text 7.1 0.7 "Na_{2}Cr_{2}O_{7}, H_{2}SO_{4}, H_{2}O" num
text 7.1 -0.15000000000000002 "(or KMnO_{4})" num
origin 10.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85
from bs1 b4 270 0.85
origin 0 0
origin 10.4 0
from bo bs0 30 "OH"
from bd bs0 150 "O"
bond bs0=bd
from ta2 bs1 270
from tb2 ta2 210
from tc2 ta2 330
from td2 ta2 270
color bo bd
origin 0 0
text 12.4 -1.0 "4-tert-butylbenzoic acid" start
```

## Benzylic bromination (Ch 10)

- **NBS + heat** (or light) puts a Br **selectively** on the benzylic (or allylic) carbon by a [[radical chain reaction]].

```mol
alt: Ethylbenzene with NBS and heat gives (1-bromoethyl)benzene, with Br on the benzylic carbon.
caption: The benzylic radical is resonance-stabilized, so Br goes there.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
origin 1.0 0
from a8 as0 330
mark as0
origin 0 0
text 1.4 -1.6 "ethylbenzene" cap
arrow 3.8 0.3 5.8 0.3
text 4.8 0.7 "NBS" num
text 4.8 -0.15000000000000002 "heat (or hν)" num
origin 7.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 7.4 0
from b8 bs0 330
from bb bs0 90 "Br"
color bb
origin 0 0
text 7.8 -1.6 "(1-bromoethyl)benzene" cap
```

## Substitution and elimination (Ch 7)

- **Both S<sub>N</sub>1 and S<sub>N</sub>2 are fast** at benzylic carbons:
  - S<sub>N</sub>1: the benzylic **carbocation** is resonance-stabilized.
  - S<sub>N</sub>2: the ring stabilizes the **transition state**.
- Pick between them as usual: **S<sub>N</sub>1** with **weak** (usually neutral) nucleophiles in **polar protic** solvents; **S<sub>N</sub>2** with **strong** (usually charged) nucleophiles in **polar aprotic** solvents.
- **Elimination** at a benzylic position needs a **β-hydrogen**.

```quiz
- q: Which compound is NOT oxidized by Na_{2}Cr_{2}O_{7}, H_{2}SO_{4}, H_{2}O?
  choices:
    - text: toluene
      why: Its CH_{3} has three benzylic H, so it is oxidized to benzoic acid.
    - text: isopropylbenzene
      why: Its benzylic carbon still has one H, which is enough. It becomes benzoic acid.
    - text: "*tert*-butylbenzene"
      ok: true
      why: Right. Its benzylic carbon has no H at all, so the side chain isn’t touched.
  steps:
    - "Side-chain oxidation needs **at least one benzylic H**."
    - "*tert*-Butyl: the benzylic carbon carries three CH_{3}’s and no H → **no reaction**."
- q: Propylbenzene is heated with KMnO_{4}. What is the product?
  choices:
    - text: benzoic acid
      ok: true
      why: Right. The benzylic carbon has H’s, so the whole chain is cut back to a single COOH on the ring.
    - text: 3-phenylpropanoic acid
      why: The oxidation doesn’t happen at the end of the chain. It cuts back to the benzylic carbon.
    - text: 1-phenylpropan-1-one
      why: It doesn’t stop at a ketone. The rest of the chain is cleaved off.
  steps:
    - "Benzylic carbon has H’s → oxidation works."
    - "However long the chain, it is cut down to **–COOH**: **benzoic acid**."
```
