---
unit: ch2
hook:
  title: Aspirin
  text: Aspirin is a benzene ring carrying two functional groups, a carboxylic acid and an ester. Spotting groups like these in a bond-line drawing is the first step to predicting what any molecule will do.
  mol: |
    alt: Bond-line structure of aspirin, acetylsalicylic acid. A benzene ring carries a carboxylic acid group, CO2H, and next to it an ester group, O-C(=O)-CH3.
    ring r 0 0 6 90
    bond r1=r2 r3=r4 r5=r6
    from c r1 90
    from oh c 30 "OH"
    from o2 c 150 "O"
    bond c=o2
    from oe r2 30 "O"
    from ca oe 330
    from ox ca 270 "O"
    from me ca 30
    bond ca=ox
    color c oh o2 violet
    color oe ca ox blue
    text -1.9 2.3 "carboxylic acid" cap
    text 3.3 -1.0 "ester" cap
goals:
  - Turn one molecule into Lewis, partially condensed, condensed and bond-line drawings, with correct angles.
  - Find the hidden hydrogens, lone pairs and charges in a bond-line drawing.
  - Rank carbocations from methyl to 3° and explain why with hyperconjugation.
  - Draw resonance structures with curved arrows, and pick the major contributor.
  - Name the functional group in any part of a molecule, from alkanes to anhydrides and amides.
status: draft
updated: 2026-12-11
---

- **Four drawing styles:** Lewis (everything), partially condensed (no C–H bonds), condensed (no bonds), bond-line (corners are C, H on C hidden). [Drawing molecules](/learn/oc1/ch2/drawing-molecules/)
- **Bond-line angles:** zigzag at about 120°; the two bonds on either side of a C≡C line up straight.
- **Hidden H's:** every C has 4 bonds. A charge on a bond-line atom changes the count, so always draw it.
- **Carbocations:** 3° > 2° > 1° > methyl, because neighboring C–H and C–C bonds donate into the empty p orbital (hyperconjugation).
- **Resonance:** same atoms, different electron placement. Only π electrons and lone pairs move; never break a σ bond or an octet. [Resonance](/learn/oc1/ch2/resonance/)
- **Four patterns:** π–σ–π, π–σ–vacancy, lone pair–σ–π, lone pair–σ–vacancy.
- **Major contributor:** full octets, then fewest charges, then − on the more electronegative atom, then like charges far apart.
- **Functional groups:** know each by sight. [Functional groups](/learn/oc1/ch2/functional-groups/)

| Family | Groups |
|---|---|
| Hydrocarbons | alkane, alkene, alkyne, aromatic ring |
| C–heteroatom single bonds | alkyl halide, alcohol, ether, amine, thiol, sulfide |
| C=O | aldehyde, ketone |
| C=O with a heteroatom on it | carboxylic acid, ester, amide, acyl chloride, anhydride |
