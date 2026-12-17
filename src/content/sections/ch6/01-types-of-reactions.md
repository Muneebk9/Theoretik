---
unit: ch6
order: 1
slug: types-of-reactions
title: Substitution, elimination and addition
summary: The three big reaction types, the one-step and two-step mechanisms for each, their rate equations and energy diagrams.
status: draft
updated: 2026-12-08
---

## Three kinds of reactions

| Type | What happens | Mechanisms |
|---|---|---|
| [[Substitution\|substitution-reaction]] | one atom or group is swapped for another | S<sub>N</sub>1, S<sub>N</sub>2 |
| [[Elimination\|elimination-reaction]] | atoms are removed and a π bond forms | E1, E2 |
| [[Addition\|addition-reaction]] | atoms are added and a π bond becomes two σ bonds | (more in Ch 8) |

**Vocabulary for substitutions**

- The group that leaves with the bonding electrons is the **[[leaving group]]** (LG), e.g. Br⁻.
- The electron-rich species that comes in is the [[nucleophile]] (Nu).
- The carbon holding the leaving group (R<sub>3</sub>C–LG) is the [[electrophile]].

## Substitution: S<sub>N</sub>1 vs S<sub>N</sub>2

**[[S_{N}1|sn1]]: two steps, through a [[carbocation]].**

1. The leaving group leaves on its own → a carbocation **[[intermediate]]**. This is the slow step.
2. The nucleophile attacks the carbocation. Fast.

```mol
alt: SN1 of tert-butyl bromide. Step 1, slow: the C–Br bond breaks and the electrons go to bromine, giving the tert-butyl carbocation and bromide. Step 2, fast: hydroxide's lone pair attacks the carbocation, giving tert-butanol.
caption: S<sub>N</sub>1: the leaving group goes first, then the nucleophile adds to the carbocation.
at c 0 0
from m1 c 90
from m2 c 180
from m3 c 270
from br c 0 1.3 "Br"
lp br 0 90 270
curve @c-br @br/270 -0.9
arrow 2.4 0 3.8 0
text 3.1 0.4 "step 1, slow" num
origin 5.0 0
at k 0 0
from k1 k 90
from k2 k 210
from k3 k 330
charge k + 30
text 1.3 0 "+" bold
at b 2.3 0 "Br"
lp b 0 90 180 270
charge b - 45
origin 0 -3.2
at o -0.9 0 "HO"
lp o 0 90 270
charge o - 125
origin 1.6 -3.2
at j 0 0
from j1 j 90
from j2 j 210
from j3 j 330
charge j + 270
origin 0 0
curve @o/0 @j 0.6
arrow 3.0 -3.2 4.4 -3.2
text 3.7 -2.8 "step 2, fast" num
origin 6.0 -3.2
at p 0 0
from p1 p 90
from p2 p 180
from p3 p 270
from po p 0 "OH"
```

<div class="formula">S<sub>N</sub>1 rate = k[electrophile] &nbsp;&nbsp;(first order)</div>

- Only the electrophile is in the slow step, so only its concentration matters.
- The more stable the carbocation, the faster the S<sub>N</sub>1.

**[[S_{N}2|sn2]]: one step.** The nucleophile attacks as the leaving group leaves.

```mol
alt: SN2 of bromoethane. Hydroxide's lone pair attacks the carbon from the side opposite bromine, while the C–Br bond electrons move onto bromine. Products: ethanol and bromide.
caption: S<sub>N</sub>2: bond forming and bond breaking happen at the same time, with two arrows in a single step.
at o 0 0 "HO"
lp o 0 90 270
charge o - 125
origin 1.8 0
at c 0 0
from m c 120
from br c 0 1.3 "Br"
lp br 0 90 270
origin 0 0
curve @o/0 @c -0.5
curve @c-br @br/270 -0.9
arrow 4.6 0 6.0 0
text 5.3 0.4 "one step" num
origin 7.7 0
at d 0 0
from dm d 60
from dh d 180 "HO"
text 1.2 0 "+" bold
at b 2.2 0 "Br"
lp b 0 90 180 270
charge b - 45
```

<div class="formula">S<sub>N</sub>2 rate = k[electrophile][nucleophile] &nbsp;&nbsp;(second order)</div>

## Elimination: E1 vs E2

**[[E1|e1]]: two steps, through a carbocation.** Same first step as S<sub>N</sub>1; then a base removes an H next to the C⁺ and a π bond forms.

