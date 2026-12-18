---
unit: ch10
order: 3
slug: predicting-halogenation-products
title: Predicting halogenation products
summary: Counting the kinds of H to find every monohalogenation product, chlorine vs. bromine product ratios, allylic bromination that moves the double bond, and worked examples.
status: draft
updated: 2026-12-11
---

## Step 1: count the kinds of H

- Replacing **equivalent** H's gives the **same** product. So the number of monohalogenation products (constitutional isomers) = the number of **different kinds of H**.
- Look for symmetry: CH<sub>3</sub> groups on the same carbon are equivalent, and so are the two ends of a symmetric chain.

```mol
alt: 2-Methylbutane with its four kinds of hydrogen labeled. a: the two methyl groups on carbon 2, which are equivalent. b: the single H on carbon 2. c: the CH2 on carbon 3. d: the CH3 on carbon 4.
caption: 2-Methylbutane has 4 kinds of H (a–d), so it gives 4 monochloro products.
at c1 0 0
from c2 c1 30
from c3 c2 330
from c4 c3 30
from m c2 90
text -0.35 -0.35 "a" bold blue
text 1.2 1.55 "a" bold blue
text 0.87 0.0 "b" bold orange
text 1.73 -0.5 "c" bold green
text 2.95 0.6 "d" bold red
```

The four products: 1-chloro-2-methylbutane (a), 2-chloro-2-methylbutane (b), 2-chloro-3-methylbutane (c) and 1-chloro-3-methylbutane (d).

## Step 2: chlorine or bromine?

- **Cl<sub>2</sub>, hν:** not selective. You get a **mixture**, roughly in proportion to how many H's of each kind there are.
- **Br<sub>2</sub>, hν:** very selective. Br goes almost only to the carbon that gives the **most stable radical** (3° &gt; 2° &gt; 1°).

```mol
alt: Butane with chlorine and light gives 1-chlorobutane and 2-chlorobutane, about 50 percent each. Butane with bromine and light gives 1-bromobutane, 1 percent, and 2-bromobutane, 99 percent.
caption: Butane: chlorine gives a 50:50 mixture, bromine almost only the 2° bromide.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
arrow 3.2 0.1 5.2 0.1
text 4.2 0.5 "Cl_{2}" num
text 4.2 -0.35 "hν" num
at x1 5.9 0.25 "Cl"
from p1 x1 330
from p2 p1 30
from p3 p2 330
from p4 p3 30
color x1 blue
text 7.4 -0.9 "50%" num
text 10.0 0.1 "+" bold
at s1 10.7 0
from s2 s1 30
from s3 s2 330
from s4 s3 30
from x2 s2 90 "Cl"
color x2 blue
text 12.0 -0.9 "50%" num
origin 0 -3.2
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
arrow 3.2 0.1 5.2 0.1
text 4.2 0.5 "Br_{2}" num
text 4.2 -0.35 "hν" num
at y1 5.9 0.25 "Br"
from q1 y1 330
from q2 q1 30
from q3 q2 330
from q4 q3 30
color y1 blue
text 7.4 -0.9 "1%" num
text 10.0 0.1 "+" bold
at t1 10.7 0
from t2 t1 30
from t3 t2 330
from t4 t3 30
from y2 t2 90 "Br"
color y2 blue
text 12.0 -0.9 "99%" num
```

## Allylic bromination can move the double bond

