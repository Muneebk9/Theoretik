---
unit: ch20
order: 7
slug: nitriles
title: Nitriles
summary: Naming nitriles and cyano groups, making them from alkyl halides and amides, and their four key reactions.
status: draft
updated: 2026-12-08
---

## Naming

- **Common names**: like the acid, but **-oic acid → -onitrile** (benzoic acid → benzonitrile).
- **IUPAC**: alkane name + **-nitrile**. The nitrile carbon is **C1**.
- When it is a **substituent** on a chain or ring with a higher-priority group, it is a **cyano** group.

```mol
alt: Butanenitrile, a four-carbon chain ending in C≡N. 4-Methylbenzonitrile, a benzene ring with CN and, para to it, a methyl. 4-Cyanobutanoic acid, a butanoic acid with a CN group on carbon 4.
caption: -nitrile when it's the main group, cyano when it isn't.
origin 0 0
at a1 0 0
from a2 a1 330
from a3 a2 30
from a4 a3 330
from an a4 330 "N"
bond a4#an
color an
origin 0 0
text 1.5 -1.7 "butanenitrile" cap
origin 5.6 -0.2
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
from bs1 b5 210 0.85
origin 0 0
origin 5.6 -0.2
from bn bs0 30 "N"
bond bs0#bn
color bn
origin 0 0
text 5.8 -1.8 "4-methylbenzonitrile" cap
origin 10.2 0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from co c4 90 "O"
bond c4=co
from cz c4 330 "OH"
color cz
from cx c1 210
from cy cx 210 "N"
bond cx#cy
color cy
origin 0 0
text 12.0 -1.7 "4-cyanobutanoic acid" cap
```

## Making nitriles

| From | Reagents | Notes |
|---|---|---|
| **alkyl halide** (or OTs, OTf) | **NaCN** | S<sub>N</sub>2, adds one carbon |
| **1° amide** | **SOCl<sub>2</sub>** | dehydration |

```mol
alt: 1-Bromobutane with sodium cyanide gives pentanenitrile by SN2. Benzamide with thionyl chloride gives benzonitrile.
caption: Two ways to a nitrile.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ab a4 330 "Br"
origin 0 0
text 1.6 -1.0 "1-bromobutane" cap
arrow 4.0 0.3 6.4 0.3
text 5.2 0.7 "NaCN" num
text 5.2 -0.15000000000000002 "S_{N}2" num
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bn b5 330 "N"
bond b5#bn
color bn
origin 0 0
text 8.8 -1.0 "pentanenitrile" cap
origin 1.0 -3.8
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85
origin 0 0
origin 1.0 -3.8
from co cs0 90 "O"
bond cs0=co
from cn cs0 330 "NH2"
origin 0 0
text 1.6 -5.4 "benzamide (1° amide)" cap
arrow 4.4 -3.5 6.8 -3.5
text 5.6 -3.1 "SOCl_{2}" num
origin 8.2 -3.8
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d2 30 0.85
origin 0 0
origin 8.2 -3.8
from dn ds0 30 "N"
bond ds0#dn
color ds0 dn
origin 0 0
text 8.4 -5.4 "benzonitrile" cap
```

## Reactions

| Reagents | Product |
|---|---|
| **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | **1° amine** (R–CH<sub>2</sub>NH<sub>2</sub>) |
| **1. R'–MgBr, 2. H<sub>2</sub>O, H<sup>+</sup>** | **ketone** |
| **H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** (acidic hydrolysis) |
| **1. NaOH, H<sub>2</sub>O, heat, 2. H<sub>2</sub>O, H<sup>+</sup>** | **carboxylic acid** (basic hydrolysis) |

