---
unit: ch24
order: 3
slug: reactions-of-monosaccharides
title: Reactions of monosaccharides
summary: Glycosides, alkylating and acylating the OH groups, reducing to alditols, and oxidizing to aldonic and aldaric acids.
status: draft
updated: 2026-12-08
---

## Glycoside formation

- **[[Glycoside]]** = an **acetal**: the anomeric C1 carries an **OR** instead of OH.
- **ROH, HCl** → **α- and β-glycosides**.
- **Reversible:** add **H<sub>3</sub>O<sup>+</sup>** and you get the hemiacetal back.

```mol
alt: Alpha-D-galactose drawn as a Haworth ring, hydrogens on ring carbons left off. With methanol and HCl, the C1 OH becomes OCH3, giving the alpha-glycoside with OCH3 down and the beta-glycoside with OCH3 up.
caption: Only C1 changes: OH → OR, both anomers form.
at ac1 3.2 0
at ac2 2.2 -0.9
at ac3 0.6 -0.9
at ac4 -0.4 0
at ac5 0.6 0.8
at ao 2.2 0.8 "O"
bond ac1-ac2
bond ac2-ac3
bond ac3-ac4
bond ac4-ac5
bond ac5-ao
bond ao-ac1
from au5 ac5 90 0.7 "CH2OH"
from au4 ac4 90 0.7 "OH"
from au3 ac3 90 0.7 "OH"
from ad2 ac2 270 0.7 "OH"
from ad1 ac1 270 0.7 "OH"
text 1.4 -2.45 "α-D-galactose" cap
arrow 4.2 0.2 6.2 0.2
text 5.2 0.6000000000000001 "CH_{3}OH" num
text 5.2 -0.25 "HCl" num
at bc1 10.6 0
at bc2 9.6 -0.9
at bc3 8.0 -0.9
at bc4 7.0 0
at bc5 8.0 0.8
at bo 9.600000000000001 0.8 "O"
bond bc1-bc2
bond bc2-bc3
bond bc3-bc4
bond bc4-bc5
bond bc5-bo
bond bo-bc1
from bu5 bc5 90 0.7 "CH2OH"
from bu4 bc4 90 0.7 "OH"
from bu3 bc3 90 0.7 "OH"
from bd2 bc2 270 0.7 "OH"
from bd1 bc1 270 0.7 "OCH3"
color bd1
text 8.8 -2.45 "α-glycoside" cap
text 11.6 0 "+" bold
at cc1 16.0 0
at cc2 15.0 -0.9
at cc3 13.4 -0.9
at cc4 12.4 0
at cc5 13.4 0.8
at co 15.0 0.8 "O"
bond cc1-cc2
bond cc2-cc3
bond cc3-cc4
bond cc4-cc5
bond cc5-co
bond co-cc1
from cu5 cc5 90 0.7 "CH2OH"
from cu4 cc4 90 0.7 "OH"
from cu3 cc3 90 0.7 "OH"
from cd2 cc2 270 0.7 "OH"
from cu1 cc1 90 0.7 "OCH3"
color cu1
text 14.2 -2.45 "β-glycoside" cap
```

## Alkylating the OH groups

