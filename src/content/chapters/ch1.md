---
unit: ch1
hook:
  title: Methane vs. water
  text: "Methane and water weigh almost the same (16 and 18 g/mol), yet methane boils at −161 °C and water at 100 °C. The difference comes from this chapter: lone pairs, electronegativity, polar bonds and hydrogen bonds."
  mol: |
    alt: Methane, CH4, drawn in 3D with four C-H bonds, boiling point minus 161 degrees C. Water, H2O, with two O-H bonds and two lone pairs on O, boiling point 100 degrees C.
    at c 0 0 "C"
    from h1 c 90 "H"
    from h2 c 210 "H"
    from h3 c 345 0.9 "H"
    from h4 c 290 0.9 "H"
    bond c>h3 c:h4
    text 0 -1.6 "methane: bp −161 °C" cap
    origin 4.2 0
    at o 0 0 "O"
    from h5 o 210 "H"
    from h6 o 330 "H"
    lp o 45 135
    text 0 -1.6 "water: bp 100 °C" cap
goals:
  - Fill orbital boxes with the Pauli, Aufbau and Hund rules, and predict how many bonds C, N, O and the halogens make.
  - Give the hybridization (sp³, sp², sp), shape and bond angle of any atom by counting its groups.
  - Draw Lewis structures, count degrees of unsaturation and assign formal charges.
  - Read charges straight from bonding patterns (4-bond N is +, 1-bond O is −).
  - Rank bonds by polarity and molecules by boiling point, melting point and solubility.
status: draft
updated: 2026-12-11
---

- **Orbitals:** s is a sphere, p is two lobes. Fill lowest energy first, 2 electrons per orbital with opposite spins, one per box before pairing. [Atomic orbitals](/learn/oc1/ch1/atoms-and-orbitals/)
- **Bonds per atom:** H 1, C 4, N 3, O 2, halogens 1. B makes 3 and stops at 6 electrons.
- **Hybridization = count the groups** (atoms + lone pairs): 4 → sp³, 109.5°; 3 → sp², 120°; 2 → sp, 180°. A double bond is 1 σ + 1 π; a triple bond 1 σ + 2 π. [Hybridization](/learn/oc1/ch1/hybridization/)
- **Lewis structures:** valence electrons only, octet for C, N, O, F. Unsaturation = (2C + 2 + N − H − X) ÷ 2. [Lewis structures](/learn/oc1/ch1/lewis-structures/)
- **Formal charge patterns:**

| Atom | Neutral | + | − |
|---|---|---|---|
| C | 4 bonds | 3 bonds, no lone pair | 3 bonds + lone pair |
| N | 3 bonds | 4 bonds | 2 bonds |
| O | 2 bonds | 3 bonds | 1 bond |

- **Shapes:** lone pairs count as groups, but the shape is named from atoms only: NH<sub>3</sub> is trigonal pyramidal, H<sub>2</sub>O is bent. [Molecular shapes](/learn/oc1/ch1/molecular-shapes/)
- **Polarity:** electronegativity rises left → right and bottom → top (F is highest). ΔEN under 0.5 nonpolar, 0.5–2.0 polar, over 2.0 ionic. [Polarity and forces](/learn/oc1/ch1/polarity-and-forces/)
- **Forces:** hydrogen bonding > dipole–dipole > van der Waals. Stronger forces → higher bp and mp. More surface area or polarizability → higher bp. Like dissolves like.
