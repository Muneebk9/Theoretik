---
unit: ch11
order: 3
slug: worked-syntheses
title: Worked syntheses
summary: Five multistep synthesis problems with tap-to-check answers, covering moving a functional group, adding two groups across a ring, building a chain, setting alkene geometry and spotting a ring in a ring-opened target.
status: draft
updated: 2026-12-11
---

Plan each synthesis before you tap. Work **backwards** from the target ([Retrosynthetic analysis](/learn/oc1/ch11/retrosynthetic-analysis/)), and use the [one-step toolbox](/learn/oc1/ch11/one-step-toolbox/) for each step. More than one route can be right.

### 1. Move the OH to the less substituted carbon

Make **2-methylpropan-1-ol** from **2-methylpropane**.

```mol
alt: 2-Methylpropane, a central carbon with three methyls, then an arrow with a question mark to 2-methylpropan-1-ol, a three-carbon chain with a methyl on carbon 2 and OH on carbon 1.
at a 0 0
from a1 a 90
from a2 a 210
from a3 a 330
text 0 -1.3 "2-methylpropane" cap
arrow 1.6 0 3.8 0
text 2.7 0.4 "?" bold
at t1 4.5 0
from t2 t1 30
from t3 t2 330
from to t3 30 "OH"
from tm t2 90
color to blue
text 5.8 -1.3 "2-methylpropan-1-ol" cap
```

<details class="reveal">
<summary>Show the answer</summary>

**1. Br<sub>2</sub>, hν → 2. a strong base (e.g. NaOEt or *t*-BuOK), heat → 3. BH<sub>3</sub>, then H<sub>2</sub>O<sub>2</sub>, NaOH.**

An alkane has no functional group, so the first step must be radical halogenation. Br<sub>2</sub> puts Br on the **3°** carbon (2-bromo-2-methylpropane). But the target's OH is on a **1°** carbon. E2 turns the bromide into 2-methylpropene, and hydroboration–oxidation adds the OH **anti-Markovnikov**, to the CH<sub>2</sub> end.

**Pattern:** to move a group to the less substituted carbon, **eliminate**, then add **anti-Markovnikov**.

</details>

### 2. Two bromines, trans

Make ***trans*-1,2-dibromocyclohexane** from **cyclohexane**.

```mol
alt: Cyclohexane, then an arrow with a question mark to trans-1,2-dibromocyclohexane, with one bromine on a wedge and the neighboring bromine on a dash.
ring r 0 0 6 90
text 0 -1.6 "cyclohexane" cap
arrow 1.6 0 3.8 0
text 2.7 0.4 "?" bold
ring s 5.4 0 6 90
from b1 s1 90 "Br"
bond s1>b1
from b2 s2 30 "Br"
bond s2:b2
color b1 b2 blue
text 5.4 -1.6 "trans-1,2-dibromocyclohexane" cap
```

<details class="reveal">
<summary>Show the answer</summary>

**1. Br<sub>2</sub>, hν → 2. a strong base (e.g. NaOEt), heat → 3. Br<sub>2</sub>, CH<sub>2</sub>Cl<sub>2</sub>.**

Two neighboring Br's means a **vicinal dihalide**, which comes from adding Br<sub>2</sub> to an alkene. Br<sub>2</sub> adds **anti** through the bromonium ion, so the two Br's end up **trans** (racemic). Cyclohexene comes from bromocyclohexane by E2, and bromocyclohexane comes from cyclohexane by radical bromination.

</details>

### 3. Swap a 1° bromide for a 2° bromide

Make **2-bromopropane** from **1-bromopropane**.

```mol
alt: 1-Bromopropane, a three-carbon chain with Br on the end carbon, then an arrow with a question mark to 2-bromopropane, with Br on the middle carbon.
at p1 0 0
from p2 p1 30
from p3 p2 330
from pb p3 30 "Br"
color pb red
text 1.3 -1.0 "1-bromopropane" cap
arrow 3.4 0 5.6 0
text 4.5 0.4 "?" bold
at q1 6.3 0
from q2 q1 30
from q3 q2 330
from qb q2 90 "Br"
color qb blue
text 7.2 -1.0 "2-bromopropane" cap
```

<details class="reveal">
<summary>Show the answer</summary>

**1. *t*-BuOK (or another strong base), heat → 2. HBr.**

E2 gives **propene**. HBr then adds **Markovnikov**: H goes to the CH<sub>2</sub> end and Br to the middle carbon.

Going the other way (2-bromopropane → 1-bromopropane), make the same propene, then add **HBr, ROOR** (anti-Markovnikov).

</details>

### 4. Build the chain, then set the geometry

Make **(*Z*)-hex-3-ene** from **acetylene**, using any reagents with 2 carbons or fewer.

```mol
alt: Acetylene, H–C≡C–H, then an arrow with a question mark to (Z)-hex-3-ene, with both ethyl groups on the same side of the double bond.
at h1 0 0 "H"
from c1 h1 0
from c2 c1 0
bond c1#c2
from h2 c2 0 "H"
text 1.5 -1.0 "acetylene" cap
arrow 3.6 0 5.8 0
text 4.7 0.4 "?" bold
at d3 7.0 -0.3
at d4 8.0 -0.3
bond d3=d4
from d2 d3 120
from d1 d2 180
from d5 d4 60
from d6 d5 0
color d1 d2 d5 d6 blue
text 7.5 -1.3 "(Z)-hex-3-ene" cap
```

<details class="reveal">
<summary>Show the answer</summary>

**1. NaNH<sub>2</sub> → 2. CH<sub>3</sub>CH<sub>2</sub>Br → 3. NaNH<sub>2</sub> → 4. CH<sub>3</sub>CH<sub>2</sub>Br → 5. H<sub>2</sub>, Lindlar's catalyst.**

Six carbons from a two-carbon start means new C–C bonds: **acetylide alkylation**, once on each end, gives hex-3-yne. Lindlar's catalyst adds H<sub>2</sub> **syn** and stops at the alkene → ***cis*** (*Z*). For (*E*)-hex-3-ene, use **Na, NH<sub>3</sub>(l)** as the last step instead.

</details>

### 5. Find the ring hiding in the target

Make **6-oxoheptanal** in **one step** from a ring compound. Which ring compound, and which reagents?

```mol
alt: 6-Oxoheptanal: a seven-carbon zigzag chain with a ketone C=O on the second carbon from the left and an aldehyde C=O at the right end.
at k1 0 0
from k2 k1 30
from ko k2 90 "O"
bond k2=ko
from k3 k2 330
from k4 k3 30
from k5 k4 330
from k6 k5 30
from k7 k6 330
from ao k7 30 "O"
bond k7=ao
color ko ao red
text 2.6 -1.0 "6-oxoheptanal" cap
```

<details class="reveal">
<summary>Show the answer</summary>

**1-Methylcyclohexene, then 1. O<sub>3</sub>, 2. DMS.**

Two C=O groups in one molecule can come from **ozonolysis**: each C=O carbon was one end of a C=C. Join the two carbonyl carbons back together with a double bond and the chain closes into a **six-membered ring**, with the CH<sub>3</sub> on an alkene carbon. That's 1-methylcyclohexene. Use DMS (not H<sub>2</sub>O<sub>2</sub>) so the aldehyde isn't oxidized to an acid.

</details>
