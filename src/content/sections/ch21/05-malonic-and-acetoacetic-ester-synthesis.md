---
unit: ch21
order: 5
slug: malonic-and-acetoacetic-ester-synthesis
title: Malonic ester and acetoacetic ester synthesis
summary: Alkylating a doubly activated CH₂, then hydrolysis and decarboxylation, to make carboxylic acids or methyl ketones.
status: draft
updated: 2026-12-08
---

## The idea

- Start with a CH<sub>2</sub> **between two C=O groups**: its H is easy to remove.
- **1. NaOEt** makes the enolate, **2. R–X** alkylates it (repeat steps 1–2 to add a second R).
- **Last step: H<sub>3</sub>O<sup>+</sup>, heat**: hydrolyzes the ester(s), then loses **CO<sub>2</sub>** (**acid-catalyzed [[decarboxylation]]**).

| Synthesis | Start | Final product |
|---|---|---|
| **[[Malonic ester synthesis]]** | diethyl malonate | **carboxylic acid** |
| **[[Acetoacetic ester synthesis]]** | ethyl acetoacetate | **methyl ketone** |

```mol
alt: Diethyl malonate, with its central CH2 circled. Top: sodium ethoxide, then 1-bromopropane, then aqueous acid with heat gives pentanoic acid plus carbon dioxide. Bottom: sodium ethoxide, iodomethane, sodium ethoxide again, bromoethane, then aqueous acid with heat gives 2-methylbutanoic acid plus carbon dioxide.
caption: Malonic ester: one or two R groups → a carboxylic acid.
origin 0 0
at ac 0 0
from a1 ac 150
from a1o a1 90 "O"
bond a1=a1o
from a1x a1 210 "O"
from a1e a1x 150
from a1f a1e 210
from a2 ac 30
from a2o a2 90 "O"
bond a2=a2o
from a2x a2 330 "O"
from a2e a2x 30
from a2f a2e 330
mark ac
origin 0 0
text 0 -1.0 "diethyl malonate" cap
arrow 3.4 0.3 7.2 0.3
text 5.3 1.6 "1. NaOCH_{2}CH_{3}" num
text 5.3 1.15 "2. CH_{3}CH_{2}CH_{2}Br" num
text 5.3 0.7 "3. H_{3}O^{+}, heat" num
origin 8.0 0
at p1 0 0
from p2 p1 330
from p3 p2 30
from p4 p3 330
from p5 p4 30
from po p5 90 "O"
bond p5=po
from pz p5 330 "OH"
color pz
color p4 p3 p2 p1
origin 0 0
text 9.8 -1.0 "pentanoic acid" cap
text 13.4 0.1 "+ CO_{2}" bold start
origin 0 -5.2
at bc 0 0
from b1 bc 150
from b1o b1 90 "O"
bond b1=b1o
from b1x b1 210 "O"
from b1e b1x 150
from b1f b1e 210
from b2 bc 30
from b2o b2 90 "O"
bond b2=b2o
from b2x b2 330 "O"
from b2e b2x 30
from b2f b2e 330
mark bc
origin 0 0
text 0 -6.2 "diethyl malonate" cap
arrow 3.4 -4.9 7.2 -4.9
text 5.3 -2.7 "1. NaOCH_{2}CH_{3}" num
text 5.3 -3.15 "2. CH_{3}I" num
text 5.3 -3.6 "3. NaOCH_{2}CH_{3}" num
text 5.3 -4.05 "4. CH_{3}CH_{2}Br" num
text 5.3 -4.5 "5. H_{3}O^{+}, heat" num
origin 8.0 -5.2
at q1 0 0
from q2 q1 30
from q3 q2 330
from q4 q3 30
from qo q4 90 "O"
bond q4=qo
from qz q4 330 "OH"
color qz
from qm q3 270
color qm q1 q2
origin 0 0
text 9.6 -6.9 "2-methylbutanoic acid" cap
text 12.6 -5.1 "+ CO_{2}" bold start
```

