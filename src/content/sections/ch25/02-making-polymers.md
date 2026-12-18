---
unit: ch25
order: 2
slug: making-polymers
title: Making polymers
summary: Chain-growth addition polymerization (radical, cationic, anionic) and step-growth condensation polymerization.
status: draft
updated: 2026-12-08
---

## Addition (chain-growth) polymers

- Made by **addition reactions across π bonds** (C=C).
- **[[Chain-growth polymer]]s:** monomers **don't** react with each other. They add **one at a time** to the end of a growing chain.
- Three types, named for what sits at the growing end:

| Type | Starter | Monomer needs | Why |
|---|---|---|---|
| **Radical** | peroxide **ROOR**, heat or hν | any C=C (R group) | a [[radical chain reaction]] (Ch 10) |
| **Cationic** | **acid: BF<sub>3</sub> + H<sub>2</sub>O** | an **EDG** on C=C: Me, OMe, NR<sub>2</sub> | the **carbocation must be stable**. 3° carbocations also work; **1° carbocations won't polymerize** |
| **Anionic** | **n-BuLi** | an **EWG** on C=C: CN, CO<sub>2</sub>R... | the **anion must be stable** |

```mol
alt: Three addition polymerizations. Vinyl chloride with a peroxide and heat or light gives poly(vinyl chloride) by a radical chain. 2-Methylpropene with BF3 and water gives polyisobutylene, with two methyls on every other carbon, by a cationic chain through tertiary carbocations. Acrylonitrile with n-butyllithium gives polyacrylonitrile by an anionic chain.
caption: Radical: any alkene. Cationic: needs an EDG. Anionic: needs an EWG.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from ax a2 330 "Cl"
color ax
origin 0 0
text 1.0 -1.0 "vinyl chloride" cap
arrow 2.6 0.3 5.0 0.3
text 3.8 0.7 "ROOR" num
text 3.8 -0.15000000000000002 "heat or hν" num
origin 5.6 -0.3
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from b6 b5 30
from b7 b6 330
from b8 b7 30
origin 0 0
from bp2 b2 90 0.8 "Cl"
color bp2
from bp4 b4 90 0.8 "Cl"
color bp4
from bp6 b6 90 0.8 "Cl"
color bp6
from bp8 b8 90 0.8 "Cl"
color bp8
text 8.6 -1.3 "radical: poly(vinyl chloride), PVC" cap
origin 0 -3.0
at c1 0 0
from c2 c1 30
bond c1=c2
from cx c2 330
from cy c2 90
origin 0 0
text 1.0 -4.0 "2-methylpropene" cap
arrow 2.6 -2.7 5.0 -2.7
text 3.8 -2.3000000000000003 "BF_{3}, H_{2}O" num
text 3.8 -3.1500000000000004 "(acid)" num
origin 5.6 -3.3
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from d5 d4 330
from d6 d5 30
from d7 d6 330
from d8 d7 30
origin 0 0
from dp2 d2 90 0.7
from dp4 d4 90 0.7
from dp6 d6 90 0.7
from dp8 d8 90 0.7
from dq2 d2 270 0.7
from dq4 d4 270 0.7
from dq6 d6 270 0.7
from dq8 d8 270 0.7
text 8.6 -4.4 "cationic: polyisobutylene (3° cation)" cap
origin 0 -6.4
at e1 0 0
from e2 e1 30
bond e1=e2
from ex e2 330 "CN"
color ex
origin 0 0
text 1.0 -7.4 "acrylonitrile" cap
arrow 2.6 -6.1 5.0 -6.1
text 3.8 -5.699999999999999 "n-BuLi" num
text 3.8 -6.55 "(anion starter)" num
origin 5.6 -6.7
at f1 0 0
from f2 f1 30
from f3 f2 330
from f4 f3 30
from f5 f4 330
from f6 f5 30
from f7 f6 330
from f8 f7 30
origin 0 0
from fp2 f2 90 0.8 "CN"
color fp2
from fp4 f4 90 0.8 "CN"
color fp4
from fp6 f6 90 0.8 "CN"
color fp6
from fp8 f8 90 0.8 "CN"
color fp8
text 8.6 -7.7 "anionic: polyacrylonitrile" cap
```

## Condensation (step-growth) polymers

- Two monomers undergo a **condensation**: an addition followed by **loss of a small molecule**, often **H<sub>2</sub>O**.
- Usually two monomers with **two reactive ends** each (diacid + diol → polyester, diacid + diamine → polyamide).

