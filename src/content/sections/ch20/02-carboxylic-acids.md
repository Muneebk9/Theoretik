---
unit: ch20
order: 2
slug: carboxylic-acids
title: Carboxylic acids
summary: Naming acids and their salts, four ways to make them, selective reductions, and turning acids into esters and acyl chlorides.
status: draft
updated: 2026-12-08
---

## Naming

**Name = prefix + parent chain + suffix.** Suffix: **-oic acid**.

1. Find the **longest chain that contains** the COOH.
2. Number from the COOH carbon: it is **always C1**.
   - COOH on a ring: name the ring, then add **carboxylic acid** (cyclohexanecarboxylic acid).
3. Name the substituents and list them **alphabetically**. COOH outranks **aldehydes, ketones, alcohols, alkenes and alkynes**.
4. **Deprotonated** acid (carboxylate): **-oate** in IUPAC names, **-ate** in common names (sodium ethanoate = sodium acetate).

```mol
alt: Five examples. 3-Chlorobutanoic acid, numbered from the COOH carbon as C1, with Cl on C3. (E)-But-2-enoic acid with a trans double bond between C2 and C3. Hexanedioic acid, a six-carbon chain with COOH at both ends. Cyclohexanecarboxylic acid, a COOH on a cyclohexane ring. Sodium benzoate, the benzoate anion with a sodium counterion.
caption: The COOH carbon is always C1.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from az a4 330 "OH"
color az
from ac a2 90 "Cl"
color ac
text 2.6 -0.45 "1" num
text 1.73 -0.45 "2" num
text 0.87 0.05 "3" num
text 0 -0.45 "4" num
origin 0 0
text 1.6 -1.3 "3-chlorobutanoic acid" cap
origin 5.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bz b4 330 "OH"
color bz
bond b2=b3
origin 0 0
text 7.0 -1.3 "(E)-but-2-enoic acid" cap
origin 10.6 0
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from d5 d4 330
from d6 d5 30
from do d6 90 "O"
bond d6=do
from dh d6 330 "OH"
from dp d1 270 "O"
bond d1=dp
from dq d1 150 "HO"
color dh dq
origin 0 0
text 12.8 -1.9 "hexanedioic acid" cap
origin 1.0 -4.4
ring c 0 0 6 90
from cs0 c2 30 0.85
origin 0 0
origin 1.0 -4.4
from co cs0 90 "O"
bond cs0=co
from ch cs0 330 "OH"
color ch
origin 0 0
text 1.6 -6.0 "cyclohexanecarboxylic acid" cap
origin 7.6 -4.4
ring s 0 0 6 90
bond s1=s2
bond s3=s4
bond s5=s6
from ss0 s2 30 0.85
origin 0 0
origin 7.6 -4.4
from so ss0 90 "O"
bond ss0=so
from sx ss0 330 "O"
charge sx - 30
color sx
origin 0 0
text 10.8 -4.6 "Na⁺" bold
text 8.2 -6.0 "sodium benzoate" cap
```

## Making carboxylic acids

| Start from | Reagents | See |
|---|---|---|
| **1° alcohol** | **Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O** | Ch 12 |
| **alkylbenzene** (benzylic C–H) | **Na<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O** | Ch 17 |
| **Grignard (R–MgBr)** | **1. CO<sub>2</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | adds one carbon |
| **nitrile (R–CN)** | **H<sub>2</sub>O, H<sup>+</sup>, heat** | hydrolysis |

