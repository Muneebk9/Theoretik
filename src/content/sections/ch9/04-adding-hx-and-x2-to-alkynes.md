---
unit: ch9
order: 4
slug: adding-hx-and-x2-to-alkynes
title: Adding H–X and X₂ to alkynes
summary: One or two equivalents of HX (Markovnikov), HBr with peroxide (anti-Markovnikov), and Cl2 or Br2.
status: draft
updated: 2026-12-08
---

## The big idea

An alkyne has **two** π bonds, so it can add **once** (giving an alkene) or **twice** (giving an alkane). The number of **equivalents** decides.

- The **second addition is slower**. The halogen added first pulls electron density away (inductive effect), so the new C=C is less nucleophilic.

## Hydrohalogenation (H–X, X = Cl, Br, I)

- **1 equiv:** **vinyl halide** (X on a C=C carbon).
- **2 equiv:** **geminal dihalide** (both X on the same carbon).
- **Markovnikov** either way: the halogens go to the **more substituted** carbon.

## Radical hydrobromination (HBr + ROOR, hν or heat)

- **Only HBr** works this way (as with alkenes).
- **Anti-Markovnikov:** the Br goes to the **less substituted** carbon.
- 1 equiv → vinyl halide (E and Z); 2 equiv → geminal dihalide.
- Goes through a **vinyl radical**.

```mol
alt: Top: propyne with one HBr gives 2-bromopropene, with Br on the middle carbon; a second HBr gives 2,2-dibromopropane. Bottom: propyne with HBr and a peroxide gives 1-bromopropene, with Br on the end carbon.
caption: Top: Markovnikov, one then two equivalents. Bottom: peroxide switches Br to the end carbon.
origin 0 0
at y1 0 0
from y2 y1 0
from y3 y2 0
bond y2#y3
origin 0 0
arrow 2.6 0 4.6 0
text 3.5999999999999996 0.4 "HBr" num
origin 5.8 0
at m2 0 0
from m1 m2 150
from m3 m2 30
bond m2=m3
from mb m2 270 0.9 "Br"
origin 0 0
text 5.8 -1.6 "Markovnikov vinyl bromide" cap
arrow 7.6 0 9.6 0
text 8.6 0.4 "HBr" num
origin 11.0 0
at n2 0 0
from n1 n2 180
from n3 n2 0
from nb n2 90 0.9 "Br"
from nc n2 270 0.9 "Br"
origin 0 0
text 11.0 -1.6 "geminal dibromide" cap
origin 0 -3.4
at v1 0 0
from v2 v1 0
from v3 v2 0
bond v2#v3
origin 0 0
arrow 2.6 -3.4 4.6 -3.4
text 3.5999999999999996 -3.0 "HBr, ROOR" num
text 3.5999999999999996 -3.85 "hν or heat" num
origin 5.4 -3.7
at r1 0 0
from r2 r1 30
from r3 r2 330
bond r2=r3
from rb r3 30 "Br"
origin 0 0
text 6.4 -5.0 "anti-Markovnikov (E + Z)" cap
```

## Halogenation (X<sub>2</sub>, X = Cl, Br, in CH<sub>2</sub>Cl<sub>2</sub>)

- **1 equiv:** a **dihalide alkene**, mostly **trans** (anti addition), but not exclusively.
- **2 equiv:** a **tetrahalide**.

```mol
alt: Propyne with one equivalent of bromine gives mainly (E)-1,2-dibromopropene, with the two bromines on opposite sides. A second equivalent gives 1,1,2,2-tetrabromopropane.
caption: One equivalent: mostly the trans dibromide. Two: all four Br's added.
origin 0 0
at v1 0 0
from v2 v1 0
from v3 v2 0
bond v2#v3
origin 0 0
arrow 2.6 0 4.6 0
text 3.5999999999999996 0.4 "Br_{2} (1 equiv)" num
origin 5.8 0
at x2 0 0
from x3 x2 0
bond x2=x3
from x1 x2 120 0.9
from xb x2 240 0.9 "Br"
from xc x3 60 0.9 "Br"
origin 0 0
text 6.3 -1.6 "mainly trans dibromide" cap
arrow 8.4 0 10.4 0
text 9.4 0.4 "Br_{2}" num
origin 11.2 0
at t1 0 0
from t2 t1 0
from t3 t2 0
from ta t2 90 0.9 "Br"
from tb t2 270 0.9 "Br"
from tc t3 90 0.9 "Br"
from td t3 270 0.9 "Br"
origin 0 0
text 12.2 -1.6 "tetrabromide" cap
```

```quiz
- q: Propyne reacts with 2 equivalents of HBr. What is the product?
  choices:
    - text: 1,2-dibromopropane
      why: H–Br adds H and Br, not two Br’s across the triple bond. Both Br’s end up on the same carbon.
    - text: 2-bromopropene
      why: That is the product after 1 equivalent. With 2 equivalents a second HBr adds to the C=C.
    - text: 1,1-dibromopropane
      why: Both Br’s do go on one carbon, but plain HBr is Markovnikov, so it’s the more substituted (middle) carbon.
    - text: 2,2-dibromopropane
      ok: true
      why: Right. Each HBr adds Markovnikov, so both Br’s end up on C2, giving a geminal dibromide.
  steps:
    - "First HBr: Markovnikov → 2-bromopropene (vinyl bromide)."
    - "Second HBr: Markovnikov again, on the same carbon."
    - "Product: **2,2-dibromopropane**, a geminal dibromide."
- q: But-1-yne reacts with 1 equivalent of HBr and a peroxide (ROOR) with light. What is the product?
  choices:
    - text: 2-bromobut-1-ene
      why: That is the Markovnikov product from HBr without a peroxide.
    - text: 1-bromobut-1-ene, as a mix of *E* and *Z*
      ok: true
      why: Right. The peroxide makes it radical and anti-Markovnikov, so Br goes on the end carbon. The vinyl radical gives both E and Z.
    - text: 1,1-dibromobutane
      why: Two Br’s on one carbon would take 2 equivalents. With 1 equivalent it stops at the alkene.
  steps:
    - "HBr + ROOR → radical, **anti-Markovnikov**: Br on the less substituted (end) carbon."
    - "1 equivalent → one addition → a vinyl bromide."
    - "Product: **1-bromobut-1-ene** (E and Z)."
```
