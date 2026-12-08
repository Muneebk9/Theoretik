---
unit: ch7
order: 6
slug: substitution-vs-elimination
title: "Putting it together: SN1, SN2, E1 or E2?"
summary: The Orgo I roundup. General rules and a decision table for methyl, 1°, 2° and 3° alkyl halides.
status: draft
updated: 2026-12-08
---

## General rules

- **Good nucleophiles that are weak bases → substitution:** I<sup>−</sup>, Br<sup>−</sup>, HS<sup>−</sup>, NC<sup>−</sup>, RCO<sub>2</sub><sup>−</sup>.
- **Bulky, non-nucleophilic bases → elimination:** <i>t</i>-BuO<sup>−</sup>, DBU, DBN, LDA, Et<sub>3</sub>N.
- **Heat → elimination** over substitution, every time.

## Decision table

Find the substrate, then the reagent and solvent.

**3° alkyl halide** (no S<sub>N</sub>2 possible)

| Reagent | Solvent | Result |
|---|---|---|
| charged Nu⁻ | polar aprotic | **E2 only** |
| neutral Nu | polar protic | **S<sub>N</sub>1 + E1 mixture** (heat favors E1) |
| bulky base | either | **E2 only** |

**2° alkyl halide**

| Reagent | Solvent | Result |
|---|---|---|
| charged Nu⁻ | polar protic | **E2** |
| charged Nu⁻ | polar aprotic | **S<sub>N</sub>2** |
| neutral Nu | polar protic | **S<sub>N</sub>1 + E1 mixture** (heat favors E1) |
| bulky base | either | **E2 only** |

For a charged Nu⁻, the general rules above still apply: a good nucleophile that is a weak base leans to S<sub>N</sub>2.

**1° alkyl halide** (no carbocation, so no S<sub>N</sub>1 or E1)

| Reagent | Solvent | Result |
|---|---|---|
| charged Nu⁻ | polar aprotic | **S<sub>N</sub>2 only** |
| neutral Nu | polar protic | **slow S<sub>N</sub>2 + slow E2** (heat favors E2) |
| bulky base | either | **E2 only** |

**Methyl halide (CH<sub>3</sub>–X):** **S<sub>N</sub>2 only**, whatever the conditions. There is no β-carbon to eliminate from.

## Questions to ask, in order

1. **Is the nucleophile charged?** Charged → S<sub>N</sub>2 / E2. Neutral → S<sub>N</sub>1 / E1.
2. **Protic or aprotic solvent?** Aprotic (DMF, THF, DMSO) → S<sub>N</sub>2 / E2. Protic (MeOH, EtOH, H<sub>2</sub>O) → S<sub>N</sub>1 / E1.
3. **Heat?** Favors elimination (E1, E2) over substitution.
4. **What kind of carbon holds the leaving group?**
   - 3°: never S<sub>N</sub>2.
   - 2°: look at the solvent, the charge on the nucleophile and heat.
   - 1°: never S<sub>N</sub>1 or E1; only S<sub>N</sub>2 and E2.
5. **Is the reagent an obvious base?** Bulky bases mean elimination.
