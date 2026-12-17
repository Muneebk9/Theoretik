---
unit: ch2
order: 1
slug: drawing-molecules
title: Drawing molecules
summary: Lewis, partially condensed, condensed and bond-line structures, correct angles, hidden hydrogens and charges, and carbocation stability.
status: draft
updated: 2026-12-08
---

## Four ways to draw the same molecule

| Style | What you draw |
|---|---|
| [[Lewis structure]] | every atom, every bond, every lone pair |
| Partially condensed | like Lewis, but **C–H bonds are left out** |
| [[Condensed\|condensed-structure]] | **no bonds**; they're implied by the order of the atoms |
| [[Bond-line\|bond-line-structure]] (most used) | **carbons are corners and line ends**; H on carbon isn't drawn; H on a [[heteroatom]] (O, N, S…) is |

```mol
alt: Ethanol drawn four ways: a full Lewis structure, partially condensed H3C-CH2-OH, condensed CH3CH2OH, and a bond-line zigzag ending in OH.
caption: Ethanol, four ways. They all mean the same molecule.
at c1 0 0 "C"
from c2 c1 0 "C"
from o c2 0 "O"
from h1 c1 180 "H"
from h2 c1 90 0.8 "H"
from h3 c1 270 0.8 "H"
from h4 c2 90 0.8 "H"
from h5 c2 270 0.8 "H"
from h6 o 0 "H"
lp o 90 270
text 1.5 -1.5 "Lewis" cap
origin 5.2 0
at k1 0 0 "H3C"
from k2 k1 0 1.3 "CH2"
from k3 k2 0 1.3 "OH"
lp k3 90 270
text 1.3 -1.5 "partially condensed" cap
origin 9.6 0
at w 0 0 "CH3CH2OH"
text 0.5 -1.5 "condensed" cap
origin 12.4 -0.2
at z1 0 0
from z2 z1 30
from z3 z2 -30 "OH"
text 0.9 -1.3 "bond-line" cap
```

## Get the angles right

In bond-line drawings, keep the real geometry.

```mol
alt: Correct and incorrect bond-line drawings. A zigzag chain at 120 degrees is correct; a chain that runs straight across is wrong. An alkyne drawn as a straight line through both triple-bond carbons is correct; an alkyne drawn with a bend at the triple bond is wrong.
caption: sp³ and sp² carbons zigzag at about 120°. An sp carbon (C≡C) is linear, so the two bonds on either side of a triple bond line up.
at a 0 0
from b a 30
from c b -30
from d c 30
text 1.3 -0.8 "zigzag, 120° ✓" cap
origin 3.4 0
at e 0 0
from g e 30
from h g 0
from i h 0
text 1.3 -0.8 "straight run ✗" cap
origin 6.8 0
at j 0 0
from k j 30
from l k 30
from m l 30
bond k#l
text 1.3 -0.8 "alkyne straight ✓" cap
origin 10.2 0
at n 0 0
from o n 30
from p o -30
from q p 30
bond o#p
text 1.3 -0.8 "alkyne bent ✗" cap
```

- *trans* alkenes: the chain continues on **opposite** sides of the C=C.
- *cis* alkenes: the chain continues on the **same** side.

## Hidden hydrogens and charges

Every carbon still has 4 bonds. The H's you don't see fill the rest. So **always show charges and lone pairs that change the count**.

```mol
alt: A five-carbon chain in bond-line form with a positive charge on the middle carbon, equivalent to H3C-CH2-CH(+)-CH2-CH3.
caption: A + on a bond-line carbon means it has only 3 bonds: here the middle C has 2 C's and 1 H, plus an empty orbital.
at a 0 0
from b a 30
from c b -30
from d c 30
from e d -30
charge c + 270
text 1.73 -1.0 "bond-line" cap
line 4.1 -0.16 4.5 -0.16
line 4.1 -0.25 4.5 -0.25
line 4.1 -0.34 4.5 -0.34
origin 5.4 -0.25
at f 0 0 "H3C"
from g f 0 1.25 "CH2"
from h g 0 1.25 "CH"
from i h 0 1.25 "CH2"
from j i 0 1.25 "CH3"
charge h + 90
text 2.5 -0.75 "this C has 1 H and an empty orbital" cap
```

