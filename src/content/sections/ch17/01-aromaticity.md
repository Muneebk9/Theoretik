---
unit: ch17
order: 1
slug: aromaticity
title: "Aromaticity and Hückel's rule"
summary: Why benzene is so stable, the four criteria for aromaticity, and aromatic vs antiaromatic vs nonaromatic.
status: draft
updated: 2026-12-08
---

## Benzene

- **Benzene** (C<sub>6</sub>H<sub>6</sub>) is the simplest **[[aromatic]]** hydrocarbon (an **arene**).
- Its **6 π electrons are delocalized** all the way around the ring.
- As a substituent it is called a **phenyl** group, written **Ph**.
- It is **far more stable than expected** and does **not** react like an alkene.

```mol
alt: Styrene with bromine in dichloromethane gives (1,2-dibromoethyl)benzene: the double bond outside the ring adds Br2 while the benzene ring is unchanged.
caption: Alkene chemistry happens outside the ring; the ring stays intact.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a2 30 0.85
origin 0 0
origin 1.0 0
from av as0 330
bond as0=av
origin 0 0
text 1.4 -1.6 "styrene" cap
arrow 3.6 0.3 5.6 0.3
text 4.6 0.7 "Br_{2}" num
text 4.6 -0.15000000000000002 "CH_{2}Cl_{2}" num
origin 7.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85
origin 0 0
origin 7.0 0
from bx bs0 90 "Br"
from bv bs0 330
from by bv 30 "Br"
color bx by
origin 0 0
text 7.8 -1.6 "only the C=C outside the ring reacts" cap
```

## The four criteria

To be aromatic, a molecule **must**:

