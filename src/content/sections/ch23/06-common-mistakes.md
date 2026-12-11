---
unit: ch23
order: 6
slug: common-mistakes
title: Common mistakes
summary: "The slips that cost the most points in Chapter 23: Grignards next to an OH, Grignard vs. cuprate on an acyl chloride, epoxide regiochemistry, Simmons–Smith geometry, Stille with an alkyl group, Suzuki without base, and the oxidation states in the Pd cycle."
status: draft
updated: 2026-12-11
---

These are the errors that show up most on Chapter 23 problems. Each one has the quick check that catches it.

### 1. A Grignard next to an O–H

**✗ Wrong:** "4-Hydroxybutan-2-one + PhMgBr, then H<sub>3</sub>O<sup>+</sup> → the 3° alcohol."

**✓ Right:** the O–H proton destroys the Grignard first (Ph–H forms). **Protect** the OH as a TMS ether, do the Grignard, then remove the TMS.

### 2. Stopping a Grignard at the ketone

**✗ Wrong:** "Butanoyl chloride + CH<sub>3</sub>MgBr → pentan-2-one."

**✓ Right:** a Grignard adds **twice** → 3° alcohol. For the **ketone**, use the cuprate **(CH<sub>3</sub>)<sub>2</sub>CuLi**, which adds once and stops.

### 3. Opening the epoxide at the wrong carbon

**✗ Wrong:** "Methyloxirane + PhMgBr → 2-phenylpropan-1-ol."

**✓ Right:** the Grignard does S<sub>N</sub>2 at the **less hindered** carbon (the CH<sub>2</sub>) → **1-phenylpropan-2-ol**.

### 4. Losing the alkene's geometry

**✗ Wrong:** "(Z)-Pent-2-ene + CH<sub>2</sub>I<sub>2</sub>, Zn(Cu) → trans-1-ethyl-2-methylcyclopropane."

**✓ Right:** the reaction is **stereospecific**: a cis alkene gives the **cis** cyclopropane (both groups on wedges, or both on dashes).

### 5. Stille with a plain alkyl group

**✗ Wrong:** "Butyl-SnBu<sub>3</sub> + iodobenzene, Pd → butylbenzene."

**✓ Right:** in a Stille coupling the tin's R must be **aryl, vinyl, allyl or benzylic**. For an alkyl R, use **Negishi** (R–ZnX) or **Suzuki** (R–B(OH)<sub>2</sub>).

### 6. Suzuki without a base

**✗ Wrong:** "PhB(OH)<sub>2</sub> + 4-bromotoluene, Pd(PPh<sub>3</sub>)<sub>4</sub> → 4-methylbiphenyl."

**✓ Right:** the Suzuki reaction **needs a base** (K<sub>2</sub>CO<sub>3</sub>, NaOH...) for the transmetallation step.

### 7. The oxidation states backwards

**✗ Wrong:** "In oxidative addition Pd(II) is reduced to Pd(0)."

**✓ Right:** **oxidative addition oxidizes** Pd: Pd(0) → Pd(II) as it inserts into R–X. **Reductive elimination** releases R–R<sub>1</sub> and **reduces** Pd back to Pd(0). Transmetallation doesn't change it.

## Try it

Make **ethylbenzene** from iodobenzene with a Pd cross-coupling. Which of Stille, Suzuki and Negishi can you use?

<details class="reveal">
<summary>Show the answer</summary>

The new group is an **ethyl** (a plain alkyl), so **not Stille**.

- **Negishi:** CH<sub>3</sub>CH<sub>2</sub>ZnBr (from CH<sub>3</sub>CH<sub>2</sub>MgBr + ZnBr<sub>2</sub>) + iodobenzene, Pd(PPh<sub>3</sub>)<sub>4</sub>.
- **Suzuki:** CH<sub>3</sub>CH<sub>2</sub>B(OH)<sub>2</sub> + iodobenzene, Pd(PPh<sub>3</sub>)<sub>4</sub>, **base**.

</details>
