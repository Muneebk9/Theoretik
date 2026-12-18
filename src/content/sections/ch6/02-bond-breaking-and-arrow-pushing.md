---
unit: ch6
order: 2
slug: bond-breaking-and-arrow-pushing
title: Bond breaking and arrow pushing
summary: Concerted vs stepwise steps, homolytic vs heterolytic cleavage, fishhook and full arrows, and bond dissociation energy.
status: draft
updated: 2026-12-08
---

## Concerted or stepwise

- **[[Concerted]]:** several arrows happen **at the same time**, in one step. Examples: S<sub>N</sub>2 and E2.
- **[[Stepwise]]:** one change happens first and makes an **intermediate**, then the next. Examples: S<sub>N</sub>1 and E1.

## Two ways to break a bond

```mol
alt: Top: homolytic cleavage of A–B. Two fishhook arrows, one from the bond to A and one to B, give two radicals, A dot and dot B. Bottom: heterolytic cleavage. One full arrow from the bond to B gives A plus and B minus with a lone pair.
caption: Fishhook arrows (one barb) move one electron. Full arrows (two barbs) move a pair.
at a 0 0 "A"
from b a 0 1.6 "B"
curve @a-b @a/90 -0.6 half
curve @a-b @b/90 0.6 half
arrow 2.3 0 3.5 0
at a2 4.2 0 "A"
rad a2 0
text 5.1 0 "+" bold
at b2 6.0 0 "B"
rad b2 180
text 3.0 -1.1 "homolytic: one electron to each atom" cap
origin 0 -2.6
at c 0 0 "A"
from d c 0 1.6 "B"
curve @c-d @d/90 0.6
arrow 2.3 0 3.5 0
at c2 4.2 0 "A"
charge c2 + 45
text 5.1 0 "+" bold
at d2 6.0 0 "B"
lp d2 0 90 270 180
charge d2 - 45
origin 0 0
text 3.0 -3.7 "heterolytic: both electrons to one atom" cap
```

**[[Homolytic cleavage]]**

- Each atom keeps **one** electron from the bond, giving two **[[radicals|radical]]**.
- Drawn with **half arrows** (fishhooks), one electron each.

**[[Heterolytic cleavage]]**

- **Both** electrons go to one atom, giving a cation and an anion.
- Drawn with a **full arrow**.
- The electrons go to the **more electronegative** atom, the one that holds a − charge best. That atom becomes the leaving group.

## Radicals and carbocations

- A carbon radical and a carbocation are both **sp<sup>2</sup>** (trigonal planar, with a p orbital).
- Both are stabilized by [[hyperconjugation]]: neighboring C–H and C–C bonds donate a little electron density into that p orbital.
- So for both: **the more substituted, the more stable**.

<div class="formula">3° &gt; 2° &gt; 1° &gt; methyl</div>

## Bond dissociation energy

**[[Bond dissociation energy]] (BDE):** the energy needed to break a bond **homolytically**.

- Breaking a bond always costs energy (BDE is positive).
- Forming a bond releases that same amount.
- A **weaker** bond has a lower BDE. A bond that makes a more stable radical (for example, a C–H on a 3° carbon) is easier to break.

```quiz
- q: The C–Br bond of 2-bromo-2-methylpropane breaks **heterolytically**. What forms?
  choices:
    - text: A carbocation and Br^{−}
      ok: true
      why: Right. Both bonding electrons go to bromine, the more electronegative atom, so carbon is left with a + charge.
    - text: A carbanion and Br^{+}
      why: The electrons go to the atom that holds a − charge best. That’s bromine, not carbon.
    - text: A carbon radical and a bromine radical
      why: That’s homolytic cleavage (one electron each, fishhook arrows). Heterolytic gives both electrons to one atom.
  steps:
    - "Heterolytic = **both** electrons go to one atom (one full arrow)."
    - "They go to the more electronegative atom: Br."
    - "So Br leaves as Br^{−}, and the carbon becomes a 3° carbocation, (CH_{3})_{3}C^{+}."
- q: Which radical is the most stable?
  choices:
    - text: ·CH_{3}
      why: A methyl radical has no carbons attached, so it gets no hyperconjugation. It’s the least stable.
    - text: CH_{3}CH_{2}·
      why: A 1° radical has only one carbon attached.
    - text: (CH_{3})_{3}C·
      ok: true
      why: Right. It’s 3°, so it has the most neighboring σ bonds donating into its half-filled p orbital.
    - text: (CH_{3})_{2}CH·
      why: 2° is good, but 3° is better.
  steps:
    - "Radicals are sp^{2} with a p orbital, like carbocations."
    - "Neighboring C–H and C–C bonds stabilize them by hyperconjugation."
    - "So the same order holds: 3° > 2° > 1° > methyl → **(CH_{3})_{3}C·**."
```
