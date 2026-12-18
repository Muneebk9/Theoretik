---
unit: ch8
order: 1
slug: alkenes-structure-and-naming
title: "Alkenes: stability and naming"
summary: Alkene formulas, which alkenes are most stable, E/Z, and naming alkenes and cycloalkenes.
status: draft
updated: 2026-12-08
---

## Structure and formulas

- An alkene has a C=C: one σ bond plus one π bond. Both carbons are sp<sup>2</sup>.

<div class="formula">Acyclic alkene: C<sub>n</sub>H<sub>2n</sub> &nbsp;&nbsp;·&nbsp;&nbsp; Cyclic alkene: C<sub>n</sub>H<sub>2n−2</sub></div>

## Stability

**More alkyl groups on the C=C → more stable** (hyperconjugation). For the same number of groups, **trans beats cis**, because the cis groups bump into each other.

```mol
alt: Seven alkenes in order of increasing stability: ethylene, a monosubstituted alkene, a 1,1-disubstituted alkene, a cis disubstituted alkene, a trans disubstituted alkene, a trisubstituted alkene and a tetrasubstituted alkene.
caption: From least to most stable. R = any carbon group.
at k0a 0.0 0
from k0b k0a 0 1.0
bond k0a=k0b
text 0.5 -1.3 "ethylene" cap
at k1a 3.7 0
from k1b k1a 0 1.0
bond k1a=k1b
from k10 k1a 120 0.8 "R"
text 4.2 -1.3 "monosubstituted" cap
at k2a 7.4 0
from k2b k2a 0 1.0
bond k2a=k2b
from k20 k2a 120 0.8 "R"
from k21 k2a 240 0.8 "R"
text 7.9 -1.3 "1,1-disubstituted" cap
at k3a 11.100000000000001 0
from k3b k3a 0 1.0
bond k3a=k3b
from k30 k3a 120 0.8 "R"
from k32 k3b 60 0.8 "R"
text 11.600000000000001 -1.3 "cis (Z)" cap
at j0a 1.8 -3.0
from j0b j0a 0 1.0
bond j0a=j0b
from j00 j0a 120 0.8 "R"
from j03 j0b 300 0.8 "R"
text 2.3 -4.3 "trans (E)" cap
at j1a 5.5 -3.0
from j1b j1a 0 1.0
bond j1a=j1b
from j10 j1a 120 0.8 "R"
from j11 j1a 240 0.8 "R"
from j12 j1b 60 0.8 "R"
text 6.0 -4.3 "trisubstituted" cap
at j2a 9.200000000000001 -3.0
from j2b j2a 0 1.0
bond j2a=j2b
from j20 j2a 120 0.8 "R"
from j21 j2a 240 0.8 "R"
from j22 j2b 60 0.8 "R"
from j23 j2b 300 0.8 "R"
text 9.700000000000001 -4.3 "tetrasubstituted" cap
arrow 0 -4.9 11.6 -4.9
text 5.8 -5.35 "more stable →" cap
```

## E and Z (recap)

Rank the two groups on **each** alkene carbon with the CIP rules (Ch 5):

- Higher-priority groups on the **same side** → **[[Z|z-alkene]]**.
- On **opposite sides** → **[[E|e-alkene]]**.

Two ring rules:

