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

```quiz
- q: 2-Bromopropane reacts with NaCN in DMSO. Which mechanism wins?
  choices:
    - text: S_{N}1
      why: CN^{−} is a strong, charged nucleophile and DMSO is aprotic, so there’s no carbocation step.
    - text: S_{N}2
      ok: true
      why: Right. 2° carbon, a charged nucleophile that’s a weak base, and a polar aprotic solvent → S_{N}2.
    - text: E2
      why: E2 needs a strong base. CN^{−} is a good nucleophile but a weak base, so it substitutes.
    - text: E1
      why: E1 needs a carbocation (weak base, protic solvent, often heat). None of that is here.
  steps:
    - "Charged nucleophile (CN^{−}) → S_{N}2 or E2."
    - "Polar aprotic solvent (DMSO) → S_{N}2 or E2."
    - "CN^{−} is a good nucleophile but a weak base, and the carbon is 2° → **S_{N}2**."
- q: 2-Bromo-2-methylpropane is heated in ethanol with no other reagent. What happens?
  choices:
    - text: S_{N}2
      why: A 3° carbon never does S_{N}2. The back side is blocked.
    - text: E2 only
      why: E2 needs a strong base. Ethanol is neutral and weak.
    - text: An S_{N}1 + E1 mixture, mostly E1
      ok: true
      why: Right. 3°, neutral nucleophile/base, protic solvent → carbocation, and the heat tips it toward elimination.
    - text: No reaction
      why: A 3° bromide ionizes readily in a polar protic solvent like ethanol.
  steps:
    - "3° carbon → no S_{N}2."
    - "Neutral ethanol in a protic solvent → carbocation path: S_{N}1 + E1."
    - "Heat favors elimination → **mostly E1** (2-methylpropene), with some ether from S_{N}1."
```
