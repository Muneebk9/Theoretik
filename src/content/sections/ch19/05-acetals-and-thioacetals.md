---
unit: ch19
order: 5
slug: acetals-and-thioacetals
title: Acetals and thioacetals
summary: Adding alcohols and thiols to C=O, pushing the equilibrium with water removal, and what thioacetals are good for.
status: draft
updated: 2026-12-08
---

## Alcohols → acetals

- C=O + **2 R–OH**, **acid catalyst** (TsOH or H<sub>2</sub>SO<sub>4</sub>) → **[[acetal]]**: **two OR groups on one carbon**.
- Goes through a **[[hemiacetal]]** (one OH and one OR on the same carbon).
- **Reversible**, so you choose the direction:
  - **Remove H<sub>2</sub>O** → acetal forms (azeotropic distillation, toluene or benzene at reflux).
  - **Add H<sub>2</sub>O** (with acid) → back to the carbonyl.

```mol
alt: Cyclohexanone with methanol and catalytic tosic acid gives, reversibly, a hemiacetal with an OH and an OCH3 on the same carbon. A second methanol adds with loss of water to give the acetal, with two OCH3 groups on that carbon.
caption: C=O → hemiacetal → acetal. Every step is reversible.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
arrow 2.6 0.3 4.8 0.3 eq
text 3.7 0.7 "CH_{3}OH" num
text 3.7 -0.15000000000000002 "TsOH (cat.)" num
origin 6.4 0
ring b 0 0 6 90
from bs0 b1 150 0.85 "HO"
from bs1 b1 30 0.85 "OCH3"
origin 0 0
color bs1
text 6.4 -1.6 "hemiacetal" cap
arrow 8.3 0.3 10.5 0.3 eq
text 9.4 0.7 "CH_{3}OH" num
text 9.4 -0.15000000000000002 "− H_{2}O" num
origin 12.0 0
ring c 0 0 6 90
from cs0 c1 150 0.85 "H3C{O}"
from cs1 c1 30 0.85 "OCH3"
origin 0 0
color cs0 cs1
text 12.0 -1.6 "acetal" cap
```

**Watch it step by step.** Seven steps, all reversible: the hemiacetal forms first, then water leaves and a second methanol adds:

```widget
mechanism acetal-formation
```

- A **diol** (such as ethylene glycol, HOCH<sub>2</sub>CH<sub>2</sub>OH) gives a **cyclic acetal** in one molecule.

```mol
alt: Pentan-3-one reacts reversibly with ethylene glycol and catalytic tosic acid, with loss of water, to give a cyclic acetal: a five-membered ring with two oxygens on the former carbonyl carbon, which still carries both ethyl groups.
caption: A diol gives a ring.
origin 0 0
at k1 0 0
from k2 k1 330
from k3 k2 30
from k4 k3 330
from k5 k4 30
from ko k3 90 "O"
bond k3=ko
origin 0 0
text 1.7 -1.0 "pentan-3-one" cap
arrow 4.2 0.3 7.4 0.3 eq
text 5.800000000000001 0.7 "HOCH_{2}CH_{2}OH" num
text 5.800000000000001 -0.15000000000000002 "TsOH (cat.), − H_{2}O" num
at d1 9.2 0.551
at d2 10.009 -0.037 "O"
at d3 9.7 -0.988
at d4 8.7 -0.988
at d5 8.391 -0.037 "O"
bond d1-d2
bond d2-d3
bond d3-d4
bond d4-d5
bond d5-d1
origin 9.2 -0.3
from e1 d1 150
from e2 e1 90
from e3 d1 30
from e4 e3 90
color d2 d5
origin 0 0
text 9.2 -1.6 "cyclic acetal" cap
```

## Azeotropic distillation

- An **[[azeotrope]]** is a liquid mixture that boils at **one constant temperature** and keeps the same composition as it distills.
- **Water/toluene** and **water/benzene** are common azeotropes. Refluxing the reaction in toluene carries water out as it forms.
- A **Dean–Stark apparatus** collects that water so it is removed continuously.

## Thiols → thioacetals

