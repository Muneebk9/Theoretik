---
unit: ch13
order: 1
slug: ethers
title: Ethers, naming, making and cleaving
summary: Naming ethers, the Williamson ether synthesis, ethers from alkenes, and cleaving ethers with HBr or HI.
status: draft
updated: 2026-12-08
---

An [[ether]] is R–O–R′: an oxygen with two carbon groups.

## Naming

- **Simple ethers:** name both alkyl groups in **alphabetical order**, then add "ether" (ethyl isopropyl ether).
- **Substituted chains:** use IUPAC. The smaller O–R part becomes an **alkoxy** substituent: methoxy, ethoxy, propoxy, butoxy, pentoxy…

```mol
alt: Diethyl ether; ethyl isopropyl ether; and 1-chloro-3-methoxypropane, where the methoxy group is named as a substituent on a propane chain.
caption: Common names for simple ethers, alkoxy names for substituted ones.
origin 0 0
at a1 0 0
from a2 a1 30
from ao a2 330 "O"
from a3 ao 30
from a4 a3 330
origin 0 0
text 1.7 -1.0 "diethyl ether" cap
origin 4.6 0
at b1 0 0
from b2 b1 30
from ao2 b2 330 "O"
from b3 ao2 30
from b4 b3 330
from b5 b3 90
origin 0 0
text 6.3 -1.0 "ethyl isopropyl ether" cap
origin 9.4 0
at c0 0 0 "Cl"
from c1 c0 30
from c2 c1 330
from c3 c2 30
from co c3 330 "O"
from c4 co 30
origin 0 0
text 11.6 -1.0 "1-chloro-3-methoxypropane" cap
```

## Williamson ether synthesis

1. **Deprotonate the alcohol** with NaH → [[alkoxide]] (RO⁻ Na⁺).
2. The alkoxide does **[[S_{N}2|sn2]]** on an alkyl halide → ether + NaX.

```mol
alt: Butan-2-ol with sodium hydride gives the sodium alkoxide. The alkoxide then reacts with bromoethane by SN2 to give 2-ethoxybutane.
caption: The alkoxide is the nucleophile; the alkyl halide is the electrophile.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from ao a2 90 "OH"
origin 0 0
text 1.3 -1.0 "butan-2-ol" cap
arrow 2.9 0.3 4.5 0.3
text 3.7 0.7 "NaH" num
origin 4.9 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from bo b2 90 "O"
charge bo - 0
origin 0 0
text 8.0 0.0 "Na^{+}" bold
text 6.2 -1.0 "alkoxide" cap
arrow 8.6 0.3 11.2 0.3
text 9.899999999999999 0.7 "CH_{3}CH_{2}Br" num
text 9.899999999999999 -0.15000000000000002 "S_{N}2" num
origin 11.6 0
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30
from po p2 90 "O"
from pe1 po 30
from pe2 pe1 330
color pe1 pe2
origin 0 0
text 12.9 -1.0 "2-ethoxybutane" cap
```

- Often written as one line: 1. NaH 2. R–X.
- It's S<sub>N</sub>2, so use a **methyl or 1° halide**. A 2° or 3° halide with a strong base like RO⁻ mostly gives E2.
- To make an unsymmetrical ether, put the more crowded group on the **alkoxide** and the less crowded one on the **halide**.

**Watch it step by step.** NaH turns butan-2-ol into its alkoxide, which then does S<sub>N</sub>2 on bromoethane:

```widget
mechanism williamson
```

## From alkenes, with an alcohol as solvent

Same reactions as hydration (Ch 8), but the alcohol plays the part of water, so an **OR** adds instead of an OH. Both are **Markovnikov**.

- **1. Hg(OAc)<sub>2</sub>, ROH 2. NaBH<sub>4</sub>** (alkoxymercuration): no rearrangements.
- **H<sub>2</sub>SO<sub>4</sub>, ROH**: goes through a carbocation, so it can rearrange.

```mol
alt: But-1-ene gives 2-ethoxybutane either with mercury acetate in ethanol then sodium borohydride, or with sulfuric acid in ethanol.
caption: The OR goes on the more substituted carbon.
origin 0 0
at a1 0 0
from a2 a1 30
bond a1=a2
from a3 a2 330
from a4 a3 30
origin 0 0
text 1.3 -1.0 "but-1-ene" cap
arrow 3.4 1.3 6.6 1.3
text 5.0 1.7000000000000002 "1. Hg(OAc)_{2}, EtOH" num
text 5.0 0.8500000000000001 "2. NaBH_{4}" num
arrow 3.4 -1.1 6.6 -1.1
text 5.0 -0.7000000000000001 "H_{2}SO_{4}" num
text 5.0 -1.55 "EtOH" num
origin 7.4 -0.3
at p1 0 0
from p2 p1 30
from p3 p2 330
from p4 p3 30
from po p2 90 "O"
from pe1 po 30
from pe2 pe1 330
color po pe1 pe2
origin 0 0
text 9.1 -1.3 "2-ethoxybutane" cap
```