- **CH<sub>3</sub>I, Ag<sub>2</sub>O** (base) → **every** OH becomes **OCH<sub>3</sub>** (the only product).
- Then **H<sub>3</sub>O<sup>+</sup>** → only the **C1 OCH<sub>3</sub>** goes back to OH (it's an acetal). The other ethers stay. You get α + β anomers.

```mol
alt: Alpha-D-galactose with methyl iodide and silver oxide gives the fully methylated sugar: all five OH groups become OCH3. Aqueous acid then turns only the C1 OCH3 back into OH, giving the anomers of the tetra-O-methyl sugar.
caption: Ethers stay, the acetal at C1 comes off.
at ac1 3.2 0
at ac2 2.2 -0.9
at ac3 0.6 -0.9
at ac4 -0.4 0
at ac5 0.6 0.8
at ao 2.2 0.8 "O"
bond ac1-ac2
bond ac2-ac3
bond ac3-ac4
bond ac4-ac5
bond ac5-ao
bond ao-ac1
from au5 ac5 90 0.7 "CH2OH"
from au4 ac4 90 0.7 "OH"
from au3 ac3 90 0.7 "OH"
from ad2 ac2 270 0.7 "OH"
from ad1 ac1 270 0.7 "OH"
text 1.4 -2.45 "α-D-galactose" cap
arrow 4.2 0.2 6.2 0.2
text 5.2 0.6000000000000001 "CH_{3}I" num
text 5.2 -0.25 "Ag_{2}O (base)" num
at bc1 11.2 0
at bc2 10.2 -0.9
at bc3 8.6 -0.9
at bc4 7.6 0
at bc5 8.6 0.8
at bo 10.2 0.8 "O"
bond bc1-bc2
bond bc2-bc3
bond bc3-bc4
bond bc4-bc5
bond bc5-bo
bond bo-bc1
from bu5 bc5 90 0.7 "CH2OCH3"
from bu4 bc4 90 0.7 "H3C{O}"
from bu3 bc3 90 0.7 "OCH3"
from bd2 bc2 270 0.7 "OCH3"
from bd1 bc1 270 0.7 "OCH3"
color bd1
text 9.4 -2.45 "every OH → OCH_{3}" cap
arrow 12.2 0.2 14.0 0.2
text 13.1 0.6000000000000001 "H_{3}O^{+}" num
at cc1 18.8 0
at cc2 17.8 -0.9
at cc3 16.2 -0.9
at cc4 15.2 0
at cc5 16.2 0.8
at co 17.8 0.8 "O"
bond cc1-cc2
bond cc2-cc3
bond cc3-cc4
bond cc4-cc5
bond cc5-co
bond co-cc1
from cu5 cc5 90 0.7 "CH2OCH3"
from cu4 cc4 90 0.7 "H3C{O}"
from cu3 cc3 90 0.7 "OCH3"
from cd2 cc2 270 0.7 "OCH3"
from cd1 cc1 270 0.7 "OH"
color cd1
text 17.0 -2.45 "only C1 goes back to OH" cap
text 17.0 -2.95 "(α + β anomers)" num
```

## Acylating the OH groups

- **Acetyl chloride (CH<sub>3</sub>COCl), pyridine** → every OH becomes an **acetate ester, OAc**.
- **Acetic anhydride (Ac<sub>2</sub>O, AcOAc)** can be used instead.

```mol
alt: Alpha-D-galactose with acetyl chloride or acetic anhydride and pyridine gives the penta-acetate: every OH, including C1 and the CH2OH, becomes OAc.
caption: Every OH → OAc.
at ac1 3.2 0
at ac2 2.2 -0.9
at ac3 0.6 -0.9
at ac4 -0.4 0
at ac5 0.6 0.8
at ao 2.2 0.8 "O"
bond ac1-ac2
bond ac2-ac3
bond ac3-ac4
bond ac4-ac5
bond ac5-ao
bond ao-ac1
from au5 ac5 90 0.7 "CH2OH"
from au4 ac4 90 0.7 "OH"
from au3 ac3 90 0.7 "OH"
from ad2 ac2 270 0.7 "OH"
from ad1 ac1 270 0.7 "OH"
text 1.4 -2.45 "α-D-galactose" cap
arrow 4.2 0.2 7.2 0.2
text 5.7 0.6000000000000001 "CH_{3}COCl or Ac_{2}O" num
text 5.7 -0.25 "pyridine" num
at bc1 12.2 0
at bc2 11.2 -0.9
at bc3 9.6 -0.9
at bc4 8.6 0
at bc5 9.6 0.8
at bo 11.2 0.8 "O"
bond bc1-bc2
bond bc2-bc3
bond bc3-bc4
bond bc4-bc5
bond bc5-bo
bond bo-bc1
from bu5 bc5 90 0.7 "CH2OAc"
from bu4 bc4 90 0.7 "Ac{O}"
from bu3 bc3 90 0.7 "OAc"
from bd2 bc2 270 0.7 "OAc"
from bd1 bc1 270 0.7 "OAc"
text 10.4 -2.45 "every OH → OAc (ester)" cap
```

## Reducing the C=O (NaBH<sub>4</sub>)

- **NaBH<sub>4</sub>, CH<sub>3</sub>OH** reduces aldoses **and** ketoses (aldehydes and ketones, Ch 19) → **[[alditol]]** (all OH, no C=O).
- Works on the ring form too: the hemiacetal is in **equilibrium** with the open C=O form.
- **Alkylated or acetylated** sugars (C1 locked as an acetal or ester) **can't** be reduced.

```mol
alt: D-galactose in its open Fischer form, CHO at the top. Sodium borohydride in methanol turns the CHO into CH2OH, giving galactitol, which has CH2OH at both ends.
caption: CHO → CH₂OH.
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
text 0 -5.3 "D-galactose (open form)" cap
arrow 1.6 -2.0 3.8 -2.0
text 2.7 -1.6 "NaBH_{4}" num
text 2.7 -2.45 "CH_{3}OH" num
at bt 5.4 0 "CH2OH"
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
text 5.4 -5.3 "galactitol (alditol)" cap
```

## Oxidizing aldoses

| | Reagents | What's oxidized | Product |
|---|---|---|---|
| **Partial** | **Ag<sub>2</sub>O, NH<sub>4</sub>OH** (or Br<sub>2</sub> + H<sub>2</sub>O, or Cu<sup>2+</sup>) | only the **aldehyde** (C1) | **[[aldonic acid]]** |
| **Full** | **HNO<sub>3</sub>, H<sub>2</sub>O, heat** | aldehyde **and** the 1° alcohol (bottom CH<sub>2</sub>OH) | **[[aldaric acid]]** (dicarboxylic acid) |

- Like reduction: the ring form reacts through the open form. **Alkylated or acetylated** sugars **can't** be oxidized.

```mol
alt: D-galactose in a Fischer projection. Silver oxide and ammonium hydroxide, or bromine water, or copper(II), oxidize only the top CHO to CO2H, giving the aldonic acid. Nitric acid with heat oxidizes both the top CHO and the bottom CH2OH to CO2H, giving the aldaric acid.
caption: Partial: top only. Full: top and bottom.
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
arrow 1.6 -1.0 4.8 -1.0
text 3.2 -0.6 "Ag_{2}O, NH_{4}OH" num
text 3.2 -1.45 "(or Br_{2}, H_{2}O, or Cu^{2+})" num
arrow 1.6 -3.4 4.8 -3.4
text 3.2 -3.0 "HNO_{3}, H_{2}O" num
text 3.2 -3.85 "heat" num
at bt 6.8 0 "CO2H"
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
text 6.8 -5.3 "aldonic acid (C1 only)" cap
at ct 11.2 0 "CO2H"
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
from cb c4 270 0.9 "CO2H"
color ct cb
text 11.2 -5.3 "aldaric acid (C1 and C6)" cap
```

```quiz
- q: D-Glucose is treated with NaBH_{4} in CH_{3}OH. What forms?
  choices:
    - text: an alditol, with every carbon carrying an OH and no C=O
      ok: true
      why: Right. NaBH_{4} reduces the C=O of the open form, and the ring keeps opening as it does, so it all becomes the alditol.
    - text: an aldonic acid
      why: That is an oxidation (Ag_{2}O, NH_{4}OH or Br_{2}, H_{2}O). NaBH_{4} reduces.
    - text: no reaction, because glucose is mostly a ring
      why: The ring hemiacetal is in equilibrium with the open aldehyde, which NaBH_{4} reduces.
  steps:
    - "NaBH_{4} reduces aldehydes and ketones."
    - "The hemiacetal ring ⇌ open chain, so all of it is reduced → **alditol**."
- q: An aldose is heated with HNO_{3} and water. What forms?
  choices:
    - text: an aldonic acid, with only C1 oxidized
      why: That comes from mild oxidants like Ag_{2}O, NH_{4}OH. HNO_{3} goes further.
    - text: an aldaric acid, with C1 and the bottom CH_{2}OH both oxidized to COOH
      ok: true
      why: Right. Hot nitric acid oxidizes the aldehyde and the 1° alcohol, giving a dicarboxylic acid.
    - text: an alditol
      why: An alditol comes from reduction (NaBH_{4}), not oxidation.
  steps:
    - "Partial oxidation (Ag_{2}O, Br_{2}/H_{2}O): C1 only → aldonic acid."
    - "**Full** oxidation (HNO_{3}, heat): C1 + C6 → **aldaric acid**."
```
