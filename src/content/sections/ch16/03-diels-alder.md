---
unit: ch16
order: 3
slug: diels-alder
title: The Diels–Alder reaction
summary: Diene + dienophile gives a cyclohexene; the four rules, including stereochemistry and endo products.
status: draft
updated: 2026-12-08
---

## The reaction

- A **conjugated diene** + a **[[dienophile]]** (an alkene) → a **six-membered ring** (cyclohexene).
- A **thermal** (heat-started) **[[pericyclic reaction]]**.
- **[[Concerted]]**: all bonds form at once through a cyclic transition state. The **HOMO of the diene** reacts with the **LUMO of the dienophile**.
- **1 new π bond** and **2 new σ bonds** form.

```mol
alt: Buta-1,3-diene, drawn in the s-cis shape, and methyl acrylate react with heat to give methyl cyclohex-3-ene-1-carboxylate.
caption: The diene supplies four carbons, the dienophile two.
at d1 0.6 1.0
at d6 -0.266 0.5
at d5 -0.266 -0.5
at d4 0.6 -1.0
bond d1=d6
bond d6-d5
bond d5=d4
text 0.0 -1.6 "diene (s-cis)" cap
text 1.6 0 "+" bold
at e2 2.366 0.5
at e3 2.366 -0.5
bond e2=e3
from ex2 e2 30
from eo ex2 90 "O"
bond ex2=eo
from ex ex2 330 "O"
from em ex 30
text 2.4 -1.6 "dienophile" cap
arrow 5.4 0.3 7.0 0.3
text 6.2 0.7 "heat" num
origin 8.6 0
ring r 0 0 6 90
bond r5=r6
origin 0 0
origin 8.6 0
from rc r2 30
from ro rc 90 "O"
bond rc=ro
from rx rc 330 "O"
from rm rx 30
color r1 r2 r3 r4
origin 0 0
text 8.8 -1.6 "cyclohexene (new ring)" cap
```

**Watch it step by step.** Three arrows move in a circle, all in one step: two new σ bonds and one new π bond.

```widget
mechanism diels-alder
```

## The four rules

1. The diene must be in the **s-cis** conformation (both C=C on the same side of the central single bond). An s-trans diene can't reach.
2. **Electron-withdrawing groups (EWG)** on the dienophile (C=O, CN, CO<sub>2</sub>R) **speed it up**.
3. The dienophile's stereochemistry is **kept** in the product:
   - **cis** dienophile → **cis**-substituted cyclohexene.
   - **trans** dienophile → **trans**-substituted cyclohexene.
4. When **[[endo|endo-product]]** or **exo** products are possible, **endo** is preferred.

```mol
alt: Butadiene with cis-but-2-enedinitrile gives the cis-dinitrile cyclohexene, both CN groups on wedges. Butadiene with trans-but-2-enedinitrile gives the trans product, one CN on a wedge and one on a dash.
caption: Cis stays cis, trans stays trans.
at d1 0.6 1.0
at d6 -0.266 0.5
at d5 -0.266 -0.5
at d4 0.6 -1.0
bond d1=d6
bond d6-d5
bond d5=d4
text 1.6 0 "+" bold
at e2 2.366 0.5
at e3 2.366 -0.5
bond e2=e3
from ex2 e2 30 "CN"
from ex3 e3 330 "CN"
text 2.4 -1.6 "cis" cap
arrow 4.4 0.3 6.2 0.3
text 5.300000000000001 0.7 "heat" num
origin 7.6 0
ring r 0 0 6 90
bond r5=r6
from rs0 r2 30 0.85 "CN"
bond r2>rs0
from rs1 r3 330 0.85 "CN"
bond r3>rs1
origin 0 0
text 7.6 -1.6 "cis product" cap
at f1 0.6 -2.6
at f6 -0.266 -3.1
at f5 -0.266 -4.1
at f4 0.6 -4.6
bond f1=f6
bond f6-f5
bond f5=f4
text 1.6 -3.6 "+" bold
at g2 2.366 -3.1
at g3 2.366 -4.1
bond g2=g3
from gx2 g2 30 "CN"
from gx3 g3 210 "NC"
text 2.4 -5.2 "trans" cap
arrow 4.4 -3.3 6.2 -3.3
text 5.300000000000001 -2.9 "heat" num
origin 7.6 -3.6
ring s 0 0 6 90
bond s5=s6
from ss0 s2 30 0.85 "CN"
bond s2>ss0
from ss1 s3 330 0.85 "CN"
bond s3:ss1
origin 0 0
text 7.6 -5.2 "trans product" cap
text 10.0 -1.8 "(both racemic or meso:" start
text 10.0 -2.3 "one form shown)" start
```

