---
unit: ch26
order: 5
slug: common-mistakes
title: Common mistakes
summary: "The slips that cost the most points in Chapter 26: 'every amino acid is S', neutral instead of zwitterion, peptide direction, what holds each level of protein structure, expecting one enantiomer from a Strecker synthesis, Boc vs. Fmoc removal, and coupling without protecting groups."
status: draft
updated: 2026-12-11
---

These are the errors that show up most on Chapter 26 problems. Each one has the quick check that catches it.

### 1. "Every natural amino acid is S"

**✗ Wrong:** "All 20 natural amino acids have the *S* configuration."

**✓ Right:** **18** are *S*. **Cysteine** is ***R***: the S in its CH<sub>2</sub>SH side chain outranks the CO<sub>2</sub>H, which flips the label. It's still an **L** amino acid. **Glycine** (side chain = H) **isn't chiral**.

### 2. Drawing the neutral form at physiological pH

**✗ Wrong:** "At physiological pH, alanine is H<sub>2</sub>N–CH(CH<sub>3</sub>)–CO<sub>2</sub>H."

**✓ Right:** it's a **zwitterion**: **NH<sub>3</sub><sup>+</sup>** and **CO<sub>2</sub><sup>−</sup>** in the same molecule.

### 3. Reading a peptide backwards

**✗ Wrong:** "Ala-Gly and Gly-Ala are the same dipeptide."

**✓ Right:** sequences are read from the **N-terminus** (free NH<sub>2</sub>, left) to the **C-terminus** (free CO<sub>2</sub>H, right). In **Ala-Gly**, alanine has the free NH<sub>2</sub>; in **Gly-Ala**, glycine does. They're **different compounds**.

### 4. Putting disulfide bonds in the secondary structure

**✗ Wrong:** "The α-helix is held together by disulfide bonds."

**✓ Right:** **secondary** structure (α-helix, β-pleated sheet) is held by **hydrogen bonds**. **Disulfide** bonds are the only **covalent** bonds that stabilize the **tertiary** structure.

### 5. Expecting one enantiomer from a Strecker synthesis

**✗ Wrong:** "Acetaldehyde + NH<sub>3</sub>·HCl, NaCN, then H<sub>3</sub>O<sup>+</sup> → L-alanine."

**✓ Right:** CN<sup>−</sup> adds to either face of the flat C=N, so you get **racemic** alanine. The same goes for the α-bromo acid and acetamidomalonate routes. Only **H<sub>2</sub> + a chiral catalyst** on an enamide gives just the **L** amino acid.

### 6. Swapping Boc and Fmoc removal

**✗ Wrong:** "Remove the Fmoc group with TFA."

**✓ Right:** **Boc** comes off with **acid** (**TFA**). **Fmoc** comes off with **base** (**piperidine**).

### 7. Coupling without protecting groups

**✗ Wrong:** "Alanine + glycine + DCC → Ala-Gly."

**✓ Right:** both amino acids have a free NH<sub>2</sub> **and** a free CO<sub>2</sub>H, so you get a **mixture** (Ala-Gly, Gly-Ala, Ala-Ala, Gly-Gly...). Protect alanine's **N** (Boc or Fmoc) and glycine's **C** (an ester), couple with **DCC**, then deprotect.

## Try it

You want to make **leucine**, whose side chain is CH<sub>2</sub>CH(CH<sub>3</sub>)<sub>2</sub>. Which **aldehyde** does a Strecker synthesis need? Which **alkyl halide** would you use with diethyl acetamidomalonate? Is the product a single enantiomer?

<details class="reveal">
<summary>Show the answer</summary>

**Strecker:** **3-methylbutanal**, (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>CHO. **Acetamidomalonate:** **1-bromo-2-methylpropane**, (CH<sub>3</sub>)<sub>2</sub>CHCH<sub>2</sub>Br. **No**: both routes give **racemic** leucine.

In a Strecker synthesis the aldehyde's carbonyl carbon becomes the α-carbon, so the aldehyde is the side chain + CHO. In the acetamidomalonate route the R–X supplies the whole side chain, so R = the isobutyl group. Neither step controls which face reacts, so both enantiomers form.

</details>
