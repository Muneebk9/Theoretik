---
unit: ch5
order: 2
slug: chirality
title: Chiral and achiral molecules
summary: Mirror images, stereocenters, enantiomers vs. diastereomers, meso compounds and the 2ⁿ rule.
status: draft
updated: 2026-12-08
---

## The mirror test

Hold any molecule up to a mirror and compare it with its reflection.

- If the reflection **cannot** be superimposed on the original, no matter how you turn it, the molecule is **chiral** (from the Greek for "hand").
- If the reflection **can** be superimposed on the original, the molecule is **achiral**.

```mol
alt: (R)-butan-2-ol and its mirror image (S)-butan-2-ol on either side of a dashed mirror line. In both, the OH is on a wedge.
caption: Butan-2-ol and its mirror image. However you rotate one, the OH, ethyl, methyl and H can't all line up with the other, so butan-2-ol is chiral and these two are a pair of enantiomers.
at a 0 0
from b a 30
from c b -30
from d c 30
from o b 90 "OH"
bond b>o
line 3.3 1.8 3.3 -0.9 dash
text 3.3 -1.3 "mirror" cap
at d2 4.0 0.5
from c2 d2 -30
from b2 c2 30
from a2 b2 -30
from o2 b2 90 "OH"
bond b2>o2
```

Propan-2-ol, (CH<sub>3</sub>)<sub>2</sub>CHOH, is the achiral counterpart: its central carbon carries two identical methyl groups, so its mirror image can be turned to sit exactly on top of the original.

## Stereocenters

The most common cause of chirality is a **stereocenter** (also called a stereogenic center, chiral center or asymmetric carbon): a carbon bonded to **four different groups**. In butan-2-ol, C2 carries OH, H, CH<sub>3</sub> and CH<sub>2</sub>CH<sub>3</sub>, all different, so it is a stereocenter. In propan-2-ol, C2 has two CH<sub>3</sub> groups, so it is not.

To find stereocenters quickly:

1. Skip every CH<sub>2</sub> and CH<sub>3</sub> carbon (two or more identical H atoms).
2. Skip every sp² and sp carbon (they only have three or two groups).
3. For each remaining carbon, compare the four groups atom by atom, going outward until they differ. "Different" means different *as whole groups*, so –CH<sub>2</sub>CH<sub>3</sub> and –CH<sub>2</sub>CH<sub>2</sub>CH<sub>3</sub> count as different.

Two rules connect stereocenters and chirality:

- A molecule with **exactly one** stereocenter is **always chiral**.
- A molecule with **two or more** stereocenters **may or may not** be chiral. It depends on whether the molecule has internal symmetry (see meso compounds below).

## Enantiomers vs. diastereomers, in properties

| | Enantiomers | Diastereomers |
|---|---|---|
| Relationship | Non-superimposable mirror images | Stereoisomers that are not mirror images |
| Melting point, boiling point, solubility | **Identical** | Different |
| Effect on plane-polarized light | Equal rotation, opposite direction | Unrelated rotations |
| Separable by ordinary methods (distillation, crystallization, chromatography)? | No (needs a chiral environment) | Yes |

Enantiomers behave identically in everything except their interaction with other chiral things, such as polarized light (Section 4), enzymes and receptors. That is why one enantiomer of a drug can work while its mirror image does nothing or causes side effects.

## Meso compounds

A **meso compound** has stereocenters but is still **achiral**, because the molecule has an internal mirror plane: one half of the molecule is the mirror image of the other half. A meso compound is superimposable on its own mirror image, so it has no enantiomer and is optically inactive.

```mol
alt: cis-1,2-dimethylcyclohexane with both methyl groups on wedges and a dashed line showing the internal mirror plane through the ring.
caption: cis-1,2-Dimethylcyclohexane has two stereocenters, but the dashed plane cuts it into mirror-image halves. It is meso.
ring r 0 0 6 90
from m1 r1 90
from m2 r2 30
bond r1>m1 r2>m2
line -0.75 -1.3 1.05 1.82 dash
```

How to spot one: look for a molecule whose stereocenters carry the same set of groups, then check whether a plane (or, in a Fischer projection, a horizontal line through the middle) maps one half onto the other. If it does, the compound is meso. The trans isomer of 1,2-dimethylcyclohexane has no such plane and is chiral.

## How many stereoisomers?

A molecule with *n* stereocenters can have **at most 2<sup>*n*</sup>** stereoisomers.

- One stereocenter: 2 stereoisomers (one pair of enantiomers).
- Two stereocenters: up to 4 stereoisomers (two pairs of enantiomers).
- Three stereocenters: up to 8.

It is a *maximum* because meso forms cut the count. 1,2-Dimethylcyclohexane has two stereocenters but only **three** stereoisomers: the meso cis compound and the two enantiomers of the trans compound.
