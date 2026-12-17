---
unit: ch3
order: 2
slug: bronsted-acids-and-pka
title: Brønsted acids, bases and pKa
summary: Proton donors and acceptors, conjugate pairs, the pKa table to memorize, and predicting which way an acid–base reaction goes.
status: draft
updated: 2026-12-08
---

## Definitions

- **[[Brønsted acid|bronsted-acid]]** = H⁺ donor. It has an acidic H (HBr, carboxylic acids, alcohols…).
- **[[Brønsted base|bronsted-base]]** = H⁺ acceptor. It has a lone pair or a − charge (HO⁻, amines, alkoxides; even alkenes, with their π bond).

```mol
alt: General acid-base reaction: the base's lone pair grabs the H of A-H, and the A-H bond electrons move onto A. The products are A minus, the conjugate base, and H-B plus, the conjugate acid. Equilibrium arrows join the two sides.
caption: Two arrows: base lone pair → H, and the A–H bond → A. The acid becomes its conjugate base; the base becomes its conjugate acid.
at a 0 0 "A"
from h a 0 1.3 "H"
text 2.3 0 "+" bold
at bb 3.3 0 "B"
lp bb 180
curve @bb/180 @h 0.5
curve @a-h @a/120 -1.2
arrow 4.1 0 5.3 0 eq
at a2 6.3 0 "A"
lp a2 90 180 270
charge a2 - 45
text 7.5 0 "+" bold
at h2 8.7 0 "H"
from b2 h2 0 "B"
charge b2 + 45
text 0.65 -1.0 "acid" cap
text 3.3 -1.0 "base" cap
text 6.3 -1.0 "conjugate base" cap
text 9.2 -1.0 "conjugate acid" cap
```

- After the reaction, the acid has become its [[conjugate base]] (A⁻) and the base its [[conjugate acid]] (H–B⁺).

## pKa

<div class="formula">pKa = −log Ka</div>

- **Lower [[pKa]] = stronger acid.**
- Strong acid ↔ weak conjugate base. Weak acid ↔ strong conjugate base.

| Acid | Example | pKa | Conjugate base |
|---|---|---|---|
| sulfuric acid | H<sub>2</sub>SO<sub>4</sub> | −9 | HSO<sub>4</sub><sup>−</sup> |
| hydrochloric acid | HCl | −7 | Cl<sup>−</sup> |
| hydronium | H<sub>3</sub>O<sup>+</sup> | −1.74 | H<sub>2</sub>O |
| **carboxylic acid** | RCO<sub>2</sub>H | **≈ 5** | RCO<sub>2</sub><sup>−</sup> |
| 1,3-dicarbonyl (H between two C=O) | RCOCH<sub>2</sub>COR | 9 | RCOCH<sup>−</sup>COR |
| **phenol** | PhOH | **10** | PhO<sup>−</sup> |
| water | H<sub>2</sub>O | 15.7 | HO<sup>−</sup> |
| **alcohol** | CH<sub>3</sub>CH<sub>2</sub>OH | **16** | CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup> |
| **carbonyl α-H** (H next to C=O) | RCOCH<sub>3</sub> | **18–20** | RCOCH<sub>2</sub><sup>−</sup> |
| **terminal alkyne** | RC≡CH | **25** | RC≡C<sup>−</sup> |
| amide N–H | RCONHR | 25 | RCON<sup>−</sup>R |
| **amine** | R<sub>2</sub>NH | **36–38** | R<sub>2</sub>N<sup>−</sup> |
| **alkene** | R<sub>2</sub>C=CHR | **44** | R<sub>2</sub>C=C<sup>−</sup>R |
| **alkane** | CH<sub>3</sub>CH<sub>3</sub> | **50** | CH<sub>3</sub>CH<sub>2</sub><sup>−</sup> |

**Memorize the bold rows:** carboxylic acids 5, phenols 10, alcohols 16, carbonyls 18–20, alkynes 25, amines 36–38, alkenes 44, alkanes 50.

These are typical values. Groups on R that pull or push electrons shift them.

## Which way does the reaction go?

**The equilibrium favors the weaker acid** (the one with the higher pKa).

<div class="formula">Keq = 10<sup>(pKa of product acid − pKa of starting acid)</sup></div>

