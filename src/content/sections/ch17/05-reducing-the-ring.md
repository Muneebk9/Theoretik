---
unit: ch17
order: 5
slug: reducing-the-ring
title: Reducing the aromatic ring
summary: Why hydrogenating benzene takes harsh conditions, and the Birch reduction to 1,4-cyclohexadienes.
status: draft
updated: 2026-12-08
---

## Hydrogenation

- Reducing the aromatic ring is **very hard**. It needs **high pressure and heat** (for example H<sub>2</sub> at 100 atm, Ni, 150 °C).
- A C=C outside the ring reduces **much faster under mild conditions** (H<sub>2</sub> at 1–2 atm, Pd/C, 25 °C), leaving the ring alone.

```mol
alt: Toluene with hydrogen at 100 atmospheres over nickel at 150 degrees Celsius gives methylcyclohexane. Styrene with hydrogen at 1 to 2 atmospheres over palladium on carbon at 25 degrees gives ethylbenzene, with the ring untouched.
caption: Mild conditions: only the alkene. Harsh conditions: the ring too.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
text 1.0 -1.6 "toluene" cap
arrow 3.0 0.3 5.8 0.3
text 4.4 0.7 "H_{2} (100 atm), Ni" num
text 4.4 -0.15000000000000002 "150 °C" num
origin 7.2 0
ring b 0 0 6 90
from bs0 b2 30 0.85
origin 0 0
text 7.2 -1.6 "methylcyclohexane" cap
origin 1.0 -3.6
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 1.0 -3.6
from cv cs0 330
bond cs0=cv
origin 0 0
text 1.2 -5.2 "styrene" cap
arrow 4.4 -3.3 6.6 -3.3
text 5.5 -2.9 "H_{2} (1–2 atm), Pd/C" num
text 5.5 -3.75 "25 °C" num
origin 7.8 -3.6
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d2 30 0.85
origin 0 0
origin 7.8 -3.6
from dv ds0 330
origin 0 0
text 8.0 -5.2 "ethylbenzene (ring untouched)" cap
```

## Birch reduction

- **Na, NH<sub>3</sub>(l), MeOH**: like the dissolving metal reduction of alkynes (Ch 9), but on a ring.
- It reduces **only one** of the three C=C, giving a **1,4-cyclohexadiene** (the two sp<sup>3</sup> carbons are across the ring from each other).
- **Where?** Decided by the **anion intermediate**:
  - An **EWG** (carbonyl, CN, CF<sub>3</sub>…) **stabilizes** the anion, so the EWG carbon becomes **sp<sup>3</sup>**.
  - An **EDG** (alkyl, OR, NR<sub>2</sub>…) **destabilizes** the anion, so the EDG carbon **stays in a C=C**.

```mol
alt: Birch reduction with sodium in liquid ammonia and methanol. Methyl benzoate, with an electron-withdrawing ester, gives a cyclohexa-1,4-diene where the carbon bearing the ester is sp3. Anisole, with an electron-donating methoxy group, gives 1-methoxycyclohexa-1,4-diene, where the carbon bearing OMe stays in a double bond.
caption: EWG → on an sp³ carbon. EDG → on a C=C.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
origin 1.0 0
from ao as0 90 "O"
bond as0=ao
from ax as0 330 "O"
from am ax 30
origin 0 0
text 1.2 -1.6 "methyl benzoate (EWG)" cap
arrow 4.2 0.3 6.6 0.3
text 5.4 0.7 "Na, NH_{3}(l)" num
text 5.4 -0.15000000000000002 "MeOH" num
origin 8.2 0
ring b 0 0 6 90
bond b3=b4
bond b6=b1
from bs0 b2 30 0.85
origin 0 0
origin 8.2 0
from bo bs0 90 "O"
bond bs0=bo
from bx bs0 330 "O"
from bm bx 30
mark b2
origin 0 0
text 8.4 -1.6 "EWG carbon becomes sp^{3}" cap
origin 1.0 -3.8
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85 "O"
origin 0 0
origin 1.0 -3.8
from cm cs0 330
origin 0 0
text 1.2 -5.4 "anisole (EDG)" cap
arrow 4.2 -3.5 6.6 -3.5
text 5.4 -3.1 "Na, NH_{3}(l)" num
text 5.4 -3.95 "MeOH" num
origin 8.2 -3.8
ring d 0 0 6 90
bond d2=d3
bond d5=d6
from ds0 d2 30 0.85 "O"
origin 0 0
origin 8.2 -3.8
from dm ds0 330
mark d2
origin 0 0
text 8.4 -5.4 "EDG carbon stays in a C=C" cap
```

```quiz
- q: Styrene (vinylbenzene) reacts with H_{2} (1 atm) and Pd/C at 25 °C. What is the product?
  choices:
    - text: ethylcyclohexane
      why: Reducing the ring too would need high pressure and heat (for example 100 atm, Ni, 150 °C).
    - text: ethylbenzene
      ok: true
      why: Right. Mild conditions reduce the C=C outside the ring and leave the aromatic ring alone.
    - text: vinylcyclohexane
      why: The aromatic ring is the hardest part to reduce. The side-chain C=C goes first.
  steps:
    - "Mild H_{2}, Pd/C: reduces ordinary C=C, not the aromatic ring."
    - "Product: **ethylbenzene**."
- q: Anisole (methoxybenzene) undergoes Birch reduction (Na, NH_{3}(l), MeOH). Which product forms?
  choices:
    - text: methoxycyclohexane
      why: The Birch reduction reduces only one of the three C=C, giving a 1,4-cyclohexadiene.
    - text: 3-methoxycyclohexa-1,4-diene, OCH_{3} on an sp^{3} carbon
      why: That is the pattern for an electron-withdrawing group. OCH_{3} donates electrons, so its carbon stays in a C=C.
    - text: 1-methoxycyclohexa-1,4-diene, OCH_{3} on a C=C
      ok: true
      why: Right. OCH_{3} is an EDG and would destabilize the anion, so its carbon stays sp^{2}, in a C=C.
  steps:
    - "Birch → one C=C reduced → a **1,4-cyclohexadiene**."
    - "EDG (OCH_{3}) carbon **stays in a C=C**; EWG carbon becomes sp^{3}."
    - "Product: **1-methoxycyclohexa-1,4-diene**."
```
