---
unit: ch25
order: 1
slug: polymer-structure
title: Polymer structure and types
summary: Monomers and repeat units, tacticity, branched and cross-linked chains, crystalline vs amorphous regions, copolymers and polymer names.
status: draft
updated: 2026-12-08
---

## Monomers and polymers

- A **[[polymer]]** is a long chain of **repeating units**. The small molecules that join to make it are **[[monomer]]s**.
- Write the polymer as one **repeat unit** in brackets with a subscript **n**.
- **Linear polymer:** one unbranched chain (e.g. polyethylene from ethylene).

```mol
alt: Top: n molecules of styrene, the monomer, join into polystyrene, a zigzag chain with a phenyl group on every other carbon. That chain equals one CH2–CH(Ph) repeat unit in brackets with subscript n. Bottom: ethylene joins into polyethylene, a plain zigzag chain, equal to a CH2–CH2 repeat unit in brackets with subscript n.
caption: Polymer = repeat unit × n.
text 0 0.1 "n" bold
origin 0.4 -0.2
at m1 0 0
from m2 m1 30
bond m1=m2
from mx m2 330 "Ph"
color mx
origin 0 0
text 1.2 -1.3 "styrene (monomer)" cap
arrow 3.0 0.1 5.0 0.1
origin 5.6 -0.3
at s1 0 0
from s2 s1 30
from s3 s2 330
from s4 s3 30
from s5 s4 330
from s6 s5 30
from s7 s6 330
from s8 s7 30
origin 0 0
from sp2 s2 90 0.8 "Ph"
color sp2
from sp4 s4 90 0.8 "Ph"
color sp4
from sp6 s6 90 0.8 "Ph"
color sp6
from sp8 s8 90 0.8 "Ph"
color sp8
text 8.6 -1.3 "polystyrene (polymer)" cap
text 12.4 0.1 "≡" bold
at us1 13.0 -0.3
from uc1 us1 30
from uc2 uc1 330
from us2 uc2 30
from ux uc1 90 0.8 "Ph"
color ux
line 13.43 1.5 13.43 -0.7
line 13.43 1.5 13.58 1.5
line 13.43 -0.7 13.58 -0.7
line 15.17 1.5 15.17 -0.7
line 15.17 1.5 15.02 1.5
line 15.17 -0.7 15.02 -0.7
text 15.32 -0.85 "n" num start
text 0 -3.2 "n" bold
origin 0.4 -3.4
at e1 0 0
from e2 e1 0
bond e1=e2
origin 0 0
text 0.9 -4.2 "ethylene" cap
arrow 3.0 -3.2 5.0 -3.2
origin 5.6 -3.6
at t1 0 0
from t2 t1 30
from t3 t2 330
from t4 t3 30
from t5 t4 330
from t6 t5 30
from t7 t6 330
from t8 t7 30
origin 0 0
text 8.6 -4.4 "polyethylene (linear)" cap
text 12.4 -3.2 "≡" bold
at vs1 13.0 -3.6
from vc1 vs1 30
from vc2 vc1 330
from vs2 vc2 30
line 13.43 -2.7 13.43 -4.0
line 13.43 -2.7 13.58 -2.7
line 13.43 -4.0 13.58 -4.0
line 15.17 -2.7 15.17 -4.0
line 15.17 -2.7 15.02 -2.7
line 15.17 -4.0 15.02 -4.0
text 15.32 -4.15 "n" num start
```

## Tacticity

When each repeat unit has a stereocenter, the groups can line up three ways:

- **[[Isotactic]]:** all on the **same side** (same configuration).
- **[[Syndiotactic]]:** **alternating** sides.
- **[[Atactic]]:** **random**.

