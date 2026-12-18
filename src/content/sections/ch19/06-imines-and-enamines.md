---
unit: ch19
order: 6
slug: imines-and-enamines
title: Imines and enamines
summary: Primary amines give imines, hydroxylamine and hydrazine give oximes and hydrazones, and secondary amines give enamines.
status: draft
updated: 2026-12-08
---

## 1° amines → imines

- C=O + **R–NH<sub>2</sub> (1° amine)**, TsOH (cat.) → **[[imine]]** (C=N–R).
- Goes through a **[[hemiaminal]]** (also called a carbinolamine): OH and NHR on the same carbon. Loss of H<sub>2</sub>O gives the C=N.
- **Reversible**: **remove H<sub>2</sub>O** (azeotropic distillation) → imine; **add H<sub>2</sub>O** → carbonyl.
- **Acid catalyzed** (TsOH or H<sub>2</sub>SO<sub>4</sub>), best at **pH 4–5**.
- Needs a **1° amine** (the N must have two H's to lose).

```mol
alt: Cyclohexanone with methylamine and catalytic tosic acid gives, reversibly, a hemiaminal with an OH and an NHCH3 on the same carbon. Loss of water gives the imine, with a C=N double bond to an N-methyl group.
caption: C=O → hemiaminal → C=N.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
arrow 2.6 0.3 4.8 0.3 eq
text 3.7 0.7 "CH_{3}NH_{2}" num
text 3.7 -0.15000000000000002 "TsOH (cat.)" num
origin 6.4 0
ring b 0 0 6 90
from bs0 b1 150 0.85 "HO"
from bs1 b1 30 0.85 "NHCH3"
origin 0 0
color bs1
text 6.4 -1.6 "hemiaminal" cap
arrow 8.3 0.3 10.3 0.3 eq
text 9.3 0.7 "− H_{2}O" num
origin 11.6 0
ring c 0 0 6 90
from cs0 c1 90 0.85 "N"
origin 0 0
bond c1=cs0
origin 11.6 0
from cm cs0 30
origin 0 0
color cs0
text 11.6 -1.6 "imine" cap
```

**Watch it step by step.** Six steps, all reversible. Follow the water that carries every proton:

```widget
mechanism imine-formation
```


## Oximes and hydrazones

- **Hydroxylamine (NH<sub>2</sub>OH)** → **[[oxime]]** (C=N–OH).
- **Hydrazine (H<sub>2</sub>NNH<sub>2</sub>)** → **[[hydrazone]]** (C=N–NH<sub>2</sub>).
- Same idea as imine formation, but these are **not reversible**.

```mol
alt: Propanal with hydroxylamine gives an oxime, CH3CH2CH=N–OH. Propanal with hydrazine gives a hydrazone, CH3CH2CH=N–NH2.
caption: Same C=N, different group on N.
origin 0 0
at p1 0 0
from p2 p1 30
from p3 p2 330
from po p3 30 "O"
bond p3=po
origin 0 0
text 1.2 -1.0 "propanal" cap
arrow 3.2 0.6 5.0 1.4
arrow 3.2 -0.4 5.0 -1.2
text 3.6 1.6 "NH_{2}OH" num
text 3.5 -1.4 "H_{2}NNH_{2}" num
origin 5.8 1.2
at q1 0 0
from q2 q1 30
from q3 q2 330
from qn q3 30 "N"
bond q3=qn
from qh qn 330 "OH"
color qn qh
origin 0 0
text 10.1 1.3 "oxime" start
origin 5.8 -1.8
at r1 0 0
from r2 r1 30
from r3 r2 330
from rn r3 30 "N"
bond r3=rn
from rh rn 330 "NH2"
color rn rh
origin 0 0
text 10.3 -1.7 "hydrazone" start
```

## 2° amines → enamines

- C=O + **R<sub>2</sub>NH (2° amine)**, TsOH (cat.) → **[[enamine]]**: an amine N on a C=C ("ene" + "amine").
- Also goes through a hemiaminal, but the N has **no H left** to make C=N, so an **α-H** is lost instead and the C=C forms.
- **Reversible** and **acid catalyzed**, like imines.
- The **more substituted alkene** is favored.
- Needs a **2° amine**.

```mol
alt: Cyclohexanone and pyrrolidine, a cyclic secondary amine, react reversibly with catalytic tosic acid and loss of water to give an enamine: a cyclohexene ring with the pyrrolidine nitrogen on one carbon of the C=C.
caption: A 2° amine gives C=C–N instead of C=N.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
text 2.5 0.1 "+" bold
at p1 3.8 -0.651 "N"
at p2 2.991 -0.063
at p3 3.3 0.888
at p4 4.3 0.888
at p5 4.609 -0.063
bond p1-p2
bond p2-p3
bond p3-p4
bond p4-p5
bond p5-p1
from ph p1 270 0.7 "H"
text 3.8 -2.2 "pyrrolidine" cap
arrow 5.4 0.3 7.6 0.3 eq
text 6.5 0.7 "TsOH (cat.)" num
text 6.5 -0.15000000000000002 "− H_{2}O" num
origin 9.2 -0.4
ring e 0 0 6 90
origin 0 0
bond e1=e2
at q1 9.2 1.449 "N"
at q2 8.391 2.037
at q3 8.7 2.988
at q4 9.7 2.988
at q5 10.009 2.037
bond q1-q2
bond q2-q3
bond q3-q4
bond q4-q5
bond q5-q1
bond e1-q1
color q1
mark e1 e2
text 9.2 -2.0 "enamine" cap
```

**Watch it step by step.** Steps 1–5 match the imine page; step 6 is where a 2° amine is different:

```widget
mechanism enamine-formation
```

```quiz
- q: Cyclohexanone and methylamine (CH_{3}NH_{2}) are heated with TsOH while water is removed. What forms?
  choices:
    - text: an enamine, with N on a C=C
      why: Enamines come from 2° amines. Methylamine is 1°, so it keeps enough H’s to form C=N.
    - text: an imine, C=N–CH_{3}
      ok: true
      why: Right. A 1° amine adds, then water is lost, giving a C=N bond.
    - text: only the hemiaminal
      why: The hemiaminal forms on the way, but with acid and water removal it loses H_{2}O.
  steps:
    - "1° amine + C=O, acid catalyst, remove H_{2}O → **imine**."
    - "Product: N-methylcyclohexanimine (C=N–CH_{3})."
- q: Which amine gives an enamine with cyclohexanone and TsOH?
  choices:
    - text: methylamine, CH_{3}NH_{2}
      why: A 1° amine gives an imine.
    - text: trimethylamine, (CH_{3})_{3}N
      why: A 3° amine has no N–H at all, so it can’t form a hemiaminal and lose water.
    - text: hydrazine, H_{2}NNH_{2}
      why: Hydrazine gives a hydrazone (C=N–NH_{2}).
    - text: pyrrolidine, a cyclic 2° amine
      ok: true
      why: Right. A 2° amine has no H left on N after adding, so an α-H is lost and a C=C forms.
  steps:
    - "Enamines need a **2° amine** (R_{2}NH)."
    - "Pyrrolidine is a 2° amine → enamine."
```
