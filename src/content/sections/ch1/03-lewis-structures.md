---
unit: ch1
order: 3
slug: lewis-structures
title: Lewis structures and formal charge
summary: The rules for Lewis structures, counting degrees of unsaturation, and finding formal charges from bonding patterns.
status: draft
updated: 2026-12-08
---

## Rules

1. Draw **valence electrons only**.
2. Second-row atoms (C, N, O, F) follow the [[octet rule]]: 8 electrons around them, never more.
3. **H gets 2** electrons (one bond).

**Exceptions:** B and Al are fine with 6; carbocations have 6; S and P (third row) can go past 8.

## Degree of unsaturation

The [[degree of unsaturation]] tells you how many **rings + π bonds** a formula has.

<div class="formula">Unsaturation = (2C + 2 + N − H − X) ÷ 2</div>

- C, H, N, X = numbers of carbons, hydrogens, nitrogens, halogens. **Ignore O and S.**
- 1 ring = 1. 1 double bond = 1. 1 triple bond = **2**.

| Formula | Math | Unsaturation | One answer |
|---|---|---|---|
| C<sub>6</sub>H<sub>10</sub> | (12 + 2 − 10) ÷ 2 | **2** | cyclohexene |
| C<sub>3</sub>H<sub>6</sub>O | (6 + 2 − 6) ÷ 2 | **1** | acetone (one C=O) |
| C<sub>2</sub>H<sub>3</sub>Cl | (4 + 2 − 3 − 1) ÷ 2 | **1** | chloroethene (one C=C) |
| C<sub>2</sub>H<sub>7</sub>N | (4 + 2 + 1 − 7) ÷ 2 | **0** | ethylamine (no rings or π bonds) |

```mol
alt: Three isomers of C6H10, each with 2 degrees of unsaturation. Cyclohexene has one ring and one double bond. Hexa-1,5-diene has two double bonds. Hex-2-yne has one triple bond.
caption: Three C<sub>6</sub>H<sub>10</sub> isomers. Each adds up to 2 in a different way.
ring r 0 0 6 90
bond r1=r2
text 0 -1.6 "1 ring + 1 C=C" cap
origin 2.6 -0.3
at a 0 0
from b a 30
from c b -30
from d c 30
from e d -30
from g e 30
bond a=b e=g
text 2.2 -1.3 "2 C=C" cap
origin 7.4 -0.3
at h 0 0
from i h 30
from j i -30
from k j 30
from l k 30
from m l 30
bond k#l
text 1.5 -1.3 "1 C≡C (counts 2)" cap
```

## Formal charge

<div class="formula">Formal charge = valence e⁻ − (lone-pair e⁻ + ½ bonding e⁻)</div>

In short: [[formal charge]] = valence electrons minus the electrons the atom "owns". It owns all its lone-pair electrons and half of each bond.

| Ion | Atom | Math | Charge |
|---|---|---|---|
| NH<sub>4</sub><sup>+</sup> | N | 5 − (0 + ½ × 8) | **+1** |
| H<sub>3</sub>O<sup>+</sup> | O | 6 − (2 + ½ × 6) | **+1** |
| HO<sup>−</sup> | O | 6 − (6 + ½ × 2) | **−1** |
| CH<sub>3</sub><sup>+</sup> | C | 4 − (0 + ½ × 6) | **+1** |

## Faster: learn the bonding patterns

Count bonds (and lone pairs on C) and read the charge off.

**Carbon** never has more than 4 bonds. A negative carbon is a [[carbanion]]; a positive one is a [[carbocation]].

```mol
alt: Carbon bonding patterns. CH4 with four bonds is neutral. CH3 with three bonds and a lone pair is negative. CH3 with three bonds and no lone pair is positive.
caption: C: 4 bonds = neutral. 3 bonds + lone pair = −. 3 bonds, no lone pair = +.
at c 0 0 "C"
from a c 90 "H"
from b c 180 "H"
from d c 0 "H"
from e c 270 "H"
text 0 -1.65 "neutral" cap
origin 3.2 0
at c2 0 0 "C"
from a2 c2 90 "H"
from b2 c2 180 "H"
from d2 c2 270 "H"
lp c2 0
charge c2 - 45
text 0 -1.65 "negative" cap
origin 6.4 0
at c3 0 0 "C"
from a3 c3 90 "H"
from b3 c3 180 "H"
from d3 c3 270 "H"
charge c3 + 45
text 0 -1.65 "positive" cap
```

