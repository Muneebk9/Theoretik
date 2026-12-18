---
unit: ch23
order: 1
slug: grignard-organolithium-cuprates
title: Grignard, organolithium and cuprate reagents
summary: How to make R–MgX, R–Li and R2CuLi, and what each one does to carbonyls, epoxides, nitriles, CO2, acyl chlorides, enones and alkyl halides.
status: draft
updated: 2026-12-08
---

## Making the reagents

| Reagent | How to make it |
|---|---|
| **[[Grignard reagent]]**, R–MgX | R–X + **Mg**, in **Et<sub>2</sub>O** |
| **[[organolithium]]**, R–Li | R–X + **Li (2 eq.)** (LiX is the byproduct) |
| **[[organocuprate]]** (Gilman reagent), R<sub>2</sub>CuLi | R–Li + **CuX (0.5 eq.)**: two R groups share one Cu |

- X = a halogen (Cl, Br, I).

```mol
alt: 1-Bromobutane with magnesium in ether gives butylmagnesium bromide. 1-Bromobutane with two equivalents of lithium gives butyllithium and LiBr. Butyllithium with half an equivalent of copper iodide gives lithium dibutylcuprate, (CH3CH2CH2CH2)2CuLi.
caption: R–X → R–MgX or R–Li. Two R–Li + CuX → R₂CuLi.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ax a4 330 "Br"
origin 0 0
text 1.8 -1.0 "1-bromobutane" cap
arrow 4.0 0.3 6.0 0.3
text 5.0 0.7 "Mg" num
text 5.0 -0.15000000000000002 "Et_{2}O" num
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bx b4 330 "MgBr"
color bx
origin 0 0
text 8.8 -1.0 "butylmagnesium bromide (Grignard)" cap
origin 0 -2.6
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from cx c4 330 "Br"
origin 0 0
text 1.8 -3.6 "1-bromobutane" cap
arrow 4.0 -2.3 6.0 -2.3
text 5.0 -1.9 "Li (2 eq.)" num
text 5.0 -2.75 "− LiBr" num
origin 7.0 -2.6
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from dx d4 330 "Li"
color dx
origin 0 0
text 8.6 -3.6 "butyllithium" cap
text 1.8 -5.0 "butyllithium" bold
arrow 4.0 -4.9 6.0 -4.9
text 5.0 -4.5 "CuI (0.5 eq.)" num
text 8.8 -5.0 "(CH_{3}CH_{2}CH_{2}CH_{2})_{2}CuLi" bold
text 8.8 -5.8 "lithium dibutylcuprate (cuprate)" cap
```

## Grignard and organolithium reactions (review)

R–MgX and R–Li act the same way. Step 1 is the reagent, step 2 is **H<sub>3</sub>O<sup>+</sup>** workup.

| Electrophile | Product | Note |
|---|---|---|
| aldehyde or ketone | **alcohol** (2° from an aldehyde, 3° from a ketone) | R adds to the C=O carbon once |
| **ester** | **3° alcohol** with **two** new R groups | adds twice |
| **epoxide** | alcohol, R on the **less hindered** carbon | the C–O bond breaks there |
| **nitrile** | **ketone** | C≡N becomes C=O after H<sub>3</sub>O<sup>+</sup> |
| **CO<sub>2</sub>** | **carboxylic acid** | adds one carbon |

