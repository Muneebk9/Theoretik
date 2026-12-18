---
unit: ch18
order: 5
slug: aryl-diazonium-salts
title: Aryl diazonium salts
summary: Making diazonium salts from anilines, then swapping N₂ for Cl, Br, I, CN, F, OH or H, and azo coupling.
status: draft
updated: 2026-12-08
---

## Making them (also in Ch 22)

- **1° aryl amine + NaNO<sub>2</sub>, HCl** → **[[aryl diazonium salt]]**, Ar–N≡N<sup>+</sup> Cl⁻.
- A **2° amine** (Ar–NHR) under the same conditions gives an **N-nitrosamine**, R<sub>2</sub>N–N=O, not a diazonium salt.

```mol
alt: 4-Methylaniline, a primary aryl amine, with sodium nitrite and HCl gives the 4-methylbenzenediazonium chloride salt.
caption: NH₂ becomes N≡N⁺.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85 "NH2"
from as1 a5 210 0.85
origin 0 0
text 1.0 -1.6 "4-methylaniline (1° amine)" cap
arrow 3.4 0.3 5.4 0.3
text 4.4 0.7 "NaNO_{2}" num
text 4.4 -0.15000000000000002 "HCl" num
origin 6.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85 "N"
from bs1 b5 210 0.85
origin 0 0
origin 6.8 0
from bn bs0 30 "N"
bond bs0#bn
charge bs0 + 120
origin 0 0
text 8.9 0.0 "Cl⁻" bold
text 7.0 -1.6 "aryl diazonium salt" cap
```

- N<sub>2</sub> is an excellent leaving group, so the diazonium group can be swapped for many others.

## Swapping out the N<sub>2</sub>

| Reagent | Ar–N<sub>2</sub><sup>+</sup> becomes | Name |
|---|---|---|
| CuCl, CuBr (CuX, X = Cl, Br, I) | **Ar–X** | **[[Sandmeyer reaction]]** (uses stoichiometric copper) |
| CuCN | **Ar–CN** | Sandmeyer |
| HBF<sub>4</sub> | **Ar–F** | **Schiemann reaction** (fluorination) |
| H<sub>2</sub>O, heat | **Ar–OH** | hydroxylation |
| H<sub>3</sub>PO<sub>2</sub> | **Ar–H** | removes the group completely |

- For **Ar–I**, many textbooks simply use **KI**: iodide is reactive enough that no copper is needed.
- Diazonium chemistry lets you put groups where direct S<sub>E</sub>Ar can't, e.g. use an NH<sub>2</sub> (o/p director) to place groups, then remove it with H<sub>3</sub>PO<sub>2</sub>.

## Azo coupling

- The diazonium ion is a weak electrophile, so it only attacks a ring with a **strong activator**: **EDG = NH<sub>2</sub>, OH, OR**.
- It adds **para** to the activator, giving an **azo compound**, Ar–N=N–Ar (often brightly colored dyes).

```mol
alt: The 4-methylbenzenediazonium ion couples with phenol at the carbon para to the OH, giving an azo compound: a 4-methylphenyl group and a 4-hydroxyphenyl group joined by N=N.
caption: Azo coupling needs a strongly activated partner.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85 "N"
from as1 a5 210 0.85
origin 0 0
origin 1.0 0
from an as0 30 "N"
bond as0#an
charge as0 + 120
origin 0 0
text 3.6 0.4 "+" bold
origin 5.0 0
ring p 0 0 6 90
bond p1=p2
bond p3=p4
bond p5=p6
from ps0 p4 270 0.85 "OH"
origin 0 0
arrow 6.6 0.3 8.2 0.3
origin 9.6 0.0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85 "N"
from cs1 c5 210 0.85
origin 0 0
origin 9.6 0
from cn cs0 330 "N"
bond cs0=cn
origin 0 0
origin 13.8 0.425
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d3 330 0.85 "OH"
origin 0 0
bond cn-d6
color cs0 cn
text 12.0 -1.8 "an azo compound (Ar–N=N–Ar)" cap
text 5.0 -2.4 "phenol (strong activator)" cap
```

```quiz
- q: Which reagent turns benzenediazonium chloride into fluorobenzene?
  choices:
    - text: CuBr
      why: That is a Sandmeyer reaction, giving bromobenzene.
    - text: H_{3}PO_{2}
      why: H_{3}PO_{2} replaces the N_{2}^{+} with H, giving benzene.
    - text: HBF_{4}
      ok: true
      why: Right. The Schiemann reaction uses HBF_{4} to put an F on the ring.
  steps:
    - "Ar–N_{2}^{+} swaps: CuX → Ar–X, CuCN → Ar–CN, **HBF_{4} → Ar–F**, H_{2}O/heat → Ar–OH, H_{3}PO_{2} → Ar–H."
- q: Aniline is treated with 1. NaNO_{2}, HCl, then 2. H_{2}O, heat. What is the product?
  choices:
    - text: phenol
      ok: true
      why: Right. Step 1 makes the diazonium salt, and warm water swaps N_{2} for OH.
    - text: chlorobenzene
      why: Putting Cl on the ring needs CuCl (Sandmeyer), not water.
    - text: an N-nitrosamine
      why: N-Nitrosamines form from 2° amines. Aniline is a 1° amine, so it gives a diazonium salt.
  steps:
    - "1° aryl amine + NaNO_{2}, HCl → Ar–N≡N^{+} Cl^{−}."
    - "H_{2}O, heat: N_{2} leaves and OH takes its place → **phenol**."
```
