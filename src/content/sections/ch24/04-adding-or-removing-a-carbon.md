---
unit: ch24
order: 4
slug: adding-or-removing-a-carbon
title: Adding or removing one carbon
summary: The Wohl degradation shortens an aldose by one carbon; the Kiliani–Fischer synthesis lengthens it by one.
status: draft
updated: 2026-12-08
---

## Wohl degradation: remove one carbon

The [[Wohl degradation]] takes three steps, starting from the aldehyde:

1. **H<sub>2</sub>NOH** → **oxime** (C1 becomes CH=NOH).
2. **Ac<sub>2</sub>O, NaOAc** → acetylation, then elimination → **nitrile** (C≡N). C2 is now a **cyanohydrin** carbon.
3. **NaOCH<sub>3</sub>** → the cyanohydrin **loses HCN** → C2 becomes the new **CHO**.

- The old C1 leaves as HCN. The rest of the chain keeps its stereocenters.

```mol
alt: D-galactose (Fischer: OH right, left, left, right) with hydroxylamine gives the oxime, CH=NOH at the top. Acetic anhydride and sodium acetate turn it into the nitrile, C≡N at the top. Sodium methoxide removes HCN: the old C2 becomes a CHO, giving D-lyxose (OH left, left, right), one carbon shorter.
caption: The top carbon leaves as HCN.
at at 0 0 "CHO"
from a1 at 270 0.9
from a1l a1 180 0.8 "H"
from a1r a1 0 0.8 "OH"
from a2 a1 270 0.9
from a2l a2 180 0.8 "HO"
from a2r a2 0 0.8 "H"
from a3 a2 270 0.9
from a3l a3 180 0.8 "HO"
from a3r a3 0 0.8 "H"
from a4 a3 270 0.9
from a4l a4 180 0.8 "H"
from a4r a4 0 0.8 "OH"
from ab a4 270 0.9 "CH2OH"
color at
text 0 -5.3 "D-galactose" cap
arrow 1.5 -2.0 3.3 -2.0
text 2.4 -1.6 "1. H_{2}NOH" num
text 2.4 -2.6 "oxime" num
at bt 4.8 0 "CH=NOH"
from b1 bt 270 0.9
from b1l b1 180 0.8 "H"
from b1r b1 0 0.8 "OH"
from b2 b1 270 0.9
from b2l b2 180 0.8 "HO"
from b2r b2 0 0.8 "H"
from b3 b2 270 0.9
from b3l b3 180 0.8 "HO"
from b3r b3 0 0.8 "H"
from b4 b3 270 0.9
from b4l b4 180 0.8 "H"
from b4r b4 0 0.8 "OH"
from bb b4 270 0.9 "CH2OH"
color bt
arrow 6.3 -2.0 8.3 -2.0
text 7.300000000000001 -1.6 "2. Ac_{2}O" num
text 7.300000000000001 -2.45 "NaOAc" num
text 7.3 -3.0 "nitrile" num
at ct 9.8 0 "C≡N"
from c1 ct 270 0.9
from c1l c1 180 0.8 "H"
from c1r c1 0 0.8 "OH"
from c2 c1 270 0.9
from c2l c2 180 0.8 "HO"
from c2r c2 0 0.8 "H"
from c3 c2 270 0.9
from c3l c3 180 0.8 "HO"
from c3r c3 0 0.8 "H"
from c4 c3 270 0.9
from c4l c4 180 0.8 "H"
from c4r c4 0 0.8 "OH"
from cb c4 270 0.9 "CH2OH"
color ct
arrow 11.3 -2.0 13.1 -2.0
text 12.2 -1.6 "3. NaOCH_{3}" num
text 12.2 -2.6 "− HCN" num
at dt 14.6 -0.9 "CHO"
from d1 dt 270 0.9
from d1l d1 180 0.8 "HO"
from d1r d1 0 0.8 "H"
from d2 d1 270 0.9
from d2l d2 180 0.8 "HO"
from d2r d2 0 0.8 "H"
from d3 d2 270 0.9
from d3l d3 180 0.8 "H"
from d3r d3 0 0.8 "OH"
from db d3 270 0.9 "CH2OH"
color dt
text 14.6 -5.3 "D-lyxose (one C shorter)" cap
```

## Kiliani–Fischer synthesis: add one carbon

