---
unit: ch23
order: 4
slug: palladium-cross-coupling
title: "Palladium cross-coupling: Stille, Suzuki and Negishi"
summary: The general cross-coupling reaction, the three-step palladium cycle, and the Stille, Suzuki and Negishi reactions.
status: draft
updated: 2026-12-08
---

## General reaction

- **R–M** (organometallic, the **nucleophile**) + **R<sub>1</sub>–X** (organohalide, the **electrophile**) → **R–R<sub>1</sub>**, with **[Pd] catalyst** and sometimes **additives** (often a base).
- R<sub>1</sub> = **aryl or vinyl**. X = Cl, Br, I, OTf.
- The Pd is bound to **ligands** (L), often PPh<sub>3</sub>.
- Great for making **Csp<sup>2</sup>–Csp<sup>2</sup>** bonds (aryl–aryl, aryl–vinyl).

## The catalytic cycle

1. **[[Oxidative addition]]:** Pd inserts into the R<sub>1</sub>–X bond. Pd is **oxidized**: Pd(0) → Pd(II).
2. **[[Transmetallation]]:** the R group moves from the organometallic (R–M) to Pd. M–X leaves. **No change** in oxidation state.
3. **[[Reductive elimination]]:** R and R<sub>1</sub> join → **R–R<sub>1</sub>** leaves. Pd is **reduced**: Pd(II) → Pd(0), ready to start again.

```mol
alt: A catalytic cycle. Pd(0) with two ligands, at the top, undergoes oxidative addition with R1–X to give R1–Pd(II)L2–X. Transmetallation with R–M swaps X for R, giving R1–Pd(II)L2–R and releasing M–X. Reductive elimination releases R–R1 and returns Pd(0)L2.
caption: Oxidative addition, transmetallation, reductive elimination.
text 0.0 2.3 "Pd^{0}L_{2}" bold
text 2.08 -1.3 "R_{1}–Pd^{II}L_{2}–X" bold
text -2.08 -1.3 "R_{1}–Pd^{II}L_{2}–R" bold
arc 0 0 2.4 68 -14
arc 0 0 2.4 -50 -130
arc 0 0 2.4 194 112
text 2.8000000000000003 1.8 "1. oxidative addition" bold start
text 2.8000000000000003 1.2 "R_{1}–X adds: Pd(0) → Pd(II)" num start
text -0.0 -3.2 "2. transmetallation" bold
text -0.0 -3.8 "R–M in, M–X out (no redox change)" num
text -2.8000000000000003 1.8 "3. reductive elimination" bold end
text -2.8000000000000003 1.2 "R–R_{1} leaves: Pd(II) → Pd(0)" num end
```

## Comparing the three

| Reaction | Organometallic (R–M) | Allowed R | Conditions | Making R–M |
|---|---|---|---|---|
| **[[Stille reaction]]** | organostannane, **R–SnBu<sub>3</sub>** | aryl, vinyl, allyl, benzylic. **Not** a plain alkyl chain | Pd(PPh<sub>3</sub>)<sub>4</sub> or Pd(OAc)<sub>2</sub> | R–MgX + **Bu<sub>3</sub>SnCl** |
| **[[Suzuki reaction]]** | organoboron, **R–B(Y)<sub>2</sub>** | alkyl, aryl, vinyl, allyl, benzylic | Pd(PPh<sub>3</sub>)<sub>4</sub> + **base required** | hydroboration of an alkyne with **HB(Y)<sub>2</sub>**, or R–MgX / R–Li + **B(OMe)<sub>3</sub>** |
| **[[Negishi reaction]]** | organozinc, **R–ZnX** (Zn can be swapped for Al) | alkyl, aryl, vinyl, allyl, benzylic | Pd(PPh<sub>3</sub>)<sub>4</sub> | R–MgX + **ZnBr<sub>2</sub>**, or R–X + **Zn** in Et<sub>2</sub>O |

- Boron "Y" groups come in several forms: **R–B(OH)<sub>2</sub>** (boronic acid), **R–BF<sub>3</sub>K**, or a boronate ester (B bonded to two O of a diol).

```mol
alt: Stille: tributyl(vinyl)stannane plus 4-bromotoluene with Pd(PPh3)4 gives 4-methylstyrene. The vinyl group replaces the bromine.
caption: Stille: Sn partner.
origin 0 0
at v1 0 0
from v2 v1 30
bond v1=v2
from vs v2 330 "SnBu3"
origin 0 0
text 1.0 -1.0 "tributyl(vinyl)stannane" cap
text 3.4 0.1 "+" bold
at b1 6.65 0.0
at b2 6.225 -0.736
at b3 5.375 -0.736
at b4 4.95 -0.0
at b5 5.375 0.736
at b6 6.225 0.736
bond b1=b2
bond b2-b3
bond b3=b4
bond b4-b5
bond b5=b6
bond b6-b1
from bm b1 0 0.85
from bx b4 180 0.85 "Br"
color bx
text 5.8 -1.4 "4-bromotoluene" cap
arrow 7.6 0.3 9.6 0.3
text 8.6 0.7 "Pd(PPh_{3})_{4}" num
at c1 13.25 0.0
at c2 12.825 -0.736
at c3 11.975 -0.736
at c4 11.55 -0.0
at c5 11.975 0.736
at c6 12.825 0.736
bond c1=c2
bond c2-c3
bond c3=c4
bond c4-c5
bond c5=c6
bond c6-c1
from cm c1 0 0.85
from cv1 c4 180 0.85
from cv2 cv1 120 0.85
bond cv1=cv2
mark cv1
text 12.4 -1.4 "4-methylstyrene" cap
```

