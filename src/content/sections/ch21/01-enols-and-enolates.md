---
unit: ch21
order: 1
slug: enols-and-enolates
title: Enols and enolates
summary: Substitution at the α-carbon, keto–enol tautomers, enolates from strong bases, and kinetic versus thermodynamic enolates.
status: draft
updated: 2026-12-08
---

## The idea

- This chapter is about **substitution at the α-carbon** (the carbon next to C=O).
- Label the chain from the C=O: **α**, then **β**, then **γ**.
- A **base** removes an **α-H** (pK<sub>a</sub> 18–20) → an anion → it attacks an **electrophile (E<sup>+</sup>)** → E ends up on the α-carbon.

```mol
alt: Pentan-3-one with its two alpha carbons circled and the beta carbons labeled. A base reversibly removes an alpha hydrogen to give an enolate, drawn with the negative charge on the alpha carbon. The enolate attacks an electrophile E+, giving a ketone with E on the alpha carbon.
caption: α-H off, electrophile on.
origin 0 0
at p1 0 0
from p2 p1 330
from p3 p2 30
from p4 p3 330
from p5 p4 30
from po p3 90 "O"
bond p3=po
mark p2 p4
origin 0 0
text 0.87 -1.1 "α" num
text 2.6 -1.1 "α" num
text 0 -0.6 "β" num
text 3.46 -0.6 "β" num
arrow 4.2 0.3 6.0 0.3 eq
text 5.1 0.7 "base" num
origin 6.8 0
at q1 0 0
from q2 q1 330
from q3 q2 30
from q4 q3 330
from q5 q4 30
from qo q3 90 "O"
bond q3=qo
charge q2 - 270
color q2
origin 0 0
text 8.5 -1.3 "enolate (C⁻ form)" cap
arrow 11.0 0.3 12.6 0.3
text 11.8 0.7 "E^{+}" num
origin 13.4 0
at r1 0 0
from r2 r1 330
from r3 r2 30
from r4 r3 330
from r5 r4 30
from ro r3 90 "O"
bond r3=ro
from re r2 270 "E"
color re
origin 0 0
text 15.1 -2.4 "α-substituted" cap
```

## Enols

- A ketone and its **[[enol]]** (OH on a C=C) are **[[tautomers]]**: constitutional isomers that differ in **where a double bond and an H** sit.
- Tautomers are **in equilibrium** with each other. **Catalytic acid or base** speeds it up.

## Enolates

- A **strong base** (**NaH** or **LDA**) removes the α-H → **[[enolate]]**.
- With strong bases, the equilibrium **favors the negatively charged enolate**.
- The enolate has **two resonance forms**: − on **O** (C=C–O<sup>−</sup>) and − on the **α-carbon** (C<sup>−</sup>–C=O).

```mol
alt: Top: cyclohexanone and its enol, cyclohex-1-en-1-ol, in equilibrium with catalytic acid or base. Bottom: cyclohexanone with LDA or NaH gives the enolate, shown as two resonance forms, one with the negative charge on oxygen and a C=C, and one with the negative charge on the alpha carbon and a C=O.
caption: Enol: neutral tautomer. Enolate: the anion from a strong base.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "ketone" cap
arrow 2.6 0.3 5.0 0.3 eq
text 3.8 0.7 "cat. acid" num
text 3.8 -0.15000000000000002 "or base" num
origin 6.6 0
ring b 0 0 6 90
from bs0 b1 90 0.85 "OH"
origin 0 0
bond b1=b2
color bs0
text 6.6 -1.6 "enol (tautomer)" cap
origin 1.0 -4.2
ring c 0 0 6 90
from cs0 c1 90 0.85 "O"
origin 0 0
bond c1=cs0
text 1.0 -5.8 "ketone" cap
arrow 2.6 -3.9 5.0 -3.9
text 3.8 -3.5 "LDA or NaH" num
text 3.8 -4.35 "(strong base)" num
origin 6.6 -4.2
ring d 0 0 6 90
from ds0 d1 90 0.85 "O"
origin 0 0
bond d1=d2
charge ds0 - 30
color ds0
arrow 8.2 -4.2 9.8 -4.2 both
origin 11.4 -4.2
ring e 0 0 6 90
from es0 e1 90 0.85 "O"
origin 0 0
bond e1=es0
charge e2 - 330
color e2
text 9.0 -5.8 "enolate: two resonance forms" cap
```