```mol
alt: Five reactions of phenylmagnesium bromide followed by acid workup. Cyclohexanone gives 1-phenylcyclohexan-1-ol. Ethyl acetate gives 1,1-diphenylethanol, with two phenyl groups added. Methyloxirane gives 1-phenylpropan-2-ol, with phenyl on the CH2 end of the epoxide. Acetonitrile gives acetophenone. Carbon dioxide gives benzoic acid.
caption: Same reagent, five different products.
origin 1.0 -0.3
ring k 0 0 6 90
from ks0 k1 90 0.85 "O"
origin 0 0
bond k1=ks0
text 1.0 -1.9 "cyclohexanone" cap
arrow 3.4 0.3 6.0 0.3
text 4.7 0.7 "1. PhMgBr" num
text 4.7 -0.15000000000000002 "2. H_{3}O^{+}" num
origin 8.4 -0.3
ring l 0 0 6 90
from ls0 l1 150 0.85 "HO"
from ls1 l1 30 0.85 "Ph"
origin 0 0
color ls1
text 8.4 -1.9 "1-phenylcyclohexan-1-ol (3° alcohol)" cap
origin 0 -3.8
at e1 0 0
from e2 e1 30
from eo e2 90 "O"
bond e2=eo
from ee e2 330 "O"
from e3 ee 30
from e4 e3 330
origin 0 0
text 1.2 -5.4 "ethyl acetate (ester)" cap
arrow 3.4 -3.5 6.0 -3.5
text 4.7 -3.1 "1. PhMgBr" num
text 4.7 -3.95 "2. H_{3}O^{+}" num
origin 7.4 -3.8
at f2 1 0
from fq f2 180 "Ph"
from fp f2 0 "Ph"
from fo f2 90 "OH"
from f1 f2 270 0.8
color fp fq
origin 0 0
text 8.4 -5.4 "adds twice: two Ph (3° alcohol)" cap
origin 0 -7.4
at g1 0 0
from g2 g1 0
at go 0.5 0.85 "O"
bond g1-go
bond g2-go
from gm g1 210
origin 0 0
text 1.2 -8.45 "methyloxirane (epoxide)" cap
arrow 3.4 -7.1000000000000005 6.0 -7.1000000000000005
text 4.7 -6.7 "1. PhMgBr" num
text 4.7 -7.550000000000001 "2. H_{3}O^{+}" num
origin 7.4 -7.4
at h1 0 0
from h2 h1 30
from ho h2 90 "OH"
from h3 h2 330
from hp h3 30 "Ph"
color hp
origin 0 0
text 8.4 -8.45 "1-phenylpropan-2-ol (Ph on the less hindered C)" cap
origin 0 -10.8
at n1 0 0
from n2 n1 30
from nn n2 0 "N"
bond n2#nn
origin 0 0
text 1.2 -12.4 "acetonitrile (nitrile)" cap
arrow 3.4 -10.5 6.0 -10.5
text 4.7 -10.1 "1. PhMgBr" num
text 4.7 -10.95 "2. H_{3}O^{+}" num
origin 7.4 -10.8
at q1 0 0
from q2 q1 30
from qo q2 90 "O"
bond q2=qo
from qp q2 330 "Ph"
color qp
origin 0 0
text 8.4 -12.4 "acetophenone (ketone)" cap
origin 0 -14.4
at c1 0 0 "O"
from c2 c1 0 "C"
from c3 c2 0 "O"
bond c1=c2
bond c2=c3
origin 0 0
text 1.2 -16.0 "carbon dioxide" cap
arrow 3.4 -14.1 6.0 -14.1
text 4.7 -13.7 "1. PhMgBr" num
text 4.7 -14.549999999999999 "2. H_{3}O^{+}" num
origin 7.4 -14.4
at b1 0 0 "Ph"
from b2 b1 30
from bo b2 90 "O"
bond b2=bo
from bh b2 330 "OH"
color b1
origin 0 0
text 8.4 -16.0 "benzoic acid (carboxylic acid)" cap
```

## Cuprate reactions (R<sub>2</sub>CuLi)

Cuprates are softer and less reactive. They add **one** R and stop.