- NBS takes an **allylic** H, and the allylic radical has **two resonance forms** ([drawn with fishhooks](/learn/oc1/ch10/radicals/#resonance-with-fishhooks)).
- Br can bond at **either end** of the radical. If the two ends are different, you get **two products**, and in one of them the C=C has moved.

```mol
alt: But-1-ene with NBS and light gives two products: 3-bromobut-1-ene, with Br on the carbon next to the unchanged double bond, and 1-bromobut-2-ene, where Br is on the end carbon and the double bond has moved to the middle.
caption: The allylic radical reacts at both ends, so the C=C can shift.
at c1 0 0
from c2 c1 330
bond c1=c2
from c3 c2 30
from c4 c3 330
arrow 3.0 0 5.0 0
text 4.0 0.4 "NBS" num
text 4.0 -0.45 "hν" num
at d1 5.6 0
from d2 d1 330
bond d1=d2
from d3 d2 30
from d4 d3 330
from x d3 90 "Br"
color x blue
text 6.8 -1.2 "3-bromobut-1-ene" cap
text 9.1 0 "+" bold
at e1 10.2 0.5 "Br"
from e2 e1 330
from e3 e2 30
from e4 e3 330
bond e3=e4
from e5 e4 30
color e1 blue
tint violet e3-e4
text 12.0 -1.2 "1-bromobut-2-ene (E and Z)" cap
```

## Worked examples

**1.** How many monochlorination products (constitutional isomers) does **2,2-dimethylbutane**, (CH<sub>3</sub>)<sub>3</sub>C–CH<sub>2</sub>–CH<sub>3</sub>, give?

<details class="reveal">
<summary>Show the answer</summary>

**Three.** The three CH<sub>3</sub>'s on C2 are equivalent (one kind). C2 has no H. Then there's the CH<sub>2</sub> (C3) and the end CH<sub>3</sub> (C4). Products: 1-chloro-2,2-dimethylbutane, 3-chloro-2,2-dimethylbutane and 1-chloro-3,3-dimethylbutane.

</details>

**2.** What's the major product of **methylcyclohexane + Br<sub>2</sub>, hν**?

<details class="reveal">
<summary>Show the answer</summary>

**1-Bromo-1-methylcyclohexane.** Bromination is selective: it takes the H that leaves the **most stable radical**. The ring carbon holding the CH<sub>3</sub> is the only **3°** C–H, so Br goes there.

</details>

**3.** What does **propylbenzene + NBS, hν** give?

<details class="reveal">
<summary>Show the answer</summary>

**(1-Bromopropyl)benzene**: Br on the CH<sub>2</sub> attached to the ring. That's the **benzylic** position, and the benzylic radical is resonance-stabilized by the ring, so it forms much faster than any other radical in the molecule. (The ring's own C–H's don't react.)

</details>

```quiz
- q: How many monochlorination products (constitutional isomers) does 3-methylpentane give?
  mol: |
    alt: 3-Methylpentane in bond-line form, a five-carbon chain with a methyl on the middle carbon.
    at a 0 0
    from b a 30
    from c b 330
    from d c 30
    from e d 330
    from m c 270
  choices:
    - text: "3"
      why: Don’t forget the methyl branch. Its three H’s are a kind of their own.
    - text: "4"
      ok: true
      why: Right. The two end CH_{3}’s match, the two CH_{2}’s match, then the CH on C3 and the branch CH_{3}. That is 4 kinds.
    - text: "5"
      why: The molecule is symmetric. C1 and C5 are equivalent, and so are C2 and C4.
    - text: "6"
      why: Six would treat every carbon as different. The two halves of the chain are mirror copies.
  steps:
    - "Number of products = number of **different kinds of H**."
    - "3-Methylpentane is symmetric about C3: C1 = C5, C2 = C4."
    - "Kinds: C1/C5, C2/C4, C3, and the branch CH_{3} → **4**."
- q: Which alkene gives only one constitutional isomer with NBS and light?
  choices:
    - text: but-1-ene
      why: Its allylic radical has two different ends, so Br can bond at either. You get 3-bromobut-1-ene and 1-bromobut-2-ene.
    - text: cyclohexene
      ok: true
      why: Right. Its allylic radical is symmetric, so Br at either end gives the same compound, 3-bromocyclohexene.
    - text: pent-1-ene
      why: Like but-1-ene, the two ends of its allylic radical differ. One product keeps the C=C at C1, the other moves it to C2.
  steps:
    - "NBS forms the allylic radical, and Br can bond at **either end** of it."
    - "If the two ends are different, the C=C can move → two products."
    - "In **cyclohexene** both ends are equivalent, so there’s only one product."
```
