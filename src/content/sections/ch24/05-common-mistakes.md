---
unit: ch24
order: 5
slug: common-mistakes
title: Common mistakes
summary: "The slips that cost the most points in Chapter 24: D or L from the wrong carbon, Fischer to Haworth flipped, α and β swapped, hydrolyzing every methyl ether, reducing a glycoside, nitric acid vs. the mild oxidants, and expecting one Kiliani–Fischer product."
status: draft
updated: 2026-12-11
---

These are the errors that show up most on Chapter 24 problems. Each one has the quick check that catches it.

### 1. Deciding D or L from the top carbon

**✗ Wrong:** "D-Arabinose has its C2 OH on the left, so it's an L-sugar."

**✓ Right:** only the **lowest stereocenter** (the one just above the bottom CH<sub>2</sub>OH) decides. In arabinose that's C4, and its OH is on the **right** → **D**.

### 2. Flipping Fischer to Haworth

**✗ Wrong:** "An OH on the right in the Fischer projection points up in the Haworth ring."

**✓ Right:** **Fischer right → Haworth down. Fischer left → Haworth up.** Check: in a D-sugar the CH<sub>2</sub>OH on C5 must point **up**.

### 3. Swapping α and β

**✗ Wrong:** "β-D-Glucose has its C1–OH down."

**✓ Right:** compare C1 with the CH<sub>2</sub>OH. **α** = C1–OH **trans** to it (**down** in a D-sugar), **β** = **cis** (**up**).

### 4. Hydrolyzing every methyl ether

**✗ Wrong:** "Fully methylated galactose + H<sub>3</sub>O<sup>+</sup> → galactose."

**✓ Right:** only **C1's OCH<sub>3</sub>** is part of an **acetal**, so only it comes off (→ α + β anomers). The other four OCH<sub>3</sub> groups are plain **ethers** and stay.

### 5. Reducing or oxidizing a locked sugar

**✗ Wrong:** "Methyl α-D-galactoside + NaBH<sub>4</sub> → galactitol."

**✓ Right:** C1 is an **acetal**, so the ring can't open to a C=O. With no free C=O there's **no reaction**. The same goes for oxidation, and for alkylated or acetylated sugars.

### 6. Nitric acid stopping at the top

**✗ Wrong:** "D-Galactose + HNO<sub>3</sub>, H<sub>2</sub>O, heat → the aldonic acid."

**✓ Right:** HNO<sub>3</sub> oxidizes **both ends**, CHO and the bottom CH<sub>2</sub>OH → **aldaric acid** (CO<sub>2</sub>H top and bottom). Only **Ag<sub>2</sub>O/NH<sub>4</sub>OH, Br<sub>2</sub>/H<sub>2</sub>O or Cu<sup>2+</sup>** stop at the aldonic acid.

### 7. One Kiliani–Fischer product

**✗ Wrong:** "D-Erythrose → D-ribose (Kiliani–Fischer)."

**✓ Right:** the old C1 becomes a **new stereocenter**, and CN<sup>−</sup> attacks from both faces → **two C2 epimers**: D-ribose **and** D-arabinose. (The **Wohl** degradation goes the other way and gives just **one** sugar: the old C2 becomes the CHO.)

## Try it

D-Glyceraldehyde goes through a **Kiliani–Fischer synthesis**. Name the two products. Then treat each with **HNO<sub>3</sub>, heat**: which one gives an optically **inactive** aldaric acid?

<details class="reveal">
<summary>Show the answer</summary>

**D-Erythrose and D-threose.** **D-Erythrose** gives the optically inactive (**meso**) aldaric acid.

The new C2 can have its OH on the right (**D-erythrose**: OH right, right) or on the left (**D-threose**: OH left, right). HNO<sub>3</sub> turns both ends into CO<sub>2</sub>H, so the two ends are now the same. With both OH groups on the right, erythrose's aldaric acid has a **mirror plane** across the middle → meso. Threose's (left, right) has no mirror plane, so it stays chiral.

```mol
alt: Two aldaric acids as Fischer projections, each with CO2H at the top and bottom and two stereocenters. From D-erythrose, both OH groups are on the right and a dashed mirror plane runs across the middle: meso, optically inactive. From D-threose, the upper OH is on the left and the lower OH on the right: chiral.
caption: Same groups at both ends: look for a mirror plane.
at at 0 0 "CO2H"
from a1 at 270 0.9
from a1l a1 180 0.8 "H"
from a1r a1 0 0.8 "OH"
from a2 a1 270 0.9
from a2l a2 180 0.8 "H"
from a2r a2 0 0.8 "OH"
from ab a2 270 0.9 "CO2H"
color a1r a2r
line -1.6 -1.35 1.6 -1.35 dash
text 0 -3.5 "from D-erythrose" cap
text 0 -4.0 "meso (inactive)" num
at bt 4.4 0 "CO2H"
from b1 bt 270 0.9
from b1l b1 180 0.8 "HO"
from b1r b1 0 0.8 "H"
from b2 b1 270 0.9
from b2l b2 180 0.8 "H"
from b2r b2 0 0.8 "OH"
from bb b2 270 0.9 "CO2H"
color b1l b2r
text 4.4 -3.5 "from D-threose" cap
text 4.4 -4.0 "chiral" num
```

</details>
