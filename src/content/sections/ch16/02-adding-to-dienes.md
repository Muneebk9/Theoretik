---
unit: ch16
order: 2
slug: adding-to-dienes
title: "Adding to dienes: 1,2 vs 1,4"
summary: Why conjugated dienes give two products with H–X, and which one wins at low and high temperature.
status: draft
updated: 2026-12-08
---

## Two products

- Conjugated dienes **always give a mixture** of a **1,2-product** and a **1,4-product** with electrophiles like H–X.
- Why: H<sup>+</sup> adds to the end carbon and makes an **allylic carbocation**. Its + charge is shared over **two** carbons by resonance, so X⁻ can attack either one.
  - **1,2-addition:** Markovnikov addition across **neighboring** carbons (C1–C2).
  - **1,4-addition:** addition to the **two ends** of the diene (C1–C4); the C=C moves to the middle.

```mol
alt: Isoprene, 2-methylbuta-1,3-diene, reacts with HBr. Protonation of the end carbon gives an allylic cation with two resonance forms: positive charge on the tertiary carbon, or on the end carbon with the double bond moved to the middle. Bromide attacking the tertiary carbon gives the 1,2-product, 3-bromo-3-methylbut-1-ene. Bromide attacking the end carbon gives the 1,4-product, 1-bromo-3-methylbut-2-ene.
caption: One cation, two places for Br⁻ to attack.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
bond a3=a4
from am a2 90
origin 0 0
text 1.3 -1.0 "isoprene" cap
arrow 2.9 0.3 4.3 0.3
text 3.5999999999999996 0.7 "H–Br" num
origin 4.8 0.9
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30
bond p3=p4
from pm p2 90
charge p2 + 150
origin 0 0
arrow 6.1 -0.1 6.1 -0.9 both
origin 4.8 -2.3
at q1 0 0
from q2 q1 30
from q3 q2 330
bond q2=q3
from q4 q3 30
from qm q2 90
charge q4 + 30
origin 0 0
text 6.1 -3.9 "allylic cation (two resonance forms)" cap
arrow 8.4 0.9 9.8 0.9
text 9.100000000000001 1.3 "Br⁻" num
arrow 8.4 -2.0 9.8 -2.0
text 9.100000000000001 -1.6 "Br⁻" num
origin 10.3 0.6
at r1 0 0
from r2 r1 30
from rb r2 90 "Br"
from rm r2 150
from r3 r2 330
from r4 r3 30
bond r3=r4
color rb
origin 0 0
text 11.6 -0.4 "1,2-product (kinetic)" cap
origin 10.3 -2.3
at s1 0 0
from s2 s1 30
from sm s2 90
from s3 s2 330
bond s2=s3
from s4 s3 30
from sb s4 330 "Br"
color sb
origin 0 0
text 11.8 -3.3 "1,4-product (thermodynamic)" cap
```

**Watch it step by step.** H⁺ adds to C1, the allylic cation's + is shared by C2 and C4 (resonance), and bromide adds at C4 to give the 1,4-product.

```widget
mechanism diene-hbr
```

## Kinetic vs thermodynamic product

| | 1,2-product | 1,4-product |
|---|---|---|
| Called the | [[kinetic product]] | [[thermodynamic product]] |
| Wins at | **low temperature** | **higher temperature** (at equilibrium) |
| Why | **forms faster**: Br⁻ is still right next to the carbon it just left | **more stable**: it has the **more substituted** C=C |

```quiz
- q: Buta-1,3-diene reacts with HBr at −80 °C. What is the major product?
  choices:
    - text: 3-bromobut-1-ene
      ok: true
      why: Right. At low temperature the faster-forming 1,2-product (kinetic) wins. Br^{−} adds to C2, right next to where the H went.
    - text: 1-bromobut-2-ene
      why: That is the 1,4-product (thermodynamic). It wins at higher temperature.
    - text: 2-bromobut-1-ene
      why: That would need Br on a C=C carbon. H^{+} adds to C1 to give an allylic cation, and Br^{−} adds to C2 or C4.
  steps:
    - "H^{+} adds to C1 → allylic cation with + shared by C2 and C4."
    - "Low temperature → **kinetic** (1,2) product, which forms faster."
    - "Major: **3-bromobut-1-ene**."
- q: At 40 °C the same reaction gives mostly 1-bromobut-2-ene, the 1,4-product. Why?
  choices:
    - text: It forms faster.
      why: The 1,2-product forms faster. At higher temperature the products can interconvert, so the more stable one builds up.
    - text: It has the more substituted, more stable C=C.
      ok: true
      why: Right. Its C=C is in the middle of the chain (disubstituted), while the 1,2-product has a monosubstituted C=C at the end.
    - text: Br^{−} is still sitting next to C2.
      why: That is why the 1,2-product forms fast at low temperature. It doesn’t explain the 1,4-product.
  steps:
    - "Higher temperature → equilibrium → the **thermodynamic** product wins."
    - "1,4-product: disubstituted C=C. 1,2-product: monosubstituted C=C."
    - "So the 1,4-product is **more stable** (more substituted C=C)."
```