```mol
alt: Four routes. Butan-1-ol with sodium dichromate and sulfuric acid gives butanoic acid. Propylbenzene, whose benzylic carbon is circled, gives benzoic acid with the same reagents, losing the rest of the chain. Cyclohexylmagnesium bromide with carbon dioxide, then acid, gives cyclohexanecarboxylic acid. Pentanenitrile with aqueous acid and heat gives pentanoic acid.
caption: Four ways to make a carboxylic acid.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ah a4 330 "OH"
color ah
origin 0 0
text 1.7 -0.9 "butan-1-ol (1° alcohol)" cap
arrow 4.2 0.3 7.0 0.3
text 5.6 0.7 "Na_{2}Cr_{2}O_{7}" num
text 5.6 -0.15000000000000002 "H_{2}SO_{4}, H_{2}O" num
origin 7.8 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bz b4 330 "OH"
color bz
origin 0 0
text 9.3 -0.9 "butanoic acid" cap
origin 1.0 -3.6
ring p 0 0 6 90
bond p1=p2
bond p3=p4
bond p5=p6
from ps0 p2 30 0.85
origin 0 0
origin 1.0 -3.6
from p8 ps0 330
from p9 p8 30
mark ps0
origin 0 0
text 1.6 -5.2 "propylbenzene (benzylic C–H)" cap
arrow 4.2 -3.3 7.0 -3.3
text 5.6 -2.9 "Na_{2}Cr_{2}O_{7}" num
text 5.6 -3.75 "H_{2}SO_{4}, H_{2}O" num
origin 8.6 -3.6
ring q 0 0 6 90
bond q1=q2
bond q3=q4
bond q5=q6
from qs0 q2 30 0.85
origin 0 0
origin 8.6 -3.6
from qo qs0 90 "O"
bond qs0=qo
from qh qs0 330 "OH"
color qs0 qo qh
origin 0 0
text 9.2 -5.2 "benzoic acid" cap
origin 1.0 -7.6
ring g 0 0 6 90
from gs0 g2 30 0.85 "MgBr"
origin 0 0
text 1.6 -9.2 "cyclohexylmagnesium bromide" cap
arrow 4.2 -7.3 7.0 -7.3
text 5.6 -6.8999999999999995 "1. CO_{2}" num
text 5.6 -7.75 "2. H_{2}O, H^{+}" num
origin 8.6 -7.6
ring h 0 0 6 90
from hs0 h2 30 0.85
origin 0 0
origin 8.6 -7.6
from ho hs0 90 "O"
bond hs0=ho
from hh hs0 330 "OH"
color hs0 ho hh
origin 0 0
text 9.2 -9.2 "cyclohexanecarboxylic acid" cap
origin 0 -11.4
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from cn c5 330 "N"
bond c5#cn
color cn
origin 0 0
text 1.7 -12.4 "pentanenitrile" cap
arrow 4.2 -11.1 7.0 -11.1
text 5.6 -10.7 "H_{2}O, H^{+}" num
text 5.6 -11.549999999999999 "heat" num
origin 7.8 -11.4
at d1 0 0
from d2 d1 330
from d3 d2 30
from d4 d3 330
from d5 d4 30
from do d5 90 "O"
bond d5=do
from dz d5 330 "OH"
color dz
origin 0 0
text 9.6 -12.4 "pentanoic acid" cap
```

## Reducing carboxylic acids

| Reagent | Acid | Aldehyde/ketone |
|---|---|---|
| **1. LiAlH<sub>4</sub> (LAH), 2. H<sub>2</sub>O, H<sup>+</sup>** | reduced → 1° alcohol | reduced |
| **NaBH<sub>4</sub>**, CH<sub>3</sub>OH | **not** reduced | reduced |
| **BH<sub>3</sub>·THF** | reduced → 1° alcohol | **not** reduced |

- LAH is strong: it reduces **every** carboxyl and carbonyl group.
- **NaBH<sub>4</sub> and DIBAL cannot reduce carboxylic acids.**
- **BH<sub>3</sub>** reduces the acid **selectively**.

```mol
alt: 4-Oxopentanoic acid has a ketone and a carboxylic acid. LiAlH4 then acid reduces both, giving pentane-1,4-diol. Sodium borohydride reduces only the ketone, giving 4-hydroxypentanoic acid. Borane reduces only the acid, giving 5-hydroxypentan-2-one.
caption: One molecule, three reagents, three different products.
origin 0 -0.3
at k1 0 0
from k2 k1 330
from k3 k2 30
from k4 k3 330
from k5 k4 30
from kx k2 270 "O"
bond k2=kx
from ko k5 90 "O"
bond k5=ko
from kh k5 330 "OH"
origin 0 0
text 2.0 -2.3 "4-oxopentanoic acid" cap
text 2.0 -2.8 "(ketone + acid)" num

line 5.0 0.2 5.8 2.6
arrow 5.8 2.6 8.4 2.6
text 7.1 3.0 "1. LiAlH_{4}" num
text 7.1 2.15 "2. H_{2}O, H^{+}" num
origin 9.0 2.3
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
from a5 a4 30
from ax a2 270 "OH"
color ax
from ah a5 330 "OH"
color ah
origin 0 0
text 14.2 2.5 "both reduced (diol)" start
line 5.0 0.2 5.8 0.0
arrow 5.8 0.0 8.4 0.0
text 7.1 0.4 "NaBH_{4}" num
text 7.1 -0.45 "CH_{3}OH" num
origin 9.0 -0.3
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from bx b2 270 "OH"
color bx
from bo b5 90 "O"
bond b5=bo
from bh b5 330 "OH"
origin 0 0
text 14.2 -0.1 "ketone only" start
line 5.0 0.2 5.8 -2.6
arrow 5.8 -2.6 8.4 -2.6
text 7.1 -2.2 "BH_{3}·THF" num
origin 9.0 -2.9
at c1 0 0
from c2 c1 330
from c3 c2 30
from c4 c3 330
from c5 c4 30
from cx c2 270 "O"
bond c2=cx
from ch c5 330 "OH"
color ch
origin 0 0
text 14.2 -2.7 "acid only" start
```

