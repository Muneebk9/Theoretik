---
unit: ch22
order: 2
slug: making-amines-by-reduction
title: Making amines by reduction
summary: Reducing nitro groups, azides, nitriles and amides to amines.
status: draft
updated: 2026-12-08
---

## Four nitrogen groups that reduce to amines

| Start | Reagents | Product |
|---|---|---|
| **nitro**, R–NO<sub>2</sub> | **H<sub>2</sub>, Pd/C** or **1. Fe, HCl, 2. H<sub>2</sub>O, NaOH** or **1. Sn, HCl, 2. H<sub>2</sub>O, NaOH** | R–NH<sub>2</sub> |
| **azide**, R–N<sub>3</sub> | **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** or **H<sub>2</sub>, Pd/C** | R–NH<sub>2</sub> |
| **nitrile**, R–C≡N | **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | R–**CH<sub>2</sub>**–NH<sub>2</sub> |
| **amide**, R–CO–NR<sub>2</sub> | **1. LiAlH<sub>4</sub>, 2. H<sub>2</sub>O, H<sup>+</sup>** | R–**CH<sub>2</sub>**–NR<sub>2</sub> |

- **Nitro** reduction is the usual way to make **aniline**-type amines (nitrate the ring first, Ch 18).
- **Nitrile and amide:** the C attached to N stays, and becomes a **CH<sub>2</sub>**. No carbons are lost.
- **Amide:** LiAlH<sub>4</sub> removes the C=O oxygen completely. The groups on N stay, so the amide decides whether you get a 1°, 2° or 3° amine.

```mol
alt: Four reductions. 4-Nitrotoluene with H2 and Pd/C, or iron or tin and HCl then sodium hydroxide, gives 4-methylaniline. 1-Azidobutane with LiAlH4 then acid, or H2 and Pd/C, gives butan-1-amine. Pentanenitrile with LiAlH4 then acid gives pentan-1-amine; the nitrile carbon becomes the CH2 next to NH2. N,N-Dimethylpropanamide with LiAlH4 then acid gives N,N-dimethylpropan-1-amine; the carbonyl becomes CH2.
caption: Nitro and azide: N group becomes NH₂. Nitrile and amide: the carbon next to N becomes CH₂.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
from as0 a1 90 0.85 "NO2"
from as1 a4 270 0.85
origin 0 0
color as0
text 2.2 -1.6 "4-nitrotoluene" start
arrow 4.4 0.3 7.9 0.3
text 6.15 0.7 "H_{2}, Pd/C, or 1. Fe (or Sn), HCl" num
text 6.15 -0.15000000000000002 "2. H_{2}O, NaOH" num
origin 10.0 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b1 90 0.85 "NH2"
from bs1 b4 270 0.85
origin 0 0
color bs0
text 11.2 -1.6 "4-methylaniline" start
origin 0 -4.4
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from cn c4 330 "N3"
color cn
origin 0 0
text 1.7 -5.4 "1-azidobutane" cap
arrow 4.6 -4.1 7.4 -4.1
text 6.0 -3.6999999999999997 "1. LiAlH_{4}, 2. H_{2}O, H^{+}" num
text 6.0 -4.55 "or H_{2}, Pd/C" num
origin 8.2 -4.4
at d1 0 0
from d2 d1 30
from d3 d2 330
from d4 d3 30
from dh d4 330 "NH2"
color dh
origin 0 0
text 9.9 -5.4 "butan-1-amine" cap
origin 0 -7.6
at e1 0 0
from e2 e1 30
from e3 e2 330
from e4 e3 30
from e5 e4 330
from en e5 330 "N"
bond e5#en
color en
origin 0 0
text 1.7 -8.9 "pentanenitrile" cap
arrow 4.6 -7.3 7.4 -7.3
text 6.0 -6.8999999999999995 "1. LiAlH_{4}" num
text 6.0 -7.75 "2. H_{2}O, H^{+}" num
origin 8.2 -7.6
at f1 0 0
from f2 f1 330
from f3 f2 30
from f4 f3 330
from f5 f4 30
from fh f5 330 "NH2"
color fh
origin 0 0
text 10.0 -8.9 "pentan-1-amine" cap
origin 0 -10.8
at g1 0 0
from g2 g1 330
from g3 g2 30
from go g3 90 "O"
bond g3=go
from gz g3 330 "N"
color gz
from gm1 gz 30
from gm2 gz 270
origin 0 0
text 1.6 -12.6 "N,N-dimethylpropanamide" cap
arrow 4.6 -10.5 7.4 -10.5
text 6.0 -10.1 "1. LiAlH_{4}" num
text 6.0 -10.95 "2. H_{2}O, H^{+}" num
origin 8.2 -10.8
at h1 0 0
from h2 h1 330
from h3 h2 30
from hn h3 330 "N"
from hm1 hn 30
from hm2 hn 270
color h3
origin 0 0
text 9.8 -12.6 "N,N-dimethylpropan-1-amine" cap
```

```quiz
- q: Benzonitrile, C_{6}H_{5}C≡N, is treated with 1. LiAlH_{4}, 2. H_{2}O, H^{+}. What is the product?
  choices:
    - text: aniline, C_{6}H_{5}NH_{2}
      why: The nitrile carbon isn’t lost. It stays and becomes a CH_{2}.
    - text: benzamide, C_{6}H_{5}CONH_{2}
      why: That is partial hydrolysis with water and acid. LiAlH_{4} reduces instead.
    - text: benzylamine, C_{6}H_{5}CH_{2}NH_{2}
      ok: true
      why: Right. LiAlH_{4} reduces C≡N to CH_{2}–NH_{2}, keeping every carbon.
  steps:
    - "Nitrile + LiAlH_{4} → R–**CH_{2}**–NH_{2}."
    - "Product: **benzylamine**."
- q: Which reagents reduce nitrobenzene to aniline?
  choices:
    - text: NaNO_{2}, HCl
      why: Nitrous acid reacts with an amine that is already there, turning it into a diazonium salt. It doesn’t reduce NO_{2}.
    - text: 1. Fe, HCl 2. H_{2}O, NaOH
      ok: true
      why: Right. The metal and acid reduce NO_{2} to NH_{3}^{+}, and the base frees the amine.
    - text: HNO_{3}, H_{2}SO_{4}
      why: That nitrates a ring. It adds an NO_{2} group instead of reducing one.
  steps:
    - "NO_{2} → NH_{2}: H_{2}, Pd/C, or Fe (or Sn) + HCl, then base."
    - "Answer: **1. Fe, HCl 2. H_{2}O, NaOH**."
```