```mol
alt: Butanenitrile with LiAlH4 gives butan-1-amine. With methylmagnesium bromide then acid it gives pentan-2-one. With aqueous acid, or with sodium hydroxide, water and heat then acid, it gives butanoic acid.
caption: A Grignard adds once to a nitrile and stops at the ketone.
origin 0 -0.3
at c1 0 0
from c2 c1 330
from c3 c2 30
from c4 c3 330
from cn c4 330 "N"
bond c4#cn
color cn
origin 0 0
text 1.5 -1.9 "butanenitrile" cap

line 4.4 0.2 5.2 4.05
arrow 5.2 4.05 8.4 4.05
text 6.800000000000001 4.45 "1. LiAlH_{4}" num
text 6.800000000000001 3.5999999999999996 "2. H_{2}O, H^{+}" num
origin 9.0 3.75
at l1 0 0
from l2 l1 30
from l3 l2 330
from l4 l3 30
from lh l4 330 "NH2"
color lh
origin 0 0
text 14.0 3.95 "1° amine" start
line 4.4 0.2 5.2 1.35
arrow 5.2 1.35 8.4 1.35
text 6.800000000000001 1.75 "1. CH_{3}MgBr" num
text 6.800000000000001 0.9000000000000001 "2. H_{2}O, H^{+}" num
origin 9.0 1.05
at k1 0 0
from k2 k1 30
from k3 k2 330
from k4 k3 30
from ko k4 90 "O"
bond k4=ko
from kz k4 330
origin 0 0
text 14.0 1.25 "ketone" start
line 4.4 0.2 5.2 -1.35
arrow 5.2 -1.35 8.4 -1.35
text 6.800000000000001 -0.9500000000000001 "H_{2}O, H^{+}" num
origin 9.0 -1.65
at h1 0 0
from h2 h1 30
from h3 h2 330
from h4 h3 30
from ho h4 90 "O"
bond h4=ho
from hz h4 330 "OH"
color hz
origin 0 0
text 14.0 -1.45 "acidic hydrolysis" start
line 4.4 0.2 5.2 -4.05
arrow 5.2 -4.05 8.4 -4.05
text 6.800000000000001 -3.65 "1. NaOH, H_{2}O, heat" num
text 6.800000000000001 -4.5 "2. H_{2}O, H^{+}" num
origin 9.0 -4.35
at s1 0 0
from s2 s1 30
from s3 s2 330
from s4 s3 30
from so s4 90 "O"
bond s4=so
from sz s4 330 "OH"
color sz
origin 0 0
text 14.0 -4.15 "basic hydrolysis" start
```

**Watch the acid route step by step.** Water adds across the C≡N to give the amide, which then hydrolyzes like any amide:

```widget
mechanism nitrile-hydrolysis
```

```quiz
- q: 1-Bromobutane reacts with NaCN. What is the product?
  choices:
    - text: butanenitrile
      why: The CN carbon is added to the chain, so the nitrile has one more carbon than the bromide.
    - text: pentanenitrile
      ok: true
      why: Right. Cyanide does S_{N}2 on the 1° bromide, adding one carbon, and the nitrile carbon counts as C1.
    - text: but-1-ene
      why: CN^{−} is a good nucleophile and a fairly weak base, and the halide is 1°, so S_{N}2 wins.
  steps:
    - "1° alkyl halide + NaCN → S_{N}2 → R–CN."
    - "4 carbons + the CN carbon = 5 → **pentanenitrile**."
- q: Propanenitrile is treated with 1. CH_{3}MgBr, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: butan-2-one
      ok: true
      why: Right. The Grignard adds once to the C≡N, and the acid workup turns the C=N into a C=O.
    - text: 2-methylbutan-2-ol
      why: Grignards add twice to esters, not nitriles. After one addition the nitrile is a charged imine salt that doesn’t react again.
    - text: propanoic acid
      why: That comes from hydrolysis (water and acid alone). Here the Grignard adds a carbon first.
  steps:
    - "Nitrile + R′–MgBr, then H_{3}O^{+} → **ketone**."
    - "CH_{3}CH_{2}C≡N + CH_{3} → CH_{3}CH_{2}COCH_{3} = **butan-2-one**."
```
