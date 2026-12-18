---
unit: ch18
order: 4
slug: nucleophilic-aromatic-substitution
title: "Nucleophilic aromatic substitution: SNAr and benzyne"
summary: Addition-elimination through a Meisenheimer complex, and elimination-addition through benzyne.
status: draft
updated: 2026-12-08
---

## S<sub>N</sub>Ar (addition–elimination)

Here the **ring is the electrophile** and a nucleophile replaces a leaving group.

**Requirements:**
- A **strong EWG** on the ring (NO<sub>2</sub>, CF<sub>3</sub>).
- A **good leaving group** X (Cl, Br, I, OTf) **ortho or para** to the EWG. **Meta does not work.**

**Mechanism:**
1. Nu⁻ adds to the carbon holding X → a negatively charged **[[Meisenheimer complex]]**. The EWG ortho/para stabilizes the − charge by resonance (that's why meta fails).
2. X⁻ leaves and aromaticity returns.

```mol
alt: 1-Chloro-4-nitrobenzene reacts with sodium methoxide. Methoxide adds to the carbon bearing chlorine, giving the Meisenheimer complex with a negative charge on the ring carbon that holds the nitro group. Loss of chloride gives 1-methoxy-4-nitrobenzene.
caption: Add first, then eliminate.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "Cl"
from as1 a4 270 0.85 "NO2"
origin 0 0
arrow 2.6 0.3 4.6 0.3
text 3.5999999999999996 0.7 "NaOCH_{3}" num
origin 6.2 0
ring m 0 0 6 90
bond m2=m3
bond m5=m6
from ms0 m1 150 0.85 "Cl"
from ms1 m1 30 0.85 "OCH3"
from ms2 m4 270 0.85 "NO2"
origin 0 0
charge m4 - 330
text 6.2 -2.6 "Meisenheimer complex" cap
arrow 8.4 0.3 10.2 0.3
text 9.3 0.7 "− Cl⁻" num
origin 11.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "OCH3"
from bs1 b4 270 0.85 "NO2"
origin 0 0
color bs0
text 11.6 -2.6 "1-methoxy-4-nitrobenzene" cap
```

**Watch it step by step.** Follow the − charge of the Meisenheimer complex from C2 to C4 to a nitro oxygen, then back out as Cl⁻ leaves:

```widget
mechanism snar
```


## Elimination–addition (benzyne)

When there is **no EWG**, a very strong base such as NaNH<sub>2</sub> can still replace X, but by a different route.

1. **Elimination:** the base removes the H **next to** X, and X leaves → **[[benzyne]]**, a ring with a strained "triple bond".
2. **Addition:** the nucleophile adds to **either end** of that triple bond, then picks up H<sup>+</sup>.

- Because the Nu can land on either carbon, **more than one isomer** forms.

```mol
alt: 4-Chlorotoluene with sodium amide in liquid ammonia forms 4-methylbenzyne. Amide adds to either carbon of the triple bond, giving a mixture of 4-methylaniline and 3-methylaniline.
caption: Benzyne: NH₂ can end up where Cl was, or one carbon over.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "Cl"
from as1 a4 270 0.85
origin 0 0
text 1.0 -2.4 "4-chlorotoluene" cap
arrow 2.6 0.3 4.8 0.3
text 3.7 0.7 "NaNH_{2}" num
text 3.7 -0.15000000000000002 "NH_{3}(l)" num
origin 6.2 0
ring y 0 0 6 90
bond y3=y4
bond y5=y6
from ys0 y4 270 0.85
origin 0 0
bond y1#y2
text 6.2 -2.4 "benzyne" cap
arrow 7.8 0.6 9.4 1.4
arrow 7.8 -0.2 9.4 -1.2
text 8.4 2.0 "NH_{2}⁻, then H^{+}" num
origin 11.0 1.6
ring p 0 0 6 90
bond p1=p2
bond p3=p4
bond p5=p6
from ps0 p1 90 0.85 "NH2"
from ps1 p4 270 0.85
origin 0 0
color ps0
text 12.6 1.4 "4-methylaniline" start
origin 11.0 -2.4
ring q 0 0 6 90
bond q1=q2
bond q3=q4
bond q5=q6
from qs0 q2 30 0.85 "NH2"
from qs1 q4 270 0.85
origin 0 0
color qs0
text 12.6 -2.6 "3-methylaniline" start
```

**Watch it step by step.** Elimination to benzyne, then addition of amide and protonation:

```widget
mechanism benzyne
```

```quiz
- q: Which compound reacts with NaOCH_{3} by S_{N}Ar?
  choices:
    - text: chlorobenzene
      why: With no EWG on the ring, nothing stabilizes the negative Meisenheimer complex.
    - text: 1-chloro-3-nitrobenzene
      why: The NO_{2} is meta to the Cl, so it can’t take the negative charge by resonance.
    - text: 1-chloro-4-nitrobenzene
      ok: true
      why: Right. The NO_{2} is para to the leaving group, so it stabilizes the Meisenheimer complex.
  steps:
    - "S_{N}Ar needs a strong EWG **ortho or para** to the leaving group."
    - "Only **1-chloro-4-nitrobenzene** has that."
- q: 4-Chlorotoluene is heated with NaNH_{2} in NH_{3}. What forms?
  choices:
    - text: only 4-methylaniline (p-toluidine)
      why: The reaction goes through benzyne, and NH_{2}^{−} can add to either end of it.
    - text: a mixture of 3- and 4-methylaniline
      ok: true
      why: Right. Elimination gives a benzyne between C3 and C4, and the amide adds at either carbon.
    - text: no reaction, since there is no EWG on the ring
      why: Without an EWG, S_{N}Ar can’t happen, but a very strong base takes the benzyne route instead.
  steps:
    - "No EWG + very strong base (NaNH_{2}) → elimination–addition through **benzyne**."
    - "Benzyne forms between the Cl carbon (C4) and its neighbor (C3)."
    - "NH_{2}^{−} adds to either end → **3- and 4-methylaniline**."
```
