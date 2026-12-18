---
unit: ch18
order: 1
slug: electrophilic-aromatic-substitution
title: Electrophilic aromatic substitution
summary: The two-step EAS mechanism, then halogenation, nitration (and reducing nitro to amine), and sulfonation.
status: draft
updated: 2026-12-08
---

## The general mechanism (S<sub>E</sub>Ar)

In [[electrophilic aromatic substitution]], an electrophile **replaces an H** on the ring and the ring stays aromatic.

1. The ring's π electrons attack **E<sup>+</sup>**. This makes the **[[arenium ion]]** (σ complex), a carbocation spread over the ring by resonance. **Slow, rate-determining** step: the ring **loses its aromaticity** here.
2. A base removes the **H** from the carbon that took E. **Fast**: aromaticity comes back.

```mol
alt: Benzene reacts with an electrophile E+ in a slow first step to give the arenium ion, or sigma complex, which has E and H on one sp3 carbon and a positive charge on the ring. In a fast second step a base removes H+, giving the substituted arene.
caption: Step 1 breaks aromaticity (slow); step 2 restores it (fast).
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
arrow 2.4 0.2 4.4 0.2
text 3.4000000000000004 0.6000000000000001 "E^{+}" num
text 3.4000000000000004 -0.25 "step 1, slow" num
origin 6.0 0
ring b 0 0 6 90
bond b2=b3
bond b4=b5
from bs0 b1 150 0.8 "E"
from bs1 b1 30 0.8 "H"
origin 0 0
charge b6 + 270
text 6.0 -1.6 "arenium ion (σ complex)" cap
text 6.0 -2.1 "resonance-stabilized" num
arrow 7.8 0.2 9.8 0.2
text 8.8 0.6000000000000001 "step 2, fast" num
text 8.8 -0.25 "base, − H^{+}" num
origin 11.2 0
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
from cs0 c1 90 0.85 "E"
origin 0 0
text 11.2 -1.6 "substituted arene" cap
```

- Benzene is a weak nucleophile, so **strong electrophiles** are required. Each reaction below is really a recipe for making a strong E<sup>+</sup>.

**Watch it step by step.** Bromination with FeBr<sub>3</sub>, including the three resonance forms of the arenium ion:

```widget
mechanism eas-bromination
```

## The reactions

| Reaction | Reagents | Electrophile | New group is a… |
|---|---|---|---|
| **Halogenation** | Cl<sub>2</sub>, AlCl<sub>3</sub> (or FeCl<sub>3</sub>); Br<sub>2</sub>, AlBr<sub>3</sub> (or FeBr<sub>3</sub>) | X<sub>2</sub> activated by the [[Lewis acid]] | weak deactivator, but **ortho/para** director |
| **Nitration** | HNO<sub>3</sub>, H<sub>2</sub>SO<sub>4</sub> | **nitronium ion**, ⁺NO<sub>2</sub> | strong deactivator, **meta** director |
| **Sulfonation** | fuming H<sub>2</sub>SO<sub>4</sub> (oleum = H<sub>2</sub>SO<sub>4</sub> + SO<sub>3</sub>) | ⁺SO<sub>3</sub>H (protonated SO<sub>3</sub>, often called the sulfonium ion) | moderate deactivator, **meta** director |

