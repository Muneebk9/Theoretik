---
unit: ch22
order: 3
slug: alkylation-gabriel-reductive-amination
title: Alkylation, Gabriel synthesis and reductive amination
summary: Why ammonia plus an alkyl halide gives a mixture, how the Gabriel synthesis gives clean 1° amines, and reductive amination of aldehydes and ketones.
status: draft
updated: 2026-12-08
---

## Ammonia + alkyl halide: a mixture

- NH<sub>3</sub> does S<sub>N</sub>2 on an alkyl halide (R–LG, LG = Cl, Br, I, OTs, OTf) → 1° amine.
- **Problem:** the new amine is **still a nucleophile**, so it reacts again → 2° → 3° → **ammonium salt**.
- You can't stop at the first substitution, so this route is **inefficient**.

```mol
alt: Bromoethane with ammonia gives ethylamine, which goes on to diethylamine, then triethylamine, then tetraethylammonium bromide.
caption: Each product is a better or equal nucleophile, so alkylation keeps going.
at b1 0 0
from b2 b1 30
from bb b2 330 "Br"
text 0.9 -1.0 "bromoethane" cap
arrow 2.6 0.3 4.4 0.3
text 3.5 0.7 "NH_{3}" num
text 5.6 0.1 "CH_{3}CH_{2}NH_{2}" bold
arrow 7.0 0.1 7.8 0.1
text 9.2 0.1 "(CH_{3}CH_{2})_{2}NH" bold
arrow 10.6 0.1 11.4 0.1
text 12.6 0.1 "(CH_{3}CH_{2})_{3}N" bold
arrow 13.8 0.1 14.6 0.1
text 16.4 0.1 "(CH_{3}CH_{2})_{4}N^{+} Br⁻" bold
text 9.0 -1.0 "each product is still a nucleophile: you get a mixture" num
```

## Gabriel synthesis: clean 1° amines

- Uses **[[phthalimide]]** (HNphth). Its N–H is acidic because it sits between two C=O groups.
- Steps:
  1. **KOH** removes the N–H → phthalimide anion.
  2. The anion does **S<sub>N</sub>2** on **R–LG** → N-alkylphthalimide. It has no N–H left, so it **can't react a second time**.
  3. **H<sub>2</sub>NNH<sub>2</sub>** (hydrazine) cuts off the phthalimide → **R–NH<sub>2</sub>**.