## Endo vs exo

- With a **cyclic** diene such as cyclopentadiene, the product is a bicyclic ring with a one-carbon bridge.
- **Endo:** the dienophile's substituent points **away from the bridge**, tucked under the new C=C. **Major.**
- **Exo:** the substituent points **toward the bridge** (same side). **Minor.**

```mol
alt: Cyclopentadiene and methyl acrylate give a bicyclic product. In the drawing the one-carbon bridge points toward the viewer on bold wedges. In the endo product (major) the ester is on a dash, away from the bridge. In the exo product (minor) the ester is on a wedge, on the same side as the bridge.
caption: Endo = substituent opposite the bridge.
ring c 0.2 0 5 90
bond c2=c3
bond c4=c5
text 0.0 -1.4 "cyclopentadiene" cap
text 1.5 0 "+" bold
at v1 2.4 0.5
from v2 v1 270
bond v1=v2
from vs v1 30 "CO2Me"
text 3.0 -1.4 "methyl acrylate" cap
arrow 4.6 0.3 6.2 0.3
text 5.4 0.7 "heat" num
origin 7.6 0
ring n 0 0 6 90
bond n5=n6
at n7 0.38 0
bond n1>n7
bond n4>n7
from ns n2 30 "CO2Me"
bond n2:ns
color ns
origin 0 0
text 7.8 -1.6 "endo (major)" cap
text 9.8 0 "+" bold
origin 11.2 0
ring x 0 0 6 90
bond x5=x6
at x7 0.38 0
bond x1>x7
bond x4>x7
from xs x2 30 "CO2Me"
bond x2>xs
color xs
origin 0 0
text 11.4 -1.6 "exo (minor)" cap
```

```quiz
- q: Which compound can’t act as the diene in a Diels–Alder reaction?
  choices:
    - text: cyclopentadiene
      why: Its two C=C are locked s-cis in the ring, which makes it an excellent diene.
    - text: buta-1,3-diene
      why: It can rotate around its middle single bond into the s-cis shape, so it reacts.
    - text: penta-1,4-diene
      ok: true
      why: Right. Its C=C bonds aren’t conjugated (two single bonds between them), so it can’t be a Diels–Alder diene.
  steps:
    - "The diene must be **conjugated** and able to reach **s-cis**."
    - "Cyclopentadiene: locked s-cis. Butadiene: rotates to s-cis."
    - "**Penta-1,4-diene** is isolated, not conjugated."
- q: Buta-1,3-diene reacts with dimethyl maleate (a cis alkene with two CO_{2}CH_{3} groups). What is true of the product?
  choices:
    - text: The two CO_{2}CH_{3} groups are trans on the ring.
      why: Trans comes from a trans dienophile (dimethyl fumarate). The dienophile’s geometry is kept.
    - text: The two CO_{2}CH_{3} groups are cis on the ring.
      ok: true
      why: Right. The reaction is concerted, so the cis dienophile gives a cis-substituted cyclohexene.
    - text: It is a 50:50 mix of cis and trans.
      why: A concerted reaction doesn’t let the groups rotate, so only one diastereomer forms.
  steps:
    - "Diels–Alder is concerted: the dienophile’s stereochemistry is **kept**."
    - "cis dienophile → **cis**-substituted cyclohexene."
```
