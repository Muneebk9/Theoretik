---
unit: ch8
order: 7
slug: alkene-reactions-summary
title: "Summary: alkene reactions, and making alkenes"
summary: Every alkene addition in one table, plus the two main ways to make an alkene.
status: draft
updated: 2026-12-08
---

## Alkene additions at a glance

| Reaction | Reagents | Adds | Regiochemistry | Stereochemistry | Carbocation? |
|---|---|---|---|---|---|
| Hydrohalogenation | H–X | H, X | Markovnikov | racemic | yes (rearranges) |
| Radical hydrobromination | HBr, ROOR, hν or heat | H, Br | anti-Markovnikov | racemic | no (radical) |
| Acid-catalyzed hydration | H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O | H, OH | Markovnikov | racemic | yes (rearranges) |
| Oxymercuration–demercuration | Hg(OAc)<sub>2</sub>, H<sub>2</sub>O; NaBH<sub>4</sub> | H, OH | Markovnikov | racemic | no |
| Hydroboration–oxidation | BH<sub>3</sub>; H<sub>2</sub>O<sub>2</sub>, NaOH | H, OH | anti-Markovnikov | **syn** | no |
| Hydrogenation | H<sub>2</sub>, Pd/C | H, H | n/a | **syn** | no |
| Halogenation | X<sub>2</sub>, CH<sub>2</sub>Cl<sub>2</sub> | X, X | n/a | **anti** | no (halonium) |
| Halohydrin formation | X<sub>2</sub>, H<sub>2</sub>O | X, OH | OH on more substituted C | **anti** | no (halonium) |
| Syn dihydroxylation | OsO<sub>4</sub> or KMnO<sub>4</sub> | OH, OH | n/a | **syn** | no |
| Epoxidation | RCO<sub>3</sub>H | O | n/a | **syn** | no |
| Anti dihydroxylation | RCO<sub>3</sub>H; H<sub>3</sub>O<sup>+</sup> | OH, OH | n/a | **anti** | no |
| Ozonolysis | O<sub>3</sub>; DMS or H<sub>2</sub>O<sub>2</sub> | cuts C=C | n/a | n/a | no |

## Making alkenes

**1. Elimination of H–X (dehydrohalogenation, mostly E2)**

- Strong base (DBU, DBN, *t*-BuO⁻, LDA) in a polar aprotic solvent (THF, DMF, DMSO, CH<sub>2</sub>Cl<sub>2</sub>, CH<sub>3</sub>CN).
- Leaving groups: Cl, Br, I, OTs, OTf.
- Heat favors elimination over substitution.
- Usually gives the Zaitsev (most substituted) alkene. Bulky bases such as *t*-BuO⁻ and LDA give more of the Hofmann (less substituted) alkene ([Ch 7](/learn/oc1/ch7/e1-and-zaitsev/)).

**2. Dehydration of alcohols (more in Ch 12)**

- Concentrated H<sub>2</sub>SO<sub>4</sub> or TsOH, with heat. E1 for 2° and 3° alcohols, E2 for 1°.
- Or POCl<sub>3</sub> with pyridine.
- Usually gives the Zaitsev alkene.

```mol
alt: Top: bromocyclohexane with a strong base and heat gives cyclohexene. Bottom: cyclohexanol with concentrated sulfuric acid and heat, or with POCl3 and pyridine, gives cyclohexene.
caption: Two routes to the same alkene: lose H–Br, or lose H<sub>2</sub>O.
origin 0 0
ring a 0 0 6 90
from as0 a2 30 0.85 "Br"
origin 0 0
arrow 2.9 0.3 5.3 0.3
text 4.1 0.7 "strong base" num
text 4.1 -0.15000000000000002 "heat" num
origin 6.8 0
ring b 0 0 6 90
bond b1=b2
origin 0 0
origin 0 -4.0
ring c 0 0 6 90
from cs0 c2 30 0.85 "OH"
origin 0 0
arrow 2.9 -3.7 5.3 -3.7
text 4.1 -3.3000000000000003 "conc. H_{2}SO_{4}, heat" num
text 4.1 -4.15 "or POCl_{3}, pyridine" num
origin 6.8 -4.0
ring d 0 0 6 90
bond d1=d2
origin 0 0
```

```quiz
- q: Which of these additions goes through a free carbocation, so the carbon skeleton can rearrange?
  choices:
    - text: oxymercuration–demercuration
      why: The bridged mercurinium ion stops a free carbocation from forming, so no rearrangement happens.
    - text: hydroboration–oxidation
      why: H and B add in one concerted step. No carbocation ever forms.
    - text: acid-catalyzed hydration
      ok: true
      why: Right. H^{+} adds first to make a carbocation, and a hydride or methyl shift can move it before water adds.
    - text: halogenation with Br_{2}
      why: Br_{2} goes through a bridged bromonium ion, not an open carbocation.
  steps:
    - "Rearrangements need an open carbocation."
    - "In the summary table only H–X and acid-catalyzed hydration say **yes (rearranges)**."
    - "Of these choices: **acid-catalyzed hydration**."
- q: 1,2-Dimethylcyclohexene reacts with H_{2} and Pd/C. What is the product?
  choices:
    - text: "*trans*-1,2-dimethylcyclohexane"
      why: Both H’s come from the metal surface, so they add to the same face. That pushes both CH_{3}’s to the other face, cis.
    - text: "*cis*-1,2-dimethylcyclohexane"
      ok: true
      why: Right. Hydrogenation is syn, so the two new H’s are on one face and the two CH_{3}’s end up cis to each other.
    - text: a 50:50 mixture of cis- and trans-1,2-dimethylcyclohexane
      why: Hydrogenation is stereospecific (syn), so only one diastereomer forms.
  steps:
    - "H_{2} with Pd/C adds both H’s from the metal surface → **syn** addition."
    - Both H’s on one face means both CH_{3}’s point to the other face.
    - "Product: **cis-1,2-dimethylcyclohexane**."
```
