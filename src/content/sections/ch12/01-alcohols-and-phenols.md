---
unit: ch12
order: 1
slug: alcohols-and-phenols
title: Alcohols and phenols, properties and naming
summary: The classes of alcohols, why they boil high, and how to name alcohols and phenols.
status: draft
updated: 2026-12-08
---

## What counts as an alcohol

- An [[alcohol]] has an OH on an sp<sup>3</sup> carbon. A [[phenol]] has an OH directly on a benzene ring.
- Class it by the [[carbinol carbon|carbinol-carbon]] (the C holding the OH): count how many carbons are bonded to it.

```mol
alt: Ethanol, a primary alcohol; propan-2-ol, a secondary alcohol; 2-methylpropan-2-ol, a tertiary alcohol; and phenol. The carbon holding the OH is circled in each alcohol. Alcohols have pKa about 16 to 18 and phenol has pKa about 10.
caption: 1°, 2° and 3° by the circled carbinol carbon. Phenol is about a million times more acidic.
origin 0 0
at e1 0 0
from e2 e1 30
from eo e2 330 "OH"
mark e2
origin 0 0
text 0.9 -1.1 "ethanol" cap
text 0.9 -1.6 "1° alcohol" num
origin 3.4 0
at i1 0 0
from i2 i1 30
from i3 i2 330
from io i2 90 "OH"
mark i2
origin 0 0
text 4.27 -1.1 "propan-2-ol" cap
text 4.27 -1.6 "2° alcohol" num
origin 6.8 0
at t1 0 0
from t2 t1 30
from t3 t2 330
from t4 t2 270
from to t2 90 "OH"
mark t2
origin 0 0
text 7.67 -1.1 "2-methylpropan-2-ol" cap
text 7.67 -1.6 "3° alcohol" num
origin 11.6 -0.1
ring p 0 0 6 90
bond p1=p2
bond p3=p4
bond p5=p6
from ps0 p1 90 0.85 "OH"
origin 0 0
text 11.6 -1.35 "phenol" cap
text 4.3 -2.4 "pK_{a} ≈ 16–18" bold
text 11.6 -2.4 "pK_{a} ≈ 10" bold
```

- **Methanol** (CH<sub>3</sub>OH) has no carbons on the carbinol C; it reacts like a 1° alcohol.
- Alcohols: [[pKa]] ≈ 16–18. Phenol: pK<sub>a</sub> ≈ 10, because its [[conjugate base]] (phenoxide) is spread over the ring by resonance.

## Physical properties

- Alcohols attract each other by [[dipole-dipole]] forces and, more importantly, [[hydrogen bonding|hydrogen-bond]]. That's why they boil much higher than alkanes of the same size.
- **More crowding around the OH = lower boiling point.** Bulky groups get in the way of hydrogen bonds and make the molecule more compact.

```mol
alt: Three C5H12O alcohols ranked by boiling point: pentan-1-ol about 138 degrees Celsius, greater than pentan-3-ol about 115, greater than 2-methylbutan-2-ol about 102.
caption: Same formula, C<sub>5</sub>H<sub>12</sub>O. The more hindered the OH, the lower the boiling point.
origin 0 0
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from a5 a4 330
from ao a5 30 "OH"
origin 0 0
text 2.2 -1.0 "pentan-1-ol" cap
text 2.2 -1.5 "bp ≈ 138 °C" num
text 5.2 0.2 ">" bold
origin 6.0 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from b5 b4 330
from bo b3 270 "OH"
origin 0 0
text 7.7 -1.6 "pentan-3-ol" cap
text 7.7 -2.1 "bp ≈ 115 °C" num
text 10.2 0.2 ">" bold
origin 10.9 0
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from cm c2 120
from co c2 60 "OH"
origin 0 0
text 12.2 -1.0 "2-methylbutan-2-ol" cap
text 12.2 -1.5 "bp ≈ 102 °C" num
```

## Naming alcohols

Name = **prefix + parent chain + suffix**.

