---
unit: ch20
order: 4
slug: anhydrides
title: Anhydrides
summary: Naming symmetric, mixed and cyclic anhydrides, making them, and their acyl-chloride-like reactions.
status: draft
updated: 2026-12-08
---

## Naming

- Suffix: **-oic anhydride**.
- **Symmetric**: name as the acid, but replace **acid** with **anhydride** (propanoic acid → propanoic anhydride).
- **Mixed**: list both acid names **alphabetically**, then **anhydride** (acetic propanoic anhydride).

```mol
alt: Propanoic anhydride, two propanoyl groups joined through one oxygen. Acetic propanoic anhydride, an acetyl and a propanoyl group joined through oxygen. Pentanedioic anhydride, a six-membered ring containing an oxygen flanked by two carbonyl groups.
caption: Symmetric, mixed and cyclic anhydrides.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from az a3 330 "O"
from aq1 az 30
from aqo aq1 90 "O"
bond aq1=aqo
from aq2 aq1 330
from aq3 aq2 30
color az
origin 0 0
text 2.2 -1.0 "propanoic anhydride" cap
origin 6.0 0
at b1 0 0
from b2 b1 30
from bo b2 90 "O"
bond b2=bo
from bz b2 330 "O"
from bq1 bz 30
from bqo bq1 90 "O"
bond bq1=bqo
from bq2 bq1 330
from bq3 bq2 30
color bz
origin 0 0
text 7.7 -1.0 "acetic propanoic anhydride" cap
at c1 12.6 0.7 "O"
at c2 13.466 0.2
at c3 13.466 -0.8
at c4 12.6 -1.3
at c5 11.734 -0.8
at c6 11.734 0.2
bond c1-c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5-c6
bond c6-c1
origin 12.6 -0.3
from ca c2 30 0.85 "O"
bond c2=ca
from cb c6 150 0.85 "O"
bond c6=cb
origin 0 0
color c1
text 12.6 -1.9 "pentanedioic anhydride (cyclic)" cap
```

## Making anhydrides

- **Heat** two carboxylic acids → anhydride + H<sub>2</sub>O. A **diacid** that can close a 5- or 6-membered ring gives a **cyclic anhydride**.
- **Acyl chloride + carboxylic acid** (with pyridine), or **acyl chloride + carboxylate salt** → anhydride. This is how you make **mixed** anhydrides.

```mol
alt: Pentanedioic acid, heated, loses water to give the cyclic anhydride. Acetyl chloride plus sodium propanoate gives acetic propanoic anhydride.
caption: Heat closes the ring. An acyl chloride plus a carboxylate gives a mixed anhydride.
origin 0 0
at g1 0 0
from g2 g1 330
from g3 g2 30
from g4 g3 330
from g5 g4 30
from go1 g1 270 "O"
bond g1=go1
from gh1 g1 150 "HO"
from go5 g5 90 "O"
bond g5=go5
from gh5 g5 330 "OH"
color gh1 gh5
origin 0 0
text 1.7 -1.9 "pentanedioic acid" cap
arrow 5.0 0.3 7.0 0.3
text 6.0 0.7 "heat" num
text 6.0 -0.15000000000000002 "− H_{2}O" num
at c1 9.2 1.0 "O"
at c2 10.066 0.5
at c3 10.066 -0.5
at c4 9.2 -1.0
at c5 8.334 -0.5
at c6 8.334 0.5
bond c1-c2
bond c2-c3
bond c3-c4
bond c4-c5
bond c5-c6
bond c6-c1
origin 9.2 0.0
from ca c2 30 0.85 "O"
bond c2=ca
from cb c6 150 0.85 "O"
bond c6=cb
origin 0 0
color c1
text 9.2 -1.6 "cyclic anhydride" cap
origin 0 -4.0
at x1 0 0
from x2 x1 30
from xo x2 90 "O"
bond x2=xo
from xz x2 330 "Cl"
color xz
origin 0 0
text 1.0 -5.0 "acetyl chloride" cap
text 2.9 -3.9 "+" bold
origin 3.6 -4.0
at y1 0 0
from y2 y1 330
from y3 y2 30
from yo y3 90 "O"
bond y3=yo
from yz y3 330 "O"
color yz
charge yz - 330
origin 0 0
text 7.4 -4.4 "Na⁺" bold
text 5.0 -5.0 "sodium propanoate" cap
arrow 8.2 -3.7 9.6 -3.7
origin 10.2 -4.0
at z1 0 0
from z2 z1 30
from zo z2 90 "O"
bond z2=zo
from zz z2 330 "O"
from zq1 zz 30
from zqo zq1 90 "O"
bond zq1=zqo
from zq2 zq1 330
from zq3 zq2 30
color zz
origin 0 0
text 12.0 -5.0 "acetic propanoic anhydride" cap
```