```mol
alt: Three polystyrene chains drawn as zigzags with phenyl groups on every other carbon. Isotactic: every phenyl on a wedge. Syndiotactic: wedge, dash, wedge, dash. Atactic: wedge, wedge, dash, wedge, no pattern.
caption: Same, alternating, random.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from a6 a5 30
from a7 a6 330
from a8 a7 30
origin 0 0
from ap2 a2 90 0.8 "Ph"
color ap2
bond a2>ap2
from ap4 a4 90 0.8 "Ph"
color ap4
bond a4>ap4
from ap6 a6 90 0.8 "Ph"
color ap6
bond a6>ap6
from ap8 a8 90 0.8 "Ph"
color ap8
bond a8>ap8
text 7.2 0.2 "isotactic: all on the same side" start
origin 0 -2.4
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from b6 b5 30
from b7 b6 330
from b8 b7 30
origin 0 0
from bp2 b2 90 0.8 "Ph"
color bp2
bond b2>bp2
from bp4 b4 90 0.8 "Ph"
color bp4
bond b4:bp4
from bp6 b6 90 0.8 "Ph"
color bp6
bond b6>bp6
from bp8 b8 90 0.8 "Ph"
color bp8
bond b8:bp8
text 7.2 -2.2 "syndiotactic: alternating" start
origin 0 -4.8
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from c7 c6 330
from c8 c7 30
origin 0 0
from cp2 c2 90 0.8 "Ph"
color cp2
bond c2>cp2
from cp4 c4 90 0.8 "Ph"
color cp4
bond c4>cp4
from cp6 c6 90 0.8 "Ph"
color cp6
bond c6:cp6
from cp8 c8 90 0.8 "Ph"
color cp8
bond c8>cp8
text 7.2 -4.6 "atactic: random" start
```

## Branched and cross-linked polymers

- **Branched:** the growth point **moves** to a different spot during polymerization, so side chains grow off the main chain.
- **Cross-linked:** **different chains are linked** to each other. Usually done **chemically after** the polymer is made (e.g. S–S bridges between rubber chains).

```mol
alt: Top: a long zigzag chain with two shorter side chains hanging off it, a branched polymer. Bottom: two long zigzag chains joined at two places by S–S bridges, a cross-linked polymer.
caption: Branches stay on one chain; cross-links join chains.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from a6 a5 30
from a7 a6 330
from a8 a7 30
from a9 a8 330
from a10 a9 30
from a11 a10 330
from a12 a11 30
origin 0 0
from ab1 a5 270
from ab2 ab1 330
from ab3 ab2 270
from ac1 a9 270
from ac2 ac1 210
from ac3 ac2 270
text 4.8 -2.8 "branched: side chains grow off the main chain" cap
origin 0 -4.4
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from b6 b5 30
from b7 b6 330
from b8 b7 30
from b9 b8 330
from b10 b9 30
from b11 b10 330
from b12 b11 30
origin 0 0
origin 0 -7.4
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from c5 c4 330
from c6 c5 30
from c7 c6 330
from c8 c7 30
from c9 c8 330
from c10 c9 30
from c11 c10 330
from c12 c11 30
origin 0 0
from s1 b3 270 0.7 "S"
from s2 s1 270 0.7 "S"
bond s2-c2
from s3 b9 270 0.7 "S"
from s4 s3 270 0.7 "S"
bond s4-c8
color s1 s2 s3 s4
text 4.8 -8.6 "cross-linked: S–S bridges join two chains" cap
```

## Crystalline vs amorphous

- **Crystalline regions** (crystallites): chains packed in order → polymer is **hard and durable**.
- **Amorphous regions:** the parts that are **not** crystalline.
- **Melt transition temperature (T<sub>m</sub>):** where **crystalline** regions become amorphous.
- **Glass transition temperature (T<sub>g</sub>):** where **non-crystalline** polymers become very soft.

## Homopolymers and copolymers

- **Homopolymer:** made from **one** kind of monomer.
- **[[Copolymer]]:** made from **two or more** kinds. Four patterns:

| Copolymer | Pattern |
|---|---|
| **alternating** | A B A B A B... |
| **block** | a run of A, then a run of B |
| **random** | no pattern |
| **graft** | B chains branch off an all-A backbone |

