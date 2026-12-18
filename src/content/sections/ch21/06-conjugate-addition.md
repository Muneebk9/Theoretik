---
unit: ch21
order: 6
slug: conjugate-addition
title: Conjugate addition
summary: Cuprate 1,4-additions, Michael donors and acceptors, the Robinson annulation and the Stork enamine synthesis.
status: draft
updated: 2026-12-08
---

## Cuprate additions

- **Dialkyl cuprates (R<sub>2</sub>CuLi)** add to the **β-carbon** of an **α,β-unsaturated carbonyl**: **[[conjugate addition]]** (1,4-addition).
- This forms an **enolate**, which can be:
  - protonated (**2. H<sub>2</sub>O, H<sup>+</sup>**), or
  - **trapped by an electrophile** (**2. R–X**): a second group goes on the α-carbon.

```mol
alt: Cyclopent-2-enone, with its beta carbon circled. Lithium dimethylcuprate then acid gives 3-methylcyclopentanone. Lithium dimethylcuprate then bromoethane gives 2-ethyl-3-methylcyclopentanone: methyl on the beta carbon and ethyl on the alpha carbon.
caption: R goes on the β-carbon. The enolate can pick up a second group.
at a1 1.0 0.551
at a2 1.809 -0.037
at a3 1.5 -0.988
at a4 0.5 -0.988
at a5 0.191 -0.037
bond a1-a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5-a1
from ao a1 90 0.85 "O"
bond a1=ao
bond a2=a3
mark a3
text 1.0 -1.7 "cyclopent-2-enone" cap
line 2.4 0.0 3.0 1.7
arrow 3.0 1.7 6.0 1.7
text 4.5 2.1 "1. (CH_{3})_{2}CuLi" num
text 4.5 1.25 "2. H_{2}O, H^{+}" num
at b1 7.6 2.251
at b2 8.409 1.663
at b3 8.1 0.712
at b4 7.1 0.712
at b5 6.791 1.663
bond b1-b2
bond b2-b3
bond b3-b4
bond b4-b5
bond b5-b1
from bo b1 90 0.85 "O"
bond b1=bo
from bm b3 306
color bm
text 9.6 1.6 "3-methylcyclopentanone (1,4-addition)" start
line 2.4 0.0 3.0 -1.7
arrow 3.0 -1.7 6.0 -1.7
text 4.5 -1.2999999999999998 "1. (CH_{3})_{2}CuLi" num
text 4.5 -2.15 "2. CH_{3}CH_{2}Br" num
at c1 7.6 -1.149
at c2 8.409 -1.737
at c3 8.1 -2.688
at c4 7.1 -2.688
at c5 6.791 -1.737
bond c1-c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5-c1
from co c1 90 0.85 "O"
bond c1=co
from cm c3 306
from ce1 c2 18
from ce2 ce1 78
color cm ce1 ce2
text 9.6 -1.8 "the enolate is trapped at the α-C" start
```

## Michael reaction

1. A **base** removes an H from the **[[Michael donor]]** → enolate.
2. The enolate adds to the **β-carbon** of the **[[Michael acceptor]]** (1,4-addition).
3. **H<sub>2</sub>O, H<sup>+</sup>** workup.

| Michael donors | Michael acceptors |
|---|---|
| enolates of **1,3-dicarbonyls** (diketones, malonic ester, acetoacetic ester) | **α,β-unsaturated** aldehydes and ketones |
| enolates of a C=O with a **CN** or **NO<sub>2</sub>** on the α-carbon | α,β-unsaturated **esters** and **amides** |
| **R<sub>2</sub>CuLi** | **CH<sub>2</sub>=CH–CN**, **CH<sub>2</sub>=CH–NO<sub>2</sub>** |