```mol
alt: E1 of 2-bromo-2-methylbutane. Step 1, slow: bromide leaves, giving a tertiary carbocation. Step 2, fast: hydroxide removes a hydrogen from the carbon next to the positive carbon, and the C–H bond electrons form the C=C double bond of 2-methylbut-2-ene.
caption: E1: carbocation first, then loss of a neighboring H⁺ makes the C=C.
at b 0 0
from a b 210
from me b 90
from c b 330
from d c 30
from br b 270 1.3 "Br"
lp br 0 180 270
curve @b-br @br/0 0.9
arrow 2.6 0 4.0 0
text 3.3 0.4 "step 1, slow" num
origin 5.2 0
at k 0 0
from ka k 210
from km k 90
from kc k 330
from kd kc 30
charge k + 150
text 2.4 0 "+" bold
at q 3.4 0 "Br"
lp q 0 90 180 270
charge q - 45
origin 0 -3.4
at b2 0 0
from a2 b2 210
from me2 b2 90
from c2 b2 330
from d2 c2 30
from h c2 270 0.8 "H"
charge b2 + 150
at o 2.2 -1.7 "OH"
lp o 180 90 270
charge o - 45
origin 0 0
curve @o/180 @h -0.5
curve @c2-h @b2-c2 -0.7
arrow 2.8 -3.4 4.2 -3.4
text 3.5 -3.0 "step 2, fast" num
origin 5.4 -3.4
at p 0 0
from pa p 210
from pm p 90
from pc p 330
bond p=pc
from pd pc 30
text 2.7 0 "+ H_{2}O" bold
```

<div class="formula">E1 rate = k[electrophile]</div>

The slow step is making the carbocation, just like S<sub>N</sub>1.

**[[E2|e2]]: one step.** The base pulls off the H, the C=C forms and the leaving group leaves, all at once.

```mol
alt: E2 of 2-bromopropane. Three arrows at once: hydroxide takes a hydrogen, that C–H bond's electrons become the new pi bond, and the C–Br bond electrons leave with bromide. Products: propene, water and bromide.
caption: E2: three arrows in one step. The H and the leaving group are on neighboring carbons.
at c1 0 0
from m c1 210
from c2 c1 30
from h c2 90 0.8 "H"
from br c1 270 1.3 "Br"
lp br 0 180 270
at o -1.0 1.75 "HO"
lp o 0 90 270
charge o - 135
curve @o/0 @h -0.5
curve @c2-h @c1-c2 0.6
curve @c1-br @br/0 0.9
arrow 2.6 0 4.0 0
text 3.3 0.4 "one step" num
origin 5.2 0
at q 0 0
from q1 q 210
from q2 q 30
bond q=q2
text 2.3 0 "+ H_{2}O +" bold
at b 3.9 0 "Br"
lp b 0 90 180 270
charge b - 45
```

<div class="formula">E2 rate = k[electrophile][base]</div>

## Energy diagrams

