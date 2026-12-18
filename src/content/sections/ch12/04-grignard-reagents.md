---
unit: ch12
order: 4
slug: grignard-reagents
title: Grignard reagents and protecting groups
summary: Making Grignard reagents, adding them to aldehydes, ketones and esters, and protecting OH groups first.
status: draft
updated: 2026-12-08
---

## Making a Grignard reagent

- **R–X + Mg** in dry Et<sub>2</sub>O or THF → **R–MgX**, a [[Grignard reagent]] (X = Cl or Br).
- [[Organolithium]] reagents (R–Li) behave the same way.

```mol
alt: 1-Bromopropane with magnesium in ether or THF gives propylmagnesium bromide. The carbon bonded to bromine is partly positive; once bonded to magnesium it is partly negative.
caption: Magnesium flips the carbon from δ+ to δ−.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from ab a3 30 "Br"
mark a3
origin 0 0
text 1.73 -0.6 "δ+" num
text 2.75 1.15 "δ−" num
arrow 3.8 0.3 6.4 0.3
text 5.1 0.7 "Mg" num
text 5.1 -0.15000000000000002 "Et_{2}O or THF" num
origin 7.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bg b3 30 "MgBr"
mark b3
origin 0 0
text 8.73 -0.6 "δ−" num
text 1.6 -1.3 "1-bromopropane" cap
text 9.0 -1.3 "propylmagnesium bromide" cap
```

- **[[Umpolung]] (polarity reversal):** in R–Br the carbon is δ+ (an electrophile). In R–MgBr it is δ− (a strong [[nucleophile]]).
- That lets the carbon attack a C=O and form a **new C–C bond**.

## Adding to aldehydes and ketones

1. The δ− carbon attacks the C=O carbon; the π electrons move onto O, giving an [[alkoxide]].
2. Water (the workup, always a **separate step**) protonates the alkoxide.

```mol
alt: Mechanism. The carbon of methylmagnesium bromide attacks the carbonyl carbon of propanone while the pi bond moves onto oxygen, giving a magnesium alkoxide. Water then protonates the oxygen to give 2-methylpropan-2-ol.
caption: Two steps: C–C bond, then protonation. The new methyl is shown in violet.
origin 0 0
at k1 0 0
from k2 k1 30
from k3 k2 330
from ko k2 90 "O"
bond k2=ko
lp ko 30 150
at mc 2.9 -0.6 "H3C"
from mg mc 0 "MgBr"
origin 0 0
curve @mc-mg @k2 -0.6
curve @k2-ko @ko/30 -0.8
arrow 5.6 0.3 7.2 0.3
origin 8.0 0
at t1 0 0
from t2 t1 30
from t3 t2 330
from t4 t2 270
from to t2 90 "O"
lp to 90 0 180
charge to - 225
color t4
origin 0 0
text 10.6 1.4 "MgBr^{+}" bold
arrow 10.4 0.3 12.0 0.3
text 11.2 0.7 "H_{2}O" num
origin 12.6 0
at u1 0 0
from u2 u1 30
from u3 u2 330
from u4 u2 270
from uo u2 90 "OH"
color u4
origin 0 0
text 1.3 -1.6 "1. C–C bond forms" cap
text 9.0 -1.6 "alkoxide" cap
text 13.5 -1.6 "2. protonation" cap
```

- **Aldehyde + R–MgBr** → **2° alcohol**. **Ketone + R–MgBr** → **3° alcohol**.

**Watch it step by step.** CH<sub>3</sub>MgBr adds to propanone, then water protonates the alkoxide:

```widget
mechanism grignard-addition
```

```mol
alt: Propanal with methylmagnesium bromide then water gives butan-2-ol, a secondary alcohol. Cyclopentanone with ethylmagnesium bromide then water gives 1-ethylcyclopentan-1-ol, a tertiary alcohol.
caption: Count the R groups on the new carbinol carbon.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from ao a3 30 "O"
bond a3=ao
origin 0 0
text 1.5 -1.0 "propanal" cap
arrow 3.8 0.3 6.6 0.3
text 5.199999999999999 0.7 "1. CH_{3}MgBr" num
text 5.199999999999999 -0.15000000000000002 "2. H_{2}O" num
origin 7.2 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 270 "OH"
from bm b3 30
color bm
origin 0 0
text 11.4 0.0 "butan-2-ol (2°)" start
ring c 1.2 -3.6 5 90
from co c1 90 "O"
bond c1=co
text 1.2 -4.8 "cyclopentanone" cap
arrow 3.8 -3.3 6.6 -3.3
text 5.199999999999999 -2.9 "1. CH_{3}CH_{2}MgBr" num
text 5.199999999999999 -3.75 "2. H_{2}O" num
ring d 8.2 -3.6 5 90
from do d1 150 "HO"
from de1 d1 30
from de2 de1 330
color de1 de2
text 11.4 -3.3 "1-ethylcyclopentan-1-ol (3°)" start
```

## Adding to esters: always twice

- Esters need **2 equivalents** of Grignard. The first addition kicks out the OR group and makes a ketone, which reacts faster than the ester, so **a second R adds right away**.
- You **can't stop** after one addition. The product is a 3° alcohol with **two identical R groups** from the Grignard.