```mol
alt: Ethyl acetoacetate, with its central CH2 circled, reacts with sodium ethoxide, then benzyl bromide, then aqueous acid with heat, giving 4-phenylbutan-2-one plus carbon dioxide.
caption: Acetoacetic ester: → a methyl ketone.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 90 "O"
bond a2=ao
from a3 a2 330
from a4 a3 30
from aQo a4 90 "O"
bond a4=aQo
from aQx a4 330 "O"
from aQe1 aQx 30
from aQe2 aQe1 330
mark a3
origin 0 0
text 2.2 -1.0 "ethyl acetoacetate" cap
arrow 5.6 0.3 9.2 0.3
text 7.4 1.6 "1. NaOCH_{2}CH_{3}" num
text 7.4 1.15 "2. C_{6}H_{5}CH_{2}Br" num
text 7.4 0.7 "3. H_{3}O^{+}, heat" num
origin 10.0 0
at k1 0 0
from k2 k1 30
from ko k2 90 "O"
bond k2=ko
from k3 k2 330
from k4 k3 30
color k4
at r1 3.464 0.0
at r2 4.33 0.5
at r3 5.196 0.0
at r4 5.196 -1.0
at r5 4.33 -1.5
at r6 3.464 -1.0
bond r1=r2
bond r2-r3
bond r3=r4
bond r4-r5
bond r5=r6
bond r6-r1
bond k4-r1
origin 0 0
text 12.2 -1.9 "4-phenylbutan-2-one (a methyl ketone)" cap
text 15.6 0.1 "+ CO_{2}" bold start
```

**Watch the last step.** After H<sub>3</sub>O<sup>+</sup> hydrolyzes the ester, the β-keto acid loses CO<sub>2</sub>:

```widget
mechanism decarboxylation
```

- **Tip:** to plan one, find the **α-carbon** of the target acid or methyl ketone. Each group on it (other than H) is an **R–X** you add.

```quiz
- q: Diethyl malonate is treated with 1. NaOEt, 2. CH_{3}CH_{2}Br, 3. H_{3}O^{+}, heat. What is the product?
  choices:
    - text: propanoic acid
      why: The ethyl adds 2 carbons to the CH_{2}, and one carboxyl carbon stays. That makes 4 carbons, not 3.
    - text: pentanoic acid
      why: Count again. One of the two carboxyl carbons leaves as CO_{2}.
    - text: butanoic acid
      ok: true
      why: Right. The α-carbon keeps the ethyl and one COOH; the other COOH leaves as CO_{2}. CH_{3}CH_{2}CH_{2}COOH.
  steps:
    - "Alkylate: CH_{2}(CO_{2}Et)_{2} → EtCH(CO_{2}Et)_{2}."
    - "H_{3}O^{+}, heat: hydrolyze both esters, lose one CO_{2}."
    - "EtCH_{2}COOH = **butanoic acid**."
- q: Ethyl acetoacetate is treated with 1. NaOEt, 2. CH_{3}I, 3. H_{3}O^{+}, heat. What is the product?
  choices:
    - text: butan-2-one
      ok: true
      why: Right. The CH_{3} goes on the α-carbon, then the ester is hydrolyzed and CO_{2} is lost, leaving CH_{3}COCH_{2}CH_{3}.
    - text: acetone
      why: That would be the product without the alkylation step. The CH_{3}I adds a carbon.
    - text: pentan-2-one
      why: Count again. The ester carbon leaves as CO_{2}, so only the acetyl part and the new CH_{3} remain on the α-carbon.
  steps:
    - "Acetoacetic ester synthesis → a **methyl ketone**."
    - "The α-carbon gets the CH_{3}; the CO_{2}Et leaves as CO_{2}."
    - "CH_{3}CO–CH_{2}CH_{3} = **butan-2-one**."
```