```mol
alt: Acetic acid, pKa about 5, reacts with hydroxide to give acetate and water, pKa 15.7.
caption: Acetic acid (pKa 5) + HO⁻ → acetate + water (pKa 15.7). Same two arrows: lone pair → H, O–H bond → O. Keq = 10<sup>15.7 − 5</sup> ≈ 10<sup>11</sup>: goes all the way to the right.
at c 0 0
from o1 c 90 "O"
from m c 210
from o2 c 330 "O"
from h o2 0 1.2 "H"
bond c=o1

text 0.9 -2.0 "pK_{a} ≈ 5" num
text 2.8 -0.5 "+" bold
at oh 3.8 -0.5 "O"
from oh2 oh 0 0.8 "H"
lp oh 180 90 270
charge oh - 135
curve @oh/180 @h 0.5
curve @o2-h @o2/240 1.2
arrow 5.3 0 6.5 0 eq
origin 7.3 0
at c2 0 0
from p1 c2 90 "O"
from n c2 210
from p2 c2 330 "O"
bond c2=p1
charge p2 - 30
text 1.9 0 "+" bold
at w 2.9 0 "H2O"
text 2.9 -2.0 "pK_{a} 15.7" num
```

```mol
alt: Acetylene, pKa 25, with hydroxide would give acetylide and water, pKa 15.7.
caption: Acetylene (pKa 25) + HO⁻ → acetylide + water (pKa 15.7). Keq = 10<sup>15.7 − 25</sup> ≈ 10<sup>−9</sup>: almost nothing happens. Use a stronger base, like NH<sub>2</sub><sup>−</sup> (its acid, NH<sub>3</sub>, has pKa ≈ 38).
at a 0 0 "H"
from b a 0
from c b 0
from d c 0 "H"
bond b#c
text 1.5 -0.9 "pK_{a} 25" num
text 3.75 0 "+" bold
at oh 4.6 0 "O"
from oh2 oh 0 0.8 "H"
lp oh 180 90 270
charge oh - 135
arrow 6.0 0 7.2 0 eq
origin 8.0 0
at e 0 0 "H"
from f e 0
from g f 0
bond f#g
charge g - 0
text 3.1 0 "+" bold
at w 4.0 0 "H2O"
text 4.0 -0.9 "pK_{a} 15.7" num
```

**Shortcut:** a base can remove an H only if the base's conjugate acid has a **higher** pKa than the H you're removing.

```quiz
- q: A terminal alkyne’s C–H has a pKa of 25. Which base can remove that H?
  choices:
    - text: NaOH
      why: The conjugate acid of HO^{−} is water, pKa 15.7. That’s lower than 25, so the equilibrium stays on the alkyne side.
    - text: NaOCH_{2}CH_{3}
      why: The conjugate acid of ethoxide is ethanol, pKa 16. Still lower than 25, so it can’t do it.
    - text: NaNH_{2}
      ok: true
      why: Right. NH_{2}^{−} becomes NH_{3}, pKa ≈ 38. That’s higher than 25, so the reaction runs forward.
    - text: CH_{3}CO_{2}Na
      why: Acetate’s conjugate acid is acetic acid, pKa ≈ 5. It’s far too weak a base.
  steps:
    - "Rule: a base can remove an H only if the base’s **conjugate acid** has a **higher** pKa than that H."
    - "Conjugate acids: H_{2}O 15.7, EtOH 16, NH_{3} ≈ 38, CH_{3}CO_{2}H ≈ 5."
    - "Only NH_{3} (38) is above 25, so **NaNH_{2}** works."
- q: Which side is favored in CH_{3}CO_{2}H + HO^{−} ⇌ CH_{3}CO_{2}^{−} + H_{2}O?
  choices:
    - text: The products (right side)
      ok: true
      why: Right. The weaker acid is on the right (water, pKa 15.7, vs. acetic acid, ≈ 5), so the equilibrium lies to the right.
    - text: The reactants (left side)
      why: The equilibrium favors the weaker acid. Acetic acid (pKa ≈ 5) is the stronger acid here, so it doesn’t stay.
    - text: Neither; they’re about equal
      why: That only happens when the two acids have about the same pKa. These differ by more than 10 units.
  steps:
    - "Find the acid on each side: CH_{3}CO_{2}H (pKa ≈ 5) on the left, H_{2}O (pKa 15.7) on the right."
    - "The equilibrium favors the **weaker** acid, the one with the higher pKa: water."
    - "K_{eq} = 10^{(15.7 − 5)} ≈ 10^{10.7}, so it lies far to the right."
```
