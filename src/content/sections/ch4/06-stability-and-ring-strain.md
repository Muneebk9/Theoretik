---
unit: ch4
order: 6
slug: stability-and-ring-strain
title: Stability, heat of combustion and ring strain
summary: Using heats of combustion to compare stability, the kinds of strain, and why small rings are strained but cyclohexane is not.
status: draft
updated: 2026-12-08
---

## Measuring stability

Burning an alkane turns it into CO<sub>2</sub> and H<sub>2</sub>O and releases heat. That heat is the **[[heat of combustion]]** (−ΔH°).

- Compare **isomers** (same formula, same products when burned).
- **More heat released = more potential energy stored = less stable.**
- Branched alkanes release a little less heat than their straight-chain isomers, so branched isomers are slightly more stable.

## Where extra energy comes from

| Strain | Cause |
|---|---|
| [[Torsional strain]] | eclipsed bonds |
| [[Angle strain]] | bond angles forced away from 109.5° |
| [[Steric strain]] (van der Waals) | groups crowding the same space |
| bond length strain | bonds stretched or squeezed from their normal length |

## Ring strain

**[[Ring strain]]** is the extra energy a ring has compared with an unstrained chain. Compare the heat released **per CH<sub>2</sub>**:

| Ring | Heat per CH<sub>2</sub> (kJ/mol) | Total ring strain (kJ/mol) |
|---|---|---|
| cyclopropane | 697 | 115 |
| cyclobutane | 686 | 110 |
| cyclopentane | 664 | 26 |
| cyclohexane | 659 | ≈ 0 |

- **Cyclopropane:** 60° angles (huge angle strain) and every C–H eclipsed. The most strained and the most reactive.
- **Cyclobutane:** 90° angles; it folds slightly to cut down eclipsing.
- **Cyclopentane:** angles near 108°; it bends into an "envelope" to relieve eclipsing. A little strain left.
- **Cyclohexane:** the chair has 109.5° angles and every bond staggered, so it is essentially strain-free.

**Takeaway:** 6-membered rings are the most stable, which is why they show up everywhere in nature.

```quiz
- q: Which cycloalkane has the most ring strain?
  choices:
    - text: Cyclopropane
      ok: true
      why: Right. Its 60° angles are far from 109.5° (huge angle strain), and every C–H is eclipsed.
    - text: Cyclobutane
      why: Close (110 kJ/mol), but its 90° angles are a little less squeezed than cyclopropane’s 60°, and it folds to ease eclipsing.
    - text: Cyclopentane
      why: Its angles are near 108° and it bends into an envelope, so only a little strain is left (26 kJ/mol).
    - text: Cyclohexane
      why: The chair has 109.5° angles and every bond staggered, so it’s essentially strain-free.
  steps:
    - "Ring strain comes mostly from angle strain (angles forced from 109.5°) and torsional strain (eclipsing)."
    - "Cyclopropane: 60° angles, all eclipsed → 115 kJ/mol."
    - "Strain drops as the ring grows to 6: cyclobutane 110, cyclopentane 26, cyclohexane ≈ 0."
- q: Two isomers, A and B, are burned. A releases more heat than B. Which is more stable?
  choices:
    - text: A
      why: More heat released means A started with more stored energy, so A is the **less** stable one.
    - text: B
      ok: true
      why: Right. B releases less heat, so it held less potential energy to begin with.
    - text: You can’t tell from heats of combustion
      why: You can, as long as they’re isomers. Same formula means the same CO_{2} and H_{2}O at the end, so the difference comes from where they started.
  steps:
    - "Isomers burn to the same products, so they end at the same energy."
    - "More heat released = started higher = **less** stable."
    - "A released more, so B is more stable."
```