```mol
alt: Ethyl propanoate with two equivalents of methylmagnesium bromide then water gives 2-methylbutan-2-ol plus ethanol.
caption: Both new methyl groups come from the Grignard; the OEt leaves as ethanol.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from ao a3 270 "O"
bond a3=ao
from ax a3 30 "O"
from ae1 ax 330
from ae2 ae1 30
origin 0 0
text 2.2 -1.6 "ethyl propanoate" cap
arrow 5.0 0.3 7.8 0.3
text 6.4 0.7 "1. CH_{3}MgBr (2 equiv)" num
text 6.4 -0.15000000000000002 "2. H_{2}O" num
origin 8.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 270 "OH"
from bm1 b3 30
from bm2 b3 330
color bm1 bm2
origin 0 0
text 9.9 -1.6 "2-methylbutan-2-ol" cap
text 12.4 0.0 "+ CH_{3}CH_{2}OH" start
```

## No acidic protons allowed

- A Grignard is also a **very strong base**. Any O–H, N–H or COOH proton in the molecule (or the solvent) destroys it: R–MgBr just becomes R–H.
- Fix: hide the OH with a [[protecting group]], do the reaction, then remove it.

| Step | Reagents | What happens |
|---|---|---|
| protect | TMS–Cl (trimethylsilyl chloride), Et<sub>3</sub>N | R–OH → R–O–SiMe<sub>3</sub> (R–OTMS) |
| react | 1. R–MgBr 2. H<sub>2</sub>O | Grignard adds to the C=O |
| deprotect | TBAF (tetrabutylammonium fluoride) | F⁻ pulls off the silicon, giving back R–OH |

```mol
alt: 4-Hydroxycyclohexan-1-one is protected with TMS chloride and triethylamine to give the TMS ether. Ethylmagnesium bromide then water adds an ethyl group to the ketone. TBAF removes the TMS group to give 1-ethylcyclohexane-1,4-diol.
caption: Protect, react, deprotect.
origin 1.0 0
ring a 0 0 6 90
from as0 a1 90 0.85 "O"
from as1 a4 270 0.85 "OH"
origin 0 0
bond a1=as0
arrow 2.6 0 5.0 0
text 3.8 0.4 "TMS–Cl" num
text 3.8 -0.45 "Et_{3}N" num
origin 6.6 0
ring b 0 0 6 90
from bs0 b1 90 0.85 "O"
from bs1 b4 270 0.85 "OTMS"
origin 0 0
bond b1=bs0
color bs1
text 6.6 -2.6 "protected" num
arrow 8.2 0 11.0 0
text 9.6 0.4 "1. CH_{3}CH_{2}MgBr" num
text 9.6 -0.45 "2. H_{2}O" num
origin 12.6 0
ring c 0 0 6 90
from cs0 c1 150 0.85 "HO"
from cs1 c1 30 0.85
from cs2 c4 270 0.85 "OTMS"
origin 0 0
from ce cs1 330
color cs1 ce
arrow 12.6 -3.2 12.6 -4.4
text 13.0 -3.8 "TBAF" num start
origin 12.6 -6.4
ring d 0 0 6 90
from ds0 d1 150 0.85 "HO"
from ds1 d1 30 0.85
from ds2 d4 270 0.85 "OH"
origin 0 0
from de ds1 330
text 10.8 -6.4 "1-ethylcyclohexane-1,4-diol" end
text 1.0 -2.6 "4-hydroxycyclohexan-1-one" num
```

```quiz
- q: Ethyl acetate reacts with excess CH_{3}MgBr, then H_{2}O. What is the product?
  choices:
    - text: acetone
      why: Acetone does form after the first addition, but it reacts with Grignard faster than the ester does. You can’t stop there.
    - text: 2-methylpropan-2-ol
      ok: true
      why: Right. Two CH_{3} groups add, so the C=O carbon ends with three CH_{3}’s and an OH, a 3° alcohol.
    - text: butan-2-ol
      why: That is a 2° alcohol. An ester takes two identical R groups, giving a 3° alcohol.
  steps:
    - "First CH_{3}^{−} adds, and the OEt leaves → acetone."
    - "Acetone takes a second CH_{3}^{−} right away → alkoxide; water protonates it."
    - "Product: (CH_{3})_{3}COH, **2-methylpropan-2-ol** (plus ethanol from the OEt)."
- q: Which compound can’t be turned into a Grignard reagent just by adding Mg?
  choices:
    - text: 1-bromobutane
      why: A plain alkyl bromide works fine. It gives butylmagnesium bromide.
    - text: bromobenzene
      why: Aryl bromides form Grignards too (phenylmagnesium bromide).
    - text: 2-bromopropane
      why: 2° alkyl bromides form Grignards too.
    - text: 4-bromobutan-1-ol
      ok: true
      why: Right. Its O–H proton would destroy the Grignard as soon as it forms. Protect the OH (for example as an OTMS ether) first.
  steps:
    - "A Grignard is a very strong base. Any O–H, N–H or COOH proton turns R–MgBr into R–H."
    - "Only **4-bromobutan-1-ol** has an acidic O–H."
    - "Fix: protect it (TMS–Cl, Et_{3}N), make the Grignard, react, then remove the TMS with TBAF."
```