## Kinetic vs thermodynamic enolates

- An **unsymmetrical ketone** can lose an H from either α-carbon → **two possible enolates**.

| Conditions | Enolate | Which α-H |
|---|---|---|
| **strong, bulky base, low temperature** (LDA, −78 °C) | **[[kinetic enolate]]** | the **less substituted** α-C (less hindered, removed fastest) |
| **strong, non-bulky base, higher temperature** (NaH, 25 °C) | **[[thermodynamic enolate]]** | the **more substituted** α-C (more substituted C=C, more stable) |

```mol
alt: 2-Methylcyclohexanone. With LDA at −78 °C it gives the kinetic enolate, whose C=C goes toward the unsubstituted alpha carbon. With NaH at 25 °C it gives the thermodynamic enolate, whose C=C goes toward the carbon bearing the methyl group.
caption: Same ketone, two enolates.
origin 1.0 -0.3
ring m 0 0 6 90
from ms0 m1 90 0.85 "O"
origin 0 0
bond m1=ms0
from mm m6 150
text 1.0 -1.9 "2-methylcyclohexanone" cap
line 2.8 0.0 3.4 1.7
arrow 3.4 1.7 6.0 1.7
text 4.7 2.1 "1. LDA, −78 °C" num
origin 8.0 1.4
ring k 0 0 6 90
from ks0 k1 90 0.85 "O"
origin 0 0
bond k1=k2
charge ks0 - 30
from km k6 150
mark k2
text 9.8 1.6 "kinetic enolate (less substituted C=C)" start
line 2.8 0.0 3.4 -1.7
arrow 3.4 -1.7 6.0 -1.7
text 4.7 -1.2999999999999998 "1. NaH, 25 °C" num
origin 8.0 -2.0
ring t 0 0 6 90
from ts0 t1 90 0.85 "O"
origin 0 0
bond t1=t6
charge ts0 - 30
from tm t6 150
mark t6
text 9.8 -1.8 "thermodynamic enolate (more substituted C=C)" start
```

```quiz
- q: 2-Methylcyclohexanone is treated with LDA at −78 °C. Which α-H is removed?
  choices:
    - text: the H on C2, the carbon that holds the CH_{3}
      why: That gives the more substituted (thermodynamic) enolate, favored with NaH at 25 °C.
    - text: an H on C6, the CH_{2} on the other side of the C=O
      ok: true
      why: Right. LDA is bulky and fast at low temperature, so it takes the less hindered H, giving the kinetic enolate.
    - text: an H of the CH_{3} group
      why: The CH_{3} is on the β-carbon, not the α-carbon, so its H’s aren’t acidic.
  steps:
    - "Strong, bulky base + low temperature → **kinetic enolate**."
    - "Kinetic = the **less substituted** α-carbon: C6."
- q: How are a ketone and its enol related?
  choices:
    - text: They are resonance forms of one molecule.
      why: Resonance forms move only electrons. Here an H atom moves too, so they are different molecules.
    - text: They are enantiomers.
      why: Enantiomers have the same connectivity. A ketone and its enol are connected differently.
    - text: They are tautomers, in equilibrium with each other.
      ok: true
      why: Right. They differ in where a double bond and an H sit, and acid or base speeds up the switch.
  steps:
    - "Keto ⇌ enol: an H moves from the α-C to O, and the C=O becomes C=C."
    - "Constitutional isomers in equilibrium like this are **tautomers**."
```
