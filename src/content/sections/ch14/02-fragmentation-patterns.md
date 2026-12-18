---
unit: ch14
order: 2
slug: fragmentation-patterns
title: Fragmentation patterns in EI
summary: The breakups to know - alcohols, amines, McLafferty for carbonyls, esters, and the tropylium ion.
status: draft
updated: 2026-12-08
---

Each pattern below starts from the molecular ion [M]<sup>•+</sup>. Only the **charged** piece is observed.

## Alcohols

- **[[α-cleavage|alpha-cleavage]]:** the bond between the carbinol carbon and its neighbor (the α,β C–C bond) breaks. An alkyl radical leaves and a resonance-stabilized cation with C=OH<sup>+</sup> remains.
- **Dehydration:** loss of H<sub>2</sub>O gives an alkene radical cation at **[M − 18]**.

```mol
alt: Butan-2-ol, molecular ion m/z 74. Alpha-cleavage loses an ethyl radical and gives the cation CH3CH=OH+ at m/z 45. Dehydration loses water and gives the but-2-ene radical cation at m/z 56, which is M minus 18.
caption: Two ways an alcohol breaks: α-cleavage and loss of water.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a2 90 "OH"
origin 0 0
text 1.3 -1.0 "butan-2-ol" cap
text 1.3 -1.5 "[M]^{•+} m/z 74" num
arrow 3.2 0.3 5.6 0.3
text 4.4 0.7 "α-cleavage" num
origin 6.2 0
at b1 0 0
from b2 b1 30
from bo b2 90 "OH"
bond b2=bo
charge bo + 150
origin 0 0
text 7.0 -1.0 "m/z 45 (observed)" cap
text 9.4 0.3 "+ •CH_{2}CH_{3}" start
origin 0 -3.8
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c2 90 "OH"
origin 0 0
arrow 3.2 -3.5 5.6 -3.5
text 4.4 -3.1 "dehydration" num
text 4.4 -3.95 "− H_{2}O" num
origin 6.2 -3.8
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
bond d2=d3
origin 0 0
text 9.4 -3.5 "•+" bold
text 7.6 -4.8 "m/z 56, [M − 18]^{•+}" cap
```

## Amines

- Same **α-cleavage**: an alkyl radical leaves and a C=NH<sub>2</sub><sup>+</sup> cation (an iminium ion) is observed.

```mol
alt: Butan-2-amine, molecular ion m/z 73. Alpha-cleavage loses an ethyl radical and gives CH3CH=NH2+ at m/z 44.
caption: Amines break next to the C–N carbon, just like alcohols.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from an a2 90 "NH2"
origin 0 0
text 1.3 -1.0 "butan-2-amine" cap
text 1.3 -1.5 "[M]^{•+} m/z 73" num
arrow 3.2 0.3 5.6 0.3
text 4.4 0.7 "α-cleavage" num
origin 6.2 0
at b1 0 0
from b2 b1 30
from bn b2 90 "NH2"
bond b2=bn
charge bn + 150
origin 0 0
text 7.0 -1.0 "m/z 44 (observed)" cap
text 9.6 0.3 "+ •CH_{2}CH_{3}" start
```

## Aldehydes and ketones: McLafferty rearrangement

- Needs a **hydrogen on the γ-carbon** (three carbons away from the C=O carbon).
- The C=O oxygen pulls off that γ-H through a six-membered ring, and the **α,β C–C bond breaks**.
- An alkene leaves (neutral, not seen); the **enol radical cation** is observed: the [[McLafferty fragment|mclafferty-rearrangement]].

```mol
alt: Heptan-4-one, molecular ion m/z 114, with its gamma carbon circled. The McLafferty rearrangement gives the enol radical cation of pent-1-en-2-ol at m/z 86 and loses ethene.
caption: The γ-H moves to O; the α,β bond breaks; ethene leaves.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a4 90 "O"
bond a4=ao
from a5 a4 330
from a6 a5 30
from a7 a6 330
mark a7
origin 0 0
text 2.6 -1.0 "heptan-4-one" cap
text 2.6 -1.5 "[M]^{•+} m/z 114" num
text 5.6 0.45 "γ" num
arrow 6.6 0.3 8.8 0.3
text 7.7 0.7 "McLafferty" num
origin 9.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b4 90 "OH"
from b5 b4 330
bond b4=b5
origin 0 0
text 13.1 0.5 "•+" bold
text 11.4 -1.0 "m/z 86 (observed)" cap
text 13.6 -0.3 "+ H_{2}C=CH_{2}" start
```