| Electrophile | Product |
|---|---|
| **acyl chloride** | **ketone** (doesn't go on to the alcohol) |
| **α,β-unsaturated carbonyl** | **1,4-addition**: R goes on the **β-carbon** ([[conjugate addition]], Ch 21) |
| **alkyl halide** R<sub>1</sub>–CH<sub>2</sub>–X | **R<sub>1</sub>–CH<sub>2</sub>–R**: a new C–C bond (the new reaction in this chapter, Corey–House coupling) |

```mol
alt: Three reactions of lithium dimethylcuprate followed by acid workup. Butanoyl chloride gives pentan-2-one: the methyl replaces Cl and the ketone survives. Cyclohex-2-en-1-one gives 3-methylcyclohexan-1-one: the methyl goes on the beta carbon. Benzyl bromide gives ethylbenzene: the methyl replaces Br.
caption: Cuprates add one R: to acyl chlorides, to the β-carbon of enones, and to alkyl halides.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from ac a4 330 "Cl"
origin 0 0
text 1.2 -1.6 "butanoyl chloride" cap
arrow 4.0 0.3 6.6 0.3
text 5.3 0.7 "1. (CH_{3})_{2}CuLi" num
text 5.3 -0.15000000000000002 "2. H_{3}O^{+}" num
origin 7.8 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "O"
bond b4=bo
from bm b4 330
mark bm
origin 0 0
text 9.0 -1.6 "pentan-2-one (ketone, stops here)" cap
origin 1.2 -4.2
ring c 0 0 6 90
bond c2=c3
from cs0 c1 90 0.85 "O"
origin 0 0
bond c1=cs0
text 1.2 -5.8 "cyclohex-2-en-1-one" cap
arrow 4.0 -3.6 6.6 -3.6
text 5.3 -3.2 "1. (CH_{3})_{2}CuLi" num
text 5.3 -4.05 "2. H_{3}O^{+}" num
origin 9.2 -4.2
ring d 0 0 6 90
from ds0 d1 90 0.85 "O"
from ds1 d3 330 0.85
origin 0 0
bond d1=ds0
mark ds1
text 9.2 -5.8 "3-methylcyclohexan-1-one (1,4-addition)" cap
origin 0 -8.4
at e1 0 0 "Ph"
from e2 e1 30
from ex e2 330 "Br"
origin 0 0
text 1.2 -10.0 "benzyl bromide (alkyl halide)" cap
arrow 4.0 -8.1 6.6 -8.1
text 5.3 -7.699999999999999 "1. (CH_{3})_{2}CuLi" num
text 5.3 -8.549999999999999 "2. H_{3}O^{+}" num
origin 7.8 -8.4
at f1 0 0 "Ph"
from f2 f1 30
from f3 f2 330
mark f3
origin 0 0
text 9.0 -10.0 "ethylbenzene (new C–C bond)" cap
```

```quiz
- q: Lithium dimethylcuprate, (CH_{3})_{2}CuLi, reacts with 1-iodobutane. What is the product?
  choices:
    - text: pentane
      ok: true
      why: Right. The cuprate swaps the I for one CH_{3}, making a new C–C bond (Corey–House coupling).
    - text: octane
      why: That would join two butyl groups. The cuprate brings the CH_{3}.
    - text: butane
      why: Only protonation would give butane. The cuprate adds a carbon instead.
  steps:
    - "R_{2}CuLi + R_{1}–CH_{2}–X → R_{1}–CH_{2}–R."
    - "Butyl + CH_{3} → **pentane**."
- q: 2-Methyloxirane reacts with 1. CH_{3}MgBr, 2. H_{3}O^{+}. What is the product?
  choices:
    - text: 2-methylpropan-1-ol
      why: That would mean CH_{3} attacked the more substituted carbon. Grignards hit the less hindered one.
    - text: butan-1-ol
      why: The OH stays on the carbon that held the CH_{3} of the epoxide, which is C2 of the product.
    - text: butan-2-ol
      ok: true
      why: Right. CH_{3} adds to the CH_{2} of the epoxide, and the O ends up on the other carbon, CH_{3}CH(OH)CH_{2}CH_{3}.
  steps:
    - "Grignard + epoxide: R attacks the **less hindered** carbon (S_{N}2)."
    - "CH_{3} → the CH_{2}; OH stays on the CH(CH_{3})."
    - "Product: **butan-2-ol**."
```
