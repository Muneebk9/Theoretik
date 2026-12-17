---
unit: ch1
order: 5
slug: polarity-and-forces
title: Electronegativity and intermolecular forces
summary: Electronegativity trends, polar vs. ionic bonds, and how the three intermolecular forces set boiling point, melting point and solubility.
status: draft
updated: 2026-12-08
---

## Electronegativity

[[Electronegativity]] = how hard an atom pulls shared electrons toward itself.

- Increases **left → right** across a row.
- Increases **bottom → top** up a column.
- **Fluorine** is the most electronegative element.

| Atom | H | C | N | O | F | Cl | Br |
|---|---|---|---|---|---|---|---|
| Electronegativity | 2.1 | 2.5 | 3.0 | 3.5 | 4.0 | 3.0 | 2.8 |

## Bond polarity

Use the **difference** in electronegativity (ΔEN) between the two atoms.

| ΔEN | Bond type | Example |
|---|---|---|
| less than 0.5 | nonpolar covalent | C–H (0.4) |
| 0.5 to 2.0 | [[polar\|polar-bond]] covalent | C–O (1.0), C–Cl (0.5) |
| more than 2.0 | ionic | Na–Cl (2.1) |

```mol
alt: Chloromethane. Carbon is labeled delta plus and chlorine delta minus. A dipole arrow under the C-Cl bond points from C toward Cl.
caption: In a polar bond the more electronegative atom gets δ−. The dipole arrow points toward the δ− end; the cross marks the δ+ end.
at c 0 0 "C"
from cl c 0 1.2 "Cl"
from h1 c 90 "H"
from h2 c 180 "H"
from h3 c 270 "H"
lp cl 90 0 270
text -0.45 0.45 "δ+" note
text 1.75 0.55 "δ−" note
arrow 0 -1.5 1.2 -1.5
line 0.15 -1.38 0.15 -1.62
text 0.6 -1.95 "dipole points to Cl" cap
```

A polar bond creates a [[dipole]]: a δ+ end and a δ− end.

## The three intermolecular forces

Strongest to weakest:

| Force | Who has it | What attracts |
|---|---|---|
| [[Hydrogen bonding\|hydrogen-bond]] | molecules with **H on O, N or F** | that H (δ+) and a lone pair on another O, N or F |
| [[Dipole–dipole\|dipole-dipole]] | **polar** molecules | δ+ end of one, δ− end of another |
| [[Van der Waals\|van-der-waals-forces]] | **every** molecule | short-lived induced dipoles |

```mol
alt: Two water molecules. A hydrogen on the first water points at a lone pair on the oxygen of the second, joined by a dashed line labeled H-bond.
caption: A hydrogen bond between two water molecules (dashed line).
at o1 0 0 "O"
from a o1 225 "H"
from b o1 330 "H"
lp o1 60 150
at o2 2.25 -1.3 "O"
from c o2 30 "H"
from d o2 285 "H"
lp o2 150 225
line 1.1 -0.64 1.93 -1.11 dash
text 1.25 -1.2 "H-bond" cap end
```

## What the forces control

**Boiling point** goes up when the forces get stronger.

- Different force types: H-bonding > dipole–dipole > van der Waals.
- Same functional group: more **surface area** → higher bp. More **[[polarizability]]** → higher bp.

| Compare | bp | Why |
|---|---|---|
| ethanol, CH<sub>3</sub>CH<sub>2</sub>OH vs. dimethyl ether, CH<sub>3</sub>OCH<sub>3</sub> | **78&nbsp;°C** vs. −24&nbsp;°C | same formula; only ethanol has an O–H, so it H-bonds |
| pentane vs. 2,2-dimethylpropane | **36&nbsp;°C** vs. 10&nbsp;°C | same formula; the straight chain has more surface area |
| CH<sub>3</sub>I vs. CH<sub>3</sub>Cl | **42&nbsp;°C** vs. −24&nbsp;°C | I is bigger and more polarizable |

```mol
alt: Pentane, a straight five-carbon chain, next to 2,2-dimethylpropane, a compact branched isomer with a central carbon and four methyl groups.
caption: Same formula (C<sub>5</sub>H<sub>12</sub>). The long chain touches its neighbors over more surface, so its bp is higher.
at a 0 0
from b a 30
from c b -30
from d c 30
from e d -30
text 1.73 -0.8 "pentane, bp 36 °C" cap
origin 5.6 0.2
at q 0 0
from q1 q 90
from q2 q 180
from q3 q 270
from q4 q 0
text 0 -1.6 "2,2-dimethylpropane, bp 10 °C" cap
```

**Melting point** also goes up with stronger forces (same order). For the same functional group, more **symmetry** → higher mp, because symmetric molecules pack into a solid better. 2,2-dimethylpropane melts at −17 °C; pentane at −130 °C.

**Solubility: like dissolves like.** Polar dissolves polar (ethanol mixes with water); nonpolar dissolves nonpolar (hexane doesn't mix with water but does dissolve oil).

```quiz
- q: These three have almost the same mass. Which has the highest boiling point?
  choices:
    - text: butane, CH_{3}CH_{2}CH_{2}CH_{3}
      why: Butane is nonpolar, so it only has van der Waals forces, the weakest kind. It has the lowest boiling point here.
    - text: methoxyethane, CH_{3}OCH_{2}CH_{3}
      why: It’s polar (dipole–dipole), but its H’s are all on carbon, so it can’t hydrogen-bond with itself.
    - text: propan-1-ol, CH_{3}CH_{2}CH_{2}OH
      ok: true
      why: Right. Only the alcohol has an H on O, so only it hydrogen-bonds, the strongest of the three forces.
  steps:
    - Same size, so compare the **strongest force** each one has.
    - "Butane: van der Waals only. Methoxyethane: dipole–dipole (polar C–O). Propan-1-ol: hydrogen bonding (O–H)."
    - "H-bonding > dipole–dipole > van der Waals, so propan-1-ol boils highest (97 °C, vs. 7 °C and −1 °C)."
- q: Which of these can **not** hydrogen-bond with itself?
  choices:
    - text: methanol, CH_{3}OH
      why: Methanol has an O–H, so it can H-bond with itself.
    - text: fluoromethane, CH_{3}F
      ok: true
      why: Right. F has lone pairs, but all the H’s are on carbon. A hydrogen bond needs an H on O, N or F.
    - text: methylamine, CH_{3}NH_{2}
      why: Methylamine has N–H bonds, so it can H-bond with itself.
    - text: water, H_{2}O
      why: Water’s H’s are on O, the textbook hydrogen bonder.
  steps:
    - "A hydrogen bond needs an **H bonded to O, N or F** (the δ+ H) and a lone pair on another O, N or F."
    - "CH_{3}OH (O–H), CH_{3}NH_{2} (N–H) and H_{2}O (O–H) all have one."
    - "In CH_{3}F the H’s are on carbon. C–H isn’t polar enough, so it has only dipole–dipole forces."
```