1. **Parent chain:** the longest chain that **contains the carbon bearing the OH** (if there's a tie, take the more substituted one).
2. **Number** so the OH gets the **lowest number**. The OH outranks substituents, alkenes and alkynes.
3. **Suffix:** replace the "-e" of the alkane with **-ol**, with the OH's locant in front of it (hexan-3-ol).
4. **Prefix:** substituents in alphabetical order with their numbers, as for alkanes.

- In a ring, the OH carbon is C1, then go the way that gives the next group the lowest number.
- **Phenols** are named as substituted phenols: the OH carbon is C1.
- With stereocenters, put (R)/(S) or (E)/(Z) at the very front.

```mol
alt: Six named examples: 5-methylhexan-3-ol; pent-3-yn-1-ol, where the OH gets number 1 even though there is a triple bond; 3-methylcyclohexan-1-ol; 4-bromophenol; 2,4-dimethylphenol.
caption: The OH sets the numbering, even ahead of a triple bond.
origin 0 0
at n1 0 0
from n2 n1 30
from n3 n2 330
from n4 n3 30
from n5 n4 330
from n6 n5 30
from no n3 270 "OH"
from nm n5 270
origin 0 0
text 2.2 -1.9 "5-methylhexan-3-ol" cap
origin 6.4 0
at y1 0 0
from yo y1 150 "HO"
from y2 y1 330
from y3 y2 30
from y4 y3 30
from y5 y4 30
bond y3#y4
origin 0 0
text 8.0 -1.9 "pent-3-yn-1-ol" cap
origin 13.2 -0.3
ring r 0 0 6 90
from rs0 r1 90 0.85 "OH"
from rs1 r3 330 0.85
origin 0 0
text 13.2 -1.9 "3-methylcyclohexan-1-ol" cap
origin 2.0 -5.0
ring q 0 0 6 90
bond q1=q2
bond q3=q4
bond q5=q6
from qs0 q1 90 0.85 "OH"
from qs1 q4 270 0.85 "Br"
origin 0 0
text 3.6 -5.0 "4-bromophenol" start
origin 10.0 -5.0
ring s 0 0 6 90
bond s1=s2
bond s3=s4
bond s5=s6
from ss0 s1 90 0.85 "OH"
from ss1 s2 30 0.85
from ss2 s4 270 0.85
origin 0 0
text 12.0 -5.0 "2,4-dimethylphenol" start
```

**Practice:** seven alcohols to name, with answers, in [Naming practice](/learn/oc1/ch12/naming-practice/).

```quiz
- q: Which compound is the strongest acid?
  choices:
    - text: ethanol
      why: A simple alcohol has pKa ≈ 16. Its conjugate base keeps the charge on one O.
    - text: cyclohexanol
      why: Also an ordinary alcohol, pKa ≈ 16–18. Nothing spreads out the charge on its alkoxide.
    - text: phenol
      ok: true
      why: Right. pKa ≈ 10. Resonance spreads the phenoxide’s negative charge into the ring.
    - text: 2-methylpropan-2-ol
      why: A crowded 3° alcohol is, if anything, a bit weaker than ethanol in solution.
  steps:
    - "Acidity depends on how stable the conjugate base is."
    - "Alcohols: pKa ≈ 16–18. Phenol: ≈ 10, because phenoxide is resonance-stabilized."
    - "Strongest acid: **phenol**."
- q: Name HOCH_{2}CH_{2}CH=CH_{2}.
  choices:
    - text: but-1-en-4-ol
      why: The OH outranks the C=C for the lowest number, so number from the OH end.
    - text: but-3-en-1-ol
      ok: true
      why: Right. The OH carbon is C1, which puts the C=C at C3.
    - text: 4-hydroxybut-1-ene
      why: The OH is the main group, so it goes in the suffix (-ol), not as a “hydroxy” prefix.
  steps:
    - "Parent: 4 carbons with the OH carbon → butanol, with a C=C → butenol."
    - "Number so the **OH** gets the lowest number (it outranks the C=C): OH on C1, C=C at C3."
    - "Name: **but-3-en-1-ol**."
```
