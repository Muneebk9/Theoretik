---
unit: ch21
order: 4
slug: claisen-condensations
title: Claisen condensations
summary: The ester version of the aldol, crossed Claisens, and ring-forming Dieckmann cyclizations, all giving β-keto esters.
status: draft
updated: 2026-12-08
---

## Claisen condensation

- **Same idea as the aldol**, but with **esters** → a **[[β-keto ester|beta-keto-ester]]**.
- Base: an **alkoxide (NaOR)**, not hydroxide, so the ester isn't hydrolyzed (**saponification**, Ch 20).
- The **alkoxide must match the ester's OR** (NaOEt with ethyl esters) to avoid **transesterification**.
- **2 equivalents** of the ester: one is the **nucleophile** (enolate), one is the **electrophile** (C=O).
- **1. NaOR, 2. H<sub>2</sub>O, H<sup>+</sup>**.

```mol
alt: Two molecules of ethyl propanoate with sodium ethoxide, then acid, give ethyl 2-methyl-3-oxopentanoate. The new bond joins the alpha carbon of one ester to the carbonyl carbon of the other, which loses its ethoxy group.
caption: Ester + ester → β-keto ester.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from ao a3 90 "O"
bond a3=ao
from ax a3 330 "O"
from ae1 ax 30
from ae2 ae1 330
origin 0 0
text 1.7 -1.0 "ethyl propanoate (2 equiv.)" cap
arrow 4.8 0.3 7.2 0.3
text 6.0 0.7 "1. NaOCH_{2}CH_{3}" num
text 6.0 -0.15000000000000002 "2. H_{2}O, H^{+}" num
origin 8.0 0
at q1 0 0
from q2 q1 330
from q3 q2 30
from q4 q3 330
from q5 q4 30
from qa q3 90 "O"
bond q3=qa
from qm q4 270
from qQo q5 90 "O"
bond q5=qQo
from qQx q5 330 "O"
from qQe1 qQx 30
from qQe2 qQe1 330
mark q3 q4
color qm
origin 0 0
text 11.0 -1.9 "a β-keto ester" cap
```

**Watch it step by step.** Shown with ethyl acetate, the classic example; ethyl propanoate goes the same way:

```widget
mechanism claisen
```

## Crossed Claisen

- **Two different esters**: one **with α-H** (nucleophile), one **without** (electrophile; R = Ph, H or t-butyl).

```mol
alt: Ethyl acetate, which has alpha hydrogens, and ethyl benzoate, which has none, with sodium ethoxide then acid give ethyl 3-oxo-3-phenylpropanoate.
caption: The ester with no α-H can only be the electrophile.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from ax a2 330 "O"
from ae1 ax 30
from ae2 ae1 330
origin 0 0
text 1.3 -1.0 "ethyl acetate (has α-H)" cap
text 4.0 0.1 "+" bold
origin 5.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 5.6 0
from bQo bs0 90 "O"
bond bs0=bQo
from bQx bs0 330 "O"
from bQe1 bQx 30
from bQe2 bQe1 330
origin 0 0
text 6.6 -1.6 "ethyl benzoate (no α-H)" cap
arrow 10.4 0.3 12.8 0.3
text 11.600000000000001 0.7 "1. NaOCH_{2}CH_{3}" num
text 11.600000000000001 -0.15000000000000002 "2. H_{2}O, H^{+}" num
origin 14.2 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 14.2 0
from co cs0 90 "O"
bond cs0=co
from cc cs0 330
from cd cc 30
from cQo cd 90 "O"
bond cd=cQo
from cQx cd 330 "O"
from cQe1 cQx 30
from cQe2 cQe1 330
mark cs0 cc
origin 0 0
text 16.0 -1.6 "ethyl 3-oxo-3-phenylpropanoate" cap
```

## Dieckmann cyclization

- An **intramolecular Claisen**: a **diester** forms a **cyclic β-keto ester**.

```mol
alt: Diethyl heptanedioate with sodium ethoxide, then acid, closes a six-membered ring: ethyl 2-oxocyclohexane-1-carboxylate.
caption: A diester → a ring.
origin 0 0
at h1 0 0
from h2 h1 330
from h3 h2 30
from h4 h3 330
from h5 h4 30
from h6 h5 330
from h7 h6 30
from ha h1 90 "O"
bond h1=ha
from hx h1 210 "O"
from hy hx 150
from hz hy 210
from hQo h7 90 "O"
bond h7=hQo
from hQx h7 330 "O"
from hQe1 hQx 30
from hQe2 hQe1 330
mark h2 h7
origin 0 0
text 3.0 -1.2 "diethyl heptanedioate" cap
arrow 8.2 0.3 10.6 0.3
text 9.399999999999999 0.7 "1. NaOCH_{2}CH_{3}" num
text 9.399999999999999 -0.15000000000000002 "2. H_{2}O, H^{+}" num
origin 12.0 -0.2
ring k 0 0 6 90
from ks0 k1 90 0.85 "O"
origin 0 0
bond k1=ks0
from kc k2 30
from kQo kc 90 "O"
bond kc=kQo
from kQx kc 330 "O"
from kQe1 kQx 30
from kQe2 kQe1 330
mark k1 k2
text 12.6 -1.8 "a cyclic β-keto ester" cap
```

```quiz
- q: Ethyl acetate is treated with 1. NaOEt, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: ethyl 3-hydroxybutanoate
      why: The ethoxide leaves from the added ester, so the C=O stays. Claisen gives a β-keto ester, not a β-hydroxy one.
    - text: acetone
      why: The ester group stays in the product. Losing CO_{2} would need H_{3}O^{+} and heat after hydrolysis.
    - text: ethyl acetoacetate (ethyl 3-oxobutanoate)
      ok: true
      why: Right. One ester’s enolate adds to another’s C=O and ethoxide leaves, giving a β-keto ester.
  steps:
    - "Claisen condensation: 2 esters → **β-keto ester** + ROH."
    - "2 × CH_{3}CO_{2}Et → CH_{3}COCH_{2}CO_{2}Et = **ethyl acetoacetate**."
- q: Why is NaOEt used for the Claisen of an ethyl ester instead of NaOH?
  choices:
    - text: NaOH would hydrolyze (saponify) the ester.
      ok: true
      why: Right. Hydroxide attacks the ester and turns it into a carboxylate. Ethoxide matches the OEt, so swapping it changes nothing.
    - text: NaOH is too weak to remove an α-H.
      why: Hydroxide is used for aldols. The problem here is that it destroys the ester.
    - text: NaOEt makes the reaction irreversible by itself.
      why: The choice of NaOEt is about not hydrolyzing or transesterifying the ester.
  steps:
    - "Hydroxide + ester → saponification."
    - "Use the **alkoxide that matches the ester** (NaOEt for ethyl esters)."
```