- Same reaction with **R–SH** and TsOH (cat.) → **[[thioacetal]]** (two SR groups on one carbon).
- **Deprotection** (back to C=O): **Hg(OAc)<sub>2</sub>, H<sub>2</sub>O** or **Hg(OAc)<sub>2</sub>, H<sub>2</sub>SO<sub>4</sub>**.
- **Desulfurization** with **Raney nickel (Raney Ni)**: both C–S bonds become C–H → the C=O ends up as a **CH<sub>2</sub>** (an alkane).

```mol
alt: Cyclopentanone with methanethiol and catalytic tosic acid gives a thioacetal with two SCH3 groups on one ring carbon. Mercury acetate and water turn it back into cyclopentanone. Raney nickel removes both sulfur groups, giving cyclopentane.
caption: A thioacetal can go back to C=O or all the way to CH₂.
at a1 1.0 0.851
at a2 1.809 0.263
at a3 1.5 -0.688
at a4 0.5 -0.688
at a5 0.191 0.263
bond a1-a2
bond a2-a3
bond a3-a4
bond a4-a5
bond a5-a1
from ao a1 90 0.85 "O"
bond a1=ao
text 1.0 -1.4 "cyclopentanone" cap
arrow 2.4 0.3 4.8 0.3
text 3.5999999999999996 0.7 "CH_{3}SH" num
text 3.5999999999999996 -0.15000000000000002 "TsOH (cat.)" num
at t1 6.4 0.851
at t2 7.209 0.263
at t3 6.9 -0.688
at t4 5.9 -0.688
at t5 5.591 0.263
bond t1-t2
bond t2-t3
bond t3-t4
bond t4-t5
bond t5-t1
origin 6.4 0
from s1 t1 150 "S"
from m1 s1 90
from s2 t1 30 "S"
from m2 s2 90
color s1 s2
origin 0 0
text 6.4 -1.4 "thioacetal" cap
arrow 8.0 0.9 9.8 1.9
arrow 8.0 -0.7 9.8 -1.7
text 9.1 2.4 "Hg(OAc)_{2}, H_{2}O" num
text 9.3 -0.7 "Raney Ni" num start
at b1 11.2 2.451
at b2 12.009 1.863
at b3 11.7 0.912
at b4 10.7 0.912
at b5 10.391 1.863
bond b1-b2
bond b2-b3
bond b3-b4
bond b4-b5
bond b5-b1
from bo b1 90 0.85 "O"
bond b1=bo
text 12.4 1.4 "ketone back" start
at c1 11.2 -1.549
at c2 12.009 -2.137
at c3 11.7 -3.088
at c4 10.7 -3.088
at c5 10.391 -2.137
bond c1-c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5-c1
text 12.4 -2.6 "cyclopentane (C=O → CH_{2})" start
```

```quiz
- q: An aldehyde, methanol and TsOH are refluxed in toluene with a Dean–Stark trap. Why the trap?
  choices:
    - text: To remove water, pushing the reversible reaction toward the acetal.
      ok: true
      why: Right. Acetal formation is reversible. Taking water out as it forms drives it forward.
    - text: To add water, which the acetal needs to form.
      why: Adding water does the opposite. It turns the acetal back into the carbonyl.
    - text: To remove the acid catalyst after it reacts.
      why: TsOH is a catalyst. It isn’t used up, and the trap collects water.
  steps:
    - "C=O + 2 ROH ⇌ acetal + H_{2}O (acid catalyst)."
    - "Remove H_{2}O (azeotrope with toluene, Dean–Stark) → **acetal forms**."
- q: Cyclohexanone is treated with 1. HSCH_{2}CH_{2}SH, TsOH, 2. Raney Ni. What is the product?
  choices:
    - text: cyclohexanol
      why: Raney Ni doesn’t leave an OH. It replaces both C–S bonds with C–H bonds.
    - text: cyclohexane
      ok: true
      why: Right. The thioacetal forms first, and Raney Ni turns both C–S bonds into C–H, so C=O becomes CH_{2}.
    - text: cyclohexanone again
      why: Getting the C=O back would use Hg(OAc)_{2}, H_{2}O. Raney Ni desulfurizes instead.
  steps:
    - "Dithiol + TsOH → cyclic thioacetal."
    - "Raney Ni: both C–S → C–H, so the old C=O carbon becomes CH_{2}."
    - "Product: **cyclohexane**."
```