```mol
alt: Four rows of beads labeled A and B. Alternating: A B A B. Block: five A then five B. Random: an irregular mix. Graft: a straight chain of A beads with short chains of two B beads hanging below it.
caption: How two monomers can be arranged.

circle 0.0 -0.0 0.3
text 0.0 0.02 "A" bold
circle 0.62 -0.0 0.3
text 0.62 0.02 "B" bold
arrow 1.6 -0.0 2.8 -0.0
circle 3.4 -0.0 0.3
text 3.4 0.02 "A" bold
circle 4.02 -0.0 0.3
text 4.02 0.02 "B" bold
circle 4.64 -0.0 0.3
text 4.64 0.02 "A" bold
circle 5.26 -0.0 0.3
text 5.26 0.02 "B" bold
circle 5.88 -0.0 0.3
text 5.88 0.02 "A" bold
circle 6.5 -0.0 0.3
text 6.5 0.02 "B" bold
circle 7.12 -0.0 0.3
text 7.12 0.02 "A" bold
circle 7.74 -0.0 0.3
text 7.74 0.02 "B" bold
circle 8.36 -0.0 0.3
text 8.36 0.02 "A" bold
circle 8.98 -0.0 0.3
text 8.98 0.02 "B" bold
text 10.0 -0.1 "alternating" start

circle 0.0 -1.2 0.3
text 0.0 -1.18 "A" bold
circle 0.62 -1.2 0.3
text 0.62 -1.18 "B" bold
arrow 1.6 -1.2 2.8 -1.2
circle 3.4 -1.2 0.3
text 3.4 -1.18 "A" bold
circle 4.02 -1.2 0.3
text 4.02 -1.18 "A" bold
circle 4.64 -1.2 0.3
text 4.64 -1.18 "A" bold
circle 5.26 -1.2 0.3
text 5.26 -1.18 "A" bold
circle 5.88 -1.2 0.3
text 5.88 -1.18 "A" bold
circle 6.5 -1.2 0.3
text 6.5 -1.18 "B" bold
circle 7.12 -1.2 0.3
text 7.12 -1.18 "B" bold
circle 7.74 -1.2 0.3
text 7.74 -1.18 "B" bold
circle 8.36 -1.2 0.3
text 8.36 -1.18 "B" bold
circle 8.98 -1.2 0.3
text 8.98 -1.18 "B" bold
text 10.0 -1.3 "block" start

circle 0.0 -2.4 0.3
text 0.0 -2.38 "A" bold
circle 0.62 -2.4 0.3
text 0.62 -2.38 "B" bold
arrow 1.6 -2.4 2.8 -2.4
circle 3.4 -2.4 0.3
text 3.4 -2.38 "A" bold
circle 4.02 -2.4 0.3
text 4.02 -2.38 "A" bold
circle 4.64 -2.4 0.3
text 4.64 -2.38 "B" bold
circle 5.26 -2.4 0.3
text 5.26 -2.38 "A" bold
circle 5.88 -2.4 0.3
text 5.88 -2.38 "B" bold
circle 6.5 -2.4 0.3
text 6.5 -2.38 "B" bold
circle 7.12 -2.4 0.3
text 7.12 -2.38 "B" bold
circle 7.74 -2.4 0.3
text 7.74 -2.38 "A" bold
circle 8.36 -2.4 0.3
text 8.36 -2.38 "B" bold
circle 8.98 -2.4 0.3
text 8.98 -2.38 "A" bold
text 10.0 -2.5 "random" start

circle 0.0 -3.5999999999999996 0.3
text 0.0 -3.58 "A" bold
circle 0.62 -3.5999999999999996 0.3
text 0.62 -3.58 "B" bold
arrow 1.6 -3.5999999999999996 2.8 -3.5999999999999996
circle 3.4 -3.5999999999999996 0.3
text 3.4 -3.58 "A" bold
circle 4.02 -3.5999999999999996 0.3
text 4.02 -3.58 "A" bold
circle 4.64 -3.5999999999999996 0.3
text 4.64 -3.58 "A" bold
circle 5.26 -3.5999999999999996 0.3
text 5.26 -3.58 "A" bold
circle 5.88 -3.5999999999999996 0.3
text 5.88 -3.58 "A" bold
circle 6.5 -3.5999999999999996 0.3
text 6.5 -3.58 "A" bold
circle 7.12 -3.5999999999999996 0.3
text 7.12 -3.58 "A" bold
circle 7.74 -3.5999999999999996 0.3
text 7.74 -3.58 "A" bold
circle 8.36 -3.5999999999999996 0.3
text 8.36 -3.58 "A" bold
circle 8.98 -3.5999999999999996 0.3
text 8.98 -3.58 "A" bold
text 10.0 -3.6999999999999997 "graft" start
circle 4.64 -4.3 0.3
text 4.64 -4.28 "B" bold
circle 4.64 -4.92 0.3
text 4.64 -4.9 "B" bold
circle 6.5 -4.3 0.3
text 6.5 -4.28 "B" bold
circle 6.5 -4.92 0.3
text 6.5 -4.9 "B" bold
circle 8.36 -4.3 0.3
text 8.36 -4.28 "B" bold
circle 8.36 -4.92 0.3
text 8.36 -4.9 "B" bold
line 4.64 -3.9 4.64 -4.0
line 6.5 -3.9 6.5 -4.0
line 8.36 -3.9 8.36 -4.0
text 0 0.8 "A = monomer 1, B = monomer 2" num start
```