```mol
alt: Hexanedioic acid, a six-carbon chain with CO2H at both ends, plus hexane-1,6-diamine, a six-carbon chain with NH2 at both ends. With heat and loss of water they join into nylon-6,6: a repeat unit of NH–(CH2)6–NH–CO–(CH2)4–CO in brackets with subscript n. The amide N–C=O link is highlighted.
caption: Each new amide bond releases one H₂O.
origin 0 0
at a0 0 0 "HO"
from a1 a0 30
from ao1 a1 90 "O"
bond a1=ao1
from a2 a1 330
from a3 a2 30
from a4 a3 330
from a5 a4 30
from a6 a5 330
from ao2 a6 270 "O"
bond a6=ao2
from a7 a6 30 "OH"
origin 0 0
text 2.6 -1.7 "hexanedioic acid" cap
text 7.6 0.1 "+" bold
origin 9.0 0
at b0 0 0 "H2N"
from b1 b0 30
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from b6 b5 330
from b7 b6 30 "NH2"
origin 0 0
text 11.6 -1.0 "hexane-1,6-diamine" cap
arrow 5.0 -3.0 7.4 -3.0
text 6.2 -2.6 "heat" num
text 6.2 -3.45 "− H_{2}O" num
origin 0.6 -5.0
at n0 0 0
from n1 n0 30 "N"
from nh n1 90 0.7 "H"
from n2 n1 330
from n3 n2 30
from n4 n3 330
from n5 n4 30
from n6 n5 330
from n7 n6 30
from n8 n7 330 "N"
from nh2 n8 270 0.7 "H"
from n9 n8 30
from no1 n9 90 "O"
bond n9=no1
from n10 n9 330
from n11 n10 30
from n12 n11 330
from n13 n12 30
from n14 n13 330
from no2 n14 90 "O"
bond n14=no2
from n15 n14 30
color n1 n8 no1 no2
mark n8 n9
origin 0 0
line 1.03 -3.5 1.03 -6.1
line 1.03 -3.5 1.18 -3.5
line 1.03 -6.1 1.18 -6.1
line 13.16 -3.5 13.16 -6.1
line 13.16 -3.5 13.01 -3.5
line 13.16 -6.1 13.01 -6.1
text 13.31 -6.25 "n" num start
text 6.6 -7.0 "nylon-6,6: amide bonds join the monomers (step-growth)" cap
```

- **[[Step-growth polymer]]s:** monomers react **with each other** to make short chains (**oligomers**), and oligomers then **join** into polymers.

```mol
alt: Beads labeled A and B. Single A and B monomers pair up into short chains of three or four beads, the oligomers. The oligomers then join end to end into one long alternating A–B chain, the polymer.
caption: Chain-growth adds one monomer at a time; step-growth joins pieces of any size.

circle 0.0 0 0.3
text 0.0 0.02 "A" bold
circle 0.62 0 0.3
text 0.62 0.02 "B" bold
circle 0.3 -0.7 0.3
text 0.3 -0.68 "B" bold
circle 0.92 -0.7 0.3
text 0.92 -0.68 "A" bold
circle -0.2 -1.4 0.3
text -0.2 -1.38 "A" bold
circle 0.42 -1.4 0.3
text 0.42 -1.38 "B" bold
text 0.4 -2.4 "monomers" cap
arrow 2.0 -0.7 3.4 -0.7
circle 4.0 0 0.3
text 4.0 0.02 "A" bold
circle 4.62 0 0.3
text 4.62 0.02 "B" bold
circle 5.24 0 0.3
text 5.24 0.02 "A" bold
circle 4.0 -0.7 0.3
text 4.0 -0.68 "B" bold
circle 4.62 -0.7 0.3
text 4.62 -0.68 "A" bold
circle 5.24 -0.7 0.3
text 5.24 -0.68 "B" bold
circle 4.0 -1.4 0.3
text 4.0 -1.38 "A" bold
circle 4.62 -1.4 0.3
text 4.62 -1.38 "B" bold
circle 5.24 -1.4 0.3
text 5.24 -1.38 "A" bold
circle 5.86 -1.4 0.3
text 5.86 -1.38 "B" bold
text 5.0 -2.4 "oligomers (short chains)" cap
arrow 7.0 -0.7 8.4 -0.7
circle 9.0 -0.7 0.3
text 9.0 -0.68 "A" bold
circle 9.62 -0.7 0.3
text 9.62 -0.68 "B" bold
circle 10.24 -0.7 0.3
text 10.24 -0.68 "A" bold
circle 10.86 -0.7 0.3
text 10.86 -0.68 "B" bold
circle 11.48 -0.7 0.3
text 11.48 -0.68 "A" bold
circle 12.1 -0.7 0.3
text 12.1 -0.68 "B" bold
circle 12.72 -0.7 0.3
text 12.72 -0.68 "A" bold
circle 13.34 -0.7 0.3
text 13.34 -0.68 "B" bold
circle 13.96 -0.7 0.3
text 13.96 -0.68 "A" bold
circle 14.58 -0.7 0.3
text 14.58 -0.68 "B" bold
text 11.8 -2.4 "polymer (oligomers join)" cap
```

```quiz
- q: Which monomer is best suited to cationic polymerization (BF_{3} + H_{2}O)?
  choices:
    - text: ethylene, CH_{2}=CH_{2}
      why: Adding H^{+} to ethylene gives a 1° carbocation, which is too unstable to polymerize.
    - text: acrylonitrile, CH_{2}=CH–CN
      why: CN is an EWG. It would destabilize a carbocation, but it suits anionic polymerization.
    - text: 2-methylpropene, CH_{2}=C(CH_{3})_{2}
      ok: true
      why: Right. Its two methyls (EDGs) make the growing carbocation 3° and stable.
  steps:
    - "Cationic polymerization needs a stable carbocation → an **EDG** on the C=C."
    - "**2-Methylpropene** gives a 3° cation."
- q: A diacid and a diol join, losing water at each link. What kind of polymer forms?
  choices:
    - text: a chain-growth polyester
      why: Losing a small molecule at each link is condensation, which is step-growth.
    - text: a step-growth polyester
      ok: true
      why: Right. Each acid–alcohol link is an ester made by condensation, and short chains join into longer ones.
    - text: a step-growth polyamide
      why: A polyamide needs a diamine. A diol gives ester links.
  steps:
    - "Condensation (lose H_{2}O) → **step-growth** polymer."
    - "Acid + alcohol → ester link → **polyester**."
```
