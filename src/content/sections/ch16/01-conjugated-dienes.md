---
unit: ch16
order: 1
slug: conjugated-dienes
title: Dienes and conjugation
summary: Conjugated, isolated and cumulated dienes, why conjugation is stabilizing, naming, and making dienes.
status: draft
updated: 2026-12-08
---

## Classes

- Two C=C = **diene**; three = **triene**; four = **tetraene**; many = **polyene**.
- How the C=C bonds are spaced decides how they behave:
  - **[[Conjugated|conjugated-diene]]:** C=C–C=C, double bonds separated by **one** single bond (π–σ–π). The p orbitals overlap all along.
  - **Isolated:** at least **two** single bonds in between. They react like two separate alkenes.
  - **Cumulated ([[allene]]):** C=C=C, sharing one carbon. These π bonds are **not** conjugated with each other.

```mol
alt: Buta-1,3-diene, a conjugated diene; penta-1,4-diene, an isolated diene; and penta-2,3-diene, a cumulated diene or allene.
caption: One single bond between the C=C: conjugated.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
bond a3=a4
origin 0 0
text 1.3 -1.0 "conjugated" cap
origin 3.6 0
at b1 0 0
from b2 b1 30
bond b1=b2
from b3 b2 330
from b4 b3 30
from b5 b4 330
bond b4=b5
origin 0 0
text 5.3 -1.0 "isolated" cap
origin 8.4 0
at c1 0 0
from c2 c1 0
bond c1=c2
from c3 c2 0
bond c2=c3
from c4 c1 210
from c5 c3 30
origin 0 0
text 9.4 -1.0 "cumulated (allene)" cap
```

## Properties of conjugated dienes

- The single bond **between** the two C=C is unusually **short**, because the resonance hybrid gives it some double-bond character.

```mol
alt: Bond lengths: ethane C–C 1.54 angstroms, ethene C=C 1.34 angstroms, and the central C2–C3 single bond of buta-1,3-diene 1.48 angstroms.
caption: In between a single and a double bond.
text 1.0 0.4 "H_{3}C–CH_{3}" bold
text 1.0 -0.4 "1.54 Å" num
text 4.2 0.4 "H_{2}C=CH_{2}" bold
text 4.2 -0.4 "1.34 Å" num
origin 6.6 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
bond a3=a4
mark a2 a3
origin 0 0
text 7.9 -0.9 "1.48 Å (C2–C3)" num
```

- Conjugated dienes are **more stable** than isolated or cumulated ones (resonance stabilization). So their **heat of hydrogenation is lower**.

```mol
alt: Three C5H8 dienes ranked by stability: conjugated penta-1,3-diene, greater than isolated penta-1,4-diene, greater than cumulated penta-1,2-diene.
caption: Stability: conjugated > isolated > cumulated.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from a6 a5 30
bond a1=a2
bond a3=a4
origin 0 0
text 2.2 -1.0 "(3E)-hexa-1,3-diene" cap
origin 5.4 0
at b1 0 0
from b2 b1 30
bond b1=b2
from b3 b2 330
from b4 b3 30
bond b3=b4
from bm b2 90
origin 0 0
text 6.7 -1.0 "2-methylbuta-1,3-diene" cap
origin 9.8 0
at c1 0 0
from c2 c1 30
from c3 c2 330
bond c2=c3
from c4 c3 30
from c5 c4 330
bond c4=c5
from c6 c5 270
origin 0 0
text 11.5 -1.6 "(2E,4Z)-hexa-2,4-diene" cap
```

- Conjugated dienes absorb **longer wavelengths of UV light** (closer to visible). More conjugation = a **smaller gap** between the [[HOMO]] and the [[LUMO]], so less energy is needed to excite an electron.

## Naming

1. Parent chain: the longest chain that **fully contains** the double (or triple) bonds; if there's a tie, the more substituted one.
2. Number to give the multiple bonds the **lowest numbers**.
3. Substituents alphabetically in the prefix, as for alkanes. **Include stereochemistry** for each stereocenter and each C=C (E/Z).
4. Suffix: **-diene, -triene** for alkenes; **-diyne, -triyne** for alkynes.

```mol
alt: (3E)-Hexa-1,3-diene; 2-methylbuta-1,3-diene; and (2E,4Z)-hexa-2,4-diene.
caption: Give every C=C that can be E or Z its label.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
bond a3=a4
from a5 a4 330
origin 0 0
text 4.1 0.3 ">" bold
origin 4.6 0
at b1 0 0
from b2 b1 30
bond b1=b2
from b3 b2 330
from b4 b3 30
from b5 b4 330
bond b4=b5
origin 0 0
text 8.7 0.3 ">" bold
origin 9.4 0.2
at c1 0 0
from c2 c1 0
bond c1=c2
from c3 c2 0
bond c2=c3
from c4 c3 330
from c5 c4 30
origin 0 0
text 2.0 -1.0 "conjugated" cap
text 6.3 -1.0 "isolated" cap
text 11.0 -1.0 "cumulated" cap
text 6.3 -1.7 "most stable  ←  same formula, C_{5}H_{8}  →  least stable" num
```

## Making conjugated dienes

- Double **elimination** from a compound with **leaving groups on neighbouring carbons** (vicinal), using **2 equivalents of base**.

```mol
alt: 2,3-Dibromobutane with two equivalents of base gives buta-1,3-diene.
caption: Two E2 reactions, two new C=C.
origin 0 0
at a1 0 0
from a2 a1 30
from ab1 a2 90 "Br"
from a3 a2 330
from ab2 a3 270 "Br"
from a4 a3 30
origin 0 0
text 1.3 -1.9 "2,3-dibromobutane" cap
arrow 3.4 0.3 6.0 0.3
text 4.7 0.7 "base (2 equiv)" num
origin 6.6 0
at b1 0 0
from b2 b1 30
bond b1=b2
from b3 b2 330
from b4 b3 30
bond b3=b4
origin 0 0
text 7.9 -1.0 "buta-1,3-diene" cap
```

```quiz
- q: Which diene is conjugated?
  choices:
    - text: penta-1,4-diene
      why: Its two C=C are separated by two single bonds (a CH_{2} in between), so it is isolated.
    - text: penta-1,2-diene
      why: Its two C=C share a carbon (C=C=C). That is a cumulated diene (an allene), and its π bonds aren’t conjugated.
    - text: penta-1,3-diene
      ok: true
      why: Right. C=C–C=C, with one single bond between the double bonds, so the p orbitals overlap all along.
  steps:
    - "Conjugated = double bonds separated by exactly **one** single bond."
    - "1,3 → conjugated. 1,4 → isolated. 1,2 → cumulated."
    - "Answer: **penta-1,3-diene**."
- q: Which compound absorbs UV light of the longest wavelength?
  choices:
    - text: buta-1,3-diene
      why: It is conjugated, but over only two C=C. Another choice has a longer conjugated system.
    - text: hexa-1,3,5-triene
      ok: true
      why: Right. Three conjugated C=C give the smallest HOMO–LUMO gap, so the lowest-energy (longest-wavelength) light is enough.
    - text: hexa-1,5-diene
      why: Its C=C bonds are isolated, so it absorbs like a simple alkene, at short wavelength.
    - text: ethylene
      why: One C=C has the biggest gap here, so it needs the shortest wavelength.
  steps:
    - "More conjugation → smaller HOMO–LUMO gap → longer wavelength absorbed."
    - "Longest conjugated system: **hexa-1,3,5-triene**."
```
