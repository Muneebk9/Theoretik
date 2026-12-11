---
unit: ch14
order: 5
slug: common-mistakes
title: Common mistakes
summary: "The slips that cost the most points in Chapter 14: base peak vs. molecular ion, counting neutral pieces, McLafferty without a γ-H, Cl/Br ratios, the nitrogen rule and IR look-alikes."
status: draft
updated: 2026-12-11
---

These are the errors that show up most on Chapter 14 problems. Each one has the quick check that catches it.

### 1. The tallest peak is not always M

**✗ Wrong:** "The tallest peak is at m/z 43, so the molecular weight is 43."

**✓ Right:** the tallest peak is the **base peak**, often a fragment. The molecular ion [M]<sup>•+</sup> is the peak with the **highest m/z** (with its M+2 partner if there is Cl or Br).

### 2. Looking for the neutral piece

**✗ Wrong:** "Butan-2-ol loses an ethyl radical by α-cleavage, so there is a peak at m/z 29."

**✓ Right:** only **cations** reach the detector. The ethyl radical is invisible; you see the cation that stays behind, at 74 − 29 = **m/z 45**.

### 3. McLafferty without a γ-hydrogen

**✗ Wrong:** "Butan-2-one gives a McLafferty fragment."

**✓ Right:** McLafferty needs an H on the **γ-carbon**, three carbons from the C=O carbon. Butan-2-one's longest side is only CH<sub>2</sub>CH<sub>3</sub> (α and β), so it has none.

### 4. Mixing up the Cl and Br ratios

**✗ Wrong:** "M and M+2 are the same height, so there is a chlorine."

**✓ Right:** **Cl → 3 : 1**, **Br → 1 : 1**. Think of the natural isotopes: about three <sup>35</sup>Cl for every <sup>37</sup>Cl, but <sup>79</sup>Br and <sup>81</sup>Br are nearly equal.

### 5. The nitrogen rule backwards

**✗ Wrong:** "[M] is at m/z 73, an odd number, so the molecule has no nitrogen."

**✓ Right:** an **odd** [M] means an **odd** number of N (1, 3...). An **even** [M] means 0, 2... N.

### 6. Nitrile or alkyne?

**✗ Wrong:** "A sharp peak at 2250 cm<sup>−1</sup> is a C≡C."

**✓ Right:** **C≡N ≈ 2250**, **C≡C ≈ 2100**: the nitrile is higher. A terminal alkyne also shows a C–H at ≈ 3300.

### 7. Calling every C=O an aldehyde

**✗ Wrong:** "A strong peak at 1715 cm<sup>−1</sup>, so it's an aldehyde."

**✓ Right:** 1680–1740 only says **C=O**. It is an aldehyde only if the **aldehyde C–H at 2700–2800** is there too.

## Try it

An unknown C<sub>5</sub>H<sub>10</sub>O has [M]<sup>•+</sup> at m/z 86, a strong IR peak at 1715 cm<sup>−1</sup>, **nothing at 2700–2800**, and a large fragment at **m/z 58**. Is it pentanal, pentan-2-one or pentan-3-one?

<details class="reveal">
<summary>Show the answer</summary>

**Pentan-2-one**, CH<sub>3</sub>C(=O)CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub>.

- No C–H at 2700–2800 → not an aldehyde, so not pentanal.
- m/z 58 = 86 − 28: a **McLafferty** fragment (loss of ethene). That needs a **γ-H**. Pentan-2-one's propyl side has one; pentan-3-one has only ethyl groups (no γ-carbon), so it can't give 58.

</details>
