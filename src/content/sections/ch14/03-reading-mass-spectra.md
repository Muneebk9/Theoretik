---
unit: ch14
order: 3
slug: reading-mass-spectra
title: Reading a mass spectrum
summary: Spotting Cl and Br from the M+2 peak, the nitrogen rule, finding the molecular ion, and worked examples.
status: draft
updated: 2026-12-08
---

## Chlorine and bromine: the M+2 peak

Cl and Br each have two common isotopes two mass units apart, so the molecular ion shows up as **two peaks, M and M+2**.

| M : M+2 | Means |
|---|---|
| **3 : 1** | one **chlorine** atom (<sup>35</sup>Cl : <sup>37</sup>Cl) |
| **1 : 1** | one **bromine** atom (<sup>79</sup>Br : <sup>81</sup>Br) |

```mol
alt: Two schematic peak pairs. For one chlorine, the M peak is three times as tall as the M+2 peak. For one bromine, the M and M+2 peaks are the same height.
caption: The height ratio of M to M+2 identifies the halogen.
at x0 -0.3 0
at x1 3.3 0
bond x0~x1
at c1a 0.6 0
at c1b 0.6 2.4
bond c1a~c1b
text 0.6 -0.45 "M" num
at c2a 2.4 0
at c2b 2.4 0.8
bond c2a~c2b
text 2.4 -0.45 "M+2" num
text 1.5 -1.2 "one Cl: 3 : 1" cap
at y0 5.7 0
at y1 9.3 0
bond y0~y1
at d1a 6.6 0
at d1b 6.6 2.4
bond d1a~d1b
text 6.6 -0.45 "M" num
at d2a 8.4 0
at d2b 8.4 2.4
bond d2a~d2b
text 8.4 -0.45 "M+2" num
text 7.5 -1.2 "one Br: 1 : 1" cap
```

- Fragments that still hold the Cl or Br show the same pair. For example, the chloromethyl cation CH<sub>2</sub>Cl<sup>+</sup> appears at m/z 49 and 51 in a 3 : 1 ratio.

## The nitrogen rule

- [[Nitrogen rule]]: if [M]<sup>•+</sup> is at an **odd** m/z, the molecule has an **odd** number of N atoms.
- If [M]<sup>•+</sup> is **even**, it has an **even** number of N atoms (**including 0**).

## Finding the molecular ion

- [M]<sup>•+</sup> is the peak at the **highest m/z** (with its M+2 partner if there is Cl or Br).
- Check it with odd/even:
  - If all the fragments are **odd**, [M]<sup>•+</sup> is the only **even** ion (and the highest m/z).
  - If all the fragments are **even**, [M]<sup>•+</sup> is the only **odd** ion (and the highest m/z).

## Worked examples

**Heptan-4-one, C<sub>7</sub>H<sub>14</sub>O (MW 114)**
- [M]<sup>•+</sup> at m/z 114 (even, so 0 or 2 N; here 0).
- It has γ-hydrogens, so expect a **McLafferty** fragment at **m/z 86** (loss of ethene, 28).
- α-Cleavage gives the acylium ion CH<sub>3</sub>CH<sub>2</sub>CH<sub>2</sub>C≡O<sup>+</sup> at **m/z 71**.

**1-Chloropropane, C<sub>3</sub>H<sub>7</sub>Cl (MW 78)**
- Peaks at m/z **78 and 80** in a **3 : 1** ratio → one Cl.

**4-Bromoaniline, C<sub>6</sub>H<sub>6</sub>BrN (MW 171)**
- Peaks at m/z **171 and 173** in a **1 : 1** ratio → one Br.
- 171 is **odd** → an odd number of N (here 1), as the nitrogen rule predicts.

```quiz
- q: A molecular ion shows two peaks, m/z 122 and 124, of about the same height. What does the compound contain?
  choices:
    - text: one chlorine atom
      why: "Chlorine gives M and M+2 in a 3 : 1 ratio, not 1 : 1."
    - text: one nitrogen atom
      why: One N would make M odd (nitrogen rule). It doesn’t make an M+2 pair.
    - text: one bromine atom
      ok: true
      why: "Right. ^{79}Br and ^{81}Br are about 1 : 1, so one Br gives M and M+2 of equal height."
  steps:
    - "An M / M+2 pair means Cl or Br."
    - "3 : 1 → Cl. **1 : 1 → Br**."
- q: The molecular ion of an unknown is at m/z 73. What does that tell you?
  choices:
    - text: It contains an odd number of N atoms.
      ok: true
      why: Right. By the nitrogen rule, an odd M means an odd number of N. C_{4}H_{11}N (73) is one example.
    - text: It contains no nitrogen.
      why: No N (or an even number) gives an even M. 73 is odd.
    - text: It contains a chlorine atom.
      why: "Cl shows up as an M / M+2 pair in a 3 : 1 ratio. An odd M alone doesn’t point to Cl."
  steps:
    - "Nitrogen rule: odd M ↔ odd number of N; even M ↔ even number (including 0)."
    - "73 is odd → **an odd number of N** (usually 1)."
```
