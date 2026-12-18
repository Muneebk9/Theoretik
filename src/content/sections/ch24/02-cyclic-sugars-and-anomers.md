---
unit: ch24
order: 2
slug: cyclic-sugars-and-anomers
title: Cyclic sugars and anomers
summary: Why sugars close into rings, drawing the ring as a Haworth projection, and the α and β anomers.
status: draft
updated: 2026-12-08
---

## Sugars close into rings

- An OH on the same molecule attacks the C=O → a cyclic **[[hemiacetal]]** (Ch 19).
- Five- and six-membered rings form easily. **The equilibrium favors the ring.**

```mol
alt: 4-Hydroxybutanal, with its aldehyde O and its OH circled, is in equilibrium with a five-membered ring containing one oxygen. The carbon next to the ring oxygen carries an OH: that carbon is the hemiacetal carbon.
caption: The OH attacks the C=O; the old carbonyl carbon becomes the hemiacetal carbon.
origin 0 0
at a1 0 0
from ao a1 90 "O"
bond a1=ao
from a2 a1 330
from a3 a2 30
from a4 a3 330
from ah a4 30 "OH"
mark ao ah
origin 0 0
text 1.7 -1.2 "4-hydroxybutanal" cap
arrow 4.6 0 6.6 0 eq
at r1 8.2 0.651
at r2 9.009 0.063 "O"
at r3 8.7 -0.888
at r4 7.7 -0.888
at r5 7.391 0.063
bond r1-r2
bond r2-r3
bond r3-r4
bond r4-r5
bond r5-r1
from rh r1 90 0.8 "OH"
mark r1
text 8.2 -1.6 "cyclic hemiacetal (favored)" cap
```

**Watch it step by step.** With a trace of acid, the C=O is protonated, the chain’s own OH closes the ring, and water takes the extra H.

```widget
mechanism cyclic-hemiacetal
```

## Haworth projections

- The ring is drawn **flat**, seen from the side: ring O at the **back right**, the old C=O carbon (**C1**) at the **right**.
- **Fischer right → Haworth down. Fischer left → Haworth up.**
- In a D-sugar, the **CH<sub>2</sub>OH** on C5 points **up**.

## Anomers

- Ring closing makes C1 a **new stereocenter**: the **[[anomeric carbon]]** (the hemiacetal carbon).
- **[[Anomer]]s** are the two stereoisomers that differ **only at C1**:
  - **α-anomer:** C1–OH **trans** to the CH<sub>2</sub>OH (drawn **down**).
  - **β-anomer:** C1–OH **cis** to the CH<sub>2</sub>OH (drawn **up**).

```mol
alt: D-galactose in a Fischer projection (OH right, left, left, right going down) cyclizes into two Haworth rings, drawn flat with ring O at the back right and the hydrogens on ring carbons left off. Both have CH2OH up on C5, OH up on C4 and C3, and OH down on C2. The alpha-anomer has the C1 OH down; the beta-anomer has the C1 OH up.
caption: α: C1–OH down (trans to CH₂OH). β: C1–OH up (cis).
at ft 0 0 "CHO"
from f1 ft 270 0.9
from f1l f1 180 0.8 "H"
from f1r f1 0 0.8 "OH"
from f2 f1 270 0.9
from f2l f2 180 0.8 "HO"
from f2r f2 0 0.8 "H"
from f3 f2 270 0.9
from f3l f3 180 0.8 "HO"
from f3r f3 0 0.8 "H"
from f4 f3 270 0.9
from f4l f4 180 0.8 "H"
from f4r f4 0 0.8 "OH"
from fb f4 270 0.9 "CH2OH"
color f4r
text 0 -5.3 "D-galactose" cap
arrow 1.6 -2.0 3.6 -2.0
text 2.6 -1.6 "cyclization" num
at ac1 8.2 -1.8
at ac2 7.2 -2.7
at ac3 5.6 -2.7
at ac4 4.6 -1.8
at ac5 5.6 -1.0
at ao 7.2 -1.0 "O"
bond ac1-ac2
bond ac2-ac3
bond ac3-ac4
bond ac4-ac5
bond ac5-ao
bond ao-ac1
from au5 ac5 90 0.7 "CH2OH"
from au4 ac4 90 0.7 "OH"
from au3 ac3 90 0.7 "OH"
from ad2 ac2 270 0.7 "OH"
from ad1 ac1 270 0.7 "OH"
color au5 ad1
text 6.4 -3.8 "α-anomer: C1–OH down" cap
text 6.4 -4.3 "(trans to CH_{2}OH)" num
text 9.4 -1.8 "+" bold
at bc1 13.8 -1.8
at bc2 12.8 -2.7
at bc3 11.2 -2.7
at bc4 10.2 -1.8
at bc5 11.2 -1.0
at bo 12.8 -1.0 "O"
bond bc1-bc2
bond bc2-bc3
bond bc3-bc4
bond bc4-bc5
bond bc5-bo
bond bo-bc1
from bu5 bc5 90 0.7 "CH2OH"
from bu4 bc4 90 0.7 "OH"
from bu3 bc3 90 0.7 "OH"
from bd2 bc2 270 0.7 "OH"
from bu1 bc1 90 0.7 "OH"
color bu5 bu1
text 12.0 -3.8 "β-anomer: C1–OH up" cap
text 12.0 -4.3 "(cis to CH_{2}OH)" num
```

```quiz
- q: In the Haworth projection of a β-D-sugar, where does the C1 OH point?
  choices:
    - text: up, cis to the CH_{2}OH
      ok: true
      why: Right. In a D-sugar the CH_{2}OH points up, and β means the C1 OH is on the same side.
    - text: down, trans to the CH_{2}OH
      why: That is the α-anomer.
    - text: into the ring, replacing the ring O
      why: The ring O stays. C1 keeps an OH (the hemiacetal OH) above or below the ring.
  steps:
    - "D-sugar: CH_{2}OH on C5 points **up**."
    - "β = C1 OH **cis** to the CH_{2}OH → **up**. α = down."
- q: Two anomers of a cyclic sugar differ at which carbon?
  choices:
    - text: every stereocenter
      why: Flipping every stereocenter gives the enantiomer (D vs L), not the other anomer.
    - text: C5, the carbon whose OH closed the ring
      why: C5 keeps its configuration. The new stereocenter forms at the old C=O carbon.
    - text: only C1, the anomeric carbon
      ok: true
      why: Right. Closing the ring turns the C=O carbon into a new stereocenter, and α and β differ only there.
  steps:
    - "Ring closing: OH attacks the C=O → C1 becomes a hemiacetal stereocenter."
    - "Anomers differ **only at C1**."
```
