---
unit: ch7
order: 2
slug: sn2-reactions
title: SN2 reactions
summary: One-step backside attack, inversion of configuration, and what speeds up or slows down an SN2.
status: draft
updated: 2026-12-08
---

## The mechanism

- **One step**, second order: rate = k[Nu][R–X].
- The nucleophile attacks the carbon **from the back**, opposite the leaving group (backside attack).
- Doubling either concentration doubles the rate.

**Watch it step by step.** Cyanide attacks (*R*)-2-bromobutane from the back:

```widget
mechanism sn2
```

## Inversion of configuration

Backside attack flips the carbon inside out, like an umbrella in the wind. This is **[[inversion of configuration]]**.

> **Color key** for reaction drawings: <span style="color:#b3261e">red</span> = leaving group, <span style="color:#1d5bb8">blue</span> = nucleophile and the bond it forms, <span style="color:#b04a00">orange</span> = the H a base removes, <span style="color:#1e7b45">green</span> = a group that moves, <span style="color:#6b509c">violet</span> = the new π bond.

```mol
alt: (R)-2-Bromobutane with Br on a wedge reacts with NaSH to give butane-2-thiol with SH on a dash, which is (S).
caption: The Br was on a wedge; the SH ends up on a dash. R becomes S.
at a1 0 0
from a2 a1 30
from a3 a2 330
from a4 a3 30
from br a2 90 "Br"
bond a2>br
color br red
tint red a2-br
text 1.3 -1.0 "(R)" cap
arrow 3.2 0.3 4.8 0.3
text 4.0 0.75 "NaSH" num blue
origin 5.4 0
at b1 0 0
from b2 b1 30
from b3 b2 330
from b4 b3 30
from s b2 90 "SH"
bond b2:s
color s blue
tint blue b2-s
text 1.3 -1.0 "(S)" cap
```

- The label usually flips too (R → S), **as long as** the nucleophile takes the same priority rank the leaving group had. That is true almost every time, but check.

## What makes S<sub>N</sub>2 faster

**1. A better leaving group.** (I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>; sulfonates are excellent.)

**2. Less crowded carbon.** More R groups on the C–X carbon block the backside. This is **[[steric hindrance]]**.

<div class="formula">CH<sub>3</sub>–X &gt; 1° &gt; 2° ⋙ 3° &nbsp;&nbsp;(fastest S<sub>N</sub>2 first)</div>

- Methyl and 1°: S<sub>N</sub>2 **only**, never S<sub>N</sub>1.
- 3°: **never** S<sub>N</sub>2.
- 2°: can go either way; the solvent and nucleophile decide.
- Halides on **sp<sup>2</sup> or sp** carbons (vinyl, aryl) do **neither** S<sub>N</sub>2 nor S<sub>N</sub>1.

**3. A [[polar aprotic solvent|polar-aprotic-solvent]].** Polar, but with **no O–H or N–H**. It doesn't hydrogen-bond to the nucleophile, so the nucleophile stays "naked" and reactive.

```mol
alt: Common polar aprotic solvents: tetrahydrofuran (THF, a five-membered ring with one oxygen), dimethylformamide (DMF), dimethyl sulfoxide (DMSO), diethyl ether and acetonitrile.
caption: Polar aprotic solvents: THF, DMF, DMSO, Et<sub>2</sub>O and CH<sub>3</sub>CN. CH<sub>2</sub>Cl<sub>2</sub> (DCM) is another.
at t1 0 0.85 "O"
at t2 0.81 0.26
at t3 0.5 -0.69
at t4 -0.5 -0.69
at t5 -0.81 0.26
bond t1-t2
bond t2-t3
bond t3-t4
bond t4-t5
bond t5-t1
text 0 -1.5 "THF" cap
origin 2.6 0
at c 0 0
from o c 90 "O"
bond c=o
from h c 210 "H"
from n c 330 "N"
from n1 n 30
from n2 n 270 0.8
text 0.4 -1.5 "DMF" cap
origin 5.4 0
at s 0 0 "S"
from so s 90 "O"
bond s=so
from s1 s 210
from s2 s 330
text 0 -1.5 "DMSO" cap
origin 0 -3.2
at e1 0 0
from e2 e1 30
from eo e2 330 "O"
from e3 eo 30
from e4 e3 330
text 1.7 -1.0 "Et_{2}O (diethyl ether)" cap
origin 4.6 -3.2
at a 0 0
from ab a 0
from an ab 0 "N"
bond ab#an
text 1.0 -1.0 "CH_{3}CN (acetonitrile)" cap
```

**4. A strong nucleophile.** Usually negatively charged.

| Strong nucleophiles (favor S<sub>N</sub>2) | Weak nucleophiles (favor S<sub>N</sub>1) |
|---|---|
| I<sup>−</sup>, Br<sup>−</sup>, Cl<sup>−</sup> | H<sub>2</sub>O |
| HO<sup>−</sup>, RO<sup>−</sup>, RCO<sub>2</sub><sup>−</sup> | ROH |
| HS<sup>−</sup>, RS<sup>−</sup>, and also RSH, H<sub>2</sub>S | F<sup>−</sup> |
| N<sub>3</sub><sup>−</sup>, NC<sup>−</sup>, H<sub>2</sub>N<sup>−</sup>, RHN<sup>−</sup>, R<sub>2</sub>N<sup>−</sup> | |

Charged nucleophiles come as salts with Li<sup>+</sup>, Na<sup>+</sup> or K<sup>+</sup> (e.g. NaCN, KOH).

```quiz
- q: Which alkyl bromide reacts fastest by S_{N}2?
  choices:
    - text: (CH_{3})_{3}CBr
      why: A 3° carbon is completely blocked from the back. It never does S_{N}2.
    - text: (CH_{3})_{2}CHBr
      why: A 2° carbon can do S_{N}2, but its two R groups slow the backside attack.
    - text: CH_{3}CH_{2}Br
      ok: true
      why: Right. A 1° carbon has only one R group, so the backside is the most open here.
    - text: bromobenzene, C_{6}H_{5}Br
      why: The Br is on an sp^{2} ring carbon. Halides on sp^{2} or sp carbons do neither S_{N}2 nor S_{N}1.
  steps:
    - "S_{N}2 needs backside attack, so steric hindrance at the C–Br carbon matters most."
    - "Order: CH_{3}–X > 1° > 2° ⋙ 3°. Aryl halides don’t react."
    - "The 1° bromide, **CH_{3}CH_{2}Br**, is fastest here."
- q: (*R*)-2-Bromobutane reacts with NaCN in DMSO. What is the product?
  choices:
    - text: (*R*)-2-methylbutanenitrile
      why: S_{N}2 attacks from the back and inverts the carbon. CN takes Br’s place as priority 1, so the label flips too.
    - text: (*S*)-2-methylbutanenitrile
      ok: true
      why: Right. Backside attack inverts the carbon, and CN has the same top rank Br had, so *R* becomes *S*.
    - text: A racemic mixture of 2-methylbutanenitrile
      why: Racemization happens through a flat carbocation (S_{N}1). Here a strong, charged nucleophile in a polar aprotic solvent on a 2° carbon gives S_{N}2.
  steps:
    - "2° bromide + strong charged nucleophile (CN^{−}) + polar aprotic solvent (DMSO) → **S_{N}2**."
    - "S_{N}2 = backside attack → inversion of configuration."
    - "CN (N, N, N) ranks first, just as Br did, so the label flips: (*R*) → **(*S*)-2-methylbutanenitrile**."
```
