---
unit: ch4
hook:
  title: The octane rating
  text: Heptane and 2,2,4-trimethylpentane ("isooctane") are both alkanes, but in a car engine one knocks badly and the other burns smoothly. They set the ends of the octane scale, 0 and 100. Same kind of bonds, different branching, very different fuel.
  mol: |
    alt: Heptane, a straight chain of seven carbons, octane rating 0. 2,2,4-Trimethylpentane, isooctane, a branched chain of eight carbons, octane rating 100.
    at a1 0 0
    from a2 a1 30
    from a3 a2 330
    from a4 a3 30
    from a5 a4 330
    from a6 a5 30
    from a7 a6 330
    text 2.6 -1.3 "heptane: octane rating 0" cap
    origin 7.2 0
    at b1 0 0
    from b2 b1 30
    from b3 b2 330
    from b4 b3 30
    from b5 b4 330
    from m1 b2 60
    from m2 b2 120
    from m4 b4 90
    text 1.7 -1.3 "isooctane: octane rating 100" cap
goals:
  - Write the formula of an alkane or cycloalkane and draw its constitutional isomers.
  - Label carbons as methyl, 1°, 2°, 3° or 4°.
  - Name branched alkanes and substituted cycloalkanes with IUPAC rules.
  - Draw Newman projections and rank conformations by torsional and steric strain.
  - Draw both chairs of a substituted cyclohexane and pick the more stable one.
  - Compare stability with heats of combustion and explain ring strain.
status: draft
updated: 2026-12-11
---

- **Formulas:** alkane C<sub>n</sub>H<sub>2n+2</sub>, cycloalkane C<sub>n</sub>H<sub>2n</sub>. Constitutional isomers share a formula but connect the atoms differently. [Alkanes and isomers](/learn/oc1/ch4/alkanes-and-isomers/)
- **Carbon labels** count bonded carbons, not H's: 1° (one C), 2° (two), 3° (three), 4° (four).
- **Naming:** longest chain → number so the substituent (or, with two or more, the second substituent) gets the lowest number, then alphabet → substituents alphabetical, ignoring di-, tri-, *sec*- and *tert*-. [Naming alkanes](/learn/oc1/ch4/naming-alkanes/) and [Naming practice](/learn/oc1/ch4/naming-practice/)
- **Conformations:** staggered beats eclipsed. Butane: anti < gauche < eclipsed < syn (lowest to highest energy). [Conformations](/learn/oc1/ch4/conformations-and-newman-projections/)
- **Chairs:** axial bonds point straight up or down; equatorial point out. A ring flip swaps axial ↔ equatorial but up stays up. [Cyclohexane chairs](/learn/oc1/ch4/cyclohexane-chairs/)
- **More stable chair:** biggest group equatorial (1,3-diaxial clashes). *tert*-Butyl locks the ring.
- **Stability:** more heat of combustion = less stable (compare isomers only). Branched isomers are slightly more stable. [Stability and ring strain](/learn/oc1/ch4/stability-and-ring-strain/)
- **Ring strain:** cyclopropane > cyclobutane > cyclopentane > cyclohexane (≈ 0).

| Position | Cis | Trans |
|---|---|---|
| 1,2 | axial + equatorial | both eq or both ax |
| 1,3 | both eq or both ax | axial + equatorial |
| 1,4 | axial + equatorial | both eq or both ax |
