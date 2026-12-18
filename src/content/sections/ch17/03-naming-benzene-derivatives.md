---
unit: ch17
order: 3
slug: naming-benzene-derivatives
title: Naming benzene derivatives
summary: One substituent, common names to memorize, ortho/meta/para, and polysubstituted rings.
status: draft
updated: 2026-12-08
---

## One substituent

- Name the substituent, then add **benzene**.

```mol
alt: Chlorobenzene, propylbenzene and nitrobenzene.
caption: Substituent + "benzene".
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85 "Cl"
origin 0 0
text 1.0 -1.6 "chlorobenzene" cap
origin 4.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 4.6 0
from b8 bs0 330
from b9 b8 30
origin 0 0
text 5.0 -1.6 "propylbenzene" cap
origin 9.0 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c2 30 0.85 "NO2"
origin 0 0
text 9.0 -1.6 "nitrobenzene" cap
```

## Common names to memorize

```mol
alt: Eight common names: toluene (methyl), phenol (OH), aniline (NH2), anisole (OCH3), benzoic acid (COOH), acetophenone (C=O with methyl), benzaldehyde (CHO), and styrene (vinyl).
caption: These names are used as parent names.
origin 1.0 0
ring k0 0 0 6 90
bond k01=k02
bond k03=k04
bond k05=k06
from k0s0 k02 30 0.85 "CH3"
origin 0 0
origin 1.0 0
origin 0 0
text 1.3 -1.6 "toluene" cap
origin 5.2 0
ring k1 0 0 6 90
bond k11=k12
bond k13=k14
bond k15=k16
from k1s0 k12 30 0.85 "OH"
origin 0 0
origin 5.2 0
origin 0 0
text 5.5 -1.6 "phenol" cap
origin 9.4 0
ring k2 0 0 6 90
bond k21=k22
bond k23=k24
bond k25=k26
from k2s0 k22 30 0.85 "NH2"
origin 0 0
origin 9.4 0
origin 0 0
text 9.700000000000001 -1.6 "aniline" cap
origin 13.600000000000001 0
ring k3 0 0 6 90
bond k31=k32
bond k33=k34
bond k35=k36
from k3s0 k32 30 0.85 "O"
origin 0 0
origin 13.600000000000001 0
from k3m k3s0 330
origin 0 0
text 13.900000000000002 -1.6 "anisole" cap
origin 1.0 -3.6
ring k4 0 0 6 90
bond k41=k42
bond k43=k44
bond k45=k46
from k4s0 k42 30 0.85
origin 0 0
origin 1.0 -3.6
from k4o k4s0 90 "O"
bond k4s0=k4o
from k4h k4s0 330 "OH"
origin 0 0
text 1.3 -5.2 "benzoic acid" cap
origin 5.2 -3.6
ring k5 0 0 6 90
bond k51=k52
bond k53=k54
bond k55=k56
from k5s0 k52 30 0.85
origin 0 0
origin 5.2 -3.6
from k5o k5s0 90 "O"
bond k5s0=k5o
from k5h k5s0 330
origin 0 0
text 5.5 -5.2 "acetophenone" cap
origin 9.4 -3.6
ring k6 0 0 6 90
bond k61=k62
bond k63=k64
bond k65=k66
from k6s0 k62 30 0.85
origin 0 0
origin 9.4 -3.6
from k6o k6s0 330 "O"
bond k6s0=k6o
origin 0 0
text 9.700000000000001 -5.2 "benzaldehyde" cap
origin 13.600000000000001 -3.6
ring k7 0 0 6 90
bond k71=k72
bond k73=k74
bond k75=k76
from k7s0 k72 30 0.85
origin 0 0
origin 13.600000000000001 -3.6
from k7v k7s0 330
bond k7s0=k7v
origin 0 0
text 13.900000000000002 -5.2 "styrene" cap
```

## Two substituents

1. Show their positions with **ortho** (1,2), **meta** (1,3) or **para** (1,4), often written *o-*, *m-*, *p-*.
2. List the substituents **alphabetically**.
3. If one group makes a common-name compound (toluene, phenol, aniline…), name it as a **derivative of that compound**; that group is C1.

```mol
alt: 1-Chloro-3-nitrobenzene, or meta-chloronitrobenzene; 3-nitrotoluene, or meta-nitrotoluene; and 4-chloroaniline, or para-chloroaniline.
caption: Numbers or o/m/p, both are fine for two groups.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "Cl"
from as1 a3 330 0.85 "NO2"
origin 0 0
text 1.2 -1.8 "1-chloro-3-nitrobenzene" cap
text 1.2 -2.3 "meta-chloronitrobenzene" num
origin 5.6 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "CH3"
from bs1 b3 330 0.85 "NO2"
origin 0 0
text 5.8 -1.8 "3-nitrotoluene" cap
text 5.8 -2.3 "meta-nitrotoluene" num
origin 10.2 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c1 90 0.85 "NH2"
from cs1 c4 270 0.85 "Cl"
origin 0 0
text 11.4 -0.3 "4-chloroaniline" start
text 11.4 -0.8 "para-chloroaniline" num start
```

## Three or more substituents

1. Number to give **all** the substituents the **lowest possible numbers**.
2. List them **alphabetically** (if there's still a tie, the first one alphabetically gets the lower number).
3. If one group makes a common-name compound, name it as that **derivative** (its group is C1).

```mol
alt: 2,4,6-Tribromophenol; 1-bromo-3-chloro-5-ethylbenzene, where the tie of 1,3,5 is broken alphabetically so bromo is C1; and 3,5-dinitrobenzoic acid.
caption: For three or more groups, use numbers, not o/m/p.
origin 1.4 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "OH"
from as1 a2 30 0.85 "Br"
from as2 a4 270 0.85 "Br"
from as3 a6 150 0.85 "Br"
origin 0 0
text 1.4 -2.3 "2,4,6-tribromophenol" cap
origin 7.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "Br"
from bs1 b3 330 0.85 "Cl"
from bs2 b5 210 0.85
origin 0 0
origin 7.4 0
from b8 bs2 270
origin 0 0
text 7.4 -2.9 "1-bromo-3-chloro-5-ethylbenzene" cap
origin 13.2 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c1 90 0.85
from cs1 c3 330 0.85 "NO2"
from cs2 c5 210 0.85 "O2N"
origin 0 0
origin 13.2 0
from co cs0 30 "OH"
from cd cs0 150 "O"
bond cs0=cd
origin 0 0
text 13.2 -2.3 "3,5-dinitrobenzoic acid" cap
```

```quiz
- q: Name a benzene ring with an OH and, opposite it, a Br (1,4).
  choices:
    - text: 1-bromo-4-hydroxybenzene
      why: OH on a ring makes the common-name compound phenol, so name it as a phenol derivative.
    - text: 4-bromophenol
      ok: true
      why: Right. The OH carbon is C1 of phenol, and the Br is on C4 (para).
    - text: 2-bromophenol
      why: C2 would be ortho, next to the OH. Opposite the OH is C4.
  steps:
    - "OH on a benzene ring = **phenol**; its carbon is C1."
    - "Opposite = 1,4 (para): **4-bromophenol** (p-bromophenol)."
- q: Two groups on a benzene ring are 1,3 to each other. What prefix describes that?
  choices:
    - text: ortho (o-)
      why: Ortho is 1,2, side by side.
    - text: para (p-)
      why: Para is 1,4, across the ring.
    - text: meta (m-)
      ok: true
      why: Right. Meta means 1,3, with one ring carbon between them.
  steps:
    - "ortho = 1,2; **meta = 1,3**; para = 1,4."
```