**Nitrogen** never has more than 4 bonds.

```mol
alt: Nitrogen bonding patterns. NH3 with three bonds and one lone pair is neutral. NH4 with four bonds is positive. NH2 with two bonds and two lone pairs is negative.
caption: N: 3 bonds = neutral. 4 bonds = +. 2 bonds = −.
at n 0 0 "N"
from a n 90 "H"
from b n 180 "H"
from d n 0 "H"
lp n 270
text 0 -1.65 "neutral" cap
origin 3.2 0
at n2 0 0 "N"
from a2 n2 90 "H"
from b2 n2 180 "H"
from d2 n2 0 "H"
from e2 n2 270 "H"
charge n2 + 45
text 0 -1.65 "positive" cap
origin 6.4 0
at n3 0 0 "N"
from a3 n3 90 "H"
from b3 n3 180 "H"
lp n3 0 270
charge n3 - 45
text 0 -1.65 "negative" cap
```

**Oxygen** never has more than 3 bonds.

```mol
alt: Oxygen bonding patterns. H2O with two bonds and two lone pairs is neutral. H3O with three bonds and one lone pair is positive. HO with one bond and three lone pairs is negative.
caption: O: 2 bonds = neutral. 3 bonds = +. 1 bond = −.
at o 0 0 "O"
from a o 180 "H"
from b o 270 "H"
lp o 90 0
text 0 -1.65 "neutral" cap
origin 3.2 0
at o2 0 0 "O"
from a2 o2 180 "H"
from b2 o2 270 "H"
from d2 o2 0 "H"
lp o2 90
charge o2 + 45
text 0 -1.65 "positive" cap
origin 6.4 0
at o3 0 0 "O"
from a3 o3 180 "H"
lp o3 90 0 270
charge o3 - 45
text 0 -1.65 "negative" cap
```

| Atom | Neutral | + | − |
|---|---|---|---|
| C | 4 bonds | 3 bonds, no lone pair | 3 bonds + 1 lone pair |
| N | 3 bonds | 4 bonds | 2 bonds |
| O | 2 bonds | 3 bonds | 1 bond |

The same patterns hold inside bigger molecules: a ring N with 4 bonds (like in a pyridinium ion) is +, and an O with 1 bond (like in an alkoxide, RO⁻) is −.

```quiz
- q: What is the degree of unsaturation of C_{4}H_{7}N?
  choices:
    - text: "1"
      why: Nitrogen is **added** in the formula, not subtracted (it brings one extra bond spot). Halogens are the ones you subtract.
    - text: "2"
      ok: true
      why: "Right: (2×4 + 2 + 1 − 7) ÷ 2 = 2. For example, two π bonds, or a C≡N."
    - text: "4"
      why: That’s the number before dividing by 2. Always halve at the end.
  steps:
    - "Use (2C + 2 + N − H − X) ÷ 2, with C = 4, H = 7, N = 1, X = 0."
    - "2×4 + 2 + 1 − 7 = 4."
    - "4 ÷ 2 = **2** rings + π bonds (CH_{3}CH_{2}CH_{2}C≡N, butanenitrile, is one answer: a triple bond counts 2)."
- q: An oxygen atom has 3 bonds and 1 lone pair. What is its formal charge?
  choices:
    - text: "0"
      why: A neutral oxygen has 2 bonds and 2 lone pairs. This one has an extra bond.
    - text: "−1"
      why: A negative oxygen has only 1 bond (and 3 lone pairs), like HO^{−}.
    - text: "+1"
      ok: true
      why: "Right: 6 − (2 + ½ × 6) = +1, like H_{3}O^{+}."
    - text: "+2"
      why: "Check the math: it owns its 2 lone-pair electrons plus half of 6 bonding electrons, 5 in all. 6 − 5 = +1."
  steps:
    - "Formal charge = valence e⁻ − (lone-pair e⁻ + ½ bonding e⁻)."
    - "Oxygen has 6 valence electrons. Lone-pair electrons: 2. Bonding electrons: 3 bonds × 2 = 6, half is 3."
    - "6 − (2 + 3) = **+1**. Pattern shortcut: O with 3 bonds is +."
```