## Cleaving ethers with HI or HBr

[[Ether cleavage]] needs a **strong acid with a good nucleophile**: HI or HBr.

1. The acid protonates the ether O, turning OR into a good leaving group (a neutral alcohol).
2. X⁻ attacks a carbon next to the O:
   - **3° carbon:** S<sub>N</sub>1 (the carbocation forms first).
   - **methyl or 1° carbon:** S<sub>N</sub>2.
3. This gives **R–X + R′–OH**. With **excess** HX, the alcohol reacts too, so both sides end up as alkyl halides.

```mol
alt: tert-Butyl ethyl ether with HBr gives 2-bromo-2-methylpropane and ethanol; the tertiary side breaks by SN1. Ethanol then reacts with more HBr to give bromoethane.
caption: Excess HX turns both halves into alkyl halides.
origin 0 0
at t1 0 0
from t2 t1 30
from t3 t2 90
from t4 t2 270
from to t2 330 "O"
from te1 to 30
from te2 te1 330
origin 0 0
text 1.7 -1.4 "tert-butyl ethyl ether" cap
arrow 4.0 0.3 5.8 0.3
text 4.9 0.7 "HBr" num
origin 6.2 0
at u1 0 0
from u2 u1 30
from u3 u2 90
from u4 u2 270
from ub u2 330 "Br"
color ub
origin 0 0
text 9.2 0.3 "+" bold
origin 9.6 0
at h1 0 0
from h2 h1 30
from ho h2 330 "OH"
origin 0 0
arrow 12.0 0.3 13.6 0.3
text 12.8 0.7 "HBr" num
origin 14.0 0
at k1 0 0
from k2 k1 30
from kb k2 330 "Br"
color kb
origin 0 0
text 7.1 -1.4 "3° side: S_{N}1" cap
text 14.9 -1.0 "bromoethane" cap
```

**Watch it step by step.** The acid protonates the oxygen, the bond to the 3° carbon breaks to give a carbocation and ethanol, and bromide adds to the carbocation.

```widget
mechanism ether-cleavage
```

```quiz
- q: What is the best Williamson route to *tert*-butyl methyl ether, (CH_{3})_{3}C–O–CH_{3}?
  choices:
    - text: (CH_{3})_{3}CO^{−} Na^{+} + CH_{3}I
      ok: true
      why: Right. The crowded group sits on the alkoxide and the halide is methyl, which is perfect for S_{N}2.
    - text: CH_{3}O^{−} Na^{+} + (CH_{3})_{3}CBr
      why: A 3° halide can’t do S_{N}2. With a strong base like methoxide it gives E2, making 2-methylpropene.
    - text: Either one works equally well.
      why: Only one combination puts the S_{N}2 on an open carbon. The other gives elimination.
  steps:
    - "Williamson = alkoxide + alkyl halide by **S_{N}2**: the halide must be methyl or 1°."
    - "Put the crowded group on the alkoxide, the small one on the halide."
    - "Use **(CH_{3})_{3}CO^{−} Na^{+} + CH_{3}I**."
- q: "*tert*-Butyl ethyl ether, (CH_{3})_{3}C–O–CH_{2}CH_{3}, reacts with 1 equivalent of HBr. What are the products?"
  choices:
    - text: bromoethane and 2-methylpropan-2-ol
      why: After protonation, the bond to the 3° carbon breaks (S_{N}1), not the bond to the ethyl carbon.
    - text: 2-bromo-2-methylpropane and ethanol
      ok: true
      why: Right. The 3° C–O bond breaks to give a stable carbocation, which takes Br^{−}. The ethyl side leaves as ethanol.
    - text: 2-bromo-2-methylpropane and bromoethane
      why: That would need excess HBr, so the ethanol is converted too. With 1 equivalent it stays ethanol.
  steps:
    - "HBr protonates the ether O."
    - "The 3° side leaves as a carbocation (S_{N}1); Br^{−} adds to it."
    - "Products: **2-bromo-2-methylpropane + ethanol**."
```