```mol
alt: Suzuki: phenylboronic acid plus 4-bromotoluene with Pd(PPh3)4 and potassium carbonate gives 4-methylbiphenyl, two benzene rings joined by a new bond.
caption: Suzuki: B partner, base needed.
at a1 1.7 0.0
at a2 1.275 -0.736
at a3 0.425 -0.736
at a4 0.0 -0.0
at a5 0.425 0.736
at a6 1.275 0.736
bond a1=a2
bond a2-a3
bond a3=a4
bond a4-a5
bond a5=a6
bond a6-a1
from ab a1 0 0.85 "B(OH)2"
color ab
text 1.4 -1.4 "phenylboronic acid" cap
text 4.4 0.1 "+" bold
at b1 7.65 0.0
at b2 7.225 -0.736
at b3 6.375 -0.736
at b4 5.95 -0.0
at b5 6.375 0.736
at b6 7.225 0.736
bond b1=b2
bond b2-b3
bond b3=b4
bond b4-b5
bond b5=b6
bond b6-b1
from bm b1 0 0.85
from bx b4 180 0.85 "Br"
color bx
text 6.8 -1.4 "4-bromotoluene" cap
arrow 8.8 0.3 11.0 0.3
text 9.9 0.7 "Pd(PPh_{3})_{4}" num
text 9.9 -0.15000000000000002 "K_{2}CO_{3} (base)" num
at c1 13.45 0.0
at c2 13.025 -0.736
at c3 12.175 -0.736
at c4 11.75 -0.0
at c5 12.175 0.736
at c6 13.025 0.736
bond c1=c2
bond c2-c3
bond c3=c4
bond c4-c5
bond c5=c6
bond c6-c1
at d1 16.0 0.0
at d2 15.575 -0.736
at d3 14.725 -0.736
at d4 14.3 -0.0
at d5 14.725 0.736
at d6 15.575 0.736
bond d1=d2
bond d2-d3
bond d3=d4
bond d4-d5
bond d5=d6
bond d6-d1
bond c1-d4
from dm d1 0 0.85
mark c1 d4
text 13.9 -1.4 "4-methylbiphenyl" cap
```

```mol
alt: Negishi: butylzinc bromide plus iodobenzene with Pd(PPh3)4 gives butylbenzene. The butyl group is a plain alkyl chain, which the Negishi reaction allows.
caption: Negishi: Zn partner, alkyl R is fine.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ax a4 330 "ZnBr"
color ax
origin 0 0
text 1.8 -1.0 "butylzinc bromide" cap
text 5.0 0.1 "+" bold
at b1 7.45 0.0
at b2 7.025 -0.736
at b3 6.175 -0.736
at b4 5.75 -0.0
at b5 6.175 0.736
at b6 7.025 0.736
bond b1=b2
bond b2-b3
bond b3=b4
bond b4-b5
bond b5=b6
bond b6-b1
from bx b1 0 0.85 "I"
color bx
text 6.6 -1.4 "iodobenzene" cap
arrow 8.6 0.3 10.6 0.3
text 9.6 0.7 "Pd(PPh_{3})_{4}" num
at c1 12.85 0.0
at c2 12.425 -0.736
at c3 11.575 -0.736
at c4 11.15 -0.0
at c5 11.575 0.736
at c6 12.425 0.736
bond c1=c2
bond c2-c3
bond c3=c4
bond c4-c5
bond c5=c6
bond c6-c1
from cb1 c1 30 0.85
from cb2 cb1 330 0.85
from cb3 cb2 30 0.85
from cb4 cb3 330 0.85
mark cb1
text 12.6 -1.4 "butylbenzene (alkyl R works)" cap
```

```quiz
- q: What is the order of the three steps in a palladium cross-coupling cycle?
  choices:
    - text: transmetallation, oxidative addition, reductive elimination
      why: Pd(0) has to insert into the R_{1}–X bond first, before the R group can transfer to it.
    - text: oxidative addition, reductive elimination, transmetallation
      why: Both groups must be on Pd before they can join, so transmetallation comes before reductive elimination.
    - text: oxidative addition, transmetallation, reductive elimination
      ok: true
      why: Right. Pd(0) inserts into R_{1}–X, R moves over from R–M, then R–R_{1} leaves and Pd(0) is back.
  steps:
    - "1. **Oxidative addition**: Pd(0) → Pd(II) in R_{1}–Pd–X."
    - "2. **Transmetallation**: R moves from R–M to Pd."
    - "3. **Reductive elimination**: R–R_{1} leaves, Pd(II) → Pd(0)."
- q: Which organometallic partner is used in a Suzuki reaction?
  choices:
    - text: an organoboron compound, such as R–B(OH)_{2}
      ok: true
      why: Right. Suzuki couplings use boronic acids or boronate esters, with a base.
    - text: an organostannane, R–SnBu_{3}
      why: Tin reagents are for the Stille reaction.
    - text: an organozinc, R–ZnX
      why: Zinc reagents are for the Negishi reaction.
  steps:
    - "Stille: Sn. **Suzuki: B** (needs base). Negishi: Zn."
```