```mol
alt: Benzene with bromine and iron tribromide gives bromobenzene. Benzene with nitric and sulfuric acid gives nitrobenzene, which iron or zinc with HCl reduces to aniline. Benzene with fuming sulfuric acid gives benzenesulfonic acid, and dilute sulfuric acid removes the SO3H group again.
caption: Three ways to put a group on the ring, and two ways to change it afterwards.
origin 1.0 0
ring a 0 0 6 90
bond a1=a2
bond a3=a4
bond a5=a6
origin 0 0
arrow 2.4 0.3 5.0 0.3
text 3.7 0.7 "Br_{2}, FeBr_{3}" num
text 3.7 -0.15000000000000002 "(or Cl_{2}, AlCl_{3})" num
origin 6.4 0
ring b 0 0 6 90
bond b1=b2
bond b3=b4
bond b5=b6
from bs0 b2 30 0.85 "Br"
origin 0 0
color bs0
text 6.6 -1.6 "bromobenzene" cap
origin 1.0 -3.6
ring c 0 0 6 90
bond c1=c2
bond c3=c4
bond c5=c6
origin 0 0
arrow 2.4 -3.3 4.6 -3.3
text 3.5 -2.9 "HNO_{3}" num
text 3.5 -3.75 "H_{2}SO_{4}" num
origin 6.0 -3.6
ring d 0 0 6 90
bond d1=d2
bond d3=d4
bond d5=d6
from ds0 d2 30 0.85 "NO2"
origin 0 0
color ds0
arrow 8.6 -3.3 10.8 -3.3
text 9.7 -2.9 "Fe (or Zn)" num
text 9.7 -3.75 "HCl" num
origin 12.2 -3.6
ring e 0 0 6 90
bond e1=e2
bond e3=e4
bond e5=e6
from es0 e2 30 0.85 "NH2"
origin 0 0
color es0
text 6.2 -5.2 "nitrobenzene" cap
text 12.4 -5.2 "aniline" cap
origin 1.0 -7.2
ring f 0 0 6 90
bond f1=f2
bond f3=f4
bond f5=f6
origin 0 0
arrow 2.4 -6.9 4.8 -6.9
text 3.5999999999999996 -6.5 "fuming H_{2}SO_{4}" num
text 3.5999999999999996 -7.3500000000000005 "(H_{2}SO_{4} + SO_{3})" num
origin 6.2 -7.2
ring g 0 0 6 90
bond g1=g2
bond g3=g4
bond g5=g6
from gs0 g2 30 0.85 "SO3H"
origin 0 0
color gs0
arrow 9.0 -6.9 11.2 -6.9
text 10.1 -6.5 "dilute H_{2}SO_{4}" num
origin 12.6 -7.2
ring h 0 0 6 90
bond h1=h2
bond h3=h4
bond h5=h6
origin 0 0
text 6.4 -8.8 "benzenesulfonic acid" cap
text 12.6 -8.8 "SO_{3}H removed" cap
```

- **Halogens:** a Lewis acid is **required** to activate X<sub>2</sub>. Fluorination is too reactive and iodination too slow, so they usually aren't done this way.
- **Nitro → amine:** Fe (or Zn) + HCl reduces NO<sub>2</sub> to NH<sub>2</sub>. This flips the group from a strong **deactivator (meta)** to a strong **activator (ortho/para)**.
- **Desulfonation:** **dilute** H<sub>2</sub>SO<sub>4</sub> takes the SO<sub>3</sub>H off again (handy as a temporary blocking group).

**Watch it step by step.** Nitration, from making the nitronium ion to restoring the ring:

```widget
mechanism nitration
```

**Watch it step by step.** Sulfonation works the same way, from the ⁺SO<sub>3</sub>H electrophile to benzenesulfonic acid:

```widget
mechanism sulfonation
```

```quiz
- q: What is the electrophile in the nitration of benzene with HNO_{3} and H_{2}SO_{4}?
  choices:
    - text: HNO_{3} itself
      why: Nitric acid isn’t electrophilic enough. Sulfuric acid protonates it so it can lose water.
    - text: the nitronium ion, ^{+}NO_{2}
      ok: true
      why: Right. H_{2}SO_{4} protonates HNO_{3}, which loses water to give ^{+}NO_{2}, a strong electrophile.
    - text: the nitrate ion, NO_{3}^{−}
      why: A negative ion is a nucleophile, not an electrophile. Benzene needs a strong E^{+}.
  steps:
    - "H_{2}SO_{4} protonates HNO_{3}; H_{2}O leaves."
    - "Electrophile: **nitronium ion, ^{+}NO_{2}**."
- q: Which step of electrophilic aromatic substitution is rate-determining?
  choices:
    - text: The base removes the H from the carbon that took E.
      why: That step is fast, because it gives back the aromatic ring.
    - text: The ring’s π electrons attack E^{+}, making the arenium ion.
      ok: true
      why: Right. The ring loses its aromaticity in this step, so it is slow.
    - text: The arenium ion switches between its resonance forms.
      why: Resonance forms are just different drawings of one ion. Nothing actually moves, so it isn’t a step.
  steps:
    - "Step 1: ring attacks E^{+} → arenium ion. Aromaticity is lost → **slow, rate-determining**."
    - "Step 2: lose H^{+} → aromaticity returns → fast."
```
