---
unit: ch11
order: 2
slug: one-step-toolbox
title: "The one-step toolbox: what makes what"
summary: Every reaction so far, sorted by the product it makes, for planning syntheses.
status: draft
updated: 2026-12-08
---

Synthesis means knowing the reactions so far **by product**. Use these tables to answer "how do I make…?"

## Alkenes

| Want | Use | Ch |
|---|---|---|
| an alkene from an alkyl halide | strong base, heat (E2) | 7, 8 |
| an alkene from an alcohol | conc. H<sub>2</sub>SO<sub>4</sub>, heat; or POCl<sub>3</sub>, pyridine | 8, 12 |
| a **cis** alkene | alkyne + H<sub>2</sub>, Lindlar's catalyst | 9 |
| a **trans** alkene | alkyne + Na, NH<sub>3</sub>(l) | 9 |
| the less substituted alkene | bulky base (*t*-BuO⁻) | 7 |

## Alkynes

| Want | Use | Ch |
|---|---|---|
| an alkyne from a dihalide | 2 equiv NaNH<sub>2</sub> (vicinal or geminal) | 9 |
| an alkyne from an alkene | X<sub>2</sub>, then 2 equiv NaNH<sub>2</sub> | 9 |
| a longer alkyne | NaNH<sub>2</sub>, then a 1° alkyl halide | 9 |

## Alkyl halides

| Want | Use | Ch |
|---|---|---|
| Markovnikov halide | H–X | 8 |
| anti-Markovnikov bromide | HBr, ROOR, hν or heat | 8, 10 |
| halide at the most substituted C of an alkane | Br<sub>2</sub>, hν | 10 |
| allylic or benzylic bromide | NBS, hν or ROOR | 10 |
| vicinal dihalide | X<sub>2</sub>, CH<sub>2</sub>Cl<sub>2</sub> (anti) | 8 |
| geminal dihalide | alkyne + 2 equiv H–X | 9 |
| halohydrin | X<sub>2</sub>, H<sub>2</sub>O (anti, OH on more substituted C) | 8 |

## Alcohols, diols and epoxides

| Want | Use | Ch |
|---|---|---|
| Markovnikov alcohol | H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O; or Hg(OAc)<sub>2</sub>, H<sub>2</sub>O then NaBH<sub>4</sub> (no rearrangement) | 8 |
| anti-Markovnikov alcohol | BH<sub>3</sub>, then H<sub>2</sub>O<sub>2</sub>, NaOH (syn) | 8 |
| an alcohol from an alkyl halide | HO⁻ (S<sub>N</sub>2) or H<sub>2</sub>O (S<sub>N</sub>1) | 7 |
| **cis** (syn) diol | OsO<sub>4</sub> or cold KMnO<sub>4</sub> | 8 |
| **trans** (anti) diol | RCO<sub>3</sub>H, then H<sub>3</sub>O<sup>+</sup> | 8 |
| epoxide | RCO<sub>3</sub>H (mCPBA) | 8 |

## Carbonyls

| Want | Use | Ch |
|---|---|---|
| ketone from an alkyne | H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O, HgSO<sub>4</sub> | 9 |
| aldehyde from a terminal alkyne | 9-BBN (or BH<sub>3</sub>), then H<sub>2</sub>O<sub>2</sub>, NaOH | 9 |
| aldehydes/ketones by cutting a C=C | O<sub>3</sub>, then DMS | 8 |
| carboxylic acids by cutting a C=C or C≡C | O<sub>3</sub>, then H<sub>2</sub>O<sub>2</sub> (alkene) or H<sub>2</sub>O (alkyne) | 8, 9 |

## Changing the chain length

- **Longer:** acetylide + 1° alkyl halide (new C–C bond).
- **Shorter:** oxidative cleavage (ozonolysis) of a C=C or C≡C.

```quiz
- q: Which reagents turn but-1-ene into 1-bromobutane?
  choices:
    - text: HBr, ROOR, hν
      ok: true
      why: Right. The peroxide makes the addition radical and anti-Markovnikov, so Br goes on the end carbon.
    - text: HBr
      why: Plain HBr is Markovnikov and puts Br on C2, giving 2-bromobutane.
    - text: NBS, hν
      why: NBS swaps an allylic H for Br and keeps the C=C, giving 3-bromobut-1-ene (and 1-bromobut-2-ene).
    - text: Br_{2}, CH_{2}Cl_{2}
      why: Br_{2} adds two Br’s across the C=C, giving 1,2-dibromobutane.
  steps:
    - "The target has Br on the **less** substituted carbon and no other change → anti-Markovnikov H–Br addition."
    - "Toolbox: anti-Markovnikov bromide = **HBr, ROOR, hν or heat**."
- q: Which reaction makes a carbon chain shorter?
  choices:
    - text: acetylide + a 1° alkyl halide
      why: That forms a new C–C bond, so the chain gets longer.
    - text: hydroboration–oxidation
      why: It adds H and OH. The number of carbons doesn’t change.
    - text: ozonolysis
      ok: true
      why: Right. Ozone cuts a C=C or C≡C in two, so each piece has fewer carbons than the start.
  steps:
    - "Ask question 2 of retrosynthesis: has the number of carbons changed?"
    - "Longer: acetylide alkylation. Shorter: **oxidative cleavage (ozonolysis)**."
```