- ⚠ **Only works for 1° alkyl–LG and methyl–LG** (it's S<sub>N</sub>2).

```mol
alt: Phthalimide, a benzene ring fused to a five-membered ring with two C=O groups and an NH. With KOH then 1-bromobutane, the nitrogen picks up a butyl group by SN2 to give N-butylphthalimide. Hydrazine then releases butan-1-amine.
caption: Phthalimide protects N so only one alkyl group goes on.
origin 0.866 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
at ap2 2.683 0.809
at an 3.271 0 "NH"
at ap4 2.683 -0.809
bond a2-ap2
bond ap2-an
bond an-ap4
bond ap4-a3
from ao1 ap2 72 0.85 "O"
bond ap2=ao1
from ao2 ap4 288 0.85 "O"
bond ap4=ao2
text 2.0 -2.4 "phthalimide (HNphth)" cap
arrow 4.3 0.3 7.5 0.3
text 5.9 0.7 "1. KOH" num
text 5.9 -0.15000000000000002 "2. CH_{3}(CH_{2})_{3}Br" num
origin 8.9 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
origin 0 0
at bp2 10.717 0.809
at bn 11.305 0 "N"
at bp4 10.717 -0.809
bond b2-bp2
bond bp2-bn
bond bn-bp4
bond bp4-b3
from bo1 bp2 72 0.85 "O"
bond bp2=bo1
from bo2 bp4 288 0.85 "O"
bond bp4=bo2
from r1 bn 30
from r2 r1 330
from r3 r2 30
from r4 r3 330
color r1 r2 r3 r4
text 10.9 -2.4 "N-butylphthalimide (S_{N}2)" cap
arrow 4.0 -4.4 7.0 -4.4
text 5.5 -4.0 "H_{2}NNH_{2}" num
origin 7.8 -4.7
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from ch c4 330 "NH2"
color ch
color c1 c2 c3 c4
origin 0 0
text 9.5 -5.7 "butan-1-amine (1° amine only)" cap
```

**Watch it step by step.** Hydroxide takes the imide N–H, the anion does S<sub>N</sub>2 on 1-bromobutane, and hydrazine sets the amine free.

```widget
mechanism gabriel
```

## Reductive amination

- [[Reductive amination]] turns an **aldehyde or ketone** into a **1°, 2° or 3° amine**.
- Reagents: **HNR<sub>2</sub> + H<sup>+</sup>**, then **NaBH<sub>3</sub>CN** (sodium cyanoborohydride).
  - The amine and the C=O form an **[[iminium ion]]** (C=N<sup>+</sup>).
  - **NaBH<sub>3</sub>CN reduces the iminium ion**, not the starting C=O.
- NaBH<sub>3</sub>CN is a **weaker** reducing agent than NaBH<sub>4</sub>: the electron-withdrawing CN group makes its hydride less reactive.
- The amine you add decides the product: NH<sub>3</sub> → 1°, RNH<sub>2</sub> → 2°, R<sub>2</sub>NH → 3°.

```mol
alt: Cyclohexanone with methylamine and acid forms an iminium ion, a ring carbon double-bonded to a positive nitrogen that carries H and a methyl. NaBH3CN adds hydride to that carbon, giving N-methylcyclohexanamine.
caption: C=O becomes C–N. The new C–H comes from NaBH₃CN.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
origin 0 0
bond a1=as0
text 1.0 -1.6 "cyclohexanone" cap
arrow 2.6 0.3 5.0 0.3 eq
text 3.8 0.7 "CH_{3}NH_{2}" num
text 3.8 -0.15000000000000002 "H^{+}" num
origin 6.6 0
ring b 0 0 6 90
from bs0 b1 90 0.85 "N"
origin 0 0
bond b1=bs0
from bh bs0 150 0.7 "H"
from bm bs0 30
charge bs0 + 0
color bs0
text 6.6 -1.6 "iminium ion" cap
arrow 8.4 0.3 10.6 0.3
text 9.5 0.7 "NaBH_{3}CN" num
origin 12.2 0
ring c 0 0 6 90
from cs0 c1 90 0.85 "N"
origin 0 0
from ch cs0 150 0.7 "H"
from cm cs0 30
color cs0
text 12.2 -1.6 "N-methylcyclohexanamine" cap
```

**Watch it step by step.** The iminium ion forms, then cyanoborohydride adds a hydride to its carbon:

```widget
mechanism reductive-amination
```

```quiz
- q: Why use the Gabriel synthesis to make butan-1-amine instead of NH_{3} + 1-bromobutane?
  choices:
    - text: NH_{3} can’t do S_{N}2 on a 1° bromide.
      why: It can. The problem is what happens after the first substitution.
    - text: The amine formed keeps reacting, giving a mixture of 1°, 2°, 3° amines and ammonium salt.
      ok: true
      why: Right. The N-alkylphthalimide has no N–H left, so the Gabriel route stops after one alkylation.
    - text: The Gabriel synthesis works on 3° halides, and NH_{3} doesn’t.
      why: Gabriel is S_{N}2 too, so it only works on methyl and 1° halides.
  steps:
    - "NH_{3} + R–X → RNH_{2}, which is still a nucleophile → over-alkylation."
    - "Phthalimide alkylates **once**, then hydrazine releases a clean **1° amine**."
- q: Cyclohexanone is treated with CH_{3}NH_{2} and acid, then NaBH_{3}CN. What is the product?
  choices:
    - text: cyclohexanol
      why: NaBH_{3}CN is too weak to reduce the ketone quickly. It reduces the iminium ion instead.
    - text: N,N-dimethylcyclohexanamine
      why: Only one methyl comes in, from methylamine. A 1° amine gives a 2° amine product.
    - text: N-methylcyclohexanamine
      ok: true
      why: Right. Methylamine and the ketone form an iminium ion, and NaBH_{3}CN adds H to its carbon.
  steps:
    - "Reductive amination: C=O + amine → iminium ion → NaBH_{3}CN adds H^{−}."
    - "RNH_{2} → 2° amine: **N-methylcyclohexanamine**."
```
