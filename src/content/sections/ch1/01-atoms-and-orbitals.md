---
unit: ch1
order: 1
slug: atoms-and-orbitals
title: Atomic orbitals and electrons
summary: The shapes of s, p and d orbitals, the three filling rules, and how many bonds each common atom makes.
status: draft
updated: 2026-12-08
---

## Orbital shapes

An orbital is the region where an electron is likely to be found.

```mol
alt: Orbital shapes. s is a sphere. The three p orbitals are two lobes each, lying along the x, y and z axes. A d orbital such as d-xy has four lobes.
caption: s orbitals are spheres. Each p orbital is two lobes along one axis (p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>). d orbitals mostly have four lobes.
circle 0 0 0.5
poly 0.5 0 0.433 0.25 0.25 0.433 0 0.5 -0.25 0.433 -0.433 0.25 -0.5 0 -0.433 -0.25 -0.25 -0.433 0 -0.5 0.25 -0.433 0.433 -0.25 soft
text 0 -1.25 "s" bold
text 0 -1.7 "sphere" cap
origin 2.4 0
line -0.9 0 0.9 0 dash
lobe 0 0 0 0.9 soft
lobe 0 0 180 0.9 soft
text 0 -1.25 "p_{x}" bold
text 0 -1.7 "along x" cap
origin 4.6 0
line 0 -0.9 0 0.9 dash
lobe 0 0 90 0.9 soft
lobe 0 0 270 0.9 soft
text 0 -1.25 "p_{y}" bold
text 0 -1.7 "along y" cap
origin 6.8 0
line -0.6 -0.5 0.6 0.5 dash
lobe 0 0 40 0.9 soft
lobe 0 0 220 0.9 soft
text 0 -1.25 "p_{z}" bold
text 0 -1.7 "along z" cap
origin 9.2 0
lobe 0 0 45 0.75 soft
lobe 0 0 135 0.75 soft
lobe 0 0 225 0.75 soft
lobe 0 0 315 0.75 soft
text 0 -1.25 "d_{xy}" bold
text 0 -1.7 "four lobes" cap
```

- **s**: one orbital per shell, a sphere.
- **p**: three per shell from the 2nd shell on (p<sub>x</sub>, p<sub>y</sub>, p<sub>z</sub>), same energy, at 90° to each other.
- **d**: five per shell from the 3rd shell on: d<sub>xy</sub>, d<sub>xz</sub>, d<sub>yz</sub>, d<sub>x²−y²</sub> and d<sub>z²</sub>. Four have four lobes; d<sub>z²</sub> is two lobes with a ring around the middle.

## Three filling rules

| Rule | What it says |
|---|---|
| [[Pauli exclusion principle]] | Max **2 electrons** per orbital, with **opposite spins** (↑↓). |
| [[Aufbau principle]] | Fill the **lowest-energy** orbital first (1s → 2s → 2p …). |
| [[Hund's rule]] | Orbitals of equal energy (like the three 2p): **one electron in each** before any pairing. |

```mol
alt: Orbital boxes for carbon. 1s has two paired electrons, 2s has two paired electrons, and two of the three 2p boxes hold one electron each with the third empty. A wrong version pairs both 2p electrons in one box.
caption: Carbon (6 electrons). Aufbau fills 1s and 2s first. Hund's rule puts the two 2p electrons in separate boxes.
text -0.3 0 "C" bold
text 0.6 0.75 "1s" cap
poly 0.25 -0.35 0.95 -0.35 0.95 0.35 0.25 0.35 outline
text 0.6 0 "↑↓"
text 1.6 0.75 "2s" cap
poly 1.25 -0.35 1.95 -0.35 1.95 0.35 1.25 0.35 outline
text 1.6 0 "↑↓"
text 3.3 0.75 "2p" cap
poly 2.25 -0.35 2.95 -0.35 2.95 0.35 2.25 0.35 outline
poly 2.95 -0.35 3.65 -0.35 3.65 0.35 2.95 0.35 outline
poly 3.65 -0.35 4.35 -0.35 4.35 0.35 3.65 0.35 outline
text 2.6 0 "↑"
text 3.3 0 "↑"
text 3.3 -0.85 "one per box first ✓" cap
origin 6.2 0
text 0.75 0.75 "2p (wrong)" cap
poly 0 -0.35 0.7 -0.35 0.7 0.35 0 0.35 outline
poly 0.7 -0.35 1.4 -0.35 1.4 0.35 0.7 0.35 outline
poly 1.4 -0.35 2.1 -0.35 2.1 0.35 1.4 0.35 outline
text 0.35 0 "↑↓"
text 1.05 -0.85 "paired too early ✗" cap
```

## Valence electrons and bonds

Only the [[valence electrons]] (outer shell) form bonds. The number of bonds a neutral atom makes = the electrons it still needs to fill its shell (an octet, or 2 for H). Boron is the exception: it makes 3 bonds and stops at 6 electrons.

| Atom | Valence e⁻ | Bonds (neutral) | Example |
|---|---|---|---|
| H | 1 | **1** | H–H |
| B | 3 | **3** (only 6 e⁻ around B) | BF<sub>3</sub> |
| C | 4 | **4** | CH<sub>4</sub> |
| N | 5 | **3** (+ 1 lone pair) | NH<sub>3</sub> |
| O | 6 | **2** (+ 2 lone pairs) | H<sub>2</sub>O |
| F, Cl, Br, I | 7 | **1** (+ 3 lone pairs) | HCl |

**Shortcut:** for C, N, O and the halogens, bonds = 8 − valence electrons.

```quiz
- q: How many bonds does a neutral nitrogen atom usually make?
  choices:
    - text: "5"
      why: Five is nitrogen’s number of valence electrons, not its bonds. It only needs 3 more electrons to reach an octet.
    - text: "4"
      why: A nitrogen with 4 bonds carries a + charge (like NH_{4}^{+}). A neutral N makes fewer.
    - text: "3"
      ok: true
      why: Nitrogen has 5 valence electrons and needs 3 more for an octet, so it makes 3 bonds and keeps 1 lone pair (NH_{3}).
    - text: "2"
      why: A nitrogen with only 2 bonds carries a − charge (like NH_{2}^{−}).
  steps:
    - Nitrogen is in group 15, so it has **5 valence electrons**.
    - For C, N, O and the halogens, bonds = 8 − valence electrons = 8 − 5 = **3**.
    - The 2 electrons it doesn’t share stay as **1 lone pair**, as in NH_{3}.
- q: Carbon has two electrons in its 2p orbitals. How are they arranged?
  choices:
    - text: Both in one 2p orbital, with opposite spins
      why: That breaks Hund’s rule. Equal-energy orbitals each get one electron before any of them pairs up.
    - text: One in each of two 2p orbitals, the third 2p orbital empty
      ok: true
      why: Right. Hund’s rule spreads them out, one per orbital, before pairing.
    - text: Both in one 2p orbital, with the same spin
      why: Two electrons in one orbital must have opposite spins (Pauli exclusion principle). And here they shouldn’t share an orbital at all.
    - text: In the 2p orbitals before the 2s orbital is filled
      why: The Aufbau principle fills the lower-energy 2s first, so carbon is 1s² 2s² 2p².
  steps:
    - "Aufbau: fill 1s, then 2s, then 2p. That leaves 2 electrons for the 2p orbitals."
    - "The three 2p orbitals have the same energy, so Hund’s rule applies: one electron in each before any pairing."
    - So two 2p orbitals get one electron each, and the third stays empty.
```
