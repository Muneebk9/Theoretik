---
unit: ch8
hook:
  title: From oil to margarine
  text: "Vegetable oils are liquid because cis C=C bonds put kinks in their long chains. Add H₂ across those double bonds with a metal catalyst and the chains straighten, so the oil sets into a solid fat. Partial hydrogenation also flipped some C=C bonds to trans: the trans fats the US phased out of foods starting in 2018."
  mol: |
    alt: A cis fatty acid chain with a kinked C=C plus H2 over a metal catalyst gives a straight saturated chain.
    at a1 0 0
    from a2 a1 30
    from a3 a2 330
    from a4 a3 30
    from a5 a4 330
    from a6 a5 270
    bond a4=a5
    tint violet a4-a5
    from a7 a6 330
    text 2.2 -2.6 "cis C=C: kinked, liquid oil" cap
    arrow 4.8 -0.4 6.4 -0.4
    text 5.6 0.05 "H_{2}, Ni" num
    origin 7.0 0
    at b1 0 0
    from b2 b1 30
    from b3 b2 330
    from b4 b3 30
    from b5 b4 330
    from b6 b5 30
    from b7 b6 330
    text 2.6 -1.3 "saturated: straight, solid fat" cap
goals:
  - Name alkenes, including E/Z and cycloalkenes, and rank them by stability.
  - Add HX, H₂O and X₂ to an alkene with the right regiochemistry (Markovnikov or anti-Markovnikov).
  - Predict syn or anti addition and draw the stereochemistry of the product.
  - Choose between acid hydration, oxymercuration and hydroboration for the alcohol you want.
  - Draw the products of dihydroxylation, epoxidation and ozonolysis.
  - Make an alkene by elimination from an alkyl halide or an alcohol.
status: draft
updated: 2026-12-11
---

- **Alkenes:** C<sub>n</sub>H<sub>2n</sub>; more substituted and trans = more stable. Number so the C=C gets the lowest number; in rings the C=C is C1–C2. [Alkenes: structure and naming](/learn/oc1/ch8/alkenes-structure-and-naming/) and [Naming practice](/learn/oc1/ch8/naming-practice/)
- **Markovnikov:** the most stable carbocation forms, so the nucleophile ends up on the more substituted carbon. [Adding HX](/learn/oc1/ch8/adding-hx/)
- **Carbocation routes** (H–X, acid hydration) can rearrange. Oxymercuration and hydroboration can't. [Hydration](/learn/oc1/ch8/hydration/)
- **Hydroboration–oxidation:** anti-Markovnikov, syn. HBr + peroxide (HBr only): anti-Markovnikov through a radical.
- **Syn additions:** H<sub>2</sub>/Pd (cis H's), hydroboration, OsO<sub>4</sub> (cis diol), epoxidation. **Anti additions:** X<sub>2</sub>, halohydrin (OH on the more substituted C), epoxide + H<sub>3</sub>O<sup>+</sup> (trans diol). [Hydrogenation and halogenation](/learn/oc1/ch8/hydrogenation-and-halogenation/)
- **Ozonolysis** cuts the C=C: DMS gives aldehydes/ketones, H<sub>2</sub>O<sub>2</sub> turns the aldehydes into acids. [Oxidizing alkenes](/learn/oc1/ch8/oxidizing-alkenes/)
- **Making alkenes:** strong base + heat on an alkyl halide (E2), or conc. H<sub>2</sub>SO<sub>4</sub> + heat on an alcohol. [Alkene reactions summary](/learn/oc1/ch8/alkene-reactions-summary/)