The [[Kiliani–Fischer synthesis|kiliani-fischer-synthesis]] also takes three steps:

1. **NaCN, HCl** (or HCN) → **cyanohydrin** (C≡N adds to C1, Ch 19).
2. **H<sub>2</sub>, Pd/BaSO<sub>4</sub>** → hydrogenates the nitrile to an imine.
3. **H<sub>3</sub>O<sup>+</sup>** → workup gives the new **aldehyde**.

- The old C1 becomes C2, a **new stereocenter**, so two sugars (epimers at C2) come out.

```mol
alt: D-erythrose (CHO over two carbons with OH on the right) with NaCN and HCl gives a cyanohydrin: C≡N on top, and the old aldehyde carbon now carries a new OH. Hydrogen over Pd/BaSO4, then acid, turns the C≡N into CHO, giving D-ribose, one carbon longer. The other epimer, D-arabinose, with the new C2 OH on the left, forms too.
caption: A new carbon goes on top; the old C1 becomes a new stereocenter.
at at 0 0 "CHO"
from a1 at 270 0.9
from a1l a1 180 0.8 "H"
from a1r a1 0 0.8 "OH"
from a2 a1 270 0.9
from a2l a2 180 0.8 "H"
from a2r a2 0 0.8 "OH"
from ab a2 270 0.9 "CH2OH"
color at
text 0 -3.5 "D-erythrose" cap
arrow 1.8 -1.2 3.9 -1.2
text 2.85 -0.7999999999999999 "1. NaCN, HCl" num
text 2.85 -1.65 "(or HCN)" num
at bt 5.2 0 "C≡N"
from b1 bt 270 0.9
from b1l b1 180 0.8 "H"
from b1r b1 0 0.8 "OH"
from b2 b1 270 0.9
from b2l b2 180 0.8 "H"
from b2r b2 0 0.8 "OH"
from b3 b2 270 0.9
from b3l b3 180 0.8 "H"
from b3r b3 0 0.8 "OH"
from bb b3 270 0.9 "CH2OH"
color bt b1r
text 5.2 -4.4 "cyanohydrin" cap
arrow 7.0 -1.2 9.4 -1.2
text 8.2 -0.7999999999999999 "2. H_{2}, Pd/BaSO_{4}" num
text 8.2 -1.65 "3. H_{3}O^{+}" num
at ct 11.2 0 "CHO"
from c1 ct 270 0.9
from c1l c1 180 0.8 "H"
from c1r c1 0 0.8 "OH"
from c2 c1 270 0.9
from c2l c2 180 0.8 "H"
from c2r c2 0 0.8 "OH"
from c3 c2 270 0.9
from c3l c3 180 0.8 "H"
from c3r c3 0 0.8 "OH"
from cb c3 270 0.9 "CH2OH"
color ct c1r
text 11.2 -4.4 "D-ribose (one C longer)" cap
text 5.2 -5.1 "new stereocenter at C2: the other epimer (D-arabinose, C2–OH left) forms too" num
```

```quiz
- q: An aldohexose goes through a Wohl degradation. What is the product?
  choices:
    - text: an aldoheptose
      why: Adding a carbon is the Kiliani–Fischer synthesis. Wohl removes one.
    - text: an aldopentose
      ok: true
      why: Right. The old C1 leaves as HCN and C2 becomes the new CHO, so the chain is one carbon shorter.
    - text: an aldohexose with C2 inverted
      why: The chain length changes. The old C1 is removed completely.
  steps:
    - "Wohl: oxime → nitrile → lose HCN."
    - "6 carbons → 5: an **aldopentose**."
- q: D-Glyceraldehyde goes through a Kiliani–Fischer synthesis. What comes out?
  choices:
    - text: two aldotetroses that differ only at C2
      ok: true
      why: Right. The CN can add to either face of the old C=O, so the new C2 stereocenter forms both ways (D-erythrose and D-threose).
    - text: a single aldotetrose
      why: The new stereocenter at C2 forms both ways, so you get two products.
    - text: glycolaldehyde, one carbon shorter
      why: Kiliani–Fischer adds a carbon. Wohl removes one.
  steps:
    - "Kiliani–Fischer adds one carbon: 3 → 4 (aldotetrose)."
    - "The old C1 becomes a **new stereocenter** (C2) → **two epimers**."
```