## Esters: α-cleavage (Nantz–Laulhé rearrangement)

1. The bond between the C=O carbon and the OR group breaks. RO• leaves and a stable [[acylium ion]] (R–C≡O<sup>+</sup>) is **observed**.
2. The acylium ion can then lose **carbon monoxide** (CO, 28) on its own, giving an **alkyl cation**, which is also observed.

```mol
alt: Methyl butanoate, molecular ion m/z 102. Alpha-cleavage loses a methoxy radical and gives the butanoyl acylium ion CH3CH2CH2C≡O+ at m/z 71. Loss of carbon monoxide then gives the propyl cation at m/z 43.
caption: Ester → acylium ion → alkyl cation.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
from ao a4 270 "O"
bond a4=ao
from ax a4 30 "O"
from am ax 330
origin 0 0
text 2.0 -1.9 "methyl butanoate" cap
text 2.0 -2.4 "[M]^{•+} m/z 102" num
arrow 4.6 0.3 6.6 0.3
text 5.6 0.7 "α-cleavage" num
text 5.6 -0.15000000000000002 "− •OCH_{3}" num
origin 7.0 0
at b1 0 0
from b2 b1 330
from b3 b2 30
from b4 b3 330
from bo b4 330 "O"
bond b4#bo
charge bo + 60
origin 0 0
text 8.6 -1.9 "acylium ion, m/z 71" cap
arrow 10.8 0.3 12.6 0.3
text 11.7 0.7 "− CO" num
origin 13.0 0
at c1 0 0
from c2 c1 330
from c3 c2 30
charge c3 + 30
origin 0 0
text 13.9 -1.9 "alkyl cation, m/z 43" cap
```

## Benzyl groups: the tropylium ion

- A benzene ring with a CH<sub>2</sub>R group loses R• and rearranges to the **[[tropylium ion]]**, C<sub>7</sub>H<sub>7</sub><sup>+</sup>, a very stable aromatic seven-membered ring.
- A peak at **m/z = 91** is the signature of a benzyl group.

```mol
alt: Propylbenzene, molecular ion m/z 120, loses an ethyl radical and gives the tropylium ion, a seven-membered ring with a positive charge, at m/z 91.
caption: m/z 91 = tropylium ion.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
origin 1.0 0
from a8 as0 330
from a9 a8 30
origin 0 0
text 1.6 -1.6 "propylbenzene" cap
text 1.6 -2.1 "[M]^{•+} m/z 120" num
arrow 4.8 0.3 7.0 0.3
text 5.9 0.7 "EI" num
text 5.9 -0.15000000000000002 "− •CH_{2}CH_{3}" num
ring t 8.6 0.1 7 90
bond t1=t2
bond t3=t4
bond t5=t6
text 8.6 0.1 "+" bold
text 8.6 -1.6 "tropylium ion, m/z 91" cap
```

```quiz
- q: A compound’s EI spectrum has a large peak at m/z 91. What does it suggest?
  choices:
    - text: one bromine atom
      why: "Bromine shows up as a 1 : 1 pair of peaks two units apart, not one peak at 91."
    - text: a benzyl group
      ok: true
      why: Right. A ring with CH_{2}R loses R• and forms the aromatic tropylium ion, C_{7}H_{7}^{+}, m/z 91.
    - text: an alcohol losing water
      why: Losing water shows up as M − 18, which depends on M. It isn’t a fixed m/z like 91.
  steps:
    - "C_{7}H_{7}^{+} = 7(12) + 7(1) = 91."
    - "m/z 91 is the signature of a **benzyl group** (tropylium ion)."
- q: An alcohol with M = 88 shows a peak at m/z 70. What was lost?
  choices:
    - text: CO (28), from an acylium ion
      why: 88 − 28 = 60, not 70. And losing CO is an ester (acylium) pattern.
    - text: an ethyl radical (29), by α-cleavage
      why: 88 − 29 = 59, not 70.
    - text: H_{2}O (18), by dehydration
      ok: true
      why: Right. 88 − 18 = 70. Alcohols often lose water, giving an alkene radical cation at M − 18.
  steps:
    - "Mass lost = 88 − 70 = 18."
    - "18 = **H_{2}O**: alcohol dehydration gives [M − 18]."
```
