---
unit: ch9
hook:
  title: The welding torch
  text: "Acetylene, H–C≡C–H, is the fuel in a welding torch: burned with pure oxygen it reaches about 3,100 °C, hot enough to cut steel. The same triple bond is straight, rich in π electrons, and leaves its end hydrogens acidic enough to remove. Those three facts run through this whole chapter."
  mol: |
    alt: Acetylene, H-C triple bond C-H, a straight molecule with sp carbons and 180 degree angles.
    at h1 0 0 "H"
    from c1 h1 0 "C"
    from c2 c1 0 "C"
    from h2 c2 0 "H"
    bond c1#c2
    text 1.5 -0.8 "180°, both C sp" cap
    text 1.5 -1.4 "acetylene" cap
goals:
  - Name alkynes and enynes, and explain why terminal alkynes are acidic (pKa ≈ 25).
  - Make a longer alkyne by deprotonating a terminal alkyne and alkylating it.
  - Make alkynes from vicinal or geminal dihalides with a strong base.
  - Reduce an alkyne to an alkane, a cis alkene or a trans alkene on purpose.
  - Add HX, X₂ and water to alkynes, and turn the enol into the right ketone or aldehyde.
  - Predict the acids from alkyne ozonolysis.
status: draft
updated: 2026-12-11
---

- **Alkynes:** sp carbons, 180°, one σ + two π bonds. C<sub>n</sub>H<sub>2n−2</sub>. [Alkynes: structure and acidity](/learn/oc1/ch9/alkynes-structure-and-acidity/)
- **Acidity:** terminal C–H pKa ≈ 25 (50% s character). NaNH<sub>2</sub>, NaH, LDA or *n*-BuLi remove it; HO⁻ and RO⁻ can't.
- **Alkylation:** acetylide + methyl or 1° halide (S<sub>N</sub>2) → longer alkyne. With 2° or 3° halides you get E2 instead.
- **Naming:** lowest numbers to the multiple bonds together; a tie goes to the alkene (pent-1-en-4-yne).
- **Making alkynes:** a vicinal or geminal dihalide + 2 equiv NaNH<sub>2</sub>; from an alkene, X<sub>2</sub> first. [Making alkynes](/learn/oc1/ch9/making-alkynes/)
- **Reducing:** H<sub>2</sub>, Pd/C → alkane; H<sub>2</sub>, Lindlar → cis alkene; Na, NH<sub>3</sub>(l) → trans alkene. [Reducing alkynes](/learn/oc1/ch9/reducing-alkynes/)
- **Adding HX / X<sub>2</sub>:** 1 equiv stops at the alkene, 2 equiv go all the way. HX alone is Markovnikov; HBr with ROOR is anti-Markovnikov (HBr only). [Adding HX and X<sub>2</sub>](/learn/oc1/ch9/adding-hx-and-x2-to-alkynes/)
- **Hydration:** H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O, HgSO<sub>4</sub> → ketone (Markovnikov). Hydroboration → aldehyde from a terminal alkyne. Both go through an enol. [Hydration and ozonolysis](/learn/oc1/ch9/hydration-and-ozonolysis-of-alkynes/)
- **Ozonolysis:** each alkyne carbon becomes a COOH; a terminal carbon leaves as CO<sub>2</sub>.