- A ring with **fewer than 7 carbons** can't hold a trans (*E*) double bond.
- **[[Bredt's rule|bredts-rule]]:** in a bicyclic compound, a bridgehead carbon can't have a double bond unless one ring has at least 8 carbons.

## Naming alkenes

<div class="formula">substituents + parent + <b>-ene</b></div>

1. **Parent:** the longest chain that contains **both** carbons of the C=C. If there's a tie, take the more substituted chain.
2. **Number** so the C=C gets the **lowest number**. The double bond beats substituents for low numbers.
3. List substituents **alphabetically** with their numbers (same as alkanes).
4. Put the number of the C=C's first carbon before **-ene** (pent-2-ene, or the older form 2-pentene).
5. Add **E/Z** (and R/S) at the front when needed.

**Cycloalkenes:** the C=C is **always C1 and C2**. Number through the double bond, in the direction that gives substituents the lowest numbers. The "1" in "-1-ene" is usually left out.

```mol
alt: Three examples. (E)-3-Ethyl-4-methylpent-2-ene: a five-carbon chain with a double bond between carbons 2 and 3, an ethyl on carbon 3 and a methyl on carbon 4. 1,3-Dimethylcyclohexene: methyls on ring carbon 1, which is part of the double bond, and on carbon 3. 4-Methylcyclohexene: a methyl two carbons away from the double bond.
caption: Chain numbered from the end nearer the C=C. In the rings, C1 and C2 are the alkene carbons.
at c1 0 0
from c2 c1 30
from c3 c2 330
bond c2=c3
from c4 c3 30
from c5 c4 330
from m4 c4 90 0.8
from e1 c3 270 0.8
from e2 e1 330 0.8
text 0 -0.45 "1" num
text 0.87 0.95 "2" num
text 2.1 -0.15 "3" num
text 2.6 -0.05 "4" num
text 1.3 -2.6 "(E)-3-ethyl-4-methylpent-2-ene" cap
origin 6.5 0
ring r 0 0 6 90
bond r1=r2
from rs0 r1 90 0.85
from rs1 r3 330 0.85
origin 0 0
text 6.15 1.25 "1" num
text 7.65 0.6 "2" num
text 7.05 -0.3 "3" num
text 6.8 -2.1 "1,3-dimethylcyclohexene" cap
origin 11.4 0
ring q 0 0 6 90
bond q1=q2
from qs0 q4 270 0.85
origin 0 0
text 11.4 -2.1 "4-methylcyclohexene" cap
```

**Practice:** six alkenes to name, with answers, in [Naming practice](/learn/oc1/ch8/naming-practice/).

```quiz
- q: All four alkenes are C_{6}H_{12}. Which one is the most stable?
  choices:
    - text: hex-1-ene
      why: Only one alkyl group sits on the C=C (monosubstituted). That makes it the least stable of the four.
    - text: (*Z*)-hex-3-ene
      why: It is disubstituted, but the two cis ethyl groups crowd each other. Cis is less stable than trans.
    - text: (*E*)-hex-3-ene
      why: Trans is the better disubstituted alkene, but another choice has more alkyl groups on its C=C.
    - text: 2,3-dimethylbut-2-ene
      ok: true
      why: Right. All four positions on the C=C carry a methyl (tetrasubstituted), and more alkyl groups means more stable.
  steps:
    - "Count the carbon groups on the two C=C carbons: hex-1-ene 1, both hex-3-enes 2, 2,3-dimethylbut-2-ene 4."
    - More alkyl groups on the C=C → more stable (hyperconjugation). Trans vs cis only breaks a tie.
    - "Most stable: **2,3-dimethylbut-2-ene**."
- q: Name this alkene.
  mol: |
    alt: A bond-line alkene. A CH2 double-bonded to a carbon that also carries an ethyl group and a three-carbon propyl chain.
    at a 0 0
    from b a 30
    bond a=b
    from c b 330
    from d c 30
    from e d 330
    from f b 90
    from g f 30
  choices:
    - text: 2-propylbut-1-ene
      why: The chain through the ethyl has 4 carbons, but the chain through the propyl has 5. Pick the longest chain that holds the C=C.
    - text: 2-ethylpent-1-ene
      ok: true
      why: Right. The longest chain with both C=C carbons has 5 carbons, numbered from the CH_{2}= end so the C=C starts at C1. The ethyl sits on C2.
    - text: 4-ethylpent-4-ene
      why: The chain is right, but it is numbered from the wrong end. The C=C must get the lowest number.
  steps:
    - "Find the longest chain that contains **both** C=C carbons: CH_{2}=C–CH_{2}CH_{2}CH_{3}, 5 carbons → pent-ene."
    - Number from the end nearer the C=C, so the double bond starts at C1 → pent-1-ene.
    - "The leftover two-carbon branch is an ethyl on C2: **2-ethylpent-1-ene**."
```
