---
unit: ch9
order: 5
slug: hydration-and-ozonolysis-of-alkynes
title: Hydration and ozonolysis of alkynes
summary: Markovnikov hydration to ketones, hydroboration to aldehydes, keto–enol tautomerism, and ozonolysis to carboxylic acids.
status: draft
updated: 2026-12-08
---

## Adding water makes an enol, which becomes C=O

Adding H and OH across C≡C gives an **[[enol]]** (OH on a C=C carbon). Enols quickly rearrange to the C=O form.

- **[[Tautomers]]** are constitutional isomers that differ only in where a **double bond** and an **H** sit.
- The **keto–enol equilibrium** lies far on the **keto** (C=O) side.

## Mercury-catalyzed hydration (Markovnikov)

Reagents: H<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>O with Hg(OAc)<sub>2</sub> or HgSO<sub>4</sub>.

- **Markovnikov:** the OH (then the C=O) ends up on the **more substituted** carbon → a **ketone**.
- Unlike alkene hydration, alkynes **need** the mercury catalyst.

**Watch the enol become the ketone.** Hydrating propyne gives prop-1-en-2-ol, and acid turns it into acetone:

```widget
mechanism keto-enol
```

## Hydroboration–oxidation (anti-Markovnikov)

Reagents: 1. BH<sub>3</sub>·THF (or a bulky borane) &nbsp;2. NaOH, H<sub>2</sub>O<sub>2</sub>.

- **Anti-Markovnikov:** OH on the **less substituted** carbon. A terminal alkyne gives an **aldehyde**.
- Same mechanism as for alkenes.
- **Bulky boranes** such as **9-BBN** and **disiamylborane** are common here. They add only once and stay on the end carbon.

```mol
alt: Top: propyne with sulfuric acid, water and mercury sulfate gives the enol prop-1-en-2-ol, which tautomerizes to acetone, a ketone. Bottom: propyne with 9-BBN then basic hydrogen peroxide gives the enol prop-1-en-1-ol, which tautomerizes to propanal, an aldehyde.
caption: Same alkyne, two different carbonyls. The enol in the middle tautomerizes to the C=O compound.
origin 0 0
at v1 0 0
from v2 v1 0
from v3 v2 0
bond v2#v3
origin 0 0
arrow 2.6 0 5.4 0
text 4.0 0.4 "H_{2}SO_{4}, H_{2}O" num
text 4.0 -0.45 "HgSO_{4}" num
origin 6.6 0
at h2 0 0
from h1 h2 150
from h3 h2 30
bond h2=h3
from ho h2 270 0.9 "OH"
origin 0 0
text 6.6 -1.6 "enol" cap
arrow 8.2 0 9.8 0 eq
origin 11.0 -0.3
at k2 0 0
from k1 k2 210
from k3 k2 330
from ko k2 90 "O"
bond k2=ko
origin 0 0
text 11.0 -1.6 "ketone (Markovnikov)" cap
origin 0 -3.4
at q1 0 0
from q2 q1 0
from q3 q2 0
bond q2#q3
origin 0 0
arrow 2.6 -3.4 5.4 -3.4
text 4.0 -3.0 "1. 9-BBN" num
text 4.0 -3.85 "2. H_{2}O_{2}, NaOH" num
origin 6.0 -3.7
at g1 0 0
from g2 g1 30
from g3 g2 330
bond g2=g3
from go g3 30 "OH"
origin 0 0
text 7.0 -5.0 "enol" cap
arrow 9.4 -3.4 11.0 -3.4 eq
origin 11.6 -3.7
at l1 0 0
from l2 l1 30
from l3 l2 330
from lo l3 30 "O"
bond l3=lo
origin 0 0
text 12.6 -5.0 "aldehyde (anti-Markovnikov)" cap
```

## Ozonolysis of alkynes

Reagents: 1. O<sub>3</sub> &nbsp;2. H<sub>2</sub>O.

- **Oxidative cleavage:** the C≡C is cut in two. Each alkyne carbon becomes a **carboxylic acid** (COOH).
- A **terminal** alkyne's end carbon leaves as **CO<sub>2</sub>**.
- The mechanism is like alkene ozonolysis.

```mol
alt: Pent-2-yne with ozone then water is cut at the triple bond into acetic acid and propanoic acid.
caption: An internal alkyne gives two carboxylic acids.
origin 0 0
at s1 0 0
from s2 s1 0
from s3 s2 0
bond s2#s3
from s4 s3 0
from s5 s4 30
origin 0 0
arrow 4.4 0 6.4 0
text 5.4 0.4 "1. O_{3}" num
text 5.4 -0.45 "2. H_{2}O" num
origin 7.4 -0.2
at a2 0 0
from a1 a2 210
from ao a2 90 "O"
bond a2=ao
from ah a2 330 "OH"
origin 0 0
text 9.0 0 "+" bold
origin 9.8 -0.4
at b1 0 0
from b2 b1 30
from b3 b2 330
from bo b3 270 0.9 "O"
bond b3=bo
from bh b3 30 "OH"
origin 0 0
text 9.0 -1.8 "two carboxylic acids" cap
```
