---
unit: ch3
order: 3
slug: what-makes-an-acid-strong
title: What makes an acid strong
summary: The element, inductive, resonance and hybridization effects on acidity, and the leveling effect when choosing a solvent.
status: draft
updated: 2026-12-08
---

**One idea behind all of it:** anything that stabilizes the **conjugate base** (its − charge) makes the acid **stronger**.

## 1. Element effect

**Across a row:** more electronegative A → more acidic A–H. Electronegative atoms hold a − charge better.

| | R<sub>3</sub>C–H | R<sub>2</sub>N–H | RO–H | F–H |
|---|---|---|---|---|
| pKa | ≈ 50 | ≈ 36 | ≈ 16 | ≈ 3 |
| | weakest acid | → | → | strongest acid |

**Down a column:** bigger A → more acidic A–H. A bigger atom spreads the − charge over more space.

| | F–H | Cl–H | Br–H | I–H |
|---|---|---|---|---|
| pKa | ≈ 3 | −7 | −9 | −11 |
| | weakest acid | → | → | strongest acid |

## 2. Inductive effect

The [[inductive effect]] is the pull of electron density **through σ bonds**. An [[electron-withdrawing group]] (EWG) nearby pulls some of the − charge off the conjugate base and stabilizes it.

```mol
alt: Trifluoroacetate next to acetate. The CF3 group, highlighted, is next to the carboxylate; acetate has a plain CH3.
caption: The three F's pull electron density away from the CO<sub>2</sub><sup>−</sup>. CF<sub>3</sub>CO<sub>2</sub>H (pKa ≈ 0) is about 100,000 times more acidic than CH<sub>3</sub>CO<sub>2</sub>H (pKa ≈ 5).
at c 0 0
from o1 c 90 "O"
from m c 210 "F3C"
from o2 c 330 "O"
bond c=o1
charge o2 - 30
color m
text -0.3 -1.2 "its acid: pK_{a} ≈ 0" cap
origin 4.6 0
at c2 0 0
from p1 c2 90 "O"
from n c2 210 "H3C"
from p2 c2 330 "O"
bond c2=p1
charge p2 - 30
text -0.3 -1.2 "its acid: pK_{a} ≈ 5" cap
```

## 3. Resonance effect

If the conjugate base has **more resonance structures**, its − charge is spread out → the acid is stronger.

```mol
alt: Ethoxide has one structure with the negative charge stuck on one oxygen. Acetate has two resonance structures that share the negative charge between two oxygens.
caption: Same O–H, very different pKa: acetate shares its − charge over two O's.
at a 0 0
from b a 30
from o b -30 "O"
charge o - 30
text 0.9 -1.0 "ethoxide: 1 structure" cap
text 0.9 -1.5 "ethanol pK_{a} 16" num
origin 4.4 0
at c 0 0
from o1 c 90 "O"
from m c 210
from o2 c 330 "O"
bond c=o1
charge o2 - 30
arrow 1.5 0 2.5 0 both
origin 7.6 0
at c2 0 0
from p1 c2 90 "O"
from n c2 210
from p2 c2 330 "O"
bond c2=p2
charge p1 - 30
origin 4.4 0
text 1.6 -1.0 "acetate: 2 structures" cap
text 1.6 -1.5 "acetic acid pK_{a} ≈ 5" num
```

## 4. Hybridization effect

More **[[s character|s-character]]** in the orbital holding the lone pair → more stable − charge → more acidic. (s orbitals hold electrons closer to the nucleus.)

| | H<sub>3</sub>C–CH<sub>3</sub> | R<sub>2</sub>C=CHR | R–C≡C–H |
|---|---|---|---|
| C hybridization | sp³ | sp² | sp |
| s character | 25% | 33% | 50% |
| pKa | ≈ 50 | ≈ 44 | ≈ 25 |

## Leveling effect

A base can't survive in a solvent that is a **stronger acid than the base's own conjugate acid**: the solvent just protonates it. This is the [[leveling effect]].

- Example: NaNH<sub>2</sub> (NH<sub>3</sub> pKa ≈ 38) in water (pKa 15.7) instantly becomes NaOH + NH<sub>3</sub>.
- So pick a solvent whose pKa is **higher** than that of the base's conjugate acid.
- Use polar solvents that dissolve anionic bases: THF (tetrahydrofuran), diethyl ether (Et<sub>2</sub>O), DMSO, DMF.

```quiz
- q: Which is the strongest acid?
  choices:
    - text: HF
      why: F is the most electronegative, but down a column **size** wins. F^{−} is tiny, so its − charge is packed tight. HF is the weakest of the four (pKa ≈ 3).
    - text: HCl
      why: HCl is strong (pKa −7), but Br and I are bigger still.
    - text: HBr
      why: HBr is very strong (pKa −9), but I is bigger again.
    - text: HI
      ok: true
      why: Right. I is the biggest atom, so I^{−} spreads its − charge over the most space (pKa −11).
  steps:
    - All four are in the same column, so use the **down-a-column** rule.
    - "Bigger atom → − charge spread over more space → more stable conjugate base → stronger acid."
    - "Size: F < Cl < Br < I, so HI is the strongest acid (pKa ≈ 3, −7, −9, −11)."
- q: Which is the most acidic?
  choices:
    - text: CH_{3}CO_{2}H, acetic acid
      why: Acetate is stabilized by resonance, but a nearby electron-withdrawing group would stabilize it more.
    - text: CF_{3}CO_{2}H, trifluoroacetic acid
      ok: true
      why: Right. It has the same resonance as acetic acid, plus three F’s pulling electron density through the σ bonds (inductive effect).
    - text: CH_{3}CH_{2}OH, ethanol
      why: Ethoxide’s − charge is stuck on one oxygen (no resonance), so ethanol is much weaker (pKa ≈ 16).
  steps:
    - "Compare the conjugate bases. Both carboxylates share the − charge over two O’s by resonance; ethoxide can’t."
    - "Between the two carboxylates, CF_{3} is an electron-withdrawing group: its F’s pull charge away through σ bonds."
    - "More stable conjugate base → stronger acid: CF_{3}CO_{2}H > CH_{3}CO_{2}H > CH_{3}CH_{2}OH."
```