```mol
alt: Ethoxide in bond-line form, a two-carbon chain ending in O minus, equivalent to H3C-CH2-O with three lone pairs and a negative charge.
caption: A − on an O with one bond means 3 lone pairs (see Ch 1 bonding patterns).
at a 0 0
from b a 30
from o b -30 "O"
charge o - 30
text 0.9 -0.9 "bond-line" cap
line 2.7 -0.16 3.1 -0.16
line 2.7 -0.25 3.1 -0.25
line 2.7 -0.34 3.1 -0.34
origin 4.0 -0.25
at f 0 0 "H3C"
from g f 0 1.25 "CH2"
from h g 0 1.25 "O"
lp h 90 0 270
charge h - 45
text 1.25 -0.75 "3 lone pairs on O" cap
```

## Carbocation stability

**More substituted = more stable.**

```mol
alt: Carbocations ranked by stability: tertiary (a carbon with three carbons attached) is more stable than secondary, which is more stable than primary, which is more stable than the methyl cation.
caption: 3° > 2° > 1° > methyl. The degree (1°, 2°, 3°) is the number of carbons attached to the C⁺.
at c 0 0
from a c 90
from b c 210
from d c 330
charge c + 270
text 0 -1.3 "3°" bold
text 1.4 0 ">" bold
origin 2.9 0
at e 0 0
from f e 150
from g e 30
charge e + 270
text 0 -1.3 "2°" bold
text 1.4 0 ">" bold
origin 6.6 0
at h 0 0
from i h 150
from j i 210
charge h + 0
text -0.85 -1.3 "1°" bold
text 0.9 0 ">" bold
origin 8.5 0
at k 0 0 "CH3"
charge k + 90
text 0 -1.3 "methyl" bold
origin 0 0
arrow 9.0 -1.9 -0.4 -1.9
text 4.3 -2.35 "more stable" cap
```

- Why: [[hyperconjugation]]. Each neighboring C–H or C–C σ bond leaks a little electron density into the empty p orbital. More alkyl groups → more donation → more stable.
- [[Primary, secondary, tertiary|substitution-degree]]: the carbon has 1, 2 or 3 carbons attached.
- Carbocations are **sp²** with an empty p orbital (Ch 1).

```quiz
- q: How many hydrogens are on the marked carbon? (H's on carbon aren't drawn.)
  mol: |
    alt: A bond-line drawing of 2-methylpentane. The marked carbon is the second one, bonded to three other carbons.
    at a 0 0
    from b a 30
    from c b 330
    from d c 30
    from e d 330
    from m b 90
    mark b
  choices:
    - text: "0"
      why: A carbon with no H’s would need 4 lines to other atoms. The marked carbon has only 3.
    - text: "1"
      ok: true
      why: Right. It has 3 bonds to carbons, so one H fills its fourth bond.
    - text: "2"
      why: Count the lines at that corner again. Three lines meet there, and only 1 bond is left over for H.
    - text: "3"
      why: That would be a carbon at the end of a line (1 bond to carbon). The marked one is a branch point.
  steps:
    - Every carbon makes **4 bonds**. In bond-line drawings the C–H bonds are hidden.
    - "Count the lines at the marked corner: 3 (two along the chain, one up to the branch)."
    - "4 − 3 = **1 H** on that carbon (it’s a CH)."
- q: Which carbocation is the most stable?
  choices:
    - text: CH_{3}^{+} (methyl)
      why: A methyl cation has no carbons attached, so there are no C–C or C–H σ bonds next door to donate into the empty p orbital. It’s the least stable.
    - text: CH_{3}CH_{2}^{+} (primary)
      why: A 1° cation has only one carbon attached, so it gets little help from hyperconjugation.
    - text: (CH_{3})_{2}CH^{+} (secondary)
      why: 2° is better than 1°, but a carbon with three carbons attached is better still.
    - text: (CH_{3})_{3}C^{+} (tertiary)
      ok: true
      why: Right. Three carbons attached means the most neighboring σ bonds feeding electron density into the empty p orbital.
  steps:
    - "Count the carbons attached to C^{+}: methyl 0, primary 1, secondary 2, tertiary 3."
    - "More alkyl groups → more hyperconjugation into the empty p orbital → more stable."
    - "So 3° > 2° > 1° > methyl: (CH_{3})_{3}C^{+} wins."
```