## Reactions

- **Same reactions as acyl chlorides**, but **no pyridine** is needed with the mild nucleophiles.
- Mild nucleophiles: **R'OH** → ester, **HNR<sub>2</sub>** → amide, **H<sub>2</sub>O** → carboxylic acid.
- Hydrides and organometallics: **LiAlH<sub>4</sub>** → 1° alcohol, **LiAl(Ot-Bu)<sub>3</sub>H** → aldehyde, **R'–MgBr** → 3° alcohol, **R'<sub>2</sub>CuLi** → ketone.
- One half becomes the product; the other half leaves as a **carboxylic acid** (or carboxylate).

```mol
alt: Acetic anhydride reacts with ethanol to give ethyl acetate plus acetic acid as a by-product.
caption: Half the anhydride ends up in the product, half leaves as an acid.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from az a2 330 "O"
from aq1 az 30
from aqo aq1 90 "O"
bond aq1=aqo
from aq2 aq1 330
color az
origin 0 0
text 1.7 -1.0 "acetic anhydride" cap
arrow 4.2 0.3 6.6 0.3
text 5.4 0.7 "CH_{3}CH_{2}OH" num
origin 7.2 0
at e1 0 0
from e2 e1 30
from eo e2 90 "O"
bond e2=eo
from ez e2 330 "O"
color ez
from ee1 ez 30
from ee2 ee1 330
origin 0 0
text 8.5 -1.0 "ethyl acetate" cap
text 10.9 0.2 "+" bold
origin 11.6 0
at h1 0 0
from h2 h1 30
from ho h2 90 "O"
bond h2=ho
from hz h2 330 "OH"
color hz
origin 0 0
text 12.4 -1.0 "acetic acid (by-product)" cap
```

```quiz
- q: Acetic anhydride reacts with ethanol. What forms?
  choices:
    - text: ethyl acetate and acetic acid
      ok: true
      why: Right. One acetyl half goes to the ethanol O, and the other half leaves as acetic acid.
    - text: ethyl acetate and HCl
      why: HCl is the by-product of an acyl chloride. An anhydride releases a carboxylic acid.
    - text: two molecules of ethyl acetate
      why: Only one half of the anhydride is transferred. The other half leaves as the acid.
  steps:
    - "Anhydride + R′OH → ester + carboxylic acid."
    - "Products: **ethyl acetate + acetic acid**."
- q: Name the mixed anhydride CH_{3}CO–O–COCH_{2}CH_{3}.
  choices:
    - text: propanoic acetic anhydride
      why: The two acid names go in alphabetical order, so acetic comes first.
    - text: acetyl propanoate
      why: That reads like an ester name. Anhydrides end in “anhydride”.
    - text: acetic propanoic anhydride
      ok: true
      why: Right. Name both acids alphabetically, then add “anhydride”.
  steps:
    - "Halves: acetic acid (2 C) and propanoic acid (3 C)."
    - "Alphabetical, then anhydride: **acetic propanoic anhydride**."
```
