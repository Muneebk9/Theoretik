---
unit: ch5
hook:
  title: Spearmint or caraway?
  text: These two molecules have the same atoms, the same bonds and the same boiling point. The only difference is whether one group points toward you or away from you. Yet (R)-carvone smells of spearmint and (S)-carvone of caraway seeds, because the receptors in your nose are chiral too.
  mol: |
    alt: (R)-carvone, which smells of spearmint, and (S)-carvone, which smells of caraway. They are mirror images that differ only in whether the isopropenyl group is on a wedge or a hash.
    ring r 0 0 6 90
    from o r1 90 "O"
    bond r1=o r2=r3
    from me r2 30
    from ip r5 210
    from ch2 ip 150
    from ipm ip 270
    bond ip=ch2
    bond r5>ip
    tint violet r5-ip
    text 0 -2.4 "(R)-carvone: spearmint" cap
    origin 5.6 0
    ring s 0 0 6 90
    from o2 s1 90 "O"
    bond s1=o2 s2=s3
    from me2 s2 30
    from ip2 s5 210
    from ch22 ip2 150
    from ipm2 ip2 270
    bond ip2=ch22
    bond s5:ip2
    tint violet s5-ip2
    text 0 -2.4 "(S)-carvone: caraway" cap
goals:
  - Sort any pair of molecules into constitutional isomers, conformers, enantiomers or diastereomers.
  - Find stereocenters and spot meso compounds.
  - Assign R or S to any stereocenter, even when the lowest priority points toward you.
  - Calculate specific rotation and enantiomeric excess.
  - Read and draw Fischer projections and convert bond-line drawings into them.
  - Label alkenes E or Z.
status: draft
updated: 2026-12-11
---

- **Isomer tree:** same formula → same connections? no = constitutional; yes = stereoisomers → bond rotation apart? yes = conformers; no → mirror images? yes = enantiomers, no = diastereomers. [Types of isomers](/learn/oc1/ch5/types-of-isomers/)
- **Stereocenter:** a carbon with four different groups. One stereocenter = always chiral. [Chirality](/learn/oc1/ch5/chirality/)
- **Meso:** has stereocenters but a mirror plane, so it's achiral and doesn't rotate light. Up to 2<sup>*n*</sup> stereoisomers; meso forms lower the count.
- **R/S:** rank by atomic number (then move outward; double bonds count twice), point group 4 away, trace 1 → 2 → 3. Clockwise = *R*. Group 4 toward you → flip the answer. [R and S](/learn/oc1/ch5/r-and-s/)
- **Comparing:** all stereocenters flipped = enantiomers; some flipped = diastereomers.
- **Optical activity:** [α] = α ÷ (c × l). ee = % major − % minor. R/S does not tell you (+) or (−). [Optical activity](/learn/oc1/ch5/optical-activity/)
- **Fischer:** horizontal = toward you, vertical = away. Rotate 180° ✓, 90° ✗, swap two groups ✗. H on a horizontal line → flip your answer. [Fischer projections](/learn/oc1/ch5/fischer-projections/)
- **E/Z:** rank the two groups on each alkene carbon separately. Both 1s on the same side = *Z*, opposite = *E*. [E and Z](/learn/oc1/ch5/e-and-z/)

| | Enantiomers | Diastereomers |
|---|---|---|
| Mirror images | yes | no |
| bp, mp, solubility | same | different |
| Polarized light | equal and opposite | unrelated |