```mol
alt: Two energy diagrams. Left, for SN1 and E1: two humps, TS1 and TS2, with a dip between them for the intermediate I. TS1 is the higher hump, and Ea is measured from the starting material up to it. Right, for SN2 and E2: a single hump, one transition state, no intermediate.
caption: Two-step reactions (S<sub>N</sub>1, E1) have two humps and an intermediate in the dip. One-step reactions (S<sub>N</sub>2, E2) have one hump.
arrow 0.00 0.00 0.00 3.00
arrow 0.00 0.00 4.20 0.00
text 0.05 3.30 "energy" cap start
text 2.10 -0.40 "reaction coordinate" cap
at q1_0 0.300 1.090
at q1_1 0.411 1.090
at q1_2 0.522 1.090
at q1_3 0.633 1.090
at q1_4 0.744 1.090
at q1_5 0.841 1.145
at q1_6 0.938 1.301
at q1_7 1.035 1.534
at q1_8 1.133 1.810
at q1_9 1.230 2.086
at q1_10 1.327 2.319
at q1_11 1.424 2.475
at q1_12 1.521 2.530
at q1_13 1.626 2.474
at q1_14 1.731 2.320
at q1_15 1.836 2.110
at q1_16 1.940 1.900
at q1_17 2.045 1.746
at q1_18 2.150 1.690
at q1_19 2.249 1.722
at q1_20 2.347 1.810
at q1_21 2.446 1.930
at q1_22 2.545 2.050
at q1_23 2.643 2.138
at q1_24 2.742 2.170
at q1_25 2.848 2.087
at q1_26 2.953 1.854
at q1_27 3.059 1.517
at q1_28 3.165 1.143
at q1_29 3.271 0.806
at q1_30 3.376 0.573
at q1_31 3.482 0.490
at q1_32 3.586 0.490
at q1_33 3.689 0.490
at q1_34 3.793 0.490
at q1_35 3.896 0.490
at q1_36 4.000 0.490
bond q1_0~q1_1
bond q1_1~q1_2
bond q1_2~q1_3
bond q1_3~q1_4
bond q1_4~q1_5
bond q1_5~q1_6
bond q1_6~q1_7
bond q1_7~q1_8
bond q1_8~q1_9
bond q1_9~q1_10
bond q1_10~q1_11
bond q1_11~q1_12
bond q1_12~q1_13
bond q1_13~q1_14
bond q1_14~q1_15
bond q1_15~q1_16
bond q1_16~q1_17
bond q1_17~q1_18
bond q1_18~q1_19
bond q1_19~q1_20
bond q1_20~q1_21
bond q1_21~q1_22
bond q1_22~q1_23
bond q1_23~q1_24
bond q1_24~q1_25
bond q1_25~q1_26
bond q1_26~q1_27
bond q1_27~q1_28
bond q1_28~q1_29
bond q1_29~q1_30
bond q1_30~q1_31
bond q1_31~q1_32
bond q1_32~q1_33
bond q1_33~q1_34
bond q1_34~q1_35
bond q1_35~q1_36
arrow 1.447 1.090 1.447 2.482 both
line 0.300 1.090 1.521 1.090 dash
text 0.522 1.378 "SM" num
text 1.521 2.842 "TS1 ‡" num
text 2.742 2.482 "TS2 ‡" num
text 2.150 1.378 "I" num
text 3.778 0.778 "P" num
text 1.040 1.834 "E_{a}" num
text 2.1 -0.95 "S_{N}1 / E1: two steps" cap
arrow 6.20 0.00 6.20 3.00
arrow 6.20 0.00 10.40 0.00
text 6.25 3.30 "energy" cap start
text 8.30 -0.40 "reaction coordinate" cap
at q2_0 6.500 1.090
at q2_1 6.611 1.090
at q2_2 6.722 1.090
at q2_3 6.833 1.090
at q2_4 6.944 1.090
at q2_5 7.038 1.111
at q2_6 7.132 1.172
at q2_7 7.226 1.271
at q2_8 7.320 1.401
at q2_9 7.414 1.555
at q2_10 7.508 1.723
at q2_11 7.601 1.897
at q2_12 7.695 2.065
at q2_13 7.789 2.219
at q2_14 7.883 2.349
at q2_15 7.977 2.448
at q2_16 8.071 2.509
at q2_17 8.165 2.530
at q2_18 8.260 2.510
at q2_19 8.355 2.452
at q2_20 8.449 2.358
at q2_21 8.544 2.231
at q2_22 8.639 2.077
at q2_23 8.734 1.900
at q2_24 8.829 1.709
at q2_25 8.924 1.510
at q2_26 9.018 1.311
at q2_27 9.113 1.120
at q2_28 9.208 0.943
at q2_29 9.303 0.789
at q2_30 9.398 0.662
at q2_31 9.492 0.568
at q2_32 9.587 0.510
at q2_33 9.682 0.490
at q2_34 9.786 0.490
at q2_35 9.889 0.490
at q2_36 9.993 0.490
at q2_37 10.096 0.490
at q2_38 10.200 0.490
bond q2_0~q2_1
bond q2_1~q2_2
bond q2_2~q2_3
bond q2_3~q2_4
bond q2_4~q2_5
bond q2_5~q2_6
bond q2_6~q2_7
bond q2_7~q2_8
bond q2_8~q2_9
bond q2_9~q2_10
bond q2_10~q2_11
bond q2_11~q2_12
bond q2_12~q2_13
bond q2_13~q2_14
bond q2_14~q2_15
bond q2_15~q2_16
bond q2_16~q2_17
bond q2_17~q2_18
bond q2_18~q2_19
bond q2_19~q2_20
bond q2_20~q2_21
bond q2_21~q2_22
bond q2_22~q2_23
bond q2_23~q2_24
bond q2_24~q2_25
bond q2_25~q2_26
bond q2_26~q2_27
bond q2_27~q2_28
bond q2_28~q2_29
bond q2_29~q2_30
bond q2_30~q2_31
bond q2_31~q2_32
bond q2_32~q2_33
bond q2_33~q2_34
bond q2_34~q2_35
bond q2_35~q2_36
bond q2_36~q2_37
bond q2_37~q2_38
arrow 8.091 1.090 8.091 2.482 both
line 6.500 1.090 8.165 1.090 dash
text 6.722 1.378 "SM" num
text 8.165 2.842 "TS ‡" num
text 9.978 0.778 "P" num
text 7.684 1.834 "E_{a}" num
text 8.3 -0.95 "S_{N}2 / E2: one step" cap
```