```mol
alt: Diethyl malonate, the donor, and but-3-en-2-one, the acceptor, with its beta carbon circled. Sodium ethoxide then acid gives diethyl 2-(3-oxobutyl)malonate: the malonate carbon is now bonded to the former beta carbon.
caption: The donor's carbon bonds to the acceptor's β-carbon.
origin 3.5 0
at ac 0 0
from a1 ac 150
from a1o a1 90 "O"
bond a1=a1o
from a1x a1 210 "O"
from a1e a1x 150
from a1f a1e 210
from a2 ac 30
from a2o a2 90 "O"
bond a2=a2o
from a2x a2 330 "O"
from a2e a2x 30
from a2f a2e 330
mark ac
origin 0 0
text 3.5 -1.0 "diethyl malonate (donor)" cap
text 7.6 0.1 "+" bold
origin 8.4 0
at v1 0 0
from v2 v1 330
from v3 v2 30
from v4 v3 330
bond v1=v2
from vo v3 90 "O"
bond v3=vo
mark v1
origin 0 0
text 9.7 -1.0 "but-3-en-2-one (acceptor)" cap
arrow 0.6 -4.0 3.6 -4.0
text 2.1 -3.6 "1. NaOCH_{2}CH_{3}" num
text 2.1 -4.45 "2. H_{2}O, H^{+}" num
origin 7.6 -3.4
at pc 0 0
from p1 pc 150
from p1o p1 90 "O"
bond p1=p1o
from p1x p1 210 "O"
from p1e p1x 150
from p1f p1e 210
from p2 pc 30
from p2o p2 90 "O"
bond p2=p2o
from p2x p2 330 "O"
from p2e p2x 30
from p2f p2e 330
mark pc
from c1 pc 270
from c2 c1 330
from c3 c2 270
from co c3 210 "O"
bond c3=co
from cm c3 330
color c1
origin 0 0
text 11.6 -5.0 "new C–C bond to the β-carbon" num start
```

**Watch it step by step.** Make the enolate, add to the β-carbon, then protonate:

```widget
mechanism michael-addition
```

## Robinson annulation

- **Two steps** in one pot (**NaOH, excess**): a **Michael addition**, then an **aldol condensation**.
- Builds a **new six-membered ring** containing an **α,β-unsaturated ketone**.

```mol
alt: Cyclohexanone plus but-3-en-2-one with excess sodium hydroxide and heat gives a fused bicyclic enone: a second six-membered ring, sharing an edge with the first, with a C=C conjugated to its ketone.
caption: Michael + aldol condensation = a new ring.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
mark a2
text 1.0 -1.6 "cyclohexanone" cap
text 2.5 0.1 "+" bold
origin 3.2 0
at v1 0 0
from v2 v1 330
from v3 v2 30
from v4 v3 330
bond v1=v2
from vo v3 90 "O"
bond v3=vo
origin 0 0
text 4.5 -1.0 "but-3-en-2-one" cap
arrow 6.4 0.3 8.4 0.3
text 7.4 0.7 "NaOH (excess)" num
text 7.4 -0.15000000000000002 "heat" num
origin 10.0 0
at x1 0 1
at x2 0.866 0.5
at x3 0.866 -0.5
at x4 0 -1
at x5 -0.866 -0.5
at x6 -0.866 0.5
at y1 1.732 1
at y2 2.598 0.5
at y3 2.598 -0.5
at y4 1.732 -1
bond x1-x2
bond x2-x3
bond x3-x4
bond x4-x5
bond x5-x6
bond x6-x1
bond x2=y1
bond y1-y2
bond y2-y3
bond y3-y4
bond y4-x3
from yo y2 30 "O"
bond y2=yo
mark x2 y1
origin 0 0
text 11.0 -1.6 "fused bicyclic enone" cap
```

**Watch the Robinson annulation step by step.** Follow one hydroxide as it moves protons on and off, and watch the new ring close.

```widget
mechanism robinson-annulation
```

## Stork enamine synthesis

