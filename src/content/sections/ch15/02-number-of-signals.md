---
unit: ch15
order: 2
slug: number-of-signals
title: Number of signals
summary: Chemically equivalent protons, the replacement test, homotopic, enantiotopic and diastereotopic H, and counting signals.
status: draft
updated: 2026-12-08
---

## One signal per kind of H

- **[[Chemically equivalent]]** H are in identical environments. They give **one signal** together.
- Count the **different kinds** of H = count the signals.

## Shortcuts

- The **three H of a CH<sub>3</sub>** are always equivalent (the group spins freely).
- **Symmetry**: groups that swap places through a mirror plane or a rotation of the molecule are equivalent.
  - Example: the two CH<sub>3</sub>CH<sub>2</sub> groups of pentan-3-one.
- The **two H of a CH<sub>2</sub>** are usually equivalent, **unless** the molecule has a **stereocenter**, a **ring** or a **C=C** that makes them different (see below).
- **OH and NH** H each count as their own signal.

- **How to read the drawings:** each kind of H gets a letter and a colour (H<sub>a</sub> in blue, H<sub>b</sub> in orange, and so on). Same letter = same kind of H = **one signal**. In a spectrum, that signal is drawn in the same colour.

```mol
alt: Pentan-3-one with its two CH3 groups labelled a and its two CH2 groups labelled b: 2 signals. 2-Methylpropan-1-ol with both CH3 groups labelled a, the CH labelled b, the CH2 labelled c and the OH labelled d: 4 signals.
caption: Same letter = equivalent H = one signal.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from ao a3 270 "O"
bond a3=ao
origin 0 0
text -0.4 0 "H_{a}" bold blue
text 0.866 0.95 "H_{b}" bold orange
text 2.598 0.95 "H_{b}" bold orange
text 3.86 0 "H_{a}" bold blue
text 1.732 -1.6 "pentan-3-one: 2 signals" num
origin 6.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 30 "OH"
from bm b2 90
origin 0 0
text 5.6 0 "H_{a}" bold blue
text 7.246 1.5 "H_{a}" bold blue
text 6.486 0.75 "H_{b}" bold orange
text 7.732 -0.42 "H_{c}" bold green
text 8.598 0.98 "H_{d}" bold red
text 7.3 -1.6 "2-methylpropan-1-ol: 4 signals" num
```

```mol
alt: 1,4-Dimethylbenzene: all four ring H labelled a and both CH3 groups labelled b, 2 signals. Chloroethene: the CH2 hydrogen cis to Cl is a, the one trans to Cl is b, and the H on the Cl carbon is c, 3 signals.
caption: Symmetry can make many H equivalent. A C=C can make the two H of a CH2 different.
origin 1.0 0
ring r 0 0 6 90
bond r1=r2
bond r3=r4
bond r5=r6
from rs0 r1 90 0.85
from rs1 r4 270 0.85
origin 0 0
text 1.0 2.25 "H_{b}" bold orange
text 1.0 -2.25 "H_{b}" bold orange
text 2.212 0.7 "H_{a}" bold blue
text -0.212 0.7 "H_{a}" bold blue
text -0.212 -0.7 "H_{a}" bold blue
text 2.212 -0.7 "H_{a}" bold blue
text 1.0 -2.9 "1,4-dimethylbenzene: 2 signals" num
origin 6.0 0
at c1 0 0
from c2 c1 0
bond c1=c2
from h1 c1 150 "H"
from h2 c1 210 "H"
from cl c2 30 "Cl"
from h3 c2 330 "H"
origin 0 0
color h1 blue
color h2 orange
color h3 green
text 4.7 0.6 "a" cap blue
text 4.7 -0.6 "b" cap orange
text 8.3 -0.6 "c" cap green
text 6.5 -1.6 "chloroethene: 3 signals" num
text 6.5 -2.05 "(H_{a} is cis to Cl, H_{b} is trans)" num
```

## The replacement test

Replace one H with a test atom (X), then the other H, and compare the two products:

| The two products are... | The two H are... | Same signal? |
|---|---|---|
| the **same compound** | **[[homotopic]]** | **yes** |
| **enantiomers** | **[[enantiotopic]]** | **yes** |
| **diastereomers** | **[[diastereotopic]]** | **no**, different signals |

- In chloroethene, replacing either CH<sub>2</sub> hydrogen gives a cis or a trans product. Those are **diastereomers**, so the two H are diastereotopic: **2 signals** from one CH<sub>2</sub>.
- A CH<sub>2</sub> next to a **stereocenter** is also diastereotopic. In intro problems these two H often overlap, so count them as one unless the question says otherwise.
