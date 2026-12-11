---
unit: ch7
hook:
  title: Swap or eliminate?
  text: Mix 2-bromopropane with hydroxide and two things can happen. The OH can take the place of the Br (substitution), or it can pull off a neighboring H so a C=C forms (elimination). Which one wins depends on the carbon, the reagent, the solvent and the temperature, and learning to call it is this chapter.
  mol: |
    alt: 2-Bromopropane with hydroxide gives propan-2-ol by substitution, where OH replaces Br, or propene by elimination, where H and Br are lost.
    at c 0 0
    from a c 210
    from b c 330
    from br c 90 "Br"
    color br red
    text 0 -1.0 "+ HO^{−}" cap
    arrow 1.4 0.4 2.8 1.1
    arrow 1.4 -0.4 2.8 -1.1
    text 1.6 1.35 "substitution" num
    text 1.6 -1.45 "elimination" num
    origin 4.0 0.9
    at d 0 0
    from e d 210
    from f d 330
    from oh d 90 "OH"
    color oh blue
    origin 4.0 -1.6
    at g 0 0
    from h g 210
    from i g 330
    bond g=h
    tint violet g-h
goals:
  - Rank leaving groups and nucleophiles, and classify alkyl halides as methyl, 1°, 2° or 3°.
  - Draw the SN2 mechanism and show the inversion of a stereocenter.
  - Draw the SN1 mechanism, explain racemization, and spot carbocation rearrangements.
  - Draw E2 with an anti-periplanar H, including on cyclohexane rings, and draw E1.
  - Predict Zaitsev vs. Hofmann alkenes from the size of the base.
  - Decide between SN1, SN2, E1 and E2 from the substrate, reagent, solvent and heat.
status: draft
updated: 2026-12-11
---

- **Leaving groups** are weak bases: F⁻ ≪ Cl⁻ &lt; Br⁻ &lt; I⁻; triflate is best; tosylate and mesylate are also good. [Alkyl halides and leaving groups](/learn/oc1/ch7/alkyl-halides-and-leaving-groups/)
- **S<sub>N</sub>2:** one step, backside attack, **inversion**. Fastest at methyl &gt; 1° &gt; 2°; never 3°. Strong (charged) nucleophile, polar aprotic solvent. [S<sub>N</sub>2](/learn/oc1/ch7/sn2-reactions/)
- **S<sub>N</sub>1:** carbocation first, **racemization**, rearrangements (H or CH<sub>3</sub> shifts). Fastest at 3°; never methyl or 1°. Weak (neutral) nucleophile, polar protic solvent. [S<sub>N</sub>1](/learn/oc1/ch7/sn1-reactions/)
- **E2:** one step; H and leaving group **anti-periplanar** (trans-diaxial on a ring). Strong base, heat. [E2](/learn/oc1/ch7/e2-reactions/)
- **E1:** carbocation first, then loss of a β-H. Weak base, polar protic solvent, heat. [E1 and Zaitsev](/learn/oc1/ch7/e1-and-zaitsev/)
- **Zaitsev vs. Hofmann:** small bases give the more substituted alkene; bulky bases (*t*-BuO⁻, LDA) the less substituted one.
- **Heat** always pushes toward elimination. [Substitution vs. elimination](/learn/oc1/ch7/substitution-vs-elimination/)

| Substrate | Charged Nu⁻, aprotic | Charged Nu⁻, protic | Neutral Nu, protic | Bulky base |
|---|---|---|---|---|
| methyl | S<sub>N</sub>2 | S<sub>N</sub>2 | S<sub>N</sub>2 | S<sub>N</sub>2 |
| 1° | S<sub>N</sub>2 | S<sub>N</sub>2 | slow S<sub>N</sub>2 + E2 | E2 |
| 2° | S<sub>N</sub>2 | E2 | S<sub>N</sub>1 + E1 | E2 |
| 3° | E2 | E2 | S<sub>N</sub>1 + E1 | E2 |