## Naming

- Most polymers go by **trade names**: Teflon, Kevlar, nylon...
- IUPAC accepts **"poly" + the monomer's name**: polyethylene, polystyrene, poly(vinyl chloride) (PVC). Use parentheses when the monomer name is more than one word.

```mol
alt: Acrylonitrile, CH2=CH–CN, becomes polyacrylonitrile, a repeat unit CH2–CH(CN). Tetrafluoroethylene, F2C=CF2, becomes poly(tetrafluoroethylene), a CF2–CF2 repeat unit, sold as Teflon.
caption: Poly + monomer name.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from ax a2 330 "CN"
color ax
origin 0 0
arrow 2.2 0.3 3.4 0.3
at bs1 3.6 0
from bc1 bs1 30
from bc2 bc1 330
from bs2 bc2 30
from bx bc1 90 0.8 "CN"
color bx
line 4.03 1.8 4.03 -0.4
line 4.03 1.8 4.18 1.8
line 4.03 -0.4 4.18 -0.4
line 5.77 1.8 5.77 -0.4
line 5.77 1.8 5.62 1.8
line 5.77 -0.4 5.62 -0.4
text 5.92 -0.55 "n" num start
text 1.0 -1.5 "acrylonitrile" cap
text 4.9 -1.5 "polyacrylonitrile" cap
origin 8.4 0
at c1 0 0
from c2 c1 0
bond c1=c2
from f1 c1 120 0.8 "F"
from f2 c1 240 0.8 "F"
from f3 c2 60 0.8 "F"
from f4 c2 300 0.8 "F"
color f1 f2 f3 f4
origin 0 0
arrow 10.4 0.3 11.6 0.3
at ds1 12.0 0
from dc1 ds1 30
from dc2 dc1 330
from ds2 dc2 30
from dx dc1 90 0.8 "F"
color dx
from dy dc1 270 0.8 "F"
color dy
line 12.43 1.8 12.43 -1.1
line 12.43 1.8 12.58 1.8
line 12.43 -1.1 12.58 -1.1
line 14.17 1.8 14.17 -1.1
line 14.17 1.8 14.02 1.8
line 14.17 -1.1 14.02 -1.1
text 14.32 -1.25 "n" num start
from dz dc2 90 0.8 "F"
from dw dc2 270 0.8 "F"
color dz dw
text 8.9 -1.5 "tetrafluoroethylene" cap
text 13.6 -1.7 "poly(tetrafluoroethylene), Teflon" cap
```

```quiz
- q: In a polymer chain, the side groups on the stereocenters alternate sides in a regular pattern. What is it called?
  choices:
    - text: isotactic
      why: Isotactic means all on the same side.
    - text: atactic
      why: Atactic means random, with no pattern.
    - text: syndiotactic
      ok: true
      why: Right. Syndiotactic polymers alternate their side groups regularly.
  steps:
    - "Isotactic: all same side. **Syndiotactic: alternating.** Atactic: random."
- q: A copolymer has a long run of monomer A, then a long run of monomer B. What kind of copolymer is it?
  choices:
    - text: block
      ok: true
      why: Right. A block copolymer has runs (blocks) of each monomer.
    - text: alternating
      why: Alternating is A B A B, one at a time.
    - text: graft
      why: A graft copolymer has B chains branching off an A backbone.
    - text: random
      why: Random has no pattern at all.
  steps:
    - "Alternating: ABAB. **Block: AAAA BBBB.** Random: no pattern. Graft: B branches on an A backbone."
```