- **[[Transition state]] (‡):** the top of a hump. It is the moment bonds are half-made and half-broken. It can't be isolated.
- **[[Intermediate]] (I):** a real species sitting in a dip between humps (like a carbocation). It lives briefly.
- **[[Activation energy]] (E<sub>a</sub>):** the height from the starting material (SM) up to the transition state. A bigger E<sub>a</sub> means a slower reaction.
- **[[Rate-determining step]] (RDS):** the step with the **highest transition state**. It sets the speed of the whole reaction, and only the species in it appear in the rate equation. For S<sub>N</sub>1 and E1 it is step 1, making the carbocation.

## Addition (preview)

In an addition, a π bond acts as the nucleophile. With HBr, the π electrons grab H⁺; Br⁻ then adds to the carbocation.

```mol
alt: Addition of HBr to propene. Step 1: the pi bond attacks the hydrogen of HBr while the H–Br bond electrons move to bromine. The hydrogen adds to the end carbon, giving a secondary carbocation and bromide. Step 2: bromide attacks the carbocation, giving 2-bromopropane.
caption: HBr + propene: H adds to the end carbon so the more stable carbocation forms, then Br⁻ adds to it.
at b 0 0
from a b 210
from c b 330
bond b=c
at h 2.0 -0.5 "H"
from x h 0 1.3 "Br"
lp x 0 90 270
curve @b-c @h -0.6
curve @h-x @x/270 -0.9
arrow 4.4 -0.3 5.8 -0.3
origin 7.0 0
at k 0 0
from ka k 210
from kc k 330
charge k + 90
text 1.6 -0.3 "+" bold
at q 2.6 -0.3 "Br"
lp q 0 90 180 270
charge q - 45
origin 0 -3.0
at y 0 0 "Br"
lp y 0 90 180 270
charge y - 45
origin 2.0 -3.0
at k2 0 0
from ka2 k2 210
from kc2 k2 330
charge k2 + 270
origin 0 0
curve @y/0 @k2 0.6
arrow 3.6 -3.2 5.0 -3.2
origin 6.4 -3.2
at p 0 0
from pa p 210
from pc p 330
from pb p 90 "Br"
```

- The **more stable carbocation** is the one that forms.
- Step 1 involves two species (alkene and HBr) and is the slow step, so: rate = k[alkene][HBr].
- Two steps with an intermediate, so the energy diagram has **two humps**.

```quiz
- q: In an S_{N}1 reaction, you double the concentration of the nucleophile. What happens to the rate?
  choices:
    - text: It doubles
      why: That’s S_{N}2, where the nucleophile is in the slow step. In S_{N}1 it only reacts after the slow step.
    - text: It stays the same
      ok: true
      why: Right. S_{N}1 rate = k[electrophile]. The nucleophile isn’t in the slow step, so it doesn’t appear in the rate law.
    - text: It quadruples
      why: Doubling one concentration can at most double the rate. And in S_{N}1 the nucleophile isn’t in the rate law at all.
  steps:
    - "S_{N}1 step 1 (slow): the leaving group leaves → carbocation. Only the electrophile is involved."
    - "Step 2 (fast): the nucleophile attacks."
    - "Only species in the slow step appear in the rate law: rate = k[electrophile]. More nucleophile → **no change**."
- q: In a reaction with two steps, which step is the rate-determining step?
  choices:
    - text: Always the first step
      why: It often is (as in S_{N}1 and E1), but the rule is about the highest transition state, wherever it falls.
    - text: The step with the highest transition state
      ok: true
      why: Right. The highest hump on the energy diagram is the hardest to get over, so it sets the overall speed.
    - text: The step that releases the most energy
      why: How much energy a step releases (ΔH) doesn’t set its speed. Speed depends on the barrier, the transition state.
    - text: The last step
      why: The last step is often fast, like a nucleophile capturing a carbocation. Look for the highest hump instead.
  steps:
    - "Each step has its own transition state (a hump) on the energy diagram."
    - "The reaction can’t go faster than its hardest step to get over."
    - "So the **rate-determining step** is the one with the **highest transition state**."
```