1. Ketone + **2° amine** → **[[enamine]]** (Ch 19).
2. The enamine is the **nucleophile**: add a **Michael acceptor** or an **alkyl halide (R–X)**. Allylic and benzylic halides work best; with plain 1° halides nitrogen often attacks first, so yields are low.
3. **H<sub>2</sub>O, H<sup>+</sup>** turns it back into the ketone.

- Puts a group on the α-carbon **without using a strong base**.

```mol
alt: Cyclohexanone with pyrrolidine and catalytic acid gives an enamine. The enamine reacts with allyl bromide, and aqueous acid then gives 2-allylcyclohexanone.
caption: Enamine in, α-alkylated ketone out, no strong base needed.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
arrow 2.6 0.3 5.0 0.3
text 3.8 0.7 "1. pyrrolidine" num
text 3.8 -0.15000000000000002 "(cat. H^{+}, − H_{2}O)" num
origin 6.6 -0.4
ring e 0 0 6 90
origin 0 0
bond e1=e2
at q1 6.6 1.449 "N"
at q2 5.791 2.037
at q3 6.1 2.988
at q4 7.1 2.988
at q5 7.409 2.037
bond q1-q2
bond q2-q3
bond q3-q4
bond q4-q5
bond q5-q1
bond e1-q1
mark e2
text 6.6 -2.0 "enamine (nucleophile)" cap
arrow 8.4 0.3 11.4 0.3
text 9.9 0.7 "2. CH_{2}=CHCH_{2}Br" num
text 9.9 -0.15000000000000002 "3. H_{2}O, H^{+}" num
origin 12.8 0
ring k 0 0 6 90
from ks0 k1 90 0.85 "O"
origin 0 0
bond k1=ks0
from ke1 k2 330
from ke2 ke1 30
from ke3 ke2 330
bond ke2=ke3
color ke1 ke2 ke3
text 12.8 -1.6 "2-allylcyclohexanone" cap
```

**Step 1, step by step.** Making the enamine is the Ch 19 mechanism: pyrrolidine adds to the C=O, water leaves, and an α-H is lost:

```widget
mechanism enamine-formation
```

**Steps 2 and 3, step by step.** The enamine does S<sub>N</sub>2 on allyl bromide, then water undoes the enamine and gives back the ketone:

```widget
mechanism stork-enamine
```

```quiz
- q: Cyclohex-2-en-1-one reacts with 1. (CH_{3})_{2}CuLi, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: 1-methylcyclohex-2-en-1-ol
      why: That is 1,2-addition to the C=O, which a Grignard would do. Cuprates add to the β-carbon.
    - text: 2-methylcyclohexan-1-one
      why: C2 is the α-carbon. The cuprate adds to the β-carbon, C3.
    - text: 3-methylcyclohexan-1-one
      ok: true
      why: Right. The cuprate adds CH_{3} to the β-carbon (1,4-addition), and the enolate is protonated.
  steps:
    - "R_{2}CuLi + α,β-unsaturated ketone → **conjugate (1,4) addition** at the β-carbon."
    - "β-carbon = C3 → **3-methylcyclohexan-1-one**."
- q: A Robinson annulation is which two reactions in a row?
  choices:
    - text: a Michael addition, then an aldol condensation
      ok: true
      why: Right. The Michael addition joins the pieces, then an intramolecular aldol condensation closes a six-membered ring.
    - text: an aldol condensation, then a Michael addition
      why: The order is the other way. The Michael addition has to happen first to bring the two carbonyls into one molecule.
    - text: a Claisen condensation, then a Dieckmann cyclization
      why: Those are ester reactions that give β-keto esters. The Robinson annulation gives a cyclic α,β-unsaturated ketone.
  steps:
    - "Step 1: **Michael addition** (enolate to an α,β-unsaturated ketone)."
    - "Step 2: intramolecular **aldol condensation** → new six-membered ring with a C=C–C=O."
```
