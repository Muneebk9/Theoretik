---
unit: ch23
order: 5
slug: heck-and-metathesis
title: Heck reaction and alkene metathesis
summary: Coupling an alkene with an organohalide (Heck), and swapping alkene partners with Ru or Mo catalysts (metathesis).
status: draft
updated: 2026-12-08
---

## Heck reaction

- [[Heck reaction]]: **alkene** + **R<sub>1</sub>–X** (organohalide) → R<sub>1</sub> replaces an H on the alkene carbon.
- Catalyst: **Pd(PPh<sub>3</sub>)<sub>4</sub> or Pd(OAc)<sub>2</sub>**. A **base** is required (Et<sub>3</sub>N, NaOAc...).
- No organometallic partner needed: the alkene itself is the other partner.

```mol
alt: Iodobenzene plus methyl acrylate with palladium acetate, triphenylphosphine and triethylamine gives methyl (E)-cinnamate: the phenyl group replaces the hydrogen on the end carbon of the alkene, trans to the ester.
caption: The aryl group goes on the alkene carbon.
at a1 1.7 0.0
at a2 1.275 -0.736
at a3 0.425 -0.736
at a4 0.0 -0.0
at a5 0.425 0.736
at a6 1.275 0.736
bond a1=a2
bond a2-a3
bond a3=a4
bond a4-a5
bond a5=a6
bond a6-a1
from ai a1 0 0.85 "I"
color ai
text 1.2 -1.4 "iodobenzene" cap
text 3.3 0.1 "+" bold
origin 4.0 -0.2
at m1 0 0
from m2 m1 30
bond m1=m2
from m3 m2 330
from mo m3 270 "O"
bond m3=mo
from mx m3 30 "OCH3"
origin 0 0
text 5.2 -1.6 "methyl acrylate" cap
arrow 8.2 0.3 10.8 0.3
text 9.5 0.7 "Pd(OAc)_{2}, PPh_{3}" num
text 9.5 -0.15000000000000002 "Et_{3}N (base)" num
at b1 13.05 0.0
at b2 12.625 -0.736
at b3 11.775 -0.736
at b4 11.35 -0.0
at b5 11.775 0.736
at b6 12.625 0.736
bond b1=b2
bond b2-b3
bond b3=b4
bond b4-b5
bond b5=b6
bond b6-b1
from b7 b1 30 0.85
from b8 b7 330 0.85
bond b7=b8
from b9 b8 30 0.85
from bo b9 90 0.85 "O"
bond b9=bo
from bx b9 330 0.85 "OCH3"
mark b7
text 13.8 -1.4 "methyl (E)-cinnamate" cap
```

## Alkene metathesis

- In [[alkene metathesis]], two alkenes **swap partners** around their C=C, with a **[Ru] or [Mo] catalyst**.
- 2 R–CH=CH<sub>2</sub> → R–CH=CH–R + CH<sub>2</sub>=CH<sub>2</sub>. Ethylene gas leaves.
- Gives **both E and Z** alkenes.
- Important uses:
  - **Ring-closing metathesis:** two C=C in one molecule join → ring + ethylene.
  - **Ring-opening metathesis:** a ring alkene + ethylene → open chain with two C=C at the ends.
  - Polymerization of alkenes is also possible.

```mol
alt: Three metathesis reactions. Two molecules of but-1-ene give hex-3-ene, as a mix of E and Z, plus ethylene. Octa-1,7-diene closes to cyclohexene plus ethylene. Cyclopentene plus ethylene opens to hepta-1,6-diene.
caption: Count the carbons: the C=C halves just trade places.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
bond a1=a2
origin 0 0
text 1.3 -1.1 "but-1-ene (2 eq.)" cap
arrow 3.4 0.0 5.8 0.0
text 4.6 0.4 "[Ru] or [Mo]" num
origin 6.6 0
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from b5 b4 30
from b6 b5 330
bond b3=b4
origin 0 0
text 8.8 -1.1 "hex-3-ene (E and Z)" cap
text 12.8 -0.3 "+  H_{2}C=CH_{2}" bold
origin 0 -3.0
at c1 0 0
from c2 c1 330
from c3 c2 30
from c4 c3 330
from c5 c4 30
from c6 c5 330
from c7 c6 30
from c8 c7 330
bond c1=c2
bond c7=c8
origin 0 0
text 3.0 -4.1 "octa-1,7-diene" cap
arrow 6.6 -3.0 8.6 -3.0
text 7.6 -2.6 "[Ru]" num
text 7.6 -3.45 "ring-closing" num
origin 9.8 -3.1
ring d 0 0 6 90
bond d2=d3
origin 0 0
text 9.8 -4.6 "cyclohexene" cap
text 12.2 -3.3 "+  H_{2}C=CH_{2}" bold
at e1 0.8 -5.749
at e2 1.609 -6.337
at e3 1.3 -7.288
at e4 0.3 -7.288
at e5 -0.009 -6.337
bond e1-e2
bond e2-e3
bond e3=e4
bond e4-e5
bond e5-e1
text 0.8 -7.8 "cyclopentene" cap
text 3.1 -6.6 "+  H_{2}C=CH_{2}" bold
arrow 4.5 -6.4 6.5 -6.4
text 5.5 -6.0 "[Ru]" num
text 5.5 -6.8500000000000005 "ring-opening" num
origin 7.2 -6.6
at f1 0 0
from f2 f1 330
from f3 f2 30
from f4 f3 330
from f5 f4 30
from f6 f5 330
from f7 f6 30
bond f1=f2
bond f6=f7
origin 0 0
text 9.8 -7.7 "hepta-1,6-diene" cap
```

```quiz
- q: Bromobenzene reacts with methyl acrylate (CH_{2}=CHCO_{2}CH_{3}), Pd(OAc)_{2} and Et_{3}N. What forms?
  choices:
    - text: methyl 3-phenylpropanoate
      why: The Heck reaction keeps the C=C. The phenyl replaces an alkene H.
    - text: biphenyl
      why: That would join two aryl groups. In a Heck reaction the aryl couples to the alkene.
    - text: methyl 3-phenylprop-2-enoate, with the phenyl on the end alkene carbon
      ok: true
      why: Right. Heck replaces an alkene H (on the CH_{2} end) with the aryl group, and the C=C stays.
  steps:
    - "Heck: alkene + R_{1}–X, Pd, base → R_{1} replaces an H on the alkene."
    - "Ph goes on the CH_{2} end → **Ph–CH=CH–CO_{2}CH_{3}**."
- q: Octa-1,7-diene, CH_{2}=CH(CH_{2})_{4}CH=CH_{2}, is treated with a Ru metathesis catalyst. What forms?
  choices:
    - text: cyclohexene and ethylene
      ok: true
      why: Right. Ring-closing metathesis joins C2 and C7 with a C=C, closing a six-membered ring, and the two end CH_{2}’s leave as ethylene.
    - text: cyclooctene
      why: The two terminal CH_{2}’s leave as ethylene, so only 6 carbons end up in the ring.
    - text: cyclohexane
      why: Metathesis swaps alkene partners. The ring keeps a C=C.
  steps:
    - "Ring-closing metathesis: two C=C in one molecule → ring alkene + CH_{2}=CH_{2}."
    - "C2 to C7 = 6 ring carbons → **cyclohexene** + ethylene."
```