1. be **cyclic**,
2. be **planar**,
3. be **fully conjugated** (a p orbital on every ring atom: π–σ–π all the way around),
4. obey **[[Hückel's rule|huckels-rule]]**: have **4n + 2 π electrons** (n = 0, 1, 2, 3 …), so 2, 6, 10, 14 …

| | Aromatic | [[Antiaromatic]] | [[Nonaromatic]] |
|---|---|---|---|
| Cyclic, planar, fully conjugated | yes | yes | fails at least one |
| π electrons | **4n + 2** | **4n** | either |
| Result | **unusually stable** | **unusually unstable** | normal alkene chemistry |

## Counting π electrons

- Each C=C in the ring gives **2**.
- A ring **carbanion** (C with a lone pair and − charge) gives **2**; a ring **carbocation** (empty p orbital) gives **0**.
- A heteroatom lone pair counts **only if** that atom needs it to complete the ring of p orbitals (as in furan, where one of O's two lone pairs is in the π system).

```mol
alt: Three aromatic species with 6 pi electrons: furan, the cyclopentadienyl anion and the tropylium cation.
caption: All planar, cyclic, conjugated, 6 π e⁻ (n = 1).
at f1 0.8 0.851 "O"
at f2 1.609 0.263
at f3 1.3 -0.688
at f4 0.3 -0.688
at f5 -0.009 0.263
bond f1-f2
bond f2=f3
bond f3-f4
bond f4=f5
bond f5-f1
lp f1 45 135
text 0.8 -1.4 "furan" cap
text 0.8 -1.9 "6 π e⁻" num
at c1 4.6 0.851
at c2 5.409 0.263
at c3 5.1 -0.688
at c4 4.1 -0.688
at c5 3.791 0.263
bond c1-c2
bond c2=c3
bond c3-c4
bond c4=c5
bond c5-c1
lp c1 90
charge c1 - 30
text 4.6 -1.4 "cyclopentadienyl anion" cap
text 4.6 -1.9 "6 π e⁻" num
at t1 8.8 1.152
at t2 9.701 0.718
at t3 9.923 -0.256
at t4 9.3 -1.038
at t5 8.3 -1.038
at t6 7.677 -0.256
at t7 7.899 0.718
bond t1-t2
bond t2=t3
bond t3-t4
bond t4=t5
bond t5-t6
bond t6=t7
bond t7-t1
charge t1 + 60
text 8.8 -1.6 "tropylium cation" cap
text 8.8 -2.1 "6 π e⁻" num
text 4.6 1.6 "aromatic" bold
```

```mol
alt: Two antiaromatic species with 4 pi electrons: cyclobutadiene and the cyclopropenyl anion.
caption: Planar, cyclic, conjugated, but 4 π e⁻ (4n, n = 1).
at q1 1.5 0.5
at q2 1.5 -0.5
at q3 0.5 -0.5
at q4 0.5 0.5
bond q1=q2
bond q2-q3
bond q3=q4
bond q4-q1
text 1.0 -1.3 "cyclobutadiene" cap
text 1.0 -1.8 "4 π e⁻" num
at p1 5.0 0.577
at p2 5.5 -0.289
at p3 4.5 -0.289
bond p1-p2
bond p2=p3
bond p3-p1
lp p1 90
charge p1 - 30
text 5.0 -1.3 "cyclopropenyl anion" cap
text 5.0 -1.8 "4 π e⁻" num
text 3.0 1.4 "antiaromatic" bold
```

```mol
alt: Two nonaromatic rings: cycloheptatriene, whose CH2 carbon (circled) is sp3 so the ring is not fully conjugated; and cyclooctatetraene, which has 8 pi electrons but is tub-shaped, not planar.
caption: Break one rule (other than Hückel) and the ring is simply nonaromatic.
at h1 1.6 1.152
at h2 2.501 0.718
at h3 2.723 -0.256
at h4 2.1 -1.038
at h5 1.1 -1.038
at h6 0.477 -0.256
at h7 0.699 0.718
bond h1-h2
bond h2=h3
bond h3-h4
bond h4=h5
bond h5-h6
bond h6=h7
bond h7-h1
mark h1
text 1.6 -1.6 "cycloheptatriene" cap
text 1.6 -2.1 "one sp^{3} C: not fully conjugated" num
at o1 7.1 1.207
at o2 8.1 1.207
at o3 8.807 0.5
at o4 8.807 -0.5
at o5 8.1 -1.207
at o6 7.1 -1.207
at o7 6.393 -0.5
at o8 6.393 0.5
bond o1=o2
bond o2-o3
bond o3=o4
bond o4-o5
bond o5=o6
bond o6-o7
bond o7=o8
bond o8-o1
text 7.6 -1.8 "cyclooctatetraene" cap
text 7.6 -2.3 "8 π e⁻, but tub-shaped (not planar)" num
text 4.6 1.8 "nonaromatic" bold
```

```quiz
- q: Which species is aromatic?
  choices:
    - text: the cyclopentadienyl cation, C_{5}H_{5}^{+}
      why: "Its empty p orbital adds 0, so it has 4 π electrons: 4n, which makes it antiaromatic."
    - text: cyclohexa-1,3-diene
      why: Two ring carbons are sp^{3}, so the ring isn’t fully conjugated. It is nonaromatic.
    - text: the cyclopentadienyl anion, C_{5}H_{5}^{−}
      ok: true
      why: Right. Two C=C give 4 π electrons and the carbanion lone pair gives 2 more. 6 = 4n + 2 (n = 1), in a planar, fully conjugated ring.
  steps:
    - "Check cyclic, planar, fully conjugated, then count π electrons."
    - "Anion: 2 + 2 + 2 = 6 → 4n + 2 → **aromatic**. Cation: 4 → antiaromatic."
- q: Cyclobutadiene is cyclic, planar and fully conjugated, with 4 π electrons. How is it classified?
  choices:
    - text: aromatic
      why: Aromatic needs 4n + 2 π electrons (2, 6, 10…). 4 isn’t one of them.
    - text: antiaromatic
      ok: true
      why: Right. It meets the first three criteria but has 4n π electrons (n = 1), so it is unusually unstable.
    - text: nonaromatic
      why: Nonaromatic means it fails one of the first three criteria. Here it passes all three.
  steps:
    - "Passes cyclic, planar, fully conjugated."
    - "4 π electrons = 4n → **antiaromatic**."
```