## Reactions of carboxylic acids

- **Fischer esterification**: R–COOH + R'OH, **H<sub>2</sub>SO<sub>4</sub> (cat.)** (or TsOH) ⇌ ester.
  - Only a **catalytic** amount of acid is needed.
  - Equilibrium: **remove H<sub>2</sub>O** (azeotropic distillation, Ch 19) to favor the ester.
- **1. NaH, 2. R'–X**: NaH removes the acid H **irreversibly** to give the **carboxylate**, which does **S<sub>N</sub>2** on the alkyl halide → ester.
- **SOCl<sub>2</sub>** → **acyl chloride**. Same idea as turning an alcohol into an alkyl chloride with SOCl<sub>2</sub>; **SO<sub>2</sub> gas** leaves and drives the reaction.

```mol
alt: Propanoic acid with ethanol and catalytic sulfuric acid gives ethyl propanoate by Fischer esterification. With sodium hydride then iodomethane it gives methyl propanoate. With thionyl chloride it gives propanoyl chloride.
caption: Acid → ester (two ways) or acyl chloride.
origin 0 -0.3
at c1 0 0
from c2 c1 330
from c3 c2 30
from co c3 90 "O"
bond c3=co
from cz c3 330 "OH"
color cz
origin 0 0
text 1.3 -1.4 "propanoic acid" cap

line 3.4 0.2 4.2 2.4
arrow 4.2 2.4 6.8 2.4
text 5.5 2.8 "CH_{3}CH_{2}OH" num
text 5.5 1.95 "H_{2}SO_{4} (cat.)" num
origin 7.4 2.1
at e1 0 0
from e2 e1 330
from e3 e2 30
from eo e3 90 "O"
bond e3=eo
from ez e3 330 "O"
color ez
from ee1 ez 30
from ee2 ee1 330
origin 0 0
text 11.6 2.3 "Fischer esterification" start
line 3.4 0.2 4.2 0.0
arrow 4.2 0.0 6.8 0.0
text 5.5 0.4 "1. NaH" num
text 5.5 -0.45 "2. CH_{3}I" num
origin 7.4 -0.3
at m1 0 0
from m2 m1 330
from m3 m2 30
from mo m3 90 "O"
bond m3=mo
from mz m3 330 "O"
color mz
from me1 mz 30
origin 0 0
text 11.6 -0.1 "carboxylate + S_{N}2" start
line 3.4 0.2 4.2 -2.4
arrow 4.2 -2.4 6.8 -2.4
text 5.5 -2.0 "SOCl_{2}" num
origin 7.4 -2.7
at l1 0 0
from l2 l1 330
from l3 l2 30
from lo l3 90 "O"
bond l3=lo
from lz l3 330 "Cl"
color lz
origin 0 0
text 11.6 -2.5 "acyl chloride (+ SO_{2}, HCl)" start
```

**Watch it step by step.** How SOCl<sub>2</sub> swaps the OH for Cl:

```widget
mechanism socl2-acid
```

```quiz
- q: Propylmagnesium bromide is treated with 1. CO_{2}, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: propanoic acid
      why: The CO_{2} carbon becomes the new COOH, so the acid has one more carbon than the propyl group.
    - text: butanoic acid
      ok: true
      why: Right. The propyl group adds to CO_{2}, giving a four-carbon carboxylate that the acid workup protonates.
    - text: butan-1-ol
      why: CO_{2} gives a carboxylic acid, not an alcohol.
  steps:
    - "R–MgBr + CO_{2} → R–CO_{2}^{−}; acid workup → R–COOH."
    - "Adds **one carbon**: propyl (3 C) → **butanoic acid** (4 C)."
- q: A molecule has both a COOH and a ketone. Which reagent reduces only the COOH?
  choices:
    - text: NaBH_{4}, CH_{3}OH
      why: It does the opposite. NaBH_{4} reduces the ketone and can’t reduce a carboxylic acid.
    - text: 1. LiAlH_{4} 2. H_{2}O, H^{+}
      why: LiAlH_{4} reduces both groups.
    - text: BH_{3}·THF
      ok: true
      why: Right. Borane reduces carboxylic acids selectively and leaves ketones alone.
  steps:
    - "LAH: everything. NaBH_{4}: ketone only. **BH_{3}: acid only**."
```
